import * as THREE from 'three';

export interface StreetEnvironment {
  group: THREE.Group;
  posterMat: THREE.MeshBasicMaterial;
  disposables: THREE.Texture[];
}

function createAsphaltTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#373C42';
    ctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 8000; i++) {
      const x = (i * 73) % 512;
      const y = (i * 137) % 512;
      const shade = 44 + ((i * 19) % 36);
      ctx.fillStyle = `rgb(${shade}, ${shade + 2}, ${shade + 4})`;
      ctx.fillRect(x, y, 2, 2);
    }

    // Natural dusty Indian road edges
    ctx.fillStyle = 'rgba(146, 134, 114, 0.26)';
    ctx.fillRect(0, 0, 512, 56);
    ctx.fillRect(0, 456, 512, 56);

    ctx.fillStyle = 'rgba(235, 238, 240, 0.62)';
    ctx.fillRect(40, 250, 160, 10);
    ctx.fillRect(300, 250, 160, 10);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPaverApronTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#B5ADA0';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#979084';
    ctx.lineWidth = 2;
    for (let y = 0; y < 256; y += 32) {
      for (let x = 0; x < 256; x += 32) {
        ctx.fillStyle = (x + y) % 64 === 0 ? '#BEB6A9' : '#A9A194';
        ctx.fillRect(x + 1, y + 1, 30, 30);
        ctx.strokeRect(x, y, 32, 32);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWeatheredPlasterTexture(baseHex: string, accentHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);

    // Subtle Indian monsoon/plaster weathering variation
    for (let i = 0; i < 1600; i++) {
      const x = (i * 59) % 256;
      const y = (i * 97) % 256;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.035)' : 'rgba(255,255,255,0.04)';
      ctx.fillRect(x, y, 4, 8);
    }

    // Lower painted dado skirting strip common on Ujjain shops
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 212, 256, 44);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createShutterTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#5D6670';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 12) {
      ctx.fillStyle = '#3F464E';
      ctx.fillRect(0, y, 256, 3);
      ctx.fillStyle = '#8B95A1';
      ctx.fillRect(0, y + 3, 256, 2);
    }
    // Classic central lock bar
    ctx.fillStyle = '#2B3138';
    ctx.fillRect(108, 224, 40, 14);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPosterSlotTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 768, 512);
    ctx.strokeStyle = '#0F2C59';
    ctx.lineWidth = 10;
    ctx.strokeRect(18, 18, 732, 476);

    ctx.fillStyle = '#0F2C59';
    ctx.font = 'bold 34px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SANVARIYA TRAVELS — UJJAIN', 384, 150);

    ctx.fillStyle = '#D97706';
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.fillText('ORIGINAL OFFICE POSTER PLACEHOLDER', 384, 220);

    ctx.fillStyle = '#5A6778';
    ctx.font = '500 20px Inter, sans-serif';
    ctx.fillText('Upload your office wall poster at:', 384, 290);
    ctx.fillText('public/images/office-poster.jpg', 384, 335);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSkyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#6FA4D6');
    grad.addColorStop(0.55, '#BFD6EA');
    grad.addColorStop(0.8, '#E6ECF0');
    grad.addColorStop(1, '#D5CFC5');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 32, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildRoadsideTree(scale = 1): THREE.Group {
  const tree = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#5A4634', roughness: 0.92 });
  const leafMatA = new THREE.MeshStandardMaterial({ color: '#3F6338', roughness: 0.88 });
  const leafMatB = new THREE.MeshStandardMaterial({ color: '#4E7543', roughness: 0.88 });

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16 * scale, 0.24 * scale, 2.5 * scale, 10),
    trunkMat
  );
  trunk.position.y = 1.25 * scale;
  trunk.castShadow = true;
  tree.add(trunk);

  [
    [0, 3.0, 0, 1.35, leafMatA],
    [-0.75, 2.55, 0.4, 0.95, leafMatB],
    [0.8, 2.65, -0.35, 1.0, leafMatA],
    [0.2, 3.55, 0.25, 0.9, leafMatB],
  ].forEach(([cx, cy, cz, r, mat]) => {
    const crown = new THREE.Mesh(
      new THREE.DodecahedronGeometry((r as number) * scale, 1),
      mat as THREE.Material
    );
    crown.position.set((cx as number) * scale, (cy as number) * scale, (cz as number) * scale);
    crown.castShadow = true;
    tree.add(crown);
  });

  return tree;
}

export function buildUjjainStreetEnvironment(logoTex: THREE.Texture): StreetEnvironment {
  const group = new THREE.Group();
  const disposables: THREE.Texture[] = [];

  // 1. Daylight Sky Dome
  const skyTex = createSkyTexture();
  disposables.push(skyTex);
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(120, 24, 16),
    new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide })
  );
  group.add(skyDome);

  // 2. Surrounding Soil, Real Asphalt Street, Concrete Apron, Kerbs & Gutter
  const soilPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(180, 180),
    new THREE.MeshStandardMaterial({ color: '#9D9383', roughness: 0.96 })
  );
  soilPlane.rotation.x = -Math.PI / 2;
  soilPlane.position.y = -0.02;
  soilPlane.receiveShadow = true;
  group.add(soilPlane);

  const asphaltTex = createAsphaltTexture();
  disposables.push(asphaltTex);
  const road = new THREE.Mesh(
    new THREE.PlaneGeometry(110, 9.2),
    new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.86, metalness: 0.04 })
  );
  road.rotation.x = -Math.PI / 2;
  road.position.set(0, 0.005, 4.6);
  road.receiveShadow = true;
  group.add(road);

  const kerbMat = new THREE.MeshStandardMaterial({ color: '#9CA0A4', roughness: 0.88 });
  const gutter = new THREE.Mesh(
    new THREE.BoxGeometry(84, 0.02, 0.45),
    new THREE.MeshStandardMaterial({ color: '#696E73', roughness: 0.9 })
  );
  gutter.position.set(0, 0.01, -0.1);
  gutter.receiveShadow = true;
  group.add(gutter);

  const kerb = new THREE.Mesh(new THREE.BoxGeometry(84, 0.1, 0.24), kerbMat);
  kerb.position.set(0, 0.05, -0.45);
  kerb.receiveShadow = true;
  group.add(kerb);

  const paverTex = createPaverApronTexture();
  disposables.push(paverTex);
  const apron = new THREE.Mesh(
    new THREE.BoxGeometry(64, 0.08, 9.2),
    new THREE.MeshStandardMaterial({ map: paverTex, roughness: 0.85 })
  );
  apron.position.set(0, 0.04, -5.0);
  apron.receiveShadow = true;
  group.add(apron);

  const oppWalk = new THREE.Mesh(
    new THREE.BoxGeometry(84, 0.09, 2.2),
    new THREE.MeshStandardMaterial({ color: '#B0ABA1', roughness: 0.9 })
  );
  oppWalk.position.set(0, 0.045, 10.3);
  oppWalk.receiveShadow = true;
  group.add(oppWalk);

  const compoundWall = new THREE.Mesh(
    new THREE.BoxGeometry(72, 1.55, 0.3),
    new THREE.MeshStandardMaterial({ color: '#D7CCB9', roughness: 0.9 })
  );
  compoundWall.position.set(0, 0.78, 11.4);
  compoundWall.castShadow = true;
  compoundWall.receiveShadow = true;
  group.add(compoundWall);

  // 3. SANVARIYA TRAVELS COMMERCIAL OFFICE IN UJJAIN (Warm Sandstone Cream + Navy/Slate Trim)
  const officeGroup = new THREE.Group();
  officeGroup.position.set(0, 0.08, -7.8);

  const officeWallTex = createWeatheredPlasterTexture('#EFE7D8', '#C6BBA8');
  disposables.push(officeWallTex);
  const officePlasterMat = new THREE.MeshStandardMaterial({ map: officeWallTex, roughness: 0.88 });
  const navyTrimMat = new THREE.MeshStandardMaterial({ color: '#0F2C59', roughness: 0.65 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: '#2A3F52',
    transparent: true,
    opacity: 0.45,
    roughness: 0.1,
    clearcoat: 0.8,
  });
  const tileFloorMat = new THREE.MeshStandardMaterial({ color: '#DCD5C8', roughness: 0.75 });

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(10.6, 6.2, 0.25), officePlasterMat);
  backWall.position.set(0, 3.1, -2.5);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  officeGroup.add(backWall);

  [-5.3, 5.3].forEach((sx) => {
    const sWall = new THREE.Mesh(new THREE.BoxGeometry(0.25, 6.2, 5.2), officePlasterMat);
    sWall.position.set(sx, 3.1, 0);
    sWall.castShadow = true;
    sWall.receiveShadow = true;
    officeGroup.add(sWall);
  });

  const midSlab = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.24, 5.8), officePlasterMat);
  midSlab.position.set(0, 3.35, 0.2);
  midSlab.castShadow = true;
  officeGroup.add(midSlab);

  const parapet = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.85, 5.6), officePlasterMat);
  parapet.position.set(0, 6.4, 0.1);
  parapet.castShadow = true;
  officeGroup.add(parapet);

  const innerFloor = new THREE.Mesh(new THREE.PlaneGeometry(10.4, 5.0), tileFloorMat);
  innerFloor.rotation.x = -Math.PI / 2;
  innerFloor.position.set(0, 0.02, 0);
  innerFloor.receiveShadow = true;
  officeGroup.add(innerFloor);

  [-3.8, 3.8].forEach((fx) => {
    const pier = new THREE.Mesh(new THREE.BoxGeometry(3.0, 3.3, 0.26), officePlasterMat);
    pier.position.set(fx, 1.65, 2.5);
    pier.castShadow = true;
    officeGroup.add(pier);
  });

  [-1.75, 1.75].forEach((gx) => {
    const glassDoor = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.75, 0.06), glassMat);
    glassDoor.position.set(gx, 1.38, 2.5);
    officeGroup.add(glassDoor);
  });

  const upperFront = new THREE.Mesh(new THREE.BoxGeometry(10.8, 2.7, 0.25), officePlasterMat);
  upperFront.position.set(0, 4.75, 2.5);
  upperFront.castShadow = true;
  officeGroup.add(upperFront);

  [-2.8, 0, 2.8].forEach((wx) => {
    const win = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.25, 0.08), glassMat);
    win.position.set(wx, 4.85, 2.64);
    officeGroup.add(win);

    const chhajja = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.12, 0.55), officePlasterMat);
    chhajja.position.set(wx, 5.55, 2.85);
    chhajja.castShadow = true;
    officeGroup.add(chhajja);
  });

  // Original Sanvariya Signboard
  const signBack = new THREE.Mesh(
    new THREE.BoxGeometry(6.2, 1.25, 0.16),
    new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.45 })
  );
  signBack.position.set(0, 3.38, 3.15);
  signBack.castShadow = true;
  officeGroup.add(signBack);

  const signBorder = new THREE.Mesh(new THREE.BoxGeometry(6.36, 1.38, 0.12), navyTrimMat);
  signBorder.position.set(0, 3.38, 3.08);
  officeGroup.add(signBorder);

  const signLogo = new THREE.Mesh(
    new THREE.PlaneGeometry(5.5, 1.0),
    new THREE.MeshBasicMaterial({ map: logoTex, transparent: true })
  );
  signLogo.position.set(0, 3.38, 3.24);
  officeGroup.add(signLogo);

  const desk = new THREE.Mesh(
    new THREE.BoxGeometry(2.4, 0.9, 0.85),
    new THREE.MeshStandardMaterial({ color: '#A08060', roughness: 0.72 })
  );
  desk.position.set(1.7, 0.45, -1.2);
  desk.castShadow = true;
  officeGroup.add(desk);

  [1.0, 2.4].forEach((cx) => {
    const chair = new THREE.Mesh(
      new THREE.BoxGeometry(0.52, 0.82, 0.52),
      new THREE.MeshStandardMaterial({ color: '#2F3640', roughness: 0.8 })
    );
    chair.position.set(cx, 0.41, 0.05);
    officeGroup.add(chair);
  });

  const posterPlaceholderTex = createPosterSlotTexture();
  disposables.push(posterPlaceholderTex);
  const posterMat = new THREE.MeshBasicMaterial({ map: posterPlaceholderTex });
  const posterMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.48), posterMat);
  posterMesh.position.set(-2.0, 1.85, -2.35);
  officeGroup.add(posterMesh);

  group.add(officeGroup);

  // 4. REALISTIC UJJAIN NEIGHBOURING SHOPS (Distinct Indian Colours, Shutters, Balconies, Tanks)
  const shutterTex = createShutterTexture();
  disposables.push(shutterTex);
  const shutterMat = new THREE.MeshStandardMaterial({ map: shutterTex, roughness: 0.65, metalness: 0.42 });

  // Left Ujjain Shop Block (Warm Terracotta Ochre + Cream Plaster + Shutters + Blue Shutter Trim)
  const leftShopTex = createWeatheredPlasterTexture('#E4C59E', '#B56345');
  disposables.push(leftShopTex);
  const leftShop = new THREE.Group();
  leftShop.position.set(-12.2, 0.08, -7.7);

  const leftBody = new THREE.Mesh(
    new THREE.BoxGeometry(10.8, 6.8, 5.4),
    new THREE.MeshStandardMaterial({ map: leftShopTex, roughness: 0.9 })
  );
  leftBody.position.y = 3.4;
  leftBody.castShadow = true;
  leftBody.receiveShadow = true;
  leftShop.add(leftBody);

  const leftCornice = new THREE.Mesh(
    new THREE.BoxGeometry(11.1, 0.45, 5.7),
    new THREE.MeshStandardMaterial({ color: '#A34A32', roughness: 0.85 })
  );
  leftCornice.position.y = 3.35;
  leftShop.add(leftCornice);

  // Blue corrugated shop awning & two shutters
  const leftAwning = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 0.12, 1.25),
    new THREE.MeshStandardMaterial({ color: '#1F5685', roughness: 0.72 })
  );
  leftAwning.position.set(0, 2.85, 3.25);
  leftAwning.rotation.x = 0.22;
  leftAwning.castShadow = true;
  leftShop.add(leftAwning);

  [-2.6, 2.6].forEach((sx) => {
    const shutter = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.6), shutterMat);
    shutter.position.set(sx, 1.32, 2.72);
    leftShop.add(shutter);
  });

  const balcony = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 0.95, 0.9),
    new THREE.MeshStandardMaterial({ color: '#D4A882', roughness: 0.88 })
  );
  balcony.position.set(0, 4.05, 3.05);
  balcony.castShadow = true;
  leftShop.add(balcony);

  const waterTank = new THREE.Mesh(
    new THREE.CylinderGeometry(0.65, 0.65, 1.35, 16),
    new THREE.MeshStandardMaterial({ color: '#1B2026', roughness: 0.65 })
  );
  waterTank.position.set(-3.2, 7.45, -0.8);
  leftShop.add(waterTank);
  group.add(leftShop);

  // Right Ujjain Shop Block (Warm Mustard/Yellow-Ochre + Slate Trim + Ground Shop Shutter & Glass)
  const rightShopTex = createWeatheredPlasterTexture('#DFCF9E', '#7A6B52');
  disposables.push(rightShopTex);
  const rightBlock = new THREE.Group();
  rightBlock.position.set(12.6, 0.08, -7.8);

  const rightBody = new THREE.Mesh(
    new THREE.BoxGeometry(11.4, 8.6, 5.6),
    new THREE.MeshStandardMaterial({ map: rightShopTex, roughness: 0.88 })
  );
  rightBody.position.y = 4.3;
  rightBody.castShadow = true;
  rightBody.receiveShadow = true;
  rightBlock.add(rightBody);

  const rightAwning = new THREE.Mesh(
    new THREE.BoxGeometry(9.8, 0.2, 1.4),
    new THREE.MeshStandardMaterial({ color: '#8C3B2B', roughness: 0.75 })
  );
  rightAwning.position.set(0, 3.15, 3.35);
  rightAwning.rotation.x = 0.16;
  rightAwning.castShadow = true;
  rightBlock.add(rightAwning);

  const rightShutter = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.6), shutterMat);
  rightShutter.position.set(-2.4, 1.32, 2.82);
  rightBlock.add(rightShutter);

  const rightGlass = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.6, 0.1), glassMat);
  rightGlass.position.set(2.4, 1.32, 2.78);
  rightBlock.add(rightGlass);

  [-3.2, 0, 3.2].forEach((wx) => {
    [4.8, 7.1].forEach((wy) => {
      const frame = new THREE.Mesh(
        new THREE.BoxGeometry(1.78, 1.32, 0.08),
        new THREE.MeshStandardMaterial({ color: '#5E4B3B', roughness: 0.85 })
      );
      frame.position.set(wx, wy, 2.8);
      rightBlock.add(frame);

      const win = new THREE.Mesh(new THREE.BoxGeometry(1.56, 1.12, 0.1), glassMat);
      win.position.set(wx, wy, 2.82);
      rightBlock.add(win);
    });
  });
  group.add(rightBlock);

  // Farther background buildings in warm Indian pastel tones
  [-25.5, 25.5].forEach((bx, idx) => {
    const farBldg = new THREE.Mesh(
      new THREE.BoxGeometry(11, idx === 0 ? 5.6 : 6.8, 6),
      new THREE.MeshStandardMaterial({ color: idx === 0 ? '#D4B9A0' : '#B8C9C4', roughness: 0.9 })
    );
    farBldg.position.set(bx, idx === 0 ? 2.8 : 3.4, -8.2);
    farBldg.receiveShadow = true;
    group.add(farBldg);
  });

  // 5. Roadside Trees & Streetlight Poles
  [
    [-19.5, 0, -1.5, 1.15],
    [19.8, 0, -1.6, 1.05],
    [-11.0, 0, 10.4, 1.1],
    [7.5, 0, 10.4, 1.2],
  ].forEach(([tx, ty, tz, s]) => {
    const tree = buildRoadsideTree(s);
    tree.position.set(tx, ty, tz);
    group.add(tree);
  });

  const poleMat = new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.6, roughness: 0.45 });
  [-15, 15].forEach((px) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 6.2, 10), poleMat);
    pole.position.set(px, 3.1, 9.8);
    pole.castShadow = true;
    group.add(pole);

    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 1.4), poleMat);
    arm.position.set(px, 6.1, 9.15);
    group.add(arm);
  });

  return { group, posterMat, disposables };
}
