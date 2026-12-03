import { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  RotateCcw,
  Maximize2,
  Minimize2,
  Building2,
  Car,
  FileImage,
  Upload,
  X,
  Hand,
  MessageSquare,
  Info,
} from 'lucide-react';
import { config } from '../data/config';
import {
  sceneManifest,
  type SceneManifestJson,
  type SceneViewMode,
} from '../data/sceneManifest';
import { validateVehicleGlb, type AssetValidationReport } from '../three/assetValidator';
import { buildCurvedIndianVehicle3D } from '../three/buildCurvedVehicles';
import { buildUjjainStreetEnvironment } from '../three/buildUjjainStreet';
import OptimizedImage from './OptimizedImage';

interface Real3DEnvironmentProps {
  onSelectVehicleForBooking: (vehicleName: string) => void;
}

function createHindiWindshieldTexture(text: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#182433';
    ctx.fillRect(0, 0, 512, 96);
    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 36px "Noto Sans Devanagari", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 256, 48);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const Real3DEnvironment = ({ onSelectVehicleForBooking }: Real3DEnvironmentProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [viewMode, setViewMode] = useState<SceneViewMode>('overview');
  const [selectedVehicleIdx, setSelectedVehicleIdx] = useState<number | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [touchInteractive, setTouchInteractive] = useState(false);
  const [showPipelineModal, setShowPipelineModal] = useState(false);
  const [manifestData, setManifestData] = useState<SceneManifestJson | null>(null);
  const [localPreviewModel, setLocalPreviewModel] = useState<{
    name: string;
    url: string;
  } | null>(null);
  const [validationReport, setValidationReport] = useState<AssetValidationReport | null>(null);
  const [loadProgressPct, setLoadProgressPct] = useState<number | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [webglUnavailable] = useState(() => {
    if (typeof document === 'undefined') return false;
    try {
      const c = document.createElement('canvas');
      return !(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
    } catch {
      return true;
    }
  });

  const cameraGoalRef = useRef<{
    pos: THREE.Vector3;
    target: THREE.Vector3;
    active: boolean;
  }>({
    pos: new THREE.Vector3(...sceneManifest.cameraPresets.overview.position),
    target: new THREE.Vector3(...sceneManifest.cameraPresets.overview.target),
    active: false,
  });

  const controlsRef = useRef<OrbitControls | null>(null);
  const invalidateRef = useRef<() => void>(() => {});

  useEffect(() => {
    const onResize = () => setIsMobileViewport(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/models/manifest.json')
      .then((res) => (res.ok ? (res.json() as Promise<SceneManifestJson>) : null))
      .then((data) => {
        if (active && data) setManifestData(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (localPreviewModel?.url) {
        URL.revokeObjectURL(localPreviewModel.url);
      }
    };
  }, [localPreviewModel]);

  const flyToPreset = useCallback((mode: SceneViewMode, vehicleIdx: number | null = null) => {
    setViewMode(mode);
    setSelectedVehicleIdx(vehicleIdx);

    if (mode === 'vehicle' && vehicleIdx !== null) {
      const asset = sceneManifest.vehicles[vehicleIdx];
      const [px, py, pz] = asset.parkingPosition;
      const dist = asset.inspectDistance;
      const rot = asset.parkingRotationY;
      // Position camera naturally at 3/4 front-side angle relative to vehicle's parked heading
      const offsetX = Math.sin(rot + 0.65) * dist;
      const offsetZ = Math.cos(rot + 0.65) * dist;
      cameraGoalRef.current = {
        pos: new THREE.Vector3(px + offsetX, py + asset.expectedDimensions.height * 0.9 + 0.85, pz + offsetZ),
        target: new THREE.Vector3(px, py + asset.expectedDimensions.height * 0.45, pz),
        active: true,
      };
    } else if (mode !== 'vehicle') {
      const preset = sceneManifest.cameraPresets[mode];
      const mobileScale = window.innerWidth < 768 && mode === 'overview' ? 1.38 : 1.0;
      cameraGoalRef.current = {
        pos: new THREE.Vector3(
          preset.position[0],
          preset.position[1] * mobileScale,
          preset.position[2] * mobileScale
        ),
        target: new THREE.Vector3(...preset.target),
        active: true,
      };
    }
    invalidateRef.current();
  }, []);

  useEffect(() => {
    const ctrl = controlsRef.current;
    if (!ctrl) return;
    ctrl.enabled = isMobileViewport ? touchInteractive : true;
  }, [isMobileViewport, touchInteractive]);

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host || webglUnavailable) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const isMobile = window.innerWidth < 768;
    const width = host.clientWidth || 1200;
    const height = host.clientHeight || 560;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.35 : 1.75));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#DCE6EE');
    scene.fog = new THREE.Fog('#DCE6EE', 42, 115);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(isMobile ? 52 : 41, width / height, 0.1, 220);
    const startPos = sceneManifest.cameraPresets.overview.position;
    camera.position.set(
      startPos[0],
      startPos[1] * (isMobile ? 1.38 : 1),
      startPos[2] * (isMobile ? 1.38 : 1)
    );

    const controls = new OrbitControls(camera, renderer.domElement);
    controlsRef.current = controls;
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = true;
    controls.enableZoom = true;
    controls.minDistance = 2.4;
    controls.maxDistance = 38;
    controls.minPolarAngle = 0.18;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.minAzimuthAngle = -Infinity;
    controls.maxAzimuthAngle = Infinity;
    controls.target.set(...sceneManifest.cameraPresets.overview.target);
    if (isMobile) {
      controls.enabled = false;
    }

    // Natural outdoor daylight
    const hemiLight = new THREE.HemisphereLight('#FFFFFF', '#8D897E', 1.05);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight('#FFF9EE', 2.05);
    sunLight.position.set(18, 28, 16);
    if (!isMobile) {
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.set(1024, 1024);
      sunLight.shadow.camera.left = -26;
      sunLight.shadow.camera.right = 26;
      sunLight.shadow.camera.top = 20;
      sunLight.shadow.camera.bottom = -18;
    }
    scene.add(sunLight);

    const texLoader = new THREE.TextureLoader();
    const logoTex = texLoader.load('/images/logo.png', () => requestRender());
    logoTex.colorSpace = THREE.SRGBColorSpace;
    const hindiTex = createHindiWindshieldTexture(config.business.windshieldInscription);

    // 1. Real Ujjain Street, Road, Footpaths, Neighbouring Commercial Buildings & Office
    const streetEnv = buildUjjainStreetEnvironment(logoTex);
    scene.add(streetEnv.group);

    // 2. Curved 3D Fleet (v1..v6) parked naturally outside the office & along the road
    const clickableMeshes: THREE.Object3D[] = [];
    const vehicleAnchors: THREE.Group[] = [];
    const disposableTextures: THREE.Texture[] = [logoTex, hindiTex, ...streetEnv.disposables];

    sceneManifest.vehicles.forEach((asset, idx) => {
      const vehicleData = config.vehicles[idx];
      const anchor = new THREE.Group();
      anchor.position.set(...asset.parkingPosition);
      anchor.rotation.y = asset.parkingRotationY;

      const built = buildCurvedIndianVehicle3D(vehicleData, idx, logoTex, hindiTex);
      disposableTextures.push(...built.disposables);
      anchor.add(built.group);
      clickableMeshes.push(...built.hitMeshes);
      vehicleAnchors.push(anchor);
      scene.add(anchor);
    });

    // 3. Real Photogrammetry .GLB Override Pipeline (when scans exist or user previews a local GLB)
    let cancelled = false;
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(sceneManifest.dracoDecoderPath);

    const loadManager = new THREE.LoadingManager();
    loadManager.onProgress = (_url, loaded, total) => {
      if (!cancelled && total > 0) {
        setLoadProgressPct(Math.round((loaded / total) * 100));
      }
    };
    loadManager.onLoad = () => {
      if (!cancelled) setLoadProgressPct(null);
    };

    const gltfLoader = new GLTFLoader(loadManager);
    gltfLoader.setDRACOLoader(dracoLoader);

    if (localPreviewModel?.url) {
      gltfLoader.load(
        localPreviewModel.url,
        (gltf) => {
          if (cancelled) return;
          const report = validateVehicleGlb(gltf.scene);
          setValidationReport(report);
          setLoadError(null);
          gltf.scene.position.set(0, 0.08, -2.5);
          gltf.scene.traverse((c) => {
            if (c instanceof THREE.Mesh) {
              c.castShadow = !isMobile;
              c.receiveShadow = true;
            }
          });
          scene.add(gltf.scene);
          const box = new THREE.Box3().setFromObject(gltf.scene);
          const center = new THREE.Vector3();
          const size = new THREE.Vector3();
          box.getCenter(center);
          box.getSize(size);
          const maxDim = Math.max(size.x, size.y, size.z, 2);
          cameraGoalRef.current = {
            pos: new THREE.Vector3(center.x + maxDim, center.y + maxDim * 0.55, center.z + maxDim * 1.3),
            target: center,
            active: true,
          };
          requestRender();
        },
        undefined,
        () => {
          if (!cancelled) setLoadError('Could not parse selected .glb scan.');
        }
      );
    }

    if (manifestData?.officePosterImage) {
      const realPosterTex = texLoader.load(manifestData.officePosterImage, () => requestRender());
      realPosterTex.colorSpace = THREE.SRGBColorSpace;
      disposableTextures.push(realPosterTex);
      streetEnv.posterMat.map = realPosterTex;
      streetEnv.posterMat.needsUpdate = true;
    }

    if (manifestData?.streetEnvironmentGlb) {
      gltfLoader.load(manifestData.streetEnvironmentGlb, (gltf) => {
        if (cancelled) return;
        streetEnv.group.visible = false;
        scene.add(gltf.scene);
        requestRender();
      });
    }

    sceneManifest.vehicles.forEach((asset, idx) => {
      const url = manifestData?.vehicles?.[asset.vehicleId];
      if (!url) return;
      gltfLoader.load(url, (gltf) => {
        if (cancelled) return;
        validateVehicleGlb(gltf.scene, asset.expectedDimensions);
        const anchor = vehicleAnchors[idx];
        anchor.clear();
        gltf.scene.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.castShadow = !isMobile;
            child.receiveShadow = true;
            child.userData = { vehicleId: asset.vehicleId, vehicleIndex: idx };
            clickableMeshes.push(child);
          }
        });
        anchor.add(gltf.scene);
        requestRender();
      });
    });

    // On-demand render engine
    let renderRequested = false;
    let rafId = 0;

    function renderFrame() {
      renderRequested = false;
      const goal = cameraGoalRef.current;

      if (goal.active) {
        camera.position.lerp(goal.pos, 0.12);
        controls.target.lerp(goal.target, 0.12);
        if (
          camera.position.distanceTo(goal.pos) < 0.04 &&
          controls.target.distanceTo(goal.target) < 0.04
        ) {
          goal.active = false;
        } else {
          requestRender();
        }
      }

      const moved = controls.update();
      renderer.render(scene, camera);
      if (moved || goal.active) {
        requestRender();
      }
    }

    function requestRender() {
      if (renderRequested || cancelled) return;
      renderRequested = true;
      rafId = window.requestAnimationFrame(renderFrame);
    }

    invalidateRef.current = requestRender;

    const onControlStart = () => {
      cameraGoalRef.current.active = false;
    };
    const onControlChange = () => requestRender();

    controls.addEventListener('start', onControlStart);
    controls.addEventListener('change', onControlChange);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const vIdx = hits[0].object.userData?.vehicleIndex;
        if (typeof vIdx === 'number') {
          flyToPreset('vehicle', vIdx);
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', onResize);

    requestRender();

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      controls.dispose();
      dracoLoader.dispose();
      envTex.dispose();
      pmremGenerator.dispose();
      disposableTextures.forEach((t) => t.dispose());
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [flyToPreset, localPreviewModel, manifestData, webglUnavailable]);

  const handleLocalGlbPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setLocalPreviewModel({ name: file.name, url });
    setValidationReport(null);
    setLoadError(null);
  };

  const toggleFullscreen = async () => {
    const el = wrapperRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      await el.requestFullscreen?.();
    } else {
      await document.exitFullscreen?.();
    }
  };

  const selectedVehicle = selectedVehicleIdx !== null ? config.vehicles[selectedVehicleIdx] : null;
  const loadedGlbCount =
    (manifestData?.streetEnvironmentGlb ? 1 : 0) +
    (manifestData?.officeExteriorGlb ? 1 : 0) +
    (manifestData?.officeInteriorGlb ? 1 : 0) +
    (manifestData?.vehicles ? Object.values(manifestData.vehicles).filter(Boolean).length : 0);

  return (
    <section
      id="experience-3d"
      aria-labelledby="experience-3d-heading"
      className="py-8 lg:py-12 bg-brand-surface border-b border-brand-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
          <div>
            <p className="eyebrow-accent mb-1.5">Interactive 3D Ujjain Street &amp; Fleet</p>
            <h2 id="experience-3d-heading" className="text-2xl sm:text-3xl font-bold text-brand-ink">
              Explore Sanvariya Travels
            </h2>
            <p className="text-sm sm:text-base text-brand-muted mt-1">
              Discover our real fleet and explore the place where your journey begins.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <input
              ref={fileInputRef}
              type="file"
              accept=".glb,.gltf"
              onChange={handleLocalGlbPick}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-brand-accent hover:bg-brand-accent-dark text-white text-xs font-semibold transition-colors shadow-sm"
            >
              <Upload size={14} />
              Load .GLB Scan
            </button>
            <button
              type="button"
              onClick={() => setShowPipelineModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-brand-border hover:border-brand-accent text-xs font-semibold text-brand-ink transition-colors shadow-sm"
            >
              <Info size={14} className="text-brand-saffron" />
              Scan Pipeline ({loadedGlbCount}/9)
            </button>
          </div>
        </div>

        <div
          ref={wrapperRef}
          className="relative bg-white border border-brand-border rounded-3xl overflow-hidden shadow-soft"
        >
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-white border-b border-brand-border">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => flyToPreset('overview', null)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  viewMode === 'overview'
                    ? 'bg-brand-accent text-white'
                    : 'bg-brand-surface text-brand-ink hover:bg-brand-accent-soft'
                }`}
              >
                <Car size={14} /> Explore Fleet
              </button>
              <button
                type="button"
                onClick={() => flyToPreset('office-exterior', null)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  viewMode === 'office-exterior'
                    ? 'bg-brand-accent text-white'
                    : 'bg-brand-surface text-brand-ink hover:bg-brand-accent-soft'
                }`}
              >
                <Building2 size={14} /> Explore Office
              </button>
              <button
                type="button"
                onClick={() => flyToPreset('office-interior', null)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  viewMode === 'office-interior'
                    ? 'bg-brand-accent text-white'
                    : 'bg-brand-surface text-brand-ink hover:bg-brand-accent-soft'
                }`}
              >
                Enter Office
              </button>
              <button
                type="button"
                onClick={() => flyToPreset('office-poster', null)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  viewMode === 'office-poster'
                    ? 'bg-brand-accent text-white'
                    : 'bg-brand-surface text-brand-ink hover:bg-brand-accent-soft'
                }`}
              >
                <FileImage size={14} /> View Office Poster
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => flyToPreset('overview', null)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-brand-surface hover:bg-brand-border/60 text-brand-ink transition-colors"
                aria-label="Reset camera view"
              >
                <RotateCcw size={14} /> Reset View
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-brand-surface hover:bg-brand-border/60 text-brand-ink transition-colors"
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              >
                {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                <span className="hidden sm:inline">{isFullscreen ? 'Exit' : 'Fullscreen'}</span>
              </button>
            </div>
          </div>

          {/* 3D Canvas */}
          <div className="relative h-[460px] sm:h-[540px] lg:h-[580px] bg-[#DCE6EE]">
            {webglUnavailable ? (
              <div className="p-6 h-full overflow-y-auto bg-brand-surface">
                <p className="text-sm font-semibold text-brand-ink mb-4">
                  WebGL is unavailable on this device. Viewing verified fleet photography fallback:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {config.vehicles.map((v) => (
                    <div key={v.id} className="surface-card p-3">
                      <OptimizedImage
                        src={v.image}
                        fallbackSrc={v.fallbackImage}
                        alt={v.name}
                        className="w-full h-36 object-cover rounded-xl mb-2"
                      />
                      <p className="font-bold text-sm text-brand-ink">{v.name}</p>
                      <p className="text-xs text-brand-muted">{v.capacity}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div ref={canvasHostRef} className="w-full h-full" />
            )}

            {/* Honest Status Badge */}
            <div className="pointer-events-none absolute top-3 left-3 z-10 max-w-md">
              <div className="inline-flex items-center gap-2 bg-white/95 border border-brand-border rounded-xl px-3 py-1.5 shadow-sm text-[11px] text-brand-ink">
                <span className="w-2 h-2 rounded-full bg-brand-saffron flex-shrink-0" />
                <span>
                  {loadedGlbCount > 0
                    ? `Loaded ${loadedGlbCount}/9 Real Scan Assets`
                    : 'Built-in 3D Fleet & Street Visualization (GLB Scan Slots Ready)'}
                  {loadProgressPct !== null && ` · ${loadProgressPct}%`}
                </span>
              </div>
            </div>

            {loadError && (
              <div className="absolute top-12 left-3 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-rose-700 shadow-sm z-10">
                {loadError}
              </div>
            )}

            {validationReport && (
              <div className="absolute top-3 right-3 max-w-xs bg-white/95 border border-brand-border rounded-xl p-3 text-xs shadow-sm z-10">
                <p className="font-bold text-brand-ink mb-1">
                  GLB Validation ({localPreviewModel?.name})
                </p>
                <p className="text-brand-muted">
                  {validationReport.triangleCount.toLocaleString()} triangles · {validationReport.dimensions.length}m ×{' '}
                  {validationReport.dimensions.width}m × {validationReport.dimensions.height}m
                </p>
              </div>
            )}

            {isMobileViewport && !webglUnavailable && (
              <div className="absolute bottom-3 left-3 z-20">
                <button
                  type="button"
                  onClick={() => setTouchInteractive((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold shadow-md border transition-colors ${
                    touchInteractive
                      ? 'bg-brand-accent text-white border-brand-accent'
                      : 'bg-white text-brand-ink border-brand-border'
                  }`}
                >
                  <Hand size={14} />
                  {touchInteractive ? '3D Orbit Active (Tap to Scroll Page)' : 'Tap to Rotate & Zoom 3D'}
                </button>
              </div>
            )}

            {/* Selected Vehicle Inspection Card */}
            {selectedVehicle && (
              <div className="absolute bottom-3 right-3 left-3 sm:left-auto sm:w-80 bg-white border border-brand-border rounded-2xl p-4 shadow-card-hover z-20">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand-saffron">
                      360° Vehicle Focus · {selectedVehicle.bayLabel}
                    </p>
                    <h3 className="text-lg font-bold text-brand-ink">{selectedVehicle.name}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => flyToPreset('overview', null)}
                    aria-label="Close vehicle details"
                    className="p-1.5 rounded-lg hover:bg-brand-surface text-brand-muted"
                  >
                    <X size={16} />
                  </button>
                </div>

                {selectedVehicle.hasVerifiedPhoto ? (
                  <OptimizedImage
                    key={selectedVehicle.id}
                    src={selectedVehicle.image}
                    fallbackSrc={selectedVehicle.fallbackImage}
                    alt={`${selectedVehicle.name} reference`}
                    width={320}
                    height={160}
                    className="w-full h-28 object-cover rounded-xl mb-3 border border-brand-border"
                  />
                ) : (
                  <div className="w-full h-20 rounded-xl mb-3 bg-brand-surface border border-brand-border flex items-center justify-center px-3 text-center">
                    <span className="text-xs text-brand-muted">
                      Real {selectedVehicle.name} photo &amp; GLB scan pending capture
                    </span>
                  </div>
                )}

                <div className="text-xs text-brand-muted space-y-1 mb-3">
                  <p>
                    <strong className="text-brand-ink">Capacity:</strong> {selectedVehicle.capacity} ·{' '}
                    {selectedVehicle.fuel}
                  </p>
                  <p>
                    <strong className="text-brand-ink">Dimensions:</strong>{' '}
                    {selectedVehicle.dimensionsMeters.length}m × {selectedVehicle.dimensionsMeters.width}m ×{' '}
                    {selectedVehicle.dimensionsMeters.height}m
                  </p>
                  <p className="font-devanagari text-brand-ink">
                    Rear windshield: {config.business.windshieldInscription}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectVehicleForBooking(selectedVehicle.name)}
                    className="flex-1 bg-brand-accent hover:bg-brand-accent-dark text-white py-2 rounded-lg text-xs font-bold transition-colors"
                  >
                    Book {selectedVehicle.shortName}
                  </button>
                  <a
                    href={`https://wa.me/${config.business.whatsapp}?text=Hello%20Sanvariya%20Travels,%20I%20want%20a%20quote%20for%20${encodeURIComponent(selectedVehicle.name)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-brand-surface hover:bg-brand-border text-brand-ink py-2 rounded-lg text-xs font-semibold text-center flex items-center justify-center gap-1"
                  >
                    <MessageSquare size={13} className="text-brand-saffron" /> WhatsApp
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* 6-Vehicle Selection Bar */}
          <div className="px-4 sm:px-6 py-4 bg-white border-t border-brand-border">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {config.vehicles.map((v, idx) => {
                const active = selectedVehicleIdx === idx && viewMode === 'vehicle';
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => flyToPreset('vehicle', idx)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                      active
                        ? 'bg-brand-accent text-white border-brand-accent shadow-sm'
                        : 'bg-brand-surface text-brand-ink border-brand-border hover:border-brand-accent'
                    }`}
                  >
                    {v.name}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-brand-muted">
              <p className="font-medium text-brand-ink">
                Drag to rotate · Scroll/Pinch to zoom · Right-drag/Two-finger to pan · Click any vehicle to inspect 360°
              </p>
              <p>3D Fleet &amp; Ujjain Street Environment · GLB Photogrammetry Ready</p>
            </div>
          </div>
        </div>
      </div>

      {showPipelineModal && (
        <div
          className="fixed inset-0 z-50 bg-brand-ink/50 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pipeline-modal-title"
        >
          <div className="bg-white border border-brand-border rounded-2xl max-w-xl w-full p-6 shadow-card-hover max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 id="pipeline-modal-title" className="text-lg font-bold text-brand-ink">
                Photogrammetry &amp; 3D Scan Replacement Pipeline
              </h3>
              <button
                type="button"
                onClick={() => setShowPipelineModal(false)}
                className="p-1.5 rounded-lg hover:bg-brand-surface text-brand-muted"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>
            <p className="text-xs text-brand-muted mb-4 leading-relaxed">
              Because no external <code>.glb</code> scan files were present in your folder, the scene currently
              renders built-in smooth lofted 3D vehicles and an illustrative Ujjain commercial street. Whenever you
              add real photogrammetry <code>.glb</code> scans to <code>public/models/</code> and register them in{' '}
              <code>public/models/manifest.json</code>, they automatically replace the built-in models.
            </p>
            <ul className="space-y-1.5 text-xs text-brand-ink">
              <li>• Street &amp; Neighbours: <code>/models/street-environment.glb</code></li>
              <li>• Office Exterior &amp; Interior: <code>/models/office-exterior.glb</code></li>
              <li>• Real Office Wall Poster: <code>/images/office-poster.jpg</code></li>
              {sceneManifest.vehicles.map((v, i) => (
                <li key={v.vehicleId}>
                  • {config.vehicles[i].name}: <code>{v.glbUrl}</code>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
};

export default Real3DEnvironment;
