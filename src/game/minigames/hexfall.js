// Hex-Fall Survival — Cosmic 3-Tier Honeycomb Arena Builder & Animator

export const HEXFALL_TUNING = {
  moveSpeed: 11.5,
  boostMult: 1.35,
  jumpVelocity: 13.8,
  gravity: 34,
  tileRadius: 2.35,
  fallDelaySec: 0.65
};

export const HEXFALL_TIERS = [
  { tier: 0, y: 12, color: '#38bdf8' },
  { tier: 1, y: 6, color: '#a855f7' },
  { tier: 2, y: 0, color: '#f43f5e' }
];

const HEX_RINGS = 3; // 1 + 3 * 3 * 4 = 37 hexes per tier (111 total)
const SQRT3 = Math.sqrt(3);
const TILE_HEIGHT = 0.55;
const TILE_DROP_DURATION = 0.55;

function round3(n) {
  const v = Math.round(n * 1000) / 1000;
  return v === 0 ? 0 : v;
}

/**
 * Deterministic generator for the 3-tier, 3-ring honeycomb grid (37 hexes/tier x 3 tiers = 111 tiles).
 * Pointy-top hex axial spacing matches Three.js CylinderGeometry(r, r, h, 6) default orientation.
 *
 * @returns {Array<{ id: string, tier: number, x: number, y: number, z: number, color: string }>}
 */
export function generateHexTiles() {
  const tiles = [];
  const R = HEXFALL_TUNING.tileRadius;

  for (let ti = 0; ti < HEXFALL_TIERS.length; ti++) {
    const tierDef = HEXFALL_TIERS[ti];
    for (let r = -HEX_RINGS; r <= HEX_RINGS; r++) {
      const qMin = Math.max(-HEX_RINGS, -r - HEX_RINGS);
      const qMax = Math.min(HEX_RINGS, -r + HEX_RINGS);
      for (let q = qMin; q <= qMax; q++) {
        const x = round3(SQRT3 * R * (q + r * 0.5));
        const z = round3(1.5 * R * r);
        tiles.push({
          id: `t${tierDef.tier}_${q}_${r}`,
          tier: tierDef.tier,
          x,
          y: tierDef.y,
          z,
          color: tierDef.color
        });
      }
    }
  }

  return tiles;
}

export const HEXFALL_THEMES = {
  cosmic: {
    tiers: ['#38bdf8', '#a855f7', '#f43f5e'],
    rings: [0x38bdf8, 0xa855f7, 0xf43f5e],
    ringEmissives: [0x0ea5e9, 0x9333ea, 0xe11d48],
    frame: 0x0f172a,
    dangerLaser: 0xff2a5f,
    dangerEmissive: 0xff1144,
    hazardField: 0xf43f5e,
    stars: [0xe0f2fe, 0x38bdf8, 0xc084fc, 0xfda4af, 0xfef08a],
    tileRoughness: 0.18,
    tileMetalness: 0.32
  },
  volcano: {
    tiers: ['#fde047', '#f97316', '#dc2626'],
    rings: [0xfacc15, 0xf97316, 0xef4444],
    ringEmissives: [0xeab308, 0xea580c, 0xdc2626],
    frame: 0x1c1210,
    dangerLaser: 0xff3b00,
    dangerEmissive: 0xea580c,
    hazardField: 0xdc2626,
    stars: [0xfef08a, 0xfbbf24, 0xf97316, 0xef4444, 0xffedd5],
    tileRoughness: 0.28,
    tileMetalness: 0.22
  },
  moon: {
    tiers: ['#e2e8f0', '#38bdf8', '#6366f1'],
    rings: [0xe2e8f0, 0x38bdf8, 0x818cf8],
    ringEmissives: [0x94a3b8, 0x0284c7, 0x4f46e5],
    frame: 0x111827,
    dangerLaser: 0x6366f1,
    dangerEmissive: 0x4f46e5,
    hazardField: 0x4338ca,
    stars: [0xf8fafc, 0xcbd5e1, 0x7dd3fc, 0xa5b4fc, 0xe0e7ff],
    tileRoughness: 0.24,
    tileMetalness: 0.45
  },
  matrix: {
    tiers: ['#a3e635', '#10b981', '#14b8a6'],
    rings: [0x84cc16, 0x10b981, 0x06b6d4],
    ringEmissives: [0x65a30d, 0x059669, 0x0891b2],
    frame: 0x051b11,
    dangerLaser: 0x22c55e,
    dangerEmissive: 0x16a34a,
    hazardField: 0x10b981,
    stars: [0xd9f99d, 0x4ade80, 0x10b981, 0x2dd4bf, 0xecfccb],
    tileRoughness: 0.2,
    tileMetalness: 0.4
  },
  glacier: {
    tiers: ['#e0f2fe', '#38bdf8', '#2563eb'],
    rings: [0xf0f9ff, 0x7dd3fc, 0x3b82f6],
    ringEmissives: [0xbae6fd, 0x0ea5e9, 0x1d4ed8],
    frame: 0x0c2340,
    dangerLaser: 0x06b6d4,
    dangerEmissive: 0x0284c7,
    hazardField: 0x0ea5e9,
    stars: [0xffffff, 0xe0f2fe, 0xbae6fd, 0x7dd3fc, 0x93c5fd],
    tileRoughness: 0.1,
    tileMetalness: 0.22
  },
  candy: {
    tiers: ['#f472b6', '#6ee7b7', '#fde047'],
    rings: [0xf472b6, 0x6ee7b7, 0xfef08a],
    ringEmissives: [0xec4899, 0x34d399, 0xfacc15],
    frame: 0x2d1636,
    dangerLaser: 0xec4899,
    dangerEmissive: 0xdb2777,
    hazardField: 0xf472b6,
    stars: [0xfbcfe8, 0xa7f3d0, 0xfef08a, 0xe9d5ff, 0xffffff],
    tileRoughness: 0.14,
    tileMetalness: 0.18
  },
  sunset: {
    tiers: ['#fbbf24', '#fb7185', '#d946ef'],
    rings: [0xfbbf24, 0xfb7185, 0xc026d3],
    ringEmissives: [0xd97706, 0xf43f5e, 0xa21caf],
    frame: 0x241122,
    dangerLaser: 0xf43f5e,
    dangerEmissive: 0xe11d48,
    hazardField: 0xfb7185,
    stars: [0xfef08a, 0xfdba74, 0xfda4af, 0xf0abfc, 0xfff7ed],
    tileRoughness: 0.2,
    tileMetalness: 0.28
  },
  jungle: {
    tiers: ['#a3e635', '#10b981', '#f59e0b'],
    rings: [0x84cc16, 0x10b981, 0xfbbf24],
    ringEmissives: [0x65a30d, 0x059669, 0xd97706],
    frame: 0x11261a,
    dangerLaser: 0xf59e0b,
    dangerEmissive: 0xd97706,
    hazardField: 0xea580c,
    stars: [0xd9f99d, 0x6ee7b7, 0xfde68a, 0x34d399, 0xfef9c3],
    tileRoughness: 0.28,
    tileMetalness: 0.2
  },
  hyper: {
    tiers: ['#00f5ff', '#e879f9', '#facc15'],
    rings: [0x00f5ff, 0xe879f9, 0xfacc15],
    ringEmissives: [0x06b6d4, 0xd946ef, 0xeab308],
    frame: 0x140b29,
    dangerLaser: 0xf43f8e,
    dangerEmissive: 0xdb2777,
    hazardField: 0xd946ef,
    stars: [0xa5f3fc, 0x00f5ff, 0xf0abfc, 0xfef08a, 0xffffff],
    tileRoughness: 0.14,
    tileMetalness: 0.42
  },
  galaxy: {
    tiers: ['#a78bfa', '#3b82f6', '#ec4899'],
    rings: [0x8b5cf6, 0x3b82f6, 0xec4899],
    ringEmissives: [0x7c3aed, 0x2563eb, 0xdb2777],
    frame: 0x100b26,
    dangerLaser: 0xec4899,
    dangerEmissive: 0xbe185d,
    hazardField: 0xa855f7,
    stars: [0xddd6fe, 0x93c5fd, 0xf9a8d4, 0xc084fc, 0xf8fafc],
    tileRoughness: 0.16,
    tileMetalness: 0.36
  }
};

/**
 * Builds the cosmic Hex-Fall Survival arena and all 111 glossy hexagonal tiles into `group`.
 * Shares geometries & materials across tiles for smooth 60fps performance on iPads.
 *
 * @param {typeof import('three')} THREE
 * @param {import('three').Group} group
 * @param {{ theme?: string } | null} [variant=null]
 * @returns {{ tileMeshes: Map<string, import('three').Mesh>, animatedMeshes: object }}
 */
export function buildHexfallWorld(THREE, group, variant = null) {
  const theme = variant?.theme || 'cosmic';
  const pal = HEXFALL_THEMES[theme] || HEXFALL_THEMES.cosmic;

  const tileMeshes = new Map();
  const animatedMeshes = {
    cosmicRings: [],
    pulseMaterials: [],
    opacityMaterials: [],
    starfield: null,
    laserSpokes: null
  };

  // =========================================================================
  // 1. COSMIC STARFIELD PARTICLES (single Points draw call, deterministic PRNG)
  // =========================================================================
  const starCount = 420;
  const starPositions = new Float32Array(starCount * 3);
  const starColors = new Float32Array(starCount * 3);

  const palette = pal.stars.map((hex) => new THREE.Color(hex));

  let seed = 133742;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = 0; i < starCount; i++) {
    const theta = rand() * Math.PI * 2;
    const radius = 36 + rand() * 78;
    const y = -26 + rand() * 82;
    starPositions[i * 3] = Math.cos(theta) * radius;
    starPositions[i * 3 + 1] = y;
    starPositions[i * 3 + 2] = Math.sin(theta) * radius;

    const c = palette[Math.floor(rand() * palette.length)];
    starColors[i * 3] = c.r;
    starColors[i * 3 + 1] = c.g;
    starColors[i * 3 + 2] = c.b;
  }

  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

  const starMat = new THREE.PointsMaterial({
    size: 0.78,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    sizeAttenuation: true,
    depthWrite: false
  });
  const starfield = new THREE.Points(starGeo, starMat);
  group.add(starfield);
  animatedMeshes.starfield = starfield;

  // =========================================================================
  // 2. FLOATING NEON COSMIC RINGS & OUTER ARENA FRAME
  // =========================================================================
  const cyanNeonMat = new THREE.MeshStandardMaterial({
    color: pal.rings[0],
    emissive: pal.ringEmissives[0],
    emissiveIntensity: 1.2,
    roughness: 0.2,
    metalness: 0.3
  });
  const purpleNeonMat = new THREE.MeshStandardMaterial({
    color: pal.rings[1],
    emissive: pal.ringEmissives[1],
    emissiveIntensity: 1.15,
    roughness: 0.2,
    metalness: 0.3
  });
  const roseNeonMat = new THREE.MeshStandardMaterial({
    color: pal.rings[2],
    emissive: pal.ringEmissives[2],
    emissiveIntensity: 1.2,
    roughness: 0.2,
    metalness: 0.3
  });
  const darkFrameMat = new THREE.MeshStandardMaterial({
    color: pal.frame,
    roughness: 0.45,
    metalness: 0.55
  });

  animatedMeshes.pulseMaterials.push(
    { mat: cyanNeonMat, base: 1.2, amp: 0.32, speed: 2.8, phase: 0 },
    { mat: purpleNeonMat, base: 1.15, amp: 0.3, speed: 2.4, phase: 1.4 },
    { mat: roseNeonMat, base: 1.2, amp: 0.35, speed: 3.1, phase: 2.8 }
  );

  const beaconGeo = new THREE.OctahedronGeometry(0.55, 0);

  const ringSpecs = [
    {
      y: 19.5,
      radius: 21.5,
      tube: 0.26,
      mat: cyanNeonMat,
      beaconMat: purpleNeonMat,
      beacons: 6,
      rotSpeed: 0.28,
      tiltX: 0.08,
      tiltZ: 0.06,
      bobAmp: 0.45,
      bobSpeed: 1.1,
      phase: 0
    },
    {
      y: 7.5,
      radius: 25.5,
      tube: 0.3,
      mat: purpleNeonMat,
      beaconMat: cyanNeonMat,
      beacons: 8,
      rotSpeed: -0.22,
      tiltX: 0.14,
      tiltZ: 0.1,
      bobAmp: 0.55,
      bobSpeed: 0.9,
      phase: 1.7
    },
    {
      y: -1.5,
      radius: 22.5,
      tube: 0.24,
      mat: roseNeonMat,
      beaconMat: cyanNeonMat,
      beacons: 6,
      rotSpeed: 0.34,
      tiltX: 0.07,
      tiltZ: 0.09,
      bobAmp: 0.35,
      bobSpeed: 1.35,
      phase: 3.2
    }
  ];

  for (let i = 0; i < ringSpecs.length; i++) {
    const spec = ringSpecs[i];
    const ringGroup = new THREE.Group();
    ringGroup.position.set(0, spec.y, 0);

    const torus = new THREE.Mesh(
      new THREE.TorusGeometry(spec.radius, spec.tube, 8, 40),
      spec.mat
    );
    torus.rotation.x = Math.PI / 2;
    ringGroup.add(torus);

    for (let b = 0; b < spec.beacons; b++) {
      const a = (b / spec.beacons) * Math.PI * 2;
      const beacon = new THREE.Mesh(beaconGeo, spec.beaconMat);
      beacon.position.set(Math.cos(a) * spec.radius, 0, Math.sin(a) * spec.radius);
      ringGroup.add(beacon);
    }

    group.add(ringGroup);
    animatedMeshes.cosmicRings.push({
      mesh: ringGroup,
      baseY: spec.y,
      rotSpeed: spec.rotSpeed,
      tiltX: spec.tiltX,
      tiltZ: spec.tiltZ,
      bobAmp: spec.bobAmp,
      bobSpeed: spec.bobSpeed,
      phase: spec.phase
    });
  }

  // Grand angled gyroscope ring framing the entire 3-tier tower
  const gyroGroup = new THREE.Group();
  gyroGroup.position.set(0, 6, 0);
  const gyroTorus = new THREE.Mesh(
    new THREE.TorusGeometry(29, 0.2, 8, 48),
    cyanNeonMat
  );
  gyroTorus.rotation.x = Math.PI / 3;
  gyroGroup.add(gyroTorus);
  group.add(gyroGroup);
  animatedMeshes.cosmicRings.push({
    mesh: gyroGroup,
    baseY: 6,
    rotSpeed: 0.14,
    tiltX: 0.04,
    tiltZ: 0.04,
    bobAmp: 0.25,
    bobSpeed: 0.7,
    phase: 0.9
  });

  // 6 sleek outer vertical cosmic guide pillars framing the hex tower
  const pillarGeo = new THREE.CylinderGeometry(0.32, 0.32, 26, 6);
  const pillarStripGeo = new THREE.BoxGeometry(0.14, 24, 0.14);
  const pillarDist = 20.5;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const px = Math.cos(a) * pillarDist;
    const pz = Math.sin(a) * pillarDist;

    const pillarGroup = new THREE.Group();
    pillarGroup.position.set(px, 5.5, pz);
    pillarGroup.lookAt(0, 5.5, 0);

    const mast = new THREE.Mesh(pillarGeo, darkFrameMat);
    pillarGroup.add(mast);

    const stripMat = i % 3 === 0 ? cyanNeonMat : i % 3 === 1 ? purpleNeonMat : roseNeonMat;
    const strip = new THREE.Mesh(pillarStripGeo, stripMat);
    strip.position.z = 0.3;
    pillarGroup.add(strip);

    group.add(pillarGroup);
  }

  // =========================================================================
  // 3. GLOWING DANGER LASER RING BELOW AT Y = -8
  // =========================================================================
  const dangerY = -8;
  const dangerLaserMat = new THREE.MeshStandardMaterial({
    color: pal.dangerLaser,
    emissive: pal.dangerEmissive,
    emissiveIntensity: 1.85,
    roughness: 0.15
  });
  animatedMeshes.pulseMaterials.push({
    mat: dangerLaserMat,
    base: 1.85,
    amp: 0.65,
    speed: 5.5,
    phase: 0
  });

  // Outer danger laser ring
  const dangerOuterRing = new THREE.Mesh(
    new THREE.TorusGeometry(19.5, 0.38, 10, 48),
    dangerLaserMat
  );
  dangerOuterRing.rotation.x = Math.PI / 2;
  dangerOuterRing.position.y = dangerY;
  group.add(dangerOuterRing);

  // Inner danger laser ring
  const dangerInnerRing = new THREE.Mesh(
    new THREE.TorusGeometry(12.2, 0.22, 8, 36),
    dangerLaserMat
  );
  dangerInnerRing.rotation.x = Math.PI / 2;
  dangerInnerRing.position.y = dangerY;
  group.add(dangerInnerRing);

  // Translucent additive hazard field plane at y = -8
  const hazardFieldMat = new THREE.MeshBasicMaterial({
    color: pal.hazardField,
    transparent: true,
    opacity: 0.22,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const hazardField = new THREE.Mesh(
    new THREE.RingGeometry(3.2, 19.3, 36),
    hazardFieldMat
  );
  hazardField.rotation.x = -Math.PI / 2;
  hazardField.position.y = dangerY;
  group.add(hazardField);
  animatedMeshes.opacityMaterials.push({
    mat: hazardFieldMat,
    base: 0.22,
    amp: 0.1,
    speed: 4.2,
    phase: 0.6
  });

  // Slowly rotating laser hazard spokes spanning the ring at y = -8
  const spokeGroup = new THREE.Group();
  spokeGroup.position.y = dangerY;
  const spokeGeo = new THREE.BoxGeometry(0.14, 0.14, 38.6);
  for (let i = 0; i < 3; i++) {
    const spoke = new THREE.Mesh(spokeGeo, dangerLaserMat);
    spoke.rotation.y = (i * Math.PI) / 3;
    spokeGroup.add(spoke);
  }
  group.add(spokeGroup);
  animatedMeshes.laserSpokes = spokeGroup;

  // =========================================================================
  // 4. ALL 111 GLOSSY 3D HEXAGONAL CYLINDER TILES WITH BRIGHT EMISSIVE EDGES
  // =========================================================================
  const tileGeo = new THREE.CylinderGeometry(2.15, 2.15, TILE_HEIGHT, 6);
  const rimGeo = new THREE.CylinderGeometry(2.21, 2.21, 0.13, 6);
  const edgeLineGeo = new THREE.EdgesGeometry(tileGeo);

  const warnRimMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffffff,
    emissiveIntensity: 2.2,
    roughness: 0.1
  });

  // Shared materials per tier (intact tiles share 1 material per tier for top iPad perf)
  const tierMaterials = HEXFALL_TIERS.map((tDef, ti) => {
    const baseColor = new THREE.Color(pal.tiers[ti] || tDef.color);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: baseColor,
      emissive: baseColor,
      emissiveIntensity: 0.28,
      roughness: pal.tileRoughness,
      metalness: pal.tileMetalness
    });
    const rimMat = new THREE.MeshStandardMaterial({
      color: baseColor.clone().lerp(new THREE.Color(0xffffff), 0.35),
      emissive: baseColor,
      emissiveIntensity: 1.35,
      roughness: 0.15,
      metalness: 0.2
    });
    const lineMat = new THREE.LineBasicMaterial({
      color: baseColor.clone().lerp(new THREE.Color(0xffffff), 0.6),
      transparent: true,
      opacity: 0.85
    });
    return {
      bodyMat,
      rimMat,
      lineMat,
      r: baseColor.r,
      g: baseColor.g,
      b: baseColor.b
    };
  });

  const tiles = generateHexTiles();
  for (let i = 0; i < tiles.length; i++) {
    const tile = tiles[i];
    const tMat = tierMaterials[tile.tier] || tierMaterials[0];
    const baseY = tile.y - TILE_HEIGHT * 0.5;

    const mesh = new THREE.Mesh(tileGeo, tMat.bodyMat);
    mesh.position.set(tile.x, baseY, tile.z);
    mesh.receiveShadow = true;
    mesh.castShadow = false;

    // Bright emissive 3D hex edge collar near the top rim
    const rimMesh = new THREE.Mesh(rimGeo, tMat.rimMat);
    rimMesh.position.y = TILE_HEIGHT * 0.5 - 0.08;
    mesh.add(rimMesh);

    // Crisp glowing hex outline edges
    const edges = new THREE.LineSegments(edgeLineGeo, tMat.lineMat);
    mesh.add(edges);

    mesh.userData = {
      id: tile.id,
      tier: tile.tier,
      baseX: tile.x,
      baseY,
      baseZ: tile.z,
      baseR: tMat.r,
      baseG: tMat.g,
      baseB: tMat.b,
      baseMat: tMat.bodyMat,
      warnMat: null,
      rimMesh,
      baseRimMat: tMat.rimMat,
      warnRimMat,
      dropTime: 0,
      fallSpinX: ((i % 5) - 2) * 0.9,
      fallSpinZ: (((i * 7) % 5) - 2) * 0.9,
      phase: (i * 1.37) % (Math.PI * 2),
      lastState: 'intact'
    };

    group.add(mesh);
    tileMeshes.set(tile.id, mesh);
  }

  return { tileMeshes, animatedMeshes };
}

function getBrokenEntry(brokenMap, id) {
  if (!brokenMap) return null;
  if (typeof brokenMap.get === 'function') {
    return brokenMap.get(id) || null;
  }
  return brokenMap[id] || null;
}

/**
 * Smoothly animates the cosmic arena rings/laser hazard AND updates every hex tile
 * in `tileMeshes` based on `brokenMap` (`id -> { state: 'warning' | 'gone', t }`).
 *
 * @param {Map<string, import('three').Mesh>} tileMeshes
 * @param {Map<string, { state: 'warning' | 'gone', t?: number }> | Record<string, { state: 'warning' | 'gone', t?: number }>} brokenMap
 * @param {object} animatedMeshes
 * @param {number} dt
 * @param {number} timeSec
 */
export function updateHexfallWorld(tileMeshes, brokenMap, animatedMeshes, dt, timeSec) {
  const t = typeof timeSec === 'number' ? timeSec : 0;
  const delta = typeof dt === 'number' ? Math.min(dt, 0.1) : 0;

  // --- 1. Animate cosmic backdrop ---
  if (animatedMeshes) {
    if (animatedMeshes.cosmicRings) {
      for (let i = 0; i < animatedMeshes.cosmicRings.length; i++) {
        const ring = animatedMeshes.cosmicRings[i];
        ring.mesh.rotation.y += ring.rotSpeed * delta;
        ring.mesh.rotation.x = Math.sin(t * 0.65 + ring.phase) * ring.tiltX;
        ring.mesh.rotation.z = Math.cos(t * 0.55 + ring.phase) * ring.tiltZ;
        ring.mesh.position.y = ring.baseY + Math.sin(t * ring.bobSpeed + ring.phase) * ring.bobAmp;
      }
    }

    if (animatedMeshes.starfield) {
      animatedMeshes.starfield.rotation.y += 0.025 * delta;
    }

    if (animatedMeshes.laserSpokes) {
      animatedMeshes.laserSpokes.rotation.y -= 0.45 * delta;
    }

    if (animatedMeshes.pulseMaterials) {
      for (let i = 0; i < animatedMeshes.pulseMaterials.length; i++) {
        const p = animatedMeshes.pulseMaterials[i];
        p.mat.emissiveIntensity = p.base + Math.sin(t * p.speed + p.phase) * p.amp;
      }
    }

    if (animatedMeshes.opacityMaterials) {
      for (let i = 0; i < animatedMeshes.opacityMaterials.length; i++) {
        const o = animatedMeshes.opacityMaterials[i];
        o.mat.opacity = o.base + Math.sin(t * o.speed + o.phase) * o.amp;
      }
    }
  }

  // --- 2. Update all 111 hex tiles based on server-synced brokenMap ---
  if (!tileMeshes) return;

  tileMeshes.forEach((mesh, id) => {
    const ud = mesh.userData;
    const entry = getBrokenEntry(brokenMap, id);

    if (!entry) {
      // Intact tile: restore cleanly if previously warning or gone
      if (ud.lastState !== 'intact') {
        mesh.visible = true;
        mesh.position.set(ud.baseX, ud.baseY, ud.baseZ);
        mesh.rotation.set(0, 0, 0);
        mesh.scale.setScalar(1);
        mesh.material = ud.baseMat;
        if (ud.rimMesh) ud.rimMesh.material = ud.baseRimMat;
        ud.dropTime = 0;
        ud.lastState = 'intact';
      }
      return;
    }

    if (entry.state === 'warning') {
      mesh.visible = true;

      // Lazy-clone per-tile warning material once so flashing is strictly per-tile
      if (!ud.warnMat) {
        ud.warnMat = ud.baseMat.clone();
      }
      if (mesh.material !== ud.warnMat) {
        mesh.material = ud.warnMat;
      }
      if (ud.rimMesh && ud.rimMesh.material !== ud.warnRimMat) {
        ud.rimMesh.material = ud.warnRimMat;
      }

      // Flash white rapidly & vibrate
      const flash = 0.5 + 0.5 * Math.sin(t * 30 + ud.phase);
      const whiteMix = 0.45 + flash * 0.55;
      ud.warnMat.color.setRGB(
        ud.baseR + (1 - ud.baseR) * whiteMix,
        ud.baseG + (1 - ud.baseG) * whiteMix,
        ud.baseB + (1 - ud.baseB) * whiteMix
      );
      ud.warnMat.emissive.setRGB(
        ud.baseR + (1 - ud.baseR) * whiteMix,
        ud.baseG + (1 - ud.baseG) * whiteMix,
        ud.baseB + (1 - ud.baseB) * whiteMix
      );
      ud.warnMat.emissiveIntensity = 0.85 + flash * 1.45;

      // Crisp high-frequency vibration
      const vibX = Math.sin(t * 58 + ud.phase) * 0.11;
      const vibZ = Math.cos(t * 64 + ud.phase * 1.3) * 0.11;
      const vibY = Math.sin(t * 46 + ud.phase) * 0.045;
      mesh.position.set(ud.baseX + vibX, ud.baseY + vibY, ud.baseZ + vibZ);
      mesh.rotation.set(
        Math.sin(t * 42 + ud.phase) * 0.06,
        0,
        Math.cos(t * 48 + ud.phase) * 0.06
      );
      mesh.scale.setScalar(1);
      ud.dropTime = 0;
      ud.lastState = 'warning';
      return;
    }

    if (entry.state === 'gone') {
      if (ud.lastState !== 'gone') {
        ud.dropTime = 0;
        mesh.material = ud.baseMat;
        if (ud.rimMesh) ud.rimMesh.material = ud.baseRimMat;
        ud.lastState = 'gone';
      }

      if (!mesh.visible) return;

      ud.dropTime += delta;
      const dropT = ud.dropTime;
      if (dropT >= TILE_DROP_DURATION) {
        mesh.visible = false;
        return;
      }

      const progress = dropT / TILE_DROP_DURATION;
      const dropDist = 0.5 * 28 * dropT * dropT;
      mesh.position.set(ud.baseX, ud.baseY - dropDist, ud.baseZ);
      mesh.rotation.set(ud.fallSpinX * dropT, 0, ud.fallSpinZ * dropT);
      mesh.scale.setScalar(Math.max(0.01, 1 - progress * 0.85));
    }
  });
}
