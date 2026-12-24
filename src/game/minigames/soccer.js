// Hover-Kart Soccer — Rocket-League-Inspired 3D Stadium World Builder & Animator
// 10 vibrant arcade themes, crisp procedural CanvasTextures, low draw calls for 60Hz/120Hz iPads.

export const SOCCER_TUNING = {
  maxSpeed: 30,
  boostMaxSpeed: 42,
  accel: 38,
  turnRate: 2.8,
  ballRadius: 2.2
};

export const SOCCER_MAP = {
  halfX: 38,
  halfZ: 24,
  goalWidth: 11,
  goalDepth: 5,
  boostPads: [
    { x: 0, z: 0 },
    { x: -18, z: -14 },
    { x: -18, z: 14 },
    { x: 18, z: -14 },
    { x: 18, z: 14 }
  ]
};

export const SOCCER_THEMES = {
  classic: {
    name: 'Emerald Grand Arena',
    turfA: '#1ea84c',
    turfB: '#168a3e',
    turfAccent: '#4ade80',
    lineColor: 'rgba(255, 255, 255, 0.92)',
    lineGlow: '#ffffff',
    pitchRoughness: 0.72,
    pitchMetalness: 0.06,
    apronColor: 0x0f172a,
    wallBase: 0x1e293b,
    wallRail: 0x38bdf8,
    wallRailEmissive: 0x0284c7,
    wallGlass: 0x7dd3fc,
    wallGlassOpacity: 0.16,
    accentPrimary: 0xfacc15,
    accentEmissive: 0xd97706,
    towerColor: 0x334155,
    lampFace: 0xfffbeb,
    beamColor: 0xfef3c7,
    standColor: 0x1e293b,
    crowdColors: [0xf8fafc, 0x38bdf8, 0xfacc15, 0xf43f5e, 0x4ade80],
    ballBase: '#f8fafc',
    ballPanel: '#0f172a',
    ballStripe: '#38bdf8',
    ballGlow: 0x38bdf8,
    starColors: [0xffffff, 0xfef08a, 0xbae6fd, 0x86efac]
  },
  cyber: {
    name: 'Neon Cyber-Pitch',
    turfA: '#0f172a',
    turfB: '#162044',
    turfAccent: '#22d3ee',
    lineColor: 'rgba(34, 211, 238, 0.95)',
    lineGlow: '#06b6d4',
    pitchRoughness: 0.36,
    pitchMetalness: 0.35,
    apronColor: 0x070b1a,
    wallBase: 0x111827,
    wallRail: 0xe879f9,
    wallRailEmissive: 0xc026d3,
    wallGlass: 0x22d3ee,
    wallGlassOpacity: 0.2,
    accentPrimary: 0x22d3ee,
    accentEmissive: 0x0891b2,
    towerColor: 0x1e1b4b,
    lampFace: 0xe0f2fe,
    beamColor: 0x38bdf8,
    standColor: 0x0f172a,
    crowdColors: [0x22d3ee, 0xe879f9, 0xa855f7, 0xf43f5e, 0xfacc15],
    ballBase: '#e0f2fe',
    ballPanel: '#1e1b4b',
    ballStripe: '#e879f9',
    ballGlow: 0x22d3ee,
    starColors: [0x22d3ee, 0xe879f9, 0xa855f7, 0xffffff]
  },
  volcano: {
    name: 'Magma Caldera Stadium',
    turfA: '#281815',
    turfB: '#38201b',
    turfAccent: '#f97316',
    lineColor: 'rgba(253, 186, 116, 0.95)',
    lineGlow: '#f97316',
    pitchRoughness: 0.78,
    pitchMetalness: 0.16,
    apronColor: 0x140a08,
    wallBase: 0x292524,
    wallRail: 0xff5a1f,
    wallRailEmissive: 0xea580c,
    wallGlass: 0xf97316,
    wallGlassOpacity: 0.2,
    accentPrimary: 0xfbbf24,
    accentEmissive: 0xd97706,
    towerColor: 0x1c1917,
    lampFace: 0xffedd5,
    beamColor: 0xfb923c,
    standColor: 0x1c1917,
    crowdColors: [0xfef08a, 0xfb923c, 0xf97316, 0xef4444, 0xffedd5],
    ballBase: '#fff7ed',
    ballPanel: '#292524',
    ballStripe: '#f97316',
    ballGlow: 0xf97316,
    starColors: [0xfef08a, 0xfb923c, 0xef4444, 0xffedd5]
  },
  glacier: {
    name: 'Frostbite Ice Stadium',
    turfA: '#bae6fd',
    turfB: '#93c5fd',
    turfAccent: '#ffffff',
    lineColor: 'rgba(12, 74, 110, 0.85)',
    lineGlow: '#38bdf8',
    pitchRoughness: 0.14,
    pitchMetalness: 0.25,
    apronColor: 0x0c2d48,
    wallBase: 0x1e3a5f,
    wallRail: 0x38bdf8,
    wallRailEmissive: 0x0284c7,
    wallGlass: 0xe0f2fe,
    wallGlassOpacity: 0.26,
    accentPrimary: 0xa5f3fc,
    accentEmissive: 0x06b6d4,
    towerColor: 0x33658a,
    lampFace: 0xf0f9ff,
    beamColor: 0xbae6fd,
    standColor: 0x1e3a5f,
    crowdColors: [0xf0f9ff, 0x7dd3fc, 0x38bdf8, 0x0ea5e9, 0xa5f3fc],
    ballBase: '#f0f9ff',
    ballPanel: '#0c4a6e',
    ballStripe: '#22d3ee',
    ballGlow: 0x7dd3fc,
    starColors: [0xffffff, 0xe0f2fe, 0x7dd3fc, 0x38bdf8]
  },
  candy: {
    name: 'Sugar Rush Bowl',
    turfA: '#f472b6',
    turfB: '#ec4899',
    turfAccent: '#fef08a',
    lineColor: 'rgba(255, 251, 235, 0.96)',
    lineGlow: '#fef08a',
    pitchRoughness: 0.45,
    pitchMetalness: 0.1,
    apronColor: 0x500724,
    wallBase: 0x831843,
    wallRail: 0xfef08a,
    wallRailEmissive: 0xf59e0b,
    wallGlass: 0xfbcfe8,
    wallGlassOpacity: 0.22,
    accentPrimary: 0x67e8f9,
    accentEmissive: 0x06b6d4,
    towerColor: 0x9d174d,
    lampFace: 0xfef9c3,
    beamColor: 0xfbcfe8,
    standColor: 0x701a75,
    crowdColors: [0xfef08a, 0x67e8f9, 0xf9a8d4, 0xa7f3d0, 0xffffff],
    ballBase: '#fffbeb',
    ballPanel: '#9d174d',
    ballStripe: '#22d3ee',
    ballGlow: 0xf472b6,
    starColors: [0xfef08a, 0xf9a8d4, 0x67e8f9, 0xffffff]
  },
  desert: {
    name: 'Sunstone Colosseum',
    turfA: '#d97706',
    turfB: '#b45309',
    turfAccent: '#fde68a',
    lineColor: 'rgba(254, 243, 199, 0.94)',
    lineGlow: '#f59e0b',
    pitchRoughness: 0.84,
    pitchMetalness: 0.08,
    apronColor: 0x451a03,
    wallBase: 0x78350f,
    wallRail: 0x2dd4bf,
    wallRailEmissive: 0x0d9488,
    wallGlass: 0xfde68a,
    wallGlassOpacity: 0.18,
    accentPrimary: 0xfbbf24,
    accentEmissive: 0xd97706,
    towerColor: 0x92400e,
    lampFace: 0xfef3c7,
    beamColor: 0xfde68a,
    standColor: 0x78350f,
    crowdColors: [0xfde68a, 0x2dd4bf, 0xfb923c, 0xffffff, 0xf59e0b],
    ballBase: '#fffbeb',
    ballPanel: '#78350f',
    ballStripe: '#14b8a6',
    ballGlow: 0xfbbf24,
    starColors: [0xfef3c7, 0xfde68a, 0xfb923c, 0x5eead4]
  },
  moon: {
    name: 'Lunar Base Pitch',
    turfA: '#334155',
    turfB: '#1e293b',
    turfAccent: '#94a3b8',
    lineColor: 'rgba(226, 232, 240, 0.92)',
    lineGlow: '#38bdf8',
    pitchRoughness: 0.74,
    pitchMetalness: 0.22,
    apronColor: 0x090d16,
    wallBase: 0x1e293b,
    wallRail: 0x93c5fd,
    wallRailEmissive: 0x3b82f6,
    wallGlass: 0xbfdbfe,
    wallGlassOpacity: 0.18,
    accentPrimary: 0x38bdf8,
    accentEmissive: 0x0284c7,
    towerColor: 0x475569,
    lampFace: 0xe2e8f0,
    beamColor: 0x93c5fd,
    standColor: 0x1e293b,
    crowdColors: [0xe2e8f0, 0x93c5fd, 0x38bdf8, 0xc084fc, 0xfacc15],
    ballBase: '#f1f5f9',
    ballPanel: '#1e293b',
    ballStripe: '#60a5fa',
    ballGlow: 0x93c5fd,
    starColors: [0xffffff, 0xe2e8f0, 0x93c5fd, 0xc4b5fd]
  },
  jungle: {
    name: 'Emerald Temple Pitch',
    turfA: '#059669',
    turfB: '#047857',
    turfAccent: '#86efac',
    lineColor: 'rgba(254, 249, 195, 0.94)',
    lineGlow: '#a3e635',
    pitchRoughness: 0.76,
    pitchMetalness: 0.08,
    apronColor: 0x022c22,
    wallBase: 0x14532d,
    wallRail: 0xfacc15,
    wallRailEmissive: 0xca8a04,
    wallGlass: 0x4ade80,
    wallGlassOpacity: 0.18,
    accentPrimary: 0xa3e635,
    accentEmissive: 0x65a30d,
    towerColor: 0x166534,
    lampFace: 0xfef9c3,
    beamColor: 0xbef264,
    standColor: 0x064e3b,
    crowdColors: [0xa3e635, 0xfacc15, 0x4ade80, 0xfb923c, 0xfef9c3],
    ballBase: '#f7fee7',
    ballPanel: '#064e3b',
    ballStripe: '#facc15',
    ballGlow: 0xa3e635,
    starColors: [0xd9f99d, 0xfef08a, 0x86efac, 0xffffff]
  },
  sunset: {
    name: 'Vaporwave Sunset Bowl',
    turfA: '#4c1d95',
    turfB: '#5b21b6',
    turfAccent: '#fb923c',
    lineColor: 'rgba(254, 215, 170, 0.95)',
    lineGlow: '#fb923c',
    pitchRoughness: 0.48,
    pitchMetalness: 0.24,
    apronColor: 0x1e1033,
    wallBase: 0x3b0764,
    wallRail: 0xfb923c,
    wallRailEmissive: 0xea580c,
    wallGlass: 0xf472b6,
    wallGlassOpacity: 0.2,
    accentPrimary: 0xfde047,
    accentEmissive: 0xeab308,
    towerColor: 0x4c1d95,
    lampFace: 0xffedd5,
    beamColor: 0xfdba74,
    standColor: 0x2e1065,
    crowdColors: [0xfb923c, 0xf472b6, 0xfde047, 0xc084fc, 0x38bdf8],
    ballBase: '#fff7ed',
    ballPanel: '#3b0764',
    ballStripe: '#fb923c',
    ballGlow: 0xfb923c,
    starColors: [0xfdba74, 0xf9a8d4, 0xfef08a, 0xd8b4fe]
  },
  cosmic: {
    name: 'Galactic Starlight Arena',
    turfA: '#0b0a24',
    turfB: '#161142',
    turfAccent: '#a855f7',
    lineColor: 'rgba(196, 181, 253, 0.94)',
    lineGlow: '#a855f7',
    pitchRoughness: 0.34,
    pitchMetalness: 0.38,
    apronColor: 0x050414,
    wallBase: 0x17113b,
    wallRail: 0xa855f7,
    wallRailEmissive: 0x9333ea,
    wallGlass: 0x818cf8,
    wallGlassOpacity: 0.22,
    accentPrimary: 0x38bdf8,
    accentEmissive: 0x0284c7,
    towerColor: 0x1e1b4b,
    lampFace: 0xe0e7ff,
    beamColor: 0xc084fc,
    standColor: 0x0f0b2e,
    crowdColors: [0xc084fc, 0x38bdf8, 0x818cf8, 0xf472b6, 0xfef08a],
    ballBase: '#eef2ff',
    ballPanel: '#1e1b4b',
    ballStripe: '#a855f7',
    ballGlow: 0xa855f7,
    starColors: [0xffffff, 0xc084fc, 0x7dd3fc, 0xf9a8d4]
  }
};

// Team goal colors stay unmistakable across every theme
const RED_TEAM = {
  main: 0xef4444,
  emissive: 0xdc2626,
  bright: 0xff6b6b,
  netHex: '#ff4d5a'
};

const BLUE_TEAM = {
  main: 0x3b82f6,
  emissive: 0x2563eb,
  bright: 0x60a5fa,
  netHex: '#38bdf8'
};

/**
 * Generates a crisp procedural stadium pitch CanvasTexture with mowed/stylized turf stripes,
 * center circle, halfway line, penalty boxes, goal arcs, and subtle corner arcs.
 */
function createPitchTexture(THREE, pal) {
  if (typeof document === 'undefined') return null;

  const w = 1024;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Alternating vertical turf stripes
  const stripeCount = 14;
  const stripeW = w / stripeCount;
  for (let i = 0; i < stripeCount; i++) {
    ctx.fillStyle = i % 2 === 0 ? pal.turfA : pal.turfB;
    ctx.fillRect(Math.floor(i * stripeW), 0, Math.ceil(stripeW) + 1, h);
  }

  // Subtle horizontal mower/tech sheen bands
  ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
  const bandCount = 8;
  const bandH = h / bandCount;
  for (let j = 0; j < bandCount; j += 2) {
    ctx.fillRect(0, j * bandH, w, bandH);
  }

  // Subtle team-side color tint wash near each goal mouth
  const redWash = ctx.createLinearGradient(0, 0, w * 0.22, 0);
  redWash.addColorStop(0, 'rgba(239, 68, 68, 0.28)');
  redWash.addColorStop(1, 'rgba(239, 68, 68, 0)');
  ctx.fillStyle = redWash;
  ctx.fillRect(0, 0, w * 0.22, h);

  const blueWash = ctx.createLinearGradient(w, 0, w * 0.78, 0);
  blueWash.addColorStop(0, 'rgba(59, 130, 246, 0.28)');
  blueWash.addColorStop(1, 'rgba(59, 130, 246, 0)');
  ctx.fillStyle = blueWash;
  ctx.fillRect(w * 0.78, 0, w * 0.22, h);

  // Subtle pitch line styling
  const padX = 24;
  const padY = 24;
  const innerW = w - padX * 2;
  const innerH = h - padY * 2;
  const cx = w * 0.5;
  const cy = h * 0.5;

  ctx.save();
  ctx.strokeStyle = pal.lineColor;
  ctx.lineWidth = 7;
  ctx.shadowColor = pal.lineGlow;
  ctx.shadowBlur = 10;

  // Outer touchlines
  ctx.strokeRect(padX, padY, innerW, innerH);

  // Halfway line
  ctx.beginPath();
  ctx.moveTo(cx, padY);
  ctx.lineTo(cx, h - padY);
  ctx.stroke();

  // Center circle + outer decorative ring
  const centerR = h * 0.19;
  ctx.beginPath();
  ctx.arc(cx, cy, centerR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 3;
  ctx.globalAlpha = 0.45;
  ctx.beginPath();
  ctx.arc(cx, cy, centerR * 1.24, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.lineWidth = 7;

  // Center kickoff spot
  ctx.fillStyle = pal.lineColor;
  ctx.beginPath();
  ctx.arc(cx, cy, 11, 0, Math.PI * 2);
  ctx.fill();

  // Left (Red) penalty box & goal box
  const penW = innerW * 0.17;
  const penH = innerH * 0.54;
  const goalBoxW = innerW * 0.068;
  const goalBoxH = innerH * 0.29;
  ctx.strokeRect(padX, cy - penH * 0.5, penW, penH);
  ctx.strokeRect(padX, cy - goalBoxH * 0.5, goalBoxW, goalBoxH);
  ctx.beginPath();
  ctx.arc(padX + penW * 0.72, cy, h * 0.13, -0.68, 0.68);
  ctx.stroke();

  // Right (Blue) penalty box & goal box
  ctx.strokeRect(w - padX - penW, cy - penH * 0.5, penW, penH);
  ctx.strokeRect(w - padX - goalBoxW, cy - goalBoxH * 0.5, goalBoxW, goalBoxH);
  ctx.beginPath();
  ctx.arc(w - padX - penW * 0.72, cy, h * 0.13, Math.PI - 0.68, Math.PI + 0.68);
  ctx.stroke();

  // Corner arcs
  const cornerR = 32;
  ctx.beginPath();
  ctx.arc(padX, padY, cornerR, 0, Math.PI * 0.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(w - padX, padY, cornerR, Math.PI * 0.5, Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(w - padX, h - padY, cornerR, Math.PI, Math.PI * 1.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(padX, h - padY, cornerR, Math.PI * 1.5, Math.PI * 2);
  ctx.stroke();

  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a translucent glowing honeycomb/diamond net CanvasTexture for the 3D goals.
 */
function createGoalNetTexture(THREE, hexColor) {
  if (typeof document === 'undefined') return null;

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.clearRect(0, 0, size, size);

  // Faint team-tinted translucent mesh fill
  ctx.fillStyle = hexColor;
  ctx.globalAlpha = 0.14;
  ctx.fillRect(0, 0, size, size);

  // Crisp diagonal diamond net weave
  ctx.globalAlpha = 0.85;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  const step = 32;
  ctx.beginPath();
  for (let i = -size; i <= size * 2; i += step) {
    ctx.moveTo(i, 0);
    ctx.lineTo(i + size, size);
    ctx.moveTo(i, size);
    ctx.lineTo(i + size, 0);
  }
  ctx.stroke();

  // Colored highlight cross-strands
  ctx.globalAlpha = 0.65;
  ctx.strokeStyle = hexColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = -size + step * 0.5; i <= size * 2; i += step) {
    ctx.moveTo(i, 0);
    ctx.lineTo(i + size, size);
    ctx.moveTo(i, size);
    ctx.lineTo(i + size, 0);
  }
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a crisp procedural pentagon + glowing neon stripe CanvasTexture
 * (plus a matching emissiveMap) for the Giant Stylized Glowing 3D Soccer Ball.
 */
function createSoccerBallTextures(THREE, pal) {
  if (typeof document === 'undefined') return { map: null, emissiveMap: null };

  const w = 1024;
  const h = 512;

  // Color map
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Emissive map (glowing neon seams & arcade stripes)
  const eCanvas = document.createElement('canvas');
  eCanvas.width = w;
  eCanvas.height = h;
  const eCtx = eCanvas.getContext('2d');

  if (!ctx || !eCtx) return { map: null, emissiveMap: null };

  // Base white/light sphere panels
  ctx.fillStyle = pal.ballBase;
  ctx.fillRect(0, 0, w, h);

  eCtx.fillStyle = '#000000';
  eCtx.fillRect(0, 0, w, h);

  // Subtle hex/panel grid lines across the ball
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.22)';
  ctx.lineWidth = 5;
  for (let y = 64; y < h; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Stylized equatorial & meridian neon energy stripes (reads super clearly when rolling!)
  const drawStripe = (targetCtx, color, width) => {
    targetCtx.strokeStyle = color;
    targetCtx.lineWidth = width;
    // Equatorial band
    targetCtx.beginPath();
    targetCtx.moveTo(0, h * 0.5);
    targetCtx.lineTo(w, h * 0.5);
    targetCtx.stroke();

    // Two wavy sine accent ribbons wrapping around the ball
    for (const sign of [-1, 1]) {
      targetCtx.beginPath();
      for (let x = 0; x <= w; x += 16) {
        const y = h * 0.5 + sign * (h * 0.22 + Math.sin((x / w) * Math.PI * 6) * 24);
        if (x === 0) targetCtx.moveTo(x, y);
        else targetCtx.lineTo(x, y);
      }
      targetCtx.stroke();
    }
  };

  drawStripe(ctx, pal.ballStripe, 14);
  drawStripe(eCtx, pal.ballStripe, 16);

  // Helper to draw a crisp pentagon with a neon border
  const drawPentagon = (cx, cy, rx, ry, rot) => {
    const buildPath = (targetCtx) => {
      targetCtx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = rot + (i * Math.PI * 2) / 5 - Math.PI / 2;
        const px = cx + Math.cos(a) * rx;
        const py = cy + Math.sin(a) * ry;
        if (i === 0) targetCtx.moveTo(px, py);
        else targetCtx.lineTo(px, py);
      }
      targetCtx.closePath();
    };

    // Dark soccer pentagon fill
    buildPath(ctx);
    ctx.fillStyle = pal.ballPanel;
    ctx.fill();
    ctx.strokeStyle = pal.ballStripe;
    ctx.lineWidth = 7;
    ctx.stroke();

    // Glowing outline on emissive map
    buildPath(eCtx);
    eCtx.strokeStyle = pal.ballStripe;
    eCtx.lineWidth = 8;
    eCtx.stroke();

    // Inner bright star/dot in the center of each pentagon
    ctx.fillStyle = pal.ballStripe;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.min(rx, ry) * 0.22, 0, Math.PI * 2);
    ctx.fill();

    eCtx.fillStyle = '#ffffff';
    eCtx.beginPath();
    eCtx.arc(cx, cy, Math.min(rx, ry) * 0.2, 0, Math.PI * 2);
    eCtx.fill();
  };

  // Place classic truncated-icosahedron-inspired rows of pentagons (compensated for equirectangular stretch)
  // Row 1: Equatorial band (5 pentagons)
  const eqCount = 5;
  for (let i = 0; i < eqCount; i++) {
    const cx = ((i + 0.5) / eqCount) * w;
    drawPentagon(cx, h * 0.5, 44, 44, 0);
  }

  // Row 2: Upper & lower mid-latitude bands (5 pentagons each, offset by half step)
  for (let i = 0; i < eqCount; i++) {
    const cx = ((i / eqCount) * w + w) % w;
    drawPentagon(cx, h * 0.24, 54, 42, Math.PI);
    drawPentagon(cx, h * 0.76, 54, 42, 0);
    // Wrap seam pentagons at x = 0 / x = w
    if (i === 0) {
      drawPentagon(w, h * 0.24, 54, 42, Math.PI);
      drawPentagon(w, h * 0.76, 54, 42, 0);
    }
  }

  // Polar caps (dark band at top and bottom poles)
  ctx.fillStyle = pal.ballPanel;
  ctx.fillRect(0, 0, w, 34);
  ctx.fillRect(0, h - 34, w, 34);
  ctx.fillStyle = pal.ballStripe;
  ctx.fillRect(0, 32, w, 7);
  ctx.fillRect(0, h - 39, w, 7);

  eCtx.fillStyle = pal.ballStripe;
  eCtx.fillRect(0, 32, w, 8);
  eCtx.fillRect(0, h - 40, w, 8);

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;
  map.anisotropy = 4;
  map.needsUpdate = true;

  const emissiveMap = new THREE.CanvasTexture(eCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.wrapS = THREE.RepeatWrapping;
  emissiveMap.wrapT = THREE.ClampToEdgeWrapping;
  emissiveMap.anisotropy = 4;
  emissiveMap.needsUpdate = true;

  return { map, emissiveMap };
}

/**
 * Builds the main stadium pitch, outer apron deck, and glowing perimeter arena walls
 * (with clean openings for the Red and Blue goals).
 */
function buildStadiumPitchAndWalls(THREE, group, pal, animatedMeshes) {
  const { halfX, halfZ, goalWidth } = SOCCER_MAP;
  const pitchW = halfX * 2;
  const pitchD = halfZ * 2;

  // 1. Outer stadium apron deck (underneath & around the pitch)
  const apronGeo = new THREE.BoxGeometry(pitchW + 34, 1.4, pitchD + 30);
  const apronMat = new THREE.MeshStandardMaterial({
    color: pal.apronColor,
    roughness: 0.82,
    metalness: 0.22
  });
  const apron = new THREE.Mesh(apronGeo, apronMat);
  apron.position.y = -0.78;
  apron.receiveShadow = true;
  group.add(apron);

  // 2. Main pitch surface with procedural CanvasTexture
  const pitchTex = createPitchTexture(THREE, pal);
  const pitchGeo = new THREE.PlaneGeometry(pitchW, pitchD);
  const pitchMat = new THREE.MeshStandardMaterial({
    color: pitchTex ? 0xffffff : 0x16a34a,
    map: pitchTex || null,
    roughness: pal.pitchRoughness,
    metalness: pal.pitchMetalness
  });
  const pitch = new THREE.Mesh(pitchGeo, pitchMat);
  pitch.rotation.x = -Math.PI / 2;
  pitch.position.y = 0.01;
  pitch.receiveShadow = true;
  group.add(pitch);

  // 3. Glowing Arena Walls (solid lower dasher + translucent energy glass + neon rails)
  const wallBaseH = 2.0;
  const wallGlassH = 4.6;
  const wallThick = 0.85;
  const railH = 0.34;

  const wallBaseMat = new THREE.MeshStandardMaterial({
    color: pal.wallBase,
    roughness: 0.48,
    metalness: 0.45
  });
  const wallGlassMat = new THREE.MeshBasicMaterial({
    color: pal.wallGlass,
    transparent: true,
    opacity: pal.wallGlassOpacity,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const railMat = new THREE.MeshStandardMaterial({
    color: pal.wallRail,
    emissive: pal.wallRailEmissive,
    emissiveIntensity: 1.25,
    roughness: 0.25,
    metalness: 0.4
  });

  const addWallSegment = (len, x, z, rotY) => {
    const segGroup = new THREE.Group();
    segGroup.position.set(x, 0, z);
    segGroup.rotation.y = rotY;

    // Lower dasher wall
    const base = new THREE.Mesh(new THREE.BoxGeometry(len, wallBaseH, wallThick), wallBaseMat);
    base.position.y = wallBaseH * 0.5;
    segGroup.add(base);

    // Mid neon rail strip
    const midRail = new THREE.Mesh(
      new THREE.BoxGeometry(len + 0.05, railH, wallThick + 0.14),
      railMat
    );
    midRail.position.y = wallBaseH + railH * 0.5;
    segGroup.add(midRail);

    // Translucent energy barrier glass
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(len, wallGlassH), wallGlassMat);
    glass.position.y = wallBaseH + railH + wallGlassH * 0.5;
    segGroup.add(glass);

    // Top neon rail cap
    const topRail = new THREE.Mesh(
      new THREE.BoxGeometry(len + 0.05, railH * 0.9, wallThick * 0.72),
      railMat
    );
    topRail.position.y = wallBaseH + railH + wallGlassH + railH * 0.45;
    segGroup.add(topRail);

    group.add(segGroup);
  };

  // North & South sideline walls (z = -halfZ and z = +halfZ)
  addWallSegment(pitchW, 0, -(halfZ + wallThick * 0.5), 0);
  addWallSegment(pitchW, 0, halfZ + wallThick * 0.5, 0);

  // West (Red) & East (Blue) end walls, split cleanly around the goalWidth opening
  const halfGoal = goalWidth * 0.5;
  const endSegLen = halfZ - halfGoal;
  const endSegCenterZ = halfGoal + endSegLen * 0.5;

  // Red end (x = -halfX)
  addWallSegment(endSegLen, -(halfX + wallThick * 0.5), -endSegCenterZ, Math.PI / 2);
  addWallSegment(endSegLen, -(halfX + wallThick * 0.5), endSegCenterZ, Math.PI / 2);

  // Blue end (x = +halfX)
  addWallSegment(endSegLen, halfX + wallThick * 0.5, -endSegCenterZ, Math.PI / 2);
  addWallSegment(endSegLen, halfX + wallThick * 0.5, endSegCenterZ, Math.PI / 2);

  // 4. Corner energy pylons (4 corners)
  const cornerPylonGeo = new THREE.CylinderGeometry(0.95, 1.15, wallBaseH + wallGlassH + 1.4, 8);
  const cornerCapGeo = new THREE.CylinderGeometry(1.1, 1.1, 0.45, 8);
  const corners = [
    [-halfX - 0.4, -halfZ - 0.4],
    [halfX + 0.4, -halfZ - 0.4],
    [-halfX - 0.4, halfZ + 0.4],
    [halfX + 0.4, halfZ + 0.4]
  ];
  for (const [cx, cz] of corners) {
    const pylon = new THREE.Mesh(cornerPylonGeo, wallBaseMat);
    pylon.position.set(cx, (wallBaseH + wallGlassH + 1.4) * 0.5, cz);
    group.add(pylon);

    const cap = new THREE.Mesh(cornerCapGeo, railMat);
    cap.position.set(cx, wallBaseH + wallGlassH + 1.45, cz);
    group.add(cap);
  }

  // Subtle wall rail pulse animation reference
  animatedMeshes.push({
    type: 'railPulse',
    material: railMat,
    baseIntensity: 1.25
  });
}

/**
 * Builds the two large glowing 3D goals: Red at x = -halfX and Blue at x = +halfX,
 * each with thick glowing goalposts, crossbar, back ribs, glowing goal-line floor strip,
 * translucent woven net mesh, and an animated team arch beacon.
 */
function buildGoals(THREE, group, pal, animatedMeshes) {
  const { halfX, goalWidth, goalDepth } = SOCCER_MAP;
  const goalH = 8.4;
  const postR = 0.46;
  const halfW = goalWidth * 0.5;

  const configs = [
    { side: -1, team: RED_TEAM, name: 'redGoal' },
    { side: 1, team: BLUE_TEAM, name: 'blueGoal' }
  ];

  for (let idx = 0; idx < configs.length; idx++) {
    const { side, team, name } = configs[idx];
    const goalGroup = new THREE.Group();
    goalGroup.name = name;
    // Place origin at the goal mouth center on the pitch edge
    goalGroup.position.set(side * halfX, 0, 0);

    const frameMat = new THREE.MeshStandardMaterial({
      color: team.main,
      emissive: team.emissive,
      emissiveIntensity: 1.35,
      roughness: 0.22,
      metalness: 0.5
    });

    const brightTrimMat = new THREE.MeshStandardMaterial({
      color: team.bright,
      emissive: team.main,
      emissiveIntensity: 1.7,
      roughness: 0.18,
      metalness: 0.3
    });

    const darkFrameMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.5,
      metalness: 0.65
    });

    // Front left & right goalposts
    const postGeo = new THREE.CylinderGeometry(postR, postR, goalH, 12);
    for (const zSign of [-1, 1]) {
      const post = new THREE.Mesh(postGeo, frameMat);
      post.position.set(0, goalH * 0.5, zSign * halfW);
      goalGroup.add(post);

      // Post base collar
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(postR * 1.45, postR * 1.6, 0.55, 12), darkFrameMat);
      collar.position.set(0, 0.28, zSign * halfW);
      goalGroup.add(collar);
    }

    // Top front crossbar
    const crossbarGeo = new THREE.CylinderGeometry(postR, postR, goalWidth + postR * 2, 12);
    const crossbar = new THREE.Mesh(crossbarGeo, frameMat);
    crossbar.rotation.x = Math.PI / 2;
    crossbar.position.set(0, goalH, 0);
    goalGroup.add(crossbar);

    // Back structural frame (outer depth = side * goalDepth)
    const backX = side * goalDepth;
    const backPostGeo = new THREE.CylinderGeometry(postR * 0.72, postR * 0.72, goalH, 10);
    for (const zSign of [-1, 1]) {
      const backPost = new THREE.Mesh(backPostGeo, darkFrameMat);
      backPost.position.set(backX, goalH * 0.5, zSign * halfW);
      goalGroup.add(backPost);

      // Top & bottom side depth bars
      const depthBarGeo = new THREE.CylinderGeometry(postR * 0.65, postR * 0.65, goalDepth, 10);
      const topBar = new THREE.Mesh(depthBarGeo, frameMat);
      topBar.rotation.z = Math.PI / 2;
      topBar.position.set(backX * 0.5, goalH, zSign * halfW);
      goalGroup.add(topBar);

      const botBar = new THREE.Mesh(depthBarGeo, darkFrameMat);
      botBar.rotation.z = Math.PI / 2;
      botBar.position.set(backX * 0.5, 0.25, zSign * halfW);
      goalGroup.add(botBar);
    }

    // Back top & bottom crossbars
    const backBarGeo = new THREE.CylinderGeometry(postR * 0.68, postR * 0.68, goalWidth, 10);
    const backTop = new THREE.Mesh(backBarGeo, frameMat);
    backTop.rotation.x = Math.PI / 2;
    backTop.position.set(backX, goalH, 0);
    goalGroup.add(backTop);

    const backBot = new THREE.Mesh(backBarGeo, darkFrameMat);
    backBot.rotation.x = Math.PI / 2;
    backBot.position.set(backX, 0.25, 0);
    goalGroup.add(backBot);

    // Translucent 3D net mesh (back, roof, left side, right side)
    const netTex = createGoalNetTexture(THREE, team.netHex);
    const netMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      map: netTex || null,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    // Back net wall
    const backNet = new THREE.Mesh(new THREE.PlaneGeometry(goalWidth, goalH), netMat);
    backNet.position.set(backX, goalH * 0.5, 0);
    backNet.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
    goalGroup.add(backNet);

    // Roof net
    const roofNet = new THREE.Mesh(new THREE.PlaneGeometry(goalDepth, goalWidth), netMat);
    roofNet.position.set(backX * 0.5, goalH, 0);
    roofNet.rotation.x = Math.PI / 2;
    goalGroup.add(roofNet);

    // Side nets
    const sideNetGeo = new THREE.PlaneGeometry(goalDepth, goalH);
    const leftNet = new THREE.Mesh(sideNetGeo, netMat);
    leftNet.position.set(backX * 0.5, goalH * 0.5, -halfW);
    goalGroup.add(leftNet);

    const rightNet = new THREE.Mesh(sideNetGeo, netMat);
    rightNet.position.set(backX * 0.5, goalH * 0.5, halfW);
    goalGroup.add(rightNet);

    // Glowing goal-box interior floor & goal-line laser strip
    const floorMat = new THREE.MeshStandardMaterial({
      color: team.main,
      emissive: team.emissive,
      emissiveIntensity: 0.55,
      roughness: 0.4,
      metalness: 0.2
    });
    const goalFloor = new THREE.Mesh(new THREE.PlaneGeometry(goalDepth, goalWidth), floorMat);
    goalFloor.rotation.x = -Math.PI / 2;
    goalFloor.position.set(backX * 0.5, 0.03, 0);
    goalGroup.add(goalFloor);

    const lineStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(0.45, goalWidth),
      brightTrimMat
    );
    lineStrip.rotation.x = -Math.PI / 2;
    lineStrip.position.set(0, 0.04, 0);
    goalGroup.add(lineStrip);

    // Glowing overhead team beacon bar above the crossbar
    const beacon = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.9, goalWidth * 0.65),
      brightTrimMat
    );
    beacon.position.set(side * 0.35, goalH + 1.15, 0);
    goalGroup.add(beacon);

    group.add(goalGroup);
    animatedMeshes.push({
      type: 'goalBeacon',
      material: brightTrimMat,
      mesh: beacon,
      phase: idx * Math.PI
    });
  }
}

/**
 * Builds 4 corner stadium floodlight towers with glowing LED arrays and soft volumetric cones.
 */
function buildFloodlightTowers(THREE, group, pal, animatedMeshes) {
  const { halfX, halfZ } = SOCCER_MAP;
  const towerPositions = [
    { x: -(halfX + 7.5), z: -(halfZ + 7.5) },
    { x: halfX + 7.5, z: -(halfZ + 7.5) },
    { x: -(halfX + 7.5), z: halfZ + 7.5 },
    { x: halfX + 7.5, z: halfZ + 7.5 }
  ];

  const poleGeo = new THREE.CylinderGeometry(0.75, 1.35, 24, 8);
  const headGeo = new THREE.BoxGeometry(7.2, 3.0, 1.3);
  const lampGeo = new THREE.PlaneGeometry(6.4, 2.2);
  const collarGeo = new THREE.TorusGeometry(1.15, 0.2, 8, 16);
  const beamGeo = new THREE.ConeGeometry(9.5, 28, 14, 1, true);

  const poleMat = new THREE.MeshStandardMaterial({
    color: pal.towerColor,
    roughness: 0.55,
    metalness: 0.55
  });
  const collarMat = new THREE.MeshStandardMaterial({
    color: pal.accentPrimary,
    emissive: pal.accentEmissive,
    emissiveIntensity: 1.2,
    roughness: 0.3,
    metalness: 0.5
  });
  const lampMat = new THREE.MeshBasicMaterial({
    color: pal.lampFace
  });
  const beamMat = new THREE.MeshBasicMaterial({
    color: pal.beamColor,
    transparent: true,
    opacity: 0.08,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  for (let i = 0; i < towerPositions.length; i++) {
    const pos = towerPositions[i];
    const tower = new THREE.Group();
    tower.position.set(pos.x, 0, pos.z);

    // Vertical main pylon
    const pole = new THREE.Mesh(poleGeo, poleMat);
    pole.position.y = 12;
    tower.add(pole);

    // Accent energy collars along the pylon
    for (const cy of [6, 14, 21]) {
      const collar = new THREE.Mesh(collarGeo, collarMat);
      collar.rotation.x = Math.PI / 2;
      collar.position.y = cy;
      tower.add(collar);
    }

    // Floodlight head aimed toward pitch center (0, 0, 0)
    const headRig = new THREE.Group();
    headRig.position.y = 24.2;
    headRig.lookAt(0, 2, 0);

    const headBox = new THREE.Mesh(headGeo, poleMat);
    headRig.add(headBox);

    const lampFace = new THREE.Mesh(lampGeo, lampMat);
    lampFace.position.z = 0.68;
    headRig.add(lampFace);

    // Soft volumetric light cone projecting down onto the pitch
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.rotation.x = -Math.PI / 2;
    beam.position.z = 14.5;
    headRig.add(beam);

    tower.add(headRig);
    group.add(tower);

    animatedMeshes.push({
      type: 'floodlight',
      mesh: headRig,
      baseRotY: headRig.rotation.y,
      phase: i * 1.57
    });
  }
}

/**
 * Builds low-draw-call tiered stadium grandstands & an instanced glowing crowd along the sidelines,
 * plus an ambient floating starlight/confetti particle ring.
 */
function buildStadiumStandsAndAtmosphere(THREE, group, pal, animatedMeshes) {
  const { halfX, halfZ } = SOCCER_MAP;

  const standMat = new THREE.MeshStandardMaterial({
    color: pal.standColor,
    roughness: 0.72,
    metalness: 0.25
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: pal.accentPrimary,
    emissive: pal.accentEmissive,
    emissiveIntensity: 0.9,
    roughness: 0.35,
    metalness: 0.45
  });

  // 3 stepped grandstand tiers on North and South sidelines (6 boxes total)
  const standLen = halfX * 2 - 4;
  for (const zSign of [-1, 1]) {
    for (let tier = 0; tier < 3; tier++) {
      const tierH = 2.0 + tier * 2.1;
      const tierD = 3.2;
      const tierZ = zSign * (halfZ + 4.4 + tier * 3.1);
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(standLen, tierH, tierD), standMat);
      mesh.position.set(0, tierH * 0.5, tierZ);
      group.add(mesh);
    }
    // Glowing canopy fascia strip
    const fascia = new THREE.Mesh(new THREE.BoxGeometry(standLen, 0.45, 0.5), trimMat);
    fascia.position.set(0, 8.6, zSign * (halfZ + 11.4));
    group.add(fascia);
  }

  // Instanced stylized spectators (1 draw call for 144 lively fans!)
  const fanPerTier = 24;
  const totalFans = fanPerTier * 3 * 2;
  const fanGeo = new THREE.BoxGeometry(0.85, 1.35, 0.85);
  const fanMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.55,
    metalness: 0.1
  });
  const crowdInst = new THREE.InstancedMesh(fanGeo, fanMat, totalFans);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const crowdMeta = [];

  let idx = 0;
  for (const zSign of [-1, 1]) {
    for (let tier = 0; tier < 3; tier++) {
      const baseY = 2.0 + tier * 2.1 + 0.7;
      const tierZ = zSign * (halfZ + 4.4 + tier * 3.1);
      for (let f = 0; f < fanPerTier; f++) {
        const x = -halfX + 4.5 + (f / (fanPerTier - 1)) * (halfX * 2 - 9);
        const z = tierZ + ((f % 2 === 0 ? 1 : -1) * 0.35);
        dummy.position.set(x, baseY, z);
        dummy.rotation.set(0, zSign > 0 ? Math.PI : 0, 0);
        dummy.scale.setScalar(0.88 + (f % 3) * 0.12);
        dummy.updateMatrix();
        crowdInst.setMatrixAt(idx, dummy.matrix);

        const hex = pal.crowdColors[(idx + tier * 2) % pal.crowdColors.length];
        color.setHex(hex);
        crowdInst.setColorAt(idx, color);

        crowdMeta.push({ x, baseY, z, rotY: zSign > 0 ? Math.PI : 0, phase: idx * 0.53 });
        idx++;
      }
    }
  }
  crowdInst.instanceMatrix.needsUpdate = true;
  if (crowdInst.instanceColor) crowdInst.instanceColor.needsUpdate = true;
  group.add(crowdInst);

  animatedMeshes.push({
    type: 'crowd',
    mesh: crowdInst,
    meta: crowdMeta,
    dummy: new THREE.Object3D()
  });

  // Ambient stadium sparkle / starfield ring (1 draw call)
  const starCount = 140;
  const positions = new Float32Array(starCount * 3);
  const colors = new Float32Array(starCount * 3);
  const c = new THREE.Color();
  for (let i = 0; i < starCount; i++) {
    const angle = (i / starCount) * Math.PI * 2 + (i % 7) * 0.13;
    const rad = 52 + (i % 9) * 5.5;
    positions[i * 3] = Math.cos(angle) * rad;
    positions[i * 3 + 1] = 10 + (i % 11) * 3.6;
    positions[i * 3 + 2] = Math.sin(angle) * rad * 0.78;

    c.setHex(pal.starColors[i % pal.starColors.length]);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const starMat = new THREE.PointsMaterial({
    size: 0.78,
    vertexColors: true,
    transparent: true,
    opacity: 0.82,
    sizeAttenuation: true,
    depthWrite: false
  });
  const stars = new THREE.Points(starGeo, starMat);
  group.add(stars);
  animatedMeshes.push({
    type: 'starfield',
    mesh: stars,
    speedY: 0.03
  });
}

/**
 * Builds the Rocket-League-inspired glowing boost pads at `SOCCER_MAP.boostPads`.
 */
function buildBoostPads(THREE, group) {
  const boostPadMeshes = [];

  const baseGeo = new THREE.CylinderGeometry(1.75, 2.05, 0.18, 8);
  const ringGeo = new THREE.TorusGeometry(1.55, 0.14, 10, 24);
  const orbGeo = new THREE.OctahedronGeometry(0.72, 0);
  const haloGeo = new THREE.RingGeometry(1.05, 1.68, 24);

  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.45,
    metalness: 0.65
  });
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.5,
    roughness: 0.2,
    metalness: 0.4
  });
  const orbMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xf97316,
    emissiveIntensity: 1.65,
    roughness: 0.15,
    metalness: 0.35
  });
  const haloMat = new THREE.MeshBasicMaterial({
    color: 0xfacc15,
    transparent: true,
    opacity: 0.45,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  for (let i = 0; i < SOCCER_MAP.boostPads.length; i++) {
    const padDef = SOCCER_MAP.boostPads[i];
    const padGroup = new THREE.Group();
    padGroup.name = `soccerBoostPad_${i}`;
    padGroup.position.set(padDef.x, 0, padDef.z);

    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.y = 0.09;
    padGroup.add(base);

    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.22;
    padGroup.add(ring);

    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = 0.05;
    padGroup.add(halo);

    const orb = new THREE.Mesh(orbGeo, orbMat);
    orb.position.y = 1.25;
    padGroup.add(orb);

    padGroup.userData = {
      padIndex: i,
      orb,
      ring,
      halo,
      baseY: 1.25,
      phase: i * 1.25
    };

    group.add(padGroup);
    boostPadMeshes.push(padGroup);
  }

  return boostPadMeshes;
}

/**
 * Builds the Giant Stylized Glowing 3D Soccer Ball (`ballMesh`) of radius `SOCCER_TUNING.ballRadius` (2.2)
 * with a crisp procedural pentagon/stripe CanvasTexture, glowing aura shell, and pinned ground shadow.
 */
function buildSoccerBall(THREE, group, pal) {
  const radius = SOCCER_TUNING.ballRadius;
  const { map, emissiveMap } = createSoccerBallTextures(THREE, pal);

  const ballGeo = new THREE.SphereGeometry(radius, 32, 24);
  const ballMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: map || null,
    emissive: 0xffffff,
    emissiveMap: emissiveMap || null,
    emissiveIntensity: 0.95,
    roughness: 0.28,
    metalness: 0.14
  });

  const ballMesh = new THREE.Mesh(ballGeo, ballMat);
  ballMesh.name = 'soccerBall';
  ballMesh.position.set(0, radius, 0);
  ballMesh.castShadow = true;

  // Spherically symmetric additive glow shell around the ball
  const auraGeo = new THREE.SphereGeometry(radius * 1.08, 22, 16);
  const auraMat = new THREE.MeshBasicMaterial({
    color: pal.ballGlow,
    transparent: true,
    opacity: 0.24,
    side: THREE.BackSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const auraMesh = new THREE.Mesh(auraGeo, auraMat);
  ballMesh.add(auraMesh);

  // Soft ground contact shadow disc kept directly beneath the ball
  const shadowGeo = new THREE.CircleGeometry(radius * 1.05, 24);
  const shadowMat = new THREE.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.position.set(0, 0.04, 0);
  group.add(shadowMesh);

  // Pre-allocate scratch math objects on userData for zero-GC 120Hz rolling updates
  ballMesh.userData = {
    radius,
    auraMesh,
    auraMat,
    shadowMesh,
    shadowMat,
    rollAxis: new THREE.Vector3(),
    rollQuat: new THREE.Quaternion(),
    hasSyncedPos: false
  };

  group.add(ballMesh);
  return ballMesh;
}

/**
 * Builds the full Hover-Kart Soccer 3D stadium world into `group` for the selected theme variant.
 *
 * @param {typeof import('three')} THREE
 * @param {import('three').Group} group
 * @param {{ theme?: string } | null} [variant=null]
 * @returns {{ ballMesh: import('three').Mesh, boostPadMeshes: Array, animatedMeshes: Array }}
 */
export function buildSoccerWorld(THREE, group, variant = null) {
  const theme = variant?.theme || 'classic';
  const pal = SOCCER_THEMES[theme] || SOCCER_THEMES.classic;
  const animatedMeshes = [];

  buildStadiumPitchAndWalls(THREE, group, pal, animatedMeshes);
  buildGoals(THREE, group, pal, animatedMeshes);
  buildFloodlightTowers(THREE, group, pal, animatedMeshes);
  buildStadiumStandsAndAtmosphere(THREE, group, pal, animatedMeshes);

  const boostPadMeshes = buildBoostPads(THREE, group);
  const ballMesh = buildSoccerBall(THREE, group, pal);

  return { ballMesh, boostPadMeshes, animatedMeshes };
}

/**
 * Smoothly moves and rolls `ballMesh` from `ballState = { x, y, z, vx, vz }`,
 * animates boost pads, crowd wave, floodlights, and stadium accents.
 */
export function updateSoccerWorld(
  ballMesh,
  ballState,
  boostPadMeshes,
  animatedMeshes,
  dt,
  timeSec
) {
  const t = typeof timeSec === 'number' && Number.isFinite(timeSec) ? timeSec : 0;
  const delta = typeof dt === 'number' && Number.isFinite(dt) ? Math.min(Math.max(dt, 0), 0.1) : 0.016;

  // 1. Smoothly move & physically roll the giant 3D soccer ball
  if (ballMesh && ballMesh.position) {
    const ud = ballMesh.userData || {};
    const radius = ud.radius || SOCCER_TUNING.ballRadius;

    const targetX = typeof ballState?.x === 'number' && Number.isFinite(ballState.x) ? ballState.x : 0;
    const targetY = typeof ballState?.y === 'number' && Number.isFinite(ballState.y) ? ballState.y : radius;
    const targetZ = typeof ballState?.z === 'number' && Number.isFinite(ballState.z) ? ballState.z : 0;
    const vx = typeof ballState?.vx === 'number' && Number.isFinite(ballState.vx) ? ballState.vx : 0;
    const vz = typeof ballState?.vz === 'number' && Number.isFinite(ballState.vz) ? ballState.vz : 0;

    const prevX = ballMesh.position.x;
    const prevZ = ballMesh.position.z;
    const jumpDist = Math.hypot(targetX - prevX, targetZ - prevZ);

    // Snap immediately on first sync or large kickoff teleport; otherwise smooth-lerp
    if (!ud.hasSyncedPos || jumpDist > 12) {
      ballMesh.position.set(targetX, targetY, targetZ);
      ud.hasSyncedPos = true;
    } else {
      const alpha = 1 - Math.exp(-20 * delta);
      ballMesh.position.x += (targetX - ballMesh.position.x) * alpha;
      ballMesh.position.y += (targetY - ballMesh.position.y) * alpha;
      ballMesh.position.z += (targetZ - ballMesh.position.z) * alpha;
    }

    // Compute world-space rolling displacement (prefer actual frame motion, fall back to velocity)
    let dx = ballMesh.position.x - prevX;
    let dz = ballMesh.position.z - prevZ;
    let moveDist = Math.hypot(dx, dz);

    if (moveDist < 1e-4 && (Math.abs(vx) > 0.05 || Math.abs(vz) > 0.05)) {
      dx = vx * delta;
      dz = vz * delta;
      moveDist = Math.hypot(dx, dz);
    }

    if (moveDist > 1e-5 && ud.rollAxis && ud.rollQuat) {
      // Right-hand rolling axis perpendicular to (dx, 0, dz) and up (0, 1, 0): (dz, 0, -dx)
      ud.rollAxis.set(dz / moveDist, 0, -dx / moveDist);
      const rollAngle = moveDist / radius;
      ud.rollQuat.setFromAxisAngle(ud.rollAxis, rollAngle);
      ballMesh.quaternion.premultiply(ud.rollQuat);
    }

    // Pulse ball glow stronger when moving fast
    const speed = Math.hypot(vx, vz);
    if (ud.auraMat) {
      const speedBoost = Math.min(1, speed / 36);
      ud.auraMat.opacity = 0.2 + speedBoost * 0.24 + 0.05 * Math.sin(t * 6.5);
    }
    if (ballMesh.material && typeof ballMesh.material.emissiveIntensity === 'number') {
      const speedBoost = Math.min(1, speed / 36);
      ballMesh.material.emissiveIntensity = 0.85 + speedBoost * 0.65;
    }

    // Keep ground shadow pinned directly beneath the ball and scale with height
    if (ud.shadowMesh) {
      const heightAboveGround = Math.max(0, ballMesh.position.y - radius);
      const shadowScale = Math.max(0.42, 1 - heightAboveGround * 0.06);
      ud.shadowMesh.position.x = ballMesh.position.x;
      ud.shadowMesh.position.z = ballMesh.position.z;
      ud.shadowMesh.scale.setScalar(shadowScale);
      if (ud.shadowMat) {
        ud.shadowMat.opacity = Math.max(0.1, 0.34 - heightAboveGround * 0.025);
      }
    }
  }

  // 2. Animate boost pads (spinning golden energy core & pulsing halo)
  if (Array.isArray(boostPadMeshes)) {
    for (let i = 0; i < boostPadMeshes.length; i++) {
      const pad = boostPadMeshes[i];
      const ud = pad?.userData;
      if (!ud) continue;
      const phase = ud.phase || 0;
      if (ud.orb) {
        ud.orb.rotation.y = t * 2.6 + phase;
        ud.orb.rotation.x = t * 1.4 + phase;
        ud.orb.position.y = ud.baseY + Math.sin(t * 3.8 + phase) * 0.22;
      }
      if (ud.halo) {
        const s = 0.94 + 0.1 * Math.sin(t * 4.2 + phase);
        ud.halo.scale.setScalar(s);
      }
    }
  }

  // 3. Animate stadium environment (goal beacons, floodlights, crowd cheer, starfield)
  if (Array.isArray(animatedMeshes)) {
    for (let i = 0; i < animatedMeshes.length; i++) {
      const item = animatedMeshes[i];
      if (!item) continue;

      if (item.type === 'railPulse' && item.material) {
        item.material.emissiveIntensity = item.baseIntensity + 0.25 * Math.sin(t * 3.0);
      } else if (item.type === 'goalBeacon' && item.material) {
        item.material.emissiveIntensity = 1.4 + 0.55 * Math.sin(t * 4.5 + item.phase);
      } else if (item.type === 'floodlight' && item.mesh) {
        item.mesh.rotation.y = item.baseRotY + Math.sin(t * 0.7 + item.phase) * 0.06;
      } else if (item.type === 'starfield' && item.mesh) {
        item.mesh.rotation.y += item.speedY * delta;
      } else if (item.type === 'crowd' && item.mesh && item.meta && item.dummy) {
        // Lively stadium crowd wave
        const dummy = item.dummy;
        const meta = item.meta;
        for (let f = 0; f < meta.length; f++) {
          const m = meta[f];
          const bounce = Math.abs(Math.sin(t * 3.4 + m.phase)) * 0.28;
          dummy.position.set(m.x, m.baseY + bounce, m.z);
          dummy.rotation.set(0, m.rotY, 0);
          dummy.scale.set(1, 1 + bounce * 0.2, 1);
          dummy.updateMatrix();
          item.mesh.setMatrixAt(f, dummy.matrix);
        }
        item.mesh.instanceMatrix.needsUpdate = true;
      }
    }
  }
}
