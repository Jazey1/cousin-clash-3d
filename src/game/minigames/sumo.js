// Sumo Ring Knockoff (Floating Dohyo Arena) — 3D world builder, 10 stylized themes, and dynamic shrinking ring animator

export const SUMO_TUNING = {
  moveSpeed: 13.0,
  boostMult: 1.45,
  gravity: 32,
  jumpVelocity: 12.0,
  bumpForce: 18,
  pulseCooldownMs: 3000,
  pulseRadius: 7.5,
  pulseForce: 22
};

export const SUMO_MAP = {
  baseRadius: 22,
  minRadius: 7,
  shrinkDuration: 42,
  orbs: [
    { id: 0, x: 9, z: 0, type: 'heavy' },
    { id: 1, x: -9, z: 0, type: 'turbo' },
    { id: 2, x: 0, z: 9, type: 'heavy' },
    { id: 3, x: 0, z: -9, type: 'turbo' }
  ]
};

export const SUMO_THEMES = {
  classic: {
    name: 'Dojo Gold & Crimson',
    pattern: 'dojo',
    surfaceA: '#edd3a1',
    surfaceB: '#dfb977',
    ringPrimary: '#dc2626',
    ringSecondary: '#facc15',
    ringAccent: '#ffffff',
    lineColor: 'rgba(120, 53, 15, 0.28)',
    floorFallback: 0xe6c78e,
    floorRoughness: 0.62,
    floorMetalness: 0.08,
    sideColor: 0x991b1b,
    underbellyColor: 0x451a03,
    tawaraColor: 0xf59e0b,
    tawaraEmissive: 0x78350f,
    energyBand: 0xfacc15,
    energyEmissive: 0xd97706,
    dangerBase: 0xfacc15,
    dangerBaseEmissive: 0xd97706,
    gatePrimary: 0xef4444,
    gateCap: 0x1e293b,
    gateTrim: 0xfacc15,
    lanternBody: 0xfff7ed,
    lanternEmissive: 0xf97316,
    lanternCap: 0x1e293b,
    belowStyle: 'clouds',
    belowPrimary: 0xf8fafc,
    belowSecondary: 0xbae6fd,
    floaterColor: 0xfef3c7,
    floaterEmissive: 0xf59e0b,
    starColors: [0xfef08a, 0xfdba74, 0xffffff, 0xfca5a5]
  },
  volcano: {
    name: 'Magma Ring',
    pattern: 'magma',
    surfaceA: '#231715',
    surfaceB: '#32201c',
    ringPrimary: '#f97316',
    ringSecondary: '#fde047',
    ringAccent: '#ef4444',
    lineColor: 'rgba(249, 115, 22, 0.65)',
    floorFallback: 0x2b1b17,
    floorRoughness: 0.78,
    floorMetalness: 0.16,
    sideColor: 0x1c1917,
    underbellyColor: 0x140b09,
    tawaraColor: 0x44403c,
    tawaraEmissive: 0x9a3412,
    energyBand: 0xf97316,
    energyEmissive: 0xea580c,
    dangerBase: 0xf97316,
    dangerBaseEmissive: 0xea580c,
    gatePrimary: 0x292524,
    gateCap: 0x1c1917,
    gateTrim: 0xf97316,
    lanternBody: 0xfef08a,
    lanternEmissive: 0xff4500,
    lanternCap: 0x1c1917,
    belowStyle: 'lava',
    belowPrimary: 0xea580c,
    belowSecondary: 0xfacc15,
    floaterColor: 0x292524,
    floaterEmissive: 0xea580c,
    starColors: [0xfef08a, 0xfb923c, 0xef4444, 0xffedd5]
  },
  glacier: {
    name: 'Frost Ice Ring',
    pattern: 'ice',
    surfaceA: '#e0f2fe',
    surfaceB: '#bae6fd',
    ringPrimary: '#0284c7',
    ringSecondary: '#38bdf8',
    ringAccent: '#ffffff',
    lineColor: 'rgba(255, 255, 255, 0.75)',
    floorFallback: 0xcbeafe,
    floorRoughness: 0.18,
    floorMetalness: 0.18,
    sideColor: 0x0369a1,
    underbellyColor: 0x0c4a6e,
    tawaraColor: 0x7dd3fc,
    tawaraEmissive: 0x0284c7,
    energyBand: 0x67e8f9,
    energyEmissive: 0x06b6d4,
    dangerBase: 0x38bdf8,
    dangerBaseEmissive: 0x0284c7,
    gatePrimary: 0x7dd3fc,
    gateCap: 0xe0f2fe,
    gateTrim: 0x0ea5e9,
    lanternBody: 0xe0f2fe,
    lanternEmissive: 0x22d3ee,
    lanternCap: 0x0c4a6e,
    belowStyle: 'clouds',
    belowPrimary: 0xe0f2fe,
    belowSecondary: 0x7dd3fc,
    floaterColor: 0xbae6fd,
    floaterEmissive: 0x38bdf8,
    starColors: [0xffffff, 0xe0f2fe, 0x7dd3fc, 0x38bdf8]
  },
  cyber: {
    name: 'Neon Synth Grid',
    pattern: 'cyber',
    surfaceA: '#0e0726',
    surfaceB: '#180c3d',
    ringPrimary: '#f43f8e',
    ringSecondary: '#00f5ff',
    ringAccent: '#e879f9',
    lineColor: 'rgba(0, 245, 255, 0.45)',
    floorFallback: 0x150a36,
    floorRoughness: 0.3,
    floorMetalness: 0.42,
    sideColor: 0x1e1b4b,
    underbellyColor: 0x09041a,
    tawaraColor: 0x312e81,
    tawaraEmissive: 0x9333ea,
    energyBand: 0x00f5ff,
    energyEmissive: 0x06b6d4,
    dangerBase: 0xe879f9,
    dangerBaseEmissive: 0xc026d3,
    gatePrimary: 0x1e1b4b,
    gateCap: 0x0f172a,
    gateTrim: 0x00f5ff,
    lanternBody: 0xf0abfc,
    lanternEmissive: 0xf43f8e,
    lanternCap: 0x0f172a,
    belowStyle: 'cyber',
    belowPrimary: 0x00f5ff,
    belowSecondary: 0xf43f8e,
    floaterColor: 0x312e81,
    floaterEmissive: 0xe879f9,
    starColors: [0x00f5ff, 0xf43f8e, 0xe879f9, 0xfef08a]
  },
  candy: {
    name: 'Donut Frosting Ring',
    pattern: 'candy',
    surfaceA: '#f472b6',
    surfaceB: '#fb7185',
    ringPrimary: '#ffffff',
    ringSecondary: '#fde047',
    ringAccent: '#6ee7b7',
    lineColor: 'rgba(255, 255, 255, 0.55)',
    floorFallback: 0xf472b6,
    floorRoughness: 0.24,
    floorMetalness: 0.08,
    sideColor: 0xf59e0b,
    underbellyColor: 0x92400e,
    tawaraColor: 0xfef08a,
    tawaraEmissive: 0xec4899,
    energyBand: 0x6ee7b7,
    energyEmissive: 0x10b981,
    dangerBase: 0xfde047,
    dangerBaseEmissive: 0xec4899,
    gatePrimary: 0xfb7185,
    gateCap: 0xffffff,
    gateTrim: 0x6ee7b7,
    lanternBody: 0xfef08a,
    lanternEmissive: 0xf472b6,
    lanternCap: 0xffffff,
    belowStyle: 'clouds',
    belowPrimary: 0xfbcfe8,
    belowSecondary: 0xfff1f2,
    floaterColor: 0x6ee7b7,
    floaterEmissive: 0xf472b6,
    starColors: [0xfbcfe8, 0xfef08a, 0xa7f3d0, 0xffffff]
  },
  desert: {
    name: 'Sandstone Colosseum',
    pattern: 'desert',
    surfaceA: '#eab676',
    surfaceB: '#d89f5c',
    ringPrimary: '#c2410c',
    ringSecondary: '#14b8a6',
    ringAccent: '#fef3c7',
    lineColor: 'rgba(120, 53, 15, 0.34)',
    floorFallback: 0xe3ac68,
    floorRoughness: 0.76,
    floorMetalness: 0.06,
    sideColor: 0xb45309,
    underbellyColor: 0x78350f,
    tawaraColor: 0xfde68a,
    tawaraEmissive: 0x92400e,
    energyBand: 0x2dd4bf,
    energyEmissive: 0x0d9488,
    dangerBase: 0xf59e0b,
    dangerBaseEmissive: 0xb45309,
    gatePrimary: 0xd97706,
    gateCap: 0xfef3c7,
    gateTrim: 0x14b8a6,
    lanternBody: 0xfef3c7,
    lanternEmissive: 0xf59e0b,
    lanternCap: 0x78350f,
    belowStyle: 'clouds',
    belowPrimary: 0xfde68a,
    belowSecondary: 0xfdba74,
    floaterColor: 0xd97706,
    floaterEmissive: 0xf59e0b,
    starColors: [0xfef3c7, 0xfde68a, 0xfdba74, 0x5eead4]
  },
  moon: {
    name: 'Lunar Crater',
    pattern: 'moon',
    surfaceA: '#64748b',
    surfaceB: '#475569',
    ringPrimary: '#f8fafc',
    ringSecondary: '#38bdf8',
    ringAccent: '#818cf8',
    lineColor: 'rgba(226, 232, 240, 0.32)',
    floorFallback: 0x57677c,
    floorRoughness: 0.82,
    floorMetalness: 0.14,
    sideColor: 0x334155,
    underbellyColor: 0x1e293b,
    tawaraColor: 0xcbd5e1,
    tawaraEmissive: 0x334155,
    energyBand: 0x38bdf8,
    energyEmissive: 0x0284c7,
    dangerBase: 0x38bdf8,
    dangerBaseEmissive: 0x0284c7,
    gatePrimary: 0x94a3b8,
    gateCap: 0x1e293b,
    gateTrim: 0x38bdf8,
    lanternBody: 0xe0f2fe,
    lanternEmissive: 0x38bdf8,
    lanternCap: 0x1e293b,
    belowStyle: 'cosmic',
    belowPrimary: 0x38bdf8,
    belowSecondary: 0x818cf8,
    floaterColor: 0x94a3b8,
    floaterEmissive: 0x38bdf8,
    starColors: [0xf8fafc, 0xcbd5e1, 0x7dd3fc, 0xa5b4fc]
  },
  jungle: {
    name: 'Aztec Temple',
    pattern: 'jungle',
    surfaceA: '#57534e',
    surfaceB: '#44403c',
    ringPrimary: '#facc15',
    ringSecondary: '#10b981',
    ringAccent: '#84cc16',
    lineColor: 'rgba(16, 185, 129, 0.42)',
    floorFallback: 0x52524c,
    floorRoughness: 0.74,
    floorMetalness: 0.12,
    sideColor: 0x15803d,
    underbellyColor: 0x14532d,
    tawaraColor: 0xd97706,
    tawaraEmissive: 0x713f12,
    energyBand: 0x4ade80,
    energyEmissive: 0x16a34a,
    dangerBase: 0xfacc15,
    dangerBaseEmissive: 0xca8a04,
    gatePrimary: 0x78716c,
    gateCap: 0x15803d,
    gateTrim: 0xfacc15,
    lanternBody: 0xd9f99d,
    lanternEmissive: 0x22c55e,
    lanternCap: 0x14532d,
    belowStyle: 'clouds',
    belowPrimary: 0x86efac,
    belowSecondary: 0xd9f99d,
    floaterColor: 0x16a34a,
    floaterEmissive: 0x4ade80,
    starColors: [0xd9f99d, 0x4ade80, 0xfde047, 0x6ee7b7]
  },
  sunset: {
    name: 'Vaporwave Torii',
    pattern: 'sunset',
    surfaceA: '#fb7185',
    surfaceB: '#a855f7',
    ringPrimary: '#fde047',
    ringSecondary: '#f43f8e',
    ringAccent: '#38bdf8',
    lineColor: 'rgba(254, 240, 138, 0.48)',
    floorFallback: 0xd946ef,
    floorRoughness: 0.34,
    floorMetalness: 0.24,
    sideColor: 0x581c87,
    underbellyColor: 0x2e1065,
    tawaraColor: 0xfbbf24,
    tawaraEmissive: 0xdb2777,
    energyBand: 0xf472b6,
    energyEmissive: 0xdb2777,
    dangerBase: 0xfde047,
    dangerBaseEmissive: 0xea580c,
    gatePrimary: 0xfb7185,
    gateCap: 0x3b0764,
    gateTrim: 0xfde047,
    lanternBody: 0xfef08a,
    lanternEmissive: 0xf43f8e,
    lanternCap: 0x3b0764,
    belowStyle: 'sunset',
    belowPrimary: 0xfdba74,
    belowSecondary: 0xf472b6,
    floaterColor: 0xf472b6,
    floaterEmissive: 0xf97316,
    starColors: [0xfef08a, 0xfdba74, 0xf472b6, 0xc084fc]
  },
  cosmic: {
    name: 'Galaxy Void',
    pattern: 'cosmic',
    surfaceA: '#1e1b4b',
    surfaceB: '#312e81',
    ringPrimary: '#c084fc',
    ringSecondary: '#38bdf8',
    ringAccent: '#fde047',
    lineColor: 'rgba(192, 132, 252, 0.45)',
    floorFallback: 0x262163,
    floorRoughness: 0.28,
    floorMetalness: 0.35,
    sideColor: 0x1e1b4b,
    underbellyColor: 0x09081c,
    tawaraColor: 0x6366f1,
    tawaraEmissive: 0x7c3aed,
    energyBand: 0xc084fc,
    energyEmissive: 0x9333ea,
    dangerBase: 0xa855f7,
    dangerBaseEmissive: 0x7c3aed,
    gatePrimary: 0x312e81,
    gateCap: 0x0f172a,
    gateTrim: 0xfde047,
    lanternBody: 0xe9d5ff,
    lanternEmissive: 0xa855f7,
    lanternCap: 0x0f172a,
    belowStyle: 'cosmic',
    belowPrimary: 0xa855f7,
    belowSecondary: 0x38bdf8,
    floaterColor: 0x6366f1,
    floaterEmissive: 0xc084fc,
    starColors: [0xf8fafc, 0xc084fc, 0x38bdf8, 0xfde047, 0xf472b6]
  }
};

function makeSeededRand(initialSeed) {
  let seed = initialSeed >>> 0;
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

/**
 * Generates a stylized 512x512 procedural CanvasTexture for the circular Sumo Dohyo surface,
 * complete with concentric dojo rings, traditional shikiri-sen starting bars, and theme motifs.
 */
function createDohyoTexture(THREE, pal) {
  if (typeof document === 'undefined') return null;

  const size = 512;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = size * 0.49;

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const rand = makeSeededRand(90210);

  // 1. Base radial gradient fill
  const baseGrad = ctx.createRadialGradient(cx, cy, maxR * 0.08, cx, cy, maxR);
  baseGrad.addColorStop(0, pal.surfaceA);
  baseGrad.addColorStop(0.72, pal.surfaceB);
  baseGrad.addColorStop(1, pal.surfaceA);
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  // 2. Theme-specific surface pattern
  if (pal.pattern === 'dojo') {
    // Subtle warm tatami / clay radial grain & wedge tiles
    ctx.strokeStyle = pal.lineColor;
    ctx.lineWidth = 2;
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI * 2) / 16;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * maxR * 0.24, cy + Math.sin(a) * maxR * 0.24);
      ctx.lineTo(cx + Math.cos(a) * maxR * 0.94, cy + Math.sin(a) * maxR * 0.94);
      ctx.stroke();
    }
    // Fine clay speckles
    for (let i = 0; i < 240; i++) {
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * maxR * 0.92;
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.14)' : 'rgba(120,53,15,0.1)';
      ctx.fillRect(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 3, 3);
    }
  } else if (pal.pattern === 'magma') {
    // Glowing volcanic cracks radiating from center
    ctx.strokeStyle = 'rgba(249, 115, 22, 0.72)';
    ctx.lineWidth = 4;
    for (let i = 0; i < 12; i++) {
      let a = (i * Math.PI * 2) / 12 + (rand() - 0.5) * 0.2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 36, cy + Math.sin(a) * 36);
      for (let step = 1; step <= 5; step++) {
        a += (rand() - 0.5) * 0.28;
        const r = 36 + step * 42;
        ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      }
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.75)';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI * 2) / 8 + 0.15;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 52, cy + Math.sin(a) * 52);
      ctx.lineTo(cx + Math.cos(a + 0.12) * 195, cy + Math.sin(a + 0.12) * 195);
      ctx.stroke();
    }
  } else if (pal.pattern === 'ice') {
    // Sparkling ice facets & snowflake axes
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * maxR * 0.92, cy + Math.sin(a) * maxR * 0.92);
      ctx.stroke();
    }
    for (let i = 0; i < 14; i++) {
      const a = rand() * Math.PI * 2;
      const r = 40 + rand() * 170;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.26)';
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 8 + rand() * 16, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (pal.pattern === 'cyber') {
    // Neon synth square grid clipped inside the circle
    ctx.strokeStyle = 'rgba(0, 245, 255, 0.34)';
    ctx.lineWidth = 2;
    const step = 32;
    for (let p = 0; p <= size; p += step) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(size, p);
      ctx.stroke();
    }
  } else if (pal.pattern === 'candy') {
    // Glazed donut frosting ring with colorful rainbow sprinkles
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.arc(cx, cy, maxR * 0.98, 0, Math.PI * 2);
    ctx.fill();

    // Wavy frosting scallop
    ctx.fillStyle = pal.surfaceA;
    ctx.beginPath();
    const lobes = 18;
    for (let i = 0; i <= 180; i++) {
      const a = (i / 180) * Math.PI * 2;
      const rr = maxR * (0.87 + Math.sin(a * lobes) * 0.045);
      const px = cx + Math.cos(a) * rr;
      const py = cy + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    const sprinkleColors = ['#fde047', '#6ee7b7', '#38bdf8', '#ffffff', '#c084fc', '#fb923c'];
    for (let i = 0; i < 150; i++) {
      const a = rand() * Math.PI * 2;
      const r = 34 + Math.sqrt(rand()) * (maxR * 0.78 - 34);
      const sx = cx + Math.cos(a) * r;
      const sy = cy + Math.sin(a) * r;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(rand() * Math.PI);
      ctx.fillStyle = sprinkleColors[Math.floor(rand() * sprinkleColors.length)];
      ctx.fillRect(-7, -2.6, 14, 5.2);
      ctx.restore();
    }
  } else if (pal.pattern === 'desert') {
    // Sandstone colosseum stone blocks & sun-ray carvings
    ctx.strokeStyle = pal.lineColor;
    ctx.lineWidth = 3;
    const rings = [0.32, 0.54, 0.76, 0.92];
    for (let rIdx = 0; rIdx < rings.length; rIdx++) {
      const rad = maxR * rings[rIdx];
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.stroke();
      const segs = 12 + rIdx * 6;
      const prevRad = rIdx === 0 ? maxR * 0.14 : maxR * rings[rIdx - 1];
      for (let s = 0; s < segs; s++) {
        const a = (s * Math.PI * 2) / segs + rIdx * 0.14;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * prevRad, cy + Math.sin(a) * prevRad);
        ctx.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
        ctx.stroke();
      }
    }
  } else if (pal.pattern === 'moon') {
    // Lunar craters & orbital pad crosshairs
    for (let i = 0; i < 24; i++) {
      const a = rand() * Math.PI * 2;
      const r = 28 + rand() * (maxR * 0.78);
      const cr = 6 + rand() * 20;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
      ctx.beginPath();
      ctx.arc(x, y, cr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.22)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  } else if (pal.pattern === 'jungle') {
    // Aztec sun-calendar radial glyphs & moss patches
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.45)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 20; i++) {
      const a = (i * Math.PI * 2) / 20;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * maxR * 0.44, cy + Math.sin(a) * maxR * 0.44);
      ctx.lineTo(cx + Math.cos(a) * maxR * 0.88, cy + Math.sin(a) * maxR * 0.88);
      ctx.stroke();
    }
    for (let i = 0; i < 18; i++) {
      const a = rand() * Math.PI * 2;
      const r = 45 + rand() * (maxR * 0.76);
      ctx.fillStyle = 'rgba(22, 163, 74, 0.26)';
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 10 + rand() * 14, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (pal.pattern === 'sunset') {
    // Retro vaporwave horizontal sunset gradient stripes
    const grad = ctx.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, '#fde047');
    grad.addColorStop(0.32, '#fb7185');
    grad.addColorStop(0.68, '#d946ef');
    grad.addColorStop(1, '#4c1d95');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    ctx.fillStyle = 'rgba(46, 16, 101, 0.24)';
    for (let y = 260; y < size; y += 26) {
      ctx.fillRect(0, y, size, 8);
    }
  } else if (pal.pattern === 'cosmic') {
    // Deep nebula glow & scattered starlight dots
    const neb = ctx.createRadialGradient(cx - 40, cy - 30, 12, cx, cy, maxR);
    neb.addColorStop(0, '#4f46e5');
    neb.addColorStop(0.45, '#312e81');
    neb.addColorStop(0.85, '#1e1b4b');
    neb.addColorStop(1, '#0f172a');
    ctx.fillStyle = neb;
    ctx.fillRect(0, 0, size, size);

    const starHex = ['#ffffff', '#fde047', '#38bdf8', '#e879f9'];
    for (let i = 0; i < 160; i++) {
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * maxR * 0.94;
      ctx.fillStyle = starHex[Math.floor(rand() * starHex.length)];
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 1 + rand() * 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 3. Concentric Sumo Dohyo Rings (unmistakable arena markings!)
  // Outer thick dojo boundary ring
  ctx.strokeStyle = pal.ringPrimary;
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.arc(cx, cy, maxR * 0.92, 0, Math.PI * 2);
  ctx.stroke();

  // Inner gold/secondary accent ring
  ctx.strokeStyle = pal.ringSecondary;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(cx, cy, maxR * 0.84, 0, Math.PI * 2);
  ctx.stroke();

  // Mid combat ring (dashed arcade ring)
  ctx.save();
  ctx.strokeStyle = pal.ringAccent;
  ctx.lineWidth = 5;
  ctx.setLineDash([18, 12]);
  ctx.beginPath();
  ctx.arc(cx, cy, maxR * 0.55, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Center sumo emblem medallion
  ctx.fillStyle = pal.ringPrimary;
  ctx.beginPath();
  ctx.arc(cx, cy, maxR * 0.21, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = pal.ringSecondary;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, maxR * 0.21, 0, Math.PI * 2);
  ctx.stroke();

  // Inner starburst / emblem diamond in the exact center
  ctx.fillStyle = pal.ringAccent;
  ctx.beginPath();
  const points = 8;
  for (let i = 0; i < points * 2; i++) {
    const a = (i * Math.PI) / points;
    const rad = i % 2 === 0 ? maxR * 0.13 : maxR * 0.065;
    const px = cx + Math.cos(a) * rad;
    const py = cy + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  // 4. Traditional Sumo Shikiri-sen (parallel white/accent starting lines flanking center)
  ctx.fillStyle = pal.ringAccent;
  const barW = 10;
  const barH = 74;
  const barOffset = maxR * 0.31;
  ctx.fillRect(cx - barOffset - barW / 2, cy - barH / 2, barW, barH);
  ctx.fillRect(cx + barOffset - barW / 2, cy - barH / 2, barW, barH);

  // 4 cardinal directional chevron ticks at the orb ring
  ctx.fillStyle = pal.ringSecondary;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * maxR * 0.41, cy + Math.sin(a) * maxR * 0.41);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Builds the layered, dynamically scalable Sumo Dohyo circular platform (`ringMesh`)
 * and the synchronized pulsing outer danger rim (`dangerRingMesh`).
 */
function buildDohyoPlatform(THREE, group, pal, animatedMeshes) {
  const R = SUMO_MAP.baseRadius;
  const ringMesh = new THREE.Group();
  ringMesh.name = 'sumoDohyoPlatform';

  const topTex = createDohyoTexture(THREE, pal);

  // Top playable Dohyo disc (top surface sits cleanly at y = 0)
  const topMat = new THREE.MeshStandardMaterial({
    color: topTex ? 0xffffff : pal.floorFallback,
    map: topTex || null,
    roughness: pal.floorRoughness,
    metalness: pal.floorMetalness
  });
  const sideMat = new THREE.MeshStandardMaterial({
    color: pal.sideColor,
    roughness: 0.55,
    metalness: 0.2
  });
  const bottomMat = new THREE.MeshStandardMaterial({
    color: pal.underbellyColor,
    roughness: 0.7,
    metalness: 0.18
  });

  const mainDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(R, R * 0.96, 1.4, 48),
    [sideMat, topMat, bottomMat]
  );
  mainDisc.position.y = -0.7;
  mainDisc.receiveShadow = true;
  ringMesh.add(mainDisc);

  // Braided Tawara (chunky raised dojo rope ring right along the top edge)
  const tawaraMat = new THREE.MeshStandardMaterial({
    color: pal.tawaraColor,
    emissive: pal.tawaraEmissive,
    emissiveIntensity: 0.28,
    roughness: 0.45,
    metalness: 0.22
  });
  const tawaraRing = new THREE.Mesh(
    new THREE.TorusGeometry(R - 0.35, 0.34, 12, 56),
    tawaraMat
  );
  tawaraRing.rotation.x = Math.PI / 2;
  tawaraRing.position.y = 0.06;
  tawaraRing.castShadow = true;
  tawaraRing.receiveShadow = true;
  ringMesh.add(tawaraRing);

  // Stepped floating temple underside tiers
  const tier1 = new THREE.Mesh(
    new THREE.CylinderGeometry(R * 0.91, R * 0.78, 1.2, 36),
    bottomMat
  );
  tier1.position.y = -2.0;
  ringMesh.add(tier1);

  const tier2 = new THREE.Mesh(
    new THREE.CylinderGeometry(R * 0.72, R * 0.42, 1.8, 28),
    sideMat
  );
  tier2.position.y = -3.45;
  ringMesh.add(tier2);

  // Glowing levitation energy band wrapped around the platform belly
  const energyMat = new THREE.MeshStandardMaterial({
    color: pal.energyBand,
    emissive: pal.energyEmissive,
    emissiveIntensity: 1.15,
    roughness: 0.2,
    metalness: 0.3
  });
  const bellyBand = new THREE.Mesh(
    new THREE.TorusGeometry(R * 0.965, 0.22, 10, 48),
    energyMat
  );
  bellyBand.rotation.x = Math.PI / 2;
  bellyBand.position.y = -1.25;
  ringMesh.add(bellyBand);

  // Levitation core crystal underneath
  const coreMesh = new THREE.Mesh(
    new THREE.ConeGeometry(R * 0.28, 2.6, 12),
    energyMat
  );
  coreMesh.rotation.x = Math.PI;
  coreMesh.position.y = -5.5;
  ringMesh.add(coreMesh);

  animatedMeshes.push({
    type: 'pulseMat',
    mat: energyMat,
    base: 1.05,
    amp: 0.38,
    speed: 3.4,
    phase: 0
  });

  group.add(ringMesh);

  // =========================================================================
  // DYNAMIC DANGER RING MESH (scales with currentRadius, pulses red on shrink)
  // =========================================================================
  const dangerRingMesh = new THREE.Group();
  dangerRingMesh.name = 'sumoDangerRing';
  dangerRingMesh.position.y = 0.08;

  const rimMat = new THREE.MeshStandardMaterial({
    color: pal.dangerBase,
    emissive: pal.dangerBaseEmissive,
    emissiveIntensity: 0.95,
    roughness: 0.22,
    metalness: 0.28
  });

  const outerRim = new THREE.Mesh(
    new THREE.TorusGeometry(R + 0.16, 0.24, 12, 64),
    rimMat
  );
  outerRim.rotation.x = Math.PI / 2;
  dangerRingMesh.add(outerRim);

  // Translucent horizontal warning halo right outside the rim
  const haloMat = new THREE.MeshBasicMaterial({
    color: pal.dangerBase,
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const haloRing = new THREE.Mesh(
    new THREE.RingGeometry(R + 0.22, R + 1.35, 56),
    haloMat
  );
  haloRing.rotation.x = -Math.PI / 2;
  haloRing.position.y = -0.02;
  dangerRingMesh.add(haloRing);

  // 16 rotating perimeter caution beacons
  const beaconGroup = new THREE.Group();
  const beaconGeo = new THREE.BoxGeometry(0.68, 0.26, 0.32);
  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: pal.dangerBaseEmissive,
    emissiveIntensity: 1.1,
    roughness: 0.2,
    metalness: 0.2
  });
  const beaconCount = 16;
  for (let i = 0; i < beaconCount; i++) {
    const a = (i * Math.PI * 2) / beaconCount;
    const beacon = new THREE.Mesh(beaconGeo, beaconMat);
    beacon.position.set(Math.cos(a) * (R + 0.25), 0.18, Math.sin(a) * (R + 0.25));
    beacon.rotation.y = -a + Math.PI / 2;
    beaconGroup.add(beacon);
  }
  dangerRingMesh.add(beaconGroup);

  dangerRingMesh.userData = {
    rimMat,
    haloMat,
    haloRing,
    beaconMat,
    beaconGroup,
    baseColor: new THREE.Color(pal.dangerBase),
    baseEmissive: new THREE.Color(pal.dangerBaseEmissive),
    dangerColor: new THREE.Color(0xff1e2d),
    dangerEmissive: new THREE.Color(0xff0022)
  };

  group.add(dangerRingMesh);

  return { ringMesh, dangerRingMesh };
}

/**
 * Builds 4 stylized floating Torii Gates & 4 corner Dojo Pillars with bobbing glowing paper lanterns
 * positioned around the arena perimeter (stationary reference frame as the inner ring shrinks).
 */
function buildSurroundingDojoProps(THREE, group, pal, animatedMeshes) {
  const gatePrimaryMat = new THREE.MeshStandardMaterial({
    color: pal.gatePrimary,
    roughness: 0.44,
    metalness: 0.18
  });
  const gateCapMat = new THREE.MeshStandardMaterial({
    color: pal.gateCap,
    roughness: 0.48,
    metalness: 0.28
  });
  const gateTrimMat = new THREE.MeshStandardMaterial({
    color: pal.gateTrim,
    emissive: pal.gateTrim,
    emissiveIntensity: 0.42,
    roughness: 0.25,
    metalness: 0.45
  });
  const rockMat = new THREE.MeshStandardMaterial({
    color: pal.underbellyColor,
    roughness: 0.8,
    metalness: 0.12
  });

  // Shared geometries for Torii gates
  const toriiPillarGeo = new THREE.CylinderGeometry(0.55, 0.68, 11.5, 10);
  const toriiTopBeamGeo = new THREE.BoxGeometry(11.6, 0.85, 1.35);
  const toriiCapWingGeo = new THREE.BoxGeometry(2.4, 0.62, 1.42);
  const toriiSubBeamGeo = new THREE.BoxGeometry(9.6, 0.56, 0.9);
  const toriiPlaqueGeo = new THREE.BoxGeometry(1.5, 1.5, 0.42);
  const islandGeo = new THREE.CylinderGeometry(5.8, 2.2, 3.6, 8);

  // 4 grand Torii Gates at cardinal directions
  const gateDist = 33.5;
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const gateGroup = new THREE.Group();
    gateGroup.position.set(
      Math.cos(angle) * gateDist,
      -1.2,
      Math.sin(angle) * gateDist
    );
    gateGroup.rotation.y = -angle + Math.PI / 2;

    // Floating rocky shrine base
    const island = new THREE.Mesh(islandGeo, rockMat);
    island.position.y = -2.2;
    gateGroup.add(island);

    // Left & right Torii pillars
    const leftPillar = new THREE.Mesh(toriiPillarGeo, gatePrimaryMat);
    leftPillar.position.set(-3.4, 5.2, 0);
    gateGroup.add(leftPillar);

    const rightPillar = new THREE.Mesh(toriiPillarGeo, gatePrimaryMat);
    rightPillar.position.set(3.4, 5.2, 0);
    gateGroup.add(rightPillar);

    // Lower tie beam (nuki)
    const subBeam = new THREE.Mesh(toriiSubBeamGeo, gatePrimaryMat);
    subBeam.position.set(0, 8.6, 0);
    gateGroup.add(subBeam);

    // Top lintel (kasagi) + upturned curved wing tips
    const topBeam = new THREE.Mesh(toriiTopBeamGeo, gateCapMat);
    topBeam.position.set(0, 10.75, 0);
    gateGroup.add(topBeam);

    const leftWing = new THREE.Mesh(toriiCapWingGeo, gateCapMat);
    leftWing.position.set(-6.35, 11.15, 0);
    leftWing.rotation.z = -0.26;
    gateGroup.add(leftWing);

    const rightWing = new THREE.Mesh(toriiCapWingGeo, gateCapMat);
    rightWing.position.set(6.35, 11.15, 0);
    rightWing.rotation.z = 0.26;
    gateGroup.add(rightWing);

    // Center glowing dojo plaque
    const plaque = new THREE.Mesh(toriiPlaqueGeo, gateTrimMat);
    plaque.position.set(0, 9.7, 0);
    gateGroup.add(plaque);

    group.add(gateGroup);
    animatedMeshes.push({
      type: 'floater',
      mesh: gateGroup,
      baseY: -1.2,
      amp: 0.45,
      speed: 1.15,
      rotSpeed: 0,
      phase: i * 1.57
    });
  }

  // 4 Corner Dojo Pillars + 8 Floating Glowing Dojo Lanterns (at diagonals & flanking)
  const cornerPillarGeo = new THREE.CylinderGeometry(0.95, 1.3, 9.2, 8);
  const lanternBodyGeo = new THREE.SphereGeometry(0.95, 12, 10);
  const lanternCapGeo = new THREE.CylinderGeometry(0.62, 0.72, 0.34, 10);
  const lanternTasselGeo = new THREE.ConeGeometry(0.24, 0.85, 6);
  const lanternBodyMat = new THREE.MeshStandardMaterial({
    color: pal.lanternBody,
    emissive: pal.lanternEmissive,
    emissiveIntensity: 1.35,
    roughness: 0.25,
    metalness: 0.08
  });
  const lanternCapMat = new THREE.MeshStandardMaterial({
    color: pal.lanternCap,
    roughness: 0.5,
    metalness: 0.35
  });

  const cornerDist = 30.5;
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2 + Math.PI / 4;
    const px = Math.cos(angle) * cornerDist;
    const pz = Math.sin(angle) * cornerDist;

    const pillarGroup = new THREE.Group();
    pillarGroup.position.set(px, -2.5, pz);

    const baseRock = new THREE.Mesh(
      new THREE.CylinderGeometry(2.8, 1.1, 3.0, 7),
      rockMat
    );
    baseRock.position.y = -1.6;
    pillarGroup.add(baseRock);

    const shaft = new THREE.Mesh(cornerPillarGeo, gatePrimaryMat);
    shaft.position.y = 4.2;
    pillarGroup.add(shaft);

    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 1.1, 1.0, 8),
      gateCapMat
    );
    cap.position.y = 9.1;
    pillarGroup.add(cap);

    const finial = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.85, 0),
      gateTrimMat
    );
    finial.position.y = 10.6;
    pillarGroup.add(finial);

    group.add(pillarGroup);
    animatedMeshes.push({
      type: 'floater',
      mesh: pillarGroup,
      baseY: -2.5,
      amp: 0.55,
      speed: 1.35,
      rotSpeed: 0,
      phase: i * 1.57 + 0.7
    });

    // Hanging/floating glowing lantern orbiting just inward from each corner pillar
    const lanternDist = 26.8;
    const lx = Math.cos(angle) * lanternDist;
    const lz = Math.sin(angle) * lanternDist;

    const lantern = new THREE.Group();
    lantern.position.set(lx, 6.8, lz);

    const body = new THREE.Mesh(lanternBodyGeo, lanternBodyMat);
    body.scale.set(1.0, 1.35, 1.0);
    lantern.add(body);

    const topCap = new THREE.Mesh(lanternCapGeo, lanternCapMat);
    topCap.position.y = 1.28;
    lantern.add(topCap);

    const botCap = new THREE.Mesh(lanternCapGeo, lanternCapMat);
    botCap.position.y = -1.28;
    lantern.add(botCap);

    const tassel = new THREE.Mesh(lanternTasselGeo, gateTrimMat);
    tassel.rotation.x = Math.PI;
    tassel.position.y = -1.85;
    lantern.add(tassel);

    group.add(lantern);
    animatedMeshes.push({
      type: 'lantern',
      mesh: lantern,
      baseY: 6.8,
      amp: 0.65,
      speed: 2.1,
      phase: i * 1.4
    });
  }

  // 4 extra higher floating festival lanterns at cardinal mid-air positions
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2 + 0.22;
    const dist = 28.2;
    const lantern = new THREE.Group();
    lantern.position.set(Math.cos(angle) * dist, 11.2, Math.sin(angle) * dist);

    const body = new THREE.Mesh(lanternBodyGeo, lanternBodyMat);
    body.scale.set(0.85, 1.15, 0.85);
    lantern.add(body);

    const topCap = new THREE.Mesh(lanternCapGeo, lanternCapMat);
    topCap.scale.setScalar(0.85);
    topCap.position.y = 1.05;
    lantern.add(topCap);

    const botCap = new THREE.Mesh(lanternCapGeo, lanternCapMat);
    botCap.scale.setScalar(0.85);
    botCap.position.y = -1.05;
    lantern.add(botCap);

    group.add(lantern);
    animatedMeshes.push({
      type: 'lantern',
      mesh: lantern,
      baseY: 11.2,
      amp: 0.8,
      speed: 1.85,
      phase: i * 1.57 + 2.1
    });
  }

  animatedMeshes.push({
    type: 'pulseMat',
    mat: lanternBodyMat,
    base: 1.3,
    amp: 0.35,
    speed: 3.1,
    phase: 1.2
  });
}

/**
 * Builds the vibrant below-arena vista (fluffy stylized cloud sea, molten lava pit,
 * cyber synth horizon grid, vaporwave sunset sun, or cosmic starfield & rings).
 */
function buildBelowVista(THREE, group, pal, animatedMeshes) {
  const rand = makeSeededRand(424242);

  if (pal.belowStyle === 'lava') {
    // Glowing molten lava caldera below
    const lavaMat = new THREE.MeshStandardMaterial({
      color: pal.belowPrimary,
      emissive: pal.belowPrimary,
      emissiveIntensity: 1.15,
      roughness: 0.4,
      metalness: 0.1
    });
    const lavaLake = new THREE.Mesh(new THREE.CircleGeometry(95, 36), lavaMat);
    lavaLake.rotation.x = -Math.PI / 2;
    lavaLake.position.y = -18;
    group.add(lavaLake);

    // Swirling bright magma rings on the lava surface
    const swirlMat = new THREE.MeshBasicMaterial({
      color: pal.belowSecondary,
      transparent: true,
      opacity: 0.5,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const swirlGroup = new THREE.Group();
    swirlGroup.position.y = -17.8;
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(18 + i * 16, 20.5 + i * 16, 36),
        swirlMat
      );
      ring.rotation.x = -Math.PI / 2;
      swirlGroup.add(ring);
    }
    group.add(swirlGroup);
    animatedMeshes.push({
      type: 'ringSpin',
      mesh: swirlGroup,
      speedY: 0.16,
      speedZ: 0
    });

    // Floating obsidian lava rocks
    const rockGeo = new THREE.DodecahedronGeometry(2.4, 0);
    const rockMat = new THREE.MeshStandardMaterial({
      color: pal.floaterColor,
      emissive: pal.floaterEmissive,
      emissiveIntensity: 0.45,
      roughness: 0.8,
      metalness: 0.15
    });
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12 + rand() * 0.3;
      const dist = 28 + rand() * 26;
      const y = -11 - rand() * 5;
      const rock = new THREE.Mesh(rockGeo, rockMat);
      rock.position.set(Math.cos(a) * dist, y, Math.sin(a) * dist);
      rock.scale.setScalar(0.75 + rand() * 0.9);
      group.add(rock);
      animatedMeshes.push({
        type: 'floater',
        mesh: rock,
        baseY: y,
        amp: 0.9,
        speed: 1.2 + rand() * 0.8,
        rotSpeed: 0.25 + rand() * 0.3,
        phase: rand() * Math.PI * 2
      });
    }
  } else if (pal.belowStyle === 'cyber') {
    // Neon synthwave concentric grid rings below
    const gridGroup = new THREE.Group();
    gridGroup.position.y = -16;

    const ringMatA = new THREE.MeshBasicMaterial({
      color: pal.belowPrimary,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const ringMatB = new THREE.MeshBasicMaterial({
      color: pal.belowSecondary,
      transparent: true,
      opacity: 0.36,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    for (let i = 0; i < 5; i++) {
      const rad = 16 + i * 11;
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(rad, rad + 0.55, 48),
        i % 2 === 0 ? ringMatA : ringMatB
      );
      ring.rotation.x = -Math.PI / 2;
      gridGroup.add(ring);
    }

    // Radial neon spokes
    const spokeGeo = new THREE.BoxGeometry(0.45, 0.08, 128);
    for (let i = 0; i < 8; i++) {
      const spoke = new THREE.Mesh(spokeGeo, i % 2 === 0 ? ringMatA : ringMatB);
      spoke.rotation.y = (i * Math.PI) / 8;
      gridGroup.add(spoke);
    }
    group.add(gridGroup);
    animatedMeshes.push({
      type: 'ringSpin',
      mesh: gridGroup,
      speedY: 0.14,
      speedZ: 0
    });

    // Floating neon holo cubes
    const cubeGeo = new THREE.BoxGeometry(2.2, 2.2, 2.2);
    const cubeMat = new THREE.MeshStandardMaterial({
      color: pal.floaterColor,
      emissive: pal.floaterEmissive,
      emissiveIntensity: 0.85,
      roughness: 0.2,
      metalness: 0.5
    });
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI * 2) / 10;
      const dist = 34 + (i % 3) * 8;
      const y = -8 + (i % 4) * 3.5;
      const cube = new THREE.Mesh(cubeGeo, cubeMat);
      cube.position.set(Math.cos(a) * dist, y, Math.sin(a) * dist);
      group.add(cube);
      animatedMeshes.push({
        type: 'floater',
        mesh: cube,
        baseY: y,
        amp: 1.1,
        speed: 1.5,
        rotSpeed: 0.65,
        phase: i * 0.9
      });
    }
  } else if (pal.belowStyle === 'cosmic') {
    // Giant tilted celestial halo rings below the arena
    const haloGroup = new THREE.Group();
    haloGroup.position.y = -14;

    const ringMatA = new THREE.MeshBasicMaterial({
      color: pal.belowPrimary,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const ringMatB = new THREE.MeshBasicMaterial({
      color: pal.belowSecondary,
      transparent: true,
      opacity: 0.38,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(32, 0.35, 10, 64), ringMatA);
    ring1.rotation.x = Math.PI / 2 + 0.14;
    haloGroup.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(44, 0.28, 10, 64), ringMatB);
    ring2.rotation.x = Math.PI / 2 - 0.18;
    haloGroup.add(ring2);

    group.add(haloGroup);
    animatedMeshes.push({
      type: 'ringSpin',
      mesh: haloGroup,
      speedY: 0.18,
      speedZ: 0
    });

    // Floating crystalline asteroids
    const gemGeo = new THREE.OctahedronGeometry(2.1, 0);
    const gemMat = new THREE.MeshStandardMaterial({
      color: pal.floaterColor,
      emissive: pal.floaterEmissive,
      emissiveIntensity: 0.65,
      roughness: 0.22,
      metalness: 0.38
    });
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12 + rand() * 0.25;
      const dist = 30 + rand() * 24;
      const y = -9 + rand() * 14;
      const gem = new THREE.Mesh(gemGeo, gemMat);
      gem.position.set(Math.cos(a) * dist, y, Math.sin(a) * dist);
      gem.scale.setScalar(0.65 + rand() * 0.75);
      group.add(gem);
      animatedMeshes.push({
        type: 'floater',
        mesh: gem,
        baseY: y,
        amp: 1.0,
        speed: 1.3 + rand() * 0.6,
        rotSpeed: 0.5,
        phase: rand() * Math.PI * 2
      });
    }
  } else {
    // Stylized fluffy arcade cloud sea below (classic, glacier, candy, desert, jungle, sunset)
    const puffGeo = new THREE.SphereGeometry(1, 10, 8);
    const cloudMatA = new THREE.MeshStandardMaterial({
      color: pal.belowPrimary,
      roughness: 0.85,
      metalness: 0.02
    });
    const cloudMatB = new THREE.MeshStandardMaterial({
      color: pal.belowSecondary,
      roughness: 0.85,
      metalness: 0.02
    });

    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI * 2) / 16 + (rand() - 0.5) * 0.25;
      const dist = 24 + rand() * 34;
      const y = -13 - rand() * 6;
      const cloud = new THREE.Group();
      cloud.position.set(Math.cos(a) * dist, y, Math.sin(a) * dist);

      const mat = i % 2 === 0 ? cloudMatA : cloudMatB;
      const centerPuff = new THREE.Mesh(puffGeo, mat);
      centerPuff.scale.set(4.8, 2.2, 3.6);
      cloud.add(centerPuff);

      const leftPuff = new THREE.Mesh(puffGeo, mat);
      leftPuff.position.set(-3.4, -0.4, 0.5);
      leftPuff.scale.set(3.2, 1.7, 2.6);
      cloud.add(leftPuff);

      const rightPuff = new THREE.Mesh(puffGeo, mat);
      rightPuff.position.set(3.4, -0.35, -0.4);
      rightPuff.scale.set(3.4, 1.8, 2.8);
      cloud.add(rightPuff);

      cloud.rotation.y = rand() * Math.PI * 2;
      group.add(cloud);

      animatedMeshes.push({
        type: 'floater',
        mesh: cloud,
        baseY: y,
        amp: 0.75,
        speed: 0.7 + rand() * 0.45,
        rotSpeed: 0.04,
        phase: rand() * Math.PI * 2
      });
    }

    // Bonus giant glowing retro sun disc on the horizon for 'sunset' theme
    if (pal.belowStyle === 'sunset') {
      const sunMat = new THREE.MeshBasicMaterial({
        color: 0xfde047,
        side: THREE.DoubleSide
      });
      const sunDisc = new THREE.Mesh(new THREE.CircleGeometry(18, 32), sunMat);
      sunDisc.position.set(0, 14, -72);
      group.add(sunDisc);

      const sunGlowMat = new THREE.MeshBasicMaterial({
        color: 0xf472b6,
        transparent: true,
        opacity: 0.32,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      const sunGlow = new THREE.Mesh(new THREE.CircleGeometry(24, 32), sunGlowMat);
      sunGlow.position.set(0, 14, -73);
      group.add(sunGlow);
    }
  }

  // Ambient floating sparkles / embers / star particles (single Points draw call)
  const particleCount = 260;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const palette = pal.starColors.map((hex) => new THREE.Color(hex));

  for (let i = 0; i < particleCount; i++) {
    const a = rand() * Math.PI * 2;
    const rad = 26 + rand() * 58;
    const y = -18 + rand() * 52;
    positions[i * 3] = Math.cos(a) * rad;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(a) * rad;

    const c = palette[Math.floor(rand() * palette.length)];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const pMat = new THREE.PointsMaterial({
    size: 0.72,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    sizeAttenuation: true,
    depthWrite: false
  });
  const starfield = new THREE.Points(pGeo, pMat);
  group.add(starfield);
  animatedMeshes.push({
    type: 'starfield',
    mesh: starfield,
    speedY: 0.035
  });
}

/**
 * Builds the 4 rotating glowing power-up orbs at `SUMO_MAP.orbs` ('heavy' and 'turbo').
 */
function buildPowerupOrbs(THREE, group, animatedMeshes) {
  const heavyCoreGeo = new THREE.OctahedronGeometry(0.78, 0);
  const turboCoreGeo = new THREE.IcosahedronGeometry(0.72, 0);
  const ringGeo = new THREE.TorusGeometry(1.12, 0.11, 10, 28);
  const padGeo = new THREE.RingGeometry(0.75, 1.15, 24);

  const heavyCoreMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xd97706,
    emissiveIntensity: 1.35,
    roughness: 0.18,
    metalness: 0.5
  });
  const heavyRingMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xdc2626,
    emissiveIntensity: 1.15,
    roughness: 0.22,
    metalness: 0.45
  });
  const heavyPadMat = new THREE.MeshBasicMaterial({
    color: 0xfbbf24,
    transparent: true,
    opacity: 0.55,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  const turboCoreMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x06b6d4,
    emissiveIntensity: 1.4,
    roughness: 0.16,
    metalness: 0.35
  });
  const turboRingMat = new THREE.MeshStandardMaterial({
    color: 0x4ade80,
    emissive: 0x10b981,
    emissiveIntensity: 1.2,
    roughness: 0.2,
    metalness: 0.35
  });
  const turboPadMat = new THREE.MeshBasicMaterial({
    color: 0x22d3ee,
    transparent: true,
    opacity: 0.55,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  for (let i = 0; i < SUMO_MAP.orbs.length; i++) {
    const orbDef = SUMO_MAP.orbs[i];
    const isHeavy = orbDef.type === 'heavy';

    const orbGroup = new THREE.Group();
    orbGroup.name = `sumoOrb_${orbDef.id}_${orbDef.type}`;
    orbGroup.position.set(orbDef.x, 0, orbDef.z);

    // Subtle ground beacon ring
    const pad = new THREE.Mesh(padGeo, isHeavy ? heavyPadMat : turboPadMat);
    pad.rotation.x = -Math.PI / 2;
    pad.position.y = 0.05;
    orbGroup.add(pad);

    // Floating spinning orb assembly
    const spinner = new THREE.Group();
    spinner.position.y = 1.45;

    const core = new THREE.Mesh(
      isHeavy ? heavyCoreGeo : turboCoreGeo,
      isHeavy ? heavyCoreMat : turboCoreMat
    );
    spinner.add(core);

    const ringA = new THREE.Mesh(ringGeo, isHeavy ? heavyRingMat : turboRingMat);
    ringA.rotation.x = Math.PI / 3;
    spinner.add(ringA);

    const ringB = new THREE.Mesh(ringGeo, isHeavy ? heavyCoreMat : turboCoreMat);
    ringB.scale.setScalar(0.84);
    ringB.rotation.y = Math.PI / 3;
    spinner.add(ringB);

    orbGroup.add(spinner);
    orbGroup.userData = {
      orbId: orbDef.id,
      orbType: orbDef.type
    };

    group.add(orbGroup);
    animatedMeshes.push({
      type: 'orb',
      orbId: orbDef.id,
      orbType: orbDef.type,
      mesh: orbGroup,
      spinner,
      core,
      ringA,
      ringB,
      pad,
      baseY: 1.45,
      phase: i * 1.57
    });
  }
}

/**
 * Builds the floating Sumo Dohyo arena into `group` for the given theme variant.
 *
 * @param {typeof import('three')} THREE
 * @param {import('three').Group} group
 * @param {{ theme?: string } | null} [variant=null]
 * @returns {{ ringMesh: import('three').Group, dangerRingMesh: import('three').Group, animatedMeshes: Array }}
 */
export function buildSumoWorld(THREE, group, variant = null) {
  const theme = variant?.theme || 'classic';
  const pal = SUMO_THEMES[theme] || SUMO_THEMES.classic;
  const animatedMeshes = [];

  const { ringMesh, dangerRingMesh } = buildDohyoPlatform(THREE, group, pal, animatedMeshes);
  buildSurroundingDojoProps(THREE, group, pal, animatedMeshes);
  buildBelowVista(THREE, group, pal, animatedMeshes);
  buildPowerupOrbs(THREE, group, animatedMeshes);

  return { ringMesh, dangerRingMesh, animatedMeshes };
}

/**
 * Smoothly scales `ringMesh` and `dangerRingMesh` to match `currentRadius`,
 * pulses the danger rim red when shrinking, and animates lanterns, orbs, and floating props.
 */
export function updateSumoWorld(
  ringMesh,
  dangerRingMesh,
  currentRadius,
  animatedMeshes,
  dt,
  timeSec
) {
  const t = typeof timeSec === 'number' && Number.isFinite(timeSec) ? timeSec : 0;
  const delta = typeof dt === 'number' && Number.isFinite(dt) ? Math.min(Math.max(dt, 0), 0.1) : 0.016;
  const lerpAlpha = 1 - Math.exp(-10 * delta);

  const safeRadius =
    typeof currentRadius === 'number' && Number.isFinite(currentRadius)
      ? Math.max(0.5, currentRadius)
      : SUMO_MAP.baseRadius;
  const targetScale = safeRadius / SUMO_MAP.baseRadius;

  // 1. Smoothly scale the main Dohyo platform in X and Z
  if (ringMesh && ringMesh.scale) {
    const curS = ringMesh.scale.x || 1;
    const nextS = curS + (targetScale - curS) * lerpAlpha;
    ringMesh.scale.set(nextS, 1, nextS);
  }

  // 2. Smoothly scale dangerRingMesh and pulse it fiery red as the ring shrinks
  if (dangerRingMesh && dangerRingMesh.scale) {
    const curDS = dangerRingMesh.scale.x || 1;
    const nextDS = curDS + (targetScale - curDS) * lerpAlpha;
    dangerRingMesh.scale.set(nextDS, 1, nextDS);

    const shrinkRange = Math.max(1, SUMO_MAP.baseRadius - SUMO_MAP.minRadius);
    const shrinkProgress = Math.max(
      0,
      Math.min(1, (SUMO_MAP.baseRadius - safeRadius) / shrinkRange)
    );
    const isShrinking = safeRadius < SUMO_MAP.baseRadius - 0.05;

    const ud = dangerRingMesh.userData;
    if (ud) {
      // Pulse faster & hotter as the arena gets smaller
      const pulseFreq = 4.2 + shrinkProgress * 7.8;
      const pulse01 = 0.5 + 0.5 * Math.sin(t * pulseFreq);
      const redBlend = isShrinking ? 0.45 + 0.55 * Math.max(shrinkProgress, pulse01) : 0;

      if (ud.rimMat && ud.baseColor && ud.dangerColor) {
        ud.rimMat.color.copy(ud.baseColor).lerp(ud.dangerColor, redBlend);
        ud.rimMat.emissive.copy(ud.baseEmissive).lerp(ud.dangerEmissive, redBlend);
        ud.rimMat.emissiveIntensity = isShrinking
          ? 1.1 + pulse01 * (1.2 + shrinkProgress * 1.1)
          : 0.85 + Math.sin(t * 2.8) * 0.2;
      }

      if (ud.haloMat && ud.baseColor && ud.dangerColor) {
        ud.haloMat.color.copy(ud.baseColor).lerp(ud.dangerColor, redBlend);
        ud.haloMat.opacity = isShrinking
          ? 0.24 + pulse01 * (0.34 + shrinkProgress * 0.24)
          : 0.2 + Math.sin(t * 2.5) * 0.06;
      }

      if (ud.haloRing) {
        const breath = isShrinking ? 1 + pulse01 * 0.035 : 1 + Math.sin(t * 2.5) * 0.012;
        ud.haloRing.scale.set(breath, breath, 1);
      }

      if (ud.beaconMat && ud.baseEmissive && ud.dangerEmissive) {
        ud.beaconMat.emissive.copy(ud.baseEmissive).lerp(ud.dangerEmissive, redBlend);
        ud.beaconMat.emissiveIntensity = isShrinking ? 1.2 + pulse01 * 1.4 : 0.9;
      }

      if (ud.beaconGroup) {
        ud.beaconGroup.rotation.y = t * (0.32 + shrinkProgress * 0.65);
      }
    }
  }

  // 3. Animate power-up orbs, floating dojo lanterns, clouds/islands, and particles
  if (!Array.isArray(animatedMeshes)) return;

  for (let i = 0; i < animatedMeshes.length; i++) {
    const item = animatedMeshes[i];
    if (!item) continue;

    switch (item.type) {
      case 'orb': {
        if (item.spinner) {
          item.spinner.position.y = item.baseY + Math.sin(t * 3.2 + item.phase) * 0.28;
        }
        if (item.core) {
          item.core.rotation.y = t * 1.9 + item.phase;
          item.core.rotation.x = t * 1.15;
        }
        if (item.ringA) {
          item.ringA.rotation.z = t * 2.4 + item.phase;
          item.ringA.rotation.x = Math.PI / 3 + Math.sin(t * 1.6 + item.phase) * 0.35;
        }
        if (item.ringB) {
          item.ringB.rotation.x = -t * 2.1 + item.phase;
          item.ringB.rotation.y = t * 1.5;
        }
        if (item.pad) {
          const padScale = 1 + Math.sin(t * 3.8 + item.phase) * 0.09;
          item.pad.scale.set(padScale, padScale, 1);
        }
        break;
      }
      case 'lantern': {
        if (!item.mesh) break;
        item.mesh.position.y = item.baseY + Math.sin(t * item.speed + item.phase) * item.amp;
        item.mesh.rotation.z = Math.sin(t * 1.4 + item.phase) * 0.1;
        item.mesh.rotation.x = Math.cos(t * 1.1 + item.phase) * 0.07;
        item.mesh.rotation.y = t * 0.35 + item.phase;
        break;
      }
      case 'floater': {
        if (!item.mesh) break;
        item.mesh.position.y = item.baseY + Math.sin(t * item.speed + item.phase) * item.amp;
        if (item.rotSpeed) {
          item.mesh.rotation.y += item.rotSpeed * delta;
        }
        break;
      }
      case 'ringSpin': {
        if (!item.mesh) break;
        if (item.speedY) item.mesh.rotation.y = t * item.speedY;
        if (item.speedZ) item.mesh.rotation.z = t * item.speedZ;
        break;
      }
      case 'starfield': {
        if (item.mesh) {
          item.mesh.rotation.y = t * (item.speedY || 0.035);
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
