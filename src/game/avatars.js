import * as THREE from 'three';

function makeNameSprite(name, isIt = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, 256, 64);
  ctx.fillStyle = isIt ? 'rgba(239, 68, 68, 0.92)' : 'rgba(15, 23, 42, 0.78)';
  ctx.beginPath();
  ctx.roundRect(16, 10, 224, 44, 22);
  ctx.fill();

  ctx.strokeStyle = isIt ? '#fef08a' : 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(isIt ? `🔥 ${name}` : name, 128, 33);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(3.4, 0.85, 1);
  sprite.position.y = 2.9;
  return { sprite, canvas, ctx, tex };
}

function buildHat(hatType) {
  const g = new THREE.Group();
  if (hatType === 'crown') {
    const mat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.5, roughness: 0.25 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 0.32, 6), mat);
    base.position.y = 0.16;
    g.add(base);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.25, 4), mat);
      tip.position.set(Math.cos(a) * 0.32, 0.4, Math.sin(a) * 0.32);
      g.add(tip);
    }
  } else if (hatType === 'cap') {
    const mat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4 });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat);
    g.add(dome);
    const brim = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.08, 0.55), mat);
    brim.position.set(0, 0.04, 0.36);
    g.add(brim);
  } else if (hatType === 'cone') {
    const mat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.4 });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.85, 12), mat);
    cone.position.y = 0.42;
    g.add(cone);
    const stripe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.32, 0.16, 12),
      new THREE.MeshStandardMaterial({ color: 0xffffff })
    );
    stripe.position.y = 0.35;
    g.add(stripe);
  } else if (hatType === 'halo') {
    const mat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfacc15,
      emissiveIntensity: 0.8
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.07, 10, 24), mat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.45;
    g.add(ring);
  } else if (hatType === 'tophat') {
    const mat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.08, 16), mat);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.4, 0.65, 16), mat);
    top.position.y = 0.35;
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(0.415, 0.41, 0.12, 16),
      new THREE.MeshStandardMaterial({ color: 0xf43f5e })
    );
    band.position.y = 0.14;
    g.add(brim, top, band);
  }
  return g;
}

export function createAvatar(player) {
  const root = new THREE.Group();
  const bodyColor = new THREE.Color(player.color || '#38bdf8');
  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.35, metalness: 0.1 });

  // Character body group (animates bounce & tilt)
  const charGroup = new THREE.Group();
  root.add(charGroup);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 0.7, 8, 16), bodyMat);
  torso.position.y = 1.05;
  torso.castShadow = true;
  charGroup.add(torso);

  // Eyes (facing +Z in local space)
  const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });
  const pupilMat = new THREE.MeshStandardMaterial({ color: 0x0f172a });

  for (const side of [-0.2, 0.2]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), eyeWhiteMat);
    eye.position.set(side, 1.38, 0.48);
    charGroup.add(eye);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), pupilMat);
    pupil.position.set(side, 1.38, 0.58);
    charGroup.add(pupil);
  }

  // Hat
  const hat = buildHat(player.hat || 'none');
  hat.position.y = 1.82;
  charGroup.add(hat);

  // Hover-Kart shell (visible only in 'kart' minigame)
  const kartGroup = new THREE.Group();
  kartGroup.visible = false;
  const hullMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.25, metalness: 0.35 });
  const hull = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.45, 2.6), hullMat);
  hull.position.y = 0.45;
  hull.castShadow = true;
  kartGroup.add(hull);

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.0, 4), hullMat);
  nose.rotation.x = Math.PI / 2;
  nose.rotation.y = Math.PI / 4;
  nose.position.set(0, 0.45, 1.75);
  kartGroup.add(nose);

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
  root.add(kartGroup);

  // Blaster Cannon (visible only in 'dodgeball' minigame)
  const blasterGroup = new THREE.Group();
  blasterGroup.visible = false;
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.24, 1.0, 10),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.6, roughness: 0.2 })
  );
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0.65, 1.05, 0.55);
  const muzzle = new THREE.Mesh(
    new THREE.TorusGeometry(0.19, 0.05, 8, 16),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.2 })
  );
  muzzle.position.set(0.65, 1.05, 1.05);
  blasterGroup.add(barrel, muzzle);
  charGroup.add(blasterGroup);

  // "IT" Fire Aura Ring (for Tag)
  const itRing = new THREE.Mesh(
    new THREE.RingGeometry(0.95, 1.35, 24),
    new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
  );
  itRing.rotation.x = -Math.PI / 2;
  itRing.position.y = 0.12;
  itRing.visible = false;
  root.add(itRing);

  // Floating Nameplate
  const label = makeNameSprite(player.name, false);
  root.add(label.sprite);

  return {
    root,
    charGroup,
    kartGroup,
    blasterGroup,
    itRing,
    label,
    isItState: false,
    name: player.name,
    setMode(mode) {
      kartGroup.visible = mode === 'kart';
      blasterGroup.visible = mode === 'dodgeball';
      charGroup.position.y = mode === 'kart' ? 0.35 : 0;
    },
    setIt(isIt) {
      if (this.isItState === isIt) return;
      this.isItState = isIt;
      itRing.visible = isIt;
      const next = makeNameSprite(this.name, isIt);
      root.remove(this.label.sprite);
      this.label.tex.dispose();
      this.label.sprite.material.dispose();
      this.label = next;
      root.add(this.label.sprite);
    }
  };
}

// Ultra-lightweight shared-geometry avatar for huge 100-300 bot swarms (60/120fps iPad friendly!)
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
    mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(colorKey), roughness: 0.45 });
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
    name: player.name,
    setMode(mode) {
      kartMesh.visible = mode === 'kart';
      torso.position.y = mode === 'kart' ? 1.35 : 1.05;
    },
    setIt(isIt) {
      this.isItState = isIt;
      itRing.visible = isIt;
    }
  };
}
