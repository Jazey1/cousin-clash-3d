// King of the Hill (Sky Citadel) — 3D world builder, map layout, animations, and physics tuning

export const KOTH_TUNING = {
  moveSpeed: 12.6,
  boostMult: 1.45,
  jumpVelocity: 14.5,
  gravity: 34,
  pulseRadius: 5.0,
  pulseForce: 15,
  pulseCooldownMs: 2600
};

export const KOTH_MAP = {
  halfSize: 28,
  hills: [
    { id: 0, x: 0, y: 2.2, z: 0, r: 5.5, name: 'Central Citadel' },
    { id: 1, x: -16, y: 1.6, z: -15, r: 5.0, name: 'Crystal Peak' },
    { id: 2, x: 16, y: 1.6, z: -15, r: 5.0, name: 'Solar Spire' },
    { id: 3, x: 0, y: 1.8, z: 17, r: 5.2, name: 'Sky Altar' }
  ],
  platforms: [
    // 4 elevated capture hilltops (top surface y + h/2 matches each hill.y)
    { x: 0, y: 1.1, z: 0, w: 11.4, h: 2.2, d: 11.4, color: '#6366f1', walkable: true },
    { x: -16, y: 0.8, z: -15, w: 10.4, h: 1.6, d: 10.4, color: '#38bdf8', walkable: true },
    { x: 16, y: 0.8, z: -15, w: 10.4, h: 1.6, d: 10.4, color: '#f59e0b', walkable: true },
    { x: 0, y: 0.9, z: 17, w: 10.8, h: 1.8, d: 10.8, color: '#a855f7', walkable: true },

    // 4 cardinal steps up to Central Citadel
    { x: 0, y: 0.55, z: -7.2, w: 4.4, h: 1.1, d: 3.0, color: '#818cf8', walkable: true },
    { x: 0, y: 0.55, z: 7.2, w: 4.4, h: 1.1, d: 3.0, color: '#818cf8', walkable: true },
    { x: -7.2, y: 0.55, z: 0, w: 3.0, h: 1.1, d: 4.4, color: '#818cf8', walkable: true },
    { x: 7.2, y: 0.55, z: 0, w: 3.0, h: 1.1, d: 4.4, color: '#818cf8', walkable: true },

    // Diagonal & connecting stepping blocks between the 4 hilltops
    { x: -9.0, y: 0.425, z: -8.6, w: 3.4, h: 0.85, d: 3.4, color: '#0ea5e9', walkable: true },
    { x: 9.0, y: 0.425, z: -8.6, w: 3.4, h: 0.85, d: 3.4, color: '#fb923c', walkable: true },
    { x: 0, y: 0.5, z: -15.0, w: 7.6, h: 1.0, d: 3.6, color: '#14b8a6', walkable: true },
    { x: -9.5, y: 0.45, z: 12.5, w: 3.6, h: 0.9, d: 3.6, color: '#c084fc', walkable: true },
    { x: 9.5, y: 0.45, z: 12.5, w: 3.6, h: 0.9, d: 3.6, color: '#c084fc', walkable: true }
  ],
  jumpPads: [
    { x: -22.5, z: 3.5, r: 2.2, power: 20 },
    { x: 22.5, z: 3.5, r: 2.2, power: 20 },
    { x: -14.5, z: 21.5, r: 2.2, power: 20 },
    { x: 14.5, z: 21.5, r: 2.2, power: 20 }
  ]
};

const BASE_HILL_RADIUS = KOTH_MAP.hills[0].r;

const KOTH_THEMES = {
  classic: {
    tileA: '#1e293b',
    tileB: '#273549',
    tileSheen: 'rgba(125, 211, 252, 0.06)',
    tileGrout: '#0f172a',
    tileInlay: 'rgba(56, 189, 248, 0.42)',
    tilePattern: 'classic',
    floorFallback: 0x243247,
    floorRoughness: 0.62,
    floorMetalness: 0.18,
    underbellyColor: 0x131c2e,
    energyBandColor: 0x38bdf8,
    energyBandEmissive: 0x0ea5e9,
    parapetColor: 0x334155,
    runeColorA: 0x38bdf8,
    runeColorB: 0xfacc15,
    runeEmissiveB: 0xf59e0b,
    leyLineColor: 0x38bdf8,
    platformTrimColor: 0x1e293b,
    platformCapColor: 0xe2e8f0,
    hilltopColors: [0x6366f1, 0x38bdf8, 0xf59e0b, 0xa855f7],
    stepColors: [0x818cf8, 0x0ea5e9, 0xfb923c, 0x14b8a6, 0xc084fc],
    markerColors: [0x818cf8, 0x38bdf8, 0xfbbf24, 0xc084fc],
    jumpPadColor: 0x22d3ee,
    jumpPadEmissive: 0x06b6d4,
    jumpRimColor: 0xfacc15,
    jumpRingColor: 0x67e8f9,
    plinthColor: 0x1e293b,
    obeliskColors: [0x38bdf8, 0xa855f7, 0xfacc15, 0x2dd4bf],
    obeliskHaloColor: 0xfef08a
  },
  volcano: {
    tileA: '#1c1412',
    tileB: '#291c18',
    tileSheen: 'rgba(249, 115, 22, 0.1)',
    tileGrout: '#431407',
    tileInlay: 'rgba(251, 146, 60, 0.68)',
    tilePattern: 'lava',
    floorFallback: 0x241815,
    floorRoughness: 0.82,
    floorMetalness: 0.16,
    underbellyColor: 0x120907,
    energyBandColor: 0xf97316,
    energyBandEmissive: 0xea580c,
    parapetColor: 0x292524,
    runeColorA: 0xf97316,
    runeColorB: 0xef4444,
    runeEmissiveB: 0xdc2626,
    leyLineColor: 0xfb923c,
    platformTrimColor: 0x1c1917,
    platformCapColor: 0x57534e,
    hilltopColors: [0xdc2626, 0xf97316, 0xf59e0b, 0x991b1b],
    stepColors: [0xea580c, 0xf97316, 0xfbbf24, 0xef4444, 0xc2410c],
    markerColors: [0xf97316, 0xfbbf24, 0xef4444, 0xfb923c],
    jumpPadColor: 0xf97316,
    jumpPadEmissive: 0xea580c,
    jumpRimColor: 0xfde047,
    jumpRingColor: 0xfdba74,
    plinthColor: 0x1c1917,
    obeliskColors: [0xf97316, 0xef4444, 0xfbbf24, 0xff5500],
    obeliskHaloColor: 0xfdba74
  },
  glacier: {
    tileA: '#dbeafe',
    tileB: '#bae6fd',
    tileSheen: 'rgba(255, 255, 255, 0.36)',
    tileGrout: '#7dd3fc',
    tileInlay: 'rgba(255, 255, 255, 0.8)',
    tilePattern: 'ice',
    floorFallback: 0xbae6fd,
    floorRoughness: 0.22,
    floorMetalness: 0.2,
    underbellyColor: 0x0c4a6e,
    energyBandColor: 0x67e8f9,
    energyBandEmissive: 0x06b6d4,
    parapetColor: 0x7dd3fc,
    runeColorA: 0x38bdf8,
    runeColorB: 0xf0f9ff,
    runeEmissiveB: 0x7dd3fc,
    leyLineColor: 0xffffff,
    platformTrimColor: 0x0369a1,
    platformCapColor: 0xf8fafc,
    hilltopColors: [0x38bdf8, 0x7dd3fc, 0x22d3ee, 0x818cf8],
    stepColors: [0x67e8f9, 0xbae6fd, 0x38bdf8, 0x93c5fd, 0xa5f3fc],
    markerColors: [0x0284c7, 0x06b6d4, 0x6366f1, 0x38bdf8],
    jumpPadColor: 0x67e8f9,
    jumpPadEmissive: 0x0ea5e9,
    jumpRimColor: 0xffffff,
    jumpRingColor: 0xe0f2fe,
    plinthColor: 0x1e3a5f,
    obeliskColors: [0x67e8f9, 0xe0f2fe, 0x38bdf8, 0x818cf8],
    obeliskHaloColor: 0xe0f2fe
  },
  moon: {
    tileA: '#334155',
    tileB: '#475569',
    tileSheen: 'rgba(226, 232, 240, 0.08)',
    tileGrout: '#1e293b',
    tileInlay: 'rgba(56, 189, 248, 0.55)',
    tilePattern: 'crater',
    floorFallback: 0x475569,
    floorRoughness: 0.85,
    floorMetalness: 0.14,
    underbellyColor: 0x1e293b,
    energyBandColor: 0x22d3ee,
    energyBandEmissive: 0x0284c7,
    parapetColor: 0x64748b,
    runeColorA: 0x22d3ee,
    runeColorB: 0xe2e8f0,
    runeEmissiveB: 0x60a5fa,
    leyLineColor: 0x7dd3fc,
    platformTrimColor: 0x0f172a,
    platformCapColor: 0xcbd5e1,
    hilltopColors: [0x64748b, 0x38bdf8, 0x94a3b8, 0x60a5fa],
    stepColors: [0x94a3b8, 0x38bdf8, 0x64748b, 0x22d3ee, 0xcbd5e1],
    markerColors: [0x38bdf8, 0x67e8f9, 0xe2e8f0, 0x60a5fa],
    jumpPadColor: 0x38bdf8,
    jumpPadEmissive: 0x0284c7,
    jumpRimColor: 0xe2e8f0,
    jumpRingColor: 0x93c5fd,
    plinthColor: 0x1e293b,
    obeliskColors: [0x38bdf8, 0xe2e8f0, 0x22d3ee, 0x60a5fa],
    obeliskHaloColor: 0xbae6fd
  },
  cyber: {
    tileA: '#0d0620',
    tileB: '#160b33',
    tileSheen: 'rgba(232, 121, 249, 0.1)',
    tileGrout: '#a855f7',
    tileInlay: 'rgba(34, 211, 238, 0.72)',
    tilePattern: 'grid',
    floorFallback: 0x120929,
    floorRoughness: 0.34,
    floorMetalness: 0.38,
    underbellyColor: 0x070314,
    energyBandColor: 0xe879f9,
    energyBandEmissive: 0xc026d3,
    parapetColor: 0x2e1065,
    runeColorA: 0xe879f9,
    runeColorB: 0x22d3ee,
    runeEmissiveB: 0x06b6d4,
    leyLineColor: 0xe879f9,
    platformTrimColor: 0x090418,
    platformCapColor: 0x3b0764,
    hilltopColors: [0xa855f7, 0xd946ef, 0x06b6d4, 0xec4899],
    stepColors: [0xc084fc, 0xe879f9, 0x22d3ee, 0xf472b6, 0x818cf8],
    markerColors: [0xe879f9, 0x22d3ee, 0xf472b6, 0xa855f7],
    jumpPadColor: 0xe879f9,
    jumpPadEmissive: 0xc026d3,
    jumpRimColor: 0x22d3ee,
    jumpRingColor: 0xf0abfc,
    plinthColor: 0x1e1b4b,
    obeliskColors: [0xe879f9, 0x22d3ee, 0xa855f7, 0xf472b6],
    obeliskHaloColor: 0x67e8f9
  },
  desert: {
    tileA: '#d97706',
    tileB: '#b45309',
    tileSheen: 'rgba(254, 243, 199, 0.14)',
    tileGrout: '#78350f',
    tileInlay: 'rgba(45, 212, 191, 0.65)',
    tilePattern: 'classic',
    floorFallback: 0xc26d0a,
    floorRoughness: 0.88,
    floorMetalness: 0.08,
    underbellyColor: 0x78350f,
    energyBandColor: 0xfbbf24,
    energyBandEmissive: 0xd97706,
    parapetColor: 0x92400e,
    runeColorA: 0xfde047,
    runeColorB: 0x2dd4bf,
    runeEmissiveB: 0x0d9488,
    leyLineColor: 0xfef08a,
    platformTrimColor: 0x78350f,
    platformCapColor: 0xfef3c7,
    hilltopColors: [0xf59e0b, 0xd97706, 0x14b8a6, 0xea580c],
    stepColors: [0xfbbf24, 0x2dd4bf, 0xf97316, 0xfde047, 0xd97706],
    markerColors: [0xfef08a, 0x2dd4bf, 0xf97316, 0xfbbf24],
    jumpPadColor: 0x2dd4bf,
    jumpPadEmissive: 0x0d9488,
    jumpRimColor: 0xfde047,
    jumpRingColor: 0x99f6e4,
    plinthColor: 0x78350f,
    obeliskColors: [0xfbbf24, 0x2dd4bf, 0xf97316, 0xfde047],
    obeliskHaloColor: 0xfef08a
  },
  jungle: {
    tileA: '#14532d',
    tileB: '#166534',
    tileSheen: 'rgba(134, 239, 172, 0.1)',
    tileGrout: '#052e16',
    tileInlay: 'rgba(52, 211, 153, 0.62)',
    tilePattern: 'classic',
    floorFallback: 0x155c31,
    floorRoughness: 0.76,
    floorMetalness: 0.1,
    underbellyColor: 0x052e16,
    energyBandColor: 0x34d399,
    energyBandEmissive: 0x059669,
    parapetColor: 0x065f46,
    runeColorA: 0x34d399,
    runeColorB: 0xfbbf24,
    runeEmissiveB: 0xd97706,
    leyLineColor: 0x6ee7b7,
    platformTrimColor: 0x022c22,
    platformCapColor: 0xa7f3d0,
    hilltopColors: [0x059669, 0x10b981, 0x65a30d, 0x0d9488],
    stepColors: [0x34d399, 0x84cc16, 0x14b8a6, 0xfbbf24, 0x22c55e],
    markerColors: [0x6ee7b7, 0xa3e635, 0xfde047, 0x2dd4bf],
    jumpPadColor: 0x34d399,
    jumpPadEmissive: 0x059669,
    jumpRimColor: 0xfbbf24,
    jumpRingColor: 0xa7f3d0,
    plinthColor: 0x064e3b,
    obeliskColors: [0x10b981, 0x34d399, 0xfbbf24, 0x84cc16],
    obeliskHaloColor: 0xfef08a
  },
  sunset: {
    tileA: '#7c2d12',
    tileB: '#9a3412',
    tileSheen: 'rgba(253, 186, 116, 0.14)',
    tileGrout: '#431407',
    tileInlay: 'rgba(251, 191, 36, 0.6)',
    tilePattern: 'classic',
    floorFallback: 0x8a3012,
    floorRoughness: 0.72,
    floorMetalness: 0.12,
    underbellyColor: 0x431407,
    energyBandColor: 0xfb923c,
    energyBandEmissive: 0xea580c,
    parapetColor: 0x5c1d0c,
    runeColorA: 0xfbbf24,
    runeColorB: 0xf43f5e,
    runeEmissiveB: 0xe11d48,
    leyLineColor: 0xfdba74,
    platformTrimColor: 0x431407,
    platformCapColor: 0xffedd5,
    hilltopColors: [0xea580c, 0xf43f5e, 0xf59e0b, 0xdb2777],
    stepColors: [0xfb923c, 0xfb7185, 0xfbbf24, 0xf472b6, 0xf97316],
    markerColors: [0xfde047, 0xfb7185, 0xfdba74, 0xf472b6],
    jumpPadColor: 0xfb923c,
    jumpPadEmissive: 0xea580c,
    jumpRimColor: 0xfde047,
    jumpRingColor: 0xfed7aa,
    plinthColor: 0x5c1d0c,
    obeliskColors: [0xfb923c, 0xfbbf24, 0xf43f5e, 0xf472b6],
    obeliskHaloColor: 0xfef08a
  },
  neon: {
    tileA: '#090d16',
    tileB: '#111827',
    tileSheen: 'rgba(6, 182, 212, 0.12)',
    tileGrout: '#06b6d4',
    tileInlay: 'rgba(139, 92, 246, 0.78)',
    tilePattern: 'grid',
    floorFallback: 0x0d1321,
    floorRoughness: 0.3,
    floorMetalness: 0.42,
    underbellyColor: 0x050811,
    energyBandColor: 0x06b6d4,
    energyBandEmissive: 0x0891b2,
    parapetColor: 0x1e1b4b,
    runeColorA: 0x22d3ee,
    runeColorB: 0x8b5cf6,
    runeEmissiveB: 0x7c3aed,
    leyLineColor: 0x22d3ee,
    platformTrimColor: 0x050811,
    platformCapColor: 0x1e293b,
    hilltopColors: [0x7c3aed, 0x06b6d4, 0x2563eb, 0xd946ef],
    stepColors: [0x8b5cf6, 0x22d3ee, 0x3b82f6, 0xa855f7, 0x38bdf8],
    markerColors: [0x22d3ee, 0xa78bfa, 0x60a5fa, 0xe879f9],
    jumpPadColor: 0x22d3ee,
    jumpPadEmissive: 0x06b6d4,
    jumpRimColor: 0xa78bfa,
    jumpRingColor: 0x67e8f9,
    plinthColor: 0x0f172a,
    obeliskColors: [0x22d3ee, 0x8b5cf6, 0x38bdf8, 0xe879f9],
    obeliskHaloColor: 0x67e8f9
  },
  cosmic: {
    tileA: '#13092b',
    tileB: '#1e1145',
    tileSheen: 'rgba(192, 132, 252, 0.12)',
    tileGrout: '#3b0764',
    tileInlay: 'rgba(253, 224, 71, 0.72)',
    tilePattern: 'stars',
    floorFallback: 0x180d38,
    floorRoughness: 0.45,
    floorMetalness: 0.28,
    underbellyColor: 0x090418,
    energyBandColor: 0xc084fc,
    energyBandEmissive: 0x9333ea,
    parapetColor: 0x2e1065,
    runeColorA: 0xc084fc,
    runeColorB: 0xfde047,
    runeEmissiveB: 0xeab308,
    leyLineColor: 0xd8b4fe,
    platformTrimColor: 0x090418,
    platformCapColor: 0xe9d5ff,
    hilltopColors: [0x6d28d9, 0x4f46e5, 0xa855f7, 0x0284c7],
    stepColors: [0x8b5cf6, 0x6366f1, 0xc084fc, 0x38bdf8, 0xfbbf24],
    markerColors: [0xfde047, 0xc084fc, 0x818cf8, 0x38bdf8],
    jumpPadColor: 0xc084fc,
    jumpPadEmissive: 0x9333ea,
    jumpRimColor: 0xfde047,
    jumpRingColor: 0xe9d5ff,
    plinthColor: 0x1e1b4b,
    obeliskColors: [0xc084fc, 0xfde047, 0x38bdf8, 0xe879f9],
    obeliskHaloColor: 0xfef08a
  }
};

function createCitadelTileTexture(THREE, palette) {
  if (typeof document === 'undefined') return null;

  const size = 256;
  const half = size / 2;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Theme-driven checkerboard tiles
  ctx.fillStyle = palette.tileA;
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = palette.tileB;
  ctx.fillRect(0, 0, half, half);
  ctx.fillRect(half, half, half, half);

  // Subtle crystalline diagonal facet sheen
  ctx.fillStyle = palette.tileSheen;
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

  // Carved stone grout lines
  ctx.strokeStyle = palette.tileGrout;
  ctx.lineWidth = palette.tilePattern === 'grid' ? 5 : 4;
  ctx.strokeRect(2, 2, half - 4, half - 4);
  ctx.strokeRect(half + 2, 2, half - 4, half - 4);
  ctx.strokeRect(2, half + 2, half - 4, half - 4);
  ctx.strokeRect(half + 2, half + 2, half - 4, half - 4);

  if (palette.tilePattern === 'lava') {
    // Glowing molten magma veins between obsidian slabs
    ctx.strokeStyle = 'rgba(249, 115, 22, 0.8)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(10, 24);
    ctx.lineTo(74, 62);
    ctx.lineTo(126, 120);
    ctx.lineTo(192, 156);
    ctx.lineTo(246, 234);
    ctx.moveTo(74, 62);
    ctx.lineTo(148, 28);
    ctx.stroke();
  } else if (palette.tilePattern === 'grid') {
    // Crisp cyber/neon sub-grid lines
    ctx.strokeStyle = palette.tileInlay;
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
  } else if (palette.tilePattern === 'crater') {
    // Lunar crater rings stamped into slate tiles
    const craters = [
      [56, 60, 20],
      [194, 72, 15],
      [78, 192, 18],
      [192, 188, 22]
    ];
    for (const [cx, cy, cr] of craters) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.3)';
      ctx.beginPath();
      ctx.arc(cx, cy, cr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.22)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  } else if (palette.tilePattern === 'stars') {
    // Cosmic starlight sparkles across nebula stone
    ctx.fillStyle = 'rgba(254, 240, 138, 0.75)';
    for (let i = 0; i < 36; i++) {
      const sx = (i * 67 + 19) % size;
      const sy = (i * 103 + 11) % size;
      const r = i % 3 === 0 ? 2.6 : 1.5;
      ctx.fillRect(sx, sy, r, r);
    }
  }

  // Faint glowing crystal inlay dots at tile corners
  ctx.fillStyle = palette.tileInlay;
  const corners = [
    [0, 0],
    [half, 0],
    [0, half],
    [half, half]
  ];
  for (const [cx, cy] of corners) {
    ctx.fillRect(cx + 8, cy + 8, 5, 5);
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

function buildCitadelFloorAndRunes(THREE, group, halfSize, animatedMeshes, palette) {
  const fullSize = halfSize * 2;

  // Main floating stone/crystal plaza slab
  const tileTex = createCitadelTileTexture(THREE, palette);
  const floorMat = tileTex
    ? new THREE.MeshStandardMaterial({
        map: tileTex,
        roughness: palette.floorRoughness,
        metalness: palette.floorMetalness
      })
    : new THREE.MeshStandardMaterial({
        color: palette.floorFallback,
        roughness: palette.floorRoughness,
        metalness: palette.floorMetalness
      });

  const floor = new THREE.Mesh(new THREE.BoxGeometry(fullSize, 2.2, fullSize), floorMat);
  floor.position.y = -1.1;
  floor.receiveShadow = true;
  group.add(floor);

  // Tapered floating sky-citadel underbelly rock/masonry layers
  const underStoneMat = new THREE.MeshStandardMaterial({
    color: palette.underbellyColor,
    roughness: 0.85,
    metalness: 0.12
  });
  const lowerSlab = new THREE.Mesh(
    new THREE.BoxGeometry(fullSize - 4, 2.6, fullSize - 4),
    underStoneMat
  );
  lowerSlab.position.y = -3.4;
  group.add(lowerSlab);

  const keel = new THREE.Mesh(
    new THREE.ConeGeometry(halfSize * 0.92, 11.5, 4),
    underStoneMat
  );
  keel.rotation.x = Math.PI;
  keel.rotation.y = Math.PI / 4;
  keel.position.y = -10.3;
  group.add(keel);

  // Glowing themed energy core band under the floating deck
  const underGlowMat = new THREE.MeshStandardMaterial({
    color: palette.energyBandColor,
    emissive: palette.energyBandEmissive,
    emissiveIntensity: 0.9,
    roughness: 0.25
  });
  const underBand = new THREE.Mesh(
    new THREE.BoxGeometry(fullSize + 0.4, 0.36, fullSize + 0.4),
    underGlowMat
  );
  underBand.position.y = -2.05;
  group.add(underBand);

  animatedMeshes.push({
    type: 'pulseMat',
    mat: underGlowMat,
    base: 0.85,
    amp: 0.28,
    speed: 2.2,
    phase: 0
  });

  // Low stone parapet border & glowing edge runes along all 4 sides
  const trimStoneMat = new THREE.MeshStandardMaterial({
    color: palette.parapetColor,
    roughness: 0.55,
    metalness: 0.25
  });
  const runeMatA = new THREE.MeshStandardMaterial({
    color: palette.runeColorA,
    emissive: palette.runeColorA,
    emissiveIntensity: 1.0,
    roughness: 0.2
  });
  const runeMatB = new THREE.MeshStandardMaterial({
    color: palette.runeColorB,
    emissive: palette.runeEmissiveB,
    emissiveIntensity: 0.95,
    roughness: 0.2
  });
  animatedMeshes.push(
    { type: 'pulseMat', mat: runeMatA, base: 0.95, amp: 0.35, speed: 2.6, phase: 0.4 },
    { type: 'pulseMat', mat: runeMatB, base: 0.9, amp: 0.35, speed: 2.6, phase: 2.0 }
  );

  const borderLen = fullSize + 1.6;
  const borderBarGeoX = new THREE.BoxGeometry(borderLen, 0.9, 1.0);
  const borderBarGeoZ = new THREE.BoxGeometry(1.0, 0.9, borderLen);
  const runeStripGeoX = new THREE.BoxGeometry(3.2, 0.08, 0.55);
  const runeStripGeoZ = new THREE.BoxGeometry(0.55, 0.08, 3.2);

  const edgeOffset = halfSize + 0.5;
  const northBar = new THREE.Mesh(borderBarGeoX, trimStoneMat);
  northBar.position.set(0, 0.35, -edgeOffset);
  group.add(northBar);

  const southBar = new THREE.Mesh(borderBarGeoX, trimStoneMat);
  southBar.position.set(0, 0.35, edgeOffset);
  group.add(southBar);

  const westBar = new THREE.Mesh(borderBarGeoZ, trimStoneMat);
  westBar.position.set(-edgeOffset, 0.35, 0);
  group.add(westBar);

  const eastBar = new THREE.Mesh(borderBarGeoZ, trimStoneMat);
  eastBar.position.set(edgeOffset, 0.35, 0);
  group.add(eastBar);

  // Glowing floor edge runes inlaid just inside the arena perimeter
  const runeOffset = halfSize - 1.15;
  for (let i = -4; i <= 4; i++) {
    const pos = i * 5.6;
    const mat = Math.abs(i) % 2 === 0 ? runeMatA : runeMatB;

    const rN = new THREE.Mesh(runeStripGeoX, mat);
    rN.position.set(pos, 0.04, -runeOffset);
    group.add(rN);

    const rS = new THREE.Mesh(runeStripGeoX, mat);
    rS.position.set(pos, 0.04, runeOffset);
    group.add(rS);

    const rW = new THREE.Mesh(runeStripGeoZ, mat);
    rW.position.set(-runeOffset, 0.04, pos);
    group.add(rW);

    const rE = new THREE.Mesh(runeStripGeoZ, mat);
    rE.position.set(runeOffset, 0.04, pos);
    group.add(rE);
  }

  // Subtle floor ley-lines radiating from Central Citadel toward outer hills
  const leyMat = new THREE.MeshBasicMaterial({
    color: palette.leyLineColor,
    transparent: true,
    opacity: 0.26,
    side: THREE.DoubleSide
  });
  const hillTargets = KOTH_MAP.hills.slice(1);
  for (const h of hillTargets) {
    const len = Math.hypot(h.x, h.z);
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.42, len), leyMat);
    strip.rotation.x = -Math.PI / 2;
    strip.rotation.z = -Math.atan2(h.x, h.z);
    strip.position.set(h.x * 0.5, 0.03, h.z * 0.5);
    group.add(strip);
  }
}

function buildPlatformsAndHillMarkers(THREE, group, palette) {
  const stoneTrimMat = new THREE.MeshStandardMaterial({
    color: palette.platformTrimColor,
    roughness: 0.5,
    metalness: 0.3
  });
  const capMat = new THREE.MeshStandardMaterial({
    color: palette.platformCapColor,
    roughness: palette.tilePattern === 'ice' ? 0.25 : 0.55,
    metalness: 0.15
  });

  // Render every walkable platform matching KOTH_MAP.platforms collision geometry
  for (let i = 0; i < KOTH_MAP.platforms.length; i++) {
    const p = KOTH_MAP.platforms[i];
    const isHilltop = i < KOTH_MAP.hills.length;
    const themedHex = isHilltop
      ? palette.hilltopColors[i % palette.hilltopColors.length]
      : palette.stepColors[(i - KOTH_MAP.hills.length) % palette.stepColors.length];
    const platColor = new THREE.Color(themedHex);

    const bodyMat = new THREE.MeshStandardMaterial({
      color: platColor,
      roughness: palette.tilePattern === 'ice' ? 0.28 : isHilltop ? 0.45 : 0.55,
      metalness: palette.tilePattern === 'grid' ? 0.32 : 0.2
    });

    const body = new THREE.Mesh(new THREE.BoxGeometry(p.w, p.h, p.d), bodyMat);
    body.position.set(p.x, p.y, p.z);
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    const topY = p.y + p.h * 0.5;

    if (isHilltop) {
      // Citadel stone top slab inset + glowing edge accent rim
      const topSlab = new THREE.Mesh(
        new THREE.BoxGeometry(p.w - 0.5, 0.12, p.d - 0.5),
        capMat
      );
      topSlab.position.set(p.x, topY - 0.04, p.z);
      topSlab.receiveShadow = true;
      group.add(topSlab);

      const trim = new THREE.Mesh(
        new THREE.BoxGeometry(p.w + 0.22, 0.22, p.d + 0.22),
        stoneTrimMat
      );
      trim.position.set(p.x, 0.11, p.z);
      group.add(trim);
    } else {
      // Glowing top edge strip on stepping blocks
      const glowStripMat = new THREE.MeshStandardMaterial({
        color: platColor,
        emissive: platColor,
        emissiveIntensity: 0.55,
        roughness: 0.3
      });
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(p.w + 0.08, 0.12, p.d + 0.08),
        glowStripMat
      );
      strip.position.set(p.x, topY - 0.08, p.z);
      group.add(strip);
    }
  }

  // Permanent etched capture-zone marker rings on all 4 hilltops so players know all hills
  const markerColors = palette.markerColors;
  for (let i = 0; i < KOTH_MAP.hills.length; i++) {
    const h = KOTH_MAP.hills[i];
    const col = markerColors[i % markerColors.length];

    const ringMat = new THREE.MeshBasicMaterial({
      color: col,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(h.r - 0.32, h.r, 32), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(h.x, h.y + 0.035, h.z);
    group.add(ring);

    const innerDot = new THREE.Mesh(new THREE.RingGeometry(0.65, 1.05, 24), ringMat);
    innerDot.rotation.x = -Math.PI / 2;
    innerDot.position.set(h.x, h.y + 0.035, h.z);
    group.add(innerDot);
  }
}

function buildJumpPads(THREE, group, jumpPads, jumpPadMeshes, animatedMeshes, palette) {
  const baseMat = new THREE.MeshStandardMaterial({
    color: palette.platformTrimColor,
    roughness: 0.42,
    metalness: 0.5
  });
  const padMat = new THREE.MeshStandardMaterial({
    color: palette.jumpPadColor,
    emissive: palette.jumpPadEmissive,
    emissiveIntensity: 0.85,
    roughness: 0.25
  });
  const rimMat = new THREE.MeshStandardMaterial({
    color: palette.jumpRimColor,
    emissive: palette.jumpRimColor,
    emissiveIntensity: 0.65,
    roughness: 0.25
  });

  for (let i = 0; i < jumpPads.length; i++) {
    const jp = jumpPads[i];
    const padGroup = new THREE.Group();
    padGroup.position.set(jp.x, 0, jp.z);

    // Outer metallic socket
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(jp.r * 1.04, jp.r * 1.14, 0.28, 24),
      baseMat
    );
    base.position.y = 0.14;
    padGroup.add(base);

    // Glowing spring cushion
    const cushion = new THREE.Mesh(
      new THREE.CylinderGeometry(jp.r * 0.82, jp.r * 0.9, 0.22, 24),
      padMat
    );
    cushion.position.y = 0.34;
    padGroup.add(cushion);

    // Launch rim
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(jp.r * 0.86, 0.11, 8, 24),
      rimMat
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.42;
    padGroup.add(rim);

    group.add(padGroup);
    jumpPadMeshes.push(padGroup);

    // Rising holographic updraft ring
    const ringMat = new THREE.MeshBasicMaterial({
      color: palette.jumpRingColor,
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide
    });
    const airRing = new THREE.Mesh(
      new THREE.RingGeometry(jp.r * 0.55, jp.r * 0.74, 24),
      ringMat
    );
    airRing.rotation.x = -Math.PI / 2;
    airRing.position.set(jp.x, 0.55, jp.z);
    group.add(airRing);

    animatedMeshes.push({
      type: 'jumpRing',
      mesh: airRing,
      baseY: 0.55,
      riseHeight: 2.3,
      phase: i * 0.25
    });
  }
}

function buildPerimeterObelisks(THREE, group, halfSize, animatedMeshes, palette) {
  // 8 floating crystal obelisks ringing the Sky Citadel perimeter
  const obeliskDist = halfSize + 6.5;
  const crystalGeo = new THREE.OctahedronGeometry(1.75, 0);
  const shardGeo = new THREE.ConeGeometry(0.95, 2.8, 6);
  const haloGeo = new THREE.TorusGeometry(2.45, 0.09, 6, 20);
  const plinthGeo = new THREE.CylinderGeometry(1.4, 2.1, 2.0, 6);

  const plinthMat = new THREE.MeshStandardMaterial({
    color: palette.plinthColor,
    roughness: 0.65,
    metalness: 0.25
  });
  const crystalPalette = palette.obeliskColors;
  const crystalMats = crystalPalette.map(
    (c) =>
      new THREE.MeshStandardMaterial({
        color: c,
        emissive: c,
        emissiveIntensity: 0.65,
        roughness: 0.18,
        metalness: 0.35
      })
  );
  const haloMat = new THREE.MeshBasicMaterial({
    color: palette.obeliskHaloColor,
    transparent: true,
    opacity: 0.55
  });

  const angles = [
    Math.PI * 0.25,
    Math.PI * 0.75,
    Math.PI * 1.25,
    Math.PI * 1.75,
    0,
    Math.PI * 0.5,
    Math.PI,
    Math.PI * 1.5
  ];

  for (let i = 0; i < angles.length; i++) {
    const a = angles[i];
    const isCorner = i < 4;
    const dist = isCorner ? halfSize + 5.8 : obeliskDist + 2.5;
    const ox = Math.cos(a) * dist;
    const oz = Math.sin(a) * dist;
    const baseY = isCorner ? 6.4 : 4.8;

    const obeliskGroup = new THREE.Group();
    obeliskGroup.position.set(ox, baseY, oz);

    const mat = crystalMats[i % crystalMats.length];

    // Elongated crystal core
    const crystal = new THREE.Mesh(crystalGeo, mat);
    crystal.scale.set(0.85, isCorner ? 2.25 : 1.75, 0.85);
    obeliskGroup.add(crystal);

    // Lower floating stone anchor plinth
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    plinth.position.y = -4.8;
    obeliskGroup.add(plinth);

    // Underside inverted crystal tip
    const tip = new THREE.Mesh(shardGeo, mat);
    tip.rotation.x = Math.PI;
    tip.position.y = -7.0;
    obeliskGroup.add(tip);

    // Orbiting rune halo
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.rotation.x = Math.PI / 2.6;
    obeliskGroup.add(halo);

    group.add(obeliskGroup);

    animatedMeshes.push({
      type: 'obelisk',
      mesh: obeliskGroup,
      halo,
      baseY,
      amp: isCorner ? 0.85 : 0.65,
      speed: 1.3 + (i % 3) * 0.25,
      phase: i * 0.9
    });
  }
}

function buildGoldenHillZone(THREE, group) {
  const initialHill = KOTH_MAP.hills[0];

  // --- 1. Golden Capture Zone Ring (`hillZoneMesh`) ---
  const hillZoneMesh = new THREE.Group();
  hillZoneMesh.position.set(initialHill.x, initialHill.y + 0.06, initialHill.z);

  const goldRingMat = new THREE.MeshStandardMaterial({
    color: 0xfde047,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.35,
    roughness: 0.18,
    metalness: 0.6
  });

  // Outer golden torus boundary
  const outerTorus = new THREE.Mesh(
    new THREE.TorusGeometry(BASE_HILL_RADIUS, 0.22, 10, 36),
    goldRingMat
  );
  outerTorus.rotation.x = Math.PI / 2;
  outerTorus.position.y = 0.14;
  hillZoneMesh.add(outerTorus);

  // Translucent golden capture pad fill
  const discMat = new THREE.MeshBasicMaterial({
    color: 0xfacc15,
    transparent: true,
    opacity: 0.26,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const captureDisc = new THREE.Mesh(
    new THREE.CircleGeometry(BASE_HILL_RADIUS - 0.15, 36),
    discMat
  );
  captureDisc.rotation.x = -Math.PI / 2;
  captureDisc.position.y = 0.02;
  hillZoneMesh.add(captureDisc);

  // Rotating inner arcane rune ring
  const innerRingMat = new THREE.MeshBasicMaterial({
    color: 0xfef08a,
    transparent: true,
    opacity: 0.78,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const innerRing = new THREE.Mesh(
    new THREE.RingGeometry(BASE_HILL_RADIUS * 0.68, BASE_HILL_RADIUS * 0.75, 24),
    innerRingMat
  );
  innerRing.rotation.x = -Math.PI / 2;
  innerRing.position.y = 0.05;
  hillZoneMesh.add(innerRing);

  // 4 floating golden crown gems orbiting the capture perimeter
  const gemGeo = new THREE.OctahedronGeometry(0.42, 0);
  const crownOrbit = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const gem = new THREE.Mesh(gemGeo, goldRingMat);
    gem.position.set(
      Math.cos(a) * (BASE_HILL_RADIUS + 0.15),
      0.85,
      Math.sin(a) * (BASE_HILL_RADIUS + 0.15)
    );
    crownOrbit.add(gem);
  }
  hillZoneMesh.add(crownOrbit);

  hillZoneMesh.userData = {
    goldRingMat,
    discMat,
    innerRing,
    crownOrbit
  };
  group.add(hillZoneMesh);

  // --- 2. Golden Sky Beam (`hillBeamMesh`) ---
  const hillBeamMesh = new THREE.Group();
  hillBeamMesh.position.set(initialHill.x, initialHill.y, initialHill.z);

  const beamHeight = 36;
  const outerBeamMat = new THREE.MeshBasicMaterial({
    color: 0xfacc15,
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const outerBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(BASE_HILL_RADIUS * 0.88, BASE_HILL_RADIUS * 0.96, beamHeight, 24, 1, true),
    outerBeamMat
  );
  outerBeam.position.y = beamHeight * 0.5;
  hillBeamMesh.add(outerBeam);

  const coreBeamMat = new THREE.MeshBasicMaterial({
    color: 0xfef9c3,
    transparent: true,
    opacity: 0.24,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const coreBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(BASE_HILL_RADIUS * 0.28, BASE_HILL_RADIUS * 0.42, beamHeight, 16, 1, true),
    coreBeamMat
  );
  coreBeam.position.y = beamHeight * 0.5;
  hillBeamMesh.add(coreBeam);

  // Ascending golden pulse ring inside the sky beam
  const beamRingMat = new THREE.MeshBasicMaterial({
    color: 0xfde047,
    transparent: true,
    opacity: 0.65,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const beamRing = new THREE.Mesh(
    new THREE.TorusGeometry(BASE_HILL_RADIUS * 0.82, 0.14, 8, 28),
    beamRingMat
  );
  beamRing.rotation.x = Math.PI / 2;
  beamRing.position.y = 1.5;
  hillBeamMesh.add(beamRing);

  hillBeamMesh.userData = {
    outerBeamMat,
    coreBeamMat,
    beamRing,
    beamRingMat
  };
  group.add(hillBeamMesh);

  return { hillZoneMesh, hillBeamMesh };
}

/**
 * Builds the King of the Hill Sky Citadel arena inside `group`.
 * Reuses geometries & materials for smooth 60fps performance on iPads.
 *
 * @param {typeof import('three')} THREE
 * @param {import('three').Group} group
 * @param {{ theme?: string } | null} [variant=null]
 * @returns {{ hillZoneMesh: object, hillBeamMesh: object, jumpPadMeshes: Array, animatedMeshes: Array }}
 */
export function buildKothWorld(THREE, group, variant = null) {
  const theme = variant?.theme || 'classic';
  const palette = KOTH_THEMES[theme] || KOTH_THEMES.classic;

  const jumpPadMeshes = [];
  const animatedMeshes = [];

  buildCitadelFloorAndRunes(THREE, group, KOTH_MAP.halfSize, animatedMeshes, palette);
  buildPlatformsAndHillMarkers(THREE, group, palette);
  buildJumpPads(THREE, group, KOTH_MAP.jumpPads, jumpPadMeshes, animatedMeshes, palette);
  buildPerimeterObelisks(THREE, group, KOTH_MAP.halfSize, animatedMeshes, palette);
  const { hillZoneMesh, hillBeamMesh } = buildGoldenHillZone(THREE, group);

  return { hillZoneMesh, hillBeamMesh, jumpPadMeshes, animatedMeshes };
}

/**
 * Animates the Sky Citadel capture zone, sky beam, jump pads, runes, and floating crystal obelisks.
 */
export function updateKothWorld(
  hillZoneMesh,
  hillBeamMesh,
  activeHillIndex,
  jumpPadMeshes,
  animatedMeshes,
  dt,
  timeSec
) {
  const t = typeof timeSec === 'number' ? timeSec : 0;
  const delta = typeof dt === 'number' ? Math.min(dt, 0.1) : 0.016;
  const lerpAlpha = 1 - Math.exp(-8.5 * delta);

  const hills = KOTH_MAP.hills;
  const safeIndex =
    typeof activeHillIndex === 'number' && Number.isFinite(activeHillIndex)
      ? ((Math.floor(activeHillIndex) % hills.length) + hills.length) % hills.length
      : 0;
  const targetHill = hills[safeIndex];
  const targetScale = targetHill.r / BASE_HILL_RADIUS;

  // Smoothly move & pulse the Golden Capture Zone Ring onto the active hill
  if (hillZoneMesh && hillZoneMesh.position) {
    const targetY = targetHill.y + 0.06;
    hillZoneMesh.position.x += (targetHill.x - hillZoneMesh.position.x) * lerpAlpha;
    hillZoneMesh.position.y += (targetY - hillZoneMesh.position.y) * lerpAlpha;
    hillZoneMesh.position.z += (targetHill.z - hillZoneMesh.position.z) * lerpAlpha;

    const pulseScale = targetScale * (1 + Math.sin(t * 4.2) * 0.025);
    const curS = hillZoneMesh.scale.x || 1;
    const nextS = curS + (pulseScale - curS) * lerpAlpha;
    hillZoneMesh.scale.set(nextS, 1, nextS);

    const ud = hillZoneMesh.userData;
    if (ud) {
      if (ud.goldRingMat) {
        ud.goldRingMat.emissiveIntensity = 1.25 + Math.sin(t * 4.5) * 0.4;
      }
      if (ud.discMat) {
        ud.discMat.opacity = 0.22 + Math.sin(t * 3.8) * 0.08;
      }
      if (ud.innerRing) {
        ud.innerRing.rotation.z = t * 1.15;
      }
      if (ud.crownOrbit) {
        ud.crownOrbit.rotation.y = -t * 1.35;
        ud.crownOrbit.position.y = Math.sin(t * 3.0) * 0.16;
      }
    }
  }

  // Smoothly move & shimmer the Golden Sky Beam onto the active hill
  if (hillBeamMesh && hillBeamMesh.position) {
    hillBeamMesh.position.x += (targetHill.x - hillBeamMesh.position.x) * lerpAlpha;
    hillBeamMesh.position.y += (targetHill.y - hillBeamMesh.position.y) * lerpAlpha;
    hillBeamMesh.position.z += (targetHill.z - hillBeamMesh.position.z) * lerpAlpha;

    const curBeamS = hillBeamMesh.scale.x || 1;
    const nextBeamS = curBeamS + (targetScale - curBeamS) * lerpAlpha;
    hillBeamMesh.scale.set(nextBeamS, 1, nextBeamS);
    hillBeamMesh.rotation.y = t * 0.45;

    const ud = hillBeamMesh.userData;
    if (ud) {
      if (ud.outerBeamMat) {
        ud.outerBeamMat.opacity = 0.14 + Math.sin(t * 3.2) * 0.05;
      }
      if (ud.coreBeamMat) {
        ud.coreBeamMat.opacity = 0.2 + Math.sin(t * 4.8 + 0.8) * 0.07;
      }
      if (ud.beamRing) {
        const cycle = (t * 0.55) % 1;
        ud.beamRing.position.y = 0.6 + cycle * 16.0;
        const rScale = 0.92 + Math.sin(cycle * Math.PI) * 0.14;
        ud.beamRing.scale.set(rScale, rScale, 1);
        if (ud.beamRingMat) {
          ud.beamRingMat.opacity = Math.sin(cycle * Math.PI) * 0.72;
        }
      }
    }
  }

  // Pulse outer jump pads
  if (Array.isArray(jumpPadMeshes)) {
    const pulseXZ = 1 + Math.sin(t * 5.0) * 0.055;
    const pulseY = 1 + Math.sin(t * 5.0 + Math.PI / 2) * 0.08;
    for (let i = 0; i < jumpPadMeshes.length; i++) {
      const pad = jumpPadMeshes[i];
      if (pad && pad.scale) {
        pad.scale.set(pulseXZ, pulseY, pulseXZ);
      }
    }
  }

  // Animate rising jump pad rings, glowing runes, and floating crystal obelisks
  if (!Array.isArray(animatedMeshes)) return;

  for (let i = 0; i < animatedMeshes.length; i++) {
    const item = animatedMeshes[i];
    if (!item) continue;

    switch (item.type) {
      case 'jumpRing': {
        if (!item.mesh) break;
        const cycle = (t * 0.85 + item.phase) % 1;
        item.mesh.position.y = item.baseY + cycle * item.riseHeight;
        const s = 0.88 + cycle * 0.34;
        item.mesh.scale.set(s, s, 1);
        if (item.mesh.material) {
          item.mesh.material.opacity = Math.sin(cycle * Math.PI) * 0.8;
        }
        break;
      }
      case 'obelisk': {
        if (!item.mesh) break;
        item.mesh.position.y = item.baseY + Math.sin(t * item.speed + item.phase) * item.amp;
        item.mesh.rotation.y = t * 0.45 + item.phase;
        if (item.halo) {
          item.halo.rotation.z = -t * 1.4 + item.phase;
          item.halo.rotation.x = Math.PI / 2.6 + Math.sin(t * 1.1 + item.phase) * 0.25;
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
