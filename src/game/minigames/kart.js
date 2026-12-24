// Turbo Hover-Kart 3D — Hockenheimring F1 Night Grand Prix World Builder & Animation Module

export const KART_TUNING = {
  maxSpeed: 35,
  boostMaxSpeed: 50,
  accel: 46,
  turnRate: 2.45,
  padBoostSpeed: 54
};

// 12 floating golden turbo-star rings evenly spaced around the Hockenheimring GP circuit,
// offset by half a sector so none overlap the Start/Finish line (angle 0) or speed gates.
export const KART_COINS = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  angle: ((i + 0.5) / 12) * Math.PI * 2
}));

// Mario Kart style rows of ? Item Boxes across the Hockenheimring GP circuit
export const KART_ITEM_BOXES = [
  { id: 0, angle: Math.PI * 0.24, lane: -4.2 },
  { id: 1, angle: Math.PI * 0.24, lane: 0 },
  { id: 2, angle: Math.PI * 0.24, lane: 4.2 },
  { id: 3, angle: Math.PI * 0.68, lane: -4.2 },
  { id: 4, angle: Math.PI * 0.68, lane: 0 },
  { id: 5, angle: Math.PI * 0.68, lane: 4.2 },
  { id: 6, angle: Math.PI * 1.18, lane: -4.2 },
  { id: 7, angle: Math.PI * 1.18, lane: 0 },
  { id: 8, angle: Math.PI * 1.18, lane: 4.2 },
  { id: 9, angle: Math.PI * 1.72, lane: -4.2 },
  { id: 10, angle: Math.PI * 1.72, lane: 0 },
  { id: 11, angle: Math.PI * 1.72, lane: 4.2 }
];

// Mario Kart style track obstacles: bumper pylons, oil slicks, and launch ramps
export const KART_OBSTACLES = [
  { id: 'b1', type: 'bumper', angle: Math.PI * 0.36, lane: -2.8, r: 1.5 },
  { id: 'b2', type: 'bumper', angle: Math.PI * 0.42, lane: 3.0, r: 1.5 },
  { id: 'r1', type: 'ramp', angle: Math.PI * 0.54, lane: 0, r: 3.2 },
  { id: 'o1', type: 'oil', angle: Math.PI * 0.88, lane: 2.5, r: 2.6 },
  { id: 'b3', type: 'bumper', angle: Math.PI * 1.02, lane: -2.4, r: 1.5 },
  { id: 'b4', type: 'bumper', angle: Math.PI * 1.35, lane: 2.6, r: 1.5 },
  { id: 'o2', type: 'oil', angle: Math.PI * 1.54, lane: -2.6, r: 2.6 },
  { id: 'r2', type: 'ramp', angle: Math.PI * 1.84, lane: 0, r: 3.2 }
];

// 10 visually distinct Grand Prix circuit visual themes (60/120fps iPad-friendly)
export const KART_THEMES = {
  hockenheim: {
    floorColor: 0x060a18,
    floorEmissive: 0x000000,
    floorEmissiveIntensity: 0,
    floorRoughness: 0.92,
    floorMetalness: 0.15,
    gridMain: 0x22d3ee,
    gridSub: 0x312e81,
    gridOpacity: 0.48,
    horizonRing: 0xa855f7,
    horizonOpacity: 0.35,
    roadColor: 0x1e293b,
    roadEmissive: 0x000000,
    roadEmissiveIntensity: 0,
    roadRoughness: 0.55,
    roadMetalness: 0.18,
    rainbowRoad: false,
    curbColors: [
      [0.96, 0.25, 0.37], // F1 red
      [0.13, 0.83, 0.93]  // Neon cyan
    ],
    wallOuterRgb: [0.12, 0.16, 0.24],
    dashColor: 0x7dd3fc,
    accentA: 0x22d3ee,
    accentB: 0xfbbf24,
    crystalCore: 0xc084fc,
    crystalEmissive: 0x9333ea,
    crystalWire: 0x38bdf8,
    gyroColors: [0x22d3ee, 0xf43f5e],
    gateColors: [0xe879f9, 0x22d3ee, 0xa855f7, 0xf43f5e, 0x38bdf8, 0xc084fc],
    haloColors: [0x22d3ee, 0xe879f9, 0xfbbf24, 0xf43f5e, 0xa855f7, 0x38bdf8],
    beamColor: 0xbae6fd
  },
  monza: {
    floorColor: 0x071230,
    floorEmissive: 0x0a1c4d,
    floorEmissiveIntensity: 0.22,
    floorRoughness: 0.88,
    floorMetalness: 0.18,
    gridMain: 0x38bdf8,
    gridSub: 0x1d4ed8,
    gridOpacity: 0.46,
    horizonRing: 0x22c55e,
    horizonOpacity: 0.38,
    roadColor: 0x1b2436,
    roadEmissive: 0x000000,
    roadEmissiveIntensity: 0,
    roadRoughness: 0.5,
    roadMetalness: 0.2,
    rainbowRoad: false,
    curbColors: [
      [0.09, 0.72, 0.35], // Italian green
      [0.97, 0.98, 1.0],  // Crisp white
      [0.94, 0.22, 0.28]  // Italian red
    ],
    wallOuterRgb: [0.1, 0.16, 0.28],
    dashColor: 0xf8fafc,
    accentA: 0x22c55e,
    accentB: 0xef4444,
    crystalCore: 0x38bdf8,
    crystalEmissive: 0x2563eb,
    crystalWire: 0xf8fafc,
    gyroColors: [0x22c55e, 0xef4444],
    gateColors: [0x22c55e, 0xf8fafc, 0xef4444, 0x38bdf8, 0x22c55e, 0xef4444],
    haloColors: [0x22c55e, 0xf8fafc, 0xef4444, 0x38bdf8, 0xfbbf24, 0xef4444],
    beamColor: 0xdbeafe
  },
  monaco: {
    floorColor: 0x052c4d,
    floorEmissive: 0x075985,
    floorEmissiveIntensity: 0.32,
    floorRoughness: 0.26,
    floorMetalness: 0.55,
    gridMain: 0x38bdf8,
    gridSub: 0x0369a1,
    gridOpacity: 0.36,
    horizonRing: 0xfef08a,
    horizonOpacity: 0.4,
    roadColor: 0x243042,
    roadEmissive: 0x000000,
    roadEmissiveIntensity: 0,
    roadRoughness: 0.52,
    roadMetalness: 0.16,
    rainbowRoad: false,
    curbColors: [
      [0.95, 0.2, 0.28],  // Monaco red
      [0.98, 0.98, 0.99]  // Harbor white
    ],
    wallOuterRgb: [0.16, 0.22, 0.3],
    dashColor: 0xfde047,
    accentA: 0xf43f5e,
    accentB: 0xfef08a,
    crystalCore: 0x38bdf8,
    crystalEmissive: 0x0284c7,
    crystalWire: 0xfde047,
    gyroColors: [0xf43f5e, 0xf8fafc],
    gateColors: [0xf43f5e, 0xf8fafc, 0x38bdf8, 0xfbbf24, 0xf43f5e, 0x38bdf8],
    haloColors: [0x38bdf8, 0xf8fafc, 0xf43f5e, 0xfde047, 0x0ea5e9, 0xf43f5e],
    beamColor: 0xe0f2fe
  },
  rainbow: {
    floorColor: 0x07041a,
    floorEmissive: 0x1e1048,
    floorEmissiveIntensity: 0.28,
    floorRoughness: 0.85,
    floorMetalness: 0.2,
    gridMain: 0xf472b6,
    gridSub: 0x4c1d95,
    gridOpacity: 0.55,
    horizonRing: 0x38bdf8,
    horizonOpacity: 0.55,
    roadColor: 0xffffff,
    roadEmissive: 0x1e1b4b,
    roadEmissiveIntensity: 0.22,
    roadRoughness: 0.24,
    roadMetalness: 0.32,
    rainbowRoad: true,
    curbColors: [
      [1.0, 0.3, 0.45],
      [1.0, 0.88, 0.25],
      [0.2, 0.9, 1.0]
    ],
    wallOuterRgb: [0.22, 0.16, 0.42],
    dashColor: 0xffffff,
    accentA: 0x38bdf8,
    accentB: 0xf472b6,
    crystalCore: 0xf472b6,
    crystalEmissive: 0xa855f7,
    crystalWire: 0xfef08a,
    gyroColors: [0x38bdf8, 0xfde047],
    gateColors: [0xef4444, 0xf97316, 0xfacc15, 0x22c55e, 0x38bdf8, 0xa855f7],
    haloColors: [0xef4444, 0xfacc15, 0x22c55e, 0x38bdf8, 0xa855f7, 0xf472b6],
    beamColor: 0xf5d0fe
  },
  volcano: {
    floorColor: 0x3b0d06,
    floorEmissive: 0xea580c,
    floorEmissiveIntensity: 0.72,
    floorRoughness: 0.62,
    floorMetalness: 0.12,
    gridMain: 0xfbbf24,
    gridSub: 0x991b1b,
    gridOpacity: 0.58,
    horizonRing: 0xf97316,
    horizonOpacity: 0.55,
    roadColor: 0x1f161a,
    roadEmissive: 0x450a0a,
    roadEmissiveIntensity: 0.25,
    roadRoughness: 0.6,
    roadMetalness: 0.22,
    rainbowRoad: false,
    curbColors: [
      [0.99, 0.45, 0.09], // Molten orange
      [0.92, 0.15, 0.18]  // Lava crimson
    ],
    wallOuterRgb: [0.16, 0.08, 0.08],
    dashColor: 0xfde047,
    accentA: 0xf97316,
    accentB: 0xfef08a,
    crystalCore: 0xf97316,
    crystalEmissive: 0xdc2626,
    crystalWire: 0xfde047,
    gyroColors: [0xf97316, 0xfde047],
    gateColors: [0xf97316, 0xef4444, 0xfbbf24, 0xf97316, 0xdc2626, 0xfde047],
    haloColors: [0xf97316, 0xfbbf24, 0xef4444, 0xfb923c, 0xfde047, 0xdc2626],
    beamColor: 0xfed7aa
  },
  glacier: {
    floorColor: 0x0c3650,
    floorEmissive: 0x0e7490,
    floorEmissiveIntensity: 0.35,
    floorRoughness: 0.22,
    floorMetalness: 0.45,
    gridMain: 0xa5f3fc,
    gridSub: 0x0284c7,
    gridOpacity: 0.52,
    horizonRing: 0x67e8f9,
    horizonOpacity: 0.5,
    roadColor: 0x3b6e8c,
    roadEmissive: 0x0c4a6e,
    roadEmissiveIntensity: 0.24,
    roadRoughness: 0.18,
    roadMetalness: 0.38,
    rainbowRoad: false,
    curbColors: [
      [0.94, 0.98, 1.0],  // Frost white
      [0.22, 0.78, 0.98]  // Glacier ice blue
    ],
    wallOuterRgb: [0.16, 0.34, 0.48],
    dashColor: 0xe0f2fe,
    accentA: 0x67e8f9,
    accentB: 0xe0f2fe,
    crystalCore: 0x67e8f9,
    crystalEmissive: 0x0284c7,
    crystalWire: 0xffffff,
    gyroColors: [0x67e8f9, 0x38bdf8],
    gateColors: [0x67e8f9, 0xe0f2fe, 0x38bdf8, 0xa5f3fc, 0x0ea5e9, 0xbae6fd],
    haloColors: [0x67e8f9, 0xe0f2fe, 0x38bdf8, 0xa5f3fc, 0x7dd3fc, 0xffffff],
    beamColor: 0xcffafe
  },
  desert: {
    floorColor: 0x784418,
    floorEmissive: 0x451a03,
    floorEmissiveIntensity: 0.24,
    floorRoughness: 0.9,
    floorMetalness: 0.08,
    gridMain: 0xfbbf24,
    gridSub: 0x9a3412,
    gridOpacity: 0.44,
    horizonRing: 0xf59e0b,
    horizonOpacity: 0.45,
    roadColor: 0x3b2c26,
    roadEmissive: 0x1c120d,
    roadEmissiveIntensity: 0.1,
    roadRoughness: 0.68,
    roadMetalness: 0.1,
    rainbowRoad: false,
    curbColors: [
      [0.88, 0.38, 0.2],  // Terracotta
      [0.98, 0.78, 0.22]  // Canyon gold
    ],
    wallOuterRgb: [0.36, 0.2, 0.12],
    dashColor: 0xfef08a,
    accentA: 0xf59e0b,
    accentB: 0x2dd4bf,
    crystalCore: 0xfbbf24,
    crystalEmissive: 0xd97706,
    crystalWire: 0x2dd4bf,
    gyroColors: [0xfbbf24, 0xf97316],
    gateColors: [0xfbbf24, 0xf97316, 0x2dd4bf, 0xfde047, 0xea580c, 0xf59e0b],
    haloColors: [0xfbbf24, 0xf97316, 0xfde047, 0x2dd4bf, 0xf59e0b, 0xfb923c],
    beamColor: 0xfef3c7
  },
  cyber: {
    floorColor: 0x0b0420,
    floorEmissive: 0x2e0854,
    floorEmissiveIntensity: 0.4,
    floorRoughness: 0.75,
    floorMetalness: 0.3,
    gridMain: 0xf43f5e,
    gridSub: 0x06b6d4,
    gridOpacity: 0.62,
    horizonRing: 0xec4899,
    horizonOpacity: 0.58,
    roadColor: 0x120d26,
    roadEmissive: 0x1e1048,
    roadEmissiveIntensity: 0.25,
    roadRoughness: 0.38,
    roadMetalness: 0.35,
    rainbowRoad: false,
    curbColors: [
      [0.96, 0.24, 0.74], // Synthwave magenta
      [0.08, 0.9, 0.96]   // Electric cyan
    ],
    wallOuterRgb: [0.1, 0.06, 0.22],
    dashColor: 0xf472b6,
    accentA: 0xec4899,
    accentB: 0x22d3ee,
    crystalCore: 0xec4899,
    crystalEmissive: 0xdb2777,
    crystalWire: 0x22d3ee,
    gyroColors: [0xec4899, 0x22d3ee],
    gateColors: [0xec4899, 0x22d3ee, 0xa855f7, 0xf472b6, 0x06b6d4, 0xe879f9],
    haloColors: [0xec4899, 0x22d3ee, 0xe879f9, 0x06b6d4, 0xf472b6, 0xa855f7],
    beamColor: 0xfbcfe8
  },
  jungle: {
    floorColor: 0x06281b,
    floorEmissive: 0x064e3b,
    floorEmissiveIntensity: 0.3,
    floorRoughness: 0.88,
    floorMetalness: 0.1,
    gridMain: 0x84cc16,
    gridSub: 0x065f46,
    gridOpacity: 0.45,
    horizonRing: 0xa3e635,
    horizonOpacity: 0.42,
    roadColor: 0x1c2b24,
    roadEmissive: 0x052e16,
    roadEmissiveIntensity: 0.14,
    roadRoughness: 0.58,
    roadMetalness: 0.14,
    rainbowRoad: false,
    curbColors: [
      [0.58, 0.92, 0.2],  // Canopy lime
      [0.98, 0.8, 0.18]   // Temple gold
    ],
    wallOuterRgb: [0.09, 0.22, 0.14],
    dashColor: 0xbef264,
    accentA: 0x84cc16,
    accentB: 0xfacc15,
    crystalCore: 0x22c55e,
    crystalEmissive: 0x15803d,
    crystalWire: 0xfde047,
    gyroColors: [0x84cc16, 0xfacc15],
    gateColors: [0x84cc16, 0xfacc15, 0x10b981, 0xa3e635, 0xfbbf24, 0x34d399],
    haloColors: [0x84cc16, 0xfacc15, 0x10b981, 0xbef264, 0xfde047, 0x22c55e],
    beamColor: 0xd9f99d
  },
  oval: {
    floorColor: 0x0c0b2e,
    floorEmissive: 0x1e1b4b,
    floorEmissiveIntensity: 0.34,
    floorRoughness: 0.82,
    floorMetalness: 0.22,
    gridMain: 0xfbbf24,
    gridSub: 0x4338ca,
    gridOpacity: 0.52,
    horizonRing: 0xfacc15,
    horizonOpacity: 0.48,
    roadColor: 0x1b223b,
    roadEmissive: 0x172554,
    roadEmissiveIntensity: 0.18,
    roadRoughness: 0.45,
    roadMetalness: 0.26,
    rainbowRoad: false,
    curbColors: [
      [0.99, 0.78, 0.16], // Hyper gold
      [0.14, 0.84, 0.95]  // Speed cyan
    ],
    wallOuterRgb: [0.12, 0.13, 0.32],
    dashColor: 0xfde047,
    accentA: 0xfbbf24,
    accentB: 0x22d3ee,
    crystalCore: 0x6366f1,
    crystalEmissive: 0x4338ca,
    crystalWire: 0xfde047,
    gyroColors: [0xfbbf24, 0x22d3ee],
    gateColors: [0xfbbf24, 0x22d3ee, 0x818cf8, 0xfde047, 0x38bdf8, 0xa5b4fc],
    haloColors: [0xfbbf24, 0x22d3ee, 0x818cf8, 0xfacc15, 0x38bdf8, 0xfde047],
    beamColor: 0xe0e7ff
  }
};

/**
 * Builds the upgraded Grand Prix Hover-Kart world inside `group`.
 * Supports 10 distinct circuit themes via `variant?.theme` while staying locked at 60/120fps on iPads.
 * Returns `{ boostPadMeshes, animatedMeshes, coinMeshes }` for `updateKartWorld`.
 */
export function buildKartWorld(THREE, group, KART_TRACK, getKartTrackPoint, getKartTrackTangent, variant = null) {
  const theme = variant?.theme || 'hockenheim';
  const themeCfg = KART_THEMES[theme] || KART_THEMES.hockenheim;

  const boostPadMeshes = [];
  const animatedMeshes = [];
  const coinMeshes = [];
  const trackWidth = KART_TRACK.width;

  // Reusable matrix/color helpers for instanced meshes
  const dummy = new THREE.Object3D();
  const tmpColor = new THREE.Color();

  // 1. Themed Grand Prix Floor with Glowing Grid Lines
  const baseFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(580, 580),
    new THREE.MeshStandardMaterial({
      color: themeCfg.floorColor,
      emissive: themeCfg.floorEmissive,
      emissiveIntensity: themeCfg.floorEmissiveIntensity,
      roughness: themeCfg.floorRoughness,
      metalness: themeCfg.floorMetalness
    })
  );
  baseFloor.rotation.x = -Math.PI / 2;
  baseFloor.position.y = -2.6;
  group.add(baseFloor);

  const synthGrid = new THREE.GridHelper(520, 44, themeCfg.gridMain, themeCfg.gridSub);
  synthGrid.position.y = -2.52;
  if (Array.isArray(synthGrid.material)) {
    for (const m of synthGrid.material) {
      m.transparent = true;
      m.opacity = themeCfg.gridOpacity;
    }
  } else if (synthGrid.material) {
    synthGrid.material.transparent = true;
    synthGrid.material.opacity = themeCfg.gridOpacity;
  }
  group.add(synthGrid);

  // Subtle glowing horizon accent ring beneath the circuit
  const underRing = new THREE.Mesh(
    new THREE.RingGeometry(132, 134, 64),
    new THREE.MeshBasicMaterial({
      color: themeCfg.horizonRing,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: themeCfg.horizonOpacity
    })
  );
  underRing.rotation.x = -Math.PI / 2;
  underRing.position.y = -2.45;
  group.add(underRing);

  // 2. Seamless Continuous BufferGeometry GP Ribbon (Zero Z-fighting, Zero Wall Clipping!)
  const segments = 240;
  const halfW = KART_TRACK.width * 0.5;
  const curbW = 0.9;
  const wallH = 0.95;

  // Pre-compute smooth closed loop centerline & right-hand normals
  const loopPts = [];
  const loopNorms = [];
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    const pt = getKartTrackPoint(a);
    const tan = getKartTrackTangent(a);
    loopPts.push(pt);
    // Right-hand perpendicular normal in XZ plane
    loopNorms.push({ x: -tan.z, z: tan.x });
  }

  function pushQuad(posArr, colArr, a, b, c, d, rgb) {
    // Two triangles: a-b-c and a-c-d
    posArr.push(
      a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2],
      a[0], a[1], a[2], c[0], c[1], c[2], d[0], d[1], d[2]
    );
    if (colArr && rgb) {
      for (let k = 0; k < 6; k++) colArr.push(rgb[0], rgb[1], rgb[2]);
    }
  }

  function pushQuadGradient(posArr, colArr, a, b, c, d, rgbStart, rgbEnd) {
    // Smooth longitudinal vertex-color gradient from edge a-b to edge d-c
    posArr.push(
      a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2],
      a[0], a[1], a[2], c[0], c[1], c[2], d[0], d[1], d[2]
    );
    if (colArr) {
      colArr.push(
        rgbStart[0], rgbStart[1], rgbStart[2],
        rgbStart[0], rgbStart[1], rgbStart[2],
        rgbEnd[0], rgbEnd[1], rgbEnd[2],
        rgbStart[0], rgbStart[1], rgbStart[2],
        rgbEnd[0], rgbEnd[1], rgbEnd[2],
        rgbEnd[0], rgbEnd[1], rgbEnd[2]
      );
    }
  }

  const roadPos = [];
  const roadCol = themeCfg.rainbowRoad ? [] : null;
  const wallPos = [];
  const wallCol = [];
  const dashPos = [];

  const curbPalette = themeCfg.curbColors;
  const darkWallRgb = themeCfg.wallOuterRgb;
  const rainbowColorA = new THREE.Color();
  const rainbowColorB = new THREE.Color();
  const rainbowCurbColor = new THREE.Color();

  for (let i = 0; i < segments; i++) {
    const j = (i + 1) % segments;
    const p1 = loopPts[i];
    const p2 = loopPts[j];
    const n1 = loopNorms[i];
    const n2 = loopNorms[j];

    // Road top surface (y = 0) — completely seamless shared edges
    const l1 = [p1.x - n1.x * halfW, 0, p1.z - n1.z * halfW];
    const r1 = [p1.x + n1.x * halfW, 0, p1.z + n1.z * halfW];
    const r2 = [p2.x + n2.x * halfW, 0, p2.z + n2.z * halfW];
    const l2 = [p2.x - n2.x * halfW, 0, p2.z - n2.z * halfW];

    if (themeCfg.rainbowRoad) {
      // Smooth full-spectrum Rainbow Road (3 vibrant rainbow cycles per lap)
      const h1 = ((i / segments) * 3) % 1;
      const h2 = (((i + 1) / segments) * 3) % 1;
      rainbowColorA.setHSL(h1, 0.92, 0.56);
      rainbowColorB.setHSL(h2, 0.92, 0.56);
      pushQuadGradient(
        roadPos,
        roadCol,
        l1, r1, r2, l2,
        [rainbowColorA.r, rainbowColorA.g, rainbowColorA.b],
        [rainbowColorB.r, rainbowColorB.g, rainbowColorB.b]
      );
    } else {
      pushQuad(roadPos, null, l1, r1, r2, l2, null);
    }

    // Themed barrier walls & curbs on BOTH sides (inner face, top cap, outer face)
    let stripeRgb;
    if (themeCfg.rainbowRoad) {
      const curbHue = ((Math.floor(i / 2) / (segments / 2)) * 6 + 0.16) % 1;
      rainbowCurbColor.setHSL(curbHue, 1.0, 0.62);
      stripeRgb = [rainbowCurbColor.r, rainbowCurbColor.g, rainbowCurbColor.b];
    } else {
      stripeRgb = curbPalette[Math.floor(i / 2) % curbPalette.length];
    }
    for (const side of [-1, 1]) {
      const inOff = halfW * side;
      const outOff = (halfW + curbW) * side;

      const ib1 = [p1.x + n1.x * inOff, 0, p1.z + n1.z * inOff];
      const ib2 = [p2.x + n2.x * inOff, 0, p2.z + n2.z * inOff];
      const it1 = [p1.x + n1.x * inOff, wallH, p1.z + n1.z * inOff];
      const it2 = [p2.x + n2.x * inOff, wallH, p2.z + n2.z * inOff];

      const ob1 = [p1.x + n1.x * outOff, -0.6, p1.z + n1.z * outOff];
      const ob2 = [p2.x + n2.x * outOff, -0.6, p2.z + n2.z * outOff];
      const ot1 = [p1.x + n1.x * outOff, wallH, p1.z + n1.z * outOff];
      const ot2 = [p2.x + n2.x * outOff, wallH, p2.z + n2.z * outOff];

      if (side === 1) {
        pushQuad(wallPos, wallCol, ib1, it1, it2, ib2, stripeRgb);
        pushQuad(wallPos, wallCol, it1, ot1, ot2, it2, stripeRgb);
        pushQuad(wallPos, wallCol, ot1, ob1, ob2, ot2, darkWallRgb);
      } else {
        pushQuad(wallPos, wallCol, ib2, it2, it1, ib1, stripeRgb);
        pushQuad(wallPos, wallCol, it2, ot2, ot1, it1, stripeRgb);
        pushQuad(wallPos, wallCol, ot2, ob2, ob1, ot1, darkWallRgb);
      }
    }

    // Center dashed racing line (elevated cleanly at y = 0.04, non-overlapping)
    if (i % 2 === 0 && i > 1 && i < segments - 2) {
      const dw = 0.24;
      const dl1 = [p1.x - n1.x * dw, 0.04, p1.z - n1.z * dw];
      const dr1 = [p1.x + n1.x * dw, 0.04, p1.z + n1.z * dw];
      const dr2 = [p2.x + n2.x * dw, 0.04, p2.z + n2.z * dw];
      const dl2 = [p2.x - n2.x * dw, 0.04, p2.z - n2.z * dw];
      pushQuad(dashPos, null, dl1, dr1, dr2, dl2, null);
    }
  }

  const roadGeo = new THREE.BufferGeometry();
  roadGeo.setAttribute('position', new THREE.Float32BufferAttribute(roadPos, 3));
  if (roadCol) {
    roadGeo.setAttribute('color', new THREE.Float32BufferAttribute(roadCol, 3));
  }
  roadGeo.computeVertexNormals();
  const roadMat = new THREE.MeshStandardMaterial({
    color: themeCfg.roadColor,
    vertexColors: Boolean(roadCol),
    emissive: themeCfg.roadEmissive,
    emissiveIntensity: themeCfg.roadEmissiveIntensity,
    roughness: themeCfg.roadRoughness,
    metalness: themeCfg.roadMetalness,
    side: THREE.DoubleSide
  });
  const roadMesh = new THREE.Mesh(roadGeo, roadMat);
  roadMesh.receiveShadow = true;

  const wallGeo = new THREE.BufferGeometry();
  wallGeo.setAttribute('position', new THREE.Float32BufferAttribute(wallPos, 3));
  wallGeo.setAttribute('color', new THREE.Float32BufferAttribute(wallCol, 3));
  wallGeo.computeVertexNormals();
  const wallMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: themeCfg.rainbowRoad ? 0.22 : 0.35,
    metalness: themeCfg.rainbowRoad ? 0.25 : 0.15,
    side: THREE.DoubleSide
  });
  const wallMesh = new THREE.Mesh(wallGeo, wallMat);

  const dashGeo = new THREE.BufferGeometry();
  dashGeo.setAttribute('position', new THREE.Float32BufferAttribute(dashPos, 3));
  dashGeo.computeVertexNormals();
  const dashMat = new THREE.MeshBasicMaterial({
    color: themeCfg.dashColor,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });
  const dashMesh = new THREE.Mesh(dashGeo, dashMat);

  group.add(roadMesh, wallMesh, dashMesh);

  // 3. Grand Start / Finish Checkered Arch with Twin Glowing Pylons & F1 Starting Lights
  const startPt = getKartTrackPoint(0);
  const startTan = getKartTrackTangent(0);
  const startYaw = Math.atan2(startTan.x, startTan.z);

  const archGroup = new THREE.Group();
  archGroup.position.set(startPt.x, 0, startPt.z);
  archGroup.rotation.y = startYaw;

  const pylonDarkMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.35,
    metalness: 0.55
  });
  const pylonGoldMat = new THREE.MeshStandardMaterial({
    color: themeCfg.accentB,
    emissive: themeCfg.accentB,
    emissiveIntensity: 0.85,
    roughness: 0.25
  });
  const pylonCyanMat = new THREE.MeshStandardMaterial({
    color: themeCfg.accentA,
    emissive: themeCfg.accentA,
    emissiveIntensity: 0.9,
    roughness: 0.25
  });

  const pylonX = trackWidth / 2 + 0.95;
  const pylonBaseGeo = new THREE.BoxGeometry(1.7, 1.2, 2.0);
  const pylonShaftGeo = new THREE.BoxGeometry(1.15, 9.2, 1.35);
  const pylonStripGeo = new THREE.BoxGeometry(0.24, 8.6, 1.48);
  const pylonCapGeo = new THREE.OctahedronGeometry(0.85, 0);

  for (const side of [-1, 1]) {
    const base = new THREE.Mesh(pylonBaseGeo, pylonDarkMat);
    base.position.set(side * pylonX, 0.6, 0);

    const shaft = new THREE.Mesh(pylonShaftGeo, pylonDarkMat);
    shaft.position.set(side * pylonX, 4.9, 0);

    const innerStrip = new THREE.Mesh(pylonStripGeo, pylonCyanMat);
    innerStrip.position.set(side * (pylonX - 0.55), 4.9, 0);

    const outerStrip = new THREE.Mesh(pylonStripGeo, pylonGoldMat);
    outerStrip.position.set(side * (pylonX + 0.55), 4.9, 0);

    const cap = new THREE.Mesh(pylonCapGeo, pylonGoldMat);
    cap.position.set(side * pylonX, 10.1, 0);

    archGroup.add(base, shaft, innerStrip, outerStrip, cap);
  }

  // Overhead gantry beam + 3D checkered banner
  const bannerWidth = trackWidth + 2.6;
  const gantryBacking = new THREE.Mesh(
    new THREE.BoxGeometry(bannerWidth + 0.4, 2.3, 1.1),
    pylonDarkMat
  );
  gantryBacking.position.set(0, 8.6, 0);
  archGroup.add(gantryBacking);

  const checkerWhiteMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: 0xe2e8f0,
    emissiveIntensity: 0.35,
    roughness: 0.3
  });
  const checkerBlackMat = new THREE.MeshStandardMaterial({
    color: 0x090d16,
    roughness: 0.5
  });

  const cols = 12;
  const rows = 2;
  const tileW = bannerWidth / cols;
  const tileH = 0.85;
  const bannerTileGeo = new THREE.BoxGeometry(tileW * 0.98, tileH * 0.96, 1.24);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tile = new THREE.Mesh(
        bannerTileGeo,
        (r + c) % 2 === 0 ? checkerWhiteMat : checkerBlackMat
      );
      const tx = -bannerWidth / 2 + tileW * (c + 0.5);
      const ty = 8.6 + (r - 0.5) * tileH;
      tile.position.set(tx, ty, 0);
      archGroup.add(tile);
    }
  }

  // Neon top & bottom trim bars on the start/finish banner
  const bannerTrimGeo = new THREE.BoxGeometry(bannerWidth + 0.6, 0.22, 1.32);
  const topTrim = new THREE.Mesh(bannerTrimGeo, pylonCyanMat);
  topTrim.position.set(0, 9.75, 0);
  const bottomTrim = new THREE.Mesh(bannerTrimGeo, pylonGoldMat);
  bottomTrim.position.set(0, 7.45, 0);
  archGroup.add(topTrim, bottomTrim);

  // Checkered road start/finish strip on track surface
  const roadCols = 10;
  const roadTileW = (trackWidth - 0.6) / roadCols;
  const roadTileGeo = new THREE.BoxGeometry(roadTileW * 0.98, 0.05, 1.1);
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < roadCols; c++) {
      const stripTile = new THREE.Mesh(
        roadTileGeo,
        (r + c) % 2 === 0 ? checkerWhiteMat : checkerBlackMat
      );
      stripTile.position.set(
        -(trackWidth - 0.6) / 2 + roadTileW * (c + 0.5),
        0.025,
        (r - 0.5) * 1.12
      );
      archGroup.add(stripTile);
    }
  }

  // 5 F1-style overhead glowing gantry lights
  const lightPodGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.42, 12);
  const lightColors = [0xf43f5e, 0xf43f5e, 0xfbbf24, 0x22c55e, 0x22d3ee];
  const overheadLights = [];
  for (let i = 0; i < 5; i++) {
    const lightMat = new THREE.MeshStandardMaterial({
      color: lightColors[i],
      emissive: lightColors[i],
      emissiveIntensity: 0.9,
      roughness: 0.2
    });
    const pod = new THREE.Mesh(lightPodGeo, lightMat);
    pod.rotation.x = Math.PI / 2;
    pod.position.set(-5.0 + i * 2.5, 6.85, 0);
    archGroup.add(pod);
    overheadLights.push({ mesh: pod, material: lightMat, index: i });
  }
  animatedMeshes.push({ type: 'startLights', lights: overheadLights });

  group.add(archGroup);

  // 4. Glowing Chevron Turbo Boost Pads with Animated Energy Rings
  const padBaseGeo = new THREE.BoxGeometry(4.8, 0.14, 6.8);
  const padRailGeo = new THREE.BoxGeometry(0.24, 0.26, 6.8);
  const chevronArmGeo = new THREE.BoxGeometry(1.7, 0.12, 0.42);
  const energyRingGeo = new THREE.TorusGeometry(2.35, 0.11, 8, 28);

  const padBaseMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    emissive: 0x0e7490,
    emissiveIntensity: 0.35,
    roughness: 0.35
  });
  const padRailMat = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x06b6d4,
    emissiveIntensity: 1.0,
    roughness: 0.25
  });

  for (let pIdx = 0; pIdx < KART_TRACK.boostPads.length; pIdx++) {
    const bp = KART_TRACK.boostPads[pIdx];
    const pt = getKartTrackPoint(bp.angle);
    const tan = getKartTrackTangent(bp.angle);

    const padGroup = new THREE.Group();
    padGroup.position.set(pt.x, 0.04, pt.z);
    padGroup.rotation.y = Math.atan2(tan.x, tan.z);

    const base = new THREE.Mesh(padBaseGeo, padBaseMat);
    padGroup.add(base);

    for (const side of [-1, 1]) {
      const rail = new THREE.Mesh(padRailGeo, padRailMat);
      rail.position.set(side * 2.35, 0.08, 0);
      padGroup.add(rail);
    }

    const chevrons = [];
    for (let c = 0; c < 3; c++) {
      const chevMat = new THREE.MeshStandardMaterial({
        color: 0x67e8f9,
        emissive: 0x06b6d4,
        emissiveIntensity: 1.1,
        roughness: 0.2
      });
      const chevGroup = new THREE.Group();
      chevGroup.position.set(0, 0.12, -1.9 + c * 1.9);

      const leftArm = new THREE.Mesh(chevronArmGeo, chevMat);
      leftArm.position.set(-0.62, 0, -0.32);
      leftArm.rotation.y = -Math.PI / 5;

      const rightArm = new THREE.Mesh(chevronArmGeo, chevMat);
      rightArm.position.set(0.62, 0, -0.32);
      rightArm.rotation.y = Math.PI / 5;

      chevGroup.add(leftArm, rightArm);
      padGroup.add(chevGroup);
      chevrons.push({ group: chevGroup, material: chevMat, index: c });
    }

    const rings = [];
    for (let r = 0; r < 2; r++) {
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.75
      });
      const ring = new THREE.Mesh(energyRingGeo, ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.35 + r * 0.7;
      padGroup.add(ring);
      rings.push({ mesh: ring, material: ringMat, offset: r * 0.5 });
    }

    padGroup.userData.chevrons = chevrons;
    padGroup.userData.rings = rings;
    padGroup.userData.phase = pIdx * 1.1;

    group.add(padGroup);
    boostPadMeshes.push(padGroup);
  }

  // 5. 12 Floating Golden Turbo-Star Rings (KART_COINS)
  const coinTorusGeo = new THREE.TorusGeometry(1.18, 0.16, 10, 24);
  const coinStarGeo = new THREE.OctahedronGeometry(0.46, 0);
  const coinHaloGeo = new THREE.RingGeometry(0.65, 1.05, 18);

  const coinGoldMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.95,
    metalness: 0.65,
    roughness: 0.18
  });
  const coinStarMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xfbbf24,
    emissiveIntensity: 1.25,
    metalness: 0.4,
    roughness: 0.15
  });
  const coinHaloMat = new THREE.MeshBasicMaterial({
    color: 0xfbbf24,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.35,
    depthWrite: false
  });

  for (let i = 0; i < KART_COINS.length; i++) {
    const c = KART_COINS[i];
    const pt = getKartTrackPoint(c.angle);
    const tan = getKartTrackTangent(c.angle);
    const baseYaw = Math.atan2(tan.x, tan.z);
    const baseY = 1.75;

    const coinGroup = new THREE.Group();
    coinGroup.position.set(pt.x, baseY, pt.z);
    coinGroup.rotation.y = baseYaw;

    const torus = new THREE.Mesh(coinTorusGeo, coinGoldMat);
    coinGroup.add(torus);

    // Crisp 3D golden turbo-star core (dual-crossed octahedra)
    const starPivot = new THREE.Group();
    const starA = new THREE.Mesh(coinStarGeo, coinStarMat);
    starA.scale.set(0.85, 1.35, 0.55);
    const starB = new THREE.Mesh(coinStarGeo, coinStarMat);
    starB.scale.set(1.35, 0.85, 0.55);
    starPivot.add(starA, starB);
    coinGroup.add(starPivot);

    group.add(coinGroup);
    coinMeshes.push(coinGroup);

    // Subtle ground glow halo beneath each turbo-star ring
    const groundHalo = new THREE.Mesh(coinHaloGeo, coinHaloMat);
    groundHalo.rotation.x = -Math.PI / 2;
    groundHalo.position.set(pt.x, 0.04, pt.z);
    group.add(groundHalo);

    animatedMeshes.push({
      type: 'coinRing',
      group: coinGroup,
      core: starPivot,
      halo: groundHalo,
      baseY,
      baseYaw,
      phase: i * 0.55
    });
  }

  // 6. Grandstand Stadium Bleachers (Start/Finish Straight & Sachskurve/Sudkurve Motodrom)
  //    with 4 InstancedMesh crowd wave-buckets for hundreds of bobbing spectators at 60fps!
  const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
  const standConcreteMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.72,
    metalness: 0.2
  });
  const standSteelMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.4,
    metalness: 0.6
  });
  const standRoofMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.45,
    metalness: 0.5
  });
  const standCanopyLightMat = new THREE.MeshBasicMaterial({
    color: 0xe0f2fe
  });
  const standAccentMats = {
    cyan: new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.95,
      roughness: 0.25
    }),
    rose: new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.95,
      roughness: 0.25
    }),
    gold: new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.95,
      roughness: 0.25
    }),
    purple: new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      emissive: 0x9333ea,
      emissiveIntensity: 0.95,
      roughness: 0.25
    })
  };

  // F1 team & fan crowd colors
  const crowdPalette = [
    0xf43f5e, // Ferrari red
    0x22d3ee, // Mercedes cyan
    0xf97316, // McLaren papaya
    0xfacc15, // Red Bull yellow
    0x38bdf8, // Alpine/Williams blue
    0xe879f9, // Neon magenta
    0x4ade80, // Aston/Kick green
    0xf8fafc  // Crisp white
  ];

  // Collect spectator world positions split into 4 wave-phase buckets for ultra-cheap animation
  const crowdBuckets = [[], [], [], []];

  const grandstandSpecs = [
    // Start/Finish straight flanking stands (outer + infield paddock)
    { angle: 0.20, side: -1, offset: 15.5, length: 32, tiers: 5, accent: 'cyan' },
    { angle: 6.12, side: -1, offset: 15.5, length: 28, tiers: 5, accent: 'rose' },
    { angle: 0.14, side: 1, offset: 16.0, length: 30, tiers: 4, accent: 'gold' },
    // Sachskurve / Sudkurve Motodrom stadium bowl
    { angle: 5.38, side: -1, offset: 16.5, length: 24, tiers: 5, accent: 'rose' },
    { angle: 5.64, side: -1, offset: 17.5, length: 24, tiers: 5, accent: 'purple' },
    { angle: 5.88, side: -1, offset: 16.0, length: 24, tiers: 5, accent: 'cyan' }
  ];

  let crowdSeed = 1337;
  const nextRand = () => {
    crowdSeed = (crowdSeed * 16807) % 2147483647;
    return (crowdSeed - 1) / 2147483646;
  };

  for (let sIdx = 0; sIdx < grandstandSpecs.length; sIdx++) {
    const spec = grandstandSpecs[sIdx];
    const pt = getKartTrackPoint(spec.angle);
    const tan = getKartTrackTangent(spec.angle);
    const trackYaw = Math.atan2(tan.x, tan.z);
    const nx = Math.cos(trackYaw);
    const nz = -Math.sin(trackYaw);

    // Position offset from centerline; local +Z faces toward the track
    const posX = pt.x + nx * spec.offset * spec.side;
    const posZ = pt.z + nz * spec.offset * spec.side;
    const standYaw = spec.side === -1 ? Math.atan2(nx, nz) : Math.atan2(-nx, -nz);

    const standGroup = new THREE.Group();
    standGroup.position.set(posX, 0, posZ);
    standGroup.rotation.y = standYaw;

    const len = spec.length;
    const tiers = spec.tiers;
    const tierDepth = 1.65;
    const tierStepY = 1.15;
    const totalDepth = tiers * tierDepth + 1.4;
    const backZ = -totalDepth + 0.7;
    const topY = 0.7 + tiers * tierStepY;

    // Front safety barrier wall + glowing F1 LED fascia ribbon
    const frontWall = new THREE.Mesh(unitBoxGeo, standConcreteMat);
    frontWall.scale.set(len + 0.6, 1.35, 0.65);
    frontWall.position.set(0, 0.45, 0.35);
    standGroup.add(frontWall);

    const fascia = new THREE.Mesh(unitBoxGeo, standAccentMats[spec.accent]);
    fascia.scale.set(len + 0.7, 0.32, 0.75);
    fascia.position.set(0, 1.05, 0.4);
    standGroup.add(fascia);

    // Stepped concrete bleacher tiers
    for (let t = 0; t < tiers; t++) {
      const h = 0.9 + t * tierStepY;
      const z = -0.8 - t * tierDepth;
      const tierMesh = new THREE.Mesh(unitBoxGeo, standConcreteMat);
      tierMesh.scale.set(len, h + 2.4, tierDepth + 0.08);
      tierMesh.position.set(0, h * 0.5 - 1.2, z);
      standGroup.add(tierMesh);

      // Populate spectator dots along this tier
      const seatSpacing = 1.55;
      const seatsPerRow = Math.floor((len - 1.6) / seatSpacing);
      for (let k = 0; k < seatsPerRow; k++) {
        // Leave occasional natural aisles/gaps (~15%)
        if (nextRand() < 0.14) continue;
        const localX = -((seatsPerRow - 1) * seatSpacing) * 0.5 + k * seatSpacing + (nextRand() - 0.5) * 0.35;
        const localY = h + 0.42;
        const localZ = z + (nextRand() - 0.5) * 0.25;

        // Transform local seat position to world space
        const cosY = Math.cos(standYaw);
        const sinY = Math.sin(standYaw);
        const worldX = posX + localX * cosY + localZ * sinY;
        const worldZ = posZ - localX * sinY + localZ * cosY;

        const bucketIdx = (k + t + sIdx) & 3;
        crowdBuckets[bucketIdx].push({
          x: worldX,
          y: localY,
          z: worldZ,
          color: crowdPalette[Math.floor(nextRand() * crowdPalette.length)],
          scaleY: 0.85 + nextRand() * 0.4
        });
      }
    }

    // Back structural wall + side wing walls
    const backWall = new THREE.Mesh(unitBoxGeo, standSteelMat);
    backWall.scale.set(len + 0.6, topY + 3.6, 0.55);
    backWall.position.set(0, (topY + 1.2) * 0.5 - 0.8, backZ);
    standGroup.add(backWall);

    // Cantilevered stadium roof canopy + rear support columns + under-roof light bar
    const roofY = topY + 3.1;
    const canopy = new THREE.Mesh(unitBoxGeo, standRoofMat);
    canopy.scale.set(len + 1.4, 0.42, totalDepth + 1.8);
    canopy.position.set(0, roofY, -totalDepth * 0.5 + 0.5);
    canopy.rotation.x = 0.08;
    standGroup.add(canopy);

    const canopyTrim = new THREE.Mesh(unitBoxGeo, standAccentMats[spec.accent]);
    canopyTrim.scale.set(len + 1.5, 0.24, 0.35);
    canopyTrim.position.set(0, roofY + 0.35, 1.3);
    standGroup.add(canopyTrim);

    const canopyLight = new THREE.Mesh(unitBoxGeo, standCanopyLightMat);
    canopyLight.scale.set(len - 1.2, 0.14, 0.45);
    canopyLight.position.set(0, roofY - 0.22, -0.4);
    standGroup.add(canopyLight);

    const pillarCount = 4;
    for (let p = 0; p < pillarCount; p++) {
      const px = -len * 0.46 + (p / (pillarCount - 1)) * (len * 0.92);
      const pillar = new THREE.Mesh(unitBoxGeo, standSteelMat);
      pillar.scale.set(0.45, roofY + 1.8, 0.45);
      pillar.position.set(px, roofY * 0.5 - 0.7, backZ + 0.35);
      standGroup.add(pillar);
    }

    group.add(standGroup);
  }

  // Build 4 InstancedMeshes for all spectator dots (4 draw calls total!)
  const spectatorGeo = new THREE.SphereGeometry(0.36, 6, 5);
  const spectatorMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const crowdInstancedMeshes = [];

  for (let b = 0; b < 4; b++) {
    const list = crowdBuckets[b];
    if (list.length === 0) continue;
    const inst = new THREE.InstancedMesh(spectatorGeo, spectatorMat, list.length);
    for (let i = 0; i < list.length; i++) {
      const sp = list[i];
      dummy.position.set(sp.x, sp.y, sp.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, sp.scaleY, 1);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
      tmpColor.setHex(sp.color);
      inst.setColorAt(i, tmpColor);
    }
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    group.add(inst);
    crowdInstancedMeshes.push({ mesh: inst, phase: b * (Math.PI * 0.5) });
  }
  animatedMeshes.push({ type: 'crowdWave', buckets: crowdInstancedMeshes });

  // 7. F1-Style Glowing Braking-Zone Chevron Boards (Approaching Nordkurve & Hairpin Spitzkehre)
  const boardPostGeo = new THREE.BoxGeometry(0.22, 3.8, 0.22);
  const boardPanelGeo = new THREE.BoxGeometry(3.8, 2.1, 0.28);
  const boardChevArmGeo = new THREE.BoxGeometry(0.95, 0.26, 0.34);
  const apexBarrierGeo = new THREE.BoxGeometry(9.6, 2.4, 0.36);
  const apexChevArmGeo = new THREE.BoxGeometry(1.25, 0.32, 0.42);

  const boardFrameMat = new THREE.MeshStandardMaterial({
    color: 0x090d16,
    roughness: 0.4,
    metalness: 0.55
  });
  const boardBorderMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: 0xe2e8f0,
    emissiveIntensity: 0.35,
    roughness: 0.3
  });

  // 3 shared animated chevron materials for a fast cascading F1 warning pulse
  const brakingChevronMats = [0, 1, 2].map((idx) =>
    new THREE.MeshStandardMaterial({
      color: idx === 2 ? 0xfbbf24 : 0xf43f5e,
      emissive: idx === 2 ? 0xf59e0b : 0xe11d48,
      emissiveIntensity: 1.1,
      roughness: 0.2
    })
  );
  animatedMeshes.push({ type: 'brakingBoards', materials: brakingChevronMats });

  const brakingBoardSpecs = [
    // Approaching Nordkurve (T1)
    { angle: 0.34, offset: trackWidth / 2 + 2.4, phase: 0 },
    { angle: 0.48, offset: trackWidth / 2 + 2.4, phase: 1 },
    { angle: 0.62, offset: trackWidth / 2 + 2.4, phase: 2 },
    // Approaching Hairpin (Spitzkehre) from Parabolika
    { angle: 2.16, offset: trackWidth / 2 + 2.4, phase: 0 },
    { angle: 2.30, offset: trackWidth / 2 + 2.4, phase: 1 },
    { angle: 2.44, offset: trackWidth / 2 + 2.4, phase: 2 },
    { angle: 2.58, offset: trackWidth / 2 + 2.4, phase: 0 }
  ];

  for (let i = 0; i < brakingBoardSpecs.length; i++) {
    const spec = brakingBoardSpecs[i];
    const pt = getKartTrackPoint(spec.angle);
    const tan = getKartTrackTangent(spec.angle);
    const trackYaw = Math.atan2(tan.x, tan.z);
    const nx = Math.cos(trackYaw);
    const nz = -Math.sin(trackYaw);

    const boardGroup = new THREE.Group();
    boardGroup.position.set(pt.x - nx * spec.offset, 0, pt.z - nz * spec.offset);
    // Face back toward oncoming karts with a slight inward angle
    boardGroup.rotation.y = trackYaw + Math.PI + 0.28;

    for (const side of [-1.35, 1.35]) {
      const post = new THREE.Mesh(boardPostGeo, boardFrameMat);
      post.position.set(side, 1.9, 0);
      boardGroup.add(post);
    }

    const panel = new THREE.Mesh(boardPanelGeo, boardFrameMat);
    panel.position.set(0, 2.75, 0);
    boardGroup.add(panel);

    const topBar = new THREE.Mesh(unitBoxGeo, boardBorderMat);
    topBar.scale.set(3.9, 0.14, 0.34);
    topBar.position.set(0, 3.82, 0);
    const botBar = new THREE.Mesh(unitBoxGeo, boardBorderMat);
    botBar.scale.set(3.9, 0.14, 0.34);
    botBar.position.set(0, 1.68, 0);
    boardGroup.add(topBar, botBar);

    // 3 glowing left-pointing chevron arrows on the board
    for (let c = 0; c < 3; c++) {
      const mat = brakingChevronMats[(c + spec.phase) % 3];
      const cx = -1.1 + c * 1.1;

      const topArm = new THREE.Mesh(boardChevArmGeo, mat);
      topArm.position.set(cx, 3.04, 0.04);
      topArm.rotation.z = Math.PI / 4.5;

      const botArm = new THREE.Mesh(boardChevArmGeo, mat);
      botArm.position.set(cx, 2.46, 0.04);
      botArm.rotation.z = -Math.PI / 4.5;

      boardGroup.add(topArm, botArm);
    }

    group.add(boardGroup);
  }

  // Wide glowing apex chevron walls at Nordkurve (T1) and Spitzkehre Hairpin
  const apexBarrierSpecs = [
    { angle: 0.78, offset: trackWidth / 2 + 3.2 }, // Nordkurve apex
    { angle: 2.75, offset: trackWidth / 2 + 3.5 }  // Spitzkehre Hairpin apex
  ];

  for (let i = 0; i < apexBarrierSpecs.length; i++) {
    const spec = apexBarrierSpecs[i];
    const pt = getKartTrackPoint(spec.angle);
    const tan = getKartTrackTangent(spec.angle);
    const trackYaw = Math.atan2(tan.x, tan.z);
    const nx = Math.cos(trackYaw);
    const nz = -Math.sin(trackYaw);

    const barrierGroup = new THREE.Group();
    barrierGroup.position.set(pt.x - nx * spec.offset, 0, pt.z - nz * spec.offset);
    barrierGroup.rotation.y = Math.atan2(nx, nz);

    for (const px of [-3.8, 0, 3.8]) {
      const post = new THREE.Mesh(boardPostGeo, boardFrameMat);
      post.position.set(px, 1.5, -0.15);
      barrierGroup.add(post);
    }

    const wall = new THREE.Mesh(apexBarrierGeo, boardFrameMat);
    wall.position.set(0, 1.75, 0);
    barrierGroup.add(wall);

    // 5 bold animated chevrons across the apex run-off wall
    for (let c = 0; c < 5; c++) {
      const mat = brakingChevronMats[c % 3];
      const cx = -3.4 + c * 1.7;

      const topArm = new THREE.Mesh(apexChevArmGeo, mat);
      topArm.position.set(cx, 2.12, 0.06);
      topArm.rotation.z = Math.PI / 4.5;

      const botArm = new THREE.Mesh(apexChevArmGeo, mat);
      botArm.position.set(cx, 1.38, 0.06);
      botArm.rotation.z = -Math.PI / 4.5;

      barrierGroup.add(topArm, botArm);
    }

    group.add(barrierGroup);
  }

  // 8. Tall Trackside Stadium Floodlight Towers (Shared Geometries + Additive Light Cones)
  const towerBaseGeo = new THREE.BoxGeometry(1.9, 1.5, 1.9);
  const towerMastGeo = new THREE.CylinderGeometry(0.32, 0.58, 22, 6);
  const towerArmGeo = new THREE.BoxGeometry(0.42, 0.42, 3.6);
  const towerHeadGeo = new THREE.BoxGeometry(5.6, 2.1, 0.55);
  const towerLampGeo = new THREE.BoxGeometry(1.45, 0.72, 0.18);
  const towerBeamGeo = new THREE.ConeGeometry(6.8, 23, 8, 1, true);
  const towerBeaconGeo = new THREE.SphereGeometry(0.34, 8, 6);

  const towerMetalMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.42,
    metalness: 0.65
  });
  const towerLampMat = new THREE.MeshBasicMaterial({
    color: 0xf0f9ff
  });
  const towerBeamMat = new THREE.MeshBasicMaterial({
    color: themeCfg.beamColor,
    transparent: true,
    opacity: 0.055,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const towerBeaconMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0xff1f4b,
    emissiveIntensity: 1.2,
    roughness: 0.2
  });
  animatedMeshes.push({ type: 'towerBeacons', material: towerBeaconMat });

  const floodlightSpecs = [
    { angle: 0.02, offset: 27.5 }, // Start/Finish main grandstand
    { angle: 0.66, offset: 14.5 }, // Nordkurve T1
    { angle: 1.35, offset: 14.5 }, // Turn 2/3 -> Parabolika entry
    { angle: 1.95, offset: 14.5 }, // Parabolika mid-sweep
    { angle: 2.65, offset: 15.5 }, // Spitzkehre Hairpin
    { angle: 3.35, offset: 14.5 }, // Hairpin exit straight
    { angle: 4.18, offset: 14.5 }, // Mercedes Arena
    { angle: 4.85, offset: 14.5 }, // Mobil 1 Kurve
    { angle: 5.52, offset: 28.5 }, // Sachskurve stadium bowl
    { angle: 5.98, offset: 27.5 }  // Sudkurve stadium bowl
  ];

  for (let i = 0; i < floodlightSpecs.length; i++) {
    const spec = floodlightSpecs[i];
    const pt = getKartTrackPoint(spec.angle);
    const tan = getKartTrackTangent(spec.angle);
    const trackYaw = Math.atan2(tan.x, tan.z);
    const nx = Math.cos(trackYaw);
    const nz = -Math.sin(trackYaw);

    const towerGroup = new THREE.Group();
    towerGroup.position.set(pt.x - nx * spec.offset, 0, pt.z - nz * spec.offset);
    // Face local +Z inward toward the track
    towerGroup.rotation.y = Math.atan2(nx, nz);

    const base = new THREE.Mesh(towerBaseGeo, towerMetalMat);
    base.position.set(0, 0.25, 0);
    towerGroup.add(base);

    const mast = new THREE.Mesh(towerMastGeo, towerMetalMat);
    mast.position.set(0, 11.2, 0);
    towerGroup.add(mast);

    const arm = new THREE.Mesh(towerArmGeo, towerMetalMat);
    arm.position.set(0, 21.8, 1.5);
    towerGroup.add(arm);

    const headPivot = new THREE.Group();
    headPivot.position.set(0, 21.6, 3.1);
    headPivot.rotation.x = 0.48;

    const headHousing = new THREE.Mesh(towerHeadGeo, towerMetalMat);
    headPivot.add(headHousing);

    // 2x3 bank of bright stadium LED floodlight panels
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 3; col++) {
        const lamp = new THREE.Mesh(towerLampGeo, towerLampMat);
        lamp.position.set((col - 1) * 1.72, (row - 0.5) * 0.92, 0.3);
        headPivot.add(lamp);
      }
    }

    // Translucent volumetric stadium light cone aimed down at the track
    const beam = new THREE.Mesh(towerBeamGeo, towerBeamMat);
    beam.rotation.x = -Math.PI / 2;
    beam.position.set(0, 0, 11.8);
    headPivot.add(beam);

    towerGroup.add(headPivot);

    // Aviation warning beacon atop the tower mast
    const beacon = new THREE.Mesh(towerBeaconGeo, towerBeaconMat);
    beacon.position.set(0, 22.7, 0);
    towerGroup.add(beacon);

    group.add(towerGroup);
  }

  // 9. Glowing Neon Speed Gates / Arches Spaced Around the Track
  const gateCount = 6;
  const gateColors = themeCfg.gateColors;
  const gateHalfW = trackWidth / 2 + 0.9;
  const gateHeight = 7.4;

  const gateLegGeo = new THREE.BoxGeometry(0.65, gateHeight, 0.75);
  const gateTopGeo = new THREE.BoxGeometry(gateHalfW * 2 + 0.9, 0.7, 0.75);
  const gateStripLegGeo = new THREE.BoxGeometry(0.24, gateHeight - 0.5, 0.9);
  const gateStripTopGeo = new THREE.BoxGeometry(gateHalfW * 2 + 0.1, 0.28, 0.9);
  const gateFrameMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.4,
    metalness: 0.5
  });

  for (let g = 0; g < gateCount; g++) {
    const angle = ((g + 0.5) / gateCount) * Math.PI * 2;
    const pt = getKartTrackPoint(angle);
    const tan = getKartTrackTangent(angle);
    const yaw = Math.atan2(tan.x, tan.z);

    const gateGroup = new THREE.Group();
    gateGroup.position.set(pt.x, 0, pt.z);
    gateGroup.rotation.y = yaw;

    const neonColor = gateColors[g % gateColors.length];
    const neonMat = new THREE.MeshStandardMaterial({
      color: neonColor,
      emissive: neonColor,
      emissiveIntensity: 0.85,
      roughness: 0.2
    });

    for (const side of [-1, 1]) {
      const leg = new THREE.Mesh(gateLegGeo, gateFrameMat);
      leg.position.set(side * gateHalfW, gateHeight / 2, 0);
      gateGroup.add(leg);

      const legStrip = new THREE.Mesh(gateStripLegGeo, neonMat);
      legStrip.position.set(side * (gateHalfW - 0.28), gateHeight / 2, 0);
      gateGroup.add(legStrip);
    }

    const topBar = new THREE.Mesh(gateTopGeo, gateFrameMat);
    topBar.position.set(0, gateHeight, 0);
    const topStrip = new THREE.Mesh(gateStripTopGeo, neonMat);
    topStrip.position.set(0, gateHeight - 0.34, 0);
    gateGroup.add(topBar, topStrip);

    group.add(gateGroup);
    animatedMeshes.push({
      type: 'speedGate',
      group: gateGroup,
      material: neonMat,
      phase: g * 0.95
    });
  }

  // 10. Spinning Central Holographic Crystal Monument + Floating Neon Rings
  const monumentGroup = new THREE.Group();
  monumentGroup.position.set(0, 0, 0);

  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(5.2, 7.2, 4.6, 8),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45, metalness: 0.5 })
  );
  plinth.position.y = -0.3;
  monumentGroup.add(plinth);

  const plinthRing = new THREE.Mesh(
    new THREE.TorusGeometry(5.6, 0.25, 8, 24),
    new THREE.MeshStandardMaterial({
      color: themeCfg.accentA,
      emissive: themeCfg.accentA,
      emissiveIntensity: 1.0
    })
  );
  plinthRing.rotation.x = Math.PI / 2;
  plinthRing.position.y = 2.0;
  monumentGroup.add(plinthRing);

  const crystalBaseY = 14.0;
  const crystalPivot = new THREE.Group();
  crystalPivot.position.y = crystalBaseY;

  const crystalCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(6.0, 0),
    new THREE.MeshStandardMaterial({
      color: themeCfg.crystalCore,
      emissive: themeCfg.crystalEmissive,
      emissiveIntensity: 0.9,
      metalness: 0.35,
      roughness: 0.2
    })
  );
  crystalPivot.add(crystalCore);

  const crystalWire = new THREE.Mesh(
    new THREE.OctahedronGeometry(7.7, 0),
    new THREE.MeshBasicMaterial({
      color: themeCfg.crystalWire,
      wireframe: true,
      transparent: true,
      opacity: 0.58
    })
  );
  crystalPivot.add(crystalWire);

  monumentGroup.add(crystalPivot);
  animatedMeshes.push({
    type: 'crystal',
    pivot: crystalPivot,
    core: crystalCore,
    wire: crystalWire,
    baseY: crystalBaseY
  });

  const gyroSpecs = [
    { radius: 11.4, tube: 0.28, color: themeCfg.gyroColors[0], tiltX: 0.65, tiltZ: 0.35, speedY: 0.75, speedX: 0.45 },
    { radius: 14.4, tube: 0.24, color: themeCfg.gyroColors[1], tiltX: -0.55, tiltZ: 0.75, speedY: -0.55, speedX: -0.35 }
  ];
  for (const spec of gyroSpecs) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(spec.radius, spec.tube, 10, 48),
      new THREE.MeshStandardMaterial({
        color: spec.color,
        emissive: spec.color,
        emissiveIntensity: 0.95,
        roughness: 0.2
      })
    );
    ring.position.y = crystalBaseY;
    ring.rotation.set(spec.tiltX, 0, spec.tiltZ);
    monumentGroup.add(ring);
    animatedMeshes.push({
      type: 'gyroRing',
      mesh: ring,
      tiltX: spec.tiltX,
      tiltZ: spec.tiltZ,
      speedY: spec.speedY,
      speedX: spec.speedX
    });
  }

  group.add(monumentGroup);

  // Floating sky-circuit neon halo rings around the outer skyline
  const haloGeo = new THREE.TorusGeometry(4.2, 0.22, 8, 28);
  const haloColors = themeCfg.haloColors;
  for (let h = 0; h < 6; h++) {
    const a = (h / 6) * Math.PI * 2 + 0.25;
    const distX = (KART_TRACK.rx + 26) * Math.cos(a);
    const distZ = (KART_TRACK.rz + 22) * Math.sin(a);
    const baseY = 17 + (h % 3) * 4.5;
    const col = haloColors[h % haloColors.length];

    const halo = new THREE.Mesh(
      haloGeo,
      new THREE.MeshStandardMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 0.85,
        roughness: 0.25
      })
    );
    halo.position.set(distX, baseY, distZ);
    halo.rotation.x = Math.PI / 2 + 0.35;
    group.add(halo);

    animatedMeshes.push({
      type: 'floatingRing',
      mesh: halo,
      baseY,
      phase: h * 1.05
    });
  }

  // 10. Mario Kart Style Rainbow ? Item Boxes
  const boxGeo = new THREE.BoxGeometry(1.45, 1.45, 1.45);
  const boxWireGeo = new THREE.BoxGeometry(1.62, 1.62, 1.62);
  const boxWireMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.7 });
  const itemBoxColors = [0xf43f5e, 0xfacc15, 0x38bdf8, 0xa855f7, 0x22c55e];

  for (let i = 0; i < KART_ITEM_BOXES.length; i++) {
    const ib = KART_ITEM_BOXES[i];
    const pt = getKartTrackPoint(ib.angle);
    const tan = getKartTrackTangent(ib.angle);
    const nx = -tan.z;
    const nz = tan.x;
    const bx = pt.x + nx * ib.lane;
    const bz = pt.z + nz * ib.lane;

    const pivot = new THREE.Group();
    pivot.position.set(bx, 1.5, bz);
    const mat = new THREE.MeshStandardMaterial({
      color: itemBoxColors[i % itemBoxColors.length],
      emissive: itemBoxColors[i % itemBoxColors.length],
      emissiveIntensity: 0.75,
      transparent: true,
      opacity: 0.88,
      roughness: 0.2
    });
    const cube = new THREE.Mesh(boxGeo, mat);
    const wire = new THREE.Mesh(boxWireGeo, boxWireMat);
    pivot.add(cube, wire);
    group.add(pivot);

    animatedMeshes.push({
      type: 'itemBox',
      mesh: pivot,
      material: mat,
      baseY: 1.5,
      phase: i * 0.7
    });
  }

  // 11. Mario Kart Track Obstacles: Bumper Pylons, Oil Slicks & Launch Ramps
  const bumperBaseGeo = new THREE.CylinderGeometry(1.2, 1.45, 0.5, 16);
  const bumperBodyGeo = new THREE.CylinderGeometry(0.95, 1.15, 1.4, 16);
  const bumperCapGeo = new THREE.TorusGeometry(1.15, 0.16, 8, 18);
  const bumperBaseMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 });
  const bumperBodyMat = new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.55, roughness: 0.3 });
  const bumperCapMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 0.9 });

  const oilGeo = new THREE.CylinderGeometry(2.5, 2.5, 0.06, 20);
  const oilMat = new THREE.MeshStandardMaterial({ color: 0x1e1b4b, emissive: 0x581c87, emissiveIntensity: 0.5, roughness: 0.1, metalness: 0.85 });

  const rampGeo = new THREE.BoxGeometry(5.2, 0.55, 6.2);
  const rampMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xf59e0b, emissiveIntensity: 0.75, roughness: 0.3 });

  for (const ob of KART_OBSTACLES) {
    const pt = getKartTrackPoint(ob.angle);
    const tan = getKartTrackTangent(ob.angle);
    const nx = -tan.z;
    const nz = tan.x;
    const ox = pt.x + nx * ob.lane;
    const oz = pt.z + nz * ob.lane;
    const yaw = Math.atan2(tan.x, tan.z);

    if (ob.type === 'bumper') {
      const bg = new THREE.Group();
      bg.position.set(ox, 0, oz);
      const b1 = new THREE.Mesh(bumperBaseGeo, bumperBaseMat);
      b1.position.y = 0.25;
      const b2 = new THREE.Mesh(bumperBodyGeo, bumperBodyMat);
      b2.position.y = 1.1;
      const b3 = new THREE.Mesh(bumperCapGeo, bumperCapMat);
      b3.rotation.x = Math.PI / 2;
      b3.position.y = 1.25;
      bg.add(b1, b2, b3);
      group.add(bg);
    } else if (ob.type === 'oil') {
      const oil = new THREE.Mesh(oilGeo, oilMat);
      oil.position.set(ox, 0.04, oz);
      group.add(oil);
    } else if (ob.type === 'ramp') {
      const ramp = new THREE.Mesh(rampGeo, rampMat);
      ramp.position.set(ox, 0.45, oz);
      ramp.rotation.y = yaw;
      ramp.rotation.x = -0.22;
      group.add(ramp);
    }
  }

  return { boostPadMeshes, animatedMeshes, coinMeshes };
}

/**
 * Smoothly animates the golden turbo-star rings, cheering stadium crowd waves,
 * F1 braking-zone chevron boards, floodlight beacons, central crystal,
 * gyro/floating neon rings, speed gate pulses, overhead start lights,
 * rainbow ? item boxes, and boost pad chevrons & energy rings.
 */
export function updateKartWorld(animatedMeshes, boostPadMeshes, dt, timeSec) {
  const t = typeof timeSec === 'number' ? timeSec : 0;

  if (Array.isArray(animatedMeshes)) {
    for (let i = 0; i < animatedMeshes.length; i++) {
      const item = animatedMeshes[i];
      if (!item) continue;

      if (item.type === 'itemBox') {
        item.mesh.position.y = item.baseY + Math.sin(t * 3.2 + item.phase) * 0.28;
        item.mesh.rotation.y = t * 2.2 + item.phase;
        item.mesh.rotation.x = Math.sin(t * 1.7 + item.phase) * 0.45;
        if (item.material) {
          const hue = ((t * 0.35 + item.phase * 0.15) % 1 + 1) % 1;
          item.material.color.setHSL(hue, 0.9, 0.58);
          item.material.emissive.setHSL(hue, 0.9, 0.42);
        }
      } else if (item.type === 'coinRing') {
        const bob = Math.sin(t * 2.8 + item.phase);
        item.group.position.y = item.baseY + bob * 0.34;
        item.group.rotation.y = item.baseYaw + t * 2.1 + item.phase;
        if (item.core) {
          item.core.rotation.z = -t * 3.2;
          item.core.rotation.x = bob * 0.35;
        }
        if (item.halo) {
          const hs = 0.92 + (bob * 0.5 + 0.5) * 0.22;
          item.halo.scale.set(hs, hs, 1);
        }
      } else if (item.type === 'crowdWave') {
        for (let b = 0; b < item.buckets.length; b++) {
          const bucket = item.buckets[b];
          bucket.mesh.position.y = Math.abs(Math.sin(t * 5.2 + bucket.phase)) * 0.42;
        }
      } else if (item.type === 'brakingBoards') {
        for (let m = 0; m < item.materials.length; m++) {
          const pulse = 0.5 + 0.5 * Math.sin(t * 9.0 - m * 1.65);
          item.materials[m].emissiveIntensity = 0.35 + pulse * 1.65;
        }
      } else if (item.type === 'towerBeacons') {
        const blink = Math.sin(t * 3.6) > 0.25 ? 1.85 : 0.2;
        item.material.emissiveIntensity = blink;
      } else if (item.type === 'crystal') {
        item.pivot.position.y = item.baseY + Math.sin(t * 1.8) * 1.1;
        item.core.rotation.y = t * 0.95;
        item.core.rotation.x = Math.sin(t * 0.7) * 0.18;
        item.wire.rotation.y = -t * 0.55;
        item.wire.rotation.z = t * 0.25;
      } else if (item.type === 'gyroRing') {
        item.mesh.rotation.y = t * item.speedY;
        item.mesh.rotation.x = item.tiltX + Math.sin(t * item.speedX) * 0.35;
        item.mesh.rotation.z = item.tiltZ + Math.cos(t * item.speedX) * 0.2;
      } else if (item.type === 'floatingRing') {
        item.mesh.position.y = item.baseY + Math.sin(t * 1.4 + item.phase) * 1.4;
        item.mesh.rotation.z = t * 0.6 + item.phase;
        item.mesh.rotation.y = t * 0.35;
      } else if (item.type === 'speedGate') {
        const wave = 0.5 + 0.5 * Math.sin(t * 3.8 - item.phase);
        item.material.emissiveIntensity = 0.45 + wave * 0.95;
      } else if (item.type === 'startLights') {
        for (let j = 0; j < item.lights.length; j++) {
          const l = item.lights[j];
          const pulse = 0.5 + 0.5 * Math.sin(t * 4.5 - l.index * 0.85);
          l.material.emissiveIntensity = 0.35 + pulse * 1.15;
        }
      }
    }
  }

  if (Array.isArray(boostPadMeshes)) {
    for (let i = 0; i < boostPadMeshes.length; i++) {
      const pad = boostPadMeshes[i];
      if (!pad || !pad.userData) continue;

      const chevrons = pad.userData.chevrons;
      if (Array.isArray(chevrons)) {
        for (let c = 0; c < chevrons.length; c++) {
          const ch = chevrons[c];
          const wave = 0.5 + 0.5 * Math.sin(t * 8.5 - ch.index * 1.25);
          ch.material.emissiveIntensity = 0.45 + wave * 1.55;
          const sc = 0.94 + wave * 0.14;
          ch.group.scale.set(sc, 1, sc);
        }
      }

      const rings = pad.userData.rings;
      if (Array.isArray(rings)) {
        const padPhase = pad.userData.phase || 0;
        for (let r = 0; r < rings.length; r++) {
          const rg = rings[r];
          const progress = (t * 0.85 + rg.offset + padPhase) % 1;
          rg.mesh.position.y = 0.2 + progress * 1.65;
          const sc = 0.85 + progress * 0.35;
          rg.mesh.scale.set(sc, sc, 1);
          rg.material.opacity = (1 - progress) * 0.78;
        }
      }
    }
  }
}
