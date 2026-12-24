// Arena Tag minigame 3D world builder, animations, and physics tuning

export const TAG_TUNING = {
  normalSpeed: 12.5,
  itSpeed: 14.2,
  boostMult: 1.5,
  jumpVelocity: 14.0,
  gravity: 34
};

export const TAG_PORTALS = [
  { id: 'a', x: -22, z: 0, targetX: 22, targetZ: 0, color: 0x22d3ee },
  { id: 'b', x: 22, z: 0, targetX: -22, targetZ: 0, color: 0xf472b6 }
];

export const TAG_ORBS = [
  { id: 0, x: -18, z: -18 },
  { id: 1, x: 18, z: -18 },
  { id: 2, x: -18, z: 18 },
  { id: 3, x: 18, z: 18 }
];

const TAG_THEMES = {
  classic: {
    floorLight: '#4ade80',
    floorDark: '#22c55e',
    floorBorder: 'rgba(255, 255, 255, 0.16)',
    floorSpeckle: 'rgba(255, 255, 255, 0.08)',
    floorFallback: 0x4ade80,
    floorRoughness: 0.78,
    floorMetalness: 0.04,
    floorPattern: 'classic',
    apronColor: 0x16a34a,
    courtRingColor: 0xfef08a,
    outerRingColor: 0xffffff,
    courtSpokeColor: 0xfef9c3,
    wallBase: 0x1e293b,
    wallKick: 0x334155,
    wallAccents: [0x38bdf8, 0xf43f5e, 0xfacc15, 0xa855f7],
    beaconColors: [0x38bdf8, 0xf43f5e, 0xfacc15, 0xa855f7],
    beaconPedestal: 0x0f172a,
    beaconCap: 0xe2e8f0,
    gazeboPost: 0xf8fafc,
    gazeboTrim: 0xfbbf24,
    gazeboTrimEmissive: 0xf59e0b,
    gazeboRoof: 0x4f46e5,
    gazeboEave: 0x38bdf8,
    gazeboEaveEmissive: 0x0284c7,
    gazeboGlow: 0xfef08a,
    gazeboLight: 0xffd166,
    obstacleTint: null,
    obstacleTintStrength: 0,
    plinthColor: 0x1e293b,
    obstacleTrim: 0xf8fafc,
    ladderRung: 0xfacc15,
    trunkColor: 0x78350f,
    foliageColors: [0x15803d, 0x16a34a, 0x0d9488],
    bushColor: 0x22c55e,
    flowerColors: [0xf43f5e, 0xfacc15, 0x38bdf8, 0xec4899],
    lampGlow: 0xfde047,
    balloonColors: [0xf43f5e, 0x38bdf8, 0xfacc15, 0xa855f7, 0xec4899, 0x22c55e, 0xfb923c, 0x14b8a6]
  },
  virus: {
    floorLight: '#11221a',
    floorDark: '#0b1611',
    floorBorder: 'rgba(74, 222, 128, 0.55)',
    floorSpeckle: 'rgba(134, 239, 172, 0.25)',
    floorFallback: 0x0f1f17,
    floorRoughness: 0.45,
    floorMetalness: 0.28,
    floorPattern: 'grid',
    apronColor: 0x07100c,
    courtRingColor: 0x4ade80,
    outerRingColor: 0x22c55e,
    courtSpokeColor: 0x86efac,
    wallBase: 0x0f172a,
    wallKick: 0x14532d,
    wallAccents: [0x22c55e, 0x84cc16, 0x10b981, 0xa3e635],
    beaconColors: [0x4ade80, 0xa3e635, 0x22c55e, 0x2dd4bf],
    beaconPedestal: 0x09130f,
    beaconCap: 0x4ade80,
    gazeboPost: 0x1e293b,
    gazeboTrim: 0x4ade80,
    gazeboTrimEmissive: 0x16a34a,
    gazeboRoof: 0x14532d,
    gazeboEave: 0x84cc16,
    gazeboEaveEmissive: 0x4d7c0f,
    gazeboGlow: 0xa3e635,
    gazeboLight: 0x4ade80,
    obstacleTint: 0x15803d,
    obstacleTintStrength: 0.68,
    plinthColor: 0x09130f,
    obstacleTrim: 0x4ade80,
    ladderRung: 0xa3e635,
    trunkColor: 0x1e293b,
    foliageColors: [0x22c55e, 0x84cc16, 0x10b981],
    bushColor: 0x4ade80,
    flowerColors: [0xa3e635, 0x4ade80, 0x2dd4bf, 0xfef08a],
    lampGlow: 0x4ade80,
    balloonColors: [0x22c55e, 0x84cc16, 0x10b981, 0x4ade80, 0x2dd4bf, 0xa3e635, 0x16a34a, 0x06b6d4]
  },
  glacier: {
    floorLight: '#e0f2fe',
    floorDark: '#bae6fd',
    floorBorder: 'rgba(255, 255, 255, 0.72)',
    floorSpeckle: 'rgba(255, 255, 255, 0.45)',
    floorFallback: 0xbae6fd,
    floorRoughness: 0.22,
    floorMetalness: 0.16,
    floorPattern: 'ice',
    apronColor: 0xe0f2fe,
    courtRingColor: 0xffffff,
    outerRingColor: 0x38bdf8,
    courtSpokeColor: 0xe0f2fe,
    wallBase: 0x334155,
    wallKick: 0x7dd3fc,
    wallAccents: [0x38bdf8, 0xe0f2fe, 0x22d3ee, 0x818cf8],
    beaconColors: [0x67e8f9, 0xe0f2fe, 0x38bdf8, 0xa5f3fc],
    beaconPedestal: 0x1e3a5f,
    beaconCap: 0xf8fafc,
    gazeboPost: 0xf0f9ff,
    gazeboTrim: 0x67e8f9,
    gazeboTrimEmissive: 0x0ea5e9,
    gazeboRoof: 0x0284c7,
    gazeboEave: 0xbae6fd,
    gazeboEaveEmissive: 0x38bdf8,
    gazeboGlow: 0xe0f2fe,
    gazeboLight: 0x7dd3fc,
    obstacleTint: 0x7dd3fc,
    obstacleTintStrength: 0.65,
    plinthColor: 0x1e3a5f,
    obstacleTrim: 0xf0f9ff,
    ladderRung: 0x67e8f9,
    trunkColor: 0x64748b,
    foliageColors: [0xf8fafc, 0xe0f2fe, 0xbae6fd],
    bushColor: 0xe0f2fe,
    flowerColors: [0x38bdf8, 0x67e8f9, 0xffffff, 0x818cf8],
    lampGlow: 0x67e8f9,
    balloonColors: [0x38bdf8, 0xe0f2fe, 0x67e8f9, 0x818cf8, 0xbae6fd, 0x22d3ee, 0xf8fafc, 0x0ea5e9]
  },
  volcano: {
    floorLight: '#29201e',
    floorDark: '#1a1412',
    floorBorder: 'rgba(249, 115, 22, 0.52)',
    floorSpeckle: 'rgba(251, 146, 60, 0.35)',
    floorFallback: 0x1f1715,
    floorRoughness: 0.84,
    floorMetalness: 0.14,
    floorPattern: 'lava',
    apronColor: 0x160c09,
    courtRingColor: 0xfb923c,
    outerRingColor: 0xef4444,
    courtSpokeColor: 0xfdba74,
    wallBase: 0x1c1917,
    wallKick: 0x431407,
    wallAccents: [0xf97316, 0xef4444, 0xfacc15, 0xea580c],
    beaconColors: [0xf97316, 0xef4444, 0xfbbf24, 0xff5500],
    beaconPedestal: 0x140c0a,
    beaconCap: 0x7c2d12,
    gazeboPost: 0x292524,
    gazeboTrim: 0xf97316,
    gazeboTrimEmissive: 0xea580c,
    gazeboRoof: 0x7f1d1d,
    gazeboEave: 0xfb923c,
    gazeboEaveEmissive: 0xdc2626,
    gazeboGlow: 0xfde047,
    gazeboLight: 0xfb923c,
    obstacleTint: 0x7c2d12,
    obstacleTintStrength: 0.62,
    plinthColor: 0x140c0a,
    obstacleTrim: 0xfb923c,
    ladderRung: 0xf97316,
    trunkColor: 0x292524,
    foliageColors: [0x991b1b, 0xc2410c, 0xd97706],
    bushColor: 0x7c2d12,
    flowerColors: [0xf97316, 0xfacc15, 0xef4444, 0xfb923c],
    lampGlow: 0xfb923c,
    balloonColors: [0xf97316, 0xef4444, 0xfacc15, 0xea580c, 0xfb923c, 0xdc2626, 0xfbbf24, 0xb91c1c]
  },
  cyber: {
    floorLight: '#140c2e',
    floorDark: '#0b061d',
    floorBorder: 'rgba(34, 211, 238, 0.65)',
    floorSpeckle: 'rgba(232, 121, 249, 0.35)',
    floorFallback: 0x100826,
    floorRoughness: 0.34,
    floorMetalness: 0.38,
    floorPattern: 'grid',
    apronColor: 0x070414,
    courtRingColor: 0x22d3ee,
    outerRingColor: 0xe879f9,
    courtSpokeColor: 0xa855f7,
    wallBase: 0x0f0724,
    wallKick: 0x3b0764,
    wallAccents: [0x22d3ee, 0xe879f9, 0xa855f7, 0x38bdf8],
    beaconColors: [0x22d3ee, 0xe879f9, 0xa855f7, 0xf472b6],
    beaconPedestal: 0x090418,
    beaconCap: 0x22d3ee,
    gazeboPost: 0x1e1b4b,
    gazeboTrim: 0xe879f9,
    gazeboTrimEmissive: 0xc026d3,
    gazeboRoof: 0x4c1d95,
    gazeboEave: 0x22d3ee,
    gazeboEaveEmissive: 0x0891b2,
    gazeboGlow: 0x67e8f9,
    gazeboLight: 0xe879f9,
    obstacleTint: 0x6d28d9,
    obstacleTintStrength: 0.65,
    plinthColor: 0x090418,
    obstacleTrim: 0x22d3ee,
    ladderRung: 0xe879f9,
    trunkColor: 0x1e1b4b,
    foliageColors: [0xa855f7, 0x06b6d4, 0xd946ef],
    bushColor: 0x7e22ce,
    flowerColors: [0x22d3ee, 0xe879f9, 0xf472b6, 0x818cf8],
    lampGlow: 0x22d3ee,
    balloonColors: [0x22d3ee, 0xe879f9, 0xa855f7, 0x38bdf8, 0xf472b6, 0x818cf8, 0x06b6d4, 0xc026d3]
  },
  candy: {
    floorLight: '#fbcfe8',
    floorDark: '#a7f3d0',
    floorBorder: 'rgba(255, 255, 255, 0.72)',
    floorSpeckle: 'rgba(244, 114, 182, 0.35)',
    floorFallback: 0xfbcfe8,
    floorRoughness: 0.42,
    floorMetalness: 0.05,
    floorPattern: 'classic',
    apronColor: 0xf9a8d4,
    courtRingColor: 0xffffff,
    outerRingColor: 0xfef08a,
    courtSpokeColor: 0xfce7f3,
    wallBase: 0xfdf2f8,
    wallKick: 0xf472b6,
    wallAccents: [0xf472b6, 0x34d399, 0xfde047, 0xc084fc],
    beaconColors: [0xf472b6, 0x34d399, 0xfde047, 0xc084fc],
    beaconPedestal: 0xfce7f3,
    beaconCap: 0xf472b6,
    gazeboPost: 0xffffff,
    gazeboTrim: 0xf472b6,
    gazeboTrimEmissive: 0xec4899,
    gazeboRoof: 0xec4899,
    gazeboEave: 0x6ee7b7,
    gazeboEaveEmissive: 0x10b981,
    gazeboGlow: 0xfef08a,
    gazeboLight: 0xf9a8d4,
    obstacleTint: 0xf472b6,
    obstacleTintStrength: 0.52,
    plinthColor: 0xfbcfe8,
    obstacleTrim: 0xffffff,
    ladderRung: 0xfde047,
    trunkColor: 0xd97706,
    foliageColors: [0xf472b6, 0x6ee7b7, 0xc084fc],
    bushColor: 0xf9a8d4,
    flowerColors: [0xfde047, 0x38bdf8, 0xf43f5e, 0x34d399],
    lampGlow: 0xfef08a,
    balloonColors: [0xf472b6, 0x6ee7b7, 0xfde047, 0xc084fc, 0x38bdf8, 0xfb7185, 0xa7f3d0, 0xf9a8d4]
  },
  desert: {
    floorLight: '#fcd34d',
    floorDark: '#f59e0b',
    floorBorder: 'rgba(255, 251, 235, 0.32)',
    floorSpeckle: 'rgba(180, 83, 9, 0.16)',
    floorFallback: 0xfbbf24,
    floorRoughness: 0.9,
    floorMetalness: 0.04,
    floorPattern: 'classic',
    apronColor: 0xd97706,
    courtRingColor: 0xfef3c7,
    outerRingColor: 0x2dd4bf,
    courtSpokeColor: 0xfde68a,
    wallBase: 0x92400e,
    wallKick: 0xb45309,
    wallAccents: [0xfbbf24, 0x14b8a6, 0xf97316, 0xfde047],
    beaconColors: [0xfbbf24, 0x2dd4bf, 0xf97316, 0xfde047],
    beaconPedestal: 0x78350f,
    beaconCap: 0xfde68a,
    gazeboPost: 0xfef3c7,
    gazeboTrim: 0xf59e0b,
    gazeboTrimEmissive: 0xd97706,
    gazeboRoof: 0xb45309,
    gazeboEave: 0x14b8a6,
    gazeboEaveEmissive: 0x0d9488,
    gazeboGlow: 0xfef08a,
    gazeboLight: 0xfbbf24,
    obstacleTint: 0xd97706,
    obstacleTintStrength: 0.58,
    plinthColor: 0x78350f,
    obstacleTrim: 0xfef3c7,
    ladderRung: 0x2dd4bf,
    trunkColor: 0x78350f,
    foliageColors: [0x65a30d, 0x15803d, 0x0f766e],
    bushColor: 0x4d7c0f,
    flowerColors: [0xf97316, 0xfde047, 0x14b8a6, 0xf43f5e],
    lampGlow: 0xfde047,
    balloonColors: [0xfbbf24, 0x14b8a6, 0xf97316, 0xfde047, 0xd97706, 0x2dd4bf, 0xfb923c, 0xeab308]
  },
  moon: {
    floorLight: '#64748b',
    floorDark: '#475569',
    floorBorder: 'rgba(148, 163, 184, 0.3)',
    floorSpeckle: 'rgba(30, 41, 59, 0.32)',
    floorFallback: 0x475569,
    floorRoughness: 0.88,
    floorMetalness: 0.12,
    floorPattern: 'crater',
    apronColor: 0x334155,
    courtRingColor: 0x38bdf8,
    outerRingColor: 0xe2e8f0,
    courtSpokeColor: 0x7dd3fc,
    wallBase: 0x1e293b,
    wallKick: 0x475569,
    wallAccents: [0x38bdf8, 0x60a5fa, 0xe2e8f0, 0x22d3ee],
    beaconColors: [0x38bdf8, 0x60a5fa, 0x22d3ee, 0x93c5fd],
    beaconPedestal: 0x0f172a,
    beaconCap: 0xcbd5e1,
    gazeboPost: 0xe2e8f0,
    gazeboTrim: 0x38bdf8,
    gazeboTrimEmissive: 0x0284c7,
    gazeboRoof: 0x1e3a8a,
    gazeboEave: 0x60a5fa,
    gazeboEaveEmissive: 0x2563eb,
    gazeboGlow: 0xbae6fd,
    gazeboLight: 0x60a5fa,
    obstacleTint: 0x64748b,
    obstacleTintStrength: 0.62,
    plinthColor: 0x0f172a,
    obstacleTrim: 0x93c5fd,
    ladderRung: 0x38bdf8,
    trunkColor: 0x475569,
    foliageColors: [0x94a3b8, 0x38bdf8, 0xcbd5e1],
    bushColor: 0x64748b,
    flowerColors: [0x38bdf8, 0x67e8f9, 0xe2e8f0, 0x60a5fa],
    lampGlow: 0x7dd3fc,
    balloonColors: [0x38bdf8, 0x60a5fa, 0xe2e8f0, 0x22d3ee, 0x93c5fd, 0x818cf8, 0xcbd5e1, 0x0ea5e9]
  },
  bamboo: {
    floorLight: '#166534',
    floorDark: '#14532d',
    floorBorder: 'rgba(134, 239, 172, 0.28)',
    floorSpeckle: 'rgba(74, 222, 128, 0.16)',
    floorFallback: 0x14532d,
    floorRoughness: 0.76,
    floorMetalness: 0.06,
    floorPattern: 'classic',
    apronColor: 0x052e16,
    courtRingColor: 0x6ee7b7,
    outerRingColor: 0xfde047,
    courtSpokeColor: 0xa7f3d0,
    wallBase: 0x064e3b,
    wallKick: 0x065f46,
    wallAccents: [0x10b981, 0x34d399, 0xfbbf24, 0x84cc16],
    beaconColors: [0x10b981, 0x34d399, 0xfbbf24, 0x6ee7b7],
    beaconPedestal: 0x022c22,
    beaconCap: 0xa7f3d0,
    gazeboPost: 0x047857,
    gazeboTrim: 0xfbbf24,
    gazeboTrimEmissive: 0xd97706,
    gazeboRoof: 0x065f46,
    gazeboEave: 0x34d399,
    gazeboEaveEmissive: 0x059669,
    gazeboGlow: 0xfef08a,
    gazeboLight: 0x6ee7b7,
    obstacleTint: 0x059669,
    obstacleTintStrength: 0.62,
    plinthColor: 0x022c22,
    obstacleTrim: 0x6ee7b7,
    ladderRung: 0xfbbf24,
    trunkColor: 0x4d7c0f,
    foliageColors: [0x059669, 0x10b981, 0x15803d],
    bushColor: 0x047857,
    flowerColors: [0xfbbf24, 0xf472b6, 0x6ee7b7, 0xfef08a],
    lampGlow: 0xfde047,
    balloonColors: [0x10b981, 0x34d399, 0xfbbf24, 0x6ee7b7, 0x84cc16, 0x059669, 0xf472b6, 0x2dd4bf]
  },
  sky: {
    floorLight: '#f8fafc',
    floorDark: '#bae6fd',
    floorBorder: 'rgba(56, 189, 248, 0.35)',
    floorSpeckle: 'rgba(255, 255, 255, 0.5)',
    floorFallback: 0xe0f2fe,
    floorRoughness: 0.45,
    floorMetalness: 0.1,
    floorPattern: 'ice',
    apronColor: 0xe0f2fe,
    courtRingColor: 0x38bdf8,
    outerRingColor: 0xfbbf24,
    courtSpokeColor: 0xffffff,
    wallBase: 0xe2e8f0,
    wallKick: 0x7dd3fc,
    wallAccents: [0x38bdf8, 0x0ea5e9, 0xfbbf24, 0x818cf8],
    beaconColors: [0x38bdf8, 0xfbbf24, 0x60a5fa, 0x7dd3fc],
    beaconPedestal: 0xcbd5e1,
    beaconCap: 0xffffff,
    gazeboPost: 0xffffff,
    gazeboTrim: 0xfbbf24,
    gazeboTrimEmissive: 0xf59e0b,
    gazeboRoof: 0x0ea5e9,
    gazeboEave: 0x7dd3fc,
    gazeboEaveEmissive: 0x0284c7,
    gazeboGlow: 0xfef08a,
    gazeboLight: 0xbae6fd,
    obstacleTint: 0x38bdf8,
    obstacleTintStrength: 0.55,
    plinthColor: 0x94a3b8,
    obstacleTrim: 0xffffff,
    ladderRung: 0xfbbf24,
    trunkColor: 0xcbd5e1,
    foliageColors: [0xffffff, 0xe0f2fe, 0x7dd3fc],
    bushColor: 0xf0f9ff,
    flowerColors: [0x38bdf8, 0xfbbf24, 0xf472b6, 0xffffff],
    lampGlow: 0xfef08a,
    balloonColors: [0x38bdf8, 0xffffff, 0xfbbf24, 0x60a5fa, 0x7dd3fc, 0x818cf8, 0xf472b6, 0xbae6fd]
  }
};

function createCheckeredTurfTexture(THREE, palette) {
  if (typeof document === 'undefined') return null;

  const size = 256;
  const half = size / 2;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Theme-driven checkerboard tiles
  ctx.fillStyle = palette.floorLight;
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = palette.floorDark;
  ctx.fillRect(0, 0, half, half);
  ctx.fillRect(half, half, half, half);

  // Subtle inner tile border for crisp plaza definition
  ctx.strokeStyle = palette.floorBorder;
  ctx.lineWidth = palette.floorPattern === 'grid' ? 6 : 4;
  ctx.strokeRect(2, 2, half - 4, half - 4);
  ctx.strokeRect(half + 2, 2, half - 4, half - 4);
  ctx.strokeRect(2, half + 2, half - 4, half - 4);
  ctx.strokeRect(half + 2, half + 2, half - 4, half - 4);

  if (palette.floorPattern === 'grid') {
    // Crisp glowing neon/bio-lab sub-grid crosshairs
    ctx.strokeStyle = palette.floorSpeckle;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(half * 0.5, 0);
    ctx.lineTo(half * 0.5, size);
    ctx.moveTo(half * 1.5, 0);
    ctx.lineTo(half * 1.5, size);
    ctx.moveTo(0, half * 0.5);
    ctx.lineTo(size, half * 0.5);
    ctx.moveTo(0, half * 1.5);
    ctx.lineTo(size, half * 1.5);
    ctx.stroke();
  } else if (palette.floorPattern === 'lava') {
    // Glowing molten magma cracks across dark obsidian tiles
    ctx.strokeStyle = 'rgba(249, 115, 22, 0.78)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(14, 18);
    ctx.lineTo(68, 54);
    ctx.lineTo(118, 112);
    ctx.lineTo(188, 140);
    ctx.lineTo(242, 238);
    ctx.moveTo(68, 54);
    ctx.lineTo(142, 34);
    ctx.moveTo(118, 112);
    ctx.lineTo(52, 188);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(253, 224, 71, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  } else if (palette.floorPattern === 'crater') {
    // Lunar crater rings stamped onto regolith tiles
    const craters = [
      [54, 62, 22],
      [190, 74, 16],
      [82, 196, 18],
      [196, 184, 24]
    ];
    for (const [cx, cy, cr] of craters) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.24)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
  } else if (palette.floorPattern === 'ice') {
    // Diagonal crystalline frost sheen facets
    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(half, 0);
    ctx.lineTo(0, half);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(half, half);
    ctx.lineTo(size, half);
    ctx.lineTo(half, size);
    ctx.closePath();
    ctx.fill();
  }

  // Light playful surface speckle dots
  ctx.fillStyle = palette.floorSpeckle;
  for (let i = 0; i < 48; i++) {
    const px = (i * 53) % size;
    const py = (i * 97) % size;
    ctx.fillRect(px, py, 3, 3);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(7, 7);
  if ('colorSpace' in texture && THREE.SRGBColorSpace) {
    texture.colorSpace = THREE.SRGBColorSpace;
  }
  return texture;
}

function buildPlazaFloor(THREE, group, halfSize, palette) {
  const fullSize = halfSize * 2;

  // Outer ground apron around the arena so perimeter trees & bushes sit on ground
  const apronMat = new THREE.MeshStandardMaterial({
    color: palette.apronColor,
    roughness: Math.min(0.95, palette.floorRoughness + 0.14),
    metalness: palette.floorMetalness * 0.5
  });
  const apron = new THREE.Mesh(
    new THREE.BoxGeometry(fullSize + 32, 1.6, fullSize + 32),
    apronMat
  );
  apron.position.y = -1.25;
  apron.receiveShadow = true;
  group.add(apron);

  // Main checkered themed plaza
  const turfTex = createCheckeredTurfTexture(THREE, palette);
  const floorMat = turfTex
    ? new THREE.MeshStandardMaterial({
        map: turfTex,
        roughness: palette.floorRoughness,
        metalness: palette.floorMetalness
      })
    : new THREE.MeshStandardMaterial({
        color: palette.floorFallback,
        roughness: palette.floorRoughness,
        metalness: palette.floorMetalness
      });

  const floor = new THREE.Mesh(new THREE.BoxGeometry(fullSize, 2, fullSize), floorMat);
  floor.position.y = -1;
  floor.receiveShadow = true;
  group.add(floor);

  // Crisp court markings around center gazebo & jump pad ring
  const ringMat = new THREE.MeshBasicMaterial({
    color: palette.courtRingColor,
    transparent: true,
    opacity: 0.6,
    side: THREE.DoubleSide
  });
  const centerRing = new THREE.Mesh(new THREE.RingGeometry(7.6, 8.2, 40), ringMat);
  centerRing.rotation.x = -Math.PI / 2;
  centerRing.position.y = 0.025;
  group.add(centerRing);

  const outerRingMat = new THREE.MeshBasicMaterial({
    color: palette.outerRingColor,
    transparent: true,
    opacity: 0.34,
    side: THREE.DoubleSide
  });
  const outerRing = new THREE.Mesh(new THREE.RingGeometry(19.6, 20.1, 48), outerRingMat);
  outerRing.rotation.x = -Math.PI / 2;
  outerRing.position.y = 0.02;
  group.add(outerRing);

  // Subtle glowing radial court spokes & portal approach strips
  const spokeGeo = new THREE.PlaneGeometry(0.45, 7.2);
  const spokeMat = new THREE.MeshBasicMaterial({
    color: palette.courtSpokeColor,
    transparent: true,
    opacity: 0.32,
    side: THREE.DoubleSide
  });
  const spokeAngles = [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2];
  for (const ang of spokeAngles) {
    const spoke = new THREE.Mesh(spokeGeo, spokeMat);
    spoke.rotation.x = -Math.PI / 2;
    spoke.rotation.z = ang;
    spoke.position.set(Math.sin(ang) * 11.8, 0.022, Math.cos(ang) * 11.8);
    group.add(spoke);
  }

  // Color-coded glowing approach lanes for the two linked portals
  const laneGeo = new THREE.PlaneGeometry(4.2, 1.35);
  for (const portal of TAG_PORTALS) {
    const laneMat = new THREE.MeshBasicMaterial({
      color: portal.color,
      transparent: true,
      opacity: 0.38,
      side: THREE.DoubleSide
    });
    const lane = new THREE.Mesh(laneGeo, laneMat);
    lane.rotation.x = -Math.PI / 2;
    lane.position.set(portal.x - Math.sign(portal.x) * 2.4, 0.026, portal.z);
    group.add(lane);
  }
}

function buildPerimeterWallsAndBeacons(THREE, group, halfSize, animatedMeshes, palette) {
  const fullSize = halfSize * 2;
  const wallH = 3.2;
  const wallThick = 1.1;

  const baseWallMat = new THREE.MeshStandardMaterial({ color: palette.wallBase, roughness: 0.5 });
  const kickMat = new THREE.MeshStandardMaterial({ color: palette.wallKick, roughness: 0.6 });
  const accentColors = palette.wallAccents;
  const accentMats = accentColors.map(
    (c) =>
      new THREE.MeshStandardMaterial({
        color: c,
        emissive: c,
        emissiveIntensity: 0.4,
        roughness: 0.35
      })
  );

  // Four perimeter walls with colorful segmented top rails and inner panels
  const sides = [
    { x: 0, z: -halfSize - wallThick / 2, len: fullSize + 2, rotY: 0, matIdx: 0 },
    { x: 0, z: halfSize + wallThick / 2, len: fullSize + 2, rotY: Math.PI, matIdx: 1 },
    { x: -halfSize - wallThick / 2, z: 0, len: fullSize + 2, rotY: Math.PI / 2, matIdx: 2 },
    { x: halfSize + wallThick / 2, z: 0, len: fullSize + 2, rotY: -Math.PI / 2, matIdx: 3 }
  ];

  const railGeo = new THREE.BoxGeometry(fullSize + 2.2, 0.36, wallThick + 0.24);
  const kickGeo = new THREE.BoxGeometry(fullSize + 1.8, 0.45, wallThick + 0.16);
  const wallGeo = new THREE.BoxGeometry(fullSize + 2, wallH, wallThick);
  const panelGeo = new THREE.BoxGeometry(4.2, 1.35, 0.18);

  for (const side of sides) {
    const wallGroup = new THREE.Group();
    wallGroup.position.set(side.x, 0, side.z);
    wallGroup.rotation.y = side.rotY;

    const wall = new THREE.Mesh(wallGeo, baseWallMat);
    wall.position.y = wallH / 2;
    wall.castShadow = true;
    wall.receiveShadow = true;
    wallGroup.add(wall);

    const kick = new THREE.Mesh(kickGeo, kickMat);
    kick.position.y = 0.22;
    wallGroup.add(kick);

    const topRail = new THREE.Mesh(railGeo, accentMats[side.matIdx]);
    topRail.position.y = wallH + 0.16;
    wallGroup.add(topRail);

    // Colorful inner wall banners/panels
    for (let i = -3; i <= 3; i++) {
      const panelMat = accentMats[(Math.abs(i) + side.matIdx) % accentMats.length];
      const panel = new THREE.Mesh(panelGeo, panelMat);
      panel.position.set(i * 7.2, 1.65, wallThick / 2 + 0.05);
      wallGroup.add(panel);
    }

    group.add(wallGroup);
  }

  // Four glowing corner beacons
  const cornerOffset = halfSize + 0.65;
  const bCols = palette.beaconColors;
  const corners = [
    { x: -cornerOffset, z: -cornerOffset, color: bCols[0], phase: 0 },
    { x: cornerOffset, z: -cornerOffset, color: bCols[1], phase: Math.PI * 0.5 },
    { x: cornerOffset, z: cornerOffset, color: bCols[2], phase: Math.PI },
    { x: -cornerOffset, z: cornerOffset, color: bCols[3], phase: Math.PI * 1.5 }
  ];

  const baseGeo = new THREE.CylinderGeometry(1.35, 1.6, 4.2, 8);
  const capGeo = new THREE.CylinderGeometry(1.5, 1.35, 0.4, 8);
  const orbGeo = new THREE.OctahedronGeometry(0.95, 0);
  const haloGeo = new THREE.TorusGeometry(1.35, 0.12, 8, 20);
  const beamGeo = new THREE.CylinderGeometry(0.35, 1.15, 7.5, 10, 1, true);
  const pedestalMat = new THREE.MeshStandardMaterial({ color: palette.beaconPedestal, roughness: 0.4 });
  const capMat = new THREE.MeshStandardMaterial({ color: palette.beaconCap, roughness: 0.35 });

  for (const c of corners) {
    const beaconGroup = new THREE.Group();
    beaconGroup.position.set(c.x, 0, c.z);

    const base = new THREE.Mesh(baseGeo, pedestalMat);
    base.position.y = 2.1;
    base.castShadow = true;
    beaconGroup.add(base);

    const cap = new THREE.Mesh(capGeo, capMat);
    cap.position.y = 4.3;
    beaconGroup.add(cap);

    const orbMat = new THREE.MeshStandardMaterial({
      color: c.color,
      emissive: c.color,
      emissiveIntensity: 0.95,
      roughness: 0.2,
      metalness: 0.25
    });
    const orb = new THREE.Mesh(orbGeo, orbMat);
    orb.position.y = 5.8;
    beaconGroup.add(orb);

    const haloMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: c.color,
      emissiveIntensity: 0.8,
      roughness: 0.2
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.position.y = 5.8;
    halo.rotation.x = Math.PI / 2.4;
    beaconGroup.add(halo);

    const beamMat = new THREE.MeshBasicMaterial({
      color: c.color,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.y = 8.1;
    beaconGroup.add(beam);

    group.add(beaconGroup);

    animatedMeshes.push({
      type: 'beaconOrb',
      mesh: orb,
      baseY: 5.8,
      phase: c.phase
    });
    animatedMeshes.push({
      type: 'beaconRing',
      mesh: halo,
      baseY: 5.8,
      phase: c.phase
    });
  }
}

function addLadderAccent(THREE, parent, x, z, height, rotY, railMat, rungMat) {
  const ladder = new THREE.Group();
  ladder.position.set(x, 0, z);
  ladder.rotation.y = rotY;

  const railGeo = new THREE.BoxGeometry(0.12, height - 0.15, 0.12);
  const leftRail = new THREE.Mesh(railGeo, railMat);
  leftRail.position.set(-0.42, height / 2, 0.08);
  const rightRail = new THREE.Mesh(railGeo, railMat);
  rightRail.position.set(0.42, height / 2, 0.08);
  ladder.add(leftRail, rightRail);

  const rungGeo = new THREE.BoxGeometry(0.84, 0.1, 0.1);
  const rungCount = Math.max(3, Math.floor(height / 0.65));
  for (let i = 0; i < rungCount; i++) {
    const rung = new THREE.Mesh(rungGeo, rungMat);
    rung.position.set(0, 0.4 + i * ((height - 0.7) / Math.max(1, rungCount - 1)), 0.09);
    ladder.add(rung);
  }

  parent.add(ladder);
}

function addRampAccent(THREE, parent, x, z, width, height, depth, rotY, mat) {
  // Purely visual low-profile ramp accent tucked against a block face
  const rampGroup = new THREE.Group();
  rampGroup.position.set(x, 0, z);
  rampGroup.rotation.y = rotY;

  const steps = 4;
  for (let i = 0; i < steps; i++) {
    const frac = (i + 1) / steps;
    const stepH = height * frac * 0.65;
    const stepD = depth / steps;
    const step = new THREE.Mesh(new THREE.BoxGeometry(width, stepH, stepD), mat);
    step.position.set(0, stepH / 2, (steps - 1 - i) * stepD + stepD / 2);
    rampGroup.add(step);
  }

  parent.add(rampGroup);
}

function addFestiveStringStrand(THREE, parent, ax, az, bx, bz, topY, sag, bulbCount, bulbGeo, wireMat, bulbMats, phaseOffset, animatedMeshes) {
  const dx = bx - ax;
  const dz = bz - az;
  const segments = bulbCount + 1;

  for (let i = 0; i < segments; i++) {
    const t0 = i / segments;
    const t1 = (i + 1) / segments;
    const x0 = ax + dx * t0;
    const z0 = az + dz * t0;
    const y0 = topY - Math.sin(t0 * Math.PI) * sag;
    const x1 = ax + dx * t1;
    const z1 = az + dz * t1;
    const y1 = topY - Math.sin(t1 * Math.PI) * sag;

    const segLen = Math.hypot(x1 - x0, y1 - y0, z1 - z0);
    const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, segLen, 4), wireMat);
    wire.position.set((x0 + x1) * 0.5, (y0 + y1) * 0.5, (z0 + z1) * 0.5);
    wire.lookAt(x1, y1, z1);
    wire.rotateX(Math.PI / 2);
    parent.add(wire);

    if (i < bulbCount) {
      const matIdx = (i + phaseOffset) % bulbMats.length;
      const bulb = new THREE.Mesh(bulbGeo, bulbMats[matIdx]);
      bulb.position.set(x1, y1 - 0.14, z1);
      parent.add(bulb);

      animatedMeshes.push({
        type: 'festiveBulb',
        mesh: bulb,
        phase: (i * 0.85) + phaseOffset * 1.1
      });
    }
  }
}

function buildCentralGazebo(THREE, group, ob, animatedMeshes, palette) {
  const topY = ob.y + ob.h / 2;
  const halfW = ob.w / 2;
  const halfD = ob.d / 2;
  const postH = 4.2;

  const gazebo = new THREE.Group();
  gazebo.position.set(ob.x, topY, ob.z);

  const postMat = new THREE.MeshStandardMaterial({ color: palette.gazeboPost, roughness: 0.35 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: palette.gazeboTrim,
    emissive: palette.gazeboTrimEmissive,
    emissiveIntensity: 0.5,
    metalness: 0.45,
    roughness: 0.25
  });
  const roofMat = new THREE.MeshStandardMaterial({
    color: palette.gazeboRoof,
    roughness: 0.32
  });
  const roofTrimMat = new THREE.MeshStandardMaterial({
    color: palette.gazeboEave,
    emissive: palette.gazeboEaveEmissive,
    emissiveIntensity: 0.55,
    roughness: 0.28
  });
  const columnGlowMat = new THREE.MeshStandardMaterial({
    color: palette.gazeboGlow,
    emissive: palette.gazeboGlow,
    emissiveIntensity: 0.9,
    roughness: 0.2
  });

  // 4 slender corner columns (leaving wide open entrances on all 4 sides)
  const postGeo = new THREE.CylinderGeometry(0.24, 0.28, postH, 10);
  const collarGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.24, 10);
  const glowBandGeo = new THREE.CylinderGeometry(0.29, 0.29, 0.18, 10);
  const insetX = halfW - 0.55;
  const insetZ = halfD - 0.55;

  const postCoords = [
    [-insetX, -insetZ],
    [insetX, -insetZ],
    [insetX, insetZ],
    [-insetX, insetZ]
  ];
  for (const [px, pz] of postCoords) {
    const post = new THREE.Mesh(postGeo, postMat);
    post.position.set(px, postH / 2, pz);
    post.castShadow = true;
    gazebo.add(post);

    const baseCollar = new THREE.Mesh(collarGeo, goldMat);
    baseCollar.position.set(px, 0.12, pz);
    gazebo.add(baseCollar);

    const midBand = new THREE.Mesh(glowBandGeo, columnGlowMat);
    midBand.position.set(px, postH * 0.52, pz);
    gazebo.add(midBand);

    const topCollar = new THREE.Mesh(collarGeo, goldMat);
    topCollar.position.set(px, postH - 0.12, pz);
    gazebo.add(topCollar);
  }

  // Gazebo roof eave trim + warm under-canopy glow + pyramidal canopy
  const eave = new THREE.Mesh(new THREE.BoxGeometry(ob.w + 0.9, 0.36, ob.d + 0.9), roofTrimMat);
  eave.position.y = postH + 0.18;
  gazebo.add(eave);

  const goldTrim = new THREE.Mesh(new THREE.BoxGeometry(ob.w + 1.04, 0.12, ob.d + 1.04), goldMat);
  goldTrim.position.y = postH + 0.38;
  gazebo.add(goldTrim);

  const ceilingGlowMat = new THREE.MeshBasicMaterial({
    color: palette.gazeboGlow,
    transparent: true,
    opacity: 0.45,
    side: THREE.DoubleSide
  });
  const ceilingGlow = new THREE.Mesh(new THREE.CircleGeometry(ob.w * 0.46, 20), ceilingGlowMat);
  ceilingGlow.rotation.x = Math.PI / 2;
  ceilingGlow.position.y = postH - 0.01;
  gazebo.add(ceilingGlow);

  // Single lightweight non-shadow warm PointLight for vibrant festive gazebo illumination
  if (THREE.PointLight) {
    const gazeboLight = new THREE.PointLight(palette.gazeboLight, 2.2, 18, 2);
    gazeboLight.position.set(0, postH - 0.45, 0);
    gazebo.add(gazeboLight);
  }

  const canopy = new THREE.Mesh(new THREE.ConeGeometry(ob.w * 0.78, 2.5, 4), roofMat);
  canopy.position.y = postH + 1.6;
  canopy.rotation.y = Math.PI / 4;
  canopy.castShadow = true;
  gazebo.add(canopy);

  const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.35, 0.5, 8), goldMat);
  finial.position.y = postH + 2.95;
  gazebo.add(finial);

  // Draped festive string lights around all 4 sides + crisscross under the canopy
  const wireMat = new THREE.MeshBasicMaterial({ color: palette.wallBase });
  const bulbGeo = new THREE.SphereGeometry(0.13, 6, 6);
  const festiveColors = [...palette.wallAccents, palette.gazeboGlow];
  const bulbMats = festiveColors.map(
    (c) =>
      new THREE.MeshBasicMaterial({
        color: c
      })
  );

  for (let i = 0; i < 4; i++) {
    const [ax, az] = postCoords[i];
    const [bx, bz] = postCoords[(i + 1) % 4];
    addFestiveStringStrand(
      THREE,
      gazebo,
      ax,
      az,
      bx,
      bz,
      postH - 0.16,
      0.58,
      5,
      bulbGeo,
      wireMat,
      bulbMats,
      i * 2,
      animatedMeshes
    );
  }
  // Diagonal interior fairy light strands
  addFestiveStringStrand(
    THREE,
    gazebo,
    postCoords[0][0],
    postCoords[0][1],
    postCoords[2][0],
    postCoords[2][1],
    postH - 0.14,
    0.42,
    5,
    bulbGeo,
    wireMat,
    bulbMats,
    1,
    animatedMeshes
  );
  addFestiveStringStrand(
    THREE,
    gazebo,
    postCoords[1][0],
    postCoords[1][1],
    postCoords[3][0],
    postCoords[3][1],
    postH - 0.14,
    0.42,
    5,
    bulbGeo,
    wireMat,
    bulbMats,
    3,
    animatedMeshes
  );

  // 4 hanging glowing festive lanterns suspended from the outer gazebo eaves
  const lanternCapGeo = new THREE.CylinderGeometry(0.16, 0.24, 0.14, 8);
  const lanternBodyGeo = new THREE.CylinderGeometry(0.24, 0.2, 0.46, 8);
  const lanternCordGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.48, 5);
  const lanternHaloGeo = new THREE.SphereGeometry(0.55, 8, 8);
  const lanternCapMat = new THREE.MeshStandardMaterial({ color: palette.beaconPedestal, roughness: 0.4 });
  const lanternColors = palette.beaconColors;
  const eaveCornerX = halfW + 0.28;
  const eaveCornerZ = halfD + 0.28;
  const lanternCorners = [
    [-eaveCornerX, -eaveCornerZ],
    [eaveCornerX, -eaveCornerZ],
    [eaveCornerX, eaveCornerZ],
    [-eaveCornerX, eaveCornerZ]
  ];

  for (let i = 0; i < lanternCorners.length; i++) {
    const [lx, lz] = lanternCorners[i];
    const lColor = lanternColors[i % lanternColors.length];
    const lanternPivot = new THREE.Group();
    lanternPivot.position.set(lx, postH + 0.02, lz);

    const cord = new THREE.Mesh(lanternCordGeo, wireMat);
    cord.position.y = -0.24;
    lanternPivot.add(cord);

    const topCap = new THREE.Mesh(lanternCapGeo, lanternCapMat);
    topCap.position.y = -0.5;
    lanternPivot.add(topCap);

    const bodyMat = new THREE.MeshStandardMaterial({
      color: lColor,
      emissive: lColor,
      emissiveIntensity: 1.05,
      roughness: 0.2
    });
    const body = new THREE.Mesh(lanternBodyGeo, bodyMat);
    body.position.y = -0.78;
    lanternPivot.add(body);

    const bottomCap = new THREE.Mesh(lanternCapGeo, lanternCapMat);
    bottomCap.rotation.x = Math.PI;
    bottomCap.position.y = -1.04;
    lanternPivot.add(bottomCap);

    const haloMat = new THREE.MeshBasicMaterial({
      color: lColor,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const halo = new THREE.Mesh(lanternHaloGeo, haloMat);
    halo.position.y = -0.78;
    lanternPivot.add(halo);

    gazebo.add(lanternPivot);

    animatedMeshes.push({
      type: 'gazeboLantern',
      mesh: lanternPivot,
      phase: i * 1.45
    });
  }

  // Floating spinning golden crown above the gazebo peak
  const crownGroup = new THREE.Group();
  const crownBaseY = postH + 4.05;
  crownGroup.position.y = crownBaseY;

  const band = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.18, 8, 18), goldMat);
  band.rotation.x = Math.PI / 2;
  crownGroup.add(band);

  const spikeGeo = new THREE.ConeGeometry(0.24, 0.72, 6);
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    const spike = new THREE.Mesh(spikeGeo, goldMat);
    spike.position.set(Math.cos(angle) * 0.78, 0.42, Math.sin(angle) * 0.78);
    crownGroup.add(spike);
  }

  const gemMat = new THREE.MeshStandardMaterial({
    color: palette.beaconColors[0],
    emissive: palette.beaconColors[0],
    emissiveIntensity: 0.9,
    roughness: 0.15
  });
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.4, 0), gemMat);
  gem.position.y = 0.25;
  crownGroup.add(gem);

  gazebo.add(crownGroup);
  group.add(gazebo);

  animatedMeshes.push({
    type: 'gazeboCrown',
    mesh: crownGroup,
    baseY: crownBaseY,
    phase: 0
  });
}

function buildObstacles(THREE, group, obstacles, animatedMeshes, palette) {
  const plinthMat = new THREE.MeshStandardMaterial({ color: palette.plinthColor, roughness: 0.65 });
  const trimLightMat = new THREE.MeshStandardMaterial({ color: palette.obstacleTrim, roughness: 0.35 });
  const ladderRailMat = new THREE.MeshStandardMaterial({ color: palette.obstacleTrim, roughness: 0.4 });
  const ladderRungMat = new THREE.MeshStandardMaterial({
    color: palette.ladderRung,
    emissive: palette.ladderRung,
    emissiveIntensity: 0.35,
    roughness: 0.35
  });
  const bushTuftMat = new THREE.MeshStandardMaterial({ color: palette.bushColor, roughness: 0.8 });
  const bushTuftGeo = new THREE.DodecahedronGeometry(0.55, 0);
  const tintColor = palette.obstacleTint != null ? new THREE.Color(palette.obstacleTint) : null;
  const tintStrength = palette.obstacleTintStrength || 0;

  for (const ob of obstacles) {
    const obGroup = new THREE.Group();

    const baseColor = new THREE.Color(ob.color || '#6366f1');
    if (tintColor && tintStrength > 0) {
      baseColor.lerp(tintColor, tintStrength);
    }
    const mainMat = new THREE.MeshStandardMaterial({
      color: baseColor,
      roughness: palette.floorPattern === 'ice' ? 0.26 : 0.4,
      metalness: palette.floorPattern === 'grid' ? 0.25 : 0.08
    });
    const capColor = baseColor.clone().lerp(new THREE.Color(palette.obstacleTrim), 0.32);
    const capMat = new THREE.MeshStandardMaterial({ color: capColor, roughness: 0.32 });

    // Main collision-aligned obstacle mesh
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(ob.w, ob.h, ob.d), mainMat);
    mesh.position.set(ob.x, ob.y, ob.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    obGroup.add(mesh);

    const bottomY = ob.y - ob.h / 2;
    const topY = ob.y + ob.h / 2;

    // Styled bottom plinth & beveled-look top trim cap
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(ob.w + 0.18, 0.22, ob.d + 0.18),
      plinthMat
    );
    plinth.position.set(ob.x, bottomY + 0.11, ob.z);
    obGroup.add(plinth);

    const topCap = new THREE.Mesh(
      new THREE.BoxGeometry(ob.w + 0.16, 0.2, ob.d + 0.16),
      capMat
    );
    topCap.position.set(ob.x, topY - 0.08, ob.z);
    topCap.receiveShadow = true;
    obGroup.add(topCap);

    // Subtle inlaid top stripe border
    const innerPad = new THREE.Mesh(
      new THREE.BoxGeometry(Math.max(0.5, ob.w - 0.5), 0.04, Math.max(0.5, ob.d - 0.5)),
      trimLightMat
    );
    innerPad.position.set(ob.x, topY + 0.025, ob.z);
    obGroup.add(innerPad);

    const isCenterPlatform = Math.abs(ob.x) < 0.5 && Math.abs(ob.z) < 0.5 && ob.w >= 6;
    const isTallPillar = !isCenterPlatform && ob.h >= 3.8;
    const isHedgeWall = !isCenterPlatform && (ob.w >= 8 || ob.d >= 8);
    const isLowCrate = !isCenterPlatform && ob.h <= 1.8;

    if (isCenterPlatform) {
      // Decorative corner ribs + gazebo + 4 subtle side step accents
      const ribGeo = new THREE.BoxGeometry(0.28, ob.h, 0.28);
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const rib = new THREE.Mesh(ribGeo, trimLightMat);
          rib.position.set(ob.x + sx * (ob.w / 2 + 0.02), ob.y, ob.z + sz * (ob.d / 2 + 0.02));
          obGroup.add(rib);
        }
      }
      addRampAccent(THREE, obGroup, ob.x, ob.z - ob.d / 2, 2.2, 1.1, 0.85, Math.PI, capMat);
      addRampAccent(THREE, obGroup, ob.x, ob.z + ob.d / 2, 2.2, 1.1, 0.85, 0, capMat);
      addRampAccent(THREE, obGroup, ob.x - ob.w / 2, ob.z, 2.2, 1.1, 0.85, -Math.PI / 2, capMat);
      addRampAccent(THREE, obGroup, ob.x + ob.w / 2, ob.z, 2.2, 1.1, 0.85, Math.PI / 2, capMat);
      buildCentralGazebo(THREE, group, ob, animatedMeshes, palette);
    } else if (isTallPillar) {
      // Ladders facing toward the arena center on the two inward faces
      const dirX = ob.x < 0 ? 1 : -1;
      const dirZ = ob.z < 0 ? 1 : -1;
      addLadderAccent(
        THREE,
        obGroup,
        ob.x + dirX * (ob.w / 2),
        ob.z,
        ob.h,
        dirX > 0 ? Math.PI / 2 : -Math.PI / 2,
        ladderRailMat,
        ladderRungMat
      );
      addLadderAccent(
        THREE,
        obGroup,
        ob.x,
        ob.z + dirZ * (ob.d / 2),
        ob.h,
        dirZ > 0 ? 0 : Math.PI,
        ladderRailMat,
        ladderRungMat
      );
    } else if (isHedgeWall) {
      // Park hedge/wall visual tufts along top edges + center ladder
      const alongX = ob.w >= ob.d;
      const count = 4;
      for (let i = 0; i < count; i++) {
        const offset = -((count - 1) / 2) * 2.4 + i * 2.4;
        const tuft = new THREE.Mesh(bushTuftGeo, bushTuftMat);
        tuft.scale.set(1.1, 0.65, 1.1);
        tuft.position.set(
          ob.x + (alongX ? offset : 0),
          topY + 0.12,
          ob.z + (alongX ? 0 : offset)
        );
        obGroup.add(tuft);
      }
      // Small ladder facing center
      if (alongX) {
        const faceDir = ob.z < 0 ? 1 : -1;
        addLadderAccent(
          THREE,
          obGroup,
          ob.x,
          ob.z + faceDir * (ob.d / 2),
          ob.h,
          faceDir > 0 ? 0 : Math.PI,
          ladderRailMat,
          ladderRungMat
        );
      } else {
        const faceDir = ob.x < 0 ? 1 : -1;
        addLadderAccent(
          THREE,
          obGroup,
          ob.x + faceDir * (ob.w / 2),
          ob.z,
          ob.h,
          faceDir > 0 ? Math.PI / 2 : -Math.PI / 2,
          ladderRailMat,
          ladderRungMat
        );
      }
    } else if (isLowCrate) {
      // Crate side trim band + small hop-up step accent facing outward
      const band = new THREE.Mesh(
        new THREE.BoxGeometry(ob.w + 0.1, 0.22, ob.d + 0.1),
        trimLightMat
      );
      band.position.set(ob.x, ob.y, ob.z);
      obGroup.add(band);

      const rampDir = ob.z < 0 ? Math.PI : 0;
      const rampZ = ob.z + (ob.z < 0 ? -ob.d / 2 : ob.d / 2);
      addRampAccent(THREE, obGroup, ob.x, rampZ, ob.w * 0.65, ob.h * 0.85, 0.65, rampDir, capMat);
    }

    group.add(obGroup);
  }
}

function buildJumpPads(THREE, group, jumpPads, jumpPadMeshes, animatedMeshes) {
  const bezelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.3 });
  const padMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.85,
    roughness: 0.25
  });
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xfde047,
    emissiveIntensity: 1.1,
    roughness: 0.2
  });

  for (let i = 0; i < jumpPads.length; i++) {
    const jp = jumpPads[i];
    const padGroup = new THREE.Group();
    padGroup.position.set(jp.x, 0, jp.z);

    // Outer dark bezel
    const bezel = new THREE.Mesh(
      new THREE.CylinderGeometry(jp.r * 1.12, jp.r * 1.2, 0.24, 20),
      bezelMat
    );
    bezel.position.y = 0.12;
    padGroup.add(bezel);

    // Glowing bouncy spring surface
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(jp.r * 0.94, jp.r * 1.02, 0.34, 20),
      padMat
    );
    pad.position.y = 0.22;
    padGroup.add(pad);

    // Bright center bullseye
    const core = new THREE.Mesh(
      new THREE.CylinderGeometry(jp.r * 0.48, jp.r * 0.52, 0.38, 16),
      coreMat
    );
    core.position.y = 0.24;
    padGroup.add(core);

    group.add(padGroup);
    jumpPadMeshes.push(padGroup);

    // Two rising glowing floating rings above each jump pad
    for (let rIdx = 0; rIdx < 2; rIdx++) {
      const ringMat = new THREE.MeshBasicMaterial({
        color: rIdx === 0 ? 0xfef08a : 0x38bdf8,
        transparent: true,
        opacity: 0.85
      });
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(jp.r * 0.82, 0.09, 8, 22),
        ringMat
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.set(jp.x, 0.6 + rIdx * 1.1, jp.z);
      group.add(ring);

      animatedMeshes.push({
        type: 'jumpRing',
        mesh: ring,
        baseY: 0.45,
        riseHeight: 2.3,
        phase: i * 0.35 + rIdx * 0.5
      });
    }
  }
}

function buildOuterTreesAndBushes(THREE, group, halfSize, palette) {
  const trunkMat = new THREE.MeshStandardMaterial({ color: palette.trunkColor, roughness: 0.9 });
  const foliageMats = palette.foliageColors.map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: palette.floorPattern === 'ice' ? 0.35 : 0.75 })
  );
  const bushMat = new THREE.MeshStandardMaterial({ color: palette.bushColor, roughness: 0.8 });
  const flowerColors = palette.flowerColors;
  const flowerMats = flowerColors.map(
    (c) =>
      new THREE.MeshStandardMaterial({
        color: c,
        emissive: c,
        emissiveIntensity: palette.floorPattern === 'grid' || palette.floorPattern === 'lava' ? 0.55 : 0.1,
        roughness: 0.4
      })
  );

  const trunkGeo = new THREE.CylinderGeometry(0.32, 0.48, 2.6, 7);
  const coneLowGeo = new THREE.ConeGeometry(2.1, 3.0, 7);
  const coneTopGeo = new THREE.ConeGeometry(1.5, 2.5, 7);
  const roundCrownGeo = new THREE.DodecahedronGeometry(1.85, 0);
  const bushGeo = new THREE.DodecahedronGeometry(1.05, 0);
  const flowerGeo = new THREE.SphereGeometry(0.22, 6, 6);

  const ringDist = halfSize + 5.8;
  const treePositions = [];
  const steps = [-24, -14, -4, 6, 16, 24];

  for (const offset of steps) {
    treePositions.push({ x: offset, z: -ringDist, idx: treePositions.length });
    treePositions.push({ x: offset, z: ringDist, idx: treePositions.length });
    treePositions.push({ x: -ringDist, z: offset, idx: treePositions.length });
    treePositions.push({ x: ringDist, z: offset, idx: treePositions.length });
  }

  for (const pos of treePositions) {
    const tree = new THREE.Group();
    // Slight deterministic variation in distance and scale for organic park look
    const jitter = ((pos.idx * 37) % 10) * 0.28;
    const scale = 0.85 + ((pos.idx * 19) % 7) * 0.07;
    const outX = pos.x + (Math.abs(pos.x) > halfSize ? Math.sign(pos.x) * jitter : 0);
    const outZ = pos.z + (Math.abs(pos.z) > halfSize ? Math.sign(pos.z) * jitter : 0);

    tree.position.set(outX, -0.45, outZ);
    tree.scale.setScalar(scale);

    const trunk = new THREE.Mesh(trunkGeo, trunkMat);
    trunk.position.y = 1.3;
    tree.add(trunk);

    const fMat = foliageMats[pos.idx % foliageMats.length];
    if (pos.idx % 2 === 0) {
      // Layered pine tree
      const low = new THREE.Mesh(coneLowGeo, fMat);
      low.position.y = 3.2;
      low.castShadow = true;
      const top = new THREE.Mesh(coneTopGeo, foliageMats[(pos.idx + 1) % foliageMats.length]);
      top.position.y = 4.9;
      tree.add(low, top);
    } else {
      // Plump park lollipop tree
      const crown = new THREE.Mesh(roundCrownGeo, fMat);
      crown.position.y = 3.7;
      crown.castShadow = true;
      tree.add(crown);
    }

    group.add(tree);
  }

  // Decorative bushes & bright flower dots hugging the outer wall rim
  const bushDist = halfSize + 2.5;
  const bushOffsets = [-21, -11, 0, 11, 21];
  let bIdx = 0;
  for (const offset of bushOffsets) {
    const spots = [
      [offset, -bushDist],
      [offset, bushDist],
      [-bushDist, offset],
      [bushDist, offset]
    ];
    for (const [bx, bz] of spots) {
      const bush = new THREE.Group();
      bush.position.set(bx, -0.2, bz);

      const mainBush = new THREE.Mesh(bushGeo, bushMat);
      mainBush.scale.set(1.25, 0.85, 1.1);
      mainBush.position.y = 0.65;
      bush.add(mainBush);

      const sideBush = new THREE.Mesh(bushGeo, foliageMats[bIdx % foliageMats.length]);
      sideBush.scale.set(0.8, 0.65, 0.8);
      sideBush.position.set(0.85, 0.45, 0.25);
      bush.add(sideBush);

      const flower = new THREE.Mesh(flowerGeo, flowerMats[bIdx % flowerMats.length]);
      flower.position.set(-0.3, 1.32, 0.25);
      bush.add(flower);

      group.add(bush);
      bIdx++;
    }
  }
}

function buildSkyBalloons(THREE, group, halfSize, animatedMeshes, palette) {
  const balloonColors = palette.balloonColors;

  const balloonGeo = new THREE.SphereGeometry(2.1, 14, 12);
  const bandGeo = new THREE.TorusGeometry(2.06, 0.16, 6, 18);
  const neckGeo = new THREE.ConeGeometry(0.55, 0.8, 8);
  const stringGeo = new THREE.CylinderGeometry(0.05, 0.05, 2.2, 5);
  const basketGeo = new THREE.BoxGeometry(0.85, 0.7, 0.85);

  const bandMat = new THREE.MeshStandardMaterial({ color: palette.obstacleTrim, roughness: 0.35 });
  const stringMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });
  const basketMat = new THREE.MeshStandardMaterial({ color: palette.trunkColor, roughness: 0.8 });

  const balloonCount = 12;
  for (let i = 0; i < balloonCount; i++) {
    const angle = (i / balloonCount) * Math.PI * 2 + 0.22;
    const dist = halfSize + 10 + (i % 3) * 6.5;
    const baseY = 14 + (i % 4) * 3.2;
    const scale = 0.85 + (i % 3) * 0.22;

    const bGroup = new THREE.Group();
    bGroup.position.set(Math.cos(angle) * dist, baseY, Math.sin(angle) * dist);
    bGroup.scale.setScalar(scale);

    const color = balloonColors[i % balloonColors.length];
    const bodyMat = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.28,
      metalness: 0.08
    });

    const body = new THREE.Mesh(balloonGeo, bodyMat);
    body.scale.set(1, 1.18, 1);
    bGroup.add(body);

    const band = new THREE.Mesh(bandGeo, bandMat);
    band.rotation.x = Math.PI / 2;
    bGroup.add(band);

    const neck = new THREE.Mesh(neckGeo, bodyMat);
    neck.rotation.x = Math.PI;
    neck.position.y = -2.45;
    bGroup.add(neck);

    const string = new THREE.Mesh(stringGeo, stringMat);
    string.position.y = -3.7;
    bGroup.add(string);

    const basket = new THREE.Mesh(basketGeo, basketMat);
    basket.position.y = -4.85;
    bGroup.add(basket);

    group.add(bGroup);

    animatedMeshes.push({
      type: 'balloon',
      mesh: bGroup,
      baseY,
      phase: i * 0.85,
      speed: 0.9 + (i % 3) * 0.25,
      amp: 0.9 + (i % 2) * 0.45
    });
  }
}

function createPortalVortexTexture(THREE, hexColor) {
  if (typeof document === 'undefined') return null;

  const size = 128;
  const cx = size / 2;
  const cy = size / 2;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const r = (hexColor >> 16) & 255;
  const g = (hexColor >> 8) & 255;
  const b = hexColor & 255;

  // Soft glowing radial energy core
  const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, cx);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 0.95)');
  grad.addColorStop(0.28, `rgba(${r}, ${g}, ${b}, 0.85)`);
  grad.addColorStop(0.7, `rgba(${r}, ${g}, ${b}, 0.35)`);
  grad.addColorStop(1.0, `rgba(${r}, ${g}, ${b}, 0.0)`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // 5 dramatic glowing spiral arms
  ctx.lineCap = 'round';
  for (let arm = 0; arm < 5; arm++) {
    const baseAngle = (arm / 5) * Math.PI * 2;
    ctx.beginPath();
    for (let step = 0; step <= 26; step++) {
      const frac = step / 26;
      const radius = frac * (cx - 6);
      const angle = baseAngle + frac * Math.PI * 2.15;
      const px = cx + Math.cos(angle) * radius;
      const py = cy + Math.sin(angle) * radius;
      if (step === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = arm % 2 === 0 ? 'rgba(255, 255, 255, 0.72)' : `rgba(${r}, ${g}, ${b}, 0.9)`;
    ctx.lineWidth = arm % 2 === 0 ? 4.5 : 6.5;
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  if ('colorSpace' in tex && THREE.SRGBColorSpace) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  return tex;
}

function buildPortals(THREE, group, portalMeshes, animatedMeshes) {
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.35,
    metalness: 0.55
  });
  const trimSlateMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.4,
    metalness: 0.35
  });

  const baseGeo = new THREE.CylinderGeometry(2.35, 2.65, 0.24, 12);
  const floorRingGeo = new THREE.RingGeometry(1.45, 2.18, 24);
  const rippleGeo = new THREE.TorusGeometry(2.05, 0.075, 6, 24);
  const pylonGeo = new THREE.BoxGeometry(0.46, 3.35, 0.62);
  const pylonStripGeo = new THREE.BoxGeometry(0.16, 2.8, 0.68);
  const outerArchGeo = new THREE.TorusGeometry(2.08, 0.23, 10, 28);
  const innerRingGeo = new THREE.TorusGeometry(1.74, 0.095, 8, 24);
  const plasmaRingGeo = new THREE.TorusGeometry(1.42, 0.055, 6, 20);
  const vortexGeo = new THREE.CircleGeometry(1.86, 24);
  const keystoneGeo = new THREE.OctahedronGeometry(0.42, 0);
  const moteGeo = new THREE.OctahedronGeometry(0.16, 0);

  for (let i = 0; i < TAG_PORTALS.length; i++) {
    const portal = TAG_PORTALS[i];
    const partner = TAG_PORTALS[(i + 1) % TAG_PORTALS.length];
    const pGroup = new THREE.Group();
    pGroup.position.set(portal.x, 0, portal.z);
    // Face inward along the X-axis toward arena center
    pGroup.rotation.y = Math.PI / 2;
    pGroup.userData = { portalId: portal.id };

    const glowMat = new THREE.MeshStandardMaterial({
      color: portal.color,
      emissive: portal.color,
      emissiveIntensity: 1.05,
      roughness: 0.2,
      metalness: 0.25
    });
    const partnerGemMat = new THREE.MeshStandardMaterial({
      color: partner.color,
      emissive: partner.color,
      emissiveIntensity: 1.15,
      roughness: 0.15
    });

    // Sculpted ground pedestal
    const base = new THREE.Mesh(baseGeo, frameMat);
    base.position.y = 0.12;
    base.receiveShadow = true;
    pGroup.add(base);

    const floorRingMat = new THREE.MeshBasicMaterial({
      color: portal.color,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide
    });
    const floorRing = new THREE.Mesh(floorRingGeo, floorRingMat);
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.y = 0.25;
    pGroup.add(floorRing);

    // Expanding ground energy ripple
    const rippleMat = new THREE.MeshBasicMaterial({
      color: portal.color,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const ripple = new THREE.Mesh(rippleGeo, rippleMat);
    ripple.rotation.x = Math.PI / 2;
    ripple.position.y = 0.28;
    pGroup.add(ripple);

    // Side anchor pylons with glowing energy strips
    for (const sx of [-1, 1]) {
      const pylon = new THREE.Mesh(pylonGeo, trimSlateMat);
      pylon.position.set(sx * 2.18, 1.75, 0);
      pylon.castShadow = true;
      pGroup.add(pylon);

      const strip = new THREE.Mesh(pylonStripGeo, glowMat);
      strip.position.set(sx * 2.18, 1.75, 0);
      pGroup.add(strip);
    }

    // Main 3D portal ring arch
    const archCenterY = 2.3;
    const outerArch = new THREE.Mesh(outerArchGeo, frameMat);
    outerArch.position.y = archCenterY;
    outerArch.castShadow = true;
    pGroup.add(outerArch);

    // Top keystone crystal glowing in the linked partner portal's color
    const keystone = new THREE.Mesh(keystoneGeo, partnerGemMat);
    keystone.position.set(0, archCenterY + 2.28, 0);
    pGroup.add(keystone);

    // Swirling vortex plane
    const vortexTex = createPortalVortexTexture(THREE, portal.color);
    const vortexMat = new THREE.MeshBasicMaterial({
      color: vortexTex ? 0xffffff : portal.color,
      ...(vortexTex ? { map: vortexTex } : {}),
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const vortex = new THREE.Mesh(vortexGeo, vortexMat);
    vortex.position.y = archCenterY;
    pGroup.add(vortex);

    // Counter-rotating inner glow ring + tilted plasma ring
    const innerRing = new THREE.Mesh(innerRingGeo, glowMat);
    innerRing.position.y = archCenterY;
    pGroup.add(innerRing);

    const plasmaMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const plasmaRing = new THREE.Mesh(plasmaRingGeo, plasmaMat);
    plasmaRing.position.y = archCenterY;
    pGroup.add(plasmaRing);

    // Orbiting energy motes inside the arch
    const orbitGroup = new THREE.Group();
    orbitGroup.position.y = archCenterY;
    for (let m = 0; m < 4; m++) {
      const ang = (m / 4) * Math.PI * 2;
      const mote = new THREE.Mesh(moteGeo, m % 2 === 0 ? glowMat : partnerGemMat);
      mote.position.set(Math.cos(ang) * 1.62, Math.sin(ang) * 1.62, (m % 2 === 0 ? 1 : -1) * 0.22);
      orbitGroup.add(mote);
    }
    pGroup.add(orbitGroup);

    group.add(pGroup);
    portalMeshes.push(pGroup);

    const dir = i === 0 ? 1 : -1;
    animatedMeshes.push({
      type: 'portalVortex',
      mesh: vortex,
      dir,
      phase: i * Math.PI
    });
    animatedMeshes.push({
      type: 'portalRing',
      mesh: innerRing,
      plasmaMesh: plasmaRing,
      keystoneMesh: keystone,
      dir,
      phase: i * 1.5
    });
    animatedMeshes.push({
      type: 'portalOrbit',
      mesh: orbitGroup,
      dir: -dir,
      phase: i * 1.2
    });
    animatedMeshes.push({
      type: 'portalRipple',
      mesh: ripple,
      phase: i * 0.5
    });
  }
}

function buildTurboOrbs(THREE, group, orbMeshes, animatedMeshes) {
  const padMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.4,
    metalness: 0.45
  });
  const padRingMat = new THREE.MeshBasicMaterial({
    color: 0xfde047,
    transparent: true,
    opacity: 0.75,
    side: THREE.DoubleSide
  });
  const crystalCoreMat = new THREE.MeshBasicMaterial({
    color: 0xfef9c3
  });
  const sparkleRingMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const goldRingMat = new THREE.MeshStandardMaterial({
    color: 0xfde047,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.0,
    roughness: 0.18,
    metalness: 0.4
  });
  const auraMat = new THREE.MeshBasicMaterial({
    color: 0xfde047,
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const padGeo = new THREE.CylinderGeometry(1.02, 1.18, 0.14, 16);
  const padRingGeo = new THREE.RingGeometry(0.74, 1.0, 20);
  const diamondGeo = new THREE.OctahedronGeometry(0.68, 0);
  const coreGeo = new THREE.OctahedronGeometry(0.32, 0);
  const outerRingGeo = new THREE.TorusGeometry(1.06, 0.075, 8, 22);
  const innerRingGeo = new THREE.TorusGeometry(0.84, 0.048, 6, 18);
  const pipGeo = new THREE.OctahedronGeometry(0.13, 0);
  const auraGeo = new THREE.CylinderGeometry(0.55, 0.96, 2.25, 10, 1, true);

  for (let i = 0; i < TAG_ORBS.length; i++) {
    const orb = TAG_ORBS[i];
    const orbGroup = new THREE.Group();
    orbGroup.position.set(orb.x, 0, orb.z);
    orbGroup.userData = { orbId: orb.id };

    // Sleek emitter pad on the turf
    const pad = new THREE.Mesh(padGeo, padMat);
    pad.position.y = 0.07;
    orbGroup.add(pad);

    const padRing = new THREE.Mesh(padRingGeo, padRingMat);
    padRing.rotation.x = -Math.PI / 2;
    padRing.position.y = 0.15;
    orbGroup.add(padRing);

    // Subtle rising golden glow column
    const aura = new THREE.Mesh(auraGeo, auraMat);
    aura.position.y = 1.25;
    orbGroup.add(aura);

    // Floating spinning diamond crystal
    const baseY = 1.65;
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.95,
      metalness: 0.55,
      roughness: 0.15
    });
    const crystalPivot = new THREE.Group();
    crystalPivot.position.y = baseY;

    const diamond = new THREE.Mesh(diamondGeo, crystalMat);
    diamond.scale.set(0.86, 1.38, 0.86);
    crystalPivot.add(diamond);

    const core = new THREE.Mesh(coreGeo, crystalCoreMat);
    core.scale.set(0.9, 1.45, 0.9);
    crystalPivot.add(core);
    orbGroup.add(crystalPivot);

    // Dual spinning glow rings + orbiting golden pips
    const ringsPivot = new THREE.Group();
    ringsPivot.position.y = baseY;

    const outerRing = new THREE.Mesh(outerRingGeo, goldRingMat);
    outerRing.rotation.x = Math.PI / 2.3;
    ringsPivot.add(outerRing);

    const innerRing = new THREE.Mesh(innerRingGeo, sparkleRingMat);
    innerRing.rotation.x = -Math.PI / 2.8;
    innerRing.rotation.y = Math.PI / 4;
    ringsPivot.add(innerRing);

    for (let p = 0; p < 3; p++) {
      const ang = (p / 3) * Math.PI * 2;
      const pip = new THREE.Mesh(pipGeo, goldRingMat);
      pip.position.set(Math.cos(ang) * 1.15, Math.sin(ang * 2) * 0.2, Math.sin(ang) * 1.15);
      ringsPivot.add(pip);
    }
    orbGroup.add(ringsPivot);

    group.add(orbGroup);
    orbMeshes.push(orbGroup);

    animatedMeshes.push({
      type: 'orbCrystal',
      mesh: crystalPivot,
      material: crystalMat,
      baseY,
      phase: i * 1.35
    });
    animatedMeshes.push({
      type: 'orbRing',
      mesh: ringsPivot,
      outerRing,
      innerRing,
      baseY,
      phase: i * 1.35
    });
    animatedMeshes.push({
      type: 'orbAura',
      mesh: aura,
      phase: i * 1.35
    });
  }
}

function buildParkLampPosts(THREE, group, halfSize, palette) {
  const poleMat = new THREE.MeshStandardMaterial({ color: palette.wallBase, roughness: 0.45, metalness: 0.4 });
  const globeMat = new THREE.MeshStandardMaterial({
    color: palette.lampGlow,
    emissive: palette.lampGlow,
    emissiveIntensity: 1.15,
    roughness: 0.15
  });
  const haloMat = new THREE.MeshBasicMaterial({
    color: palette.lampGlow,
    transparent: true,
    opacity: 0.22,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const baseGeo = new THREE.CylinderGeometry(0.28, 0.36, 0.4, 8);
  const poleGeo = new THREE.CylinderGeometry(0.11, 0.14, 4.6, 8);
  const armGeo = new THREE.BoxGeometry(0.95, 0.12, 0.12);
  const globeGeo = new THREE.SphereGeometry(0.34, 8, 8);
  const haloGeo = new THREE.SphereGeometry(0.75, 8, 8);

  const edge = halfSize + 1.35;
  const spots = [
    { x: -12, z: -edge, rotY: 0 },
    { x: 12, z: -edge, rotY: 0 },
    { x: -12, z: edge, rotY: Math.PI },
    { x: 12, z: edge, rotY: Math.PI },
    { x: -edge, z: -12, rotY: Math.PI / 2 },
    { x: -edge, z: 12, rotY: Math.PI / 2 },
    { x: edge, z: -12, rotY: -Math.PI / 2 },
    { x: edge, z: 12, rotY: -Math.PI / 2 }
  ];

  for (const s of spots) {
    const lamp = new THREE.Group();
    lamp.position.set(s.x, 0, s.z);
    lamp.rotation.y = s.rotY;

    const base = new THREE.Mesh(baseGeo, poleMat);
    base.position.y = 0.2;
    lamp.add(base);

    const pole = new THREE.Mesh(poleGeo, poleMat);
    pole.position.y = 2.5;
    lamp.add(pole);

    const arm = new THREE.Mesh(armGeo, poleMat);
    arm.position.set(0, 4.72, 0.42);
    arm.rotation.y = Math.PI / 2;
    lamp.add(arm);

    const globe = new THREE.Mesh(globeGeo, globeMat);
    globe.position.set(0, 4.46, 0.85);
    lamp.add(globe);

    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.position.set(0, 4.46, 0.85);
    lamp.add(halo);

    group.add(lamp);
  }
}

export function buildTagWorld(THREE, group, TAG_MAP, variant = null) {
  const theme = variant?.theme || 'classic';
  const palette = TAG_THEMES[theme] || TAG_THEMES.classic;

  const jumpPadMeshes = [];
  const animatedMeshes = [];
  const portalMeshes = [];
  const orbMeshes = [];
  const halfSize = TAG_MAP?.halfSize ?? 28;
  const obstacles = TAG_MAP?.obstacles ?? [];
  const jumpPads = TAG_MAP?.jumpPads ?? [];

  buildPlazaFloor(THREE, group, halfSize, palette);
  buildPerimeterWallsAndBeacons(THREE, group, halfSize, animatedMeshes, palette);
  buildObstacles(THREE, group, obstacles, animatedMeshes, palette);
  buildJumpPads(THREE, group, jumpPads, jumpPadMeshes, animatedMeshes);
  buildPortals(THREE, group, portalMeshes, animatedMeshes);
  buildTurboOrbs(THREE, group, orbMeshes, animatedMeshes);
  buildParkLampPosts(THREE, group, halfSize, palette);
  buildOuterTreesAndBushes(THREE, group, halfSize, palette);
  buildSkyBalloons(THREE, group, halfSize, animatedMeshes, palette);

  return { jumpPadMeshes, animatedMeshes, portalMeshes, orbMeshes };
}

export function updateTagWorld(animatedMeshes, jumpPadMeshes, dt, timeSec) {
  const t = typeof timeSec === 'number' ? timeSec : 0;
  const delta = typeof dt === 'number' ? dt : 0.016;

  // Bouncy squash/pulse on jump pads
  if (Array.isArray(jumpPadMeshes)) {
    const pulse = 1 + Math.sin(t * 5.2) * 0.06;
    const bounceY = 1 + Math.sin(t * 5.2 + Math.PI / 2) * 0.08;
    for (let i = 0; i < jumpPadMeshes.length; i++) {
      const pad = jumpPadMeshes[i];
      if (pad && pad.scale) {
        pad.scale.set(pulse, bounceY, pulse);
      }
    }
  }

  if (!Array.isArray(animatedMeshes)) return;

  for (let i = 0; i < animatedMeshes.length; i++) {
    const item = animatedMeshes[i];
    if (!item || !item.mesh) continue;

    switch (item.type) {
      case 'jumpRing': {
        // Continuously rise above the jump pad, expand slightly, and fade out smoothly
        const cycle = (t * 0.85 + item.phase) % 1;
        item.mesh.position.y = item.baseY + cycle * item.riseHeight;
        const ringScale = 0.88 + cycle * 0.34;
        item.mesh.scale.set(ringScale, ringScale, 1);
        if (item.mesh.material) {
          item.mesh.material.opacity = Math.sin(cycle * Math.PI) * 0.85;
        }
        break;
      }
      case 'beaconOrb': {
        item.mesh.position.y = item.baseY + Math.sin(t * 2.4 + item.phase) * 0.35;
        item.mesh.rotation.y += delta * 1.6;
        item.mesh.rotation.x = Math.sin(t * 1.5 + item.phase) * 0.25;
        if (item.mesh.material && 'emissiveIntensity' in item.mesh.material) {
          item.mesh.material.emissiveIntensity = 0.75 + Math.sin(t * 3.6 + item.phase) * 0.35;
        }
        break;
      }
      case 'beaconRing': {
        item.mesh.position.y = item.baseY + Math.sin(t * 2.4 + item.phase) * 0.35;
        item.mesh.rotation.z = t * 1.8 + item.phase;
        item.mesh.rotation.x = Math.PI / 2.4 + Math.sin(t * 1.4 + item.phase) * 0.28;
        break;
      }
      case 'gazeboCrown': {
        item.mesh.position.y = item.baseY + Math.sin(t * 2.2) * 0.28;
        item.mesh.rotation.y = t * 1.25;
        break;
      }
      case 'gazeboLantern': {
        item.mesh.rotation.z = Math.sin(t * 1.9 + item.phase) * 0.11;
        item.mesh.rotation.x = Math.cos(t * 1.5 + item.phase) * 0.08;
        break;
      }
      case 'festiveBulb': {
        const twinkle = 0.9 + Math.sin(t * 4.5 + item.phase) * 0.18;
        item.mesh.scale.setScalar(twinkle);
        break;
      }
      case 'portalVortex': {
        item.mesh.rotation.z = t * 2.6 * item.dir + item.phase;
        const breathe = 0.96 + Math.sin(t * 3.8 + item.phase) * 0.05;
        item.mesh.scale.set(breathe, breathe, 1);
        break;
      }
      case 'portalRing': {
        item.mesh.rotation.z = -t * 1.4 * item.dir + item.phase;
        if (item.plasmaMesh) {
          item.plasmaMesh.rotation.y = Math.sin(t * 2.2 + item.phase) * 0.45;
          item.plasmaMesh.rotation.z = t * 2.1 * item.dir;
        }
        if (item.keystoneMesh) {
          item.keystoneMesh.rotation.y = t * 2.0 + item.phase;
        }
        break;
      }
      case 'portalOrbit': {
        item.mesh.rotation.z = t * 1.85 * item.dir + item.phase;
        break;
      }
      case 'portalRipple': {
        const cycle = (t * 0.75 + item.phase) % 1;
        const rScale = 0.8 + cycle * 0.48;
        item.mesh.scale.set(rScale, rScale, 1);
        if (item.mesh.material) {
          item.mesh.material.opacity = (1 - cycle) * 0.75;
        }
        break;
      }
      case 'orbCrystal': {
        item.mesh.position.y = item.baseY + Math.sin(t * 3.0 + item.phase) * 0.34;
        item.mesh.rotation.y = t * 2.4 + item.phase;
        item.mesh.rotation.z = Math.sin(t * 1.8 + item.phase) * 0.12;
        if (item.material && 'emissiveIntensity' in item.material) {
          item.material.emissiveIntensity = 0.85 + Math.sin(t * 4.2 + item.phase) * 0.3;
        }
        break;
      }
      case 'orbRing': {
        item.mesh.position.y = item.baseY + Math.sin(t * 3.0 + item.phase) * 0.34;
        item.mesh.rotation.y = -t * 1.9 + item.phase;
        if (item.outerRing) {
          item.outerRing.rotation.z = t * 1.5 + item.phase;
        }
        if (item.innerRing) {
          item.innerRing.rotation.z = -t * 2.3 + item.phase;
        }
        break;
      }
      case 'orbAura': {
        const aScale = 0.92 + Math.sin(t * 3.2 + item.phase) * 0.1;
        item.mesh.scale.set(aScale, 1, aScale);
        break;
      }
      case 'balloon': {
        item.mesh.position.y = item.baseY + Math.sin(t * item.speed + item.phase) * item.amp;
        item.mesh.rotation.z = Math.sin(t * 0.7 + item.phase) * 0.08;
        item.mesh.rotation.x = Math.cos(t * 0.55 + item.phase) * 0.06;
        item.mesh.rotation.y += delta * 0.25;
        break;
      }
      default:
        break;
    }
  }
}
