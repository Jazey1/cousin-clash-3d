// Red Light, Green Light — Stylized 3D Courtyard & Guardian Robot Builder & Animator

export const REDLIGHT_TUNING = {
  moveSpeed: 12.2,
  boostMult: 1.38,
  gravity: 32,
  jumpVelocity: 11.5
};

export const REDLIGHT_MAP = {
  width: 32,
  startZ: 48,
  finishZ: -48,
  checkpoints: [24, 0, -24],
  obstacles: [
    { x: -7, z: 32, w: 4, h: 2.5, d: 2 },
    { x: 7, z: 20, w: 4, h: 2.5, d: 2 },
    { x: 0, z: 8, w: 6, h: 2.5, d: 2 },
    { x: -8, z: -8, w: 4, h: 2.5, d: 2 },
    { x: 8, z: -20, w: 4, h: 2.5, d: 2 },
    { x: 0, z: -34, w: 5, h: 2.5, d: 2 }
  ]
};

export const REDLIGHT_THEMES = {
  classic: {
    name: 'Playground Courtyard',
    floorBase: '#e8c48e',
    floorAlt: '#ddb478',
    laneStripe: '#fff7ed',
    curbColor: 0xf97316,
    wallMain: 0xfef3c7,
    wallTrim: 0x0ea5e9,
    archMain: 0xf43f5e,
    archAccent: 0xfacc15,
    obstacleMain: 0x3b82f6,
    obstacleTrim: 0xfacc15,
    checkpointColor: 0x38bdf8,
    robotBody: 0xec4899,
    robotAccent: 0xfacc15,
    robotJoint: 0x334155,
    robotHeadColor: 0xf8fafc,
    backdrop: 0x7dd3fc,
    groundSkirt: 0x4ade80,
    crowdColors: [0xf43f5e, 0x3b82f6, 0xfacc15, 0x22c55e, 0xa855f7, 0xf97316],
    floorRoughness: 0.78,
    floorMetalness: 0.05
  },
  cyber: {
    name: 'Neon Laser Corridor',
    floorBase: '#0f172a',
    floorAlt: '#16223d',
    laneStripe: '#38bdf8',
    curbColor: 0x06b6d4,
    wallMain: 0x0b1120,
    wallTrim: 0xd946ef,
    archMain: 0x1e293b,
    archAccent: 0x22d3ee,
    obstacleMain: 0x1e1b4b,
    obstacleTrim: 0xe879f9,
    checkpointColor: 0x22d3ee,
    robotBody: 0x1e293b,
    robotAccent: 0x22d3ee,
    robotJoint: 0x0f172a,
    robotHeadColor: 0x334155,
    backdrop: 0x020617,
    groundSkirt: 0x090d1f,
    crowdColors: [0x22d3ee, 0xe879f9, 0x38bdf8, 0xa855f7, 0xf43f5e],
    floorRoughness: 0.35,
    floorMetalness: 0.45
  },
  volcano: {
    name: 'Obsidian Bridge',
    floorBase: '#1c1917',
    floorAlt: '#292524',
    laneStripe: '#f97316',
    curbColor: 0xea580c,
    wallMain: 0x261d1b,
    wallTrim: 0xf97316,
    archMain: 0x1c1412,
    archAccent: 0xfbbf24,
    obstacleMain: 0x44403c,
    obstacleTrim: 0xf97316,
    checkpointColor: 0xfb923c,
    robotBody: 0x292524,
    robotAccent: 0xf97316,
    robotJoint: 0x171211,
    robotHeadColor: 0x44403c,
    backdrop: 0x2a0f0a,
    groundSkirt: 0xdc2626,
    crowdColors: [0xf97316, 0xfacc15, 0xef4444, 0xfb923c, 0xfef08a],
    floorRoughness: 0.62,
    floorMetalness: 0.25
  },
  glacier: {
    name: 'Frozen Runway',
    floorBase: '#bae6fd',
    floorAlt: '#e0f2fe',
    laneStripe: '#ffffff',
    curbColor: 0x0284c7,
    wallMain: 0xe0f2fe,
    wallTrim: 0x38bdf8,
    archMain: 0x7dd3fc,
    archAccent: 0xe0f2fe,
    obstacleMain: 0x38bdf8,
    obstacleTrim: 0xf0f9ff,
    checkpointColor: 0x0ea5e9,
    robotBody: 0x0284c7,
    robotAccent: 0x7dd3fc,
    robotJoint: 0x1e3a8a,
    robotHeadColor: 0xf0f9ff,
    backdrop: 0x0c4a6e,
    groundSkirt: 0x93c5fd,
    crowdColors: [0x38bdf8, 0xe0f2fe, 0x818cf8, 0x22d3ee, 0xffffff],
    floorRoughness: 0.16,
    floorMetalness: 0.22
  },
  candy: {
    name: 'Gingerbread Lane',
    floorBase: '#c28353',
    floorAlt: '#d49566',
    laneStripe: '#fff1f2',
    curbColor: 0xf472b6,
    wallMain: 0xfce7f3,
    wallTrim: 0xec4899,
    archMain: 0xf472b6,
    archAccent: 0x6ee7b7,
    obstacleMain: 0xf43f5e,
    obstacleTrim: 0xfef08a,
    checkpointColor: 0x34d399,
    robotBody: 0xf472b6,
    robotAccent: 0x6ee7b7,
    robotJoint: 0x831843,
    robotHeadColor: 0xfff1f2,
    backdrop: 0xfbcfe8,
    groundSkirt: 0xf9a8d4,
    crowdColors: [0xf472b6, 0x6ee7b7, 0xfde047, 0xc084fc, 0x38bdf8],
    floorRoughness: 0.55,
    floorMetalness: 0.08
  },
  desert: {
    name: 'Pharaoh Hall',
    floorBase: '#eab676',
    floorAlt: '#d99e5b',
    laneStripe: '#fef3c7',
    curbColor: 0x1d4ed8,
    wallMain: 0xd9a05b,
    wallTrim: 0xf59e0b,
    archMain: 0xc28a46,
    archAccent: 0x2563eb,
    obstacleMain: 0xb47b38,
    obstacleTrim: 0xfacc15,
    checkpointColor: 0xfbbf24,
    robotBody: 0xd97706,
    robotAccent: 0x2563eb,
    robotJoint: 0x451a03,
    robotHeadColor: 0xfde68a,
    backdrop: 0xf59e0b,
    groundSkirt: 0xc98a42,
    crowdColors: [0xfacc15, 0x2563eb, 0x06b6d4, 0xf97316, 0xfef3c7],
    floorRoughness: 0.82,
    floorMetalness: 0.14
  },
  moon: {
    name: 'Lunar Base Runway',
    floorBase: '#64748b',
    floorAlt: '#475569',
    laneStripe: '#e2e8f0',
    curbColor: 0xfacc15,
    wallMain: 0x334155,
    wallTrim: 0x38bdf8,
    archMain: 0x94a3b8,
    archAccent: 0xfacc15,
    obstacleMain: 0x475569,
    obstacleTrim: 0x38bdf8,
    checkpointColor: 0x7dd3fc,
    robotBody: 0xe2e8f0,
    robotAccent: 0x38bdf8,
    robotJoint: 0x1e293b,
    robotHeadColor: 0xf8fafc,
    backdrop: 0x020617,
    groundSkirt: 0x334155,
    crowdColors: [0xe2e8f0, 0x38bdf8, 0xfacc15, 0x818cf8, 0x94a3b8],
    floorRoughness: 0.72,
    floorMetalness: 0.34
  },
  jungle: {
    name: 'Vine Bridge',
    floorBase: '#785134',
    floorAlt: '#634128',
    laneStripe: '#bef264',
    curbColor: 0x16a34a,
    wallMain: 0x3f6212,
    wallTrim: 0x4ade80,
    archMain: 0x573b26,
    archAccent: 0x22c55e,
    obstacleMain: 0x57534e,
    obstacleTrim: 0x4ade80,
    checkpointColor: 0x84cc16,
    robotBody: 0x57534e,
    robotAccent: 0x4ade80,
    robotJoint: 0x292524,
    robotHeadColor: 0x78716c,
    backdrop: 0x14532d,
    groundSkirt: 0x15803d,
    crowdColors: [0x22c55e, 0xfacc15, 0xf97316, 0x84cc16, 0x38bdf8],
    floorRoughness: 0.85,
    floorMetalness: 0.06
  },
  sunset: {
    name: 'Retro Arcade',
    floorBase: '#1e1038',
    floorAlt: '#2a164d',
    laneStripe: '#fb7185',
    curbColor: 0xf97316,
    wallMain: 0x170b2b,
    wallTrim: 0xf43f5e,
    archMain: 0x3b0764,
    archAccent: 0xfb923c,
    obstacleMain: 0x4c1d95,
    obstacleTrim: 0xfacc15,
    checkpointColor: 0xf472b6,
    robotBody: 0x6d28d9,
    robotAccent: 0xfb923c,
    robotJoint: 0x1e1b4b,
    robotHeadColor: 0xf43f5e,
    backdrop: 0x3b0764,
    groundSkirt: 0x130724,
    crowdColors: [0xfb7185, 0xfb923c, 0xfacc15, 0xc084fc, 0x22d3ee],
    floorRoughness: 0.38,
    floorMetalness: 0.38
  },
  cosmic: {
    name: 'Starlight Deck',
    floorBase: '#0b1026',
    floorAlt: '#131b3a',
    laneStripe: '#c084fc',
    curbColor: 0x818cf8,
    wallMain: 0x0f172a,
    wallTrim: 0xa855f7,
    archMain: 0x1e1b4b,
    archAccent: 0xfef08a,
    obstacleMain: 0x312e81,
    obstacleTrim: 0x38bdf8,
    checkpointColor: 0xc084fc,
    robotBody: 0x4338ca,
    robotAccent: 0xfef08a,
    robotJoint: 0x0f172a,
    robotHeadColor: 0xe0e7ff,
    backdrop: 0x030712,
    groundSkirt: 0x070b1a,
    crowdColors: [0x38bdf8, 0xc084fc, 0xfef08a, 0xf472b6, 0x818cf8],
    floorRoughness: 0.28,
    floorMetalness: 0.42
  }
};

const SIGNAL_COLORS = {
  green: 0x22c55e,
  yellow: 0xfacc15,
  red: 0xef4444
};

function getTheme(variant) {
  const key = variant && typeof variant.theme === 'string' ? variant.theme.toLowerCase() : 'classic';
  return REDLIGHT_THEMES[key] || REDLIGHT_THEMES.classic;
}

function createRunwayTexture(THREE, theme, themeKey) {
  if (typeof document === 'undefined') return null;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const w = canvas.width;
  const h = canvas.height;

  // Base floor fill
  ctx.fillStyle = theme.floorBase;
  ctx.fillRect(0, 0, w, h);

  // Alternating longitudinal lane bands (6 lanes)
  const laneCount = 6;
  const margin = 28;
  const innerW = w - margin * 2;
  const laneW = innerW / laneCount;

  for (let i = 0; i < laneCount; i++) {
    if (i % 2 === 1) {
      ctx.fillStyle = theme.floorAlt;
      ctx.fillRect(margin + i * laneW, 0, laneW, h);
    }
  }

  // Subtle cross-tile / plank / grid lines depending on theme
  ctx.save();
  ctx.globalAlpha = themeKey === 'cyber' || themeKey === 'sunset' || themeKey === 'cosmic' ? 0.25 : 0.12;
  ctx.strokeStyle = theme.laneStripe;
  ctx.lineWidth = 2;
  const rowStep = 32;
  for (let y = 0; y <= h; y += rowStep) {
    ctx.beginPath();
    ctx.moveTo(margin, y);
    ctx.lineTo(w - margin, y);
    ctx.stroke();
  }
  ctx.restore();

  // Theme-specific surface details
  if (themeKey === 'cosmic' || themeKey === 'moon') {
    ctx.save();
    for (let i = 0; i < 90; i++) {
      const sx = ((i * 73) % (w - 40)) + 20;
      const sy = ((i * 137) % (h - 40)) + 20;
      const r = themeKey === 'moon' ? (i % 4) + 2 : (i % 2) + 1;
      ctx.fillStyle = themeKey === 'moon' ? 'rgba(15,23,42,0.22)' : 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  } else if (themeKey === 'volcano') {
    ctx.save();
    ctx.strokeStyle = 'rgba(249, 115, 22, 0.32)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 14; i++) {
      const y0 = i * 74 + 20;
      ctx.beginPath();
      ctx.moveTo(margin, y0);
      ctx.lineTo(w * 0.35, y0 + 18);
      ctx.lineTo(w * 0.65, y0 - 12);
      ctx.lineTo(w - margin, y0 + 14);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Crisp lane divider stripes
  ctx.save();
  ctx.fillStyle = theme.laneStripe;
  ctx.globalAlpha = 0.85;
  for (let i = 1; i < laneCount; i++) {
    const lx = margin + i * laneW - 2;
    for (let y = 16; y < h - 16; y += 44) {
      ctx.fillRect(lx, y, 4, 24);
    }
  }

  // Solid outer boundary stripes
  ctx.globalAlpha = 0.95;
  ctx.fillRect(margin - 6, 0, 8, h);
  ctx.fillRect(w - margin - 2, 0, 8, h);
  ctx.restore();

  // Hazard chevrons along outer shoulders
  ctx.save();
  ctx.fillStyle = theme.floorAlt;
  ctx.fillRect(0, 0, margin - 6, h);
  ctx.fillRect(w - margin + 6, 0, margin - 6, h);
  ctx.fillStyle = theme.laneStripe;
  ctx.globalAlpha = 0.35;
  for (let y = 0; y < h; y += 32) {
    ctx.fillRect(4, y, margin - 14, 14);
    ctx.fillRect(w - margin + 10, y, margin - 14, 14);
  }
  ctx.restore();

  // Forward directional arrows painted down the center lane
  ctx.save();
  ctx.fillStyle = theme.laneStripe;
  ctx.globalAlpha = 0.22;
  for (let y = 140; y < h - 120; y += 170) {
    ctx.beginPath();
    ctx.moveTo(w * 0.5, y - 28);
    ctx.lineTo(w * 0.5 + 34, y + 18);
    ctx.lineTo(w * 0.5 + 14, y + 18);
    ctx.lineTo(w * 0.5, y - 2);
    ctx.lineTo(w * 0.5 - 14, y + 18);
    ctx.lineTo(w * 0.5 - 34, y + 18);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 2);
  if ('colorSpace' in texture && THREE.SRGBColorSpace) {
    texture.colorSpace = THREE.SRGBColorSpace;
  }
  return texture;
}

function createCheckeredTexture(THREE, lightHex = '#ffffff', darkHex = '#0f172a') {
  if (typeof document === 'undefined') return null;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const cols = 16;
  const rows = 4;
  const cw = canvas.width / cols;
  const ch = canvas.height / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      ctx.fillStyle = (r + c) % 2 === 0 ? lightHex : darkHex;
      ctx.fillRect(c * cw, r * ch, cw, ch);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  if ('colorSpace' in texture && THREE.SRGBColorSpace) {
    texture.colorSpace = THREE.SRGBColorSpace;
  }
  return texture;
}

function createStartLineTexture(THREE, accentHex = '#22c55e') {
  if (typeof document === 'undefined') return null;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = accentHex;
  for (let x = -64; x < canvas.width + 64; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 24, 0);
    ctx.lineTo(x + 48, canvas.height);
    ctx.lineTo(x + 24, canvas.height);
    ctx.closePath();
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  if ('colorSpace' in texture && THREE.SRGBColorSpace) {
    texture.colorSpace = THREE.SRGBColorSpace;
  }
  return texture;
}

function buildGoldenCrown(THREE, animatedMeshes) {
  const crownGroup = new THREE.Group();
  crownGroup.position.set(0, 7.6, REDLIGHT_MAP.finishZ);

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0xd97706,
    emissiveIntensity: 0.45,
    roughness: 0.22,
    metalness: 0.85
  });

  const velvetMat = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    emissive: 0x7f1d1d,
    emissiveIntensity: 0.2,
    roughness: 0.75,
    metalness: 0.05
  });

  // Base ring
  const band = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.05, 1.15, 24, 1, true), goldMat);
  band.material.side = THREE.DoubleSide;
  crownGroup.add(band);

  const bottomRim = new THREE.Mesh(new THREE.TorusGeometry(2.08, 0.18, 12, 28), goldMat);
  bottomRim.rotation.x = Math.PI / 2;
  bottomRim.position.y = -0.55;
  crownGroup.add(bottomRim);

  const topRim = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.14, 12, 28), goldMat);
  topRim.rotation.x = Math.PI / 2;
  topRim.position.y = 0.55;
  crownGroup.add(topRim);

  // Inner velvet cushion
  const cushion = new THREE.Mesh(new THREE.SphereGeometry(1.9, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), velvetMat);
  cushion.position.y = -0.15;
  crownGroup.add(cushion);

  // 6 crown points + jewels
  const jewelColors = [0xef4444, 0x38bdf8, 0x22c55e, 0xa855f7, 0xef4444, 0x38bdf8];
  const spikeCount = 6;
  for (let i = 0; i < spikeCount; i++) {
    const angle = (i / spikeCount) * Math.PI * 2;
    const sx = Math.cos(angle) * 2.25;
    const sz = Math.sin(angle) * 2.25;

    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.52, 1.65, 6), goldMat);
    spike.position.set(sx, 1.3, sz);
    spike.rotation.z = -Math.cos(angle) * 0.16;
    spike.rotation.x = Math.sin(angle) * 0.16;
    crownGroup.add(spike);

    const tipOrb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), goldMat);
    tipOrb.position.set(sx * 1.07, 2.15, sz * 1.07);
    crownGroup.add(tipOrb);

    const jewelMat = new THREE.MeshStandardMaterial({
      color: jewelColors[i % jewelColors.length],
      emissive: jewelColors[i % jewelColors.length],
      emissiveIntensity: 0.75,
      roughness: 0.15,
      metalness: 0.3
    });
    const jewel = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), jewelMat);
    jewel.position.set(Math.cos(angle) * 2.34, 0.0, Math.sin(angle) * 2.34);
    crownGroup.add(jewel);
  }

  // Shimmering halo ring around the crown
  const haloMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xfacc15,
    emissiveIntensity: 1.1,
    transparent: true,
    opacity: 0.65,
    roughness: 0.2
  });
  const halo = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.09, 10, 40), haloMat);
  halo.rotation.x = Math.PI / 2 - 0.25;
  crownGroup.add(halo);

  animatedMeshes.push({
    mesh: crownGroup,
    type: 'crown',
    baseY: 7.6,
    speed: 1.15
  });
  animatedMeshes.push({
    mesh: halo,
    type: 'halo',
    speed: 1.8
  });

  return crownGroup;
}

function buildGuardianRobot(THREE, theme, animatedMeshes) {
  const robotRoot = new THREE.Group();
  robotRoot.position.set(0, 0, -54);

  const bodyMat = new THREE.MeshStandardMaterial({
    color: theme.robotBody,
    roughness: 0.35,
    metalness: 0.48
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: theme.robotAccent,
    emissive: theme.robotAccent,
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.55
  });
  const jointMat = new THREE.MeshStandardMaterial({
    color: theme.robotJoint,
    roughness: 0.5,
    metalness: 0.6
  });
  const headMat = new THREE.MeshStandardMaterial({
    color: theme.robotHeadColor,
    roughness: 0.3,
    metalness: 0.35
  });

  // Elevated dais / pedestal
  const dais = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 8.4, 1.4, 12), jointMat);
  dais.position.y = 0.7;
  dais.receiveShadow = true;
  robotRoot.add(dais);

  const daisRing = new THREE.Mesh(new THREE.TorusGeometry(7.35, 0.22, 10, 24), accentMat);
  daisRing.rotation.x = Math.PI / 2;
  daisRing.position.y = 1.4;
  robotRoot.add(daisRing);

  // Legs & boots
  for (const side of [-1, 1]) {
    const boot = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.4, 3.8), jointMat);
    boot.position.set(side * 2.5, 2.1, 0.5);
    robotRoot.add(boot);

    const leg = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.35, 3.8, 12), bodyMat);
    leg.position.set(side * 2.5, 4.5, 0);
    robotRoot.add(leg);

    const knee = new THREE.Mesh(new THREE.SphereGeometry(1.25, 12, 10), accentMat);
    knee.position.set(side * 2.5, 4.6, 0.3);
    robotRoot.add(knee);
  }

  // Pelvis / waist
  const waist = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.8, 4.0), jointMat);
  waist.position.y = 6.8;
  robotRoot.add(waist);

  // Giant stylized torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(8.2, 5.2, 4.8), bodyMat);
  torso.position.y = 10.1;
  torso.castShadow = true;
  robotRoot.add(torso);

  // Chest armor plate + glowing reactor core
  const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3.4, 0.7), headMat);
  chestPlate.position.set(0, 10.4, 2.45);
  robotRoot.add(chestPlate);

  const coreMat = new THREE.MeshStandardMaterial({
    color: theme.archAccent,
    emissive: theme.archAccent,
    emissiveIntensity: 1.1,
    roughness: 0.2
  });
  const chestCore = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.5, 18), coreMat);
  chestCore.rotation.x = Math.PI / 2;
  chestCore.position.set(0, 10.4, 2.7);
  robotRoot.add(chestCore);

  // Arms & shoulder pauldrons
  for (const side of [-1, 1]) {
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(1.85, 14, 12), accentMat);
    shoulder.position.set(side * 5.2, 11.8, 0);
    robotRoot.add(shoulder);

    const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 0.95, 4.2, 12), bodyMat);
    upperArm.position.set(side * 5.4, 9.2, 0.2);
    upperArm.rotation.z = side * 0.08;
    robotRoot.add(upperArm);

    const forearm = new THREE.Mesh(new THREE.BoxGeometry(2.1, 3.4, 2.2), headMat);
    forearm.position.set(side * 5.65, 6.2, 0.65);
    robotRoot.add(forearm);

    const hand = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.5, 1.9), jointMat);
    hand.position.set(side * 5.65, 4.1, 0.85);
    robotRoot.add(hand);
  }

  // Neck column
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.65, 1.6, 14), jointMat);
  neck.position.y = 13.1;
  robotRoot.add(neck);

  // =========================================================================
  // Rotating robotHead Group (local +Z faces players, rotation.y = Math.PI faces away)
  // =========================================================================
  const robotHead = new THREE.Group();
  robotHead.position.set(0, 14.9, 0);
  robotHead.rotation.y = Math.PI; // Start facing away (GREEN LIGHT)
  robotRoot.add(robotHead);

  // Main head casing
  const cranium = new THREE.Mesh(new THREE.BoxGeometry(5.6, 4.2, 4.6), headMat);
  cranium.castShadow = true;
  robotHead.add(cranium);

  // Top helmet crest
  const crest = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.85, 4.9), accentMat);
  crest.position.y = 2.35;
  robotHead.add(crest);

  // Side ear pods
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.9, 16), accentMat);
    ear.rotation.z = Math.PI / 2;
    ear.position.set(side * 3.15, 0.1, 0);
    robotHead.add(ear);

    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 2.2, 8), jointMat);
    antenna.position.set(side * 2.1, 3.0, -0.4);
    antenna.rotation.z = -side * 0.18;
    robotHead.add(antenna);

    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 10), accentMat);
    tip.position.set(side * 2.3, 4.15, -0.4);
    robotHead.add(tip);
  }

  // Dark visor recess on local +Z (front face)
  const visorMat = new THREE.MeshStandardMaterial({
    color: 0x090d16,
    roughness: 0.15,
    metalness: 0.85
  });
  const visor = new THREE.Mesh(new THREE.BoxGeometry(4.7, 1.9, 0.5), visorMat);
  visor.position.set(0, 0.35, 2.18);
  robotHead.add(visor);

  // Glowing robotic eyes (color updated dynamically with lightState)
  const eyeMat = new THREE.MeshStandardMaterial({
    color: SIGNAL_COLORS.green,
    emissive: SIGNAL_COLORS.green,
    emissiveIntensity: 1.8,
    roughness: 0.15
  });
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.62, 14, 12), eyeMat);
    eye.scale.set(1.15, 0.85, 0.55);
    eye.position.set(side * 1.25, 0.35, 2.36);
    robotHead.add(eye);
  }

  // Stylized mouth speaker grille on +Z
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.55, 0.3), jointMat);
  mouth.position.set(0, -1.15, 2.24);
  robotHead.add(mouth);

  // Back-of-head vent plate on local -Z so players clearly see when it's turned away
  const backPlate = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.6, 0.45), jointMat);
  backPlate.position.set(0, 0, -2.25);
  robotHead.add(backPlate);

  for (let i = -1; i <= 1; i++) {
    const vent = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.25, 0.2), accentMat);
    vent.position.set(0, i * 0.65, -2.48);
    robotHead.add(vent);
  }

  robotHead.userData.eyeMat = eyeMat;

  // =========================================================================
  // Translucent Red Scanner Cone (attached to robotHead so it faces +Z with head)
  // =========================================================================
  const beamLength = 96;
  const beamRadius = 15.5;
  const outerConeGeo = new THREE.ConeGeometry(beamRadius, beamLength, 28, 1, true);
  // Orient apex at (0, 0, 0) and wide base at (0, 0, +beamLength)
  outerConeGeo.rotateX(-Math.PI / 2);
  outerConeGeo.translate(0, 0, beamLength / 2);

  const scannerBeamMat = new THREE.MeshBasicMaterial({
    color: 0xef4444,
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  const scannerBeam = new THREE.Mesh(outerConeGeo, scannerBeamMat);
  scannerBeam.position.set(0, 0.3, 2.35);
  scannerBeam.rotation.x = 0.14; // Tilt gently down toward the courtyard floor
  scannerBeam.visible = false;

  // Inner concentrated laser core cone
  const innerConeGeo = new THREE.ConeGeometry(beamRadius * 0.42, beamLength * 0.96, 20, 1, true);
  innerConeGeo.rotateX(-Math.PI / 2);
  innerConeGeo.translate(0, 0, (beamLength * 0.96) / 2);
  const innerBeamMat = new THREE.MeshBasicMaterial({
    color: 0xff6b6b,
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const innerCone = new THREE.Mesh(innerConeGeo, innerBeamMat);
  scannerBeam.add(innerCone);
  scannerBeam.userData.innerMat = innerBeamMat;

  robotHead.add(scannerBeam);

  // =========================================================================
  // Giant Signal Light Beacon mounted high above the Guardian Robot
  // =========================================================================
  const pylon = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.58, 3.8, 12), jointMat);
  pylon.position.set(0, 19.3, -1.6);
  robotRoot.add(pylon);

  const housing = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.4, 1.1, 20), jointMat);
  housing.position.set(0, 21.1, -1.6);
  robotRoot.add(housing);

  const signalLightMat = new THREE.MeshStandardMaterial({
    color: SIGNAL_COLORS.green,
    emissive: SIGNAL_COLORS.green,
    emissiveIntensity: 1.75,
    roughness: 0.18,
    metalness: 0.1
  });
  const signalLightMesh = new THREE.Mesh(new THREE.SphereGeometry(2.15, 24, 20), signalLightMat);
  signalLightMesh.position.set(0, 23.0, -1.6);
  robotRoot.add(signalLightMesh);

  // Outer glowing halo ring around the signal orb
  const signalHaloMat = new THREE.MeshBasicMaterial({
    color: SIGNAL_COLORS.green,
    transparent: true,
    opacity: 0.5,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const signalHalo = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.16, 10, 32), signalHaloMat);
  signalHalo.position.copy(signalLightMesh.position);
  robotRoot.add(signalHalo);

  signalLightMesh.userData.halo = signalHalo;
  signalLightMesh.userData.haloMat = signalHaloMat;

  animatedMeshes.push({
    mesh: signalHalo,
    type: 'halo',
    speed: 1.2
  });

  return { robotRoot, robotHead, signalLightMesh, scannerBeam };
}

/**
 * Builds the complete Red Light, Green Light 3D arena inside `group`.
 *
 * @param {object} THREE
 * @param {object} group - THREE.Group to populate
 * @param {object|null} variant - Optional variant object with `theme`
 * @returns {{ robotHead: object, signalLightMesh: object, scannerBeam: object, animatedMeshes: Array }}
 */
export function buildRedlightWorld(THREE, group, variant = null) {
  const themeKey = variant && typeof variant.theme === 'string' ? variant.theme.toLowerCase() : 'classic';
  const theme = getTheme(variant);
  const animatedMeshes = [];

  const runwayWidth = REDLIGHT_MAP.width; // 32
  const zStartEdge = 54;
  const zEndEdge = -56;
  const runwayLength = zStartEdge - zEndEdge; // 110
  const runwayCenterZ = (zStartEdge + zEndEdge) / 2; // -1

  // =========================================================================
  // 1. Main Courtyard / Runway Floor with Procedural CanvasTexture
  // =========================================================================
  const runwayTex = createRunwayTexture(THREE, theme, themeKey);
  const floorMat = new THREE.MeshStandardMaterial({
    color: runwayTex ? 0xffffff : theme.floorBase,
    map: runwayTex || null,
    roughness: theme.floorRoughness,
    metalness: theme.floorMetalness
  });

  const floorMesh = new THREE.Mesh(new THREE.BoxGeometry(runwayWidth, 1.2, runwayLength), floorMat);
  floorMesh.position.set(0, -0.6, runwayCenterZ);
  floorMesh.receiveShadow = true;
  group.add(floorMesh);

  // Wide surrounding ground skirt below the courtyard
  const skirtMat = new THREE.MeshStandardMaterial({
    color: theme.groundSkirt,
    roughness: 0.9,
    metalness: 0.05
  });
  const skirtMesh = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), skirtMat);
  skirtMesh.rotation.x = -Math.PI / 2;
  skirtMesh.position.set(0, -1.25, runwayCenterZ);
  skirtMesh.receiveShadow = true;
  group.add(skirtMesh);

  // =========================================================================
  // 2. Start Line (z = 48), 3 Checkpoints (24, 0, -24), Checkered Finish (-48)
  // =========================================================================
  const startTex = createStartLineTexture(THREE, '#22c55e');
  const startLineMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: startTex || null,
    emissive: 0x16a34a,
    emissiveIntensity: 0.25,
    roughness: 0.4
  });
  const startStrip = new THREE.Mesh(new THREE.PlaneGeometry(runwayWidth - 1.2, 2.2), startLineMat);
  startStrip.rotation.x = -Math.PI / 2;
  startStrip.position.set(0, 0.03, REDLIGHT_MAP.startZ);
  group.add(startStrip);

  // Start line flanking pylons
  const startPylonMat = new THREE.MeshStandardMaterial({
    color: theme.archMain,
    roughness: 0.4,
    metalness: 0.2
  });
  const startBeaconMat = new THREE.MeshStandardMaterial({
    color: 0x22c55e,
    emissive: 0x22c55e,
    emissiveIntensity: 1.2,
    roughness: 0.2
  });
  for (const side of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 4.4, 12), startPylonMat);
    post.position.set(side * (runwayWidth / 2 + 0.6), 2.2, REDLIGHT_MAP.startZ);
    group.add(post);

    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.62, 12, 12), startBeaconMat);
    orb.position.set(side * (runwayWidth / 2 + 0.6), 4.8, REDLIGHT_MAP.startZ);
    group.add(orb);
  }

  // 3 Glowing Checkpoint Lines
  const cpStripMat = new THREE.MeshStandardMaterial({
    color: theme.checkpointColor,
    emissive: theme.checkpointColor,
    emissiveIntensity: 1.15,
    roughness: 0.25,
    metalness: 0.1
  });
  const cpPostMat = new THREE.MeshStandardMaterial({
    color: theme.wallTrim,
    roughness: 0.35,
    metalness: 0.3
  });

  for (let i = 0; i < REDLIGHT_MAP.checkpoints.length; i++) {
    const cz = REDLIGHT_MAP.checkpoints[i];

    const cpStrip = new THREE.Mesh(new THREE.PlaneGeometry(runwayWidth - 0.8, 0.9), cpStripMat);
    cpStrip.rotation.x = -Math.PI / 2;
    cpStrip.position.set(0, 0.032, cz);
    group.add(cpStrip);

    for (const side of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.9, 3.8, 0.9), cpPostMat);
      post.position.set(side * (runwayWidth / 2 + 0.65), 1.9, cz);
      group.add(post);

      const beaconMat = new THREE.MeshStandardMaterial({
        color: theme.checkpointColor,
        emissive: theme.checkpointColor,
        emissiveIntensity: 1.35,
        roughness: 0.18
      });
      const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.6, 0), beaconMat);
      beacon.position.set(side * (runwayWidth / 2 + 0.65), 4.5, cz);
      group.add(beacon);

      animatedMeshes.push({
        mesh: beacon,
        type: 'checkpointBeacon',
        baseY: 4.5,
        phase: i * 1.1 + (side > 0 ? 0.5 : 0)
      });
    }
  }

  // Checkered Finish Line at z = -48
  const checkerTex = createCheckeredTexture(THREE, '#ffffff', '#0f172a');
  const finishStripMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: checkerTex || null,
    roughness: 0.35,
    metalness: 0.1
  });
  const finishStrip = new THREE.Mesh(new THREE.PlaneGeometry(runwayWidth - 0.6, 3.4), finishStripMat);
  finishStrip.rotation.x = -Math.PI / 2;
  finishStrip.position.set(0, 0.038, REDLIGHT_MAP.finishZ);
  group.add(finishStrip);

  // Grand Finish Arch
  const finishArchMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0xb45309,
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.72
  });
  for (const side of [-1, 1]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.5, 11.2, 1.5), finishArchMat);
    pillar.position.set(side * (runwayWidth / 2 + 0.9), 5.6, REDLIGHT_MAP.finishZ);
    group.add(pillar);
  }
  const finishBeam = new THREE.Mesh(new THREE.BoxGeometry(runwayWidth + 3.4, 1.35, 1.6), finishArchMat);
  finishBeam.position.set(0, 11.4, REDLIGHT_MAP.finishZ);
  group.add(finishBeam);

  // Giant Floating Golden Crown at z = -48
  const crownGroup = buildGoldenCrown(THREE, animatedMeshes);
  group.add(crownGroup);

  // =========================================================================
  // 3. Tactical Cover Blocks at REDLIGHT_MAP.obstacles
  // =========================================================================
  const obsMainMat = new THREE.MeshStandardMaterial({
    color: theme.obstacleMain,
    roughness: 0.45,
    metalness: 0.22
  });
  const obsTrimMat = new THREE.MeshStandardMaterial({
    color: theme.obstacleTrim,
    emissive: theme.obstacleTrim,
    emissiveIntensity: 0.35,
    roughness: 0.3,
    metalness: 0.35
  });

  for (const obs of REDLIGHT_MAP.obstacles) {
    const obsGroup = new THREE.Group();
    obsGroup.position.set(obs.x, 0, obs.z);

    // Exact collision-sized cover block
    const body = new THREE.Mesh(new THREE.BoxGeometry(obs.w, obs.h, obs.d), obsMainMat);
    body.position.y = obs.h / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    obsGroup.add(body);

    // Top trim cap
    const cap = new THREE.Mesh(new THREE.BoxGeometry(obs.w + 0.22, 0.24, obs.d + 0.22), obsTrimMat);
    cap.position.y = obs.h + 0.08;
    obsGroup.add(cap);

    // Glowing front/back stripe band for high visibility
    const band = new THREE.Mesh(new THREE.BoxGeometry(obs.w - 0.3, 0.32, obs.d + 0.08), obsTrimMat);
    band.position.y = obs.h * 0.55;
    obsGroup.add(band);

    // Corner bumpers
    for (const sx of [-1, 1]) {
      const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.32, obs.h, obs.d + 0.14), obsTrimMat);
      bumper.position.set(sx * (obs.w / 2 - 0.1), obs.h / 2, 0);
      obsGroup.add(bumper);
    }

    group.add(obsGroup);
  }

  // =========================================================================
  // 4. Vibrant Themed Side Curbs, Walls, Bleachers & Overhead Arches
  // =========================================================================
  const curbMat = new THREE.MeshStandardMaterial({
    color: theme.curbColor,
    roughness: 0.45,
    metalness: 0.2
  });
  const wallMat = new THREE.MeshStandardMaterial({
    color: theme.wallMain,
    roughness: 0.65,
    metalness: 0.12
  });
  const wallTrimMat = new THREE.MeshStandardMaterial({
    color: theme.wallTrim,
    emissive: theme.wallTrim,
    emissiveIntensity: 0.32,
    roughness: 0.32,
    metalness: 0.3
  });

  for (const side of [-1, 1]) {
    const curbX = side * (runwayWidth / 2 + 0.55);

    // Runway curb rail
    const curb = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.85, runwayLength), curbMat);
    curb.position.set(curbX, 0.425, runwayCenterZ);
    curb.receiveShadow = true;
    group.add(curb);

    // 3-tier stylized bleachers along both sides of the courtyard
    for (let tier = 0; tier < 3; tier++) {
      const bx = side * (runwayWidth / 2 + 2.4 + tier * 2.1);
      const bh = 1.4 + tier * 1.35;
      const tierBlock = new THREE.Mesh(new THREE.BoxGeometry(2.0, bh, runwayLength - 6), wallMat);
      tierBlock.position.set(bx, bh / 2 - 0.3, runwayCenterZ);
      tierBlock.receiveShadow = true;
      group.add(tierBlock);

      const trimStrip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.25, runwayLength - 6), wallTrimMat);
      trimStrip.position.set(bx - side * 1.0, bh - 0.45, runwayCenterZ);
      group.add(trimStrip);
    }

    // Stylized cheering spectator figures on the bleachers
    const crowdGeo = new THREE.CylinderGeometry(0.38, 0.48, 1.15, 8);
    const headGeo = new THREE.SphereGeometry(0.34, 8, 8);
    for (let z = 44; z >= -44; z -= 8) {
      const tier = Math.abs(Math.round(z / 8)) % 3;
      const sx = side * (runwayWidth / 2 + 2.4 + tier * 2.1);
      const sy = 1.1 + tier * 1.35;
      const colorHex = theme.crowdColors[Math.abs(z + (side > 0 ? 3 : 0)) % theme.crowdColors.length];
      const specMat = new THREE.MeshStandardMaterial({
        color: colorHex,
        roughness: 0.5
      });

      const specGroup = new THREE.Group();
      specGroup.position.set(sx, sy, z + (side > 0 ? 1.5 : -1.5));

      const body = new THREE.Mesh(crowdGeo, specMat);
      body.position.y = 0.58;
      specGroup.add(body);

      const head = new THREE.Mesh(headGeo, specMat);
      head.position.y = 1.4;
      specGroup.add(head);

      group.add(specGroup);
      animatedMeshes.push({
        mesh: specGroup,
        type: 'spectator',
        baseY: sy,
        phase: z * 0.35 + side * 1.4
      });
    }
  }

  // Overhead Themed Arches along the runway
  const archMainMat = new THREE.MeshStandardMaterial({
    color: theme.archMain,
    roughness: 0.4,
    metalness: 0.3
  });
  const archZPositions = [36, 12, -12, -36];
  for (let i = 0; i < archZPositions.length; i++) {
    const az = archZPositions[i];
    const archGroup = new THREE.Group();
    archGroup.position.set(0, 0, az);

    for (const side of [-1, 1]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(1.3, 10.6, 1.3), archMainMat);
      col.position.set(side * (runwayWidth / 2 + 1.0), 5.3, 0);
      archGroup.add(col);
    }

    const crossbeam = new THREE.Mesh(new THREE.BoxGeometry(runwayWidth + 3.3, 1.1, 1.4), archMainMat);
    crossbeam.position.set(0, 10.7, 0);
    archGroup.add(crossbeam);

    // Glowing light strip under each arch
    const archLightMat = new THREE.MeshStandardMaterial({
      color: theme.archAccent,
      emissive: theme.archAccent,
      emissiveIntensity: 1.0,
      roughness: 0.2
    });
    const archLight = new THREE.Mesh(new THREE.BoxGeometry(runwayWidth - 2, 0.32, 0.45), archLightMat);
    archLight.position.set(0, 10.05, 0);
    archGroup.add(archLight);

    animatedMeshes.push({
      mesh: archLight,
      type: 'archLight',
      baseColor: theme.archAccent,
      phase: i * 0.9
    });

    // Hanging decorative banners on each arch
    for (const side of [-1, 1]) {
      const bannerMat = new THREE.MeshStandardMaterial({
        color: theme.crowdColors[(i + (side > 0 ? 1 : 0)) % theme.crowdColors.length],
        roughness: 0.6,
        side: THREE.DoubleSide
      });
      const banner = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 3.2), bannerMat);
      banner.position.set(side * (runwayWidth / 2 - 2.2), 8.4, 0.72);
      archGroup.add(banner);
      animatedMeshes.push({
        mesh: banner,
        type: 'banner',
        phase: i * 1.2 + side
      });
    }

    group.add(archGroup);
  }

  // Back wall behind the Guardian Robot (z = -62) for framing
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(runwayWidth + 16, 18, 2), wallMat);
  backWall.position.set(0, 9, -63);
  group.add(backWall);

  const backTrim = new THREE.Mesh(new THREE.BoxGeometry(runwayWidth + 16.4, 1.1, 2.2), wallTrimMat);
  backTrim.position.set(0, 18, -63);
  group.add(backTrim);

  // =========================================================================
  // 5. GIANT Stylized 3D Guardian Robot at z = -54
  // =========================================================================
  const { robotRoot, robotHead, signalLightMesh, scannerBeam } = buildGuardianRobot(
    THREE,
    theme,
    animatedMeshes
  );
  group.add(robotRoot);

  return {
    robotHead,
    signalLightMesh,
    scannerBeam,
    animatedMeshes
  };
}

/**
 * Updates the Guardian Robot head rotation, signal light, scanner cone, and animated props.
 *
 * @param {object} robotHead
 * @param {object} signalLightMesh
 * @param {object} scannerBeam
 * @param {'green'|'yellow'|'red'} lightState
 * @param {Array} animatedMeshes
 * @param {number} dt
 * @param {number} timeSec
 */
export function updateRedlightWorld(
  robotHead,
  signalLightMesh,
  scannerBeam,
  lightState,
  animatedMeshes,
  dt,
  timeSec
) {
  const safeDt = Math.min(Math.max(dt || 0.016, 0.001), 0.1);
  const t = typeof timeSec === 'number' ? timeSec : 0;
  const state = lightState === 'red' || lightState === 'yellow' ? lightState : 'green';
  const targetHex = SIGNAL_COLORS[state];

  // 1. Rotate Guardian Robot head smoothly on green/yellow and snap to 0 on red
  if (robotHead) {
    let targetYaw = Math.PI;
    let lerpRate = 7.5;

    if (state === 'yellow') {
      // Begin turning dramatically with a tense warning twitch
      targetYaw = Math.PI * 0.42 + Math.sin(t * 22) * 0.06;
      lerpRate = 5.5;
    } else if (state === 'red') {
      // Snap sharply to face the players (rotation.y = 0)
      targetYaw = 0;
      lerpRate = 28.0;
    }

    const alpha = 1 - Math.exp(-lerpRate * safeDt);
    robotHead.rotation.y += (targetYaw - robotHead.rotation.y) * alpha;
    if (state === 'red' && Math.abs(robotHead.rotation.y) < 0.012) {
      robotHead.rotation.y = 0;
    }

    // Update robot glowing eyes to match signal state
    const eyeMat = robotHead.userData && robotHead.userData.eyeMat;
    if (eyeMat) {
      eyeMat.color.setHex(targetHex);
      eyeMat.emissive.setHex(targetHex);
      eyeMat.emissiveIntensity =
        state === 'red'
          ? 2.8 + Math.sin(t * 18) * 0.4
          : state === 'yellow'
            ? 1.4 + Math.abs(Math.sin(t * 14)) * 1.2
            : 1.5;
    }
  }

  // 2. Update giant signal light mesh color, emissive glow, and halo
  if (signalLightMesh && signalLightMesh.material) {
    const mat = signalLightMesh.material;
    if (mat.color) mat.color.setHex(targetHex);
    if (mat.emissive) mat.emissive.setHex(targetHex);

    if (state === 'green') {
      mat.emissiveIntensity = 1.6 + Math.sin(t * 3.5) * 0.2;
      signalLightMesh.scale.setScalar(1.0);
    } else if (state === 'yellow') {
      const pulse = Math.abs(Math.sin(t * 12));
      mat.emissiveIntensity = 1.1 + pulse * 1.4;
      signalLightMesh.scale.setScalar(1.0 + pulse * 0.09);
    } else {
      const blaze = 0.5 + 0.5 * Math.sin(t * 16);
      mat.emissiveIntensity = 2.5 + blaze * 0.7;
      signalLightMesh.scale.setScalar(1.12 + blaze * 0.05);
    }

    const haloMat = signalLightMesh.userData && signalLightMesh.userData.haloMat;
    if (haloMat) {
      haloMat.color.setHex(targetHex);
      haloMat.opacity = state === 'red' ? 0.75 : state === 'yellow' ? 0.6 : 0.4;
    }
  }

  // 3. Show & sweep translucent red scanner cone during RED LIGHT
  if (scannerBeam) {
    const isRed = state === 'red';
    scannerBeam.visible = isRed;
    if (isRed) {
      scannerBeam.rotation.y = Math.sin(t * 2.5) * 0.28;
      if (scannerBeam.material) {
        scannerBeam.material.opacity = 0.19 + 0.07 * Math.sin(t * 14);
      }
      const innerMat = scannerBeam.userData && scannerBeam.userData.innerMat;
      if (innerMat) {
        innerMat.opacity = 0.24 + 0.1 * Math.sin(t * 14 + 0.7);
      }
    }
  }

  // 4. Animate world props (Crown, checkpoints, spectators, banners, arch lights)
  if (Array.isArray(animatedMeshes)) {
    for (let i = 0; i < animatedMeshes.length; i++) {
      const item = animatedMeshes[i];
      if (!item || !item.mesh) continue;

      switch (item.type) {
        case 'crown':
          item.mesh.rotation.y = t * (item.speed || 1.15);
          item.mesh.position.y = (item.baseY || 7.6) + Math.sin(t * 2.2) * 0.55;
          break;
        case 'halo':
          item.mesh.rotation.z = t * (item.speed || 1.5);
          break;
        case 'checkpointBeacon':
          item.mesh.rotation.y = t * 1.8 + (item.phase || 0);
          item.mesh.position.y = (item.baseY || 4.5) + Math.sin(t * 2.8 + (item.phase || 0)) * 0.25;
          break;
        case 'banner':
          item.mesh.rotation.x = Math.sin(t * 2.4 + (item.phase || 0)) * 0.08;
          break;
        case 'spectator': {
          // Crowd cheers during green/yellow and freezes in suspense on red!
          const bounceAmp = state === 'red' ? 0.02 : state === 'yellow' ? 0.09 : 0.18;
          const bounceSpeed = state === 'red' ? 2.0 : 6.5;
          item.mesh.position.y =
            (item.baseY || 1.0) + Math.abs(Math.sin(t * bounceSpeed + (item.phase || 0))) * bounceAmp;
          break;
        }
        case 'archLight': {
          const mat = item.mesh.material;
          if (mat && mat.emissive) {
            if (state === 'red') {
              mat.color.setHex(SIGNAL_COLORS.red);
              mat.emissive.setHex(SIGNAL_COLORS.red);
              mat.emissiveIntensity = 1.4 + Math.sin(t * 10 + (item.phase || 0)) * 0.4;
            } else {
              mat.color.setHex(item.baseColor);
              mat.emissive.setHex(item.baseColor);
              mat.emissiveIntensity = 0.85 + Math.sin(t * 3 + (item.phase || 0)) * 0.25;
            }
          }
          break;
        }
        default:
          break;
      }
    }
  }
}
