import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { config } from '../data/config';

interface Hero3DSceneProps {
  selectedBay: number | null;
  onSelectBay: (index: number | null) => void;
}

function createBayLabelTexture(index: number, label: string, sub: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#091324';
    ctx.fillRect(0, 0, 512, 128);

    ctx.strokeStyle = '#D4A24C';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 504, 120);

    ctx.fillStyle = '#D4A24C';
    ctx.font = 'bold 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`BAY 0${index + 1}`, 24, 48);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 34px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(label.toUpperCase(), 24, 96);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(sub, 488, 92);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createOfficeHeaderTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#091324';
    ctx.fillRect(0, 0, 1024, 160);
    ctx.fillStyle = '#D4A24C';
    ctx.fillRect(0, 148, 1024, 12);

    ctx.fillStyle = '#D4A24C';
    ctx.font = 'bold 28px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('UJJAIN HEAD OFFICE  ·  24×7 CAB DISPATCH  ·  +91 9302877673', 512, 56);

    ctx.fillStyle = '#F8FAFC';
    ctx.font = '600 32px "Noto Sans Devanagari", sans-serif';
    ctx.fillText('॥ जय श्री महाकाल ॥   •   सांवरिया सेठ की कृपा', 512, 114);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSoftShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 124);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
    grad.addColorStop(0.65, 'rgba(0, 0, 0, 0.25)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(canvas);
}

const Hero3DScene = ({ selectedBay, onSelectBay }: Hero3DSceneProps) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const selectedBayRef = useRef<number | null>(selectedBay);
  const onSelectBayRef = useRef(onSelectBay);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    selectedBayRef.current = selectedBay;
  }, [selectedBay]);

  useEffect(() => {
    onSelectBayRef.current = onSelectBay;
  }, [onSelectBay]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    obs.observe(container);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      obs.disconnect();
      return;
    }

    const isMobile = window.innerWidth < 768;
    const width = container.clientWidth || 1280;
    const height = container.clientHeight || 540;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.35 : 1.75));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#060E1E');
    scene.fog = new THREE.FogExp2('#060E1E', 0.017);

    const camera = new THREE.PerspectiveCamera(isMobile ? 52 : 41, width / height, 0.1, 140);
    camera.position.set(0, isMobile ? 5.8 : 4.9, isMobile ? 21.5 : 17.5);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false; // Never hijack vertical page scroll
    controls.enablePan = false;
    controls.minPolarAngle = 0.92;
    controls.maxPolarAngle = 1.45;
    controls.minAzimuthAngle = -0.62;
    controls.maxAzimuthAngle = 0.62;
    controls.target.set(0, 1.9, -2.5);

    // Track user drag so auto-camera doesn't fight manual orbit
    let isUserInteracting = false;
    controls.addEventListener('start', () => {
      isUserInteracting = true;
    });
    controls.addEventListener('end', () => {
      window.setTimeout(() => {
        isUserInteracting = false;
      }, 2200);
    });

    // Twilight Architectural Lighting
    const hemiLight = new THREE.HemisphereLight('#84a9d8', '#151b26', 0.95);
    scene.add(hemiLight);

    const moonKey = new THREE.DirectionalLight('#bfd6f6', 1.25);
    moonKey.position.set(-14, 22, 18);
    if (!isMobile) {
      moonKey.castShadow = true;
      moonKey.shadow.mapSize.set(1024, 1024);
      moonKey.shadow.camera.left = -22;
      moonKey.shadow.camera.right = 22;
      moonKey.shadow.camera.top = 16;
      moonKey.shadow.camera.bottom = -12;
    }
    scene.add(moonKey);

    // Warm Golden Architectural Porch & Signboard Glow
    const porchLightCenter = new THREE.PointLight('#ffbf69', 24, 24, 1.4);
    porchLightCenter.position.set(0, 4.3, -2.4);
    scene.add(porchLightCenter);

    const porchLightLeft = new THREE.PointLight('#ffbf69', 14, 18, 1.5);
    porchLightLeft.position.set(-7.5, 4.0, -1.8);
    scene.add(porchLightLeft);

    const porchLightRight = new THREE.PointLight('#ffbf69', 14, 18, 1.5);
    porchLightRight.position.set(7.5, 4.0, -1.8);
    scene.add(porchLightRight);

    // Forecourt Asphalt & Paving
    const groundGeo = new THREE.PlaneGeometry(110, 60);
    const groundMat = new THREE.MeshStandardMaterial({
      color: '#111827',
      roughness: 0.42,
      metalness: 0.22,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Raised Forecourt Sidewalk & Stone Curb in Front of Office
    const sidewalk = new THREE.Mesh(
      new THREE.BoxGeometry(34, 0.16, 4.4),
      new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.78 })
    );
    sidewalk.position.set(0, 0.08, -5.2);
    sidewalk.receiveShadow = true;
    scene.add(sidewalk);

    const goldCurb = new THREE.Mesh(
      new THREE.BoxGeometry(34, 0.06, 0.14),
      new THREE.MeshStandardMaterial({ color: '#D4A24C', emissive: '#593d11', roughness: 0.4 })
    );
    goldCurb.position.set(0, 0.16, -3.0);
    scene.add(goldCurb);

    // Foreground Highway Lane Striping
    const roadLineMat = new THREE.MeshBasicMaterial({ color: '#334155' });
    for (let x = -32; x <= 32; x += 4.2) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.12), roadLineMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(x, 0.015, 6.2);
      scene.add(dash);
    }

    // ─── REALISTIC UJJAIN COMMERCIAL OFFICE BUILDING ───
    const officeGroup = new THREE.Group();
    officeGroup.position.set(0, 0, -8.2);

    const facadeStoneMat = new THREE.MeshStandardMaterial({ color: '#1e2430', roughness: 0.75 });
    const trimCreamMat = new THREE.MeshStandardMaterial({ color: '#d6cfc2', roughness: 0.65 });
    const darkSlateMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.55 });
    const glassMat = new THREE.MeshStandardMaterial({
      color: '#1b3554',
      emissive: '#f59e0b',
      emissiveIntensity: 0.16,
      roughness: 0.15,
      metalness: 0.65,
    });
    const warmInteriorMat = new THREE.MeshStandardMaterial({
      color: '#ffedd5',
      emissive: '#f59e0b',
      emissiveIntensity: 0.65,
      roughness: 0.4,
    });

    // Main 2-Storey Office Structure
    const mainBlock = new THREE.Mesh(new THREE.BoxGeometry(27, 7.6, 5.4), facadeStoneMat);
    mainBlock.position.set(0, 3.8, 0);
    mainBlock.castShadow = true;
    mainBlock.receiveShadow = true;
    officeGroup.add(mainBlock);

    // Warm Architectural Accent Band & Parapet
    const cornice = new THREE.Mesh(new THREE.BoxGeometry(27.6, 0.35, 5.8), trimCreamMat);
    cornice.position.set(0, 7.65, 0.1);
    officeGroup.add(cornice);

    // Covered Entrance Canopy / Portico
    const portico = new THREE.Mesh(new THREE.BoxGeometry(19, 0.42, 2.8), darkSlateMat);
    portico.position.set(0, 3.65, 3.7);
    portico.castShadow = true;
    officeGroup.add(portico);

    const porticoTrim = new THREE.Mesh(
      new THREE.BoxGeometry(19.1, 0.08, 2.85),
      new THREE.MeshStandardMaterial({ color: '#D4A24C', emissive: '#6e4c14' })
    );
    porticoTrim.position.set(0, 3.88, 3.7);
    officeGroup.add(porticoTrim);

    // Portico Pillars
    [-9.0, -4.5, 4.5, 9.0].forEach((px) => {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.48, 3.65, 0.48), trimCreamMat);
      pillar.position.set(px, 1.825, 4.75);
      pillar.castShadow = true;
      officeGroup.add(pillar);
    });

    // Warm Interior Reception Glow + Glass Storefront
    const interiorBack = new THREE.Mesh(new THREE.PlaneGeometry(14.5, 2.9), warmInteriorMat);
    interiorBack.position.set(0, 1.65, 2.35);
    officeGroup.add(interiorBack);

    const storefrontGlass = new THREE.Mesh(new THREE.BoxGeometry(15.2, 3.1, 0.12), glassMat);
    storefrontGlass.position.set(0, 1.65, 2.72);
    officeGroup.add(storefrontGlass);

    // Upper Storey Office Windows
    [-9.2, -4.6, 0, 4.6, 9.2].forEach((wx) => {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.75, 0.18), darkSlateMat);
      frame.position.set(wx, 5.7, 2.68);
      officeGroup.add(frame);

      const pane = new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.48, 0.1), glassMat);
      pane.position.set(wx, 5.7, 2.75);
      officeGroup.add(pane);
    });

    // Illuminated Main Signboard with Original Sanvariya Logo
    const signBacking = new THREE.Mesh(
      new THREE.BoxGeometry(11.4, 2.15, 0.28),
      new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#fffbeb', emissiveIntensity: 0.25 })
    );
    signBacking.position.set(0, 4.95, 4.15);
    officeGroup.add(signBacking);

    const signBorder = new THREE.Mesh(
      new THREE.BoxGeometry(11.7, 2.4, 0.2),
      new THREE.MeshStandardMaterial({ color: '#D4A24C', emissive: '#6e4c14', metalness: 0.5, roughness: 0.3 })
    );
    signBorder.position.set(0, 4.95, 4.05);
    officeGroup.add(signBorder);

    const texLoader = new THREE.TextureLoader();
    const logoTex = texLoader.load('/images/logo.png');
    logoTex.colorSpace = THREE.SRGBColorSpace;
    const logoPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(10.2, 1.75),
      new THREE.MeshBasicMaterial({ map: logoTex, transparent: true })
    );
    logoPlane.position.set(0, 4.95, 4.31);
    officeGroup.add(logoPlane);

    // Secondary Ujjain Dispatch Strip Below Portico
    const headerTex = createOfficeHeaderTexture();
    const headerSign = new THREE.Mesh(
      new THREE.PlaneGeometry(12.2, 1.1),
      new THREE.MeshBasicMaterial({ map: headerTex })
    );
    headerSign.position.set(0, 3.1, 4.98);
    officeGroup.add(headerSign);

    // Architectural Planters & Warm Bollards Flanking the Office
    const planterMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.8 });
    const leafMat = new THREE.MeshStandardMaterial({ color: '#1f4d36', roughness: 0.85 });
    const bollardLampMat = new THREE.MeshStandardMaterial({
      color: '#fde68a',
      emissive: '#f59e0b',
      emissiveIntensity: 1.4,
    });

    [-12.2, -10.4, 10.4, 12.2].forEach((px) => {
      const pot = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.7, 1.2), planterMat);
      pot.position.set(px, 0.35, 3.9);
      officeGroup.add(pot);

      const shrub = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75, 1), leafMat);
      shrub.position.set(px, 1.15, 3.9);
      officeGroup.add(shrub);
    });

    [-13.5, 13.5].forEach((bx) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.1, 12), darkSlateMat);
      post.position.set(bx, 0.55, 5.2);
      officeGroup.add(post);

      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.22, 12), bollardLampMat);
      lamp.position.set(bx, 1.15, 5.2);
      officeGroup.add(lamp);
    });

    scene.add(officeGroup);

    // ─── ALL 6 REAL VEHICLES PARKED IN FRONT OF THE OFFICE ───
    const shadowTex = createSoftShadowTexture();
    const clickableMeshes: THREE.Object3D[] = [];
    const disposableTextures: THREE.Texture[] = [logoTex, headerTex, shadowTex];
    const bayGroups: { group: THREE.Group; ring: THREE.Mesh; baseX: number }[] = [];

    const baySpacing = 3.95;
    config.vehicles.forEach((vehicle, idx) => {
      const bayX = (idx - 2.5) * baySpacing;
      const bayGroup = new THREE.Group();
      bayGroup.position.set(bayX, 0, -0.3);

      // Angled subtle showcase orientation facing outward toward the viewer
      const angleY = (idx - 2.5) * -0.055;
      bayGroup.rotation.y = angleY;

      const w = 2.85 * vehicle.scaleFactor;
      const h = 1.92 * vehicle.scaleFactor;

      // Illuminated Parking Bay Plinth
      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.55, 0.08, 3.15),
        new THREE.MeshStandardMaterial({ color: '#111a2c', roughness: 0.45, metalness: 0.3 })
      );
      pad.position.set(0, 0.04, 0);
      pad.receiveShadow = true;
      bayGroup.add(pad);

      // Glowing Bay Outline Trim
      const ringGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 0.58, 0.09, 3.18));
      const ringMat = new THREE.LineBasicMaterial({ color: '#D4A24C', transparent: true, opacity: 0.45 });
      const ringLines = new THREE.LineSegments(ringGeo, ringMat);
      ringLines.position.set(0, 0.05, 0);
      bayGroup.add(ringLines);

      const highlightPad = new THREE.Mesh(
        new THREE.PlaneGeometry(w + 0.5, 3.1),
        new THREE.MeshBasicMaterial({
          color: '#D4A24C',
          transparent: true,
          opacity: 0.08,
        })
      );
      highlightPad.rotation.x = -Math.PI / 2;
      highlightPad.position.set(0, 0.085, 0);
      bayGroup.add(highlightPad);

      // Soft Contact Shadow Beneath Vehicle
      const shadowPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(w + 0.5, 2.3),
        new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.9 })
      );
      shadowPlane.rotation.x = -Math.PI / 2;
      shadowPlane.position.set(0, 0.09, 0.15);
      bayGroup.add(shadowPlane);

      // Real Vehicle Photo Mounted on Grounded 3D Showroom Stand
      const vTex = texLoader.load(vehicle.image, undefined, undefined, () => {
        texLoader.load(vehicle.fallbackImage);
      });
      vTex.colorSpace = THREE.SRGBColorSpace;
      disposableTextures.push(vTex);

      const cardBacking = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.1, h + 0.1, 0.09),
        new THREE.MeshStandardMaterial({ color: '#091324', roughness: 0.35, metalness: 0.55 })
      );
      cardBacking.position.set(0, h / 2 + 0.18, 0);
      cardBacking.castShadow = true;
      cardBacking.userData = { bayIndex: idx };
      bayGroup.add(cardBacking);

      const vehicleFace = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map: vTex })
      );
      vehicleFace.position.set(0, h / 2 + 0.18, 0.055);
      vehicleFace.userData = { bayIndex: idx };
      bayGroup.add(vehicleFace);

      // Grounded Front Bay Nameplate
      const labelTex = createBayLabelTexture(idx, vehicle.shortName, vehicle.capacity);
      disposableTextures.push(labelTex);
      const labelPlate = new THREE.Mesh(
        new THREE.PlaneGeometry(w * 0.92, 0.48),
        new THREE.MeshBasicMaterial({ map: labelTex })
      );
      labelPlate.rotation.x = -0.58;
      labelPlate.position.set(0, 0.25, 1.32);
      labelPlate.userData = { bayIndex: idx };
      bayGroup.add(labelPlate);

      clickableMeshes.push(cardBacking, vehicleFace, labelPlate);
      bayGroups.push({ group: bayGroup, ring: highlightPad, baseX: bayX });
      scene.add(bayGroup);
    });

    // Raycaster for direct 3D vehicle click & hover cursor
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const handlePointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const handlePointerUp = (e: PointerEvent) => {
      // Distinguish click from drag orbit
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const bayIdx = hits[0].object.userData?.bayIndex;
        if (typeof bayIdx === 'number') {
          onSelectBayRef.current(bayIdx);
        }
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);

    let rafId = 0;
    let elapsed = 0;
    const desiredCamPos = new THREE.Vector3();
    const desiredTarget = new THREE.Vector3();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisibleRef.current) return;

      elapsed += 0.016;
      const bay = selectedBayRef.current;

      // Highlight selected bay pad smoothly
      bayGroups.forEach((b, i) => {
        const mat = b.ring.material as THREE.MeshBasicMaterial;
        const active = bay === i;
        mat.opacity += ((active ? 0.38 : 0.06) - mat.opacity) * 0.1;
        b.group.position.y += ((active ? 0.12 : 0) - b.group.position.y) * 0.1;
      });

      if (!isUserInteracting) {
        if (bay === null) {
          // Gentle panoramic overview of the Ujjain office + all 6 vehicles
          const driftX = Math.sin(elapsed * 0.25) * 1.4;
          desiredCamPos.set(driftX, isMobile ? 6.0 : 4.9, isMobile ? 22.0 : 17.6);
          desiredTarget.set(driftX * 0.35, 2.0, -2.8);
        } else {
          const focusX = (bay - 2.5) * baySpacing;
          desiredCamPos.set(focusX * 0.92, isMobile ? 3.2 : 2.65, isMobile ? 8.2 : 6.6);
          desiredTarget.set(focusX, 1.55, -0.5);
        }
        camera.position.lerp(desiredCamPos, 0.055);
        controls.target.lerp(desiredTarget, 0.065);
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      obs.disconnect();
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      controls.dispose();
      disposableTextures.forEach((t) => t.dispose());
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" aria-label="Interactive 3D view of Sanvariya Travels Ujjain office and 6-vehicle fleet" />;
};

export default Hero3DScene;
