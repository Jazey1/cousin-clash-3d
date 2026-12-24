// Lava Rising Tower — Spiral Vertical Ascent World Builder & Animator
// Stylized arcade Three.js minigame for Cousin Clash 3D (low draw calls for 60Hz/120Hz iPads)

export const LAVATOWER_TUNING = {
  moveSpeed: 11.8,
  boostMult: 1.35,
  gravity: 32,
  jumpVelocity: 13.6,
  lavaStartY: -3,
  lavaRiseSpeed: 0.78
};

function round2(n) {
  const v = Math.round(n * 100) / 100;
  return v === 0 ? 0 : v;
}

// Build the deterministic 22-platform spiral map ascending from y=0 to y=32
// Every consecutive step satisfies dy <= 1.7 (1.5–1.6) and horizontal center distance <= 5.5 (<= 5.2)
function createLavaTowerMap() {
  const TOTAL_STEPS = 21; // 22 platforms: indices 0..21
  const SPIRAL_RADIUS = 8.0;
  const STEP_ANGLE = (36 * Math.PI) / 180; // 36 deg per step -> chord = 4.94 <= 5.5
  const CHECKPOINT_MAP = { 5: 1, 11: 2, 16: 3 };
  const JUMPPAD_INDICES = [3, 9, 14];

  const platforms = [];
  const jumpPads = [];

  for (let i = 0; i <= TOTAL_STEPS; i++) {
    const y = i === 0 ? 0 : i === TOTAL_STEPS ? 32 : round2((i / TOTAL_STEPS) * 32);

    if (i === 0) {
      platforms.push({
        id: 'start',
        x: 0,
        y: 0,
        z: 0,
        w: 12,
        d: 12,
        h: 1.4,
        start: true
      });
      continue;
    }

    if (i === TOTAL_STEPS) {
      platforms.push({
        id: 'summit',
        x: 0,
        y: 32,
        z: 0,
        w: 10,
        d: 10,
        h: 1.4,
        finish: true
      });
      continue;
    }

    const angle = (i - 1) * STEP_ANGLE;
    // Step 1 and step 20 ease smoothly out from / back into the central axis (r = 5.2 <= 5.5)
    const radius = i === 1 || i === TOTAL_STEPS - 1 ? 5.2 : SPIRAL_RADIUS;
    const x = round2(Math.cos(angle) * radius);
    const z = round2(Math.sin(angle) * radius);

    const checkpoint = CHECKPOINT_MAP[i] || 0;
    const isJumpPadHost = JUMPPAD_INDICES.includes(i);
    const size = checkpoint ? 6.0 : isJumpPadHost ? 5.2 : 4.6;

    const plat = {
      id: checkpoint ? `cp${checkpoint}` : `p${i}`,
      x,
      y,
      z,
      w: size,
      d: size,
      h: checkpoint ? 1.0 : 0.85
    };
    if (checkpoint) {
      plat.checkpoint = checkpoint;
    }
    platforms.push(plat);

    if (isJumpPadHost) {
      jumpPads.push({
        x,
        y,
        z,
        r: 2.0,
        power: 19
      });
    }
  }

  return { platforms, jumpPads };
}

export const LAVATOWER_MAP = createLavaTowerMap();

// 10 visually distinct arcade themes matching variants.js
export const LAVATOWER_THEMES = {
  volcano: {
    coreBody: 0x261518,
    coreEmissive: 0x3b0d0c,
    coreRing: 0xf97316,
    coreRingEmissive: 0xea580c,
    platforms: [0xef4444, 0xf97316, 0xf59e0b, 0xdc2626, 0xfb923c, 0xb91c1c],
    platformTrim: 0xfde047,
    startColor: 0x451a1a,
    checkpointColor: 0x10b981,
    checkpointGlow: 0x34d399,
    summitColor: 0xfbbf24,
    jumpPadBase: 0x1e293b,
    jumpPadGlow: 0x22d3ee,
    jumpPadChevron: 0xfef08a,
    lavaColors: ['#7f1d1d', '#dc2626', '#f97316', '#fde047', '#ffffff'],
    lavaRim: 0xff6b00,
    ambientAccent: 0xf97316,
    platformRoughness: 0.38,
    platformMetalness: 0.14
  },
  glacier: {
    coreBody: 0x0c2d48,
    coreEmissive: 0x0369a1,
    coreRing: 0x38bdf8,
    coreRingEmissive: 0x0ea5e9,
    platforms: [0xe0f2fe, 0x7dd3fc, 0x38bdf8, 0x60a5fa, 0x93c5fd, 0xbae6fd],
    platformTrim: 0xffffff,
    startColor: 0x1e3a5f,
    checkpointColor: 0x2dd4bf,
    checkpointGlow: 0x5eead4,
    summitColor: 0xfef08a,
    jumpPadBase: 0x0f172a,
    jumpPadGlow: 0x67e8f9,
    jumpPadChevron: 0xffffff,
    lavaColors: ['#082f49', '#0284c7', '#06b6d4', '#67e8f9', '#ecfeff'],
    lavaRim: 0x38bdf8,
    ambientAccent: 0x7dd3fc,
    platformRoughness: 0.14,
    platformMetalness: 0.2
  },
  cyber: {
    coreBody: 0x11102a,
    coreEmissive: 0x311052,
    coreRing: 0xd946ef,
    coreRingEmissive: 0xc026d3,
    platforms: [0x1e1b4b, 0x312e81, 0x1e293b, 0x3b0764, 0x172554, 0x2e1065],
    platformTrim: 0x22d3ee,
    startColor: 0x0f172a,
    checkpointColor: 0x22c55e,
    checkpointGlow: 0x4ade80,
    summitColor: 0xfacc15,
    jumpPadBase: 0x090d1f,
    jumpPadGlow: 0xf43f5e,
    jumpPadChevron: 0x22d3ee,
    lavaColors: ['#3b0764', '#be185d', '#f43f5e', '#f472b6', '#fdf2f8'],
    lavaRim: 0xf43f5e,
    ambientAccent: 0x22d3ee,
    platformRoughness: 0.22,
    platformMetalness: 0.55
  },
  candy: {
    coreBody: 0xf9a8d4,
    coreEmissive: 0xdb2777,
    coreRing: 0xfef08a,
    coreRingEmissive: 0xfacc15,
    platforms: [0xf472b6, 0x67e8f9, 0xfde047, 0x86efac, 0xc084fc, 0xfdba74],
    platformTrim: 0xffffff,
    startColor: 0xfbcfe8,
    checkpointColor: 0x34d399,
    checkpointGlow: 0x6ee7b7,
    summitColor: 0xfde047,
    jumpPadBase: 0x9d174d,
    jumpPadGlow: 0xfde047,
    jumpPadChevron: 0xffffff,
    lavaColors: ['#831843', '#db2777', '#ec4899', '#f9a8d4', '#fff1f2'],
    lavaRim: 0xf472b6,
    ambientAccent: 0xfde047,
    platformRoughness: 0.24,
    platformMetalness: 0.08
  },
  desert: {
    coreBody: 0x78350f,
    coreEmissive: 0x451a03,
    coreRing: 0xfbbf24,
    coreRingEmissive: 0xd97706,
    platforms: [0xd97706, 0xf59e0b, 0xb45309, 0xfbbf24, 0xc2410c, 0x14b8a6],
    platformTrim: 0xfef3c7,
    startColor: 0x92400e,
    checkpointColor: 0x14b8a6,
    checkpointGlow: 0x2dd4bf,
    summitColor: 0xfacc15,
    jumpPadBase: 0x451a03,
    jumpPadGlow: 0x2dd4bf,
    jumpPadChevron: 0xfef08a,
    lavaColors: ['#78350f', '#b45309', '#f59e0b', '#fde047', '#fef9c3'],
    lavaRim: 0xf59e0b,
    ambientAccent: 0xfbbf24,
    platformRoughness: 0.55,
    platformMetalness: 0.12
  },
  moon: {
    coreBody: 0x1e293b,
    coreEmissive: 0x1e1b4b,
    coreRing: 0x60a5fa,
    coreRingEmissive: 0x3b82f6,
    platforms: [0x94a3b8, 0x64748b, 0xcbd5e1, 0x475569, 0x818cf8, 0x38bdf8],
    platformTrim: 0xe0f2fe,
    startColor: 0x334155,
    checkpointColor: 0x38bdf8,
    checkpointGlow: 0x7dd3fc,
    summitColor: 0xfde047,
    jumpPadBase: 0x0f172a,
    jumpPadGlow: 0xa855f7,
    jumpPadChevron: 0x7dd3fc,
    lavaColors: ['#1e1b4b', '#4f46e5', '#8b5cf6', '#38bdf8', '#e0f2fe'],
    lavaRim: 0x818cf8,
    ambientAccent: 0x93c5fd,
    platformRoughness: 0.34,
    platformMetalness: 0.42
  },
  jungle: {
    coreBody: 0x3f2311,
    coreEmissive: 0x14532d,
    coreRing: 0x4ade80,
    coreRingEmissive: 0x16a34a,
    platforms: [0x22c55e, 0x84cc16, 0x10b981, 0x15803d, 0xa3e635, 0xca8a04],
    platformTrim: 0xd9f99d,
    startColor: 0x166534,
    checkpointColor: 0xfacc15,
    checkpointGlow: 0xfef08a,
    summitColor: 0xfbbf24,
    jumpPadBase: 0x14532d,
    jumpPadGlow: 0xa3e635,
    jumpPadChevron: 0xfef08a,
    lavaColors: ['#052e16', '#15803d', '#84cc16', '#bef264', '#f7fee7'],
    lavaRim: 0x84cc16,
    ambientAccent: 0x4ade80,
    platformRoughness: 0.46,
    platformMetalness: 0.08
  },
  sunset: {
    coreBody: 0x2c122e,
    coreEmissive: 0x7c2d12,
    coreRing: 0xfb7185,
    coreRingEmissive: 0xe11d48,
    platforms: [0xf43f5e, 0xfb923c, 0xf59e0b, 0xc026d3, 0xfb7185, 0xea580c],
    platformTrim: 0xfef08a,
    startColor: 0x4c1d3d,
    checkpointColor: 0x38bdf8,
    checkpointGlow: 0x7dd3fc,
    summitColor: 0xfde047,
    jumpPadBase: 0x3b0764,
    jumpPadGlow: 0xfbbf24,
    jumpPadChevron: 0xffffff,
    lavaColors: ['#4c0519', '#be123c', '#f97316', '#fbbf24', '#fef3c7'],
    lavaRim: 0xf97316,
    ambientAccent: 0xfb7185,
    platformRoughness: 0.28,
    platformMetalness: 0.24
  },
  classic: {
    coreBody: 0xe2e8f0,
    coreEmissive: 0x38bdf8,
    coreRing: 0xfacc15,
    coreRingEmissive: 0xeab308,
    platforms: [0x38bdf8, 0xf472b6, 0xfacc15, 0x34d399, 0xa855f7, 0xfb923c],
    platformTrim: 0xffffff,
    startColor: 0x38bdf8,
    checkpointColor: 0x10b981,
    checkpointGlow: 0x34d399,
    summitColor: 0xfbbf24,
    jumpPadBase: 0x1e293b,
    jumpPadGlow: 0x22d3ee,
    jumpPadChevron: 0xfde047,
    lavaColors: ['#991b1b', '#ef4444', '#f97316', '#facc15', '#fef9c3'],
    lavaRim: 0xf97316,
    ambientAccent: 0xfef08a,
    platformRoughness: 0.3,
    platformMetalness: 0.1
  },
  cosmic: {
    coreBody: 0x130d2e,
    coreEmissive: 0x4c1d95,
    coreRing: 0xa855f7,
    coreRingEmissive: 0x9333ea,
    platforms: [0x7c3aed, 0x38bdf8, 0xc026d3, 0x4f46e5, 0xf43f5e, 0x22d3ee],
    platformTrim: 0xe9d5ff,
    startColor: 0x1e1b4b,
    checkpointColor: 0x22d3ee,
    checkpointGlow: 0x67e8f9,
    summitColor: 0xfde047,
    jumpPadBase: 0x0f172a,
    jumpPadGlow: 0xe879f9,
    jumpPadChevron: 0x67e8f9,
    lavaColors: ['#2e1065', '#7e22ce', '#d946ef', '#38bdf8', '#f5f3ff'],
    lavaRim: 0xd946ef,
    ambientAccent: 0xc084fc,
    platformRoughness: 0.2,
    platformMetalness: 0.36
  }
};

// Procedural tileable glowing magma CanvasTexture (256x256, fast on iPad GPUs)
function createLavaTexture(THREE, palette) {
  if (typeof document === 'undefined') return null;

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const [deep, mid, bright, hot, core] = palette;

  // Base deep molten crust
  ctx.fillStyle = deep;
  ctx.fillRect(0, 0, size, size);

  // Tileable glowing magma blobs (wrapped across edges for seamless scrolling)
  const drawWrappedBlob = (cx, cy, r, innerColor, outerColor) => {
    for (let ox = -size; ox <= size; ox += size) {
      for (let oy = -size; oy <= size; oy += size) {
        const x = cx + ox;
        const y = cy + oy;
        if (x + r < 0 || x - r > size || y + r < 0 || y - r > size) continue;
        const grad = ctx.createRadialGradient(x, y, r * 0.08, x, y, r);
        grad.addColorStop(0, innerColor);
        grad.addColorStop(0.55, outerColor);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  // Deterministic pseudo-random layout so magma looks rich & consistent
  const blobs = [
    [36, 44, 54, bright, mid],
    [124, 30, 62, bright, mid],
    [210, 64, 58, bright, mid],
    [72, 128, 66, bright, mid],
    [172, 140, 60, bright, mid],
    [24, 212, 56, bright, mid],
    [136, 220, 64, bright, mid],
    [226, 206, 52, bright, mid]
  ];
  for (const [bx, by, br, c0, c1] of blobs) {
    drawWrappedBlob(bx, by, br, c0, c1);
  }

  // Hot swirling magma veins
  ctx.lineCap = 'round';
  ctx.strokeStyle = hot;
  ctx.lineWidth = 7;
  ctx.globalAlpha = 0.72;
  for (let i = 0; i < 6; i++) {
    const yBase = (i / 6) * size + 18;
    ctx.beginPath();
    for (let x = 0; x <= size; x += 16) {
      const wave = Math.sin((x / size) * Math.PI * 2 + i * 1.1) * 18;
      if (x === 0) ctx.moveTo(x, yBase + wave);
      else ctx.lineTo(x, yBase + wave);
    }
    ctx.stroke();
  }

  // White-hot incandescent magma bubbles
  ctx.globalAlpha = 0.9;
  const hotspots = [
    [48, 52, 18],
    [142, 46, 22],
    [214, 92, 16],
    [88, 146, 24],
    [186, 166, 20],
    [42, 222, 18],
    [152, 234, 22]
  ];
  for (const [hx, hy, hr] of hotspots) {
    drawWrappedBlob(hx, hy, hr, core, hot);
  }
  ctx.globalAlpha = 1;

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(5, 5);
  texture.needsUpdate = true;
  return texture;
}

// Helper: build the giant floating Golden Summit Crown
function createSummitCrown(THREE) {
  const crown = new THREE.Group();

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xffd700,
    emissive: 0xd97706,
    emissiveIntensity: 0.45,
    roughness: 0.18,
    metalness: 0.78
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.55,
    roughness: 0.16,
    metalness: 0.82
  });
  const velvetMat = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    emissive: 0x991b1b,
    emissiveIntensity: 0.3,
    roughness: 0.55,
    metalness: 0.1
  });
  const rubyMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0xe11d48,
    emissiveIntensity: 0.85,
    roughness: 0.1,
    metalness: 0.3
  });
  const cyanGemMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.85,
    roughness: 0.1,
    metalness: 0.3
  });

  // Base royal band
  const band = new THREE.Mesh(
    new THREE.CylinderGeometry(1.7, 1.42, 0.95, 16),
    goldMat
  );
  crown.add(band);

  // Lower gleaming rim
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(1.48, 0.18, 10, 20),
    trimMat
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = -0.42;
  crown.add(rim);

  // Plush inner dome
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(1.28, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2),
    velvetMat
  );
  dome.scale.set(1, 0.55, 1);
  dome.position.y = 0.25;
  crown.add(dome);

  // 6 crown points + pearls + band jewels (shared geometries)
  const spikeGeo = new THREE.ConeGeometry(0.4, 1.18, 6);
  const pearlGeo = new THREE.SphereGeometry(0.21, 8, 8);
  const gemGeo = new THREE.OctahedronGeometry(0.26, 0);
  const count = 6;

  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const cx = Math.cos(a) * 1.5;
    const cz = Math.sin(a) * 1.5;

    const spike = new THREE.Mesh(spikeGeo, goldMat);
    spike.position.set(cx, 0.95, cz);
    crown.add(spike);

    const pearl = new THREE.Mesh(pearlGeo, trimMat);
    pearl.position.set(cx, 1.6, cz);
    crown.add(pearl);

    const gem = new THREE.Mesh(gemGeo, i % 2 === 0 ? rubyMat : cyanGemMat);
    gem.position.set(Math.cos(a) * 1.64, 0, Math.sin(a) * 1.64);
    gem.rotation.y = -a;
    crown.add(gem);
  }

  return crown;
}

/**
 * Builds the Lava Rising Tower 3D world inside `group`.
 * Supports 10 themes via `variant?.theme` (or string variant) while keeping draw calls low for iPads.
 *
 * @param {object} THREE - Three.js namespace
 * @param {object} group - Parent THREE.Group to populate
 * @param {{ theme?: string } | string | null} [variant=null]
 * @returns {{ lavaMesh: object, jumpPadMeshes: Array<object>, animatedMeshes: Array<object> }}
 */
export function buildLavaTowerWorld(THREE, group, variant = null) {
  const themeKey =
    typeof variant === 'string'
      ? variant
      : variant?.theme || 'volcano';
  const palette = LAVATOWER_THEMES[themeKey] || LAVATOWER_THEMES.volcano;

  const jumpPadMeshes = [];
  const animatedMeshes = [];

  // 1. CENTRAL GLOWING TOWER CORE PILLAR
  // Rises from deep below the start base (y = -14) right up to support the summit deck (y = 31.3)
  const coreHeight = 45.3;
  const coreCenterY = -14 + coreHeight / 2;
  const coreMat = new THREE.MeshStandardMaterial({
    color: palette.coreBody,
    emissive: palette.coreEmissive,
    emissiveIntensity: 0.45,
    roughness: 0.42,
    metalness: 0.35
  });
  const coreMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(2.15, 2.55, coreHeight, 12),
    coreMat
  );
  coreMesh.position.set(0, coreCenterY, 0);
  group.add(coreMesh);

  // Glowing energy rings wrapping the central core pillar
  const coreRingGeo = new THREE.TorusGeometry(2.58, 0.22, 8, 24);
  const coreRingMat = new THREE.MeshStandardMaterial({
    color: palette.coreRing,
    emissive: palette.coreRingEmissive,
    emissiveIntensity: 0.9,
    roughness: 0.2,
    metalness: 0.3
  });
  for (let i = 0; i < 8; i++) {
    const ry = 2.0 + i * 4.0;
    const ring = new THREE.Mesh(coreRingGeo, coreRingMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, ry, 0);
    ring.userData = {
      animType: 'coreRing',
      baseY: ry,
      phase: i * 0.85
    };
    group.add(ring);
    animatedMeshes.push(ring);
  }

  // 2. SPIRAL PLATFORMS (22 platforms from y=0 start base to y=32 summit)
  // Reuse materials by palette slot to minimize WebGL state changes
  const stepMaterials = palette.platforms.map(
    (hex) =>
      new THREE.MeshStandardMaterial({
        color: hex,
        roughness: palette.platformRoughness,
        metalness: palette.platformMetalness
      })
  );
  const trimMat = new THREE.MeshStandardMaterial({
    color: palette.platformTrim,
    emissive: palette.platformTrim,
    emissiveIntensity: 0.35,
    roughness: 0.25,
    metalness: 0.2
  });
  const startMat = new THREE.MeshStandardMaterial({
    color: palette.startColor,
    roughness: 0.4,
    metalness: 0.18
  });
  const checkpointMat = new THREE.MeshStandardMaterial({
    color: palette.checkpointColor,
    emissive: palette.checkpointGlow,
    emissiveIntensity: 0.25,
    roughness: 0.25,
    metalness: 0.2
  });
  const checkpointBeaconMat = new THREE.MeshStandardMaterial({
    color: palette.checkpointGlow,
    emissive: palette.checkpointGlow,
    emissiveIntensity: 0.95,
    roughness: 0.15,
    metalness: 0.25
  });
  const summitMat = new THREE.MeshStandardMaterial({
    color: palette.summitColor,
    emissive: 0xd97706,
    emissiveIntensity: 0.3,
    roughness: 0.2,
    metalness: 0.55
  });

  // Shared geometries for checkpoint beacons and trim strips
  const beaconPostGeo = new THREE.CylinderGeometry(0.14, 0.18, 2.2, 8);
  const beaconCrystalGeo = new THREE.OctahedronGeometry(0.52, 0);

  LAVATOWER_MAP.platforms.forEach((p, idx) => {
    const h = p.h || 0.85;
    let bodyMat = stepMaterials[idx % stepMaterials.length];
    if (p.start) bodyMat = startMat;
    else if (p.finish) bodyMat = summitMat;
    else if (p.checkpoint) bodyMat = checkpointMat;

    // Main platform deck (top surface sits cleanly at y = p.y)
    const deck = new THREE.Mesh(new THREE.BoxGeometry(p.w, h, p.d), bodyMat);
    deck.position.set(p.x, p.y - h / 2, p.z);
    deck.receiveShadow = true;
    deck.castShadow = false;
    group.add(deck);

    // Stylized glowing edge lip around the platform top for crisp spatial readability
    const lip = new THREE.Mesh(
      new THREE.BoxGeometry(p.w + 0.18, 0.16, p.d + 0.18),
      trimMat
    );
    lip.position.set(p.x, p.y - 0.1, p.z);
    group.add(lip);

    // Checkpoint glowing beacon post on outer edge of checkpoint platform
    if (p.checkpoint) {
      const dist = Math.hypot(p.x, p.z) || 1;
      const nx = p.x / dist;
      const nz = p.z / dist;
      const bx = p.x + nx * (p.w * 0.38);
      const bz = p.z + nz * (p.d * 0.38);

      const post = new THREE.Mesh(beaconPostGeo, trimMat);
      post.position.set(bx, p.y + 1.1, bz);
      group.add(post);

      const crystal = new THREE.Mesh(beaconCrystalGeo, checkpointBeaconMat);
      crystal.position.set(bx, p.y + 2.6, bz);
      crystal.userData = {
        animType: 'checkpointBeacon',
        baseY: p.y + 2.6,
        phase: p.checkpoint * 1.4
      };
      group.add(crystal);
      animatedMeshes.push(crystal);
    }
  });

  // 3. GLOWING JUMP PADS (3 launch pads along the spiral)
  const padBaseGeo = new THREE.CylinderGeometry(1.75, 2.0, 0.24, 16);
  const padDiscGeo = new THREE.CylinderGeometry(1.35, 1.35, 0.12, 16);
  const padRingGeo = new THREE.TorusGeometry(1.72, 0.14, 8, 20);
  const chevronBarGeo = new THREE.BoxGeometry(0.75, 0.16, 0.16);

  const padBaseMat = new THREE.MeshStandardMaterial({
    color: palette.jumpPadBase,
    roughness: 0.35,
    metalness: 0.5
  });
  const padGlowMat = new THREE.MeshStandardMaterial({
    color: palette.jumpPadGlow,
    emissive: palette.jumpPadGlow,
    emissiveIntensity: 0.95,
    roughness: 0.15,
    metalness: 0.2
  });
  const padChevronMat = new THREE.MeshStandardMaterial({
    color: palette.jumpPadChevron,
    emissive: palette.jumpPadChevron,
    emissiveIntensity: 0.85,
    roughness: 0.18,
    metalness: 0.2
  });

  LAVATOWER_MAP.jumpPads.forEach((pad, idx) => {
    const padGroup = new THREE.Group();
    padGroup.position.set(pad.x, pad.y + 0.12, pad.z);

    const base = new THREE.Mesh(padBaseGeo, padBaseMat);
    padGroup.add(base);

    const disc = new THREE.Mesh(padDiscGeo, padGlowMat);
    disc.position.y = 0.12;
    padGroup.add(disc);

    const ring = new THREE.Mesh(padRingGeo, padGlowMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.24;
    padGroup.add(ring);

    // Floating upward chevron indicator above jump pad
    const chevron = new THREE.Group();
    const leftBar = new THREE.Mesh(chevronBarGeo, padChevronMat);
    leftBar.position.set(-0.24, 0, 0);
    leftBar.rotation.z = Math.PI / 4;
    const rightBar = new THREE.Mesh(chevronBarGeo, padChevronMat);
    rightBar.position.set(0.24, 0, 0);
    rightBar.rotation.z = -Math.PI / 4;
    chevron.add(leftBar, rightBar);
    chevron.position.y = 0.95;
    padGroup.add(chevron);

    padGroup.userData = {
      ring,
      chevron,
      phase: idx * 1.7
    };

    group.add(padGroup);
    jumpPadMeshes.push(padGroup);
  });

  // 4. GIANT FLOATING GOLDEN SUMMIT CROWN AT y = 34.5
  const crown = createSummitCrown(THREE);
  crown.position.set(0, 34.5, 0);
  crown.userData = {
    animType: 'crown',
    baseY: 34.5
  };
  group.add(crown);
  animatedMeshes.push(crown);

  // Orbiting golden halo ring around the summit crown
  const crownHalo = new THREE.Mesh(
    new THREE.TorusGeometry(3.2, 0.14, 8, 28),
    new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.95,
      roughness: 0.15,
      metalness: 0.5
    })
  );
  crownHalo.position.set(0, 34.5, 0);
  crownHalo.rotation.x = Math.PI / 2.4;
  crownHalo.userData = {
    animType: 'crownHalo',
    baseY: 34.5
  };
  group.add(crownHalo);
  animatedMeshes.push(crownHalo);

  // 5. STYLIZED AMBIENT FLOATING CRYSTALS / EMBERS AROUND THE TOWER PERIMETER
  const emberGeo = new THREE.OctahedronGeometry(0.55, 0);
  const emberMat = new THREE.MeshStandardMaterial({
    color: palette.ambientAccent,
    emissive: palette.ambientAccent,
    emissiveIntensity: 0.8,
    roughness: 0.25,
    metalness: 0.2
  });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const rad = 14.5 + (i % 3) * 2.2;
    const ey = 2 + i * 2.6;
    const ember = new THREE.Mesh(emberGeo, emberMat);
    ember.position.set(Math.cos(a) * rad, ey, Math.sin(a) * rad);
    ember.userData = {
      animType: 'ember',
      baseY: ey,
      phase: i * 0.9
    };
    group.add(ember);
    animatedMeshes.push(ember);
  }

  // 6. DRAMATIC RISING MOLTEN LAVA PLANE (lavaMesh)
  const lavaTexture = createLavaTexture(THREE, palette.lavaColors);
  const lavaGeo = new THREE.PlaneGeometry(140, 140, 1, 1);
  const lavaMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    map: lavaTexture || undefined
  });
  if (!lavaTexture) {
    lavaMat.color.set(palette.lavaRim);
  }

  const lavaMesh = new THREE.Mesh(lavaGeo, lavaMat);
  lavaMesh.rotation.x = -Math.PI / 2;
  lavaMesh.position.set(0, LAVATOWER_TUNING.lavaStartY, 0);

  // Glowing inner magma collar around the central core where lava meets the pillar
  const lavaCollar = new THREE.Mesh(
    new THREE.RingGeometry(2.3, 4.2, 24),
    new THREE.MeshBasicMaterial({
      color: palette.lavaRim,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide
    })
  );
  // Since lavaMesh is rotated -PI/2 around X, local +Z points straight up (+Y in world)
  lavaCollar.position.set(0, 0, 0.08);
  lavaMesh.add(lavaCollar);

  lavaMesh.userData = {
    lavaTexture,
    lavaCollar
  };

  group.add(lavaMesh);

  return { lavaMesh, jumpPadMeshes, animatedMeshes };
}

/**
 * Updates the Lava Rising Tower world each frame:
 * - Moves the rising lava plane smoothly to `lavaY`
 * - Scrolls the procedural magma texture UVs and pulses the glowing collar
 * - Animates jump pad rings/chevrons, summit crown rotation/bob, core rings, and checkpoints
 *
 * @param {object|null} lavaMesh
 * @param {number} lavaY
 * @param {Array<object>} jumpPadMeshes
 * @param {Array<object>} animatedMeshes
 * @param {number} dt
 * @param {number} timeSec
 */
export function updateLavaTowerWorld(
  lavaMesh,
  lavaY,
  jumpPadMeshes,
  animatedMeshes,
  dt,
  timeSec
) {
  const t = typeof timeSec === 'number' ? timeSec : 0;
  const delta = typeof dt === 'number' && dt > 0 ? dt : 0.016;

  // 1. Rising Molten Lava Plane position + UV magma flow
  if (lavaMesh) {
    if (typeof lavaY === 'number') {
      lavaMesh.position.y = lavaY;
    }

    const tex = lavaMesh.userData?.lavaTexture || lavaMesh.material?.map;
    if (tex && tex.offset) {
      tex.offset.x = (tex.offset.x + delta * 0.14) % 1;
      tex.offset.y = (tex.offset.y + delta * 0.09 + Math.sin(t * 0.8) * delta * 0.03) % 1;
    }

    const collar = lavaMesh.userData?.lavaCollar;
    if (collar) {
      const pulse = 1 + Math.sin(t * 5.0) * 0.08;
      collar.scale.set(pulse, pulse, 1);
    }
  }

  // 2. Jump pad pulsing rings & bobbing upward chevrons
  if (Array.isArray(jumpPadMeshes)) {
    for (let i = 0; i < jumpPadMeshes.length; i++) {
      const pad = jumpPadMeshes[i];
      if (!pad || !pad.userData) continue;
      const phase = pad.userData.phase || 0;
      const { ring, chevron } = pad.userData;

      if (ring) {
        const s = 1 + Math.sin(t * 4.5 + phase) * 0.1;
        ring.scale.set(s, s, 1);
      }
      if (chevron) {
        chevron.position.y = 0.95 + Math.sin(t * 5.2 + phase) * 0.25;
        chevron.rotation.y = t * 1.8 + phase;
      }
    }
  }

  // 3. Crown rotation, halo orbit, core rings, checkpoint beacons & floating embers
  if (Array.isArray(animatedMeshes)) {
    for (let i = 0; i < animatedMeshes.length; i++) {
      const obj = animatedMeshes[i];
      if (!obj || !obj.userData) continue;
      const { animType, baseY, phase = 0 } = obj.userData;

      if (animType === 'crown') {
        obj.rotation.y = t * 1.25;
        obj.rotation.z = Math.sin(t * 1.8) * 0.08;
        obj.position.y = baseY + Math.sin(t * 2.4) * 0.38;
      } else if (animType === 'crownHalo') {
        obj.rotation.z = -t * 1.6;
        obj.rotation.y = t * 0.7;
        obj.position.y = baseY + Math.sin(t * 2.4 + 0.8) * 0.3;
      } else if (animType === 'coreRing') {
        const s = 1 + Math.sin(t * 3.0 + phase) * 0.05;
        obj.scale.set(s, s, 1);
        obj.rotation.z = t * 0.4 + phase;
      } else if (animType === 'checkpointBeacon') {
        obj.rotation.y = t * 2.2 + phase;
        obj.position.y = baseY + Math.sin(t * 3.2 + phase) * 0.22;
      } else if (animType === 'ember') {
        obj.rotation.y = t * 1.1 + phase;
        obj.rotation.x = t * 0.7 + phase;
        obj.position.y = baseY + Math.sin(t * 1.6 + phase) * 0.55;
      }
    }
  }
}
