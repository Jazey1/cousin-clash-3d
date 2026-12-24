// Boss Fight Colosseum — Giant Mega-Bot Arena Builder, 10 Stylized Themes & Animator

export const BOSS_TUNING = {
  moveSpeed: 12.6,
  boostMult: 1.38,
  fireCooldownMs: 240,
  bossMaxHp: 1200,
  gravity: 32,
  jumpVelocity: 12.2
};

export const BOSS_MAP = {
  radius: 28,
  obstacles: [
    { x: -12, y: 1.6, z: -12, w: 4, h: 3.2, d: 4 },
    { x: 12, y: 1.6, z: -12, w: 4, h: 3.2, d: 4 },
    { x: -12, y: 1.6, z: 12, w: 4, h: 3.2, d: 4 },
    { x: 12, y: 1.6, z: 12, w: 4, h: 3.2, d: 4 }
  ],
  powerups: [
    { id: 0, x: 0, z: -18, type: 'triple' },
    { id: 1, x: 0, z: 18, type: 'speed' }
  ]
};

const LASER_LENGTH = 26;
const BOSS_SCALE = 3.5;

export const BOSS_THEMES = {
  cyber: {
    name: 'Neon Synth Colosseum',
    pattern: 'cyber',
    surfaceA: '#0d0924',
    surfaceB: '#16103a',
    ringPrimary: '#00f5ff',
    ringSecondary: '#f43f8e',
    lineColor: 'rgba(0, 245, 255, 0.36)',
    floorFallback: 0x140d33,
    floorRoughness: 0.28,
    floorMetalness: 0.42,
    sideColor: 0x1e1b4b,
    underbellyColor: 0x09051a,
    rimColor: 0x00f5ff,
    rimEmissive: 0x0891b2,
    rimAccent: 0xf43f8e,
    pillarBody: 0x1e1b4b,
    pillarCap: 0x312e81,
    pillarTrim: 0x00f5ff,
    colosseumPylon: 0x1a1540,
    colosseumAccent: 0xf43f8e,
    bossArmor: 0x3b2f63,
    bossSecondary: 0x1e1b4b,
    bossTrim: 0xf43f8e,
    bossVisor: 0x00f5ff,
    bossCore: 0x38bdf8,
    shockColor: 0xf43f8e,
    particleColors: [0x00f5ff, 0xf43f8e, 0xa855f7, 0xffffff]
  },
  volcano: {
    name: 'Magma Forge Colosseum',
    pattern: 'magma',
    surfaceA: '#241512',
    surfaceB: '#331d18',
    ringPrimary: '#f97316',
    ringSecondary: '#facc15',
    lineColor: 'rgba(249, 115, 22, 0.5)',
    floorFallback: 0x2b1915,
    floorRoughness: 0.72,
    floorMetalness: 0.18,
    sideColor: 0x1c1917,
    underbellyColor: 0x120907,
    rimColor: 0xf97316,
    rimEmissive: 0xea580c,
    rimAccent: 0xfacc15,
    pillarBody: 0x292524,
    pillarCap: 0x44403c,
    pillarTrim: 0xf97316,
    colosseumPylon: 0x1f1917,
    colosseumAccent: 0xef4444,
    bossArmor: 0x44403c,
    bossSecondary: 0x1c1917,
    bossTrim: 0xf97316,
    bossVisor: 0xfde047,
    bossCore: 0xfb923c,
    shockColor: 0xf97316,
    particleColors: [0xfef08a, 0xf97316, 0xef4444, 0xffedd5]
  },
  glacier: {
    name: 'Frost Citadel Colosseum',
    pattern: 'ice',
    surfaceA: '#dff2fe',
    surfaceB: '#bae6fd',
    ringPrimary: '#0284c7',
    ringSecondary: '#38bdf8',
    lineColor: 'rgba(255, 255, 255, 0.72)',
    floorFallback: 0xcbeafe,
    floorRoughness: 0.16,
    floorMetalness: 0.2,
    sideColor: 0x0369a1,
    underbellyColor: 0x0c4a6e,
    rimColor: 0x67e8f9,
    rimEmissive: 0x0284c7,
    rimAccent: 0xe0f2fe,
    pillarBody: 0x7dd3fc,
    pillarCap: 0xe0f2fe,
    pillarTrim: 0x0284c7,
    colosseumPylon: 0x0c4a6e,
    colosseumAccent: 0x38bdf8,
    bossArmor: 0xe0f2fe,
    bossSecondary: 0x0284c7,
    bossTrim: 0x38bdf8,
    bossVisor: 0x22d3ee,
    bossCore: 0x67e8f9,
    shockColor: 0x38bdf8,
    particleColors: [0xffffff, 0xe0f2fe, 0x7dd3fc, 0x38bdf8]
  },
  candy: {
    name: 'Sugar-Rush Colosseum',
    pattern: 'candy',
    surfaceA: '#fff1f2',
    surfaceB: '#fce7f3',
    ringPrimary: '#ec4899',
    ringSecondary: '#34d399',
    lineColor: 'rgba(236, 72, 153, 0.34)',
    floorFallback: 0xfce7f3,
    floorRoughness: 0.22,
    floorMetalness: 0.1,
    sideColor: 0xf472b6,
    underbellyColor: 0x9d174d,
    rimColor: 0xf472b6,
    rimEmissive: 0xdb2777,
    rimAccent: 0x6ee7b7,
    pillarBody: 0xf9a8d4,
    pillarCap: 0xfef08a,
    pillarTrim: 0x34d399,
    colosseumPylon: 0xdb2777,
    colosseumAccent: 0xfde047,
    bossArmor: 0xf472b6,
    bossSecondary: 0xffffff,
    bossTrim: 0x34d399,
    bossVisor: 0xfef08a,
    bossCore: 0x6ee7b7,
    shockColor: 0xec4899,
    particleColors: [0xfbcfe8, 0xa7f3d0, 0xfef08a, 0xffffff]
  },
  desert: {
    name: 'Solar Sandstone Colosseum',
    pattern: 'sand',
    surfaceA: '#f5d08a',
    surfaceB: '#e5b262',
    ringPrimary: '#0d9488',
    ringSecondary: '#d97706',
    lineColor: 'rgba(146, 64, 14, 0.32)',
    floorFallback: 0xeabf75,
    floorRoughness: 0.74,
    floorMetalness: 0.1,
    sideColor: 0xb45309,
    underbellyColor: 0x78350f,
    rimColor: 0x2dd4bf,
    rimEmissive: 0x0f766e,
    rimAccent: 0xfbbf24,
    pillarBody: 0xd97706,
    pillarCap: 0xfde68a,
    pillarTrim: 0x14b8a6,
    colosseumPylon: 0x92400e,
    colosseumAccent: 0x2dd4bf,
    bossArmor: 0xd97706,
    bossSecondary: 0x78350f,
    bossTrim: 0x2dd4bf,
    bossVisor: 0x5eead4,
    bossCore: 0xfbbf24,
    shockColor: 0xf59e0b,
    particleColors: [0xfef3c7, 0xfbbf24, 0x2dd4bf, 0xfdba74]
  },
  moon: {
    name: 'Lunar Crater Colosseum',
    pattern: 'lunar',
    surfaceA: '#475569',
    surfaceB: '#334155',
    ringPrimary: '#818cf8',
    ringSecondary: '#38bdf8',
    lineColor: 'rgba(226, 232, 240, 0.3)',
    floorFallback: 0x3f4c60,
    floorRoughness: 0.68,
    floorMetalness: 0.25,
    sideColor: 0x1e293b,
    underbellyColor: 0x0f172a,
    rimColor: 0x818cf8,
    rimEmissive: 0x4f46e5,
    rimAccent: 0x38bdf8,
    pillarBody: 0x64748b,
    pillarCap: 0xe2e8f0,
    pillarTrim: 0x818cf8,
    colosseumPylon: 0x1e293b,
    colosseumAccent: 0x38bdf8,
    bossArmor: 0xe2e8f0,
    bossSecondary: 0x334155,
    bossTrim: 0x6366f1,
    bossVisor: 0x38bdf8,
    bossCore: 0xa5b4fc,
    shockColor: 0x818cf8,
    particleColors: [0xf8fafc, 0xcbd5e1, 0x7dd3fc, 0xa5b4fc]
  },
  jungle: {
    name: 'Emerald Temple Colosseum',
    pattern: 'temple',
    surfaceA: '#2f5a3d',
    surfaceB: '#244730',
    ringPrimary: '#a3e635',
    ringSecondary: '#facc15',
    lineColor: 'rgba(163, 230, 53, 0.36)',
    floorFallback: 0x2a5037,
    floorRoughness: 0.68,
    floorMetalness: 0.12,
    sideColor: 0x1e3a28,
    underbellyColor: 0x112418,
    rimColor: 0x84cc16,
    rimEmissive: 0x4d7c0f,
    rimAccent: 0xfacc15,
    pillarBody: 0x3f624c,
    pillarCap: 0xa16207,
    pillarTrim: 0xa3e635,
    colosseumPylon: 0x1f3a29,
    colosseumAccent: 0xfacc15,
    bossArmor: 0x15803d,
    bossSecondary: 0x713f12,
    bossTrim: 0xfacc15,
    bossVisor: 0xbef264,
    bossCore: 0x4ade80,
    shockColor: 0xa3e635,
    particleColors: [0xd9f99d, 0x4ade80, 0xfef08a, 0x86efac]
  },
  sunset: {
    name: 'Synthwave Horizon Colosseum',
    pattern: 'sunset',
    surfaceA: '#3b1742',
    surfaceB: '#2a1033',
    ringPrimary: '#fbbf24',
    ringSecondary: '#fb7185',
    lineColor: 'rgba(251, 191, 36, 0.42)',
    floorFallback: 0x33143b,
    floorRoughness: 0.35,
    floorMetalness: 0.3,
    sideColor: 0x4c1d4b,
    underbellyColor: 0x1e0924,
    rimColor: 0xfbbf24,
    rimEmissive: 0xd97706,
    rimAccent: 0xfb7185,
    pillarBody: 0x581c57,
    pillarCap: 0xfb7185,
    pillarTrim: 0xfbbf24,
    colosseumPylon: 0x3b1240,
    colosseumAccent: 0xfb7185,
    bossArmor: 0xbe123c,
    bossSecondary: 0x3b1240,
    bossTrim: 0xfbbf24,
    bossVisor: 0xfde047,
    bossCore: 0xfb7185,
    shockColor: 0xfb7185,
    particleColors: [0xfef08a, 0xfb923c, 0xfb7185, 0xe879f9]
  },
  classic: {
    name: 'Grand Arcade Colosseum',
    pattern: 'arcade',
    surfaceA: '#334155',
    surfaceB: '#1e293b',
    ringPrimary: '#ef4444',
    ringSecondary: '#facc15',
    lineColor: 'rgba(250, 204, 21, 0.42)',
    floorFallback: 0x293548,
    floorRoughness: 0.44,
    floorMetalness: 0.24,
    sideColor: 0x1d4ed8,
    underbellyColor: 0x0f172a,
    rimColor: 0xfacc15,
    rimEmissive: 0xd97706,
    rimAccent: 0xef4444,
    pillarBody: 0x2563eb,
    pillarCap: 0xe2e8f0,
    pillarTrim: 0xfacc15,
    colosseumPylon: 0x1e3a8a,
    colosseumAccent: 0xef4444,
    bossArmor: 0xef4444,
    bossSecondary: 0x1d4ed8,
    bossTrim: 0xfacc15,
    bossVisor: 0x38bdf8,
    bossCore: 0x60a5fa,
    shockColor: 0xef4444,
    particleColors: [0xfef08a, 0x60a5fa, 0xf87171, 0xffffff]
  },
  cosmic: {
    name: 'Nebula Starlight Colosseum',
    pattern: 'cosmic',
    surfaceA: '#130b2e',
    surfaceB: '#1d1245',
    ringPrimary: '#a855f7',
    ringSecondary: '#38bdf8',
    lineColor: 'rgba(168, 85, 247, 0.44)',
    floorFallback: 0x170e38,
    floorRoughness: 0.24,
    floorMetalness: 0.36,
    sideColor: 0x2e1065,
    underbellyColor: 0x090418,
    rimColor: 0xa855f7,
    rimEmissive: 0x7e22ce,
    rimAccent: 0x38bdf8,
    pillarBody: 0x3b0764,
    pillarCap: 0x6b21a8,
    pillarTrim: 0x38bdf8,
    colosseumPylon: 0x1e1142,
    colosseumAccent: 0xa855f7,
    bossArmor: 0x6d28d9,
    bossSecondary: 0x1e1b4b,
    bossTrim: 0x38bdf8,
    bossVisor: 0x38bdf8,
    bossCore: 0xc084fc,
    shockColor: 0xa855f7,
    particleColors: [0xe0f2fe, 0x38bdf8, 0xc084fc, 0xfef08a]
  }
};

function resolveTheme(variant) {
  const key = (typeof variant === 'string' ? variant : variant?.theme) || 'cyber';
  return BOSS_THEMES[key] || BOSS_THEMES.cyber;
}

/**
 * Generates a stylized 512x512 procedural CanvasTexture for the Boss Colosseum floor.
 */
function createColosseumFloorTexture(THREE, pal) {
  if (typeof document === 'undefined') return null;

  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const cx = size * 0.5;
  const cy = size * 0.5;
  const R = size * 0.5;

  // Radial base fill
  const baseGrad = ctx.createRadialGradient(cx, cy, R * 0.06, cx, cy, R);
  baseGrad.addColorStop(0, pal.surfaceB);
  baseGrad.addColorStop(0.62, pal.surfaceA);
  baseGrad.addColorStop(1, pal.surfaceB);
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  // Subtle tile / sector pattern
  ctx.save();
  ctx.strokeStyle = pal.lineColor;
  ctx.lineWidth = 2;

  if (pal.pattern === 'cyber' || pal.pattern === 'cosmic' || pal.pattern === 'sunset') {
    const step = 32;
    for (let x = 0; x <= size; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();
    }
    for (let y = 0; y <= size; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(size, y);
      ctx.stroke();
    }
  } else {
    // Radial arena paving spokes (16 sectors)
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * R * 0.16, cy + Math.sin(a) * R * 0.16);
      ctx.lineTo(cx + Math.cos(a) * R * 0.96, cy + Math.sin(a) * R * 0.96);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Concentric combat rings
  const ringRadii = [0.22, 0.48, 0.74, 0.91];
  for (let i = 0; i < ringRadii.length; i++) {
    ctx.beginPath();
    ctx.arc(cx, cy, R * ringRadii[i], 0, Math.PI * 2);
    ctx.strokeStyle = i % 2 === 0 ? pal.ringPrimary : pal.ringSecondary;
    ctx.lineWidth = i === ringRadii.length - 1 ? 8 : 4;
    ctx.globalAlpha = i === ringRadii.length - 1 ? 0.9 : 0.65;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Hazard chevrons around outer perimeter band
  ctx.save();
  ctx.translate(cx, cy);
  const segs = 24;
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2;
    const a1 = ((i + 0.52) / segs) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.955, a0, a1);
    ctx.strokeStyle = i % 2 === 0 ? pal.ringPrimary : pal.ringSecondary;
    ctx.lineWidth = 10;
    ctx.stroke();
  }
  ctx.restore();

  // Center Boss Emblem / Target Reticle
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.14, 0, Math.PI * 2);
  ctx.fillStyle = pal.ringPrimary;
  ctx.globalAlpha = 0.22;
  ctx.fill();
  ctx.globalAlpha = 0.95;
  ctx.strokeStyle = pal.ringPrimary;
  ctx.lineWidth = 5;
  ctx.stroke();

  // 4 Cardinal reticle ticks
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * R * 0.1, Math.sin(a) * R * 0.1);
    ctx.lineTo(Math.cos(a) * R * 0.21, Math.sin(a) * R * 0.21);
    ctx.strokeStyle = pal.ringSecondary;
    ctx.lineWidth = 6;
    ctx.stroke();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  if ('colorSpace' in tex && THREE.SRGBColorSpace) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  return tex;
}

/**
 * Builds the circular Boss Colosseum floor, glowing perimeter rim, outer pylons, and ambient particles.
 */
function buildColosseumArena(THREE, group, pal, animatedMeshes) {
  const R = BOSS_MAP.radius;

  // Main circular arena deck (top at y = 0)
  const floorTex = createColosseumFloorTexture(THREE, pal);
  const deckGeo = new THREE.CylinderGeometry(R, R + 0.8, 2.2, 48);
  const topMat = new THREE.MeshStandardMaterial({
    color: floorTex ? 0xffffff : pal.floorFallback,
    map: floorTex || null,
    roughness: pal.floorRoughness,
    metalness: pal.floorMetalness
  });
  const sideMat = new THREE.MeshStandardMaterial({
    color: pal.sideColor,
    roughness: 0.5,
    metalness: 0.35
  });
  const bottomMat = new THREE.MeshStandardMaterial({
    color: pal.underbellyColor,
    roughness: 0.75,
    metalness: 0.2
  });

  const deckMesh = new THREE.Mesh(deckGeo, [sideMat, topMat, bottomMat]);
  deckMesh.position.y = -1.1;
  deckMesh.receiveShadow = true;
  group.add(deckMesh);

  // Tapered colosseum under-hull
  const hullGeo = new THREE.CylinderGeometry(R * 0.92, R * 0.56, 3.6, 32);
  const hullMesh = new THREE.Mesh(hullGeo, bottomMat);
  hullMesh.position.y = -4.0;
  group.add(hullMesh);

  // Glowing perimeter energy rim
  const rimMat = new THREE.MeshStandardMaterial({
    color: pal.rimColor,
    emissive: pal.rimEmissive,
    emissiveIntensity: 1.35,
    roughness: 0.2,
    metalness: 0.3
  });
  const mainRim = new THREE.Mesh(new THREE.TorusGeometry(R + 0.15, 0.36, 12, 64), rimMat);
  mainRim.rotation.x = Math.PI / 2;
  mainRim.position.y = 0.22;
  group.add(mainRim);

  animatedMeshes.push({
    type: 'pulseMat',
    mat: rimMat,
    base: 1.25,
    amp: 0.35,
    speed: 2.6,
    phase: 0
  });

  // Outer armored collar + secondary accent ring
  const collarMat = new THREE.MeshStandardMaterial({
    color: pal.colosseumPylon,
    roughness: 0.42,
    metalness: 0.48
  });
  const outerCollar = new THREE.Mesh(new THREE.TorusGeometry(R + 1.05, 0.58, 10, 48), collarMat);
  outerCollar.rotation.x = Math.PI / 2;
  outerCollar.position.y = -0.15;
  group.add(outerCollar);

  const accentGlowMat = new THREE.MeshStandardMaterial({
    color: pal.rimAccent,
    emissive: pal.rimAccent,
    emissiveIntensity: 1.15,
    roughness: 0.25,
    metalness: 0.3
  });
  const lowerGlowRing = new THREE.Mesh(new THREE.TorusGeometry(R + 0.5, 0.2, 8, 48), accentGlowMat);
  lowerGlowRing.rotation.x = Math.PI / 2;
  lowerGlowRing.position.y = -1.6;
  group.add(lowerGlowRing);

  // Stylized Colosseum perimeter towers (8 shared-geometry pylons + elevated halo arch)
  const pylonCount = 8;
  const pylonRadius = R + 2.3;
  const pylonBodyGeo = new THREE.BoxGeometry(2.4, 8.2, 2.0);
  const pylonCapGeo = new THREE.BoxGeometry(3.0, 0.85, 2.5);
  const pylonStripGeo = new THREE.BoxGeometry(0.42, 6.2, 2.12);
  const beaconGeo = new THREE.OctahedronGeometry(0.72, 0);

  for (let i = 0; i < pylonCount; i++) {
    const angle = (i / pylonCount) * Math.PI * 2 + Math.PI / 8;
    const px = Math.cos(angle) * pylonRadius;
    const pz = Math.sin(angle) * pylonRadius;

    const pylon = new THREE.Group();
    pylon.position.set(px, 0, pz);
    pylon.rotation.y = -angle + Math.PI / 2;

    const body = new THREE.Mesh(pylonBodyGeo, collarMat);
    body.position.y = 3.2;
    pylon.add(body);

    const cap = new THREE.Mesh(pylonCapGeo, sideMat);
    cap.position.y = 7.5;
    pylon.add(cap);

    const strip = new THREE.Mesh(pylonStripGeo, i % 2 === 0 ? rimMat : accentGlowMat);
    strip.position.y = 3.4;
    pylon.add(strip);

    const beacon = new THREE.Mesh(beaconGeo, i % 2 === 0 ? accentGlowMat : rimMat);
    beacon.position.y = 8.75;
    pylon.add(beacon);

    animatedMeshes.push({
      type: 'beacon',
      mesh: beacon,
      baseY: 8.75,
      phase: i * 0.8
    });

    group.add(pylon);
  }

  // Grand upper colosseum ring connecting the 8 towers
  const upperArch = new THREE.Mesh(new THREE.TorusGeometry(pylonRadius, 0.34, 8, 48), collarMat);
  upperArch.rotation.x = Math.PI / 2;
  upperArch.position.y = 7.5;
  group.add(upperArch);

  const upperHalo = new THREE.Mesh(new THREE.TorusGeometry(pylonRadius - 0.55, 0.14, 8, 48), rimMat);
  upperHalo.rotation.x = Math.PI / 2;
  upperHalo.position.y = 7.5;
  group.add(upperHalo);

  // Slow-rotating outer celestial ring below the arena for depth
  const orbitRingMat = new THREE.MeshBasicMaterial({
    color: pal.rimAccent,
    transparent: true,
    opacity: 0.35
  });
  const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(R + 7.5, 0.16, 6, 48), orbitRingMat);
  orbitRing.rotation.x = Math.PI / 2 + 0.12;
  orbitRing.position.y = -3.2;
  group.add(orbitRing);
  animatedMeshes.push({ type: 'ringSpin', mesh: orbitRing, speedY: 0.14 });

  // Single-draw-call ambient particles around the colosseum
  const particleCount = 120;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const tmpColor = new THREE.Color();

  for (let i = 0; i < particleCount; i++) {
    const a = (i / particleCount) * Math.PI * 2 + (i % 7) * 0.19;
    const dist = R + 4 + ((i * 17) % 24);
    const y = -6 + ((i * 29) % 28);
    positions[i * 3] = Math.cos(a) * dist;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(a) * dist;

    tmpColor.setHex(pal.particleColors[i % pal.particleColors.length]);
    colors[i * 3] = tmpColor.r;
    colors[i * 3 + 1] = tmpColor.g;
    colors[i * 3 + 2] = tmpColor.b;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const pMat = new THREE.PointsMaterial({
    size: 0.45,
    vertexColors: true,
    transparent: true,
    opacity: 0.82,
    depthWrite: false
  });
  const starfield = new THREE.Points(pGeo, pMat);
  group.add(starfield);
  animatedMeshes.push({ type: 'starfield', mesh: starfield, speedY: 0.04 });
}

/**
 * Builds the 4 stylized cover pillars at BOSS_MAP.obstacles using shared geometries & materials.
 */
function buildCoverPillars(THREE, group, pal) {
  const bodyMat = new THREE.MeshStandardMaterial({
    color: pal.pillarBody,
    roughness: 0.36,
    metalness: 0.34
  });
  const capMat = new THREE.MeshStandardMaterial({
    color: pal.pillarCap,
    roughness: 0.28,
    metalness: 0.42
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: pal.pillarTrim,
    emissive: pal.pillarTrim,
    emissiveIntensity: 1.05,
    roughness: 0.22,
    metalness: 0.25
  });

  // Shared geometries matched to 4 x 3.2 x 4 obstacle footprint
  const baseGeo = new THREE.BoxGeometry(4.0, 0.46, 4.0);
  const coreGeo = new THREE.BoxGeometry(3.62, 2.32, 3.62);
  const bandGeo = new THREE.BoxGeometry(3.84, 0.28, 3.84);
  const capGeo = new THREE.BoxGeometry(4.0, 0.44, 4.0);
  const crestGeo = new THREE.BoxGeometry(2.2, 0.14, 2.2);

  for (let i = 0; i < BOSS_MAP.obstacles.length; i++) {
    const ob = BOSS_MAP.obstacles[i];
    const pillar = new THREE.Group();
    pillar.position.set(ob.x, 0, ob.z);

    // Base plinth (0 -> 0.46)
    const base = new THREE.Mesh(baseGeo, capMat);
    base.position.y = 0.23;
    base.receiveShadow = true;
    pillar.add(base);

    // Armored middle column (0.46 -> 2.78)
    const core = new THREE.Mesh(coreGeo, bodyMat);
    core.position.y = 1.62;
    core.castShadow = true;
    core.receiveShadow = true;
    pillar.add(core);

    // Glowing energy trim band at mid-height
    const band = new THREE.Mesh(bandGeo, trimMat);
    band.position.y = 1.62;
    pillar.add(band);

    // Top cover cap (2.76 -> 3.2)
    const cap = new THREE.Mesh(capGeo, capMat);
    cap.position.y = 2.98;
    cap.castShadow = true;
    cap.receiveShadow = true;
    pillar.add(cap);

    // Glowing top accent plate
    const crest = new THREE.Mesh(crestGeo, trimMat);
    crest.position.y = 3.25;
    pillar.add(crest);

    group.add(pillar);
  }
}

/**
 * Builds the 2 power-up pads at BOSS_MAP.powerups ('triple' and 'speed').
 */
function buildPowerupPads(THREE, group, animatedMeshes) {
  const padBaseGeo = new THREE.CylinderGeometry(1.55, 1.75, 0.22, 20);
  const padHaloGeo = new THREE.RingGeometry(1.18, 1.72, 24);
  const padBaseMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.35,
    metalness: 0.55
  });

  for (let i = 0; i < BOSS_MAP.powerups.length; i++) {
    const pu = BOSS_MAP.powerups[i];
    const isTriple = pu.type === 'triple';
    const primaryHex = isTriple ? 0x38bdf8 : 0xa3e635;
    const secondaryHex = isTriple ? 0xfacc15 : 0x22d3ee;

    const padGroup = new THREE.Group();
    padGroup.position.set(pu.x, 0, pu.z);
    padGroup.userData = { powerupId: pu.id, powerupType: pu.type };

    const base = new THREE.Mesh(padBaseGeo, padBaseMat);
    base.position.y = 0.11;
    padGroup.add(base);

    const glowMat = new THREE.MeshStandardMaterial({
      color: primaryHex,
      emissive: primaryHex,
      emissiveIntensity: 1.4,
      roughness: 0.18,
      metalness: 0.2
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: secondaryHex,
      emissive: secondaryHex,
      emissiveIntensity: 1.25,
      roughness: 0.2,
      metalness: 0.25
    });

    const haloMat = new THREE.MeshBasicMaterial({
      color: primaryHex,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const halo = new THREE.Mesh(padHaloGeo, haloMat);
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = 0.24;
    padGroup.add(halo);

    // Floating holographic pickup icon
    const iconGroup = new THREE.Group();
    iconGroup.position.y = 1.55;

    if (isTriple) {
      // Triple-Shot: 3 orbiting plasma orbs + central diamond
      const centerGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), accentMat);
      iconGroup.add(centerGem);

      const orbGeo = new THREE.SphereGeometry(0.24, 10, 10);
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2;
        const orb = new THREE.Mesh(orbGeo, glowMat);
        orb.position.set(Math.cos(a) * 0.68, 0, Math.sin(a) * 0.68);
        iconGroup.add(orb);
      }
    } else {
      // Speed Boost: stylized double lightning chevron crystal + speed ring
      const boltTop = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.85, 4), glowMat);
      boltTop.position.set(0.08, 0.24, 0);
      boltTop.rotation.z = -0.25;
      iconGroup.add(boltTop);

      const boltBot = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.85, 4), accentMat);
      boltBot.position.set(-0.08, -0.24, 0);
      boltBot.rotation.z = Math.PI - 0.25;
      iconGroup.add(boltBot);
    }

    const gyroRing = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.06, 8, 24), accentMat);
    gyroRing.rotation.x = Math.PI / 3;
    iconGroup.add(gyroRing);

    padGroup.add(iconGroup);
    group.add(padGroup);

    animatedMeshes.push({
      type: 'powerup',
      id: pu.id,
      powerupType: pu.type,
      icon: iconGroup,
      gyro: gyroRing,
      halo,
      baseY: 1.55,
      phase: i * Math.PI
    });
  }
}

/**
 * Builds the GIANT Stylized 3D Mega-Bot Boss (scale ~3.5x) with:
 * - Chunky toy-mech armored torso, hover-boot legs & articulated arms
 * - Glowing visor head with dual horns/antennae
 * - Twin spinning shoulder cannons
 * - Glowing weak-point core crystal on its chest (+Z front)
 */
function buildMegaBotBoss(THREE, group, pal) {
  const bossGroup = new THREE.Group();
  bossGroup.position.set(0, 0, 0);

  // Inner visual rig scaled to 3.5x so bossGroup stays in clean 1:1 world units
  const mechRoot = new THREE.Group();
  mechRoot.scale.setScalar(BOSS_SCALE);
  bossGroup.add(mechRoot);

  // Shared mech materials
  const armorMat = new THREE.MeshStandardMaterial({
    color: pal.bossArmor,
    roughness: 0.32,
    metalness: 0.36
  });
  const secondaryMat = new THREE.MeshStandardMaterial({
    color: pal.bossSecondary,
    roughness: 0.42,
    metalness: 0.48
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: pal.bossTrim,
    emissive: pal.bossTrim,
    emissiveIntensity: 0.65,
    roughness: 0.26,
    metalness: 0.35
  });
  const metalMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.3,
    metalness: 0.72
  });
  const visorMat = new THREE.MeshStandardMaterial({
    color: pal.bossVisor,
    emissive: pal.bossVisor,
    emissiveIntensity: 1.8,
    roughness: 0.14,
    metalness: 0.2
  });
  const coreMat = new THREE.MeshStandardMaterial({
    color: pal.bossCore,
    emissive: pal.bossCore,
    emissiveIntensity: 1.75,
    roughness: 0.12,
    metalness: 0.15
  });
  const coreShellMat = new THREE.MeshBasicMaterial({
    color: pal.bossCore,
    transparent: true,
    opacity: 0.36,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const muzzleGlowMat = new THREE.MeshStandardMaterial({
    color: 0xff4d6d,
    emissive: 0xff1e42,
    emissiveIntensity: 1.5,
    roughness: 0.2,
    metalness: 0.2
  });

  // --- LOWER BODY: Chunky Toy-Mech Legs & Pelvis ---
  const bootGeo = new THREE.BoxGeometry(0.46, 0.28, 0.64);
  const shinGeo = new THREE.CylinderGeometry(0.18, 0.22, 0.56, 10);
  const thrusterGeo = new THREE.CylinderGeometry(0.16, 0.22, 0.08, 10);

  for (let side = -1; side <= 1; side += 2) {
    const leg = new THREE.Group();
    leg.position.set(side * 0.42, 0, 0);

    const boot = new THREE.Mesh(bootGeo, secondaryMat);
    boot.position.set(0, 0.14, 0.08);
    boot.castShadow = true;
    leg.add(boot);

    const toeTrim = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.1, 0.18), trimMat);
    toeTrim.position.set(0, 0.1, 0.34);
    leg.add(toeTrim);

    const shin = new THREE.Mesh(shinGeo, armorMat);
    shin.position.y = 0.52;
    shin.castShadow = true;
    leg.add(shin);

    const thruster = new THREE.Mesh(thrusterGeo, visorMat);
    thruster.position.y = 0.04;
    leg.add(thruster);

    mechRoot.add(leg);
  }

  // Waist turret ring
  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.5, 0.34, 14), metalMat);
  waist.position.y = 0.9;
  mechRoot.add(waist);

  // --- UPPER TORSO (animated bob/tilt container) ---
  const torsoGroup = new THREE.Group();
  torsoGroup.position.y = 1.05;
  mechRoot.add(torsoGroup);

  // Chunky main chest chassis
  const chest = new THREE.Mesh(new THREE.BoxGeometry(1.36, 1.06, 0.96), armorMat);
  chest.position.y = 0.54;
  chest.castShadow = true;
  torsoGroup.add(chest);

  // Upper chest armor bevel & shoulder yoke
  const yoke = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.28, 1.02), secondaryMat);
  yoke.position.y = 1.02;
  torsoGroup.add(yoke);

  // Back reactor pack
  const jetpack = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.72, 0.34), secondaryMat);
  jetpack.position.set(0, 0.58, -0.58);
  torsoGroup.add(jetpack);

  // --- GLOWING WEAK-POINT CORE CRYSTAL ON CHEST (+Z) ---
  const coreMount = new THREE.Group();
  coreMount.position.set(0, 0.54, 0.52);
  torsoGroup.add(coreMount);

  const coreBezel = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.065, 10, 20), trimMat);
  coreMount.add(coreBezel);

  const coreBackplate = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.08, 16), metalMat);
  coreBackplate.rotation.x = Math.PI / 2;
  coreBackplate.position.z = -0.04;
  coreMount.add(coreBackplate);

  const coreCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), coreMat);
  coreCrystal.position.z = 0.09;
  coreMount.add(coreCrystal);

  const coreShell = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), coreShellMat);
  coreShell.position.z = 0.09;
  coreMount.add(coreShell);

  // --- HEAD & GLOWING VISOR ---
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.44, 0.02);
  torsoGroup.add(headGroup);

  const helmet = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.58, 0.78), armorMat);
  helmet.castShadow = true;
  headGroup.add(helmet);

  const brow = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.12, 0.84), secondaryMat);
  brow.position.y = 0.24;
  headGroup.add(brow);

  // Glowing wide cyber-visor (+Z front)
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.2, 0.14), visorMat);
  visor.position.set(0, 0.02, 0.37);
  headGroup.add(visor);

  // Dual stylized horns / antennae
  const hornGeo = new THREE.ConeGeometry(0.075, 0.36, 6);
  for (let side = -1; side <= 1; side += 2) {
    const horn = new THREE.Mesh(hornGeo, trimMat);
    horn.position.set(side * 0.38, 0.42, -0.04);
    horn.rotation.z = -side * 0.28;
    headGroup.add(horn);
  }

  // --- SPINNING SHOULDER CANNONS (Left & Right) ---
  const pauldronGeo = new THREE.BoxGeometry(0.46, 0.44, 0.62);
  const housingGeo = new THREE.CylinderGeometry(0.18, 0.2, 0.46, 12);
  const barrelGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.58, 8);
  const muzzleRingGeo = new THREE.TorusGeometry(0.12, 0.026, 8, 14);
  const cannonSpinners = [];

  for (let side = -1; side <= 1; side += 2) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.94, 0.96, 0);
    torsoGroup.add(shoulder);

    const pauldron = new THREE.Mesh(pauldronGeo, secondaryMat);
    pauldron.castShadow = true;
    shoulder.add(pauldron);

    const cannonMount = new THREE.Group();
    cannonMount.position.set(side * 0.08, 0.28, 0.12);
    shoulder.add(cannonMount);

    const housing = new THREE.Mesh(housingGeo, metalMat);
    housing.rotation.x = Math.PI / 2;
    cannonMount.add(housing);

    // Spinning 4-barrel gatling cluster
    const barrelCluster = new THREE.Group();
    barrelCluster.position.z = 0.36;
    cannonMount.add(barrelCluster);

    for (let b = 0; b < 4; b++) {
      const a = (b / 4) * Math.PI * 2;
      const barrel = new THREE.Mesh(barrelGeo, metalMat);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(Math.cos(a) * 0.085, Math.sin(a) * 0.085, 0);
      barrelCluster.add(barrel);
    }

    const muzzleRing = new THREE.Mesh(muzzleRingGeo, muzzleGlowMat);
    muzzleRing.position.z = 0.26;
    barrelCluster.add(muzzleRing);

    cannonSpinners.push(barrelCluster);
  }

  // --- CHUNKY MECH ARMS / POWER FISTS ---
  const arms = [];
  const upperArmGeo = new THREE.CylinderGeometry(0.14, 0.16, 0.46, 10);
  const fistGeo = new THREE.BoxGeometry(0.38, 0.42, 0.44);
  const knuckleGeo = new THREE.BoxGeometry(0.4, 0.12, 0.12);

  for (let side = -1; side <= 1; side += 2) {
    const arm = new THREE.Group();
    arm.position.set(side * 0.94, 0.64, 0.06);
    torsoGroup.add(arm);

    const upper = new THREE.Mesh(upperArmGeo, metalMat);
    upper.position.y = -0.18;
    arm.add(upper);

    const fist = new THREE.Mesh(fistGeo, armorMat);
    fist.position.set(0, -0.54, 0.12);
    fist.castShadow = true;
    arm.add(fist);

    const knuckle = new THREE.Mesh(knuckleGeo, trimMat);
    knuckle.position.set(0, -0.54, 0.34);
    arm.add(knuckle);

    arms.push(arm);
  }

  bossGroup.userData = {
    visualScale: BOSS_SCALE,
    mechRoot,
    torsoGroup,
    headGroup,
    coreCrystal,
    coreShell,
    cannonSpinners,
    arms,
    materials: {
      coreMat,
      coreShellMat,
      visorMat,
      trimMat,
      muzzleGlowMat
    },
    baseColors: {
      core: new THREE.Color(pal.bossCore),
      visor: new THREE.Color(pal.bossVisor),
      trim: new THREE.Color(pal.bossTrim),
      dangerRed: new THREE.Color(0xff1428),
      dangerHot: new THREE.Color(0xff5522)
    }
  };

  group.add(bossGroup);
  return bossGroup;
}

/**
 * Builds the sweeping Red Laser Beam extending 26 units from the boss along +Z.
 */
function buildLaserBeam(THREE, group) {
  const laserBeam = new THREE.Group();
  laserBeam.position.set(0, 1.65, 0);
  laserBeam.visible = false;

  // Hot white-pink inner core
  const innerMat = new THREE.MeshBasicMaterial({
    color: 0xffe4e6,
    transparent: true,
    opacity: 0.96
  });
  const innerCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.22, LASER_LENGTH, 10, 1, true),
    innerMat
  );
  innerCyl.rotation.x = Math.PI / 2;
  innerCyl.position.z = LASER_LENGTH * 0.5;
  laserBeam.add(innerCyl);

  // Outer glowing crimson plasma sheath
  const outerMat = new THREE.MeshBasicMaterial({
    color: 0xff1133,
    transparent: true,
    opacity: 0.58,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const outerCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.48, 0.62, LASER_LENGTH, 12, 1, true),
    outerMat
  );
  outerCyl.rotation.x = Math.PI / 2;
  outerCyl.position.z = LASER_LENGTH * 0.5;
  laserBeam.add(outerCyl);

  // Muzzle flare & distant beam tip orb
  const flareMat = new THREE.MeshBasicMaterial({
    color: 0xff2244,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const muzzleOrb = new THREE.Mesh(new THREE.SphereGeometry(0.92, 12, 10), flareMat);
  muzzleOrb.position.z = 0.8;
  laserBeam.add(muzzleOrb);

  const tipOrb = new THREE.Mesh(new THREE.SphereGeometry(0.78, 12, 10), flareMat);
  tipOrb.position.z = LASER_LENGTH;
  laserBeam.add(tipOrb);

  // Floor scorch warning strip directly under the laser
  const floorStripMat = new THREE.MeshBasicMaterial({
    color: 0xff1a3c,
    transparent: true,
    opacity: 0.42,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const floorStrip = new THREE.Mesh(new THREE.PlaneGeometry(1.35, LASER_LENGTH), floorStripMat);
  floorStrip.rotation.x = -Math.PI / 2;
  floorStrip.position.set(0, -1.52, LASER_LENGTH * 0.5);
  laserBeam.add(floorStrip);

  laserBeam.userData = {
    length: LASER_LENGTH,
    baseY: 1.65,
    innerCyl,
    outerCyl,
    muzzleOrb,
    tipOrb,
    outerMat,
    floorStripMat
  };

  group.add(laserBeam);
  return laserBeam;
}

/**
 * Builds the expanding floor Shockwave Ring (unit radius = 1, scaled by shockRadius).
 */
function buildShockwaveRing(THREE, group, pal) {
  const shockRing = new THREE.Group();
  shockRing.position.set(0, 0.14, 0);
  shockRing.visible = false;

  const waveMat = new THREE.MeshBasicMaterial({
    color: pal.shockColor,
    transparent: true,
    opacity: 0.92,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const torusWave = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.085, 10, 48), waveMat);
  torusWave.rotation.x = Math.PI / 2;
  shockRing.add(torusWave);

  const haloMat = new THREE.MeshBasicMaterial({
    color: 0xff3344,
    transparent: true,
    opacity: 0.48,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const floorHalo = new THREE.Mesh(new THREE.RingGeometry(0.76, 1.06, 48), haloMat);
  floorHalo.rotation.x = -Math.PI / 2;
  floorHalo.position.y = 0.02;
  shockRing.add(floorHalo);

  shockRing.userData = {
    waveMat,
    haloMat
  };

  group.add(shockRing);
  return shockRing;
}

/**
 * Builds the Boss Fight Colosseum arena, cover pillars, power-up pads,
 * giant Mega-Bot boss, sweeping laser beam, and shockwave ring.
 *
 * @param {object} THREE
 * @param {object} group
 * @param {string | { theme?: string } | null} [variant=null]
 * @returns {{ bossGroup: object, laserBeam: object, shockRing: object, animatedMeshes: Array<object> }}
 */
export function buildBossWorld(THREE, group, variant = null) {
  const pal = resolveTheme(variant);
  const animatedMeshes = [];

  buildColosseumArena(THREE, group, pal, animatedMeshes);
  buildCoverPillars(THREE, group, pal);
  buildPowerupPads(THREE, group, animatedMeshes);

  const bossGroup = buildMegaBotBoss(THREE, group, pal);
  const laserBeam = buildLaserBeam(THREE, group);
  const shockRing = buildShockwaveRing(THREE, group, pal);

  return { bossGroup, laserBeam, shockRing, animatedMeshes };
}

/**
 * Updates the Giant Mega-Bot Boss, sweeping laser beam, expanding shockwave ring,
 * and arena animations each frame.
 *
 * @param {object} bossGroup
 * @param {object} laserBeam
 * @param {object} shockRing
 * @param {{ x?: number, z?: number, yaw?: number, hp?: number, maxHp?: number, phase?: string, laserAngle?: number, shockRadius?: number } | null} bossState
 * @param {Array<object>} animatedMeshes
 * @param {number} dt
 * @param {number} timeSec
 */
export function updateBossWorld(
  bossGroup,
  laserBeam,
  shockRing,
  bossState,
  animatedMeshes,
  dt,
  timeSec
) {
  const delta = Math.min(Math.max(Number.isFinite(dt) ? dt : 0.016, 0), 0.1);
  const t = Number.isFinite(timeSec) ? timeSec : 0;

  const state = bossState || {};
  const bx = Number.isFinite(state.x) ? state.x : 0;
  const bz = Number.isFinite(state.z) ? state.z : 0;
  const yaw = Number.isFinite(state.yaw) ? state.yaw : 0;
  const maxHp = Number.isFinite(state.maxHp) && state.maxHp > 0 ? state.maxHp : BOSS_TUNING.bossMaxHp;
  const hp = Number.isFinite(state.hp) ? Math.max(0, state.hp) : maxHp;
  const hpRatio = Math.max(0, Math.min(1, hp / maxHp));
  const phase = state.phase || 'idle';
  const isLaser = phase === 'laser' && hp > 0;
  const isLowHp = hpRatio <= 0.35 && hp > 0;
  const isDefeated = hp <= 0;
  const shockRadius = Number.isFinite(state.shockRadius) ? state.shockRadius : 0;
  const laserAngle = Number.isFinite(state.laserAngle) ? state.laserAngle : yaw;

  // 1. Update Giant Mega-Bot Boss transform & animations
  if (bossGroup) {
    bossGroup.position.x = bx;
    bossGroup.position.z = bz;
    bossGroup.rotation.y = yaw;

    const ud = bossGroup.userData;
    if (ud) {
      // Chunky hover/stomp motion
      if (ud.torsoGroup) {
        if (isDefeated) {
          ud.torsoGroup.position.y = 0.82;
          ud.torsoGroup.rotation.x = 0.32;
          ud.torsoGroup.rotation.z = 0.14;
        } else {
          const bobSpeed = isLowHp ? 6.4 : 3.4;
          const bobAmp = isLaser ? 0.03 : 0.065;
          ud.torsoGroup.position.y = 1.05 + Math.sin(t * bobSpeed) * bobAmp;
          ud.torsoGroup.rotation.x = isLaser ? 0.06 : Math.sin(t * 2.1) * 0.035;
          ud.torsoGroup.rotation.z = Math.cos(t * 1.9) * 0.03;
        }
      }

      // Arm animation
      if (Array.isArray(ud.arms)) {
        for (let i = 0; i < ud.arms.length; i++) {
          const arm = ud.arms[i];
          if (!arm) continue;
          const dir = i === 0 ? 1 : -1;
          if (isDefeated) {
            arm.rotation.x = 0.45;
          } else if (shockRadius > 0 && shockRadius < 6) {
            // Slam arms down when shockwave erupts
            arm.rotation.x = -0.65;
          } else {
            arm.rotation.x = Math.sin(t * (isLowHp ? 5.2 : 2.8) + i * Math.PI) * 0.24 * dir;
          }
        }
      }

      // Spin shoulder cannons (faster during laser/attack or low-HP enrage)
      if (Array.isArray(ud.cannonSpinners)) {
        const spinRate = isDefeated ? 0 : isLaser ? 13.5 : isLowHp ? 9.5 : 4.2;
        for (let i = 0; i < ud.cannonSpinners.length; i++) {
          const spinner = ud.cannonSpinners[i];
          if (spinner) {
            spinner.rotation.z += spinRate * delta * (i === 0 ? 1 : -1);
          }
        }
      }

      // Rotate & pulse chest weak-point core crystal
      const corePulse = 0.5 + 0.5 * Math.sin(t * (isLowHp ? 16.0 : 4.5));
      if (ud.coreCrystal) {
        ud.coreCrystal.rotation.y = t * (isLowHp ? 4.4 : 1.8);
        ud.coreCrystal.rotation.x = t * 1.1;
        const cScale = isDefeated ? 0.72 : 1.0 + corePulse * (isLowHp ? 0.22 : 0.1);
        ud.coreCrystal.scale.setScalar(cScale);
      }
      if (ud.coreShell) {
        ud.coreShell.rotation.y = -t * 1.4;
        const sScale = isDefeated ? 0.6 : 1.0 + corePulse * (isLowHp ? 0.34 : 0.16);
        ud.coreShell.scale.setScalar(sScale);
      }

      // Flash boss core (and visor accents) red when HP is low
      if (ud.materials && ud.baseColors) {
        const { coreMat, coreShellMat, visorMat, muzzleGlowMat } = ud.materials;
        const { core, visor, dangerRed, dangerHot } = ud.baseColors;

        if (isDefeated) {
          coreMat.color.copy(dangerRed);
          coreMat.emissive.copy(dangerRed);
          coreMat.emissiveIntensity = 0.15;
          coreShellMat.opacity = 0.05;
          visorMat.emissiveIntensity = 0.12;
        } else if (isLowHp) {
          // Rapid red danger strobe
          const flash = 0.5 + 0.5 * Math.sin(t * 18.0);
          const blend = 0.55 + 0.45 * flash;
          coreMat.color.copy(core).lerp(dangerRed, blend);
          coreMat.emissive.copy(core).lerp(dangerRed, blend);
          coreMat.emissiveIntensity = 1.6 + flash * 2.2;

          coreShellMat.color.copy(dangerRed);
          coreShellMat.opacity = 0.28 + flash * 0.44;

          visorMat.color.copy(visor).lerp(dangerHot, 0.5 + 0.5 * flash);
          visorMat.emissive.copy(visor).lerp(dangerRed, 0.5 + 0.5 * flash);
          visorMat.emissiveIntensity = 1.7 + flash * 1.5;
        } else {
          // Mild warning tint below 60% HP, otherwise healthy theme core
          const warnBlend = hpRatio < 0.6 ? (0.6 - hpRatio) / 0.6 : 0;
          coreMat.color.copy(core).lerp(dangerHot, warnBlend * 0.45);
          coreMat.emissive.copy(core).lerp(dangerHot, warnBlend * 0.45);
          coreMat.emissiveIntensity = 1.45 + corePulse * 0.65;

          coreShellMat.color.copy(core).lerp(dangerHot, warnBlend * 0.45);
          coreShellMat.opacity = 0.28 + corePulse * 0.16;

          visorMat.color.copy(visor).lerp(dangerRed, isLaser ? 0.8 : 0);
          visorMat.emissive.copy(visor).lerp(dangerRed, isLaser ? 0.85 : 0);
          visorMat.emissiveIntensity = isLaser ? 2.6 : 1.65 + corePulse * 0.35;
        }

        if (muzzleGlowMat) {
          muzzleGlowMat.emissiveIntensity = isLaser || isLowHp ? 2.1 + corePulse * 1.1 : 1.1;
        }
      }
    }
  }

  // 2. Update Sweeping Red Laser Beam
  if (laserBeam) {
    laserBeam.visible = isLaser;
    if (isLaser) {
      const baseY = laserBeam.userData?.baseY ?? 1.65;
      laserBeam.position.set(bx, baseY, bz);
      laserBeam.rotation.y = laserAngle;

      const ud = laserBeam.userData;
      if (ud) {
        const flicker = 1.0 + Math.sin(t * 34.0) * 0.15;
        if (ud.outerCyl) {
          ud.outerCyl.scale.set(flicker, 1, flicker);
        }
        if (ud.muzzleOrb) {
          const mScale = 0.92 + Math.sin(t * 28.0) * 0.18;
          ud.muzzleOrb.scale.setScalar(mScale);
        }
        if (ud.tipOrb) {
          const tScale = 0.88 + Math.cos(t * 26.0) * 0.2;
          ud.tipOrb.scale.setScalar(tScale);
        }
        if (ud.outerMat) {
          ud.outerMat.opacity = 0.5 + 0.18 * Math.sin(t * 30.0);
        }
        if (ud.floorStripMat) {
          ud.floorStripMat.opacity = 0.34 + 0.14 * Math.sin(t * 24.0);
        }
      }
    }
  }

  // 3. Update Expanding Floor Shockwave Ring
  if (shockRing) {
    if (shockRadius > 0) {
      shockRing.visible = true;
      shockRing.position.set(bx, 0.14, bz);

      const maxR = BOSS_MAP.radius;
      const progress = Math.max(0, Math.min(1, shockRadius / maxR));
      const heightBoost = 1.0 + (1.0 - progress) * 0.55;
      shockRing.scale.set(shockRadius, heightBoost, shockRadius);
      shockRing.rotation.y = t * 2.2;

      const fade = Math.max(0.08, 1.0 - progress * 0.88);
      const ud = shockRing.userData;
      if (ud?.waveMat) {
        ud.waveMat.opacity = 0.92 * fade;
      }
      if (ud?.haloMat) {
        ud.haloMat.opacity = 0.52 * fade;
      }
    } else {
      shockRing.visible = false;
    }
  }

  // 4. Animate power-up pads, beacons, rings, and ambient particles
  if (!Array.isArray(animatedMeshes)) return;

  for (let i = 0; i < animatedMeshes.length; i++) {
    const item = animatedMeshes[i];
    if (!item) continue;

    switch (item.type) {
      case 'powerup': {
        if (item.icon) {
          item.icon.position.y = item.baseY + Math.sin(t * 3.1 + item.phase) * 0.24;
          item.icon.rotation.y = t * 1.9 + item.phase;
        }
        if (item.gyro) {
          item.gyro.rotation.z = t * 2.5 + item.phase;
          item.gyro.rotation.x = Math.PI / 3 + Math.sin(t * 1.7 + item.phase) * 0.32;
        }
        if (item.halo) {
          const s = 1 + Math.sin(t * 3.6 + item.phase) * 0.1;
          item.halo.scale.set(s, s, 1);
        }
        break;
      }
      case 'beacon': {
        if (item.mesh) {
          item.mesh.position.y = item.baseY + Math.sin(t * 2.2 + item.phase) * 0.22;
          item.mesh.rotation.y = t * 1.3 + item.phase;
        }
        break;
      }
      case 'ringSpin': {
        if (item.mesh) {
          item.mesh.rotation.y = t * (item.speedY || 0.14);
        }
        break;
      }
      case 'starfield': {
        if (item.mesh) {
          item.mesh.rotation.y = t * (item.speedY || 0.04);
        }
        break;
      }
      case 'pulseMat': {
        if (item.mat && 'emissiveIntensity' in item.mat) {
          item.mat.emissiveIntensity = item.base + Math.sin(t * item.speed + item.phase) * item.amp;
        }
        break;
      }
      default:
        break;
    }
  }
}
