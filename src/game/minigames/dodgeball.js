// Blaster Dodgeball — Electric Neon 3D Stadium Builder & Animator

export const DODGEBALL_TUNING = {
  moveSpeed: 13.0,
  boostMult: 1.48,
  fireCooldownMs: 280
};

export const DODGEBALL_POWERUPS = [
  { id: 'triple', type: 'triple', x: 0, z: -15, color: 0xfacc15 },
  { id: 'triple2', type: 'triple', x: 0, z: 15, color: 0xfacc15 },
  { id: 'speed', type: 'speed', x: -16, z: 0, color: 0x22d3ee },
  { id: 'speed2', type: 'speed', x: 16, z: 0, color: 0x22d3ee }
];

export const DODGEBALL_THEMES = {
  cyber: {
    deck: 0x0f172a,
    innerDeck: 0x162038,
    darkMetal: 0x1e293b,
    cap: 0x0b1120,
    floorRoughness: 0.55,
    floorMetalness: 0.28,
    innerRoughness: 0.5,
    innerMetalness: 0.22,
    primary: 0x38bdf8,
    primaryEmissive: 0x0ea5e9,
    secondary: 0xa855f7,
    secondaryEmissive: 0x9333ea,
    tertiary: 0xec4899,
    tertiaryEmissive: 0xdb2777,
    accent: 0xfacc15,
    accentEmissive: 0xeab308,
    panel: 0x38bdf8,
    panelOpacity: 0.2,
    beamA: 0x38bdf8,
    beamB: 0xe879f9,
    lampFaceA: 0xe0f2fe,
    lampFaceB: 0xfce7f3,
    screenBack: 0x070b18,
    eqColors: [0x22d3ee, 0x38bdf8, 0xa855f7, 0xec4899, 0xfacc15]
  },
  laser: {
    deck: 0x040b1a,
    innerDeck: 0x081833,
    darkMetal: 0x0f2547,
    cap: 0x030916,
    floorRoughness: 0.38,
    floorMetalness: 0.45,
    innerRoughness: 0.32,
    innerMetalness: 0.4,
    primary: 0x00f0ff,
    primaryEmissive: 0x06b6d4,
    secondary: 0x2563eb,
    secondaryEmissive: 0x1d4ed8,
    tertiary: 0x38bdf8,
    tertiaryEmissive: 0x0284c7,
    accent: 0x7dd3fc,
    accentEmissive: 0x38bdf8,
    panel: 0x00f0ff,
    panelOpacity: 0.23,
    beamA: 0x00f0ff,
    beamB: 0x3b82f6,
    lampFaceA: 0xcffafe,
    lampFaceB: 0xdbeafe,
    screenBack: 0x020814,
    eqColors: [0x00f0ff, 0x22d3ee, 0x38bdf8, 0x3b82f6, 0x93c5fd]
  },
  pinball: {
    deck: 0x1f0b2e,
    innerDeck: 0x2d1042,
    darkMetal: 0x3b1754,
    cap: 0x160721,
    floorRoughness: 0.32,
    floorMetalness: 0.35,
    innerRoughness: 0.26,
    innerMetalness: 0.32,
    primary: 0xf43f8e,
    primaryEmissive: 0xe11d74,
    secondary: 0xfacc15,
    secondaryEmissive: 0xeab308,
    tertiary: 0xd946ef,
    tertiaryEmissive: 0xc026d3,
    accent: 0x22d3ee,
    accentEmissive: 0x06b6d4,
    panel: 0xf472b6,
    panelOpacity: 0.22,
    beamA: 0xf43f8e,
    beamB: 0xfacc15,
    lampFaceA: 0xfce7f3,
    lampFaceB: 0xfef9c3,
    screenBack: 0x13051e,
    eqColors: [0xf43f8e, 0xd946ef, 0xfacc15, 0xfb923c, 0x22d3ee]
  },
  volcano: {
    deck: 0x161214,
    innerDeck: 0x241715,
    darkMetal: 0x2c1e1c,
    cap: 0x100c0d,
    floorRoughness: 0.68,
    floorMetalness: 0.2,
    innerRoughness: 0.62,
    innerMetalness: 0.18,
    primary: 0xff5a1f,
    primaryEmissive: 0xea580c,
    secondary: 0xef4444,
    secondaryEmissive: 0xdc2626,
    tertiary: 0xfbbf24,
    tertiaryEmissive: 0xd97706,
    accent: 0xfde047,
    accentEmissive: 0xf59e0b,
    panel: 0xff4500,
    panelOpacity: 0.24,
    beamA: 0xff5a1f,
    beamB: 0xef4444,
    lampFaceA: 0xffedd5,
    lampFaceB: 0xfee2e2,
    screenBack: 0x140806,
    eqColors: [0xfef08a, 0xfbbf24, 0xf97316, 0xef4444, 0xb91c1c]
  },
  glacier: {
    deck: 0x93c5fd,
    innerDeck: 0xcceeff,
    darkMetal: 0x3b6998,
    cap: 0x1e3a5f,
    floorRoughness: 0.14,
    floorMetalness: 0.25,
    innerRoughness: 0.08,
    innerMetalness: 0.2,
    primary: 0x22d3ee,
    primaryEmissive: 0x06b6d4,
    secondary: 0xe0f2fe,
    secondaryEmissive: 0x7dd3fc,
    tertiary: 0x3b82f6,
    tertiaryEmissive: 0x2563eb,
    accent: 0xa5f3fc,
    accentEmissive: 0x22d3ee,
    panel: 0xa5f3fc,
    panelOpacity: 0.26,
    beamA: 0x7dd3fc,
    beamB: 0xe0f2fe,
    lampFaceA: 0xf0f9ff,
    lampFaceB: 0xcffafe,
    screenBack: 0x0c223b,
    eqColors: [0xf0f9ff, 0xa5f3fc, 0x38bdf8, 0x0ea5e9, 0x3b82f6]
  },
  colosseum: {
    deck: 0x1e1330,
    innerDeck: 0x2c1d45,
    darkMetal: 0x3c2a57,
    cap: 0x150d24,
    floorRoughness: 0.5,
    floorMetalness: 0.32,
    innerRoughness: 0.46,
    innerMetalness: 0.28,
    primary: 0xfbbf24,
    primaryEmissive: 0xd97706,
    secondary: 0x9333ea,
    secondaryEmissive: 0x7e22ce,
    tertiary: 0xfde68a,
    tertiaryEmissive: 0xf59e0b,
    accent: 0xc084fc,
    accentEmissive: 0xa855f7,
    panel: 0xfbbf24,
    panelOpacity: 0.2,
    beamA: 0xfbbf24,
    beamB: 0xa855f7,
    lampFaceA: 0xfef3c7,
    lampFaceB: 0xf3e8ff,
    screenBack: 0x120a21,
    eqColors: [0xfef08a, 0xfbbf24, 0xf59e0b, 0xc084fc, 0x9333ea]
  },
  desert: {
    deck: 0x9a6b3e,
    innerDeck: 0xc28e54,
    darkMetal: 0x5c3d24,
    cap: 0x3d2614,
    floorRoughness: 0.78,
    floorMetalness: 0.08,
    innerRoughness: 0.74,
    innerMetalness: 0.06,
    primary: 0xf59e0b,
    primaryEmissive: 0xd97706,
    secondary: 0xfb923c,
    secondaryEmissive: 0xea580c,
    tertiary: 0xfde047,
    tertiaryEmissive: 0xca8a04,
    accent: 0x38bdf8,
    accentEmissive: 0x0284c7,
    panel: 0xf59e0b,
    panelOpacity: 0.22,
    beamA: 0xfbbf24,
    beamB: 0xf97316,
    lampFaceA: 0xfef3c7,
    lampFaceB: 0xffedd5,
    screenBack: 0x24160b,
    eqColors: [0xfef08a, 0xfbbf24, 0xf59e0b, 0xf97316, 0xef4444]
  },
  space: {
    deck: 0x334155,
    innerDeck: 0x475569,
    darkMetal: 0x64748b,
    cap: 0x1e293b,
    floorRoughness: 0.28,
    floorMetalness: 0.68,
    innerRoughness: 0.24,
    innerMetalness: 0.62,
    primary: 0x60a5fa,
    primaryEmissive: 0x3b82f6,
    secondary: 0xe2e8f0,
    secondaryEmissive: 0x94a3b8,
    tertiary: 0x22d3ee,
    tertiaryEmissive: 0x06b6d4,
    accent: 0x93c5fd,
    accentEmissive: 0x3b82f6,
    panel: 0x60a5fa,
    panelOpacity: 0.21,
    beamA: 0x60a5fa,
    beamB: 0xe2e8f0,
    lampFaceA: 0xdbeafe,
    lampFaceB: 0xf8fafc,
    screenBack: 0x0f172a,
    eqColors: [0xf8fafc, 0xbae6fd, 0x60a5fa, 0x3b82f6, 0x22d3ee]
  },
  jungle: {
    deck: 0x1f3528,
    innerDeck: 0x2b4a36,
    darkMetal: 0x243b2c,
    cap: 0x14241a,
    floorRoughness: 0.72,
    floorMetalness: 0.12,
    innerRoughness: 0.66,
    innerMetalness: 0.1,
    primary: 0x10b981,
    primaryEmissive: 0x059669,
    secondary: 0x84cc16,
    secondaryEmissive: 0x65a30d,
    tertiary: 0xfbbf24,
    tertiaryEmissive: 0xd97706,
    accent: 0x34d399,
    accentEmissive: 0x10b981,
    panel: 0x10b981,
    panelOpacity: 0.22,
    beamA: 0x34d399,
    beamB: 0xa3e635,
    lampFaceA: 0xd1fae5,
    lampFaceB: 0xecfccb,
    screenBack: 0x0a1c12,
    eqColors: [0x6ee7b7, 0x10b981, 0x84cc16, 0xfacc15, 0x34d399]
  },
  disco: {
    deck: 0x190e2e,
    innerDeck: 0x251445,
    darkMetal: 0x311b59,
    cap: 0x110821,
    floorRoughness: 0.2,
    floorMetalness: 0.55,
    innerRoughness: 0.16,
    innerMetalness: 0.52,
    primary: 0xff2e93,
    primaryEmissive: 0xec4899,
    secondary: 0xfacc15,
    secondaryEmissive: 0xeab308,
    tertiary: 0x00f5ff,
    tertiaryEmissive: 0x06b6d4,
    accent: 0xc084fc,
    accentEmissive: 0xa855f7,
    panel: 0xff2e93,
    panelOpacity: 0.23,
    beamA: 0xff2e93,
    beamB: 0x00f5ff,
    lampFaceA: 0xfce7f3,
    lampFaceB: 0xcffafe,
    screenBack: 0x0e061d,
    eqColors: [0xff2e93, 0xfacc15, 0x00f5ff, 0xc084fc, 0x4ade80]
  }
};

/**
 * Builds the upgraded electric 3D Blaster Dodgeball stadium inside `group`.
 * Reuses geometries & materials for smooth 60fps performance on iPads and mobile GPUs.
 *
 * @param {typeof import('three')} THREE
 * @param {import('three').Group} group
 * @param {{ radius: number, obstacles: Array<{x:number,y:number,z:number,w:number,h:number,d:number,color:string}> }} DODGEBALL_MAP
 * @param {{ theme?: string } | null} [variant=null]
 * @returns {{ animatedMeshes: object }}
 */
export function buildDodgeballWorld(THREE, group, DODGEBALL_MAP, variant = null) {
  const theme = variant?.theme || 'cyber';
  const pal = DODGEBALL_THEMES[theme] || DODGEBALL_THEMES.cyber;
  const r = DODGEBALL_MAP?.radius ?? 26;
  const obstacles = DODGEBALL_MAP?.obstacles ?? [];

  const sides = 8;
  const step = (Math.PI * 2) / sides;
  const offsetAngle = Math.PI / 8; // Align flat octagon faces with cardinal axes
  // Circumradius so that the flat octagon faces sit right at the circular bounce radius `r`
  const outerR = r / Math.cos(Math.PI / 8);

  const animatedMeshes = {
    overheadRings: [],
    pulseMaterials: [],
    barrierMaterials: [],
    spotlightCones: [],
    powerups: [],
    floorWaves: [],
    jumbotron: null,
    equalizerBars: []
  };

  // --- Shared Materials ---
  const deckMat = new THREE.MeshStandardMaterial({
    color: pal.deck,
    roughness: pal.floorRoughness,
    metalness: pal.floorMetalness
  });
  const innerDeckMat = new THREE.MeshStandardMaterial({
    color: pal.innerDeck,
    roughness: pal.innerRoughness,
    metalness: pal.innerMetalness
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: pal.darkMetal,
    roughness: 0.42,
    metalness: 0.45
  });
  const capMat = new THREE.MeshStandardMaterial({
    color: pal.cap,
    roughness: 0.5,
    metalness: 0.3
  });

  const cyanNeonMat = new THREE.MeshStandardMaterial({
    color: pal.primary,
    emissive: pal.primaryEmissive,
    emissiveIntensity: 1.15,
    roughness: 0.2
  });
  const purpleNeonMat = new THREE.MeshStandardMaterial({
    color: pal.secondary,
    emissive: pal.secondaryEmissive,
    emissiveIntensity: 1.1,
    roughness: 0.2
  });
  const pinkNeonMat = new THREE.MeshStandardMaterial({
    color: pal.tertiary,
    emissive: pal.tertiaryEmissive,
    emissiveIntensity: 1.1,
    roughness: 0.2
  });

  animatedMeshes.pulseMaterials.push(
    { mat: cyanNeonMat, base: 1.15, amp: 0.35, speed: 3.2, phase: 0 },
    { mat: purpleNeonMat, base: 1.1, amp: 0.32, speed: 2.6, phase: 1.4 },
    { mat: pinkNeonMat, base: 1.1, amp: 0.35, speed: 3.0, phase: 2.8 }
  );

  // =========================================================================
  // 1. OCTAGONAL NEON STADIUM FLOOR & CONCENTRIC COURT RINGS
  // =========================================================================
  const mainFloor = new THREE.Mesh(
    new THREE.CylinderGeometry(outerR + 0.3, outerR + 2.0, 2.2, sides),
    deckMat
  );
  mainFloor.rotation.y = offsetAngle;
  mainFloor.position.y = -1.1;
  mainFloor.receiveShadow = true;
  group.add(mainFloor);

  // Subtle recessed inner court surface for contrast
  const innerFloor = new THREE.Mesh(
    new THREE.CylinderGeometry(outerR - 1.3, outerR - 1.3, 0.06, sides),
    innerDeckMat
  );
  innerFloor.rotation.y = offsetAngle;
  innerFloor.position.y = 0.01;
  innerFloor.receiveShadow = true;
  group.add(innerFloor);

  // Glowing under-deck energy skirt
  const underTrim = new THREE.Mesh(
    new THREE.CylinderGeometry(outerR + 1.1, outerR + 1.4, 0.32, sides),
    purpleNeonMat
  );
  underTrim.rotation.y = offsetAngle;
  underTrim.position.y = -0.85;
  group.add(underTrim);

  // Concentric glowing court rings on the arena floor
  const courtRings = [
    { inner: 4.9, outer: 5.45, color: pal.primary, segs: 36, speed: 3.2, phase: 0 },
    { inner: 12.1, outer: 12.6, color: pal.secondary, segs: 44, speed: 2.6, phase: 1.2 },
    { inner: r - 0.65, outer: r - 0.1, color: pal.tertiary, segs: 48, speed: 3.0, phase: 2.4 }
  ];
  for (const cfg of courtRings) {
    const ringMat = new THREE.MeshBasicMaterial({
      color: cfg.color,
      transparent: true,
      opacity: 0.88,
      side: THREE.DoubleSide
    });
    const ringMesh = new THREE.Mesh(
      new THREE.RingGeometry(cfg.inner, cfg.outer, cfg.segs),
      ringMat
    );
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.y = 0.05;
    group.add(ringMesh);
    animatedMeshes.barrierMaterials.push({
      mat: ringMat,
      base: 0.82,
      amp: 0.16,
      speed: cfg.speed,
      phase: cfg.phase
    });
  }

  // Center court cross-lines (4 radiating glowing strips between inner & outer rings)
  const lineLen = r - 6.0;
  const lineGeo = new THREE.PlaneGeometry(0.32, lineLen);
  const lineMat = new THREE.MeshBasicMaterial({
    color: pal.primary,
    transparent: true,
    opacity: 0.5,
    side: THREE.DoubleSide
  });
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const strip = new THREE.Mesh(lineGeo, lineMat);
    strip.rotation.x = -Math.PI / 2;
    strip.rotation.z = -a;
    const midDist = 5.45 + lineLen * 0.5;
    strip.position.set(Math.sin(a) * midDist, 0.045, Math.cos(a) * midDist);
    group.add(strip);
  }

  // =========================================================================
  // 2. OCTAGON ENERGY TRIM & TRANSLUCENT BOUNDARY BARRIER PANELS
  // =========================================================================
  const vertices = [];
  for (let i = 0; i < sides; i++) {
    const theta = offsetAngle + i * step;
    vertices.push({
      x: Math.sin(theta) * outerR,
      z: Math.cos(theta) * outerR
    });
  }

  const sideLen = Math.hypot(
    vertices[1].x - vertices[0].x,
    vertices[1].z - vertices[0].z
  );
  const barrierHeight = 3.2;

  const panelMat = new THREE.MeshBasicMaterial({
    color: pal.panel,
    transparent: true,
    opacity: pal.panelOpacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  animatedMeshes.barrierMaterials.push({
    mat: panelMat,
    base: pal.panelOpacity,
    amp: 0.07,
    speed: 2.8,
    phase: 0.5
  });

  const panelGeo = new THREE.PlaneGeometry(sideLen - 0.7, barrierHeight - 0.35);
  const baseTrimGeo = new THREE.BoxGeometry(0.36, 0.28, sideLen);
  const topRailGeo = new THREE.BoxGeometry(0.18, 0.16, sideLen - 0.4);
  const midLaserGeo = new THREE.BoxGeometry(0.08, 0.08, sideLen - 0.6);

  const pylonBaseGeo = new THREE.CylinderGeometry(0.48, 0.62, barrierHeight + 0.6, 8);
  const pylonCapGeo = new THREE.CylinderGeometry(0.34, 0.46, 0.35, 8);

  for (let i = 0; i < sides; i++) {
    const v1 = vertices[i];
    const v2 = vertices[(i + 1) % sides];
    const midX = (v1.x + v2.x) * 0.5;
    const midZ = (v1.z + v2.z) * 0.5;
    const wallYaw = Math.atan2(v2.x - v1.x, v2.z - v1.z);

    // Glowing floor-level octagonal energy trim
    const baseTrim = new THREE.Mesh(baseTrimGeo, i % 2 === 0 ? purpleNeonMat : cyanNeonMat);
    baseTrim.position.set(midX, 0.14, midZ);
    baseTrim.rotation.y = wallYaw;
    group.add(baseTrim);

    // Translucent holographic bounce barrier panel
    const panel = new THREE.Mesh(panelGeo, panelMat);
    panel.position.set(midX, barrierHeight * 0.5 + 0.1, midZ);
    // PlaneGeometry faces +Z; rotating by wallYaw + PI/2 aligns its width along the wall
    panel.rotation.y = wallYaw + Math.PI / 2;
    group.add(panel);

    // Top glowing neon rail
    const topRail = new THREE.Mesh(topRailGeo, cyanNeonMat);
    topRail.position.set(midX, barrierHeight + 0.12, midZ);
    topRail.rotation.y = wallYaw;
    group.add(topRail);

    // Mid-height laser guide line for bounce clarity
    const midLaser = new THREE.Mesh(midLaserGeo, pinkNeonMat);
    midLaser.position.set(midX, barrierHeight * 0.52, midZ);
    midLaser.rotation.y = wallYaw;
    group.add(midLaser);

    // Corner energy pylon at vertex `v1`
    const pylon = new THREE.Mesh(pylonBaseGeo, darkMetalMat);
    pylon.position.set(v1.x, (barrierHeight + 0.6) * 0.5, v1.z);
    pylon.castShadow = true;
    group.add(pylon);

    const pylonCap = new THREE.Mesh(pylonCapGeo, i % 2 === 0 ? pinkNeonMat : cyanNeonMat);
    pylonCap.position.set(v1.x, barrierHeight + 0.72, v1.z);
    group.add(pylonCap);
  }

  // =========================================================================
  // 3. STYLED COVER BLOCKS WITH GLOWING NEON TOP EDGES
  // =========================================================================
  const neonMatCache = new Map();
  const bodyMatCache = new Map();
  const themeTrimPalette = [pal.primary, pal.secondary, pal.tertiary];
  const deckTintColor = new THREE.Color(pal.deck);

  for (let obIdx = 0; obIdx < obstacles.length; obIdx++) {
    const ob = obstacles[obIdx];
    // For non-default themes, harmonize cover block neon trim with the stadium theme palette
    const colorKey =
      theme === 'cyber' && ob.color
        ? ob.color
        : themeTrimPalette[obIdx % themeTrimPalette.length];

    if (!bodyMatCache.has(colorKey)) {
      const tinted = new THREE.Color(colorKey).lerp(deckTintColor, 0.54);
      bodyMatCache.set(
        colorKey,
        new THREE.MeshStandardMaterial({
          color: tinted,
          roughness: Math.max(0.18, pal.floorRoughness * 0.72),
          metalness: Math.min(0.65, pal.floorMetalness + 0.1)
        })
      );
    }
    if (!neonMatCache.has(colorKey)) {
      const mat = new THREE.MeshStandardMaterial({
        color: colorKey,
        emissive: colorKey,
        emissiveIntensity: 1.2,
        roughness: 0.2
      });
      neonMatCache.set(colorKey, mat);
      animatedMeshes.pulseMaterials.push({
        mat,
        base: 1.15,
        amp: 0.3,
        speed: 3.4,
        phase: neonMatCache.size * 1.1
      });
    }

    const bodyMat = bodyMatCache.get(colorKey);
    const edgeMat = neonMatCache.get(colorKey);

    // Main armored block
    const body = new THREE.Mesh(new THREE.BoxGeometry(ob.w, ob.h, ob.d), bodyMat);
    body.position.set(ob.x, ob.y, ob.z);
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    // Grounded dark base plinth
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(ob.w + 0.34, 0.24, ob.d + 0.34),
      darkMetalMat
    );
    plinth.position.set(ob.x, 0.12, ob.z);
    plinth.receiveShadow = true;
    group.add(plinth);

    // Glowing neon top edge frame (neon slab + inset dark top plate)
    const topY = ob.y + ob.h * 0.5;
    const neonRim = new THREE.Mesh(
      new THREE.BoxGeometry(ob.w + 0.14, 0.18, ob.d + 0.14),
      edgeMat
    );
    neonRim.position.set(ob.x, topY - 0.05, ob.z);
    group.add(neonRim);

    const insetW = Math.max(0.4, ob.w - 0.44);
    const insetD = Math.max(0.4, ob.d - 0.44);
    const topCap = new THREE.Mesh(
      new THREE.BoxGeometry(insetW, 0.2, insetD),
      capMat
    );
    topCap.position.set(ob.x, topY - 0.03, ob.z);
    topCap.receiveShadow = true;
    group.add(topCap);

    // Mid-height neon accent band
    const midBand = new THREE.Mesh(
      new THREE.BoxGeometry(ob.w + 0.06, 0.09, ob.d + 0.06),
      edgeMat
    );
    midBand.position.set(ob.x, ob.y, ob.z);
    group.add(midBand);
  }

  // =========================================================================
  // 4. FOUR TALL STADIUM SPOTLIGHT TOWERS OUTSIDE THE OCTAGON RIM
  // =========================================================================
  const towerHeight = 23;
  const towerDist = outerR + 6.2;

  const towerBaseGeo = new THREE.BoxGeometry(2.6, 2.0, 2.6);
  const towerMastGeo = new THREE.CylinderGeometry(0.45, 0.85, towerHeight, 6);
  const towerStripGeo = new THREE.BoxGeometry(0.24, towerHeight - 2.5, 0.24);
  const lampHousingGeo = new THREE.BoxGeometry(4.4, 1.8, 1.5);
  const lampFaceGeo = new THREE.BoxGeometry(3.8, 1.2, 0.2);

  // Volumetric light cone (open-ended, tip shifted to local origin)
  const beamLength = 26;
  const beamGeo = new THREE.ConeGeometry(6.8, beamLength, 14, 1, true);
  beamGeo.translate(0, -beamLength * 0.5, 0);

  for (let i = 0; i < 4; i++) {
    const angle = Math.PI / 4 + i * (Math.PI / 2);
    const tx = Math.sin(angle) * towerDist;
    const tz = Math.cos(angle) * towerDist;

    const towerGroup = new THREE.Group();
    towerGroup.position.set(tx, 0, tz);
    // Local +Z now points directly toward the center of the arena
    towerGroup.lookAt(0, 0, 0);

    const isCyan = i % 2 === 0;
    const accentMat = isCyan ? cyanNeonMat : pinkNeonMat;
    const beamColor = isCyan ? pal.beamA : pal.beamB;

    const base = new THREE.Mesh(towerBaseGeo, darkMetalMat);
    base.position.y = 1.0;
    towerGroup.add(base);

    const mast = new THREE.Mesh(towerMastGeo, darkMetalMat);
    mast.position.y = towerHeight * 0.5 + 0.8;
    towerGroup.add(mast);

    // Vertical glowing neon strip facing the arena
    const strip = new THREE.Mesh(towerStripGeo, accentMat);
    strip.position.set(0, towerHeight * 0.5 + 0.8, 0.68);
    towerGroup.add(strip);

    // Angled floodlight head at the top
    const headPivot = new THREE.Group();
    headPivot.position.set(0, towerHeight + 0.8, 0.8);
    headPivot.rotation.x = 0.42; // Tilt down into arena

    const housing = new THREE.Mesh(lampHousingGeo, darkMetalMat);
    headPivot.add(housing);

    const face = new THREE.Mesh(
      lampFaceGeo,
      new THREE.MeshBasicMaterial({ color: isCyan ? pal.lampFaceA : pal.lampFaceB })
    );
    face.position.z = 0.72;
    headPivot.add(face);
    towerGroup.add(headPivot);

    // Translucent volumetric spotlight beam cone (fast additive mesh, no heavy shadow maps)
    const beamMat = new THREE.MeshBasicMaterial({
      color: beamColor,
      transparent: true,
      opacity: 0.085,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const beam = new THREE.Mesh(beamGeo, beamMat);
    beam.position.set(0, towerHeight + 0.3, 1.2);
    // Aim cone (-Y) down and forward (+Z) toward mid-court
    beam.rotation.x = -Math.atan2(towerDist * 0.62, towerHeight);
    towerGroup.add(beam);

    animatedMeshes.spotlightCones.push({
      mat: beamMat,
      base: 0.085,
      amp: 0.03,
      speed: 1.8,
      phase: i * (Math.PI * 0.5)
    });

    group.add(towerGroup);
  }

  // =========================================================================
  // 5. FLOATING ROTATING ENERGY RINGS OVERHEAD
  // =========================================================================
  const outerRingGroup = new THREE.Group();
  outerRingGroup.position.set(0, 22.5, 0);
  const outerTorus = new THREE.Mesh(
    new THREE.TorusGeometry(r * 0.84, 0.32, 10, 32),
    purpleNeonMat
  );
  outerTorus.rotation.x = Math.PI / 2;
  outerRingGroup.add(outerTorus);

  // 8 glowing light nodes mounted around the outer ring so rotation reads clearly
  const nodeGeo = new THREE.OctahedronGeometry(0.65, 0);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const node = new THREE.Mesh(nodeGeo, i % 2 === 0 ? cyanNeonMat : pinkNeonMat);
    node.position.set(Math.cos(a) * r * 0.84, 0, Math.sin(a) * r * 0.84);
    outerRingGroup.add(node);
  }
  group.add(outerRingGroup);

  const midRingGroup = new THREE.Group();
  midRingGroup.position.set(0, 19.8, 0);
  const midTorus = new THREE.Mesh(
    new THREE.TorusGeometry(r * 0.52, 0.24, 10, 28),
    cyanNeonMat
  );
  midTorus.rotation.x = Math.PI / 2;
  midRingGroup.add(midTorus);

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const fin = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.35, 0.5), pinkNeonMat);
    fin.position.set(Math.cos(a) * r * 0.52, 0, Math.sin(a) * r * 0.52);
    fin.rotation.y = -a;
    midRingGroup.add(fin);
  }
  group.add(midRingGroup);

  const innerRingGroup = new THREE.Group();
  innerRingGroup.position.set(0, 17.8, 0);
  const innerTorus = new THREE.Mesh(
    new THREE.TorusGeometry(r * 0.24, 0.18, 8, 24),
    pinkNeonMat
  );
  innerTorus.rotation.x = Math.PI / 2;
  innerRingGroup.add(innerTorus);
  group.add(innerRingGroup);

  animatedMeshes.overheadRings.push(
    { mesh: outerRingGroup, baseY: 22.5, rotSpeed: 0.32, tiltAmp: 0.04, bobAmp: 0.45, bobSpeed: 1.1, phase: 0 },
    { mesh: midRingGroup, baseY: 19.8, rotSpeed: -0.58, tiltAmp: 0.08, bobAmp: 0.55, bobSpeed: 1.5, phase: 1.6 },
    { mesh: innerRingGroup, baseY: 17.8, rotSpeed: 0.95, tiltAmp: 0.12, bobAmp: 0.4, bobSpeed: 2.0, phase: 3.1 }
  );

  // =========================================================================
  // 6. GLOWING ARENA POWER-UP PADS & FLOATING HOLOGRAPHIC PICKUP ORBS
  // =========================================================================
  const padBaseGeo = new THREE.CylinderGeometry(1.68, 1.96, 0.22, 8);
  const padRingGeo = new THREE.TorusGeometry(1.56, 0.095, 8, 24);
  const padInnerDiscGeo = new THREE.CircleGeometry(1.42, 20);
  const padBeamGeo = new THREE.CylinderGeometry(1.18, 1.44, 2.9, 12, 1, true);
  const orbCoreGeo = new THREE.OctahedronGeometry(0.56, 1);
  const orbHaloGeo = new THREE.TorusGeometry(0.92, 0.055, 6, 22);
  const triplePipGeo = new THREE.SphereGeometry(0.17, 8, 8);
  const speedGyroGeo = new THREE.TorusGeometry(0.76, 0.05, 6, 18);

  const powerupMatCache = new Map();
  for (let i = 0; i < DODGEBALL_POWERUPS.length; i++) {
    const p = DODGEBALL_POWERUPS[i];
    if (!powerupMatCache.has(p.color)) {
      const neonMat = new THREE.MeshStandardMaterial({
        color: p.color,
        emissive: p.color,
        emissiveIntensity: 1.35,
        roughness: 0.18,
        metalness: 0.15
      });
      const holoCoreMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: p.color,
        emissiveIntensity: 1.65,
        roughness: 0.1,
        metalness: 0.1,
        transparent: true,
        opacity: 0.92
      });
      const discMat = new THREE.MeshBasicMaterial({
        color: p.color,
        transparent: true,
        opacity: 0.34,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const beamMat = new THREE.MeshBasicMaterial({
        color: p.color,
        transparent: true,
        opacity: 0.14,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      powerupMatCache.set(p.color, { neonMat, holoCoreMat, discMat, beamMat });
      animatedMeshes.pulseMaterials.push(
        { mat: neonMat, base: 1.3, amp: 0.4, speed: 4.0, phase: i * 1.3 },
        { mat: holoCoreMat, base: 1.6, amp: 0.45, speed: 4.6, phase: i * 1.3 + 0.7 }
      );
      animatedMeshes.barrierMaterials.push(
        { mat: discMat, base: 0.34, amp: 0.14, speed: 3.6, phase: i * 0.9 },
        { mat: beamMat, base: 0.14, amp: 0.06, speed: 3.1, phase: i * 1.1 }
      );
    }

    const { neonMat, holoCoreMat, discMat, beamMat } = powerupMatCache.get(p.color);
    const padGroup = new THREE.Group();
    padGroup.position.set(p.x, 0, p.z);

    // Armored octagonal projector pad
    const padBase = new THREE.Mesh(padBaseGeo, darkMetalMat);
    padBase.position.y = 0.11;
    padBase.receiveShadow = true;
    padGroup.add(padBase);

    // Glowing neon pad perimeter ring
    const padRing = new THREE.Mesh(padRingGeo, neonMat);
    padRing.rotation.x = Math.PI / 2;
    padRing.position.y = 0.22;
    padGroup.add(padRing);

    // Additive holographic emitter disc
    const padDisc = new THREE.Mesh(padInnerDiscGeo, discMat);
    padDisc.rotation.x = -Math.PI / 2;
    padDisc.position.y = 0.24;
    padGroup.add(padDisc);

    // Vertical holographic tractor/beacon column
    const padBeam = new THREE.Mesh(padBeamGeo, beamMat);
    padBeam.position.y = 1.65;
    padGroup.add(padBeam);

    // Floating holographic pickup orb assembly
    const orbGroup = new THREE.Group();
    const baseY = 1.95;
    orbGroup.position.y = baseY;

    const orbCore = new THREE.Mesh(orbCoreGeo, holoCoreMat);
    orbGroup.add(orbCore);

    const orbHalo = new THREE.Mesh(orbHaloGeo, neonMat);
    orbHalo.rotation.x = Math.PI * 0.32;
    orbGroup.add(orbHalo);

    // Distinct silhouette per power-up type
    const accentGroup = new THREE.Group();
    if (p.type === 'triple') {
      // 3 orbiting golden energy projectiles
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2;
        const pip = new THREE.Mesh(triplePipGeo, neonMat);
        pip.position.set(Math.cos(a) * 0.92, Math.sin(a) * 0.25, Math.sin(a) * 0.92);
        accentGroup.add(pip);
      }
    } else {
      // Twin high-speed tilted turbo gyro rings
      const gyroA = new THREE.Mesh(speedGyroGeo, neonMat);
      gyroA.rotation.x = Math.PI * 0.25;
      gyroA.rotation.y = Math.PI * 0.25;
      accentGroup.add(gyroA);

      const gyroB = new THREE.Mesh(speedGyroGeo, neonMat);
      gyroB.rotation.x = -Math.PI * 0.25;
      gyroB.rotation.z = Math.PI * 0.25;
      accentGroup.add(gyroB);
    }
    orbGroup.add(accentGroup);
    padGroup.add(orbGroup);
    group.add(padGroup);

    animatedMeshes.powerups.push({
      id: p.id,
      type: p.type,
      padGroup,
      orbGroup,
      orbCore,
      orbHalo,
      accentGroup,
      baseY,
      bobAmp: 0.34,
      bobSpeed: 2.7,
      spinSpeed: p.type === 'speed' ? 2.8 : 1.9,
      phase: i * (Math.PI * 0.5)
    });
  }

  // =========================================================================
  // 7. GIANT SUSPENDED 3D CYBER-SPORTS JUMBOTRON WITH EQUALIZER BARS
  // =========================================================================
  const jumbotronGroup = new THREE.Group();
  const jumboBaseY = 14.4;
  jumbotronGroup.position.set(0, jumboBaseY, 0);

  const screenBackMat = new THREE.MeshBasicMaterial({ color: pal.screenBack });
  const goldNeonMat = new THREE.MeshStandardMaterial({
    color: pal.accent,
    emissive: pal.accentEmissive,
    emissiveIntensity: 1.25,
    roughness: 0.2
  });
  animatedMeshes.pulseMaterials.push({
    mat: goldNeonMat,
    base: 1.25,
    amp: 0.35,
    speed: 3.8,
    phase: 0.9
  });

  // Main armored 4-sided cyber-sports chassis
  const jumboChassis = new THREE.Mesh(
    new THREE.BoxGeometry(8.6, 4.4, 8.6),
    darkMetalMat
  );
  jumbotronGroup.add(jumboChassis);

  // Glowing top & bottom neon crown frames
  const jumboTopFrame = new THREE.Mesh(
    new THREE.BoxGeometry(9.3, 0.34, 9.3),
    cyanNeonMat
  );
  jumboTopFrame.position.y = 2.34;
  jumbotronGroup.add(jumboTopFrame);

  const jumboMidCap = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 0.55, 7.2),
    capMat
  );
  jumboMidCap.position.y = 2.72;
  jumbotronGroup.add(jumboMidCap);

  const jumboBottomFrame = new THREE.Mesh(
    new THREE.BoxGeometry(9.3, 0.34, 9.3),
    pinkNeonMat
  );
  jumboBottomFrame.position.y = -2.34;
  jumbotronGroup.add(jumboBottomFrame);

  // Four vertical glowing corner neon bumpers
  const cornerPillarGeo = new THREE.BoxGeometry(0.42, 4.85, 0.42);
  for (let cx = -1; cx <= 1; cx += 2) {
    for (let cz = -1; cz <= 1; cz += 2) {
      const bumper = new THREE.Mesh(
        cornerPillarGeo,
        (cx * cz > 0) ? cyanNeonMat : purpleNeonMat
      );
      bumper.position.set(cx * 4.46, 0, cz * 4.46);
      jumbotronGroup.add(bumper);
    }
  }

  // Four suspension cables anchoring the Jumbotron to the overhead stadium canopy
  const cableGeo = new THREE.CylinderGeometry(0.11, 0.14, 8.6, 6);
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + i * (Math.PI / 2);
    const cable = new THREE.Mesh(cableGeo, darkMetalMat);
    cable.position.set(Math.sin(a) * 5.2, 6.2, Math.cos(a) * 5.2);
    cable.rotation.z = Math.sin(a) * -0.26;
    cable.rotation.x = Math.cos(a) * 0.26;
    jumbotronGroup.add(cable);
  }

  // Underside holographic energy emitter ring & downward pulse cone
  const underEmitterRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.2, 0.16, 8, 28),
    cyanNeonMat
  );
  underEmitterRing.rotation.x = Math.PI / 2;
  underEmitterRing.position.y = -2.62;
  jumbotronGroup.add(underEmitterRing);

  const underConeMat = new THREE.MeshBasicMaterial({
    color: pal.primary,
    transparent: true,
    opacity: 0.08,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const underCone = new THREE.Mesh(
    new THREE.ConeGeometry(5.6, 8.5, 16, 1, true),
    underConeMat
  );
  underCone.position.y = -6.8;
  jumbotronGroup.add(underCone);
  animatedMeshes.spotlightCones.push({
    mat: underConeMat,
    base: 0.075,
    amp: 0.035,
    speed: 2.6,
    phase: 0.4
  });

  // Shared geometries & spectrum materials for the 4 giant Jumbotron LED screens
  const screenBackGeo = new THREE.PlaneGeometry(7.7, 3.35);
  const tickerStripGeo = new THREE.BoxGeometry(7.7, 0.14, 0.12);
  const eqBarGeo = new THREE.BoxGeometry(0.5, 1.0, 0.14);
  const eqMats = pal.eqColors.map((hex) => new THREE.MeshBasicMaterial({ color: hex }));

  const eqCount = 9;
  const eqSpacing = 0.78;
  const eqBaseBottomY = -1.32;

  for (let face = 0; face < 4; face++) {
    const faceGroup = new THREE.Group();
    faceGroup.rotation.y = face * (Math.PI / 2);

    // Dark cyber-glass display backdrop
    const screen = new THREE.Mesh(screenBackGeo, screenBackMat);
    screen.position.set(0, 0, 4.33);
    faceGroup.add(screen);

    // Top & bottom glowing LED ticker rails
    const topTicker = new THREE.Mesh(tickerStripGeo, face % 2 === 0 ? cyanNeonMat : goldNeonMat);
    topTicker.position.set(0, 1.62, 4.36);
    faceGroup.add(topTicker);

    const botTicker = new THREE.Mesh(tickerStripGeo, face % 2 === 0 ? pinkNeonMat : cyanNeonMat);
    botTicker.position.set(0, -1.62, 4.36);
    faceGroup.add(botTicker);

    // 9 animated 3D energy equalizer bars per screen face
    for (let b = 0; b < eqCount; b++) {
      const distFromCenter = Math.abs(b - (eqCount - 1) * 0.5);
      const colorIdx = Math.min(eqMats.length - 1, Math.floor((b / eqCount) * eqMats.length));
      const bar = new THREE.Mesh(eqBarGeo, eqMats[colorIdx]);
      const bx = (b - (eqCount - 1) * 0.5) * eqSpacing;
      bar.position.set(bx, eqBaseBottomY + 0.5, 4.4);
      faceGroup.add(bar);

      animatedMeshes.equalizerBars.push({
        mesh: bar,
        baseBottomY: eqBaseBottomY,
        minH: 0.35,
        maxH: 2.55 - distFromCenter * 0.14,
        speed1: 4.2 + (b % 4) * 0.9,
        speed2: 7.1 + ((b + face) % 3) * 1.15,
        phase: b * 0.68 + face * 0.45
      });
    }

    jumbotronGroup.add(faceGroup);
  }

  group.add(jumbotronGroup);
  animatedMeshes.jumbotron = {
    mesh: jumbotronGroup,
    baseY: jumboBaseY,
    rotSpeed: 0.24,
    bobAmp: 0.38,
    bobSpeed: 1.35
  };

  // =========================================================================
  // 8. DRAMATIC EXPANDING FLOOR PULSE WAVES
  // =========================================================================
  const waveGeo = new THREE.RingGeometry(0.91, 1.0, 48);
  const waveConfigs = [
    { color: pal.primary, speed: 0.36, phase: 0.0, maxOpacity: 0.58 },
    { color: pal.secondary, speed: 0.36, phase: 0.333, maxOpacity: 0.52 },
    { color: pal.tertiary, speed: 0.36, phase: 0.666, maxOpacity: 0.52 }
  ];

  for (let i = 0; i < waveConfigs.length; i++) {
    const cfg = waveConfigs[i];
    const waveMat = new THREE.MeshBasicMaterial({
      color: cfg.color,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const waveMesh = new THREE.Mesh(waveGeo, waveMat);
    waveMesh.rotation.x = -Math.PI / 2;
    waveMesh.position.y = 0.065 + i * 0.004;
    group.add(waveMesh);

    animatedMeshes.floorWaves.push({
      mesh: waveMesh,
      mat: waveMat,
      minR: 3.4,
      maxR: r - 0.5,
      speed: cfg.speed,
      phase: cfg.phase,
      maxOpacity: cfg.maxOpacity
    });
  }

  return { animatedMeshes };
}

/**
 * Smoothly rotates the overhead stadium rings, animates power-up orbs,
 * Jumbotron equalizer bars, expanding floor pulse waves, and pulses court accents.
 *
 * @param {object} animatedMeshes
 * @param {number} dt
 * @param {number} timeSec
 */
export function updateDodgeballWorld(animatedMeshes, dt, timeSec) {
  if (!animatedMeshes) return;

  const t = typeof timeSec === 'number' ? timeSec : 0;
  const delta = typeof dt === 'number' ? dt : 0;

  // Rotate & gently bob overhead energy rings
  if (animatedMeshes.overheadRings) {
    for (let i = 0; i < animatedMeshes.overheadRings.length; i++) {
      const item = animatedMeshes.overheadRings[i];
      item.mesh.rotation.y += item.rotSpeed * delta;
      item.mesh.rotation.x = Math.sin(t * 0.8 + item.phase) * item.tiltAmp;
      item.mesh.rotation.z = Math.cos(t * 0.7 + item.phase) * item.tiltAmp;
      item.mesh.position.y = item.baseY + Math.sin(t * item.bobSpeed + item.phase) * item.bobAmp;
    }
  }

  // Pulse emissive neon trim, court highlights, and cover-block edges
  if (animatedMeshes.pulseMaterials) {
    for (let i = 0; i < animatedMeshes.pulseMaterials.length; i++) {
      const p = animatedMeshes.pulseMaterials[i];
      p.mat.emissiveIntensity = p.base + Math.sin(t * p.speed + p.phase) * p.amp;
    }
  }

  // Pulse translucent boundary panels & court ring opacity
  if (animatedMeshes.barrierMaterials) {
    for (let i = 0; i < animatedMeshes.barrierMaterials.length; i++) {
      const b = animatedMeshes.barrierMaterials[i];
      b.mat.opacity = b.base + Math.sin(t * b.speed + b.phase) * b.amp;
    }
  }

  // Gently shimmer stadium spotlight beams
  if (animatedMeshes.spotlightCones) {
    for (let i = 0; i < animatedMeshes.spotlightCones.length; i++) {
      const c = animatedMeshes.spotlightCones[i];
      c.mat.opacity = c.base + Math.sin(t * c.speed + c.phase) * c.amp;
    }
  }

  // Bob & spin floating holographic power-up orbs
  if (animatedMeshes.powerups) {
    for (let i = 0; i < animatedMeshes.powerups.length; i++) {
      const pu = animatedMeshes.powerups[i];
      pu.orbGroup.position.y = pu.baseY + Math.sin(t * pu.bobSpeed + pu.phase) * pu.bobAmp;
      pu.orbCore.rotation.y += pu.spinSpeed * delta;
      pu.orbCore.rotation.x = Math.sin(t * 1.9 + pu.phase) * 0.45;
      pu.orbHalo.rotation.z -= pu.spinSpeed * 1.15 * delta;
      pu.orbHalo.rotation.x = Math.PI * 0.32 + Math.cos(t * 1.5 + pu.phase) * 0.28;
      pu.accentGroup.rotation.y -= pu.spinSpeed * 1.45 * delta;
      pu.accentGroup.rotation.x = Math.sin(t * 2.2 + pu.phase) * 0.35;
    }
  }

  // Hover & rotate the suspended 3D Cyber-Sports Jumbotron
  if (animatedMeshes.jumbotron) {
    const jb = animatedMeshes.jumbotron;
    jb.mesh.rotation.y += jb.rotSpeed * delta;
    jb.mesh.position.y = jb.baseY + Math.sin(t * jb.bobSpeed) * jb.bobAmp;
  }

  // Animate 3D Jumbotron energy equalizer bars
  if (animatedMeshes.equalizerBars) {
    for (let i = 0; i < animatedMeshes.equalizerBars.length; i++) {
      const eq = animatedMeshes.equalizerBars[i];
      const waveA = 0.5 + 0.5 * Math.sin(t * eq.speed1 + eq.phase);
      const waveB = 0.5 + 0.5 * Math.sin(t * eq.speed2 - eq.phase * 1.3);
      const level = waveA * 0.65 + waveB * 0.35;
      const h = eq.minH + (eq.maxH - eq.minH) * level;
      eq.mesh.scale.y = h;
      eq.mesh.position.y = eq.baseBottomY + h * 0.5;
    }
  }

  // Expand dramatic floor pulse waves from center to octagonal perimeter
  if (animatedMeshes.floorWaves) {
    for (let i = 0; i < animatedMeshes.floorWaves.length; i++) {
      const w = animatedMeshes.floorWaves[i];
      const progress = ((t * w.speed + w.phase) % 1 + 1) % 1;
      // Ease-out expansion for energetic shockwave feel
      const eased = 1 - Math.pow(1 - progress, 2);
      const radius = w.minR + (w.maxR - w.minR) * eased;
      w.mesh.scale.set(radius, radius, 1);

      // Smooth fade-in then graceful fade-out toward the outer rim
      const fadeIn = progress < 0.12 ? progress / 0.12 : 1;
      const fadeOut = progress > 0.12 ? Math.pow(1 - (progress - 0.12) / 0.88, 1.5) : 1;
      w.mat.opacity = w.maxOpacity * fadeIn * fadeOut;
    }
  }
}
