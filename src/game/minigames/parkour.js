// Sky Parkour Rush — Self-contained 3D obstacle course builder & animator

export const PARKOUR_TUNING = {
  moveSpeed: 11.6,
  boostMult: 1.4,
  jumpVelocity: 14.2,
  gravity: 33,
  coyoteTime: 0.14
};

// 5 floating glowing mid-air Speed Boost Rings placed over key jumps
export const PARKOUR_RINGS = [
  { id: 0, x: 0, y: 2.8, z: -13, r: 2.4 },
  { id: 1, x: 0, y: 4.5, z: -46, r: 2.4 },
  { id: 2, x: 0, y: 5.5, z: -74, r: 2.4 },
  { id: 3, x: 0, y: 11.5, z: -96, r: 2.6 },
  { id: 4, x: 0, y: 12.8, z: -123, r: 2.4 }
];

// Helper: create a 3D multi-pointed star group using two crossed octahedra
function createStarMesh(THREE, geo, mat) {
  const star = new THREE.Group();
  const a = new THREE.Mesh(geo, mat);
  const b = new THREE.Mesh(geo, mat);
  b.rotation.y = Math.PI / 4;
  b.rotation.z = Math.PI / 4;
  star.add(a, b);
  return star;
}

// Helper: build an upward chevron arrow mesh for jump pads
function createUpChevron(THREE, barGeo, mat) {
  const chevron = new THREE.Group();
  const left = new THREE.Mesh(barGeo, mat);
  left.position.set(-0.34, 0, 0);
  left.rotation.z = Math.PI / 4;
  const right = new THREE.Mesh(barGeo, mat);
  right.position.set(0.34, 0, 0);
  right.rotation.z = -Math.PI / 4;
  chevron.add(left, right);
  return chevron;
}

// Helper: build a royal 3D golden crown for the finish summit
function createGoldenCrown(THREE, materials) {
  const crown = new THREE.Group();

  // Base crown band
  const band = new THREE.Mesh(
    new THREE.CylinderGeometry(1.55, 1.32, 0.85, 16),
    materials.crownGold
  );
  crown.add(band);

  // Lower decorative rim
  const lowerRim = new THREE.Mesh(
    new THREE.TorusGeometry(1.36, 0.16, 10, 20),
    materials.crownTrim
  );
  lowerRim.rotation.x = Math.PI / 2;
  lowerRim.position.y = -0.38;
  crown.add(lowerRim);

  // Inner velvet cushion cap
  const cushion = new THREE.Mesh(
    new THREE.SphereGeometry(1.18, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2),
    materials.crownVelvet
  );
  cushion.scale.set(1, 0.55, 1);
  cushion.position.y = 0.25;
  crown.add(cushion);

  // 6 crown points with glowing gems
  const spikeGeo = new THREE.ConeGeometry(0.36, 1.05, 6);
  const pearlGeo = new THREE.SphereGeometry(0.19, 10, 8);
  const gemGeo = new THREE.OctahedronGeometry(0.24, 0);
  const numSpikes = 6;

  for (let i = 0; i < numSpikes; i++) {
    const angle = (i / numSpikes) * Math.PI * 2;
    const rx = Math.cos(angle) * 1.38;
    const rz = Math.sin(angle) * 1.38;

    const spike = new THREE.Mesh(spikeGeo, materials.crownGold);
    spike.position.set(rx, 0.85, rz);
    crown.add(spike);

    const pearl = new THREE.Mesh(pearlGeo, materials.crownPearl);
    pearl.position.set(rx, 1.44, rz);
    crown.add(pearl);

    // Alternating front/side band jewels
    const gem = new THREE.Mesh(
      gemGeo,
      i % 2 === 0 ? materials.gemRuby : materials.gemEmerald
    );
    gem.position.set(Math.cos(angle) * 1.5, 0, Math.sin(angle) * 1.5);
    gem.rotation.y = -angle;
    crown.add(gem);
  }

  return crown;
}

// 10 visually distinct Sky Parkour visual themes (60/120fps iPad-friendly)
export const PARKOUR_THEMES = {
  classic: {
    useMapColors: true,
    platforms: [0x38bdf8, 0xf472b6, 0xfacc15, 0x34d399, 0xa855f7, 0xfb923c],
    platformRoughness: 0.32,
    platformMetalness: 0.08,
    platformEmissive: 0x000000,
    platformEmissiveIntensity: 0,
    undersideTrim: 0xf8fafc,
    undersideTrimEmissive: 0xe0f2fe,
    undersideTrimIntensity: 0.22,
    undersideBlock: 0xe0e7ff,
    undersideBlockEmissive: 0xc7d2fe,
    topStripe: 0xffffff,
    railColor: 0xe0f2fe,
    sweeperHub: 0x1e293b,
    sweeperHazard: 0xfacc15,
    sweeperHazardEmissive: 0xeab308,
    sweeperBar: 0xff2e54,
    sweeperBarEmissive: 0xef4444,
    sweeperCap: 0xfda4af,
    cloudTop: 0xffffff,
    cloudTopEmissive: 0xf0f9ff,
    cloudBase: 0xdbeafe,
    cloudBaseEmissive: 0xbfdbfe,
    boostOuter: 0x22d3ee,
    boostOuterEmissive: 0x06b6d4,
    boostInner: 0xfde047,
    boostInnerEmissive: 0xf59e0b,
    boostPortal: 0x67e8f9,
    islandGrass: 0x22c55e,
    islandRock: 0xcbd5e1,
    islandRockEmissive: 0x94a3b8,
    balloonPalettes: [
      [0xf43f5e, 0xfef08a, 0x38bdf8],
      [0x38bdf8, 0xffffff, 0xf97316],
      [0xa855f7, 0xf472b6, 0xfde047],
      [0x10b981, 0xfde047, 0xffffff],
      [0xf97316, 0xfef08a, 0xf43f5e]
    ],
    windmillAccents: [
      [0x38bdf8, 0xf43f5e],
      [0xfde047, 0x8b5cf6],
      [0xf472b6, 0x10b981]
    ]
  },
  volcano: {
    useMapColors: false,
    platforms: [0x29181a, 0x451a13, 0x7c2d12, 0xb91c1c, 0x3b1815, 0x9a3412],
    startColor: 0x451a13,
    finishColor: 0xf59e0b,
    platformRoughness: 0.58,
    platformMetalness: 0.18,
    platformEmissive: 0x7f1d1d,
    platformEmissiveIntensity: 0.35,
    undersideTrim: 0xf97316,
    undersideTrimEmissive: 0xea580c,
    undersideTrimIntensity: 0.9,
    undersideBlock: 0x1c1917,
    undersideBlockEmissive: 0x7c2d12,
    topStripe: 0xfde047,
    railColor: 0xfb923c,
    sweeperHub: 0x1c1917,
    sweeperHazard: 0xfde047,
    sweeperHazardEmissive: 0xf59e0b,
    sweeperBar: 0xff5500,
    sweeperBarEmissive: 0xea580c,
    sweeperCap: 0xfef08a,
    cloudTop: 0x57534e,
    cloudTopEmissive: 0x9a3412,
    cloudBase: 0x292524,
    cloudBaseEmissive: 0x7c2d12,
    boostOuter: 0xf97316,
    boostOuterEmissive: 0xea580c,
    boostInner: 0xfef08a,
    boostInnerEmissive: 0xf59e0b,
    boostPortal: 0xfb923c,
    islandGrass: 0x44403c,
    islandRock: 0x1c1917,
    islandRockEmissive: 0x9a3412,
    balloonPalettes: [
      [0xdc2626, 0xfde047, 0xf97316],
      [0xf97316, 0x1c1917, 0xfef08a],
      [0xb91c1c, 0xfb923c, 0xfacc15],
      [0xea580c, 0xfef08a, 0x991b1b],
      [0x991b1b, 0xf97316, 0xfde047]
    ],
    windmillAccents: [
      [0xf97316, 0x991b1b],
      [0xfde047, 0xdc2626],
      [0xfb923c, 0x7c2d12]
    ]
  },
  glacier: {
    useMapColors: false,
    platforms: [0xbae6fd, 0x7dd3fc, 0x38bdf8, 0xe0f2fe, 0x67e8f9, 0x0ea5e9],
    startColor: 0xe0f2fe,
    finishColor: 0x38bdf8,
    platformRoughness: 0.16,
    platformMetalness: 0.25,
    platformEmissive: 0x0369a1,
    platformEmissiveIntensity: 0.22,
    undersideTrim: 0xffffff,
    undersideTrimEmissive: 0xbae6fd,
    undersideTrimIntensity: 0.55,
    undersideBlock: 0x0284c7,
    undersideBlockEmissive: 0x0c4a6e,
    topStripe: 0xffffff,
    railColor: 0xa5f3fc,
    sweeperHub: 0x0c4a6e,
    sweeperHazard: 0xe0f2fe,
    sweeperHazardEmissive: 0x7dd3fc,
    sweeperBar: 0x38bdf8,
    sweeperBarEmissive: 0x0284c7,
    sweeperCap: 0xffffff,
    cloudTop: 0xf0f9ff,
    cloudTopEmissive: 0xbae6fd,
    cloudBase: 0xbae6fd,
    cloudBaseEmissive: 0x7dd3fc,
    boostOuter: 0x67e8f9,
    boostOuterEmissive: 0x06b6d4,
    boostInner: 0xffffff,
    boostInnerEmissive: 0xbae6fd,
    boostPortal: 0xa5f3fc,
    islandGrass: 0xe0f2fe,
    islandRock: 0x7dd3fc,
    islandRockEmissive: 0x0284c7,
    balloonPalettes: [
      [0x38bdf8, 0xffffff, 0x0284c7],
      [0xe0f2fe, 0x0ea5e9, 0x67e8f9],
      [0x67e8f9, 0xffffff, 0x0369a1],
      [0x0ea5e9, 0xbae6fd, 0xffffff],
      [0x7dd3fc, 0xffffff, 0x38bdf8]
    ],
    windmillAccents: [
      [0x67e8f9, 0x0284c7],
      [0xe0f2fe, 0x0ea5e9],
      [0x38bdf8, 0x0369a1]
    ]
  },
  cyber: {
    useMapColors: false,
    platforms: [0x111827, 0x1e1b4b, 0x0f172a, 0x2e1065, 0x172554, 0x1e1b4b],
    startColor: 0x0f172a,
    finishColor: 0x2e1065,
    platformRoughness: 0.28,
    platformMetalness: 0.55,
    platformEmissive: 0x1e1b4b,
    platformEmissiveIntensity: 0.35,
    undersideTrim: 0x22d3ee,
    undersideTrimEmissive: 0x06b6d4,
    undersideTrimIntensity: 1.05,
    undersideBlock: 0xec4899,
    undersideBlockEmissive: 0xdb2777,
    topStripe: 0x22d3ee,
    railColor: 0xf472b6,
    sweeperHub: 0x090d16,
    sweeperHazard: 0x22d3ee,
    sweeperHazardEmissive: 0x06b6d4,
    sweeperBar: 0xec4899,
    sweeperBarEmissive: 0xdb2777,
    sweeperCap: 0x22d3ee,
    cloudTop: 0x312e81,
    cloudTopEmissive: 0x4c1d95,
    cloudBase: 0x1e1b4b,
    cloudBaseEmissive: 0x701a75,
    boostOuter: 0xec4899,
    boostOuterEmissive: 0xdb2777,
    boostInner: 0x22d3ee,
    boostInnerEmissive: 0x06b6d4,
    boostPortal: 0xf472b6,
    islandGrass: 0x1e1b4b,
    islandRock: 0x0f172a,
    islandRockEmissive: 0x06b6d4,
    balloonPalettes: [
      [0xec4899, 0x22d3ee, 0x0f172a],
      [0x22d3ee, 0xa855f7, 0xec4899],
      [0xa855f7, 0xf472b6, 0x22d3ee],
      [0x06b6d4, 0xfde047, 0xec4899],
      [0xf43f5e, 0x22d3ee, 0xa855f7]
    ],
    windmillAccents: [
      [0x22d3ee, 0xec4899],
      [0xf472b6, 0xa855f7],
      [0x38bdf8, 0xf43f5e]
    ]
  },
  candy: {
    useMapColors: false,
    platforms: [0xf9a8d4, 0x86efac, 0xfef08a, 0xc4b5fd, 0xfda4af, 0x99f6e4],
    startColor: 0xfbcfe8,
    finishColor: 0xfef08a,
    platformRoughness: 0.45,
    platformMetalness: 0.02,
    platformEmissive: 0x4a044e,
    platformEmissiveIntensity: 0.05,
    undersideTrim: 0xfffbeb,
    undersideTrimEmissive: 0xfef3c7,
    undersideTrimIntensity: 0.3,
    undersideBlock: 0xfbcfe8,
    undersideBlockEmissive: 0xf9a8d4,
    topStripe: 0xffffff,
    railColor: 0xf9a8d4,
    sweeperHub: 0xf472b6,
    sweeperHazard: 0xffffff,
    sweeperHazardEmissive: 0xfef3c7,
    sweeperBar: 0xf43f5e,
    sweeperBarEmissive: 0xe11d48,
    sweeperCap: 0xfffbeb,
    cloudTop: 0xfff1f2,
    cloudTopEmissive: 0xfce7f3,
    cloudBase: 0xfbcfe8,
    cloudBaseEmissive: 0xf9a8d4,
    boostOuter: 0xf472b6,
    boostOuterEmissive: 0xec4899,
    boostInner: 0xfef08a,
    boostInnerEmissive: 0xfacc15,
    boostPortal: 0xfbcfe8,
    islandGrass: 0x86efac,
    islandRock: 0xfde68a,
    islandRockEmissive: 0xfcd34d,
    balloonPalettes: [
      [0xf9a8d4, 0xffffff, 0x86efac],
      [0x86efac, 0xfef08a, 0xf472b6],
      [0xfef08a, 0xfbcfe8, 0xc4b5fd],
      [0xc4b5fd, 0xffffff, 0xfda4af],
      [0xfda4af, 0x99f6e4, 0xfef08a]
    ],
    windmillAccents: [
      [0xf9a8d4, 0x86efac],
      [0xfef08a, 0xf472b6],
      [0x99f6e4, 0xc4b5fd]
    ]
  },
  moon: {
    useMapColors: false,
    platforms: [0x94a3b8, 0x64748b, 0xcbd5e1, 0x475569, 0x94a3b8, 0x818cf8],
    startColor: 0xcbd5e1,
    finishColor: 0xe2e8f0,
    platformRoughness: 0.78,
    platformMetalness: 0.14,
    platformEmissive: 0x1e293b,
    platformEmissiveIntensity: 0.16,
    undersideTrim: 0xe2e8f0,
    undersideTrimEmissive: 0x94a3b8,
    undersideTrimIntensity: 0.35,
    undersideBlock: 0x334155,
    undersideBlockEmissive: 0x1e293b,
    topStripe: 0xa5b4fc,
    railColor: 0xcbd5e1,
    sweeperHub: 0x1e293b,
    sweeperHazard: 0xcbd5e1,
    sweeperHazardEmissive: 0x94a3b8,
    sweeperBar: 0x818cf8,
    sweeperBarEmissive: 0x6366f1,
    sweeperCap: 0xe0e7ff,
    cloudTop: 0xe2e8f0,
    cloudTopEmissive: 0x94a3b8,
    cloudBase: 0x64748b,
    cloudBaseEmissive: 0x475569,
    boostOuter: 0x818cf8,
    boostOuterEmissive: 0x6366f1,
    boostInner: 0xe2e8f0,
    boostInnerEmissive: 0xcbd5e1,
    boostPortal: 0xa5b4fc,
    islandGrass: 0x94a3b8,
    islandRock: 0x475569,
    islandRockEmissive: 0x334155,
    balloonPalettes: [
      [0xe2e8f0, 0x818cf8, 0x38bdf8],
      [0x94a3b8, 0xffffff, 0xa855f7],
      [0x818cf8, 0xe2e8f0, 0x6366f1],
      [0xcbd5e1, 0x38bdf8, 0x64748b],
      [0x6366f1, 0xffffff, 0x94a3b8]
    ],
    windmillAccents: [
      [0xe2e8f0, 0x6366f1],
      [0xa5b4fc, 0x475569],
      [0x38bdf8, 0x818cf8]
    ]
  },
  desert: {
    useMapColors: false,
    platforms: [0xd97706, 0xf59e0b, 0xb45309, 0xfbbf24, 0xc2410c, 0xeab308],
    startColor: 0xfbbf24,
    finishColor: 0xfde047,
    platformRoughness: 0.72,
    platformMetalness: 0.08,
    platformEmissive: 0x451a03,
    platformEmissiveIntensity: 0.14,
    undersideTrim: 0xfef3c7,
    undersideTrimEmissive: 0xf59e0b,
    undersideTrimIntensity: 0.35,
    undersideBlock: 0x92400e,
    undersideBlockEmissive: 0x78350f,
    topStripe: 0x2dd4bf,
    railColor: 0xfde68a,
    sweeperHub: 0x78350f,
    sweeperHazard: 0xfde047,
    sweeperHazardEmissive: 0xf59e0b,
    sweeperBar: 0xea580c,
    sweeperBarEmissive: 0xc2410c,
    sweeperCap: 0x2dd4bf,
    cloudTop: 0xfef3c7,
    cloudTopEmissive: 0xfde68a,
    cloudBase: 0xfcd34d,
    cloudBaseEmissive: 0xd97706,
    boostOuter: 0x2dd4bf,
    boostOuterEmissive: 0x14b8a6,
    boostInner: 0xfde047,
    boostInnerEmissive: 0xf59e0b,
    boostPortal: 0x5eead4,
    islandGrass: 0xf59e0b,
    islandRock: 0xb45309,
    islandRockEmissive: 0x78350f,
    balloonPalettes: [
      [0xd97706, 0xfef3c7, 0x2dd4bf],
      [0xc2410c, 0xfde047, 0xf59e0b],
      [0x2dd4bf, 0xfef3c7, 0xb45309],
      [0xf59e0b, 0x9a3412, 0xfde047],
      [0xb45309, 0x2dd4bf, 0xfef3c7]
    ],
    windmillAccents: [
      [0xfef3c7, 0xc2410c],
      [0x2dd4bf, 0xd97706],
      [0xfde047, 0xb45309]
    ]
  },
  rainbow: {
    useMapColors: false,
    platforms: [0xef4444, 0xf97316, 0xfacc15, 0x22c55e, 0x38bdf8, 0x6366f1, 0xa855f7],
    startColor: 0x38bdf8,
    finishColor: 0xfde047,
    platformRoughness: 0.24,
    platformMetalness: 0.16,
    platformEmissive: 0x1e1b4b,
    platformEmissiveIntensity: 0.14,
    undersideTrim: 0xffffff,
    undersideTrimEmissive: 0xfef9c3,
    undersideTrimIntensity: 0.5,
    undersideBlock: 0xe0e7ff,
    undersideBlockEmissive: 0xc084fc,
    topStripe: 0xffffff,
    railColor: 0xfef08a,
    sweeperHub: 0x312e81,
    sweeperHazard: 0xfde047,
    sweeperHazardEmissive: 0xfacc15,
    sweeperBar: 0xf43f5e,
    sweeperBarEmissive: 0xec4899,
    sweeperCap: 0x38bdf8,
    cloudTop: 0xffffff,
    cloudTopEmissive: 0xf5d0fe,
    cloudBase: 0xe0f2fe,
    cloudBaseEmissive: 0xc4b5fd,
    boostOuter: 0x38bdf8,
    boostOuterEmissive: 0x0ea5e9,
    boostInner: 0xfde047,
    boostInnerEmissive: 0xf59e0b,
    boostPortal: 0xe879f9,
    islandGrass: 0x4ade80,
    islandRock: 0xe0e7ff,
    islandRockEmissive: 0xa855f7,
    balloonPalettes: [
      [0xef4444, 0xfacc15, 0x38bdf8],
      [0xf97316, 0x22c55e, 0xa855f7],
      [0xfacc15, 0x38bdf8, 0xf43f5e],
      [0x22c55e, 0xa855f7, 0xf97316],
      [0x6366f1, 0xf472b6, 0xfde047]
    ],
    windmillAccents: [
      [0xef4444, 0x38bdf8],
      [0xfacc15, 0xa855f7],
      [0x22c55e, 0xf97316]
    ]
  },
  gauntlet: {
    useMapColors: false,
    platforms: [0x991b1b, 0x1f2937, 0xb91c1c, 0x7f1d1d, 0x374151, 0xdc2626],
    startColor: 0x1f2937,
    finishColor: 0xfbbf24,
    platformRoughness: 0.36,
    platformMetalness: 0.4,
    platformEmissive: 0x450a0a,
    platformEmissiveIntensity: 0.3,
    undersideTrim: 0xfbbf24,
    undersideTrimEmissive: 0xd97706,
    undersideTrimIntensity: 0.75,
    undersideBlock: 0x450a0a,
    undersideBlockEmissive: 0x7f1d1d,
    topStripe: 0xfbbf24,
    railColor: 0xf87171,
    sweeperHub: 0x111827,
    sweeperHazard: 0xfbbf24,
    sweeperHazardEmissive: 0xd97706,
    sweeperBar: 0xef4444,
    sweeperBarEmissive: 0xdc2626,
    sweeperCap: 0xfde047,
    cloudTop: 0x450a0a,
    cloudTopEmissive: 0x7f1d1d,
    cloudBase: 0x1f2937,
    cloudBaseEmissive: 0x450a0a,
    boostOuter: 0xfbbf24,
    boostOuterEmissive: 0xd97706,
    boostInner: 0xef4444,
    boostInnerEmissive: 0xdc2626,
    boostPortal: 0xfca5a5,
    islandGrass: 0x7f1d1d,
    islandRock: 0x1f2937,
    islandRockEmissive: 0x450a0a,
    balloonPalettes: [
      [0xdc2626, 0xfbbf24, 0x111827],
      [0x991b1b, 0xfde047, 0xef4444],
      [0x1f2937, 0xdc2626, 0xfbbf24],
      [0xb91c1c, 0xfef08a, 0x1f2937],
      [0xfbbf24, 0x991b1b, 0x111827]
    ],
    windmillAccents: [
      [0xfbbf24, 0x991b1b],
      [0xef4444, 0x1f2937],
      [0xfde047, 0xb91c1c]
    ]
  },
  summit: {
    useMapColors: false,
    platforms: [0x1d4ed8, 0x2563eb, 0x0284c7, 0x3b82f6, 0x1e40af, 0x0ea5e9],
    startColor: 0x1e40af,
    finishColor: 0xfbbf24,
    platformRoughness: 0.24,
    platformMetalness: 0.32,
    platformEmissive: 0x1e3a8a,
    platformEmissiveIntensity: 0.25,
    undersideTrim: 0xfbbf24,
    undersideTrimEmissive: 0xf59e0b,
    undersideTrimIntensity: 0.85,
    undersideBlock: 0xe0f2fe,
    undersideBlockEmissive: 0x93c5fd,
    topStripe: 0xfde047,
    railColor: 0xfde047,
    sweeperHub: 0x1e3a8a,
    sweeperHazard: 0xfde047,
    sweeperHazardEmissive: 0xf59e0b,
    sweeperBar: 0xf59e0b,
    sweeperBarEmissive: 0xd97706,
    sweeperCap: 0xfef9c3,
    cloudTop: 0xfefce8,
    cloudTopEmissive: 0xfef3c7,
    cloudBase: 0xdbeafe,
    cloudBaseEmissive: 0x93c5fd,
    boostOuter: 0xfbbf24,
    boostOuterEmissive: 0xf59e0b,
    boostInner: 0x38bdf8,
    boostInnerEmissive: 0x0284c7,
    boostPortal: 0xfef08a,
    islandGrass: 0x38bdf8,
    islandRock: 0xfefce8,
    islandRockEmissive: 0x93c5fd,
    balloonPalettes: [
      [0x1d4ed8, 0xfbbf24, 0xffffff],
      [0xfbbf24, 0x2563eb, 0xfef9c3],
      [0x0284c7, 0xfde047, 0xe0f2fe],
      [0x1e40af, 0xffffff, 0xf59e0b],
      [0x3b82f6, 0xfef08a, 0x1d4ed8]
    ],
    windmillAccents: [
      [0xfde047, 0x1d4ed8],
      [0x38bdf8, 0xf59e0b],
      [0xfef9c3, 0x2563eb]
    ]
  }
};

/**
 * Builds the vibrant 3D Sky Parkour Rush obstacle course into `group`.
 * Supports 10 distinct course themes via `variant?.theme` while staying locked at 60/120fps on iPads.
 * @param {object} THREE - Three.js module namespace
 * @param {THREE.Group} group - Parent Three.js group to populate
 * @param {object} PARKOUR_MAP - Parkour course definition from maps.js
 * @param {object|null} [variant=null] - Optional course variant containing `{ theme }`
 * @returns {{ dynamicMeshes: Array, sweeperMeshes: Array, jumpPadMeshes: Array, animatedMeshes: Array }}
 */
export function buildParkourWorld(THREE, group, PARKOUR_MAP, variant = null) {
  const theme = variant?.theme || 'classic';
  const themeCfg = PARKOUR_THEMES[theme] || PARKOUR_THEMES.classic;

  const dynamicMeshes = [];
  const sweeperMeshes = [];
  const jumpPadMeshes = [];
  const animatedMeshes = [];

  // --- Shared Materials (optimized for mobile/iPad 60/120fps) ---
  const materials = {
    undersideWhite: new THREE.MeshStandardMaterial({
      color: themeCfg.undersideTrim,
      emissive: themeCfg.undersideTrimEmissive,
      emissiveIntensity: themeCfg.undersideTrimIntensity,
      roughness: 0.35,
      metalness: 0.08
    }),
    undersidePastel: new THREE.MeshStandardMaterial({
      color: themeCfg.undersideBlock,
      emissive: themeCfg.undersideBlockEmissive,
      emissiveIntensity: 0.22,
      roughness: 0.45
    }),
    topStripe: new THREE.MeshStandardMaterial({
      color: themeCfg.topStripe,
      emissive: themeCfg.topStripe,
      emissiveIntensity: 0.35,
      roughness: 0.3
    }),
    railMat: new THREE.MeshBasicMaterial({
      color: themeCfg.railColor,
      transparent: true,
      opacity: 0.5
    }),
    // Checkpoint emerald gate materials
    cpBase: new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      roughness: 0.4,
      metalness: 0.15
    }),
    cpEmerald: new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.65,
      roughness: 0.25
    }),
    cpGlow: new THREE.MeshStandardMaterial({
      color: 0x6ee7b7,
      emissive: 0x34d399,
      emissiveIntensity: 1.0,
      roughness: 0.2
    }),
    cpFlag: new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 0.75,
      roughness: 0.3,
      side: THREE.DoubleSide
    }),
    cpFlagTip: new THREE.MeshStandardMaterial({
      color: 0xa7f3d0,
      emissive: 0x34d399,
      emissiveIntensity: 0.9,
      roughness: 0.25,
      side: THREE.DoubleSide
    }),
    // Jump pad materials
    padBase: new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.5,
      metalness: 0.3
    }),
    padCushion: new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.85,
      roughness: 0.25
    }),
    padRing: new THREE.MeshStandardMaterial({
      color: 0xfb923c,
      emissive: 0xf97316,
      emissiveIntensity: 1.1,
      roughness: 0.2
    }),
    padArrow: new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.92
    }),
    // Sweeper materials (themed per course)
    sweeperHubDark: new THREE.MeshStandardMaterial({
      color: themeCfg.sweeperHub,
      roughness: 0.4,
      metalness: 0.4
    }),
    sweeperWarningYellow: new THREE.MeshStandardMaterial({
      color: themeCfg.sweeperHazard,
      emissive: themeCfg.sweeperHazardEmissive,
      emissiveIntensity: 0.65,
      roughness: 0.3
    }),
    sweeperRedNeon: new THREE.MeshStandardMaterial({
      color: themeCfg.sweeperBar,
      emissive: themeCfg.sweeperBarEmissive,
      emissiveIntensity: 1.15,
      roughness: 0.2
    }),
    sweeperCap: new THREE.MeshStandardMaterial({
      color: themeCfg.sweeperCap,
      emissive: themeCfg.sweeperBarEmissive,
      emissiveIntensity: 1.0,
      roughness: 0.2
    }),
    // Finish summit materials
    crownGold: new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.75,
      metalness: 0.7,
      roughness: 0.18
    }),
    crownTrim: new THREE.MeshStandardMaterial({
      color: 0xfef9c3,
      emissive: 0xfbbf24,
      emissiveIntensity: 0.85,
      metalness: 0.5,
      roughness: 0.2
    }),
    crownVelvet: new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      emissive: 0x9f1239,
      emissiveIntensity: 0.35,
      roughness: 0.7
    }),
    crownPearl: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xfef08a,
      emissiveIntensity: 0.9,
      roughness: 0.15
    }),
    gemRuby: new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.95,
      roughness: 0.15
    }),
    gemEmerald: new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.95,
      roughness: 0.15
    }),
    pillarMarble: new THREE.MeshStandardMaterial({
      color: 0xfefce8,
      roughness: 0.35,
      metalness: 0.1
    }),
    starGold: new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfbbf24,
      emissiveIntensity: 1.0,
      roughness: 0.2
    }),
    starPink: new THREE.MeshStandardMaterial({
      color: 0xfbcfe8,
      emissive: 0xf472b6,
      emissiveIntensity: 0.85,
      roughness: 0.2
    }),
    starCyan: new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.85,
      roughness: 0.2
    }),
    // Cloud materials (themed per course)
    cloudTop: new THREE.MeshStandardMaterial({
      color: themeCfg.cloudTop,
      emissive: themeCfg.cloudTopEmissive,
      emissiveIntensity: 0.24,
      roughness: 0.92,
      transparent: true,
      opacity: 0.9
    }),
    cloudBase: new THREE.MeshStandardMaterial({
      color: themeCfg.cloudBase,
      emissive: themeCfg.cloudBaseEmissive,
      emissiveIntensity: 0.18,
      roughness: 0.95,
      transparent: true,
      opacity: 0.82
    }),
    // Speed Boost Ring materials (themed per course)
    boostRingOuter: new THREE.MeshStandardMaterial({
      color: themeCfg.boostOuter,
      emissive: themeCfg.boostOuterEmissive,
      emissiveIntensity: 1.05,
      roughness: 0.18,
      metalness: 0.25
    }),
    boostRingInner: new THREE.MeshStandardMaterial({
      color: themeCfg.boostInner,
      emissive: themeCfg.boostInnerEmissive,
      emissiveIntensity: 1.1,
      roughness: 0.2,
      metalness: 0.35
    }),
    boostRingPortal: new THREE.MeshBasicMaterial({
      color: themeCfg.boostPortal,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide
    }),
    // Scenic sky landmark materials (balloons & windmills)
    balloonBasket: new THREE.MeshStandardMaterial({
      color: 0xb45309,
      roughness: 0.85,
      metalness: 0.05
    }),
    balloonRope: new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      roughness: 0.7
    }),
    balloonBurner: new THREE.MeshBasicMaterial({
      color: 0xfef08a
    }),
    islandGrass: new THREE.MeshStandardMaterial({
      color: themeCfg.islandGrass,
      roughness: 0.65,
      metalness: 0.04
    }),
    islandRock: new THREE.MeshStandardMaterial({
      color: themeCfg.islandRock,
      emissive: themeCfg.islandRockEmissive,
      emissiveIntensity: 0.14,
      roughness: 0.8
    }),
    windmillWood: new THREE.MeshStandardMaterial({
      color: 0x92400e,
      roughness: 0.75
    }),
    windmillWindow: new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfbbf24,
      emissiveIntensity: 0.85,
      roughness: 0.2
    })
  };

  // Shared reusable geometries
  const cloudPuffGeo = new THREE.SphereGeometry(1, 7, 6);
  const starGeo = new THREE.OctahedronGeometry(0.42, 0);
  const beaconGeo = new THREE.OctahedronGeometry(0.45, 0);
  const chevronBarGeo = new THREE.BoxGeometry(0.68, 0.16, 0.16);

  // Cache platform & accent materials by color hex to minimize material count
  const platformMatCache = new Map();
  const getPlatformMat = (colorHex, isPlatformDeck = false) => {
    const cacheKey = isPlatformDeck ? `deck_${colorHex}` : `accent_${colorHex}`;
    if (!platformMatCache.has(cacheKey)) {
      platformMatCache.set(
        cacheKey,
        new THREE.MeshStandardMaterial({
          color: colorHex,
          roughness: isPlatformDeck ? themeCfg.platformRoughness : 0.32,
          metalness: isPlatformDeck ? themeCfg.platformMetalness : 0.08,
          emissive: isPlatformDeck ? themeCfg.platformEmissive : 0x000000,
          emissiveIntensity: isPlatformDeck ? themeCfg.platformEmissiveIntensity : 0
        })
      );
    }
    return platformMatCache.get(cacheKey);
  };

  // --- 1. FLOATING PLATFORMS WITH THEMED UNDERSIDE TRIM ---
  for (let idx = 0; idx < PARKOUR_MAP.platforms.length; idx++) {
    const p = PARKOUR_MAP.platforms[idx];
    const platGroup = new THREE.Group();
    // Anchor group at top surface y = p.y so collision & moving platform math stay exact
    platGroup.position.set(p.x, p.y, p.z);

    const topH = p.h * 0.62;
    const trimH = p.h * 0.24;
    const underH = p.h * 0.22;

    let deckColor;
    if (themeCfg.useMapColors && p.color !== undefined) {
      deckColor = p.color;
    } else if (p.finish && themeCfg.finishColor !== undefined) {
      deckColor = themeCfg.finishColor;
    } else if (p.id === 'start' && themeCfg.startColor !== undefined) {
      deckColor = themeCfg.startColor;
    } else {
      deckColor = themeCfg.platforms[idx % themeCfg.platforms.length];
    }

    // Vibrant colored top deck (top flush at local y = 0)
    const topDeck = new THREE.Mesh(
      new THREE.BoxGeometry(p.w, topH, p.d),
      getPlatformMat(deckColor, true)
    );
    topDeck.position.y = -topH / 2;
    topDeck.castShadow = true;
    topDeck.receiveShadow = true;
    platGroup.add(topDeck);

    // Bright white underside collar/trim lip for crisp depth perception
    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(p.w + 0.2, trimH, p.d + 0.2),
      materials.undersideWhite
    );
    trim.position.y = -topH - trimH * 0.35;
    trim.receiveShadow = true;
    platGroup.add(trim);

    // Pastel tapered underside block for floating-island silhouette
    const underBlock = new THREE.Mesh(
      new THREE.BoxGeometry(Math.max(1.2, p.w - 0.7), underH, Math.max(1.2, p.d - 0.7)),
      materials.undersidePastel
    );
    underBlock.position.y = -topH - trimH * 0.75 - underH / 2;
    platGroup.add(underBlock);

    // Subtle start-line markings on start island
    if (p.id === 'start') {
      const startStripe = new THREE.Mesh(
        new THREE.BoxGeometry(p.w - 1.6, 0.04, 0.55),
        materials.topStripe
      );
      startStripe.position.set(0, 0.02, -p.d / 2 + 1.2);
      platGroup.add(startStripe);

      // Two cheerful start posts pointing down the course
      for (const side of [-1, 1]) {
        const post = new THREE.Mesh(
          new THREE.CylinderGeometry(0.28, 0.34, 2.0, 10),
          materials.undersideWhite
        );
        post.position.set(side * (p.w / 2 - 0.9), 1.0, -p.d / 2 + 0.9);
        const cap = new THREE.Mesh(
          new THREE.SphereGeometry(0.36, 10, 8),
          materials.padCushion
        );
        cap.position.set(side * (p.w / 2 - 0.9), 2.1, -p.d / 2 + 0.9);
        platGroup.add(post, cap);
      }
    }

    // Subtle bridge guide stripes for sweeper bridge readability
    if (p.id === 'bridge') {
      for (const side of [-1, 1]) {
        const edgeLine = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, 0.04, p.d - 0.6),
          materials.topStripe
        );
        edgeLine.position.set(side * (p.w / 2 - 0.45), 0.02, 0);
        platGroup.add(edgeLine);
      }
    }

    // Moving platform visual cues: bright side accents + guide rail beneath
    if (p.moveX) {
      for (const side of [-1, 1]) {
        const bumper = new THREE.Mesh(
          new THREE.BoxGeometry(0.22, topH * 0.7, p.d * 0.65),
          materials.topStripe
        );
        bumper.position.set(side * (p.w / 2 + 0.06), -topH / 2, 0);
        platGroup.add(bumper);
      }

      // Stationary translucent track rail showing full horizontal oscillation range
      const railSpan = p.moveX * 2 + p.w * 0.6;
      const rail = new THREE.Mesh(
        new THREE.BoxGeometry(railSpan, 0.14, 0.28),
        materials.railMat
      );
      rail.position.set(p.x, p.y - p.h - 0.35, p.z);
      group.add(rail);

      dynamicMeshes.push({ mesh: platGroup, def: p });
    }

    group.add(platGroup);

    // --- 2. GLOWING EMERALD CHECKPOINT GATES/ARCHES WITH WAVING FLAGS ---
    if (p.checkpoint && p.checkpoint > 0) {
      const archGroup = new THREE.Group();
      archGroup.position.set(p.x, p.y, p.z);

      const halfSpan = Math.max(2.6, p.w / 2 - 0.85);
      const pillarH = 4.6;

      const baseGeo = new THREE.BoxGeometry(1.05, 0.45, 1.05);
      const pillarGeo = new THREE.CylinderGeometry(0.28, 0.34, pillarH, 10);
      const ringGeo = new THREE.TorusGeometry(0.38, 0.08, 8, 14);
      const flagPoleGeo = new THREE.CylinderGeometry(0.08, 0.1, 2.2, 8);
      const flagSeg1Geo = new THREE.BoxGeometry(0.95, 0.78, 0.09);
      const flagSeg2Geo = new THREE.BoxGeometry(0.8, 0.62, 0.08);

      for (const side of [-1, 1]) {
        const px = side * halfSpan;

        // White pedestal base
        const base = new THREE.Mesh(baseGeo, materials.cpBase);
        base.position.set(px, 0.225, 0);
        archGroup.add(base);

        // Glowing emerald pillar
        const pillar = new THREE.Mesh(pillarGeo, materials.cpEmerald);
        pillar.position.set(px, pillarH / 2 + 0.2, 0);
        pillar.castShadow = true;
        archGroup.add(pillar);

        // Bright mint glowing rings wrapping the pillar
        for (const ry of [1.4, 3.0, 4.4]) {
          const ring = new THREE.Mesh(ringGeo, materials.cpGlow);
          ring.rotation.x = Math.PI / 2;
          ring.position.set(px, ry, 0);
          archGroup.add(ring);
        }

        // Flagpole mounted atop each arch pillar
        const pole = new THREE.Mesh(flagPoleGeo, materials.cpBase);
        pole.position.set(px, pillarH + 1.25, 0);
        archGroup.add(pole);

        // Animated two-segment waving emerald flag
        const flagPivot = new THREE.Group();
        flagPivot.position.set(px, pillarH + 1.9, 0);

        const seg1 = new THREE.Mesh(flagSeg1Geo, materials.cpFlag);
        seg1.position.set(side * 0.48, 0, 0);
        flagPivot.add(seg1);

        const seg2Pivot = new THREE.Group();
        seg2Pivot.position.set(side * 0.94, 0, 0);
        const seg2 = new THREE.Mesh(flagSeg2Geo, materials.cpFlagTip);
        seg2.position.set(side * 0.38, 0, 0);
        seg2Pivot.add(seg2);
        flagPivot.add(seg2Pivot);

        archGroup.add(flagPivot);

        const phase = p.checkpoint * 1.3 + (side > 0 ? 0 : 0.9);
        animatedMeshes.push({
          type: 'flag',
          mesh: flagPivot,
          tailMesh: seg2Pivot,
          baseRotY: 0,
          phase,
          speed: 4.2
        });
      }

      // Glowing emerald overhead arch beam
      const topBeam = new THREE.Mesh(
        new THREE.BoxGeometry(halfSpan * 2 + 0.9, 0.65, 0.65),
        materials.cpEmerald
      );
      topBeam.position.set(0, pillarH + 0.25, 0);
      archGroup.add(topBeam);

      // Bright mint neon strip across the arch beam
      const neonStrip = new THREE.Mesh(
        new THREE.BoxGeometry(halfSpan * 2 + 0.4, 0.22, 0.78),
        materials.cpGlow
      );
      neonStrip.position.set(0, pillarH + 0.25, 0);
      archGroup.add(neonStrip);

      // Hovering emerald checkpoint beacon crystal above center of arch
      const beacon = new THREE.Mesh(beaconGeo, materials.cpGlow);
      beacon.position.set(0, pillarH + 1.3, 0);
      archGroup.add(beacon);

      animatedMeshes.push({
        type: 'beacon',
        mesh: beacon,
        baseY: pillarH + 1.3,
        phase: p.checkpoint * 1.7,
        spinSpeed: 2.2
      });

      group.add(archGroup);
    }

    // --- 3. GRAND GOLDEN FINISH SUMMIT ---
    if (p.finish) {
      const summitGroup = new THREE.Group();
      summitGroup.position.set(p.x, p.y, p.z);

      // Tiered golden & white winner podium in center
      const podiumLower = new THREE.Mesh(
        new THREE.CylinderGeometry(3.4, 3.8, 0.42, 20),
        materials.pillarMarble
      );
      podiumLower.position.y = 0.21;
      podiumLower.receiveShadow = true;
      summitGroup.add(podiumLower);

      const podiumUpper = new THREE.Mesh(
        new THREE.CylinderGeometry(2.5, 2.75, 0.36, 20),
        materials.crownGold
      );
      podiumUpper.position.y = 0.56;
      podiumUpper.receiveShadow = true;
      summitGroup.add(podiumUpper);

      const podiumHalo = new THREE.Mesh(
        new THREE.TorusGeometry(3.55, 0.14, 10, 28),
        materials.crownTrim
      );
      podiumHalo.rotation.x = Math.PI / 2;
      podiumHalo.position.y = 0.44;
      summitGroup.add(podiumHalo);

      // Spinning Royal Golden Crown
      const crownGroup = createGoldenCrown(THREE, materials);
      crownGroup.position.set(0, 3.35, 0);
      summitGroup.add(crownGroup);

      animatedMeshes.push({
        type: 'crown',
        mesh: crownGroup,
        baseY: 3.35
      });

      // Radiant orbiting golden halo ring around the crown
      const crownHalo = new THREE.Mesh(
        new THREE.TorusGeometry(2.45, 0.1, 8, 28),
        materials.crownTrim
      );
      crownHalo.position.set(0, 3.35, 0);
      crownHalo.rotation.x = Math.PI / 3;
      summitGroup.add(crownHalo);

      animatedMeshes.push({
        type: 'halo',
        mesh: crownHalo,
        baseY: 3.35
      });

      // 4 Grand Celebration Pillars at the corners of the summit
      const colGeo = new THREE.CylinderGeometry(0.48, 0.56, 5.4, 12);
      const colBaseGeo = new THREE.BoxGeometry(1.5, 0.55, 1.5);
      const colCapGeo = new THREE.BoxGeometry(1.4, 0.42, 1.4);
      const colOrbGeo = new THREE.OctahedronGeometry(0.58, 0);

      const cx = p.w / 2 - 1.35;
      const cz = p.d / 2 - 1.35;
      const cornerCoords = [
        [-cx, -cz],
        [cx, -cz],
        [-cx, cz],
        [cx, cz]
      ];

      for (let i = 0; i < cornerCoords.length; i++) {
        const [px, pz] = cornerCoords[i];
        const colBase = new THREE.Mesh(colBaseGeo, materials.crownGold);
        colBase.position.set(px, 0.275, pz);

        const colShaft = new THREE.Mesh(colGeo, materials.pillarMarble);
        colShaft.position.set(px, 3.2, pz);
        colShaft.castShadow = true;

        const colBand = new THREE.Mesh(
          new THREE.TorusGeometry(0.56, 0.1, 8, 14),
          materials.crownGold
        );
        colBand.rotation.x = Math.PI / 2;
        colBand.position.set(px, 3.2, pz);

        const colCap = new THREE.Mesh(colCapGeo, materials.crownGold);
        colCap.position.set(px, 6.05, pz);

        const colOrb = new THREE.Mesh(colOrbGeo, materials.starGold);
        colOrb.position.set(px, 7.0, pz);

        summitGroup.add(colBase, colShaft, colBand, colCap, colOrb);

        animatedMeshes.push({
          type: 'beacon',
          mesh: colOrb,
          baseY: 7.0,
          phase: i * 1.1,
          spinSpeed: 1.8
        });
      }

      // Festive golden arch connecting the two back celebration pillars
      const backArch = new THREE.Mesh(
        new THREE.TorusGeometry(cx, 0.3, 10, 24, Math.PI),
        materials.crownGold
      );
      backArch.position.set(0, 6.0, -cz);
      summitGroup.add(backArch);

      // Floating celebration stars orbiting the Golden Summit
      const starMats = [materials.starGold, materials.starPink, materials.starCyan];
      const numStars = 10;
      for (let i = 0; i < numStars; i++) {
        const star = createStarMesh(THREE, starGeo, starMats[i % starMats.length]);
        const radius = 3.8 + (i % 3) * 1.35;
        const baseY = 2.6 + (i % 4) * 1.15;
        const angleOffset = (i / numStars) * Math.PI * 2;
        const scale = 0.75 + (i % 3) * 0.25;
        star.scale.setScalar(scale);
        star.position.set(
          Math.cos(angleOffset) * radius,
          baseY,
          Math.sin(angleOffset) * radius
        );
        summitGroup.add(star);

        animatedMeshes.push({
          type: 'star',
          mesh: star,
          radius,
          baseY,
          angleOffset,
          orbitSpeed: (i % 2 === 0 ? 1 : -1) * (0.55 + (i % 3) * 0.18),
          bobSpeed: 2.0 + (i % 3) * 0.5,
          spinSpeed: 2.2 + (i % 4) * 0.4
        });
      }

      // Vibrant 3D Rainbow Arch framing the Golden Crown Finish Summit
      const rainbowColors = [
        0xa855f7, // Violet (inner)
        0x6366f1, // Indigo
        0x38bdf8, // Sky Blue
        0x22c55e, // Emerald Green
        0xfacc15, // Sunny Yellow
        0xf97316, // Bright Orange
        0xef4444  // Vivid Red (outer)
      ];
      const rainbowGroup = new THREE.Group();
      rainbowGroup.position.set(0, 0.3, -2.2);

      for (let b = 0; b < rainbowColors.length; b++) {
        const bandRadius = 8.8 + b * 0.55;
        const bandMat = new THREE.MeshStandardMaterial({
          color: rainbowColors[b],
          emissive: rainbowColors[b],
          emissiveIntensity: 0.42,
          roughness: 0.28,
          metalness: 0.06
        });
        const bandMesh = new THREE.Mesh(
          new THREE.TorusGeometry(bandRadius, 0.31, 8, 28, Math.PI),
          bandMat
        );
        rainbowGroup.add(bandMesh);
      }

      // Fluffy cloud cushions anchoring both ends of the rainbow arch
      const rainbowCloudOffsets = [
        [0, 0.4, 0, 2.5, 1.4, 2.0, true],
        [-1.6, 0.1, 0.4, 1.8, 1.1, 1.6, true],
        [1.6, 0.15, -0.3, 1.9, 1.15, 1.7, true],
        [0, -0.35, 0.6, 2.1, 0.95, 1.6, false]
      ];
      for (const side of [-1, 1]) {
        const footCloud = new THREE.Group();
        footCloud.position.set(side * 10.45, 0.1, 0);
        for (let c = 0; c < rainbowCloudOffsets.length; c++) {
          const [ox, oy, oz, sx, sy, sz, isTop] = rainbowCloudOffsets[c];
          const puff = new THREE.Mesh(
            cloudPuffGeo,
            isTop ? materials.cloudTop : materials.cloudBase
          );
          puff.position.set(ox, oy, oz);
          puff.scale.set(sx, sy, sz);
          footCloud.add(puff);
        }
        rainbowGroup.add(footCloud);
      }

      summitGroup.add(rainbowGroup);

      group.add(summitGroup);
    }
  }

  // --- 4. BOUNCY YELLOW/ORANGE JUMP PADS WITH ANIMATED UPWARD ARROWS/RINGS ---
  for (let i = 0; i < PARKOUR_MAP.jumpPads.length; i++) {
    const jp = PARKOUR_MAP.jumpPads[i];
    const padGroup = new THREE.Group();
    // Place base flush on the launch deck (jp.y is 4.2 on a deck at y = 3.4)
    padGroup.position.set(jp.x, jp.y - 0.8, jp.z);

    // Metallic rim base
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(jp.r * 1.06, jp.r * 1.16, 0.22, 20),
      materials.padBase
    );
    base.position.y = 0.11;
    padGroup.add(base);

    // Bouncy glowing yellow/orange spring cushion (pulsed in jumpPadMeshes)
    const cushion = new THREE.Mesh(
      new THREE.CylinderGeometry(jp.r * 0.92, jp.r * 0.98, 0.28, 20),
      materials.padCushion
    );
    cushion.position.y = 0.28;
    padGroup.add(cushion);
    jumpPadMeshes.push(cushion);

    // Glowing orange accent ring on pad surface
    const rimRing = new THREE.Mesh(
      new THREE.TorusGeometry(jp.r * 0.76, 0.11, 8, 22),
      materials.padRing
    );
    rimRing.rotation.x = Math.PI / 2;
    rimRing.position.y = 0.43;
    padGroup.add(rimRing);

    // 3 Animated rising upward glow rings
    const ringGeo = new THREE.TorusGeometry(jp.r * 0.7, 0.08, 8, 20);
    for (let r = 0; r < 3; r++) {
      const ring = new THREE.Mesh(ringGeo, materials.padRing);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.6 + r * 0.9;
      padGroup.add(ring);

      animatedMeshes.push({
        type: 'jumpRing',
        mesh: ring,
        baseY: 0.5,
        travelHeight: 2.9,
        phase: r / 3 + i * 0.25,
        speed: 0.75
      });
    }

    // 2 Animated rising upward chevrons (crossed so visible from every camera angle)
    for (let a = 0; a < 2; a++) {
      const arrowHolder = new THREE.Group();
      const chevA = createUpChevron(THREE, chevronBarGeo, materials.padArrow);
      const chevB = createUpChevron(THREE, chevronBarGeo, materials.padArrow);
      chevB.rotation.y = Math.PI / 2;
      arrowHolder.add(chevA, chevB);
      arrowHolder.position.y = 1.1 + a * 1.1;
      padGroup.add(arrowHolder);

      animatedMeshes.push({
        type: 'jumpArrow',
        mesh: arrowHolder,
        baseY: 0.85,
        travelHeight: 2.6,
        phase: a * 0.5 + i * 0.2,
        speed: 0.85
      });
    }

    group.add(padGroup);
  }

  // --- 5. RED NEON SPINNING SWEEPER BARS WITH WARNING HUBS ---
  for (let i = 0; i < PARKOUR_MAP.sweepers.length; i++) {
    const sw = PARKOUR_MAP.sweepers[i];

    // Stationary warning pedestal anchored below the sweeper hub down to the bridge
    const pedestal = new THREE.Group();
    pedestal.position.set(sw.x, sw.y - 0.65, sw.z);

    const pedBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.15, 0.3, 14),
      materials.sweeperHubDark
    );
    pedBase.position.y = -0.45;
    pedestal.add(pedBase);

    const pedCol = new THREE.Mesh(
      new THREE.CylinderGeometry(0.52, 0.62, 0.9, 12),
      materials.sweeperWarningYellow
    );
    pedestal.add(pedCol);
    group.add(pedestal);

    // Spinning sweeper pivot group (matches sw.x, sw.y, sw.z)
    const pivot = new THREE.Group();
    pivot.position.set(sw.x, sw.y, sw.z);

    // Warning hub housing
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.76, 0.84, 1.05, 14),
      materials.sweeperHubDark
    );
    pivot.add(hub);

    // Yellow hazard stripe ring around hub
    const hazardBand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.86, 0.86, 0.24, 14),
      materials.sweeperWarningYellow
    );
    hazardBand.position.y = 0.28;
    pivot.add(hazardBand);

    // Pulsing red warning dome on top of hub
    const warningDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.46, 12, 8),
      materials.sweeperRedNeon
    );
    warningDome.position.y = 0.68;
    pivot.add(warningDome);

    animatedMeshes.push({
      type: 'warningPulse',
      mesh: warningDome,
      phase: i * Math.PI
    });

    // Red neon sweeper bar (exact full length = sw.length * 2)
    const bar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.34, 0.34, sw.length * 2, 12),
      materials.sweeperRedNeon
    );
    bar.rotation.z = Math.PI / 2;
    bar.castShadow = true;
    pivot.add(bar);

    // Bright end-caps and warning bands along the bar for speed/depth clarity
    const bandGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.45, 12);
    const capGeo = new THREE.SphereGeometry(0.44, 10, 8);
    for (const side of [-1, 1]) {
      const endCap = new THREE.Mesh(capGeo, materials.sweeperCap);
      endCap.position.x = side * sw.length;
      pivot.add(endCap);

      for (const distFrac of [0.38, 0.72]) {
        const stripe = new THREE.Mesh(bandGeo, materials.sweeperWarningYellow);
        stripe.rotation.z = Math.PI / 2;
        stripe.position.x = side * sw.length * distFrac;
        pivot.add(stripe);
      }
    }

    group.add(pivot);
    sweeperMeshes.push({ mesh: pivot, def: sw });
  }

  // --- 6. FLOATING CLOUD CLUSTERS BELOW THE COURSE FOR HEIGHT SENSATION ---
  // Deterministic layout so every player sees a cohesive, lush sky floor
  const cloudSpecs = [
    { x: -18, y: -9, z: 4, s: 1.3 },
    { x: 20, y: -11, z: -6, s: 1.5 },
    { x: -24, y: -12, z: -22, s: 1.7 },
    { x: 16, y: -8, z: -28, s: 1.2 },
    { x: -10, y: -14, z: -40, s: 1.9 },
    { x: 26, y: -10, z: -46, s: 1.4 },
    { x: -28, y: -9, z: -58, s: 1.6 },
    { x: 14, y: -13, z: -64, s: 1.8 },
    { x: -16, y: -10, z: -78, s: 1.5 },
    { x: 24, y: -8, z: -84, s: 1.4 },
    { x: -6, y: -13, z: -96, s: 2.0 },
    { x: -28, y: -6, z: -104, s: 1.5 },
    { x: 22, y: -5, z: -110, s: 1.6 },
    { x: -18, y: -4, z: -124, s: 1.7 },
    { x: 18, y: -3, z: -132, s: 1.5 },
    { x: 0, y: -7, z: -146, s: 2.1 },
    { x: -32, y: -2, z: -142, s: 1.6 },
    { x: 32, y: -2, z: -144, s: 1.6 }
  ];

  const puffOffsets = [
    [0, 0.35, 0, 2.6, 1.35, 2.1, true],
    [-2.0, 0.1, 0.4, 2.0, 1.1, 1.7, true],
    [2.1, 0.15, -0.3, 2.1, 1.15, 1.8, true],
    [-0.9, -0.35, -0.9, 1.9, 0.9, 1.6, false],
    [1.1, -0.3, 0.85, 1.8, 0.85, 1.5, false]
  ];

  for (let i = 0; i < cloudSpecs.length; i++) {
    const spec = cloudSpecs[i];
    const cloud = new THREE.Group();
    for (let j = 0; j < puffOffsets.length; j++) {
      const [ox, oy, oz, sx, sy, sz, isTop] = puffOffsets[j];
      const puff = new THREE.Mesh(
        cloudPuffGeo,
        isTop ? materials.cloudTop : materials.cloudBase
      );
      puff.position.set(ox, oy, oz);
      puff.scale.set(sx, sy, sz);
      cloud.add(puff);
    }
    cloud.position.set(spec.x, spec.y, spec.z);
    cloud.scale.setScalar(spec.s);
    cloud.rotation.y = (i * 0.73) % (Math.PI * 2);
    group.add(cloud);

    animatedMeshes.push({
      type: 'cloud',
      mesh: cloud,
      baseX: spec.x,
      driftAmp: 2.2 + (i % 3) * 0.9,
      driftSpeed: 0.14 + (i % 4) * 0.04,
      phase: i * 1.15
    });
  }

  // --- 7. FLOATING GLOWING MID-AIR SPEED BOOST RINGS (PARKOUR_RINGS) ---
  const ringNodeGeo = new THREE.OctahedronGeometry(0.3, 0);
  for (let i = 0; i < PARKOUR_RINGS.length; i++) {
    const rDef = PARKOUR_RINGS[i];
    const radius = rDef.r || 2.4;

    const ringRoot = new THREE.Group();
    ringRoot.position.set(rDef.x, rDef.y, rDef.z);

    // Outer spinning cyan energy ring with 4 orbiting golden nodes
    const outerSpinner = new THREE.Group();
    const outerTorus = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.21, 10, 26),
      materials.boostRingOuter
    );
    outerSpinner.add(outerTorus);

    for (let n = 0; n < 4; n++) {
      const a = (n / 4) * Math.PI * 2;
      const node = new THREE.Mesh(ringNodeGeo, materials.boostRingInner);
      node.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0);
      node.rotation.z = a;
      outerSpinner.add(node);
    }
    ringRoot.add(outerSpinner);

    // Inner counter-spinning golden boost ring
    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 0.82, 0.1, 8, 22),
      materials.boostRingInner
    );
    ringRoot.add(innerRing);

    // Translucent cyan energy portal aperture for clear target readability
    const portalDisc = new THREE.Mesh(
      new THREE.RingGeometry(radius * 0.5, radius * 0.8, 20),
      materials.boostRingPortal
    );
    ringRoot.add(portalDisc);

    group.add(ringRoot);

    animatedMeshes.push({
      type: 'boostRing',
      mesh: ringRoot,
      outerMesh: outerSpinner,
      innerMesh: innerRing,
      baseY: rDef.y,
      phase: i * 1.15
    });
  }

  // --- 8. SCENIC SKY LANDMARKS: GIANT COLORFUL FLOATING HOT-AIR BALLOONS ---
  const bp = themeCfg.balloonPalettes;
  const balloonSpecs = [
    { x: -24, y: 10, z: -18, scale: 1.15, primary: bp[0][0], stripe: bp[0][1], accent: bp[0][2] },
    { x: 26, y: 14, z: -48, scale: 1.35, primary: bp[1][0], stripe: bp[1][1], accent: bp[1][2] },
    { x: -28, y: 16, z: -80, scale: 1.25, primary: bp[2][0], stripe: bp[2][1], accent: bp[2][2] },
    { x: 24, y: 20, z: -112, scale: 1.2, primary: bp[3][0], stripe: bp[3][1], accent: bp[3][2] },
    { x: -24, y: 23, z: -136, scale: 1.4, primary: bp[4][0], stripe: bp[4][1], accent: bp[4][2] }
  ];

  const balloonBulbGeo = new THREE.SphereGeometry(3.4, 14, 12);
  const balloonSkirtGeo = new THREE.CylinderGeometry(2.6, 1.05, 2.3, 14);
  const balloonMidRingGeo = new THREE.TorusGeometry(3.38, 0.34, 8, 20);
  const balloonTopRingGeo = new THREE.TorusGeometry(2.75, 0.26, 8, 18);
  const balloonLowRingGeo = new THREE.TorusGeometry(2.55, 0.24, 8, 18);
  const balloonBurnerGeo = new THREE.SphereGeometry(0.62, 8, 6);
  const balloonRopeGeo = new THREE.CylinderGeometry(0.05, 0.05, 2.2, 5);
  const balloonBasketGeo = new THREE.BoxGeometry(1.7, 1.35, 1.7);
  const balloonBasketRimGeo = new THREE.BoxGeometry(1.9, 0.22, 1.9);

  for (let i = 0; i < balloonSpecs.length; i++) {
    const spec = balloonSpecs[i];
    const balloon = new THREE.Group();

    const primaryMat = getPlatformMat(spec.primary);
    const stripeMat = getPlatformMat(spec.stripe);
    const accentMat = getPlatformMat(spec.accent);

    // Main envelope bulb
    const bulb = new THREE.Mesh(balloonBulbGeo, primaryMat);
    bulb.scale.set(1, 1.15, 1);
    bulb.position.y = 2.8;
    balloon.add(bulb);

    // Decorative equatorial & accent bands
    const midBand = new THREE.Mesh(balloonMidRingGeo, stripeMat);
    midBand.rotation.x = Math.PI / 2;
    midBand.position.y = 2.8;
    balloon.add(midBand);

    const topBand = new THREE.Mesh(balloonTopRingGeo, accentMat);
    topBand.rotation.x = Math.PI / 2;
    topBand.position.y = 4.6;
    balloon.add(topBand);

    const lowBand = new THREE.Mesh(balloonLowRingGeo, accentMat);
    lowBand.rotation.x = Math.PI / 2;
    lowBand.position.y = 1.0;
    balloon.add(lowBand);

    // Tapered lower skirt/neck
    const skirt = new THREE.Mesh(balloonSkirtGeo, primaryMat);
    skirt.position.y = -0.35;
    balloon.add(skirt);

    // Glowing burner flame core
    const burner = new THREE.Mesh(balloonBurnerGeo, materials.balloonBurner);
    burner.position.y = -1.55;
    balloon.add(burner);

    // 4 suspension ropes
    const ropeOffsets = [
      [-0.68, -0.68],
      [0.68, -0.68],
      [-0.68, 0.68],
      [0.68, 0.68]
    ];
    for (let r = 0; r < ropeOffsets.length; r++) {
      const [rx, rz] = ropeOffsets[r];
      const rope = new THREE.Mesh(balloonRopeGeo, materials.balloonRope);
      rope.position.set(rx, -2.35, rz);
      balloon.add(rope);
    }

    // Wicker passenger basket
    const basket = new THREE.Mesh(balloonBasketGeo, materials.balloonBasket);
    basket.position.y = -3.7;
    balloon.add(basket);

    const basketRim = new THREE.Mesh(balloonBasketRimGeo, materials.balloonRope);
    basketRim.position.y = -3.02;
    balloon.add(basketRim);

    balloon.position.set(spec.x, spec.y, spec.z);
    balloon.scale.setScalar(spec.scale);
    const baseRotY = i * 1.1;
    balloon.rotation.y = baseRotY;
    group.add(balloon);

    animatedMeshes.push({
      type: 'balloon',
      mesh: balloon,
      baseY: spec.y,
      baseRotY,
      bobSpeed: 0.72 + (i % 3) * 0.14,
      phase: i * 1.45
    });
  }

  // --- 9. SCENIC SKY LANDMARKS: SPINNING SKY WINDMILLS ON SIDE ISLANDS ---
  const wa = themeCfg.windmillAccents;
  const windmillSpecs = [
    { x: 22, y: 3.2, z: -30, scale: 1.05, rotY: -0.55, sailColor: wa[0][0], roofColor: wa[0][1], spinSpeed: 1.15 },
    { x: -24, y: 5.5, z: -64, scale: 1.15, rotY: 0.65, sailColor: wa[1][0], roofColor: wa[1][1], spinSpeed: -1.0 },
    { x: 23, y: 11.2, z: -104, scale: 1.1, rotY: -0.75, sailColor: wa[2][0], roofColor: wa[2][1], spinSpeed: 1.25 }
  ];

  const sideIslandTopGeo = new THREE.CylinderGeometry(4.6, 4.9, 1.0, 12);
  const sideIslandUnderGeo = new THREE.ConeGeometry(4.8, 5.2, 10);
  const windmillTowerGeo = new THREE.CylinderGeometry(1.15, 1.85, 6.2, 12);
  const windmillRoofGeo = new THREE.ConeGeometry(1.55, 2.2, 12);
  const windmillDoorGeo = new THREE.BoxGeometry(0.95, 1.65, 0.25);
  const windmillWinGeo = new THREE.BoxGeometry(0.7, 0.7, 0.25);
  const windmillHubGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.8, 10);
  const windmillSparGeo = new THREE.BoxGeometry(0.18, 4.4, 0.14);
  const windmillSailGeo = new THREE.BoxGeometry(0.95, 3.1, 0.08);

  for (let i = 0; i < windmillSpecs.length; i++) {
    const spec = windmillSpecs[i];
    const islandGroup = new THREE.Group();

    // Floating grassy sky island base
    const grassTop = new THREE.Mesh(sideIslandTopGeo, materials.islandGrass);
    grassTop.position.y = -0.5;
    islandGroup.add(grassTop);

    const rockCone = new THREE.Mesh(sideIslandUnderGeo, materials.islandRock);
    rockCone.rotation.x = Math.PI;
    rockCone.position.y = -3.6;
    islandGroup.add(rockCone);

    // Tapered white windmill tower
    const tower = new THREE.Mesh(windmillTowerGeo, materials.pillarMarble);
    tower.position.y = 3.1;
    islandGroup.add(tower);

    // Colorful conical roof
    const roof = new THREE.Mesh(windmillRoofGeo, getPlatformMat(spec.roofColor));
    roof.position.y = 7.25;
    islandGroup.add(roof);

    // Cozy doorway & glowing window
    const door = new THREE.Mesh(windmillDoorGeo, materials.windmillWood);
    door.position.set(0, 0.85, 1.72);
    islandGroup.add(door);

    const win = new THREE.Mesh(windmillWinGeo, materials.windmillWindow);
    win.position.set(0, 3.3, 1.42);
    islandGroup.add(win);

    // Spinning 4-blade windmill rotor
    const rotor = new THREE.Group();
    rotor.position.set(0, 5.4, 1.55);

    const hub = new THREE.Mesh(windmillHubGeo, materials.windmillWood);
    hub.rotation.x = Math.PI / 2;
    rotor.add(hub);

    const sailMat = getPlatformMat(spec.sailColor);
    for (let b = 0; b < 4; b++) {
      const bladePivot = new THREE.Group();
      bladePivot.rotation.z = (b / 4) * Math.PI * 2;

      const spar = new THREE.Mesh(windmillSparGeo, materials.windmillWood);
      spar.position.y = 2.2;
      bladePivot.add(spar);

      const sail = new THREE.Mesh(windmillSailGeo, sailMat);
      sail.position.set(0.55, 2.75, 0.04);
      bladePivot.add(sail);

      rotor.add(bladePivot);
    }

    islandGroup.add(rotor);

    islandGroup.position.set(spec.x, spec.y, spec.z);
    islandGroup.scale.setScalar(spec.scale);
    islandGroup.rotation.y = spec.rotY;
    group.add(islandGroup);

    animatedMeshes.push({
      type: 'windmill',
      mesh: islandGroup,
      rotorMesh: rotor,
      baseY: spec.y,
      spinSpeed: spec.spinSpeed,
      phase: i * 1.9
    });
  }

  return {
    dynamicMeshes,
    sweeperMeshes,
    jumpPadMeshes,
    animatedMeshes
  };
}

/**
 * Animates moving platforms, spinning sweepers, jump pads, boost rings,
 * flags, crown, stars, balloons, windmills, and clouds.
 */
export function updateParkourWorld(
  dynamicMeshes,
  sweeperMeshes,
  jumpPadMeshes,
  animatedMeshes,
  getPlatformPos,
  dt,
  timeSec,
  sweeperSpeedMult = 1
) {
  // Moving platforms
  if (dynamicMeshes && getPlatformPos) {
    for (let i = 0; i < dynamicMeshes.length; i++) {
      const item = dynamicMeshes[i];
      const pos = getPlatformPos(item.def, timeSec);
      item.mesh.position.x = pos.x;
    }
  }

  // Spinning red neon sweepers
  if (sweeperMeshes) {
    for (let i = 0; i < sweeperMeshes.length; i++) {
      const item = sweeperMeshes[i];
      item.mesh.rotation.y = timeSec * item.def.speed * sweeperSpeedMult + (item.def.phase || 0);
    }
  }

  // Pulsing bouncy jump pads
  if (jumpPadMeshes) {
    const pulseXZ = 1 + Math.sin(timeSec * 5.5) * 0.065;
    const pulseY = 1 + Math.sin(timeSec * 5.5) * 0.14;
    for (let i = 0; i < jumpPadMeshes.length; i++) {
      jumpPadMeshes[i].scale.set(pulseXZ, pulseY, pulseXZ);
    }
  }

  // Secondary animated elements (flags, jump rings/arrows, boost rings, crown, stars, beacons, balloons, windmills, clouds)
  if (animatedMeshes) {
    for (let i = 0; i < animatedMeshes.length; i++) {
      const item = animatedMeshes[i];
      switch (item.type) {
        case 'crown': {
          item.mesh.rotation.y = timeSec * 1.45;
          item.mesh.rotation.z = Math.sin(timeSec * 1.8) * 0.08;
          item.mesh.position.y = item.baseY + Math.sin(timeSec * 2.6) * 0.34;
          break;
        }
        case 'halo': {
          item.mesh.rotation.z = -timeSec * 1.1;
          item.mesh.rotation.y = timeSec * 0.7;
          item.mesh.position.y = item.baseY + Math.sin(timeSec * 2.6) * 0.34;
          break;
        }
        case 'star': {
          const angle = item.angleOffset + timeSec * item.orbitSpeed;
          item.mesh.position.x = Math.cos(angle) * item.radius;
          item.mesh.position.z = Math.sin(angle) * item.radius;
          item.mesh.position.y = item.baseY + Math.sin(timeSec * item.bobSpeed + item.angleOffset) * 0.45;
          item.mesh.rotation.y = timeSec * item.spinSpeed;
          item.mesh.rotation.x = timeSec * (item.spinSpeed * 0.6);
          break;
        }
        case 'flag': {
          const wave = Math.sin(timeSec * item.speed + item.phase);
          item.mesh.rotation.y = item.baseRotY + wave * 0.28;
          if (item.tailMesh) {
            item.tailMesh.rotation.y = Math.sin(timeSec * item.speed + item.phase - 0.9) * 0.36;
          }
          break;
        }
        case 'beacon': {
          item.mesh.rotation.y = timeSec * (item.spinSpeed || 2.0);
          item.mesh.position.y = item.baseY + Math.sin(timeSec * 2.8 + (item.phase || 0)) * 0.22;
          break;
        }
        case 'jumpRing': {
          const t = (timeSec * item.speed + item.phase) % 1;
          item.mesh.position.y = item.baseY + t * item.travelHeight;
          // Smoothly swell in at bottom and shrink away at top
          const env = Math.sin(t * Math.PI);
          const s = (0.72 + t * 0.42) * Math.max(0.01, env);
          item.mesh.scale.set(s, s, 1);
          break;
        }
        case 'jumpArrow': {
          const t = (timeSec * item.speed + item.phase) % 1;
          item.mesh.position.y = item.baseY + t * item.travelHeight;
          item.mesh.rotation.y = timeSec * 1.4;
          const env = Math.sin(t * Math.PI);
          const s = 0.65 + 0.45 * env;
          item.mesh.scale.setScalar(Math.max(0.01, s));
          break;
        }
        case 'warningPulse': {
          const s = 1 + Math.sin(timeSec * 8 + item.phase) * 0.16;
          item.mesh.scale.setScalar(s);
          break;
        }
        case 'cloud': {
          item.mesh.position.x = item.baseX + Math.sin(timeSec * item.driftSpeed + item.phase) * item.driftAmp;
          break;
        }
        case 'boostRing': {
          item.mesh.position.y = item.baseY + Math.sin(timeSec * 2.4 + item.phase) * 0.26;
          const pulse = 1 + Math.sin(timeSec * 4.2 + item.phase) * 0.045;
          item.mesh.scale.setScalar(pulse);
          if (item.outerMesh) {
            item.outerMesh.rotation.z = timeSec * 1.65 + item.phase;
          }
          if (item.innerMesh) {
            item.innerMesh.rotation.z = -timeSec * 2.6 + item.phase;
          }
          break;
        }
        case 'balloon': {
          item.mesh.position.y = item.baseY + Math.sin(timeSec * item.bobSpeed + item.phase) * 1.15;
          item.mesh.rotation.z = Math.sin(timeSec * 0.65 + item.phase) * 0.05;
          item.mesh.rotation.y = item.baseRotY + timeSec * 0.14;
          break;
        }
        case 'windmill': {
          item.mesh.position.y = item.baseY + Math.sin(timeSec * 0.85 + item.phase) * 0.35;
          if (item.rotorMesh) {
            item.rotorMesh.rotation.z = timeSec * item.spinSpeed + item.phase;
          }
          break;
        }
      }
    }
  }
}

