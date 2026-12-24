import * as THREE from 'three';

const EMOTE_DURATION = 2.4;

const TEAM_COLORS = {
  red: { color: 0xef4444, emissive: 0xdc2626, hex: '#ef4444', border: '#fca5a5' },
  blue: { color: 0x3b82f6, emissive: 0x2563eb, hex: '#3b82f6', border: '#93c5fd' }
};

const DRIFT_TIER_COLORS = [
  null,
  { color: 0x38bdf8, emissive: 0x0ea5e9 }, // Tier 1: Electric Blue/Cyan
  { color: 0xf97316, emissive: 0xfacc15 }, // Tier 2: Blazing Orange/Gold
  { color: 0xe879f9, emissive: 0xc026d3 }  // Tier 3+: Ultra Magenta/Violet
];

/**
 * Computes a dynamic trail color for a given trail type and time (in seconds).
 * Returns null if trailType is 'none' or unrecognized.
 * Pass an optional `outColor` (THREE.Color) to avoid per-frame allocations.
 */
export function getTrailColor(trailType, nowSec = 0, outColor = null) {
  if (!trailType || trailType === 'none') return null;
  const target = outColor || new THREE.Color();

  if (trailType === 'rainbow') {
    const hue = ((nowSec * 0.45) % 1 + 1) % 1;
    target.setHSL(hue, 0.95, 0.58);
    return target;
  }
  if (trailType === 'fire') {
    const t = 0.5 + 0.5 * Math.sin(nowSec * 14);
    target.setRGB(1.0, 0.28 + t * 0.55, 0.05 + t * 0.12);
    return target;
  }
  if (trailType === 'frost') {
    const t = 0.5 + 0.5 * Math.sin(nowSec * 6);
    target.setRGB(0.35 + t * 0.42, 0.8 + t * 0.16, 1.0);
    return target;
  }
  if (trailType === 'neon') {
    const t = 0.5 + 0.5 * Math.sin(nowSec * 8);
    // Oscillates between electric magenta (#ec4899) and neon cyan (#22d3ee)
    target.setRGB(0.14 + t * 0.8, 0.83 - t * 0.55, 0.93 - t * 0.33);
    return target;
  }
  return null;
}

function makeNameSprite(name, isIt = false, team = null) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  const teamInfo = team && TEAM_COLORS[team] ? TEAM_COLORS[team] : null;

  ctx.clearRect(0, 0, 256, 64);
  if (isIt) {
    ctx.fillStyle = 'rgba(220, 38, 38, 0.96)';
  } else if (team === 'red') {
    ctx.fillStyle = 'rgba(153, 27, 27, 0.84)';
  } else if (team === 'blue') {
    ctx.fillStyle = 'rgba(30, 58, 138, 0.84)';
  } else {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
  }

  ctx.beginPath();
  ctx.roundRect(10, 8, 236, 48, 24);
  ctx.fill();

  ctx.strokeStyle = isIt ? '#fde047' : (teamInfo ? teamInfo.border : 'rgba(255,255,255,0.35)');
  ctx.lineWidth = isIt ? 4.5 : 3;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = isIt ? 'bold 23px Fredoka, sans-serif' : 'bold 24px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(name, 128, 33, 212);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(isIt ? 4.15 : 3.4, isIt ? 1.04 : 0.85, 1);
  sprite.position.y = isIt ? 3.05 : 2.95;
  return { sprite, canvas, ctx, tex, mat };
}

function createEmoteBubble() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 112;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthTest: false,
    opacity: 0
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.5, 1.1, 1);
  sprite.position.y = 3.9;
  sprite.visible = false;

  let remaining = 0;

  function show(text) {
    const label = String(text ?? '').trim();
    if (!label) return;

    ctx.clearRect(0, 0, 256, 112);

    // Speech bubble body
    ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
    ctx.beginPath();
    ctx.roundRect(22, 10, 212, 74, 26);
    ctx.fill();

    // Pointer tail
    ctx.beginPath();
    ctx.moveTo(114, 82);
    ctx.lineTo(128, 102);
    ctx.lineTo(142, 82);
    ctx.closePath();
    ctx.fill();

    // Crisp outline
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(22, 10, 212, 74, 26);
    ctx.stroke();

    // Text / Emoji
    ctx.fillStyle = '#0f172a';
    const fontSize = label.length <= 3 ? 44 : label.length <= 8 ? 30 : 22;
    ctx.font = `bold ${fontSize}px Fredoka, "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 128, 49, 192);

    tex.needsUpdate = true;
    remaining = EMOTE_DURATION;
    sprite.visible = true;
    mat.opacity = 1;
    sprite.position.y = 3.85;
    sprite.scale.set(0.3, 0.13, 1);
  }

  function update(dt) {
    if (remaining <= 0) return;
    remaining -= dt;
    if (remaining <= 0) {
      remaining = 0;
      sprite.visible = false;
      mat.opacity = 0;
      return;
    }

    const elapsed = EMOTE_DURATION - remaining;
    // Pop-in spring scale during first 0.2s
    let pop = 1;
    if (elapsed < 0.2) {
      const p = elapsed / 0.2;
      pop = p < 0.7 ? (p / 0.7) * 1.16 : 1.16 - ((p - 0.7) / 0.3) * 0.16;
    }
    sprite.scale.set(2.5 * pop, 1.1 * pop, 1);

    // Gentle upward drift & bob
    sprite.position.y = 3.88 + Math.min(elapsed * 0.18, 0.32) + Math.sin(elapsed * 6) * 0.05;

    // Fade out during last 0.45s
    mat.opacity = remaining < 0.45 ? Math.max(0, remaining / 0.45) : 1;
  }

  function dispose() {
    tex.dispose();
    mat.dispose();
  }

  return { sprite, show, update, dispose };
}

function buildHat(hatType) {
  const g = new THREE.Group();
  if (!hatType || hatType === 'none') return g;

  if (hatType === 'crown') {
    const mat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.55, roughness: 0.22 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.37, 0.32, 8), mat);
    base.position.y = 0.16;
    g.add(base);

    const gemMat = new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.45,
      roughness: 0.15,
      metalness: 0.2
    });
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.26, 4), mat);
      tip.position.set(Math.cos(a) * 0.33, 0.41, Math.sin(a) * 0.33);
      g.add(tip);

      const gem = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), gemMat);
      gem.position.set(Math.cos(a) * 0.4, 0.17, Math.sin(a) * 0.4);
      g.add(gem);
    }
  } else if (hatType === 'cap') {
    const mat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.32, metalness: 0.1 });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.52, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat);
    g.add(dome);
    const brim = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.08, 0.56), mat);
    brim.position.set(0, 0.04, 0.37);
    g.add(brim);
    const button = new THREE.Mesh(
      new THREE.SphereGeometry(0.07, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 })
    );
    button.position.y = 0.52;
    g.add(button);
  } else if (hatType === 'cone') {
    const mat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.35, metalness: 0.08 });
    const lip = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.56, 0.07, 12), mat);
    lip.position.y = 0.035;
    g.add(lip);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.85, 14), mat);
    cone.position.y = 0.44;
    g.add(cone);
    const stripe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.32, 0.16, 14),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.15, roughness: 0.25 })
    );
    stripe.position.y = 0.37;
    g.add(stripe);
  } else if (hatType === 'halo') {
    const mat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfacc15,
      emissiveIntensity: 0.95,
      roughness: 0.2
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.07, 10, 26), mat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.45;
    ring.name = 'haloRing';
    g.add(ring);
  } else if (hatType === 'tophat') {
    const mat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.38, metalness: 0.2 });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.64, 0.08, 18), mat);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.4, 0.66, 18), mat);
    top.position.y = 0.35;
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.412, 0.12, 18),
      new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.3 })
    );
    band.position.y = 0.14;
    g.add(brim, top, band);
  } else if (hatType === 'viking') {
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.68, roughness: 0.28 });
    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.6, roughness: 0.3 });
    const hornMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.35, metalness: 0.05 });

    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.54, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), steelMat);
    g.add(dome);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.53, 0.065, 8, 20), bronzeMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.03;
    g.add(rim);

    const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.14, 0.92), bronzeMat);
    ridge.position.y = 0.5;
    g.add(ridge);

    for (const side of [-1, 1]) {
      const hornBase = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.34, 8), hornMat);
      hornBase.position.set(side * 0.54, 0.25, 0);
      hornBase.rotation.z = -side * 1.15;
      g.add(hornBase);

      const hornTip = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.38, 8), hornMat);
      hornTip.position.set(side * 0.74, 0.46, 0.02);
      hornTip.rotation.z = -side * 0.35;
      g.add(hornTip);
    }
  } else if (hatType === 'wizard') {
    const hatMat = new THREE.MeshStandardMaterial({ color: 0x4338ca, roughness: 0.36, metalness: 0.15 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0xfacc15,
      emissiveIntensity: 0.65,
      roughness: 0.2
    });

    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.78, 0.07, 18), hatMat);
    brim.position.y = 0.03;
    g.add(brim);

    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.46, 1.05, 16), hatMat);
    cone.position.set(0, 0.52, -0.05);
    cone.rotation.x = -0.14;
    g.add(cone);

    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.45, 0.11, 16), goldMat);
    band.position.set(0, 0.12, -0.01);
    g.add(band);

    // Starry accents around the pointed cone
    const starPositions = [
      [0.24, 0.42, 0.2],
      [-0.22, 0.56, 0.14],
      [0.04, 0.78, 0.09],
      [-0.14, 0.36, -0.26]
    ];
    const starGeo = new THREE.OctahedronGeometry(0.075, 0);
    for (const [sx, sy, sz] of starPositions) {
      const star = new THREE.Mesh(starGeo, goldMat);
      star.position.set(sx, sy, sz);
      star.rotation.set(0.4, 0.6, 0.3);
      g.add(star);
    }
  } else if (hatType === 'headphones') {
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.25, metalness: 0.55 });
    const cushionMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.65 });
    const glowMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x22d3ee,
      emissiveIntensity: 1.5,
      roughness: 0.2
    });

    // Arched headband sitting over the head
    const arch = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.065, 8, 22, Math.PI), frameMat);
    arch.position.y = -0.34;
    g.add(arch);

    for (const side of [-1, 1]) {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.16, 16), frameMat);
      cup.rotation.z = Math.PI / 2;
      cup.position.set(side * 0.6, -0.36, 0);
      g.add(cup);

      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.08, 14), cushionMat);
      pad.rotation.z = Math.PI / 2;
      pad.position.set(side * 0.52, -0.36, 0);
      g.add(pad);

      const ledRing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.032, 8, 18), glowMat);
      ledRing.rotation.y = Math.PI / 2;
      ledRing.position.set(side * 0.685, -0.36, 0);
      g.add(ledRing);
    }
  }

  return g;
}

function buildVisor(visorType) {
  const g = new THREE.Group();
  if (!visorType || visorType === 'none') return g;

  if (visorType === 'shades') {
    const lensMat = new THREE.MeshStandardMaterial({
      color: 0x090d16,
      roughness: 0.08,
      metalness: 0.85
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      roughness: 0.2,
      metalness: 0.8
    });

    for (const side of [-0.21, 0.21]) {
      const lens = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.19, 0.06), lensMat);
      lens.position.set(side, 1.38, 0.57);
      g.add(lens);

      const frameTop = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.035, 0.075), goldMat);
      frameTop.position.set(side, 1.47, 0.57);
      g.add(frameTop);

      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.44), goldMat);
      arm.position.set(Math.sign(side) * 0.39, 1.41, 0.36);
      g.add(arm);
    }
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 0.06), goldMat);
    bridge.position.set(0, 1.42, 0.57);
    g.add(bridge);
  } else if (visorType === 'cyber') {
    const neonMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.6,
      roughness: 0.12,
      metalness: 0.25,
      transparent: true,
      opacity: 0.88
    });
    const mountMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.25 });

    const shield = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.23, 0.14), neonMat);
    shield.position.set(0, 1.38, 0.55);
    g.add(shield);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.045, 0.17), mountMat);
    brow.position.set(0, 1.5, 0.54);
    g.add(brow);

    for (const side of [-0.46, 0.46]) {
      const pod = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.18, 0.32), mountMat);
      pod.position.set(side, 1.38, 0.42);
      g.add(pod);
    }
  } else if (visorType === 'goggles') {
    const strapMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.65 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.65, roughness: 0.25 });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.55,
      roughness: 0.1,
      metalness: 0.45,
      transparent: true,
      opacity: 0.86
    });

    const strap = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.055, 8, 22), strapMat);
    strap.rotation.x = Math.PI / 2;
    strap.position.set(0, 1.39, 0);
    g.add(strap);

    for (const side of [-0.21, 0.21]) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.042, 10, 18), rimMat);
      rim.position.set(side, 1.39, 0.56);
      g.add(rim);

      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.05, 16), glassMat);
      lens.rotation.x = Math.PI / 2;
      lens.position.set(side, 1.39, 0.55);
      g.add(lens);
    }
  }

  return g;
}

export function createAvatar(player) {
  const root = new THREE.Group();
  const bodyColor = new THREE.Color(player.color || '#38bdf8');
  const bodyMat = new THREE.MeshStandardMaterial({
    color: bodyColor,
    roughness: 0.28,
    metalness: 0.15
  });

  // Character body group (animates bounce & tilt)
  const charGroup = new THREE.Group();
  root.add(charGroup);

  // Rounder, cuter stylized capsule torso
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.54, 0.46, 10, 18), bodyMat);
  torso.position.y = 1.12;
  torso.castShadow = true;
  charGroup.add(torso);

  // Articulated goofy cartoon legs (hip pivots + legs + big floppy shoes!)
  const footColor = bodyColor.clone().multiplyScalar(0.74);
  const footMat = new THREE.MeshStandardMaterial({ color: footColor, roughness: 0.35, metalness: 0.12 });
  const legGeo = new THREE.CapsuleGeometry(0.12, 0.26, 6, 10);
  const shoeGeo = new THREE.SphereGeometry(0.21, 10, 8);

  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.24, 0.56, 0);
  const leftLegMesh = new THREE.Mesh(legGeo, bodyMat);
  leftLegMesh.position.y = -0.2;
  const leftFoot = new THREE.Mesh(shoeGeo, footMat);
  leftFoot.scale.set(0.95, 0.62, 1.38);
  leftFoot.position.set(0, -0.4, 0.08);
  leftLegPivot.add(leftLegMesh, leftFoot);

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.24, 0.56, 0);
  const rightLegMesh = new THREE.Mesh(legGeo, bodyMat);
  rightLegMesh.position.y = -0.2;
  const rightFoot = new THREE.Mesh(shoeGeo, footMat);
  rightFoot.scale.set(0.95, 0.62, 1.38);
  rightFoot.position.set(0, -0.4, 0.08);
  rightLegPivot.add(rightLegMesh, rightFoot);
  charGroup.add(leftLegPivot, rightLegPivot);

  // Articulated floppy cartoon arms (shoulder pivots + noodle arms + round hands!)
  const armGeo = new THREE.CapsuleGeometry(0.11, 0.34, 6, 10);
  const handGeo = new THREE.SphereGeometry(0.15, 8, 8);

  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.56, 1.24, 0);
  const leftArmMesh = new THREE.Mesh(armGeo, bodyMat);
  leftArmMesh.position.y = -0.22;
  const leftHand = new THREE.Mesh(handGeo, footMat);
  leftHand.position.y = -0.45;
  leftArmPivot.add(leftArmMesh, leftHand);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.56, 1.24, 0);
  const rightArmMesh = new THREE.Mesh(armGeo, bodyMat);
  rightArmMesh.position.y = -0.22;
  const rightHand = new THREE.Mesh(handGeo, footMat);
  rightHand.position.y = -0.45;
  rightArmPivot.add(rightArmMesh, rightHand);
  charGroup.add(leftArmPivot, rightArmPivot);

  // Glossy eyes with specular highlights + rosy blush cheeks (facing +Z)
  const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.15, metalness: 0.05 });
  const pupilMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15 });
  const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const blushMat = new THREE.MeshStandardMaterial({
    color: 0xfb7185,
    roughness: 0.45,
    transparent: true,
    opacity: 0.48
  });

  for (const side of [-0.21, 0.21]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 12), eyeWhiteMat);
    eye.position.set(side, 1.38, 0.49);
    charGroup.add(eye);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.082, 10, 10), pupilMat);
    pupil.position.set(side, 1.38, 0.595);
    charGroup.add(pupil);

    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.028, 6, 6), glintMat);
    glint.position.set(side + 0.032, 1.415, 0.66);
    charGroup.add(glint);

    const blush = new THREE.Mesh(new THREE.SphereGeometry(0.105, 10, 8), blushMat);
    blush.scale.set(1.25, 0.65, 0.45);
    blush.position.set(Math.sign(side) * 0.35, 1.23, 0.49);
    charGroup.add(blush);
  }

  // Hat
  const hat = buildHat(player.hat || 'none');
  hat.position.y = 1.82;
  charGroup.add(hat);

  // Visor
  const visor = buildVisor(player.visor || 'none');
  charGroup.add(visor);

  // Glowing Team Ring / Band around torso (Red vs Blue readability)
  const teamBandMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffffff,
    emissiveIntensity: 1.15,
    roughness: 0.25,
    metalness: 0.2
  });
  const teamBand = new THREE.Mesh(new THREE.TorusGeometry(0.605, 0.07, 10, 24), teamBandMat);
  teamBand.rotation.x = Math.PI / 2;
  teamBand.position.y = 0.92;
  teamBand.visible = false;
  charGroup.add(teamBand);

  const teamGroundMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.55
  });
  const teamGroundRing = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.9, 24), teamGroundMat);
  teamGroundRing.rotation.x = -Math.PI / 2;
  teamGroundRing.position.y = 0.08;
  teamGroundRing.visible = false;
  root.add(teamGroundRing);

  // Glowing Trail Accent (orb/crystal trailing at back when trail !== 'none')
  const trailType = player.trail || 'none';
  const trailAccentMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.5,
    roughness: 0.15,
    transparent: true,
    opacity: 0.9
  });
  const trailAccent = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 1), trailAccentMat);
  trailAccent.position.set(0, 0.92, -0.74);
  trailAccent.visible = trailType !== 'none';
  charGroup.add(trailAccent);

  // Hover-Kart shell (visible only in 'kart' minigame)
  const kartGroup = new THREE.Group();
  kartGroup.visible = false;
  const hullMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.24, metalness: 0.35 });
  const hull = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.44, 2.6), hullMat);
  hull.position.y = 0.44;
  hull.castShadow = true;
  kartGroup.add(hull);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.86, 1.02, 4), hullMat);
  nose.rotation.x = Math.PI / 2;
  nose.rotation.y = Math.PI / 4;
  nose.position.set(0, 0.44, 1.75);
  kartGroup.add(nose);

  // Glowing hover-kart windshield
  const windshieldMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.55,
    roughness: 0.1,
    metalness: 0.3,
    transparent: true,
    opacity: 0.58
  });
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.42, 0.08), windshieldMat);
  windshield.position.set(0, 0.84, 0.88);
  windshield.rotation.x = -0.52;
  kartGroup.add(windshield);

  // Rear Spoiler (twin struts + angled wing)
  const spoilerMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.5 });
  for (const side of [-0.56, 0.56]) {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.48, 0.16), spoilerMat);
    strut.position.set(side, 0.82, -1.12);
    kartGroup.add(strut);
  }
  const wing = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.09, 0.36), hullMat);
  wing.position.set(0, 1.06, -1.16);
  wing.rotation.x = 0.18;
  kartGroup.add(wing);

  // Twin glowing thrusters
  const thrusterMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.6
  });
  for (const side of [-0.55, 0.55]) {
    const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.8, 10), thrusterMat);
    pod.rotation.x = Math.PI / 2;
    pod.position.set(side, 0.42, -1.35);
    kartGroup.add(pod);
  }

  // Drift spark emitter meshes (left & right rear spark bursts)
  const driftSparks = new THREE.Group();
  driftSparks.visible = false;
  const sparkMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 2.2,
    roughness: 0.15
  });
  const sparkGeo = new THREE.ConeGeometry(0.095, 0.52, 5);
  const sparkMeshes = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const sMesh = new THREE.Mesh(sparkGeo, sparkMat);
      sMesh.position.set(side * (0.76 + i * 0.1), 0.24 + i * 0.08, -1.38 - i * 0.12);
      sMesh.rotation.x = -Math.PI / 2 + (i - 1) * 0.25;
      sMesh.rotation.z = side * (0.35 + i * 0.18);
      driftSparks.add(sMesh);
      sparkMeshes.push(sMesh);
    }
  }
  kartGroup.add(driftSparks);
  kartGroup.driftSparks = driftSparks;
  root.add(kartGroup);

  // Blaster Cannon (visible only in 'dodgeball' minigame)
  const blasterGroup = new THREE.Group();
  blasterGroup.visible = false;
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.24, 1.0, 10),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.6, roughness: 0.2 })
  );
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0.68, 1.05, 0.55);
  const muzzle = new THREE.Mesh(
    new THREE.TorusGeometry(0.19, 0.05, 8, 16),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.2 })
  );
  muzzle.position.set(0.68, 1.05, 1.05);
  blasterGroup.add(barrel, muzzle);
  charGroup.add(blasterGroup);

  // Glowing Sumo Belt (visible only in 'sumo' minigame)
  const sumoBeltGroup = new THREE.Group();
  sumoBeltGroup.visible = false;
  const sumoMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.85,
    roughness: 0.28,
    metalness: 0.35
  });
  const sumoStrap = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.12, 12, 24), sumoMat);
  sumoStrap.rotation.x = Math.PI / 2;
  sumoStrap.position.y = 0.8;
  const sumoKnot = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.36, 0.14), sumoMat);
  sumoKnot.position.set(0, 0.66, 0.62);
  sumoBeltGroup.add(sumoStrap, sumoKnot);
  charGroup.add(sumoBeltGroup);

  // "IT" Sub-Mode-Aware Danger Zone Ring + Tall Sky Beacon + Floating Overhead Hazard Marker
  const itRingMat = new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide, transparent: true, opacity: 0.92 });
  const itRing = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.55, 28), itRingMat);
  itRing.rotation.x = -Math.PI / 2;
  itRing.position.y = 0.12;
  itRing.visible = false;
  root.add(itRing);

  const itOuterRingMat = new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide, transparent: true, opacity: 0.82 });
  const itOuterRing = new THREE.Mesh(new THREE.RingGeometry(1.78, 2.15, 28), itOuterRingMat);
  itOuterRing.rotation.x = -Math.PI / 2;
  itOuterRing.position.y = 0.1;
  itOuterRing.visible = false;
  root.add(itOuterRing);

  const itBeaconMat = new THREE.MeshBasicMaterial({
    color: 0xef4444,
    transparent: true,
    opacity: 0.34,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const itBeacon = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.72, 10.5, 12, 1, true), itBeaconMat);
  itBeacon.position.y = 5.4;
  itBeacon.visible = false;
  root.add(itBeacon);

  const itHazardMarker = new THREE.Group();
  const itHazardMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xef4444,
    emissiveIntensity: 1.4,
    roughness: 0.15,
    metalness: 0.2
  });
  const itHazardCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.46, 0), itHazardMat);
  itHazardCore.scale.set(0.95, 1.35, 0.95);
  const itHazardRingMat = new THREE.MeshBasicMaterial({
    color: 0xfacc15,
    transparent: true,
    opacity: 0.92
  });
  const itHazardRing = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.08, 8, 20), itHazardRingMat);
  itHazardRing.rotation.x = Math.PI / 2;
  itHazardMarker.add(itHazardCore, itHazardRing);
  itHazardMarker.position.y = 4.05;
  itHazardMarker.visible = false;
  root.add(itHazardMarker);

  // Translucent glossy 3D Ice Block when frozen (fast MeshStandardMaterial — zero extra render pass!)
  const iceBlock = new THREE.Group();
  const iceCube = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 2.35, 1.75),
    new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      roughness: 0.12,
      metalness: 0.18,
      transparent: true,
      opacity: 0.52
    })
  );
  iceCube.position.y = 1.18;
  const iceWire = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 2.4, 1.8),
    new THREE.MeshBasicMaterial({ color: 0xe0f2fe, wireframe: true, transparent: true, opacity: 0.45 })
  );
  iceWire.position.y = 1.18;
  iceBlock.add(iceCube, iceWire);
  iceBlock.visible = false;
  root.add(iceBlock);

  // 3D Ticking Bomb above head (Hot Potato Tag!)
  const bombGroup = new THREE.Group();
  const bombBody = new THREE.Mesh(
    new THREE.SphereGeometry(0.46, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, emissive: 0xef4444, emissiveIntensity: 0.45, roughness: 0.3 })
  );
  const bombFuse = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 0.35, 8),
    new THREE.MeshBasicMaterial({ color: 0xfacc15 })
  );
  bombFuse.position.y = 0.5;
  const bombSpark = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.18, 0),
    new THREE.MeshBasicMaterial({ color: 0xf97316 })
  );
  bombSpark.position.y = 0.72;
  bombGroup.add(bombBody, bombFuse, bombSpark);
  bombGroup.position.y = 2.65;
  bombGroup.visible = false;
  root.add(bombGroup);

  // Golden Hill-King Halo (King of the Hill!)
  const hillCrownAura = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.1, 8, 24),
    new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.9 })
  );
  hillCrownAura.rotation.x = Math.PI / 2;
  hillCrownAura.position.y = 2.35;
  hillCrownAura.visible = false;
  root.add(hillCrownAura);

  // Cyan/Gold/Light Energy Ring (Turbo Boost / Triple-Shot / Super Star / Red Light!)
  const boostAuraMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.78 });
  const boostAura = new THREE.Mesh(new THREE.RingGeometry(0.8, 1.15, 24), boostAuraMat);
  boostAura.rotation.x = -Math.PI / 2;
  boostAura.position.y = 0.16;
  boostAura.visible = false;
  root.add(boostAura);

  const IT_STYLES = {
    classic: { inner: 0xef4444, outer: 0xfacc15, beacon: 0xef4444, emissive: 0xef4444, showBeacon: true, prefix: '⚠️ IT · ' },
    virus: { inner: 0x22c55e, outer: 0xa3e635, beacon: 0x22c55e, emissive: 0x16a34a, showBeacon: true, prefix: '🦠 IT · ' },
    freeze: { inner: 0x38bdf8, outer: 0xe0f2fe, beacon: 0x38bdf8, emissive: 0x0284c7, showBeacon: true, prefix: '❄️ IT · ' },
    hotpotato: { inner: 0xf97316, outer: 0xfacc15, beacon: 0xf97316, emissive: 0xea580c, showBeacon: true, prefix: '💣 BOMB · ' },
    vampire: { inner: 0xa855f7, outer: 0xdc2626, beacon: 0x9333ea, emissive: 0x7e22ce, showBeacon: true, prefix: '🧛 IT · ' },
    juggernaut: { inner: 0xdc2626, outer: 0xfacc15, beacon: 0xfacc15, emissive: 0xb91c1c, showBeacon: true, prefix: '👹 IT · ' }
  };

  // Floating Nameplate & Emote Bubble
  let currentTeam = player.team || null;
  let currentMode = 'default';
  let currentItSubMode = 'classic';
  let animTime = Math.random() * 10;
  const tmpTrailColor = new THREE.Color();

  const label = makeNameSprite(player.name, false, currentTeam);
  root.add(label.sprite);

  const emote = createEmoteBubble();
  root.add(emote.sprite);

  function applyTeamVisuals(team) {
    const info = team && TEAM_COLORS[team] ? TEAM_COLORS[team] : null;
    if (info) {
      teamBandMat.color.setHex(info.color);
      teamBandMat.emissive.setHex(info.emissive);
      teamBand.visible = true;
      teamGroundMat.color.setHex(info.color);
      teamGroundRing.visible = true;
    } else {
      teamBand.visible = false;
      teamGroundRing.visible = false;
    }
  }

  applyTeamVisuals(currentTeam);

  function rebuildNameSprite(avatarObj) {
    const st = IT_STYLES[currentItSubMode] || IT_STYLES.classic;
    const displayName = avatarObj.isItState ? `${st.prefix}${avatarObj.name}` : avatarObj.name;
    const next = makeNameSprite(displayName, avatarObj.isItState, currentTeam);
    root.remove(avatarObj.label.sprite);
    avatarObj.label.tex.dispose();
    avatarObj.label.mat.dispose();
    avatarObj.label = next;
    root.add(avatarObj.label.sprite);
  }

  const avatar = {
    root,
    charGroup,
    kartGroup,
    driftSparks,
    blasterGroup,
    sumoBeltGroup,
    teamBand,
    trailAccent,
    trailType,
    itRing,
    itOuterRing,
    itBeacon,
    iceBlock,
    bombGroup,
    hillCrownAura,
    boostAura,
    label,
    isItState: false,
    isFrozenState: false,
    team: currentTeam,
    name: player.name,

    getTrailColor(nowSec = animTime, outColor = null) {
      return getTrailColor(this.trailType, nowSec, outColor);
    },

    setMode(mode) {
      currentMode = mode || 'default';
      const isVeh = currentMode === 'kart' || currentMode === 'soccer';
      kartGroup.visible = isVeh;
      blasterGroup.visible = currentMode === 'dodgeball' || currentMode === 'bossfight';
      sumoBeltGroup.visible = currentMode === 'sumo';
      if (!isVeh) {
        driftSparks.visible = false;
      }
      charGroup.position.y = isVeh ? 0.35 : 0;
    },

    setIt(isIt, subMode = 'classic') {
      const nextIt = Boolean(isIt);
      const nextSub = IT_STYLES[subMode] ? subMode : 'classic';
      if (this.isItState === nextIt && currentItSubMode === nextSub) return;
      this.isItState = nextIt;
      currentItSubMode = nextSub;
      const st = IT_STYLES[nextSub];
      itRingMat.color.setHex(st.inner);
      itOuterRingMat.color.setHex(st.outer);
      itBeaconMat.color.setHex(st.beacon);
      itHazardMat.color.setHex(st.inner);
      itHazardMat.emissive.setHex(st.inner);
      itHazardRingMat.color.setHex(st.outer);
      itRing.visible = nextIt;
      itOuterRing.visible = nextIt;
      itBeacon.visible = nextIt && st.showBeacon;
      itHazardMarker.visible = nextIt && nextSub !== 'hotpotato';
      bodyMat.emissive.setHex(nextIt ? st.emissive : 0x000000);
      bodyMat.emissiveIntensity = nextIt ? 0.82 : 0;
      rebuildNameSprite(this);
    },

    setFrozen(frozen) {
      const nextF = Boolean(frozen);
      if (this.isFrozenState === nextF) return;
      this.isFrozenState = nextF;
      iceBlock.visible = nextF;
    },

    setStatusFX({ hotPotato = false, onHill = false, boosted = false, superStar = false, tripleShot = false, redLightState = null, nowSec = 0 } = {}) {
      bombGroup.visible = hotPotato;
      if (hotPotato) {
        const pulse = 1 + Math.sin(nowSec * 14) * 0.16;
        bombGroup.scale.setScalar(pulse);
        bombSpark.rotation.y = nowSec * 12;
      }
      hillCrownAura.visible = onHill;
      if (onHill) {
        hillCrownAura.rotation.z = nowSec * 3.5;
        hillCrownAura.position.y = 2.35 + Math.sin(nowSec * 5) * 0.15;
      }
      const showBoost = boosted || superStar || tripleShot || Boolean(redLightState);
      boostAura.visible = showBoost;
      if (superStar) {
        bodyMat.emissive.setHSL((nowSec * 1.4) % 1, 0.9, 0.5);
        bodyMat.emissiveIntensity = 0.85;
        boostAuraMat.color.setHSL((nowSec * 1.4) % 1, 0.95, 0.6);
      } else if (tripleShot) {
        boostAuraMat.color.setHex(0xfacc15);
      } else if (boosted) {
        boostAuraMat.color.setHex(0x38bdf8);
      } else if (redLightState) {
        boostAuraMat.color.setHex(redLightState === 'red' ? 0xef4444 : (redLightState === 'yellow' ? 0xfacc15 : 0x22c55e));
      } else if (!this.isItState) {
        bodyMat.emissive.setHex(0x000000);
        bodyMat.emissiveIntensity = 0;
      }
    },

    setTeam(team) {
      const nextTeam = team === 'red' || team === 'blue' ? team : null;
      if (currentTeam === nextTeam) return;
      currentTeam = nextTeam;
      this.team = nextTeam;
      applyTeamVisuals(nextTeam);
      rebuildNameSprite(this);
    },

    showEmote(text) {
      emote.show(text);
    },

    updateVisual(dt, speed = 0, isGrounded = true, driftTier = 0) {
      const safeDt = Math.min(Math.max(dt || 0, 0), 0.1);
      animTime += safeDt;

      // Emote bubble animation & auto-fade
      emote.update(safeDt);

      // Funny cartoon run, mid-air panic flail, & kart steering wiggle!
      const isVeh = currentMode === 'kart' || currentMode === 'soccer';
      if (isVeh) {
        charGroup.position.y = 0.35 + Math.sin(animTime * 6) * 0.03;
        charGroup.rotation.x = 0.06;
        charGroup.rotation.z = Math.sin(animTime * 8) * 0.04;
        // Tuck legs inside hover-kart & reach arms forward to grip steering wheel!
        leftLegPivot.rotation.set(-1.1, 0, 0);
        rightLegPivot.rotation.set(-1.1, 0, 0);
        const steerWiggle = Math.sin(animTime * 10) * 0.16;
        leftArmPivot.rotation.set(-1.25 + steerWiggle, 0, 0.25);
        rightArmPivot.rotation.set(-1.25 - steerWiggle, 0, -0.25);

        // Drift sparks
        const tier = Math.min(Math.max(Math.floor(driftTier || 0), 0), 3);
        if (tier > 0) {
          driftSparks.visible = true;
          const tc = DRIFT_TIER_COLORS[tier];
          sparkMat.color.setHex(tc.color);
          sparkMat.emissive.setHex(tc.emissive);
          sparkMat.emissiveIntensity = 1.8 + tier * 0.5 + Math.sin(animTime * 42) * 0.4;
          for (let i = 0; i < sparkMeshes.length; i++) {
            const flicker = 0.65 + 0.55 * Math.abs(Math.sin(animTime * 34 + i * 1.7));
            const tierScale = 0.8 + tier * 0.25;
            sparkMeshes[i].scale.set(tierScale, flicker * tierScale, tierScale);
          }
        } else {
          driftSparks.visible = false;
        }
      } else {
        const clampedSpeed = Math.min(Math.abs(speed || 0), 22);
        if (!isGrounded) {
          // Hilarious mid-air panic flail: arms straight up waving + furious bicycle kicks!
          const panic = animTime * 22;
          charGroup.position.y += (0 - charGroup.position.y) * Math.min(1, safeDt * 10);
          charGroup.rotation.x = -0.14 + Math.sin(panic * 0.5) * 0.08;
          charGroup.rotation.z = Math.sin(panic * 0.7) * 0.14;
          leftArmPivot.rotation.set(-2.45 + Math.sin(panic) * 0.55, 0, -0.55 - Math.abs(Math.sin(panic)) * 0.45);
          rightArmPivot.rotation.set(-2.45 - Math.sin(panic) * 0.55, 0, 0.55 + Math.abs(Math.cos(panic)) * 0.45);
          leftLegPivot.rotation.set(Math.sin(panic * 1.15) * 1.15, 0, -0.22);
          rightLegPivot.rotation.set(-Math.sin(panic * 1.15) * 1.15, 0, 0.22);
        } else if (clampedSpeed > 0.35) {
          // Goofy cartoon noodle-run: wild high-knee kicks + flapping windmill arms + big waddle!
          const pace = 10.5 + clampedSpeed * 0.62;
          const stride = animTime * pace;
          const sinS = Math.sin(stride);
          const cosS = Math.cos(stride);
          const intensity = Math.min(1.25, 0.55 + clampedSpeed / 14);

          charGroup.position.y = Math.abs(sinS) * 0.22 * intensity;
          charGroup.rotation.x = 0.16 * intensity + Math.abs(cosS) * 0.08;
          charGroup.rotation.z = sinS * 0.2 * intensity;

          // Exaggerated high-knee floppy legs with goofy outward duck-splay!
          leftLegPivot.rotation.x = sinS * 1.28 * intensity;
          rightLegPivot.rotation.x = -sinS * 1.28 * intensity;
          leftLegPivot.rotation.z = -0.18 - Math.max(0, sinS) * 0.28 * intensity;
          rightLegPivot.rotation.z = 0.18 + Math.max(0, -sinS) * 0.28 * intensity;

          // Flailing noodle arms swinging wildly & flapping out to the sides!
          leftArmPivot.rotation.x = -sinS * 1.5 * intensity - 0.35;
          rightArmPivot.rotation.x = sinS * 1.5 * intensity - 0.35;
          leftArmPivot.rotation.z = -0.58 - Math.abs(cosS) * 0.72 * intensity;
          rightArmPivot.rotation.z = 0.58 + Math.abs(cosS) * 0.72 * intensity;
        } else {
          // Playful idle breathing bob & gentle arm sway
          const idleS = Math.sin(animTime * 3.2);
          const damp = Math.min(1, safeDt * 12);
          charGroup.position.y += (Math.abs(idleS) * 0.04 - charGroup.position.y) * damp;
          charGroup.rotation.x += (0 - charGroup.rotation.x) * damp;
          charGroup.rotation.z += (idleS * 0.03 - charGroup.rotation.z) * damp;
          leftLegPivot.rotation.x += (0 - leftLegPivot.rotation.x) * damp;
          rightLegPivot.rotation.x += (0 - rightLegPivot.rotation.x) * damp;
          leftLegPivot.rotation.z += (-0.06 - leftLegPivot.rotation.z) * damp;
          rightLegPivot.rotation.z += (0.06 - rightLegPivot.rotation.z) * damp;
          leftArmPivot.rotation.x += (idleS * 0.12 - leftArmPivot.rotation.x) * damp;
          rightArmPivot.rotation.x += (-idleS * 0.12 - rightArmPivot.rotation.x) * damp;
          leftArmPivot.rotation.z += (-0.22 - leftArmPivot.rotation.z) * damp;
          rightArmPivot.rotation.z += (0.22 - rightArmPivot.rotation.z) * damp;
        }
      }

      // Trail accent dynamic glow
      if (trailAccent.visible) {
        const c = getTrailColor(this.trailType, animTime, tmpTrailColor);
        if (c) {
          trailAccentMat.color.copy(c);
          trailAccentMat.emissive.copy(c);
        }
        trailAccent.rotation.y = animTime * 3.2;
        trailAccent.position.y = 0.92 + Math.sin(animTime * 5) * 0.08;
      }

      // Subtle sumo belt pulse
      if (sumoBeltGroup.visible) {
        sumoMat.emissiveIntensity = 0.75 + 0.25 * Math.sin(animTime * 5);
      }

      // Unmistakable IT pulsing glow, danger-zone ring, and overhead hazard diamond
      if (this.isItState) {
        const pulse = 0.5 + 0.5 * Math.sin(animTime * 8);
        bodyMat.emissiveIntensity = 0.68 + pulse * 0.34;
        const ringScale = 0.96 + pulse * 0.14;
        itOuterRing.scale.setScalar(ringScale);
        itBeaconMat.opacity = 0.26 + pulse * 0.18;
        if (itHazardMarker.visible) {
          itHazardMarker.position.y = 4.05 + Math.sin(animTime * 6) * 0.22;
          itHazardCore.rotation.y = animTime * 3.6;
          itHazardRing.rotation.z = -animTime * 2.8;
          itHazardMarker.scale.setScalar(0.95 + pulse * 0.18);
        }
      }
    },

    dispose() {
      const disposedGeos = new Set();
      const disposedMats = new Set();
      const disposedTexs = new Set();

      root.traverse((obj) => {
        if (obj.geometry && !disposedGeos.has(obj.geometry)) {
          disposedGeos.add(obj.geometry);
          obj.geometry.dispose();
        }
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const m of mats) {
            if (!m || disposedMats.has(m)) continue;
            disposedMats.add(m);
            if (m.map && !disposedTexs.has(m.map)) {
              disposedTexs.add(m.map);
              m.map.dispose();
            }
            m.dispose();
          }
        }
      });

      if (this.label) {
        if (this.label.tex && !disposedTexs.has(this.label.tex)) {
          disposedTexs.add(this.label.tex);
          this.label.tex.dispose();
        }
        if (this.label.mat && !disposedMats.has(this.label.mat)) {
          disposedMats.add(this.label.mat);
          this.label.mat.dispose();
        }
      }
      emote.dispose();
    }
  };

  return avatar;
}

/**
 * True GPU-instanced renderer for up to 300+ swarm bots in just 3 draw calls:
 * 1. Torsos (InstancedMesh)
 * 2. Hover-Karts (InstancedMesh, visible in 'kart' mode)
 * 3. IT Fire Rings (InstancedMesh)
 * Zero per-frame allocations!
 */
export class SwarmRenderer {
  constructor(scene, maxCount = 320) {
    this.scene = scene;
    this.maxCount = maxCount;
    this.mode = 'default';

    // Reusable scratch objects (zero per-frame allocations)
    this._dummy = new THREE.Object3D();
    this._color = new THREE.Color();

    // 1. Torso InstancedMesh
    this.torsoGeo = new THREE.CapsuleGeometry(0.56, 0.62, 5, 10);
    this.torsoMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.3,
      metalness: 0.15
    });
    this.torsoMesh = new THREE.InstancedMesh(this.torsoGeo, this.torsoMat, maxCount);
    this.torsoMesh.count = 0;
    this.torsoMesh.frustumCulled = false;
    this.torsoMesh.castShadow = false;
    this.torsoMesh.receiveShadow = true;

    // 1b. Instanced Head + Drawn Eyes so EVERY swarm bot has a crisp face!
    this.headGeo = new THREE.SphereGeometry(0.46, 10, 8);
    this.headMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.28, metalness: 0.08 });
    this.headMesh = new THREE.InstancedMesh(this.headGeo, this.headMat, maxCount);
    this.headMesh.count = 0;
    this.headMesh.frustumCulled = false;

    this.eyeGeo = new THREE.SphereGeometry(0.105, 8, 6);
    this.eyeMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.1, metalness: 0.2 });
    this.eyeLMesh = new THREE.InstancedMesh(this.eyeGeo, this.eyeMat, maxCount);
    this.eyeRMesh = new THREE.InstancedMesh(this.eyeGeo, this.eyeMat, maxCount);
    this.eyeLMesh.count = 0;
    this.eyeRMesh.count = 0;
    this.eyeLMesh.frustumCulled = false;
    this.eyeRMesh.frustumCulled = false;

    // 2. Hover-Kart InstancedMesh
    this.kartGeo = new THREE.BoxGeometry(1.56, 0.44, 2.45);
    this.kartMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.25,
      metalness: 0.32
    });
    this.kartMesh = new THREE.InstancedMesh(this.kartGeo, this.kartMat, maxCount);
    this.kartMesh.count = 0;
    this.kartMesh.visible = false;
    this.kartMesh.frustumCulled = false;

    // 3. IT Ring InstancedMesh
    this.itRingGeo = new THREE.RingGeometry(0.95, 1.35, 16);
    this.itRingMat = new THREE.MeshBasicMaterial({
      color: 0xef4444,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85
    });
    this.itRingMesh = new THREE.InstancedMesh(this.itRingGeo, this.itRingMat, maxCount);
    this.itRingMesh.count = 0;
    this.itRingMesh.visible = false;
    this.itRingMesh.frustumCulled = false;

    if (this.scene) {
      this.scene.add(this.torsoMesh);
      this.scene.add(this.headMesh);
      this.scene.add(this.eyeLMesh);
      this.scene.add(this.eyeRMesh);
      this.scene.add(this.kartMesh);
      this.scene.add(this.itRingMesh);
    }
  }

  setMode(mode) {
    this.mode = mode || 'default';
    const isVeh = this.mode === 'kart' || this.mode === 'soccer';
    this.kartMesh.visible = isVeh;
    if (!isVeh) {
      this.kartMesh.count = 0;
    }
  }

  /**
   * @param {Array<{x:number, y:number, z:number, yaw:number, color?:string|number, isIt?:boolean, eliminated?:boolean, scale?:number}>} botList
   * @param {number} scaleMult
   * @param {number} nowSec
   */
  update(botList, scaleMult = 1, nowSec = 0) {
    const dummy = this._dummy;
    const color = this._color;
    const isKart = this.mode === 'kart' || this.mode === 'soccer';
    const max = this.maxCount;
    const baseMult = scaleMult || 1;
    const len = botList ? botList.length : 0;

    let activeCount = 0;
    let itCount = 0;

    for (let i = 0; i < len && activeCount < max; i++) {
      const bot = botList[i];
      if (!bot || bot.eliminated) continue;

      const s = (bot.scale !== undefined ? bot.scale : 1) * baseMult;
      const bx = bot.x || 0;
      const by = bot.y || 0;
      const bz = bot.z || 0;
      const yaw = bot.yaw || 0;
      const sinY = Math.sin(yaw);
      const cosY = Math.cos(yaw);

      color.set(bot.color || '#38bdf8');

      // Torso instance
      const torsoY = by + (isKart ? 1.12 : 0.86) * s;
      dummy.position.set(bx, torsoY, bz);
      dummy.rotation.set(0, yaw, 0);
      dummy.scale.set(s * 0.85, s * 0.78, s * 0.85);
      dummy.updateMatrix();
      this.torsoMesh.setMatrixAt(activeCount, dummy.matrix);
      this.torsoMesh.setColorAt(activeCount, color);

      // Head instance
      const headY = by + (isKart ? 1.72 : 1.54) * s;
      dummy.position.set(bx, headY, bz);
      dummy.rotation.set(0, yaw, 0);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      this.headMesh.setMatrixAt(activeCount, dummy.matrix);
      this.headMesh.setColorAt(activeCount, color);

      // Left & Right glossy eyes facing forward along yaw
      const fwd = 0.41 * s;
      const sideOff = 0.16 * s;
      const eyeY = headY + 0.05 * s;
      dummy.scale.set(s, s * 1.15, s * 0.7);

      dummy.position.set(bx + sinY * fwd + cosY * sideOff, eyeY, bz + cosY * fwd - sinY * sideOff);
      dummy.updateMatrix();
      this.eyeLMesh.setMatrixAt(activeCount, dummy.matrix);

      dummy.position.set(bx + sinY * fwd - cosY * sideOff, eyeY, bz + cosY * fwd + sinY * sideOff);
      dummy.updateMatrix();
      this.eyeRMesh.setMatrixAt(activeCount, dummy.matrix);

      // Kart instance (only in kart/soccer mode)
      if (isKart) {
        dummy.position.set(bx, by + 0.42 * s, bz);
        dummy.rotation.set(0, yaw, 0);
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        this.kartMesh.setMatrixAt(activeCount, dummy.matrix);
        this.kartMesh.setColorAt(activeCount, color);
      }

      // IT Ring instance
      if (bot.isIt && itCount < max) {
        dummy.position.set(bx, by + 0.12 * s, bz);
        dummy.rotation.set(-Math.PI / 2, 0, nowSec * 3);
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        this.itRingMesh.setMatrixAt(itCount, dummy.matrix);
        itCount++;
      }

      activeCount++;
    }

    const vis = activeCount > 0;
    this.torsoMesh.count = activeCount;
    this.torsoMesh.visible = vis;
    this.torsoMesh.instanceMatrix.needsUpdate = true;
    if (this.torsoMesh.instanceColor) this.torsoMesh.instanceColor.needsUpdate = true;

    this.headMesh.count = activeCount;
    this.headMesh.visible = vis;
    this.headMesh.instanceMatrix.needsUpdate = true;
    if (this.headMesh.instanceColor) this.headMesh.instanceColor.needsUpdate = true;

    this.eyeLMesh.count = activeCount;
    this.eyeRMesh.count = activeCount;
    this.eyeLMesh.visible = vis;
    this.eyeRMesh.visible = vis;
    this.eyeLMesh.instanceMatrix.needsUpdate = true;
    this.eyeRMesh.instanceMatrix.needsUpdate = true;

    if (isKart) {
      this.kartMesh.count = activeCount;
      this.kartMesh.visible = vis;
      this.kartMesh.instanceMatrix.needsUpdate = true;
      if (this.kartMesh.instanceColor) this.kartMesh.instanceColor.needsUpdate = true;
    } else {
      this.kartMesh.count = 0;
      this.kartMesh.visible = false;
    }

    this.itRingMesh.count = itCount;
    this.itRingMesh.visible = itCount > 0;
    if (itCount > 0) {
      this.itRingMesh.instanceMatrix.needsUpdate = true;
    }
  }

  dispose() {
    if (this.scene) {
      this.scene.remove(this.torsoMesh);
      this.scene.remove(this.headMesh);
      this.scene.remove(this.eyeLMesh);
      this.scene.remove(this.eyeRMesh);
      this.scene.remove(this.kartMesh);
      this.scene.remove(this.itRingMesh);
    }
    this.torsoMesh.dispose();
    this.headMesh.dispose();
    this.eyeLMesh.dispose();
    this.eyeRMesh.dispose();
    this.kartMesh.dispose();
    this.itRingMesh.dispose();
    this.torsoGeo.dispose();
    this.torsoMat.dispose();
    this.headGeo.dispose();
    this.headMat.dispose();
    this.eyeGeo.dispose();
    this.eyeMat.dispose();
    this.kartGeo.dispose();
    this.kartMat.dispose();
    this.itRingGeo.dispose();
    this.itRingMat.dispose();
  }
}

// Ultra-lightweight shared-geometry avatar fallback for legacy callers
const SWARM_MAT_CACHE = new Map();
let SWARM_GEOS = null;

function getSwarmGeos() {
  if (!SWARM_GEOS) {
    SWARM_GEOS = {
      torso: new THREE.CapsuleGeometry(0.55, 0.7, 4, 8),
      kart: new THREE.BoxGeometry(1.5, 0.45, 2.4),
      ring: new THREE.RingGeometry(0.95, 1.3, 12),
      ringMat: new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide })
    };
  }
  return SWARM_GEOS;
}

export function createSwarmAvatar(player) {
  const geos = getSwarmGeos();
  const colorKey = player.color || '#38bdf8';
  let mat = SWARM_MAT_CACHE.get(colorKey);
  if (!mat) {
    mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(colorKey), roughness: 0.35, metalness: 0.15 });
    SWARM_MAT_CACHE.set(colorKey, mat);
  }

  const root = new THREE.Group();
  const torso = new THREE.Mesh(geos.torso, mat);
  torso.position.y = 1.05;
  root.add(torso);

  const kartMesh = new THREE.Mesh(geos.kart, mat);
  kartMesh.position.y = 0.42;
  kartMesh.visible = false;
  root.add(kartMesh);

  const itRing = new THREE.Mesh(geos.ring, geos.ringMat);
  itRing.rotation.x = -Math.PI / 2;
  itRing.position.y = 0.12;
  itRing.visible = false;
  root.add(itRing);

  return {
    root,
    itRing,
    isItState: false,
    team: player.team || null,
    trailType: player.trail || 'none',
    name: player.name,
    setMode(mode) {
      kartMesh.visible = mode === 'kart';
      torso.position.y = mode === 'kart' ? 1.35 : 1.05;
    },
    setIt(isIt) {
      this.isItState = Boolean(isIt);
      itRing.visible = this.isItState;
    },
    setTeam(team) {
      this.team = team === 'red' || team === 'blue' ? team : null;
    },
    showEmote() {},
    updateVisual() {},
    getTrailColor(nowSec, outColor) {
      return getTrailColor(this.trailType, nowSec, outColor);
    },
    dispose() {}
  };
}
