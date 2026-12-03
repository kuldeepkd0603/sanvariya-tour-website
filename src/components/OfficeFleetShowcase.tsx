import { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  ChevronLeft,
  ChevronRight,
  Users,
  Briefcase,
  Fuel,
  Snowflake,
  Camera,
  MessageSquare,
  Car,
  Info,
} from 'lucide-react';
import { config } from '../data/config';
import OptimizedImage from './OptimizedImage';

interface OfficeFleetShowcaseProps {
  onSelectVehicleForBooking: (vehicleName: string) => void;
}

const OfficeFleetShowcase = ({ onSelectVehicleForBooking }: OfficeFleetShowcaseProps) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const sectionRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const selectedIndexRef = useRef(selectedIndex);

  useEffect(() => {
    selectedIndexRef.current = selectedIndex;
  }, [selectedIndex]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Track visibility so Three.js pauses completely when scrolled off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Three.js Ujjain Commercial Office & Courtyard Backdrop
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host || prefersReducedMotion) return;

    // Skip heavy WebGL on very narrow mobile screens to preserve battery & 60fps scroll
    if (window.innerWidth < 768) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const width = host.clientWidth || 1200;
    const height = host.clientHeight || 460;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#dbe7f0');
    scene.fog = new THREE.Fog('#dbe7f0', 24, 64);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(-10.5, 3.2, 13.5);

    // Natural Indian morning daylight
    const hemiLight = new THREE.HemisphereLight('#f4f8ff', '#8e8577', 1.15);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight('#fff4df', 2.0);
    sunLight.position.set(12, 18, 14);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 50;
    sunLight.shadow.camera.left = -22;
    sunLight.shadow.camera.right = 22;
    sunLight.shadow.camera.top = 14;
    sunLight.shadow.camera.bottom = -10;
    scene.add(sunLight);

    // Courtyard ground pavers
    const groundGeo = new THREE.PlaneGeometry(72, 36);
    const groundMat = new THREE.MeshStandardMaterial({
      color: '#9aa0a6',
      roughness: 0.88,
      metalness: 0.05,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Subtle stone curb & parking bay lines
    const curbGeo = new THREE.BoxGeometry(44, 0.14, 0.5);
    const curbMat = new THREE.MeshStandardMaterial({ color: '#d8d2c7', roughness: 0.9 });
    const curb = new THREE.Mesh(curbGeo, curbMat);
    curb.position.set(0, 0.07, -3.5);
    curb.receiveShadow = true;
    scene.add(curb);

    const bayLineMat = new THREE.MeshBasicMaterial({ color: '#e8e2d5' });
    for (let i = -3; i <= 3; i++) {
      const lineGeo = new THREE.PlaneGeometry(0.08, 4.8);
      const line = new THREE.Mesh(lineGeo, bayLineMat);
      line.rotation.x = -Math.PI / 2;
      line.position.set(i * 4.4, 0.01, 0.8);
      scene.add(line);
    }

    // Realistic Indian commercial office building in background
    const officeGroup = new THREE.Group();
    officeGroup.position.set(0, 0, -6.2);

    const plasterWallMat = new THREE.MeshStandardMaterial({ color: '#f3efe6', roughness: 0.88 });
    const trimStoneMat = new THREE.MeshStandardMaterial({ color: '#333b48', roughness: 0.72 });
    const glassMat = new THREE.MeshStandardMaterial({
      color: '#1e354d',
      roughness: 0.16,
      metalness: 0.45,
    });

    // Main commercial block (2-storey realistic Ujjain travel office frontage)
    const mainBuilding = new THREE.Mesh(new THREE.BoxGeometry(22, 6.6, 5.2), plasterWallMat);
    mainBuilding.position.set(0, 3.3, 0);
    mainBuilding.castShadow = true;
    mainBuilding.receiveShadow = true;
    officeGroup.add(mainBuilding);

    // Ground floor portico overhang
    const overhang = new THREE.Mesh(new THREE.BoxGeometry(16, 0.38, 2.2), trimStoneMat);
    overhang.position.set(0, 3.3, 3.1);
    overhang.castShadow = true;
    officeGroup.add(overhang);

    // Entrance columns
    [-7.4, -2.5, 2.5, 7.4].forEach((cx) => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.45, 3.3, 0.45), trimStoneMat);
      col.position.set(cx, 1.65, 3.85);
      col.castShadow = true;
      officeGroup.add(col);
    });

    // Office glass storefront & entrance
    const storefront = new THREE.Mesh(new THREE.BoxGeometry(11.6, 2.7, 0.15), glassMat);
    storefront.position.set(0, 1.45, 2.65);
    officeGroup.add(storefront);

    // Upper floor windows
    [-6.5, -2.2, 2.2, 6.5].forEach((wx) => {
      const win = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.4, 0.12), glassMat);
      win.position.set(wx, 4.9, 2.65);
      officeGroup.add(win);
    });

    // Office fascia signboard backing
    const signBoard = new THREE.Mesh(
      new THREE.BoxGeometry(8.8, 1.55, 0.22),
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.45 })
    );
    signBoard.position.set(0, 4.25, 3.6);
    signBoard.castShadow = true;
    officeGroup.add(signBoard);

    const signFrame = new THREE.Mesh(
      new THREE.BoxGeometry(9.05, 1.78, 0.16),
      new THREE.MeshStandardMaterial({ color: '#0A1628', roughness: 0.5 })
    );
    signFrame.position.set(0, 4.25, 3.5);
    officeGroup.add(signFrame);

    // Load original Sanvariya logo onto signboard
    const textureLoader = new THREE.TextureLoader();
    const logoTex = textureLoader.load('/images/logo.png');
    logoTex.colorSpace = THREE.SRGBColorSpace;
    const logoMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(7.8, 1.25),
      new THREE.MeshBasicMaterial({ map: logoTex, transparent: true })
    );
    logoMesh.position.set(0, 4.25, 3.74);
    officeGroup.add(logoMesh);

    // Simple planter boxes & roadside greenery
    const planterMat = new THREE.MeshStandardMaterial({ color: '#b5aa99', roughness: 0.9 });
    const foliageMat = new THREE.MeshStandardMaterial({ color: '#3b6e4c', roughness: 0.85 });
    [-9.5, 9.5].forEach((px) => {
      const pot = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.65, 1.1), planterMat);
      pot.position.set(px, 0.33, 3.4);
      pot.castShadow = true;
      officeGroup.add(pot);

      const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75, 1), foliageMat);
      bush.position.set(px, 1.05, 3.4);
      bush.castShadow = true;
      officeGroup.add(bush);
    });

    scene.add(officeGroup);

    // Grounded subtle vehicle bay pads
    const padMat = new THREE.MeshStandardMaterial({ color: '#6b7280', roughness: 0.85 });
    config.vehicles.forEach((v, idx) => {
      const xPos = (idx - 2.5) * 4.4;
      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(2.6 * v.scaleFactor, 0.06, 4.2 * v.scaleFactor),
        padMat
      );
      pad.position.set(xPos, 0.03, 0.8);
      pad.receiveShadow = true;
      scene.add(pad);
    });

    let rafId = 0;
    let currentCamX = -10.5;
    let currentLookX = -8.5;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const idx = selectedIndexRef.current;
      const targetX = (idx - 2.5) * 4.2;
      currentCamX += (targetX - currentCamX) * 0.06;
      currentLookX += (targetX * 0.85 - currentLookX) * 0.06;

      camera.position.x = currentCamX;
      camera.lookAt(currentLookX, 2.0, -3.0);
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!host) return;
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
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
      logoTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [isVisible, prefersReducedMotion]);

  const activeVehicle = config.vehicles[selectedIndex];
  const prevVehicle = () =>
    setSelectedIndex((prev) => (prev === 0 ? config.vehicles.length - 1 : prev - 1));
  const nextVehicle = () =>
    setSelectedIndex((prev) => (prev === config.vehicles.length - 1 ? 0 : prev + 1));

  // Pan horizontal fleet rail smoothly left-to-right based on selected bay (desktop)
  const panOffsetPercent = (selectedIndex / (config.vehicles.length - 1)) * 22 - 11;

  return (
    <section
      id="fleet-showcase"
      ref={sectionRef}
      aria-labelledby="office-fleet-heading"
      className="py-20 lg:py-28 bg-brand-navy text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="eyebrow-gold text-brand-saffron mb-3">
              Ujjain Dispatch Forecourt · Complete 6-Vehicle Lineup
            </p>
            <h2 id="office-fleet-heading" className="section-heading-light mb-4">
              Sanvariya Travels Fleet Forecourt
            </h2>
            <div className="divider-gold mb-4" />
            <p className="text-slate-300 max-w-2xl text-base sm:text-lg leading-relaxed">
              Explore all six vehicle classes lined up from left to right — from the compact Maruti Suzuki Dzire
              to the 25-seater Mini Bus. Select any bay to pan the camera and inspect vehicle details.
            </p>
          </div>

          {/* Transparent Authenticity Notice */}
          <div className="bg-white/5 border border-brand-saffron/35 rounded-2xl px-4 py-3 max-w-md flex items-start gap-3">
            <Info size={18} className="text-brand-saffron flex-shrink-0 mt-0.5" />
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong className="text-white">Illustrative Dispatch Stage:</strong> Combines our verified vehicle
              photographs and original logo in a 3D Ujjain commercial courtyard. Actual office premises photos can
              be added once supplied.
            </p>
          </div>
        </div>

        {/* Panoramic 3D Forecourt + Parked 6-Vehicle Lineup */}
        <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-brand-charcoal shadow-2xl">
          {/* Top Stage Controls Bar */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-brand-navy/90 border-b border-white/10 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <Camera size={15} className="text-brand-saffron" />
              <span>
                Camera Focus:{' '}
                <strong className="text-white">{activeVehicle.name}</strong> ({selectedIndex + 1} of{' '}
                {config.vehicles.length})
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevVehicle}
                aria-label="Pan camera left to previous vehicle"
                className="p-2 rounded-full bg-white/10 hover:bg-brand-saffron hover:text-brand-navy transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={nextVehicle}
                aria-label="Pan camera right to next vehicle"
                className="p-2 rounded-full bg-white/10 hover:bg-brand-saffron hover:text-brand-navy transition-colors"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Interactive 3D Backdrop + Synchronized Real Vehicle Lineup (Desktop & Tablet) */}
          <div className="relative min-h-[420px] sm:min-h-[470px] flex flex-col justify-end overflow-hidden bg-gradient-to-b from-[#cfdce6] via-[#dce5ec] to-[#8f969e]">
            {/* Three.js Canvas Layer */}
            <div
              ref={canvasHostRef}
              aria-hidden="true"
              className="hidden md:block absolute inset-0 w-full h-full pointer-events-none"
            />

            {/* Fallback Architectural Signboard on Mobile (<768px) */}
            <div className="md:hidden relative z-10 px-4 pt-6 pb-2 flex flex-col items-center">
              <div className="bg-brand-navy px-4 py-2 rounded-xl border border-brand-saffron/40 shadow-lg mb-2">
                <OptimizedImage
                  src="/images/logo.webp"
                  fallbackSrc="/images/logo.png"
                  alt="Sanvariya Tour & Travels Signboard"
                  width={150}
                  height={48}
                  className="h-9 object-contain bg-white rounded-md px-2 py-0.5"
                />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-navy">
                Sanvariya Travels · Ujjain Fleet Bay
              </p>
            </div>

            {/* Soft Foreground Atmospheric Gradient for Ground Contact */}
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-brand-navy via-brand-navy/65 to-transparent pointer-events-none z-10" />

            {/* 6 Parked Vehicles Arranged Left-to-Right in Proportional Scale */}
            <div className="relative z-20 w-full px-3 sm:px-6 pb-6 pt-28 md:pt-44 overflow-x-auto md:overflow-hidden">
              <div
                style={{
                  transform: prefersReducedMotion
                    ? undefined
                    : `translateX(${-panOffsetPercent * 0.45}%)`,
                  transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="flex items-end justify-start md:justify-center gap-3 sm:gap-4 min-w-max md:min-w-0"
              >
                {config.vehicles.map((v, idx) => {
                  const isSelected = idx === selectedIndex;
                  // Keep physical scale hierarchy: Dzire < Eeco < Ertiga < Innova < Urbania < Mini Bus
                  const heightPx = Math.round(108 * v.scaleFactor);
                  const widthPx = Math.round(166 * v.scaleFactor);

                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      aria-pressed={isSelected}
                      aria-label={`Inspect ${v.name}`}
                      style={{
                        width: `${widthPx}px`,
                      }}
                      className={`group relative flex-shrink-0 text-left transition-all duration-500 focus:outline-none ${
                        isSelected ? '-translate-y-2 scale-[1.04]' : 'opacity-85 hover:opacity-100 hover:-translate-y-1'
                      }`}
                    >
                      {/* Realistic Ground Contact Shadow */}
                      <div
                        className={`mx-auto h-3 w-[88%] rounded-full blur-md transition-opacity ${
                          isSelected ? 'bg-black/75 opacity-95' : 'bg-black/55 opacity-70'
                        }`}
                        style={{ position: 'absolute', bottom: '-6px', left: '6%' }}
                      />

                      <div
                        style={{ height: `${heightPx}px` }}
                        className={`relative w-full rounded-xl overflow-hidden border-2 transition-all bg-brand-navy ${
                          isSelected
                            ? 'border-brand-saffron shadow-2xl ring-2 ring-brand-saffron/40'
                            : 'border-white/40 shadow-lg'
                        }`}
                      >
                        <OptimizedImage
                          src={v.image}
                          fallbackSrc={v.fallbackImage}
                          alt={`${v.name} parked in Sanvariya fleet bay ${idx + 1}`}
                          width={320}
                          height={210}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-transparent to-transparent" />
                        <span className="absolute bottom-1.5 left-2 right-2 text-[11px] font-bold text-white truncate">
                          {v.shortName}
                        </span>
                      </div>

                      <div className="mt-2.5 text-center">
                        <span
                          className={`inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                            isSelected
                              ? 'bg-brand-saffron text-brand-navy'
                              : 'bg-white/10 text-slate-300'
                          }`}
                        >
                          {v.capacity}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Selected Vehicle Information Panel */}
          <div className="bg-brand-navy-light/95 border-t border-white/10 p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-4">
                <div className="rounded-2xl overflow-hidden border border-white/15 aspect-[16/10] bg-brand-charcoal">
                  <OptimizedImage
                    key={activeVehicle.id}
                    src={activeVehicle.image}
                    fallbackSrc={activeVehicle.fallbackImage}
                    alt={activeVehicle.name}
                    width={640}
                    height={400}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-saffron">
                    {activeVehicle.bayLabel}
                  </span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/10 text-slate-200">
                    {activeVehicle.type}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-2">
                  {activeVehicle.name}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                  {activeVehicle.description}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-2.5">
                    <div className="flex items-center gap-1 text-brand-saffron mb-0.5">
                      <Users size={13} /> Capacity
                    </div>
                    <p className="font-semibold text-white">{activeVehicle.capacity}</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-2.5">
                    <div className="flex items-center gap-1 text-brand-saffron mb-0.5">
                      <Briefcase size={13} /> Luggage
                    </div>
                    <p className="font-semibold text-white">{activeVehicle.luggage}</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-2.5">
                    <div className="flex items-center gap-1 text-brand-saffron mb-0.5">
                      <Snowflake size={13} /> AC
                    </div>
                    <p className="font-semibold text-white">{activeVehicle.ac ? 'Full AC' : 'Non-AC'}</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-2.5">
                    <div className="flex items-center gap-1 text-brand-saffron mb-0.5">
                      <Fuel size={13} /> Fuel
                    </div>
                    <p className="font-semibold text-white">{activeVehicle.fuel}</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-3 flex flex-col gap-3">
                <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-slate-300">
                  <p className="text-brand-saffron-light font-devanagari font-semibold mb-1">
                    {config.business.windshieldInscription}
                  </p>
                  <p>Minimal bonnet emblem &amp; clean commercial finish — zero oversized door wraps.</p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectVehicleForBooking(activeVehicle.name)}
                  className="w-full bg-brand-saffron hover:bg-brand-gold text-brand-navy py-3 rounded-full font-bold text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <Car size={16} /> Select for Booking
                </button>
                <a
                  href={`https://wa.me/${config.business.whatsapp}?text=Hello%20Sanvariya%20Tour%20%26%20Travels%20🙏%0AI%20would%20like%20to%20book%20the%20${encodeURIComponent(activeVehicle.name)}%20(${encodeURIComponent(activeVehicle.capacity)}).%0APlease%20share%20availability%20and%20fare.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#1fb858] text-white py-3 rounded-full font-bold text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare size={16} /> Enquire on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfficeFleetShowcase;
