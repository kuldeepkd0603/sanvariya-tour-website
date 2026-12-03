import * as THREE from 'three';
import { type VehicleItem } from '../data/config';

export interface BuiltVehicle {
  group: THREE.Group;
  hitMeshes: THREE.Object3D[];
  disposables: THREE.Texture[];
}

interface Station {
  zRatio: number;
  bottomY: number;
  waistY: number;
  roofY: number;
  wBottom: number;
  wWaist: number;
  wRoof: number;
}

function getVehicleStations(id: string): Station[] {
  if (id === 'v1') {
    // Maruti Suzuki Dzire — grounded notchback sedan
    return [
      { zRatio: -0.5, bottomY: 0.16, waistY: 0.64, roofY: 0.66, wBottom: 0.8, wWaist: 0.82, wRoof: 0.72 },
      { zRatio: -0.44, bottomY: 0.13, waistY: 0.74, roofY: 0.76, wBottom: 0.94, wWaist: 0.96, wRoof: 0.84 },
      { zRatio: -0.32, bottomY: 0.13, waistY: 0.78, roofY: 0.95, wBottom: 0.98, wWaist: 0.99, wRoof: 0.8 },
      { zRatio: -0.16, bottomY: 0.13, waistY: 0.8, roofY: 1.0, wBottom: 1.0, wWaist: 1.0, wRoof: 0.8 },
      { zRatio: 0.06, bottomY: 0.13, waistY: 0.79, roofY: 0.98, wBottom: 1.0, wWaist: 1.0, wRoof: 0.8 },
      { zRatio: 0.21, bottomY: 0.13, waistY: 0.74, roofY: 0.75, wBottom: 0.98, wWaist: 0.98, wRoof: 0.84 },
      { zRatio: 0.37, bottomY: 0.14, waistY: 0.67, roofY: 0.68, wBottom: 0.94, wWaist: 0.94, wRoof: 0.82 },
      { zRatio: 0.46, bottomY: 0.16, waistY: 0.54, roofY: 0.56, wBottom: 0.86, wWaist: 0.86, wRoof: 0.74 },
      { zRatio: 0.5, bottomY: 0.19, waistY: 0.44, roofY: 0.46, wBottom: 0.74, wWaist: 0.74, wRoof: 0.66 },
    ];
  }

  if (id === 'v2') {
    // Maruti Suzuki Eeco — compact tall-boy micro-van
    return [
      { zRatio: -0.5, bottomY: 0.14, waistY: 0.72, roofY: 0.96, wBottom: 0.86, wWaist: 0.92, wRoof: 0.82 },
      { zRatio: -0.44, bottomY: 0.12, waistY: 0.74, roofY: 1.0, wBottom: 0.96, wWaist: 0.98, wRoof: 0.85 },
      { zRatio: -0.1, bottomY: 0.12, waistY: 0.75, roofY: 1.0, wBottom: 0.98, wWaist: 1.0, wRoof: 0.85 },
      { zRatio: 0.24, bottomY: 0.12, waistY: 0.74, roofY: 0.98, wBottom: 0.98, wWaist: 0.98, wRoof: 0.84 },
      { zRatio: 0.38, bottomY: 0.13, waistY: 0.68, roofY: 0.7, wBottom: 0.95, wWaist: 0.95, wRoof: 0.82 },
      { zRatio: 0.47, bottomY: 0.15, waistY: 0.56, roofY: 0.58, wBottom: 0.88, wWaist: 0.88, wRoof: 0.76 },
      { zRatio: 0.5, bottomY: 0.18, waistY: 0.46, roofY: 0.48, wBottom: 0.78, wWaist: 0.78, wRoof: 0.68 },
    ];
  }

  if (id === 'v3' || id === 'v4') {
    // Ertiga MPV / Toyota Innova — grounded aerodynamic MPV/SUV
    const hoodRise = id === 'v4' ? 0.72 : 0.69;
    return [
      { zRatio: -0.5, bottomY: 0.16, waistY: 0.72, roofY: 0.94, wBottom: 0.82, wWaist: 0.86, wRoof: 0.76 },
      { zRatio: -0.43, bottomY: 0.13, waistY: 0.78, roofY: 0.99, wBottom: 0.96, wWaist: 0.98, wRoof: 0.82 },
      { zRatio: -0.14, bottomY: 0.13, waistY: 0.79, roofY: 1.0, wBottom: 1.0, wWaist: 1.0, wRoof: 0.82 },
      { zRatio: 0.14, bottomY: 0.13, waistY: 0.77, roofY: 0.98, wBottom: 1.0, wWaist: 1.0, wRoof: 0.82 },
      { zRatio: 0.28, bottomY: 0.14, waistY: hoodRise, roofY: hoodRise + 0.02, wBottom: 0.98, wWaist: 0.98, wRoof: 0.84 },
      { zRatio: 0.42, bottomY: 0.15, waistY: 0.62, roofY: 0.64, wBottom: 0.92, wWaist: 0.92, wRoof: 0.8 },
      { zRatio: 0.48, bottomY: 0.17, waistY: 0.52, roofY: 0.54, wBottom: 0.84, wWaist: 0.84, wRoof: 0.74 },
      { zRatio: 0.5, bottomY: 0.2, waistY: 0.42, roofY: 0.44, wBottom: 0.74, wWaist: 0.74, wRoof: 0.66 },
    ];
  }

  // Force Urbania & Force Traveller — grounded commercial coach
  return [
    { zRatio: -0.5, bottomY: 0.16, waistY: 0.82, roofY: 0.96, wBottom: 0.88, wWaist: 0.9, wRoof: 0.82 },
    { zRatio: -0.44, bottomY: 0.14, waistY: 0.86, roofY: 1.0, wBottom: 0.98, wWaist: 0.99, wRoof: 0.87 },
    { zRatio: 0.0, bottomY: 0.14, waistY: 0.86, roofY: 1.0, wBottom: 1.0, wWaist: 1.0, wRoof: 0.87 },
    { zRatio: 0.3, bottomY: 0.14, waistY: 0.84, roofY: 0.98, wBottom: 0.98, wWaist: 0.99, wRoof: 0.85 },
    { zRatio: 0.41, bottomY: 0.15, waistY: 0.62, roofY: 0.64, wBottom: 0.94, wWaist: 0.94, wRoof: 0.82 },
    { zRatio: 0.48, bottomY: 0.17, waistY: 0.5, roofY: 0.52, wBottom: 0.86, wWaist: 0.86, wRoof: 0.76 },
    { zRatio: 0.5, bottomY: 0.2, waistY: 0.4, roofY: 0.42, wBottom: 0.76, wWaist: 0.76, wRoof: 0.68 },
  ];
}

function sampleStations(stations: Station[], t: number): Station {
  const zTarget = -0.5 + t;
  for (let i = 0; i < stations.length - 1; i++) {
    const a = stations[i];
    const b = stations[i + 1];
    if (zTarget >= a.zRatio && zTarget <= b.zRatio) {
      const f = (zTarget - a.zRatio) / Math.max(0.0001, b.zRatio - a.zRatio);
      const smooth = f * f * (3 - 2 * f);
      return {
        zRatio: zTarget,
        bottomY: THREE.MathUtils.lerp(a.bottomY, b.bottomY, smooth),
        waistY: THREE.MathUtils.lerp(a.waistY, b.waistY, smooth),
        roofY: THREE.MathUtils.lerp(a.roofY, b.roofY, smooth),
        wBottom: THREE.MathUtils.lerp(a.wBottom, b.wBottom, smooth),
        wWaist: THREE.MathUtils.lerp(a.wWaist, b.wWaist, smooth),
        wRoof: THREE.MathUtils.lerp(a.wRoof, b.wRoof, smooth),
      };
    }
  }
  return stations[stations.length - 1];
}

function buildLoftedBodyGeometry(id: string, width: number, height: number, length: number): THREE.BufferGeometry {
  const stations = getVehicleStations(id);
  const slices = 36;
  const ringPts = 14;
  const halfW = width / 2;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= slices; i++) {
    const t = i / slices;
    const st = sampleStations(stations, t);
    const z = st.zRatio * length;

    const yBot = st.bottomY * height;
    const yWaist = st.waistY * height;
    const yRoof = st.roofY * height;

    const xb = st.wBottom * halfW * 0.92;
    const xw = st.wWaist * halfW;
    const xr = st.wRoof * halfW;

    // 14 ring points:
    // j=0: bottom center (u=0)
    // j=1..3: right flank lower->waist
    // j=4..6: right greenhouse (waist -> roof corner) -> u=0.28..0.44
    // j=7: roof center (u=0.5)
    // j=8..10: left greenhouse -> u=0.56..0.72
    // j=11..13: left flank -> bottom (u=0.78..0.93)
    const ring: [number, number][] = [
      [0, yBot],
      [xb * 0.9, yBot + 0.02],
      [xw * 0.99, THREE.MathUtils.lerp(yBot, yWaist, 0.4)],
      [xw, THREE.MathUtils.lerp(yBot, yWaist, 0.85)],
      [xw * 0.97, yWaist],
      [THREE.MathUtils.lerp(xw, xr, 0.55), THREE.MathUtils.lerp(yWaist, yRoof, 0.52)],
      [xr * 0.95, yRoof - 0.02],
      [0, yRoof],
      [-xr * 0.95, yRoof - 0.02],
      [-THREE.MathUtils.lerp(xw, xr, 0.55), THREE.MathUtils.lerp(yWaist, yRoof, 0.52)],
      [-xw * 0.97, yWaist],
      [-xw, THREE.MathUtils.lerp(yBot, yWaist, 0.85)],
      [-xw * 0.99, THREE.MathUtils.lerp(yBot, yWaist, 0.4)],
      [-xb * 0.9, yBot + 0.02],
    ];

    for (let j = 0; j < ringPts; j++) {
      positions.push(ring[j][0], ring[j][1], z);
      uvs.push(j / ringPts, t);
    }
  }

  for (let i = 0; i < slices; i++) {
    for (let j = 0; j < ringPts; j++) {
      const nextJ = (j + 1) % ringPts;
      const a = i * ringPts + j;
      const b = (i + 1) * ringPts + j;
      const c = (i + 1) * ringPts + nextJ;
      const d = i * ringPts + nextJ;
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  // Note: rear & front caps get uv outside glass range so they stay pearl white
  const rearCenterIdx = positions.length / 3;
  positions.push(0, height * 0.42, -0.5 * length);
  uvs.push(0.02, 0.02);
  for (let j = 0; j < ringPts; j++) {
    const nextJ = (j + 1) % ringPts;
    indices.push(rearCenterIdx, j, nextJ);
  }

  const frontCenterIdx = positions.length / 3;
  positions.push(0, height * 0.36, 0.5 * length);
  uvs.push(0.02, 0.98);
  const baseFront = slices * ringPts;
  for (let j = 0; j < ringPts; j++) {
    const nextJ = (j + 1) % ringPts;
    indices.push(frontCenterIdx, baseFront + nextJ, baseFront + j);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates a flush 1024x1024 UV wrap texture for the lofted vehicle body:
 * - U (x): 0..1 around cross-section (0.28..0.44 = right greenhouse, 0.56..0.72 = left greenhouse)
 * - V (y): Note Canvas Y=0 corresponds to UV v=1 (front of car!), Y=1024 corresponds to UV v=0 (rear of car!).
 */
function createVehicleBodyUvTexture(id: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Pearl white factory paint base
    ctx.fillStyle = '#F7F9FA';
    ctx.fillRect(0, 0, 1024, 1024);

    const isSedan = id === 'v1';
    const isEeco = id === 'v2';
    const isCoach = id === 'v5' || id === 'v6';

    // Convert v (0=rear, 1=front) to canvas Y (0=front, 1024=rear)
    const vToY = (v: number) => (1 - v) * 1024;

    // 1. Dark Tinted Side Windows (flush along both curved flanks)
    const winVStart = isSedan ? 0.25 : 0.06;
    const winVEnd = isSedan ? 0.72 : isCoach ? 0.87 : 0.76;
    const yTop = vToY(winVEnd);
    const yBot = vToY(winVStart);

    // Right side window band (u ~ 0.295..0.445) & Left side window band (u ~ 0.555..0.705)
    const drawGlassBand = (x1: number, x2: number) => {
      const grad = ctx.createLinearGradient(x1, yTop, x2, yBot);
      grad.addColorStop(0, '#162432');
      grad.addColorStop(0.5, '#25394D');
      grad.addColorStop(1, '#111B24');
      ctx.fillStyle = grad;
      ctx.fillRect(x1, yTop, x2 - x1, yBot - yTop);

      // Subtle window highlight frame
      ctx.strokeStyle = '#0D131A';
      ctx.lineWidth = 4;
      ctx.strokeRect(x1, yTop, x2 - x1, yBot - yTop);
    };

    drawGlassBand(302, 456); // right side greenhouse
    drawGlassBand(568, 722); // left side greenhouse

    // Paint clean A/B/C/D pillars across side windows
    ctx.fillStyle = '#1B222A'; // blacked-out B/C pillars like modern Indian cars
    if (isSedan) {
      [vToY(0.49)].forEach((py) => {
        ctx.fillRect(300, py - 14, 158, 28);
        ctx.fillRect(566, py - 14, 158, 28);
      });
    } else if (isCoach) {
      [0.24, 0.42, 0.6, 0.76].forEach((pv) => {
        const py = vToY(pv);
        ctx.fillRect(300, py - 10, 158, 20);
        ctx.fillRect(566, py - 10, 158, 20);
      });
    } else {
      [0.28, 0.54].forEach((pv) => {
        const py = vToY(pv);
        ctx.fillRect(300, py - 14, 158, 28);
        ctx.fillRect(566, py - 14, 158, 28);
      });
    }

    // 2. Front Windshield (wraps smoothly across roof/front slope: u = 0.42..0.58)
    const wsStart = isSedan ? 0.69 : isCoach ? 0.84 : 0.73;
    const wsEnd = isSedan ? 0.84 : isCoach ? 0.94 : 0.88;
    const wsGrad = ctx.createLinearGradient(420, vToY(wsEnd), 604, vToY(wsStart));
    wsGrad.addColorStop(0, '#1B2D3E');
    wsGrad.addColorStop(0.5, '#2E455C');
    wsGrad.addColorStop(1, '#14202C');
    ctx.fillStyle = wsGrad;
    ctx.fillRect(422, vToY(wsEnd), 180, vToY(wsStart) - vToY(wsEnd));
    ctx.strokeStyle = '#0F161E';
    ctx.lineWidth = 4;
    ctx.strokeRect(422, vToY(wsEnd), 180, vToY(wsStart) - vToY(wsEnd));

    // 3. Rear Windshield (wraps cleanly across rear slope: u = 0.42..0.58)
    const rStart = isSedan ? 0.14 : 0.03;
    const rEnd = isSedan ? 0.27 : 0.11;
    ctx.fillStyle = '#172533';
    ctx.fillRect(426, vToY(rEnd), 172, vToY(rStart) - vToY(rEnd));
    ctx.strokeStyle = '#0F161E';
    ctx.lineWidth = 3;
    ctx.strokeRect(426, vToY(rEnd), 172, vToY(rStart) - vToY(rEnd));

    // 4. Door Shut Lines & Side Body Trim / Cladding
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.25)';
    ctx.lineWidth = 3;
    // Right flank shut lines (u = 0.14..0.30) & Left flank (u = 0.70..0.86)
    [0.24, 0.49, 0.72].forEach((dv) => {
      const dy = vToY(dv);
      ctx.beginPath();
      ctx.moveTo(145, dy);
      ctx.lineTo(304, dy);
      ctx.moveTo(720, dy);
      ctx.lineTo(879, dy);
      ctx.stroke();
    });

    // Black protective side rubbing strip (Dzire / Eeco / Urbania)
    if (isEeco) {
      // Classic Eeco brown/orange side decal stripe
      ctx.fillStyle = '#9A4E1C';
      ctx.fillRect(215, vToY(0.65), 14, vToY(0.15) - vToY(0.65));
      ctx.fillRect(795, vToY(0.65), 14, vToY(0.15) - vToY(0.65));
    } else if (id === 'v5') {
      // Force Urbania signature thick black side cladding along lower flank
      ctx.fillStyle = '#1E242B';
      ctx.fillRect(150, vToY(0.86), 48, vToY(0.06) - vToY(0.86));
      ctx.fillRect(826, vToY(0.86), 48, vToY(0.06) - vToY(0.86));
    } else {
      ctx.fillStyle = '#222831';
      ctx.fillRect(160, vToY(0.72), 14, vToY(0.2) - vToY(0.72));
      ctx.fillRect(850, vToY(0.72), 14, vToY(0.2) - vToY(0.72));
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFrontFasciaTexture(id: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const isEeco = id === 'v2';
    ctx.fillStyle = isEeco ? '#222831' : '#F4F6F8';
    ctx.fillRect(0, 0, 512, 256);

    if (isEeco) {
      ctx.fillStyle = '#F4F6F8';
      ctx.fillRect(0, 0, 512, 92);
    }

    if (id === 'v4') {
      ctx.fillStyle = '#181E26';
      ctx.beginPath();
      ctx.moveTo(148, 38);
      ctx.lineTo(364, 38);
      ctx.lineTo(390, 184);
      ctx.lineTo(122, 184);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#DCE2E8';
      ctx.lineWidth = 7;
      ctx.stroke();
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(156, 60, 200, 10);
      ctx.fillRect(150, 90, 212, 8);
    } else if (id === 'v5') {
      ctx.fillStyle = '#141920';
      ctx.fillRect(134, 42, 244, 118);
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 5;
      ctx.strokeRect(134, 42, 244, 118);
      ctx.fillStyle = '#E2E8F0';
      ctx.font = 'bold 26px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('URBANIA', 256, 98);
      ctx.fillStyle = '#1F262E';
      ctx.fillRect(42, 174, 428, 66);
    } else if (id === 'v6') {
      ctx.fillStyle = '#1A2029';
      ctx.fillRect(118, 52, 276, 98);
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 4;
      ctx.strokeRect(118, 52, 276, 98);
      ctx.fillStyle = '#E2E8F0';
      ctx.font = 'bold 22px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('TRAVELLER', 256, 108);
    } else if (id === 'v2') {
      ctx.fillStyle = '#161B22';
      ctx.fillRect(148, 36, 216, 62);
      ctx.fillStyle = '#D1D5DB';
      ctx.fillRect(154, 56, 204, 4);
      ctx.fillRect(154, 76, 204, 4);
    } else {
      ctx.fillStyle = '#171E28';
      ctx.fillRect(148, 48, 216, 86);
      ctx.strokeStyle = '#DCE2E8';
      ctx.lineWidth = 6;
      ctx.strokeRect(148, 48, 216, 86);
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(158, 86, 196, 7);
      ctx.fillStyle = '#1E252E';
      ctx.fillRect(126, 154, 260, 56);
    }

    const drawHeadlamp = (x: number, y: number, w: number, h: number) => {
      const grad = ctx.createLinearGradient(x, y, x + w, y + h);
      grad.addColorStop(0, '#EDF2F7');
      grad.addColorStop(1, '#BCC7D4');
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 3;
      ctx.strokeRect(x, y, w, h);
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(x + w * 0.52, y + h * 0.5, h * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(x < 256 ? x + 4 : x + w - 18, y + h - 16, 14, 10);
    };
    drawHeadlamp(28, 44, 100, 54);
    drawHeadlamp(384, 44, 100, 54);

    if (!isEeco) {
      [68, 444].forEach((fx) => {
        ctx.fillStyle = '#11161C';
        ctx.beginPath();
        ctx.arc(fx, 186, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FEF3C7';
        ctx.beginPath();
        ctx.arc(fx, 186, 10, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(186, 194, 140, 32);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.strokeRect(186, 194, 140, 32);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRearFasciaTexture(id: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const isEeco = id === 'v2';
    ctx.fillStyle = '#F3F5F7';
    ctx.fillRect(0, 0, 512, 256);

    ctx.fillStyle = isEeco ? '#222831' : '#DFE4EA';
    ctx.fillRect(0, 178, 512, 78);

    [22, 412].forEach((tx) => {
      ctx.fillStyle = '#B91C1C';
      ctx.fillRect(tx, 52, 78, 78);
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(tx + 10, 106, 58, 16);
    });

    ctx.fillStyle = '#CBD5E1';
    ctx.fillRect(130, 100, 252, 12);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(186, 146, 140, 30);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.strokeRect(186, 146, 140, 30);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createDetailedWheel(
  radius: number,
  tyreMat: THREE.Material,
  rimMat: THREE.Material,
  discMat: THREE.Material
): THREE.Group {
  const wheel = new THREE.Group();
  const width = 0.22;

  const pts = [
    new THREE.Vector2(radius * 0.62, -width / 2),
    new THREE.Vector2(radius * 0.92, -width * 0.52),
    new THREE.Vector2(radius, -width * 0.38),
    new THREE.Vector2(radius, width * 0.38),
    new THREE.Vector2(radius * 0.92, width * 0.52),
    new THREE.Vector2(radius * 0.62, width / 2),
  ];
  const tyreGeo = new THREE.LatheGeometry(pts, 32);
  tyreGeo.rotateZ(Math.PI / 2);
  const tyre = new THREE.Mesh(tyreGeo, tyreMat);
  tyre.castShadow = true;
  wheel.add(tyre);

  const rimDrum = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.62, radius * 0.62, width * 0.85, 24),
    discMat
  );
  rimDrum.rotation.z = Math.PI / 2;
  wheel.add(rimDrum);

  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.2, radius * 0.2, width * 0.96, 16),
    rimMat
  );
  hub.rotation.z = Math.PI / 2;
  wheel.add(hub);

  for (let s = 0; s < 5; s++) {
    const spoke = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.026, radius * 0.58, 8),
      rimMat
    );
    const angle = (s * Math.PI * 2) / 5;
    spoke.position.set(0.02, Math.sin(angle) * radius * 0.3, Math.cos(angle) * radius * 0.3);
    spoke.rotation.x = -angle + Math.PI / 2;
    wheel.add(spoke);
  }

  return wheel;
}

export function buildCurvedIndianVehicle3D(
  vehicle: VehicleItem,
  idx: number,
  logoTex: THREE.Texture,
  hindiTex: THREE.Texture
): BuiltVehicle {
  const { width, height, length } = vehicle.dimensionsMeters;
  const group = new THREE.Group();
  const hitMeshes: THREE.Object3D[] = [];
  const disposables: THREE.Texture[] = [];

  const bodyUvTex = createVehicleBodyUvTexture(vehicle.id);
  disposables.push(bodyUvTex);

  const paintMat = new THREE.MeshPhysicalMaterial({
    map: bodyUvTex,
    roughness: 0.22,
    metalness: 0.08,
    clearcoat: 0.88,
    clearcoatRoughness: 0.14,
  });
  const trimMat = new THREE.MeshStandardMaterial({ color: '#1B2128', roughness: 0.72 });
  const chromeMat = new THREE.MeshStandardMaterial({
    color: '#E2E8F0',
    metalness: 0.92,
    roughness: 0.14,
  });
  const tyreMat = new THREE.MeshStandardMaterial({ color: '#15191F', roughness: 0.88 });
  const rimMat = new THREE.MeshStandardMaterial({ color: '#DCE3E8', metalness: 0.82, roughness: 0.2 });
  const discMat = new THREE.MeshStandardMaterial({ color: '#2E3640', metalness: 0.6, roughness: 0.42 });

  // 1. Smooth Lofted Body with Flush UV-Mapped Windows, Pillars & Door Seams
  const loftedGeo = buildLoftedBodyGeometry(vehicle.id, width, height, length);
  const bodyMesh = new THREE.Mesh(loftedGeo, paintMat);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  bodyMesh.userData = { vehicleId: vehicle.id, vehicleIndex: idx };
  group.add(bodyMesh);
  hitMeshes.push(bodyMesh);

  const isSedan = vehicle.id === 'v1';
  const isCoach = vehicle.id === 'v5' || vehicle.id === 'v6';

  // 2. Front & Rear Fascia Plates (Grilles, Headlamps, Fog Lamps, Taillamps)
  const frontTex = createFrontFasciaTexture(vehicle.id);
  const rearTex = createRearFasciaTexture(vehicle.id);
  disposables.push(frontTex, rearTex);

  const fasciaH = height * 0.24;
  const frontFascia = new THREE.Mesh(
    new THREE.PlaneGeometry(width * 0.72, fasciaH),
    new THREE.MeshBasicMaterial({ map: frontTex })
  );
  frontFascia.position.set(0, height * 0.31, length * 0.496);
  frontFascia.userData = { vehicleId: vehicle.id, vehicleIndex: idx };
  group.add(frontFascia);
  hitMeshes.push(frontFascia);

  const rearFascia = new THREE.Mesh(
    new THREE.PlaneGeometry(width * 0.74, fasciaH),
    new THREE.MeshBasicMaterial({ map: rearTex })
  );
  rearFascia.rotation.y = Math.PI;
  rearFascia.position.set(0, height * 0.34, -length * 0.496);
  rearFascia.userData = { vehicleId: vehicle.id, vehicleIndex: idx };
  group.add(rearFascia);
  hitMeshes.push(rearFascia);

  // 3. Sculpted Side Mirrors, Door Handles & Roof Details
  const mirrorMat = new THREE.MeshStandardMaterial({ color: '#F7F9FA', roughness: 0.25 });
  [-1, 1].forEach((side) => {
    const mirror = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 10), mirrorMat);
    mirror.scale.set(1.25, 0.72, 0.95);
    mirror.position.set(side * (width * 0.51), height * 0.6, isCoach ? length * 0.32 : length * 0.18);
    group.add(mirror);

    const handle = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.11, 4, 8), chromeMat);
    handle.rotation.z = Math.PI / 2;
    handle.rotation.y = Math.PI / 2;
    handle.position.set(side * (width * 0.49), height * 0.54, 0.08);
    group.add(handle);
  });

  if (vehicle.id === 'v3' || vehicle.id === 'v4') {
    [-width * 0.34, width * 0.34].forEach((rx) => {
      const rail = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, length * 0.44, 4, 8), chromeMat);
      rail.rotation.x = Math.PI / 2;
      rail.position.set(rx, height + 0.02, -length * 0.08);
      group.add(rail);
    });
  } else if (isCoach) {
    const acPod = new THREE.Mesh(new THREE.CapsuleGeometry(width * 0.2, length * 0.26, 6, 12), mirrorMat);
    acPod.rotation.x = Math.PI / 2;
    acPod.scale.set(1.2, 1, 0.38);
    acPod.position.set(0, height + 0.04, -length * 0.08);
    group.add(acPod);
  }

  // 4. Detailed Alloy Wheels with Lathe Curved Tyres Resting Flat on y = 0
  const wheelRadius = isCoach ? 0.37 : isSedan ? 0.31 : 0.34;
  const zWheel = length * 0.31;
  const xWheel = width * 0.44;
  [
    [-xWheel, zWheel],
    [xWheel, zWheel],
    [-xWheel, -zWheel],
    [xWheel, -zWheel],
  ].forEach(([wx, wz]) => {
    const wheel = createDetailedWheel(wheelRadius, tyreMat, rimMat, discMat);
    wheel.position.set(wx, wheelRadius, wz);
    group.add(wheel);

    const archFlare = new THREE.Mesh(
      new THREE.TorusGeometry(wheelRadius * 1.12, 0.04, 8, 20, Math.PI),
      trimMat
    );
    archFlare.rotation.y = Math.PI / 2;
    archFlare.position.set(wx * 0.99, wheelRadius, wz);
    group.add(archFlare);
  });

  // 5. Minimal Bonnet Sanvariya Logo & Rear Windshield Hindi Inscription
  const bonnetLogo = new THREE.Mesh(
    new THREE.PlaneGeometry(Math.min(0.4, width * 0.24), 0.14),
    new THREE.MeshBasicMaterial({ map: logoTex, transparent: true })
  );
  bonnetLogo.rotation.x = -Math.PI / 2 + 0.24;
  bonnetLogo.position.set(0, height * 0.62, length * 0.37);
  group.add(bonnetLogo);

  const rearStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(width * 0.54, 0.1),
    new THREE.MeshBasicMaterial({ map: hindiTex })
  );
  rearStrip.rotation.y = Math.PI;
  rearStrip.position.set(0, height * 0.85, isSedan ? -length * 0.3 : -length * 0.475);
  group.add(rearStrip);

  return { group, hitMeshes, disposables };
}
