// Capture The Flag (CTF) — 3D world builder, map layout, 10 themed arenas, waving flags & animations

export const CTF_TUNING = {
  moveSpeed: 12.6,
  boostMult: 1.4,
  carrierSpeedMult: 0.88,
  gravity: 32,
  jumpVelocity: 12.0
};

export const CTF_MAP = {
  halfX: 34,
  halfZ: 22,
  redBase: { x: -26, z: 0 },
  blueBase: { x: 26, z: 0 },
  obstacles: [
    { x: 0, y: 1.5, z: 0, w: 4, h: 3, d: 10 },
    { x: -13, y: 1.5, z: -9, w: 6, h: 3, d: 3 },
    { x: -13, y: 1.5, z: 9, w: 6, h: 3, d: 3 },
    { x: 13, y: 1.5, z: -9, w: 6, h: 3, d: 3 },
    { x: 13, y: 1.5, z: 9, w: 6, h: 3, d: 3 }
  ],
  jumpPads: [
    { x: 0, z: -15, r: 2.2, power: 18 },
    { x: 0, z: 15, r: 2.2, power: 18 }
  ]
};

const RED_TEAM = {
  primary: 0xef4444,
  emissive: 0xdc2626,
  bright: 0xff6b6b,
  trim: 0x7f1d1d,
  canvasMain: '#ef4444',
  canvasGlow: 'rgba(239, 68, 68, 0.22)',
  canvasWash: 'rgba(239, 68, 68, 0.08)'
};

const BLUE_TEAM = {
  primary: 0x3b82f6,
  emissive: 0x2563eb,
  bright: 0x60a5fa,
  trim: 0x1e3a8a,
  canvasMain: '#3b82f6',
  canvasGlow: 'rgba(59, 130, 246, 0.22)',
  canvasWash: 'rgba(59, 130, 246, 0.08)'
};

const CTF_THEMES = {
  classic: {
    floorA: '#15803d',
    floorB: '#166534',
    floorAccent: 'rgba(255, 255, 255, 0.14)',
    floorLine: '#f8fafc',
    floorPattern: 'turf',
    floorFallback: 0x15803d,
    floorRoughness: 0.78,
    floorMetalness: 0.06,
    slabColor: 0x1e293b,
    wallBody: 0x334155,
    wallTrim: 0xfacc15,
    wallTrimEmissive: 0xd97706,
    barrierColor: 0x38bdf8,
    barrierOpacity: 0.18,
    obstacleBody: 0x475569,
    obstacleCap: 0xe2e8f0,
    obstacleTrim: 0x38bdf8,
    obstacleTrimEmissive: 0x0284c7,
    obstacleRoughness: 0.55,
    jumpCore: 0x22d3ee,
    jumpEmissive: 0x06b6d4,
    jumpRim: 0xfacc15,
    jumpRing: 0x67e8f9,
    pylonColor: 0x1e293b,
    pylonGlow: 0xfacc15
  },
  volcano: {
    floorA: '#231614',
    floorB: '#2e1c18',
    floorAccent: 'rgba(249, 115, 22, 0.35)',
    floorLine: '#fdba74',
    floorPattern: 'lava',
    floorFallback: 0x271815,
    floorRoughness: 0.84,
    floorMetalness: 0.14,
    slabColor: 0x140b09,
    wallBody: 0x292524,
    wallTrim: 0xf97316,
    wallTrimEmissive: 0xea580c,
    barrierColor: 0xff5a1f,
    barrierOpacity: 0.22,
    obstacleBody: 0x312826,
    obstacleCap: 0x57534e,
    obstacleTrim: 0xf97316,
    obstacleTrimEmissive: 0xdc2626,
    obstacleRoughness: 0.78,
    jumpCore: 0xf97316,
    jumpEmissive: 0xea580c,
    jumpRim: 0xfde047,
    jumpRing: 0xfdba74,
    pylonColor: 0x1c1917,
    pylonGlow: 0xf97316
  },
  glacier: {
    floorA: '#bae6fd',
    floorB: '#dbeafe',
    floorAccent: 'rgba(255, 255, 255, 0.48)',
    floorLine: '#ffffff',
    floorPattern: 'ice',
    floorFallback: 0xbae6fd,
    floorRoughness: 0.2,
    floorMetalness: 0.22,
    slabColor: 0x0c4a6e,
    wallBody: 0x7dd3fc,
    wallTrim: 0xe0f2fe,
    wallTrimEmissive: 0x38bdf8,
    barrierColor: 0x67e8f9,
    barrierOpacity: 0.24,
    obstacleBody: 0x93c5fd,
    obstacleCap: 0xf8fafc,
    obstacleTrim: 0x38bdf8,
    obstacleTrimEmissive: 0x0284c7,
    obstacleRoughness: 0.22,
    jumpCore: 0x67e8f9,
    jumpEmissive: 0x0ea5e9,
    jumpRim: 0xffffff,
    jumpRing: 0xe0f2fe,
    pylonColor: 0x0369a1,
    pylonGlow: 0x67e8f9
  },
  cyber: {
    floorA: '#0f172a',
    floorB: '#16203a',
    floorAccent: 'rgba(56, 189, 248, 0.34)',
    floorLine: '#38bdf8',
    floorPattern: 'grid',
    floorFallback: 0x0f172a,
    floorRoughness: 0.42,
    floorMetalness: 0.36,
    slabColor: 0x070b18,
    wallBody: 0x1e1b4b,
    wallTrim: 0x22d3ee,
    wallTrimEmissive: 0x06b6d4,
    barrierColor: 0xa855f7,
    barrierOpacity: 0.22,
    obstacleBody: 0x1e293b,
    obstacleCap: 0x312e81,
    obstacleTrim: 0xe879f9,
    obstacleTrimEmissive: 0xc026d3,
    obstacleRoughness: 0.35,
    jumpCore: 0x22d3ee,
    jumpEmissive: 0x0891b2,
    jumpRim: 0xf472b6,
    jumpRing: 0xe879f9,
    pylonColor: 0x0f172a,
    pylonGlow: 0x22d3ee
  },
  candy: {
    floorA: '#fbcfe8',
    floorB: '#f9a8d4',
    floorAccent: 'rgba(255, 255, 255, 0.38)',
    floorLine: '#ffffff',
    floorPattern: 'checker',
    floorFallback: 0xf9a8d4,
    floorRoughness: 0.38,
    floorMetalness: 0.08,
    slabColor: 0x9d174d,
    wallBody: 0xf472b6,
    wallTrim: 0xfef08a,
    wallTrimEmissive: 0xfacc15,
    barrierColor: 0xf9a8d4,
    barrierOpacity: 0.22,
    obstacleBody: 0xfde68a,
    obstacleCap: 0xffffff,
    obstacleTrim: 0xec4899,
    obstacleTrimEmissive: 0xdb2777,
    obstacleRoughness: 0.36,
    jumpCore: 0x34d399,
    jumpEmissive: 0x10b981,
    jumpRim: 0xfef08a,
    jumpRing: 0xa7f3d0,
    pylonColor: 0xec4899,
    pylonGlow: 0xfef08a
  },
  desert: {
    floorA: '#d97706',
    floorB: '#b45309',
    floorAccent: 'rgba(254, 243, 199, 0.24)',
    floorLine: '#fef3c7',
    floorPattern: 'sand',
    floorFallback: 0xc2690a,
    floorRoughness: 0.88,
    floorMetalness: 0.06,
    slabColor: 0x78350f,
    wallBody: 0x92400e,
    wallTrim: 0xfbbf24,
    wallTrimEmissive: 0xd97706,
    barrierColor: 0xfde68a,
    barrierOpacity: 0.18,
    obstacleBody: 0xb45309,
    obstacleCap: 0xfde68a,
    obstacleTrim: 0xf59e0b,
    obstacleTrimEmissive: 0xb45309,
    obstacleRoughness: 0.82,
    jumpCore: 0x2dd4bf,
    jumpEmissive: 0x0d9488,
    jumpRim: 0xfde047,
    jumpRing: 0x99f6e4,
    pylonColor: 0x78350f,
    pylonGlow: 0xfbbf24
  },
  moon: {
    floorA: '#334155',
    floorB: '#475569',
    floorAccent: 'rgba(226, 232, 240, 0.2)',
    floorLine: '#cbd5e1',
    floorPattern: 'crater',
    floorFallback: 0x475569,
    floorRoughness: 0.86,
    floorMetalness: 0.14,
    slabColor: 0x1e293b,
    wallBody: 0x64748b,
    wallTrim: 0x38bdf8,
    wallTrimEmissive: 0x0284c7,
    barrierColor: 0x7dd3fc,
    barrierOpacity: 0.18,
    obstacleBody: 0x475569,
    obstacleCap: 0xcbd5e1,
    obstacleTrim: 0x22d3ee,
    obstacleTrimEmissive: 0x0284c7,
    obstacleRoughness: 0.72,
    jumpCore: 0x38bdf8,
    jumpEmissive: 0x0284c7,
    jumpRim: 0xe2e8f0,
    jumpRing: 0xbae6fd,
    pylonColor: 0x334155,
    pylonGlow: 0x38bdf8
  },
  jungle: {
    floorA: '#14532d',
    floorB: '#1e3a29',
    floorAccent: 'rgba(250, 204, 21, 0.26)',
    floorLine: '#fde047',
    floorPattern: 'aztec',
    floorFallback: 0x164e2e,
    floorRoughness: 0.82,
    floorMetalness: 0.08,
    slabColor: 0x052e16,
    wallBody: 0x3f6212,
    wallTrim: 0xfacc15,
    wallTrimEmissive: 0xca8a04,
    barrierColor: 0x4ade80,
    barrierOpacity: 0.18,
    obstacleBody: 0x4d5d42,
    obstacleCap: 0xa3b18a,
    obstacleTrim: 0xfacc15,
    obstacleTrimEmissive: 0xca8a04,
    obstacleRoughness: 0.78,
    jumpCore: 0x4ade80,
    jumpEmissive: 0x16a34a,
    jumpRim: 0xfacc15,
    jumpRing: 0x86efac,
    pylonColor: 0x1c3a24,
    pylonGlow: 0xfacc15
  },
  sunset: {
    floorA: '#7c2d12',
    floorB: '#9a3412',
    floorAccent: 'rgba(253, 186, 116, 0.28)',
    floorLine: '#ffedd5',
    floorPattern: 'sand',
    floorFallback: 0x8c3012,
    floorRoughness: 0.76,
    floorMetalness: 0.1,
    slabColor: 0x431407,
    wallBody: 0x5c1d0c,
    wallTrim: 0xfb923c,
    wallTrimEmissive: 0xea580c,
    barrierColor: 0xfdba74,
    barrierOpacity: 0.2,
    obstacleBody: 0x9a3412,
    obstacleCap: 0xfed7aa,
    obstacleTrim: 0xf472b6,
    obstacleTrimEmissive: 0xdb2777,
    obstacleRoughness: 0.72,
    jumpCore: 0xfb923c,
    jumpEmissive: 0xea580c,
    jumpRim: 0xfef08a,
    jumpRing: 0xfed7aa,
    pylonColor: 0x431407,
    pylonGlow: 0xfb923c
  },
  cosmic: {
    floorA: '#0b1026',
    floorB: '#161b3a',
    floorAccent: 'rgba(192, 132, 252, 0.34)',
    floorLine: '#c4b5fd',
    floorPattern: 'stars',
    floorFallback: 0x111633,
    floorRoughness: 0.44,
    floorMetalness: 0.34,
    slabColor: 0x050816,
    wallBody: 0x1e1b4b,
    wallTrim: 0xc084fc,
    wallTrimEmissive: 0x9333ea,
    barrierColor: 0x818cf8,
    barrierOpacity: 0.22,
    obstacleBody: 0x1e2547,
    obstacleCap: 0x4338ca,
    obstacleTrim: 0x38bdf8,
    obstacleTrimEmissive: 0x0284c7,
    obstacleRoughness: 0.4,
    jumpCore: 0xc084fc,
    jumpEmissive: 0x9333ea,
    jumpRim: 0x38bdf8,
    jumpRing: 0xe9d5ff,
    pylonColor: 0x0f172a,
    pylonGlow: 0xc084fc
  }
};

function resolveTheme(variant) {
  const key = variant && typeof variant.theme === 'string' ? variant.theme.toLowerCase() : 'classic';
  return CTF_THEMES[key] || CTF_THEMES.classic;
}

/**
 * Generates a stylized procedural arena floor CanvasTexture with themed surface detail,
 * center line & circle, tactical lane markings, and clearly highlighted Red/Blue base zones.
 */
function createCtfFloorTexture(THREE, palette) {
  if (typeof document === 'undefined') return null;

  const W = 1024;
  const H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const fullX = CTF_MAP.halfX * 2;
  const fullZ = CTF_MAP.halfZ * 2;
  const toU = (wx) => ((wx + CTF_MAP.halfX) / fullX) * W;
  const toV = (wz) => ((wz + CTF_MAP.halfZ) / fullZ) * H;
  const scaleX = W / fullX;
  const scaleZ = H / fullZ;

  // Base fill
  ctx.fillStyle = palette.floorA;
  ctx.fillRect(0, 0, W, H);

  // Theme-specific tiled/striped surface pattern
  if (palette.floorPattern === 'turf') {
    const stripeCount = 14;
    const sw = W / stripeCount;
    ctx.fillStyle = palette.floorB;
    for (let i = 0; i < stripeCount; i += 2) {
      ctx.fillRect(i * sw, 0, sw, H);
    }
  } else if (palette.floorPattern === 'checker') {
    const cols = 16;
    const rows = 8;
    const cw = W / cols;
    const ch = H / rows;
    ctx.fillStyle = palette.floorB;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if ((r + c) % 2 === 0) ctx.fillRect(c * cw, r * ch, cw, ch);
      }
    }
  } else if (palette.floorPattern === 'grid') {
    const step = 64;
    ctx.fillStyle = palette.floorB;
    for (let y = 0; y < H; y += step * 2) {
      for (let x = 0; x < W; x += step * 2) {
        ctx.fillRect(x, y, step, step);
        ctx.fillRect(x + step, y + step, step, step);
      }
    }
    ctx.strokeStyle = palette.floorAccent;
    ctx.lineWidth = 2;
    for (let x = 0; x <= W; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y <= H; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
  } else if (palette.floorPattern === 'lava') {
    const step = 64;
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.lineWidth = 3;
    for (let y = 0; y < H; y += step) {
      for (let x = 0; x < W; x += step) {
        if (((x + y) / step) % 2 === 0) {
          ctx.fillStyle = palette.floorB;
          ctx.fillRect(x, y, step, step);
        }
        ctx.strokeRect(x, y, step, step);
      }
    }
    ctx.strokeStyle = palette.floorAccent;
    ctx.lineWidth = 3;
    const veins = [
      [[40, 60], [180, 120], [310, 90], [440, 180]],
      [[600, 70], [740, 150], [880, 110], [980, 210]],
      [[90, 420], [240, 360], [390, 410], [500, 340]],
      [[560, 430], [710, 350], [850, 400], [970, 330]]
    ];
    for (const pts of veins) {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.stroke();
    }
  } else if (palette.floorPattern === 'ice') {
    ctx.fillStyle = palette.floorB;
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 110 - 60, 0);
      ctx.lineTo(i * 110 + 25, 0);
      ctx.lineTo(i * 110 - 95, H);
      ctx.lineTo(i * 110 - 180, H);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = palette.floorAccent;
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 8; i++) {
      const cx = (i * 137 + 70) % W;
      const cy = (i * 97 + 60) % H;
      ctx.beginPath();
      ctx.moveTo(cx - 28, cy - 12);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + 32, cy - 18);
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + 10, cy + 26);
      ctx.stroke();
    }
  } else if (palette.floorPattern === 'crater') {
    ctx.fillStyle = palette.floorB;
    for (let y = 0; y < H; y += 64) {
      for (let x = 0; x < W; x += 64) {
        if (((x + y) / 64) % 2 === 0) ctx.fillRect(x, y, 64, 64);
      }
    }
    for (let i = 0; i < 18; i++) {
      const cx = (i * 173 + 65) % W;
      const cy = (i * 107 + 45) % H;
      const r = 14 + (i % 4) * 8;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = palette.floorAccent;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  } else if (palette.floorPattern === 'stars') {
    ctx.fillStyle = palette.floorB;
    for (let y = 0; y < H; y += 64) {
      for (let x = 0; x < W; x += 128) {
        if (((x / 128) + (y / 64)) % 2 === 0) ctx.fillRect(x, y, 128, 64);
      }
    }
    ctx.strokeStyle = 'rgba(129, 140, 248, 0.16)';
    ctx.lineWidth = 2;
    for (let x = 0; x <= W; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(254, 240, 138, 0.72)';
    for (let i = 0; i < 72; i++) {
      const sx = (i * 139 + 23) % W;
      const sy = (i * 89 + 17) % H;
      const s = i % 4 === 0 ? 3.5 : 2;
      ctx.fillRect(sx, sy, s, s);
    }
  } else if (palette.floorPattern === 'aztec') {
    const step = 64;
    ctx.fillStyle = palette.floorB;
    for (let y = 0; y < H; y += step) {
      for (let x = 0; x < W; x += step) {
        if (((x + y) / step) % 2 === 0) ctx.fillRect(x, y, step, step);
      }
    }
    ctx.strokeStyle = palette.floorAccent;
    ctx.lineWidth = 2;
    for (let y = 8; y < H; y += step) {
      for (let x = 8; x < W; x += step) {
        ctx.strokeRect(x, y, step - 16, step - 16);
      }
    }
  } else {
    // 'sand' and fallback
    const bands = 10;
    const bh = H / bands;
    ctx.fillStyle = palette.floorB;
    for (let i = 0; i < bands; i += 2) {
      ctx.fillRect(0, i * bh, W, bh);
    }
    ctx.strokeStyle = palette.floorAccent;
    ctx.lineWidth = 2;
    for (let x = 64; x < W; x += 128) {
      ctx.strokeRect(x - 40, 24, 80, H - 48);
    }
  }

  // Subtle team territory wash (left = Red, right = Blue)
  ctx.fillStyle = RED_TEAM.canvasWash;
  ctx.fillRect(0, 0, W * 0.5, H);
  ctx.fillStyle = BLUE_TEAM.canvasWash;
  ctx.fillRect(W * 0.5, 0, W * 0.5, H);

  // Outer court border
  ctx.strokeStyle = palette.floorLine;
  ctx.lineWidth = 6;
  ctx.globalAlpha = 0.85;
  ctx.strokeRect(18, 18, W - 36, H - 36);

  // Center dividing line
  ctx.beginPath();
  ctx.moveTo(W * 0.5, 18);
  ctx.lineTo(W * 0.5, H - 18);
  ctx.stroke();

  // Center arena emblem circle
  ctx.beginPath();
  ctx.ellipse(W * 0.5, H * 0.5, 5.2 * scaleX, 5.2 * scaleZ, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(W * 0.5, H * 0.5, 2.2 * scaleX, 2.2 * scaleZ, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.globalAlpha = 1;

  // Draw Red Base & Blue Base zones
  const drawBaseZone = (base, team) => {
    const cx = toU(base.x);
    const cy = toV(base.z);
    const rx = 5.4 * scaleX;
    const rz = 5.4 * scaleZ;

    // Soft glowing territory disc
    ctx.fillStyle = team.canvasGlow;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, rz, 0, 0, Math.PI * 2);
    ctx.fill();

    // Crisp outer team ring
    ctx.strokeStyle = team.canvasMain;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, rz, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Inner dashed capture ring
    ctx.save();
    ctx.setLineDash([12, 10]);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 3.6 * scaleX, 3.6 * scaleZ, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Lane accent line from base edge toward mid-field
    const dir = base.x < 0 ? 1 : -1;
    ctx.strokeStyle = team.canvasMain;
    ctx.lineWidth = 4;
    ctx.globalAlpha = 0.7;
    ctx.beginPath();
    ctx.moveTo(cx + dir * rx, cy);
    ctx.lineTo(cx + dir * (rx + 5.5 * scaleX), cy);
    ctx.stroke();
    ctx.globalAlpha = 1;
  };

  drawBaseZone(CTF_MAP.redBase, RED_TEAM);
  drawBaseZone(CTF_MAP.blueBase, BLUE_TEAM);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Generates a vibrant flag cloth CanvasTexture with crisp diagonal stripe & star/emblem.
 */
function createFlagClothTexture(THREE, teamHex) {
  if (typeof document === 'undefined') return null;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = teamHex;
  ctx.fillRect(0, 0, 256, 128);

  // Crisp bright arcade chevron & trim stripes
  ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
  ctx.fillRect(0, 0, 256, 16);
  ctx.fillRect(0, 112, 256, 16);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.beginPath();
  ctx.moveTo(64, 28);
  ctx.lineTo(118, 64);
  ctx.lineTo(64, 100);
  ctx.lineTo(94, 100);
  ctx.lineTo(148, 64);
  ctx.lineTo(94, 28);
  ctx.closePath();
  ctx.fill();

  // Secondary smaller trailing chevron
  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.beginPath();
  ctx.moveTo(142, 38);
  ctx.lineTo(180, 64);
  ctx.lineTo(142, 90);
  ctx.lineTo(162, 90);
  ctx.lineTo(200, 64);
  ctx.lineTo(162, 38);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds the arena floor, solid slab underbelly, and glowing boundary walls with corner pylons.
 */
function buildArenaAndWalls(THREE, group, palette, animatedMeshes) {
  const { halfX, halfZ } = CTF_MAP;
  const fullX = halfX * 2;
  const fullZ = halfZ * 2;

  // Stylized arena floor
  const floorTex = createCtfFloorTexture(THREE, palette);
  const floorGeo = new THREE.PlaneGeometry(fullX, fullZ);
  const floorMat = new THREE.MeshStandardMaterial({
    color: floorTex ? 0xffffff : palette.floorFallback,
    map: floorTex || null,
    roughness: palette.floorRoughness,
    metalness: palette.floorMetalness
  });
  const floorMesh = new THREE.Mesh(floorGeo, floorMat);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.position.y = 0;
  floorMesh.receiveShadow = true;
  group.add(floorMesh);

  // Chunky arena deck slab underbelly
  const slabGeo = new THREE.BoxGeometry(fullX + 2.4, 2.4, fullZ + 2.4);
  const slabMat = new THREE.MeshStandardMaterial({
    color: palette.slabColor,
    roughness: 0.72,
    metalness: 0.25
  });
  const slabMesh = new THREE.Mesh(slabGeo, slabMat);
  slabMesh.position.y = -1.24;
  group.add(slabMesh);

  // Shared materials for perimeter walls
  const wallBodyMat = new THREE.MeshStandardMaterial({
    color: palette.wallBody,
    roughness: 0.55,
    metalness: 0.3
  });
  const wallTrimMat = new THREE.MeshStandardMaterial({
    color: palette.wallTrim,
    emissive: palette.wallTrimEmissive,
    emissiveIntensity: 0.9,
    roughness: 0.3,
    metalness: 0.4
  });
  const barrierMat = new THREE.MeshBasicMaterial({
    color: palette.barrierColor,
    transparent: true,
    opacity: palette.barrierOpacity,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  animatedMeshes.push({
    type: 'pulseMat',
    mat: wallTrimMat,
    base: 0.85,
    amp: 0.28,
    speed: 2.6,
    phase: 0
  });

  const wallThick = 1.2;
  const wallBaseH = 1.4;
  const barrierH = 2.0;

  // North & South walls (along X)
  const nsBaseGeo = new THREE.BoxGeometry(fullX + wallThick * 2, wallBaseH, wallThick);
  const nsTrimGeo = new THREE.BoxGeometry(fullX + wallThick * 2, 0.24, wallThick + 0.16);
  const nsBarrierGeo = new THREE.PlaneGeometry(fullX, barrierH);

  for (const sign of [-1, 1]) {
    const zPos = sign * (halfZ + wallThick * 0.5);
    const base = new THREE.Mesh(nsBaseGeo, wallBodyMat);
    base.position.set(0, wallBaseH * 0.5, zPos);
    group.add(base);

    const trim = new THREE.Mesh(nsTrimGeo, wallTrimMat);
    trim.position.set(0, wallBaseH + 0.12, zPos);
    group.add(trim);

    const barrier = new THREE.Mesh(nsBarrierGeo, barrierMat);
    barrier.position.set(0, wallBaseH + barrierH * 0.5 + 0.2, sign * halfZ);
    group.add(barrier);
  }

  // West (Red) & East (Blue) end walls (along Z) with team-colored glow trim
  const ewBaseGeo = new THREE.BoxGeometry(wallThick, wallBaseH, fullZ);
  const ewTrimGeo = new THREE.BoxGeometry(wallThick + 0.16, 0.24, fullZ);
  const ewBarrierGeo = new THREE.PlaneGeometry(fullZ, barrierH);

  const endSpecs = [
    { sign: -1, team: RED_TEAM },
    { sign: 1, team: BLUE_TEAM }
  ];
  for (const { sign, team } of endSpecs) {
    const xPos = sign * (halfX + wallThick * 0.5);
    const base = new THREE.Mesh(ewBaseGeo, wallBodyMat);
    base.position.set(xPos, wallBaseH * 0.5, 0);
    group.add(base);

    const teamTrimMat = new THREE.MeshStandardMaterial({
      color: team.primary,
      emissive: team.emissive,
      emissiveIntensity: 1.0,
      roughness: 0.25,
      metalness: 0.3
    });
    const trim = new THREE.Mesh(ewTrimGeo, teamTrimMat);
    trim.position.set(xPos, wallBaseH + 0.12, 0);
    group.add(trim);

    const teamBarrierMat = new THREE.MeshBasicMaterial({
      color: team.bright,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const barrier = new THREE.Mesh(ewBarrierGeo, teamBarrierMat);
    barrier.rotation.y = Math.PI / 2;
    barrier.position.set(sign * halfX, wallBaseH + barrierH * 0.5 + 0.2, 0);
    group.add(barrier);
  }

  // 4 Corner glowing pylons (shared geometry & materials)
  const pylonGeo = new THREE.BoxGeometry(2.0, 4.6, 2.0);
  const pylonCapGeo = new THREE.OctahedronGeometry(0.75, 0);
  const pylonMat = new THREE.MeshStandardMaterial({
    color: palette.pylonColor,
    roughness: 0.5,
    metalness: 0.4
  });
  const pylonGlowMat = new THREE.MeshStandardMaterial({
    color: palette.pylonGlow,
    emissive: palette.pylonGlow,
    emissiveIntensity: 1.15,
    roughness: 0.2,
    metalness: 0.2
  });

  const corners = [
    [-halfX - 0.6, -halfZ - 0.6],
    [halfX + 0.6, -halfZ - 0.6],
    [-halfX - 0.6, halfZ + 0.6],
    [halfX + 0.6, halfZ + 0.6]
  ];
  for (let i = 0; i < corners.length; i++) {
    const [cx, cz] = corners[i];
    const pylon = new THREE.Mesh(pylonGeo, pylonMat);
    pylon.position.set(cx, 2.3, cz);
    group.add(pylon);

    const crystal = new THREE.Mesh(pylonCapGeo, pylonGlowMat);
    crystal.position.set(cx, 5.4, cz);
    group.add(crystal);

    animatedMeshes.push({
      type: 'floatSpin',
      mesh: crystal,
      baseY: 5.4,
      amp: 0.28,
      speed: 2.2,
      spinSpeed: 1.2,
      phase: i * 1.57
    });
  }
}

/**
 * Builds Red Base and Blue Base pedestals + iconic glowing team arches at redBase & blueBase.
 */
function buildTeamBases(THREE, group, animatedMeshes) {
  const pedestalOuterGeo = new THREE.CylinderGeometry(2.5, 2.9, 0.22, 16);
  const pedestalInnerGeo = new THREE.CylinderGeometry(1.5, 1.8, 0.34, 16);
  const ringGeo = new THREE.TorusGeometry(3.2, 0.14, 10, 32);
  const pillarGeo = new THREE.BoxGeometry(0.9, 5.2, 0.9);
  const archTopGeo = new THREE.BoxGeometry(1.0, 0.75, 9.0);
  const archGlowGeo = new THREE.BoxGeometry(1.08, 0.28, 8.2);
  const crownGeo = new THREE.OctahedronGeometry(0.55, 0);

  const neutralDarkMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.5,
    metalness: 0.45
  });

  const bases = [
    { pos: CTF_MAP.redBase, team: RED_TEAM, phase: 0 },
    { pos: CTF_MAP.blueBase, team: BLUE_TEAM, phase: Math.PI }
  ];

  for (const { pos, team, phase } of bases) {
    const baseGroup = new THREE.Group();
    baseGroup.position.set(pos.x, 0, pos.z);
    group.add(baseGroup);

    const teamMat = new THREE.MeshStandardMaterial({
      color: team.primary,
      roughness: 0.4,
      metalness: 0.25
    });
    const teamGlowMat = new THREE.MeshStandardMaterial({
      color: team.bright,
      emissive: team.emissive,
      emissiveIntensity: 1.2,
      roughness: 0.2,
      metalness: 0.2
    });

    animatedMeshes.push({
      type: 'pulseMat',
      mat: teamGlowMat,
      base: 1.1,
      amp: 0.4,
      speed: 3.2,
      phase
    });

    // Stepped circular flag pedestal
    const pedOuter = new THREE.Mesh(pedestalOuterGeo, neutralDarkMat);
    pedOuter.position.y = 0.11;
    pedOuter.receiveShadow = true;
    baseGroup.add(pedOuter);

    const pedInner = new THREE.Mesh(pedestalInnerGeo, teamMat);
    pedInner.position.y = 0.17;
    baseGroup.add(pedInner);

    // Glowing floor beacon ring around pedestal
    const ring = new THREE.Mesh(ringGeo, teamGlowMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.12;
    baseGroup.add(ring);

    // Grand framing team arch (wide Z clearance = ±4.0 so players run cleanly through)
    for (const zSign of [-1, 1]) {
      const pillar = new THREE.Mesh(pillarGeo, neutralDarkMat);
      pillar.position.set(0, 2.6, zSign * 4.0);
      baseGroup.add(pillar);

      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(0.98, 4.4, 0.26),
        teamGlowMat
      );
      stripe.position.set(0, 2.6, zSign * 4.0);
      baseGroup.add(stripe);
    }

    const archTop = new THREE.Mesh(archTopGeo, teamMat);
    archTop.position.set(0, 5.45, 0);
    baseGroup.add(archTop);

    const archGlow = new THREE.Mesh(archGlowGeo, teamGlowMat);
    archGlow.position.set(0, 5.05, 0);
    baseGroup.add(archGlow);

    // Floating team crystal above arch center
    const crown = new THREE.Mesh(crownGeo, teamGlowMat);
    crown.position.set(0, 6.5, 0);
    baseGroup.add(crown);

    animatedMeshes.push({
      type: 'floatSpin',
      mesh: crown,
      baseY: 6.5,
      amp: 0.22,
      speed: 2.8,
      spinSpeed: 1.6,
      phase
    });
  }
}

/**
 * Builds cover obstacles matching CTF_MAP.obstacles with shared geometries/materials.
 */
function buildObstacles(THREE, group, palette) {
  const bodyMat = new THREE.MeshStandardMaterial({
    color: palette.obstacleBody,
    roughness: palette.obstacleRoughness,
    metalness: 0.22
  });
  const capMat = new THREE.MeshStandardMaterial({
    color: palette.obstacleCap,
    roughness: 0.45,
    metalness: 0.25
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: palette.obstacleTrim,
    emissive: palette.obstacleTrimEmissive,
    emissiveIntensity: 0.9,
    roughness: 0.25,
    metalness: 0.3
  });

  // Cache geometries by "w_h_d" key so symmetric obstacles share identical buffers
  const geoCache = new Map();
  const getGeos = (w, h, d) => {
    const key = `${w}_${h}_${d}`;
    let entry = geoCache.get(key);
    if (!entry) {
      entry = {
        body: new THREE.BoxGeometry(w, h - 0.24, d),
        cap: new THREE.BoxGeometry(w + 0.16, 0.24, d + 0.16),
        trim: new THREE.BoxGeometry(w + 0.1, 0.16, d + 0.1)
      };
      geoCache.set(key, entry);
    }
    return entry;
  };

  for (const ob of CTF_MAP.obstacles) {
    const geos = getGeos(ob.w, ob.h, ob.d);

    const body = new THREE.Mesh(geos.body, bodyMat);
    body.position.set(ob.x, ob.y - 0.12, ob.z);
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    const cap = new THREE.Mesh(geos.cap, capMat);
    cap.position.set(ob.x, ob.y + ob.h * 0.5 - 0.12, ob.z);
    cap.receiveShadow = true;
    group.add(cap);

    const trim = new THREE.Mesh(geos.trim, trimMat);
    trim.position.set(ob.x, ob.y + ob.h * 0.5 - 0.34, ob.z);
    group.add(trim);
  }
}

/**
 * Builds glowing jump pads at CTF_MAP.jumpPads with pulsing cores and rising energy rings.
 */
function buildJumpPads(THREE, group, palette, jumpPadMeshes, animatedMeshes) {
  const rimMat = new THREE.MeshStandardMaterial({
    color: palette.jumpRim,
    roughness: 0.35,
    metalness: 0.55
  });
  const coreMat = new THREE.MeshStandardMaterial({
    color: palette.jumpCore,
    emissive: palette.jumpEmissive,
    emissiveIntensity: 1.25,
    roughness: 0.2,
    metalness: 0.2
  });

  for (let i = 0; i < CTF_MAP.jumpPads.length; i++) {
    const pad = CTF_MAP.jumpPads[i];
    const r = pad.r || 2.2;

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.05, r * 1.18, 0.26, 20), rimMat);
    rim.position.set(pad.x, 0.13, pad.z);
    group.add(rim);

    const core = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.84, r * 0.88, 0.32, 20), coreMat);
    core.position.set(pad.x, 0.18, pad.z);
    group.add(core);
    jumpPadMeshes.push(core);

    // Two staggered rising holographic rings per jump pad
    for (let k = 0; k < 2; k++) {
      const ringMat = new THREE.MeshBasicMaterial({
        color: palette.jumpRing,
        transparent: true,
        opacity: 0.7,
        depthWrite: false
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r * 0.78, 0.08, 8, 24), ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(pad.x, 0.35, pad.z);
      group.add(ring);

      animatedMeshes.push({
        type: 'jumpRing',
        mesh: ring,
        baseY: 0.32,
        riseHeight: 2.2,
        phase: i * 0.35 + k * 0.5
      });
    }
  }
}

/**
 * Builds a physical glowing 3D flag with metallic pole, waving segmented cloth,
 * glowing top finial, vertical aura beam, and floor beacon ring.
 */
function buildFlagMesh(THREE, team, startPos, phase) {
  const flagGroup = new THREE.Group();
  flagGroup.position.set(startPos.x, 0, startPos.z);

  // Sleek metallic pole
  const poleH = 4.2;
  const poleMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.25,
    metalness: 0.85
  });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, poleH, 10), poleMat);
  pole.position.y = poleH * 0.5;
  pole.castShadow = true;
  flagGroup.add(pole);

  // Glowing top finial orb
  const finialMat = new THREE.MeshStandardMaterial({
    color: team.bright,
    emissive: team.emissive,
    emissiveIntensity: 1.5,
    roughness: 0.15,
    metalness: 0.2
  });
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), finialMat);
  finial.position.y = poleH + 0.16;
  flagGroup.add(finial);

  // Waving 3D cloth (pinned along x = 0 at the pole, extends to +clothW)
  const clothW = 1.85;
  const clothH = 1.1;
  const clothGeo = new THREE.PlaneGeometry(clothW, clothH, 10, 4);
  clothGeo.translate(clothW * 0.5, 0, 0);
  const posAttr = clothGeo.attributes.position;
  const basePos = new Float32Array(posAttr.array.length);
  basePos.set(posAttr.array);

  const clothTex = createFlagClothTexture(THREE, team.canvasMain);
  const clothMat = new THREE.MeshStandardMaterial({
    color: clothTex ? 0xffffff : team.primary,
    map: clothTex || null,
    emissive: team.emissive,
    emissiveIntensity: 0.55,
    roughness: 0.42,
    metalness: 0.1,
    side: THREE.DoubleSide
  });
  const clothMesh = new THREE.Mesh(clothGeo, clothMat);
  clothMesh.position.set(0.06, poleH - clothH * 0.5 - 0.12, 0);
  clothMesh.castShadow = true;
  flagGroup.add(clothMesh);

  // Glowing beacon ring around the base of the flag
  const beaconMat = new THREE.MeshBasicMaterial({
    color: team.bright,
    transparent: true,
    opacity: 0.85,
    depthWrite: false
  });
  const beaconRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.09, 8, 24), beaconMat);
  beaconRing.rotation.x = Math.PI / 2;
  beaconRing.position.y = 0.28;
  flagGroup.add(beaconRing);

  // Subtle vertical beacon aura cylinder so players can spot the flag anywhere on the map
  const auraMat = new THREE.MeshBasicMaterial({
    color: team.primary,
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const auraBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.85, 5.5, 12, 1, true), auraMat);
  auraBeam.position.y = 2.75;
  flagGroup.add(auraBeam);

  flagGroup.userData = {
    clothGeo,
    basePos,
    clothW,
    beaconRing,
    beaconMat,
    auraMat,
    finialMat,
    phase,
    lastX: startPos.x,
    lastZ: startPos.z
  };

  return flagGroup;
}

/**
 * Builds the complete Capture The Flag 3D arena for the given variant theme.
 */
export function buildCtfWorld(THREE, group, variant = null) {
  const palette = resolveTheme(variant);
  const jumpPadMeshes = [];
  const animatedMeshes = [];

  buildArenaAndWalls(THREE, group, palette, animatedMeshes);
  buildTeamBases(THREE, group, animatedMeshes);
  buildObstacles(THREE, group, palette);
  buildJumpPads(THREE, group, palette, jumpPadMeshes, animatedMeshes);

  const redFlagMesh = buildFlagMesh(THREE, RED_TEAM, CTF_MAP.redBase, 0);
  const blueFlagMesh = buildFlagMesh(THREE, BLUE_TEAM, CTF_MAP.blueBase, Math.PI * 0.7);
  // Orient blue flag cloth toward mid-field initially
  blueFlagMesh.rotation.y = Math.PI;

  group.add(redFlagMesh);
  group.add(blueFlagMesh);

  return { redFlagMesh, blueFlagMesh, jumpPadMeshes, animatedMeshes };
}

/**
 * Smoothly moves a flag mesh to its target position and animates its waving cloth & beacon ring.
 */
function updateFlag(flagMesh, targetPos, fallbackBase, lerpAlpha, delta, t) {
  if (!flagMesh || !flagMesh.position) return;

  const tx = targetPos && typeof targetPos.x === 'number' ? targetPos.x : fallbackBase.x;
  const ty = targetPos && typeof targetPos.y === 'number' ? targetPos.y : 0;
  const tz = targetPos && typeof targetPos.z === 'number' ? targetPos.z : fallbackBase.z;

  const dx = tx - flagMesh.position.x;
  const dy = ty - flagMesh.position.y;
  const dz = tz - flagMesh.position.z;
  const distSq = dx * dx + dy * dy + dz * dz;

  // Snap immediately on large teleports (e.g. flag capture / return to base), smooth lerp otherwise
  if (distSq > 100) {
    flagMesh.position.set(tx, ty, tz);
  } else {
    flagMesh.position.x += dx * lerpAlpha;
    flagMesh.position.y += dy * lerpAlpha;
    flagMesh.position.z += dz * lerpAlpha;
  }

  const ud = flagMesh.userData;
  if (!ud) return;

  // Estimate horizontal speed for lively wind flutter when carried
  const moveDx = flagMesh.position.x - ud.lastX;
  const moveDz = flagMesh.position.z - ud.lastZ;
  const speed = delta > 0.0001 ? Math.min(20, Math.hypot(moveDx, moveDz) / delta) : 0;
  ud.lastX = flagMesh.position.x;
  ud.lastZ = flagMesh.position.z;

  // Gently trail the flag cloth behind movement direction when carried
  if (speed > 0.8) {
    const trailAngle = Math.atan2(-moveDz, -moveDx);
    let diff = trailAngle - flagMesh.rotation.y;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    flagMesh.rotation.y += diff * Math.min(1, delta * 10);
  }

  // Wave the cloth vertices smoothly (zero allocations)
  const { clothGeo, basePos, clothW, phase } = ud;
  if (clothGeo && basePos) {
    const posAttr = clothGeo.attributes.position;
    const arr = posAttr.array;
    const waveSpeed = 6.2 + speed * 0.45;
    const waveAmp = 0.2 + Math.min(0.16, speed * 0.012);
    const invW = 1 / clothW;

    for (let i = 0; i < arr.length; i += 3) {
      const bx = basePos[i];
      const by = basePos[i + 1];
      const bz = basePos[i + 2];
      const u = bx * invW; // 0 at pole, 1 at trailing edge
      if (u <= 0.001) continue;

      const w1 = Math.sin(u * 5.2 - t * waveSpeed + phase) * waveAmp * u;
      const w2 = Math.sin(u * 9.4 - t * (waveSpeed * 1.4) + by * 2.4 + phase) * 0.055 * u;
      arr[i + 2] = bz + w1 + w2;
      arr[i + 1] = by + Math.cos(u * 4.2 - t * (waveSpeed * 0.85) + phase) * 0.04 * u;
    }
    posAttr.needsUpdate = true;
    clothGeo.computeVertexNormals();
  }

  // Pulse beacon ring, aura beam, and top finial
  if (ud.beaconRing) {
    const s = 1 + Math.sin(t * 4.5 + phase) * 0.14;
    ud.beaconRing.scale.set(s, s, 1);
    ud.beaconRing.position.y = 0.28 + Math.sin(t * 3.4 + phase) * 0.08;
  }
  if (ud.beaconMat) {
    ud.beaconMat.opacity = 0.65 + Math.sin(t * 4.5 + phase) * 0.25;
  }
  if (ud.auraMat) {
    ud.auraMat.opacity = 0.11 + Math.sin(t * 3.2 + phase) * 0.05;
  }
  if (ud.finialMat) {
    ud.finialMat.emissiveIntensity = 1.35 + Math.sin(t * 5.0 + phase) * 0.4;
  }
}

/**
 * Updates CTF flag positions/cloth waves, jump pads, and animated arena elements.
 */
export function updateCtfWorld(
  redFlagMesh,
  blueFlagMesh,
  ctfState,
  jumpPadMeshes,
  animatedMeshes,
  dt,
  timeSec
) {
  const t = typeof timeSec === 'number' ? timeSec : 0;
  const delta = typeof dt === 'number' ? Math.min(dt, 0.1) : 0.016;
  const lerpAlpha = 1 - Math.exp(-16 * delta);

  const redTarget = ctfState && ctfState.red ? ctfState.red : null;
  const blueTarget = ctfState && ctfState.blue ? ctfState.blue : null;

  updateFlag(redFlagMesh, redTarget, CTF_MAP.redBase, lerpAlpha, delta, t);
  updateFlag(blueFlagMesh, blueTarget, CTF_MAP.blueBase, lerpAlpha, delta, t);

  // Pulse jump pad cores
  if (Array.isArray(jumpPadMeshes)) {
    const pulseXZ = 1 + Math.sin(t * 5.2) * 0.055;
    const pulseY = 1 + Math.sin(t * 5.2 + Math.PI * 0.5) * 0.09;
    for (let i = 0; i < jumpPadMeshes.length; i++) {
      const pad = jumpPadMeshes[i];
      if (pad && pad.scale) {
        pad.scale.set(pulseXZ, pulseY, pulseXZ);
      }
    }
  }

  // Animate rising jump rings, floating crystals, and pulsing glow materials
  if (!Array.isArray(animatedMeshes)) return;

  for (let i = 0; i < animatedMeshes.length; i++) {
    const item = animatedMeshes[i];
    if (!item) continue;

    switch (item.type) {
      case 'jumpRing': {
        if (!item.mesh) break;
        const cycle = (t * 0.9 + item.phase) % 1;
        item.mesh.position.y = item.baseY + cycle * item.riseHeight;
        const s = 0.88 + cycle * 0.32;
        item.mesh.scale.set(s, s, 1);
        if (item.mesh.material) {
          item.mesh.material.opacity = Math.sin(cycle * Math.PI) * 0.78;
        }
        break;
      }
      case 'floatSpin': {
        if (!item.mesh) break;
        item.mesh.position.y = item.baseY + Math.sin(t * item.speed + item.phase) * item.amp;
        item.mesh.rotation.y = t * item.spinSpeed + item.phase;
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
