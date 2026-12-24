import * as THREE from 'three';
import {
  TAG_MAP,
  KART_TRACK,
  getKartTrackPoint,
  getKartTrackTangent,
  PARKOUR_MAP,
  getPlatformPos,
  DODGEBALL_MAP
} from './maps.js';
import { buildTagWorld, updateTagWorld } from './minigames/tag.js';
import { buildKartWorld, updateKartWorld } from './minigames/kart.js';
import { buildParkourWorld, updateParkourWorld } from './minigames/parkour.js';
import { buildDodgeballWorld, updateDodgeballWorld } from './minigames/dodgeball.js';
import { buildHexfallWorld, updateHexfallWorld } from './minigames/hexfall.js';
import { buildKothWorld, updateKothWorld } from './minigames/koth.js';
import { buildSumoWorld, updateSumoWorld, SUMO_MAP } from './minigames/sumo.js';
import { buildRedlightWorld, updateRedlightWorld } from './minigames/redlight.js';
import { buildCtfWorld, updateCtfWorld } from './minigames/ctf.js';
import { buildSoccerWorld, updateSoccerWorld } from './minigames/soccer.js';
import { buildLavaTowerWorld, updateLavaTowerWorld, LAVATOWER_TUNING } from './minigames/lavatower.js';
import { buildBossWorld, updateBossWorld } from './minigames/bossfight.js';

function disposeObjectTree(root) {
  const seenGeos = new Set();
  const seenMats = new Set();
  const seenTex = new Set();
  root.traverse((obj) => {
    if (obj.geometry && !seenGeos.has(obj.geometry)) {
      seenGeos.add(obj.geometry);
      obj.geometry.dispose();
    }
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        if (!m || seenMats.has(m)) continue;
        seenMats.add(m);
        for (const key of ['map', 'emissiveMap', 'roughnessMap', 'metalnessMap', 'alphaMap', 'normalMap']) {
          if (m[key] && !seenTex.has(m[key])) {
            seenTex.add(m[key]);
            m[key].dispose();
          }
        }
        m.dispose();
      }
    }
  });
}

function createSkyDome(skyHex) {
  const topCol = new THREE.Color(skyHex).multiplyScalar(0.72);
  const midCol = new THREE.Color(skyHex);
  const botCol = new THREE.Color(skyHex).lerp(new THREE.Color(0xffffff), 0.24);

  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, `#${topCol.getHexString()}`);
  grad.addColorStop(0.52, `#${midCol.getHexString()}`);
  grad.addColorStop(1, `#${botCol.getHexString()}`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 16, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(280, 20, 14),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, depthWrite: false, fog: false })
  );
  return dome;
}

const MAX_PARTICLES = 320;

export class WorldBuilder {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.scene.add(this.group);
    this.dynamicMeshes = [];
    this.sweeperMeshes = [];
    this.jumpPadMeshes = [];
    this.boostPadMeshes = [];
    this.animatedMeshes = [];
    this.tileMeshes = new Map();
    this.hillZoneMesh = null;
    this.hillBeamMesh = null;
    this.sumoRingMesh = null;
    this.sumoDangerRingMesh = null;
    this.robotHead = null;
    this.signalLightMesh = null;
    this.scannerBeam = null;
    this.redFlagMesh = null;
    this.blueFlagMesh = null;
    this.soccerBallMesh = null;
    this.lavaMesh = null;
    this.bossGroup = null;
    this.bossLaserBeam = null;
    this.bossShockRing = null;
    this.skyDome = null;
    this.currentMode = null;

    // GPU-Instanced Pooled Particle System (1 draw call, zero GC per burst!)
    this.particlePool = [];
    this._pDummy = new THREE.Object3D();
    this._pColor = new THREE.Color();
    const pGeo = new THREE.BoxGeometry(0.28, 0.28, 0.28);
    const pMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.particleMesh = new THREE.InstancedMesh(pGeo, pMat, MAX_PARTICLES);
    this.particleMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.particleMesh.count = 0;
    this.particleMesh.frustumCulled = false;
    this.scene.add(this.particleMesh);
  }

  clear() {
    while (this.group.children.length > 0) {
      const child = this.group.children[0];
      this.group.remove(child);
      disposeObjectTree(child);
    }
    this.dynamicMeshes = [];
    this.sweeperMeshes = [];
    this.jumpPadMeshes = [];
    this.boostPadMeshes = [];
    this.animatedMeshes = [];
    this.tileMeshes = new Map();
    this.hillZoneMesh = null;
    this.hillBeamMesh = null;
    this.sumoRingMesh = null;
    this.sumoDangerRingMesh = null;
    this.robotHead = null;
    this.signalLightMesh = null;
    this.scannerBeam = null;
    this.redFlagMesh = null;
    this.blueFlagMesh = null;
    this.soccerBallMesh = null;
    this.lavaMesh = null;
    this.bossGroup = null;
    this.bossLaserBeam = null;
    this.bossShockRing = null;
    this.skyDome = null;
  }

  build(mode, variant = null) {
    this.clear();
    this.currentMode = mode;

    const skyColors = {
      lobby: 0x1e293b,
      tag: 0x38bdf8,
      kart: 0x0b1026,
      parkour: 0x60a5fa,
      dodgeball: 0x161238,
      hexfall: 0x090d1f,
      koth: 0x1e1b4b,
      sumo: 0x1e1b4b,
      redlight: 0x38bdf8,
      ctf: 0x38bdf8,
      soccer: 0x38bdf8,
      lavatower: 0x450a0a,
      bossfight: 0x1e1b4b,
      podium: 0x1e1b4b
    };
    const skyHex = (variant && typeof variant.sky === 'number') ? variant.sky : (skyColors[mode] || 0x1e293b);
    this.scene.background = new THREE.Color(skyHex);
    this.scene.fog = new THREE.FogExp2(skyHex, mode === 'kart' ? 0.0028 : 0.0044);

    // Stylized gradient sky dome for richer atmosphere
    this.skyDome = createSkyDome(skyHex);
    this.group.add(this.skyDome);

    if (mode === 'tag' || mode === 'lobby') {
      const res = buildTagWorld(THREE, this.group, TAG_MAP, variant);
      this.jumpPadMeshes = res.jumpPadMeshes || [];
      this.animatedMeshes = res.animatedMeshes || [];
    } else if (mode === 'kart') {
      const res = buildKartWorld(THREE, this.group, KART_TRACK, getKartTrackPoint, getKartTrackTangent, variant);
      this.boostPadMeshes = res.boostPadMeshes || [];
      this.animatedMeshes = res.animatedMeshes || [];
    } else if (mode === 'parkour') {
      const res = buildParkourWorld(THREE, this.group, PARKOUR_MAP, variant);
      this.dynamicMeshes = res.dynamicMeshes || [];
      this.sweeperMeshes = res.sweeperMeshes || [];
      this.jumpPadMeshes = res.jumpPadMeshes || [];
      this.animatedMeshes = res.animatedMeshes || [];
    } else if (mode === 'dodgeball') {
      const res = buildDodgeballWorld(THREE, this.group, DODGEBALL_MAP, variant);
      this.animatedMeshes = res.animatedMeshes || [];
    } else if (mode === 'hexfall') {
      const res = buildHexfallWorld(THREE, this.group, variant);
      this.tileMeshes = res.tileMeshes || new Map();
      this.animatedMeshes = res.animatedMeshes || [];
    } else if (mode === 'koth') {
      const res = buildKothWorld(THREE, this.group, variant);
      this.hillZoneMesh = res.hillZoneMesh || null;
      this.hillBeamMesh = res.hillBeamMesh || null;
      this.jumpPadMeshes = res.jumpPadMeshes || [];
      this.animatedMeshes = res.animatedMeshes || [];
    } else if (mode === 'sumo') {
      const res = buildSumoWorld(THREE, this.group, variant);
      this.sumoRingMesh = res.ringMesh || null;
      this.sumoDangerRingMesh = res.dangerRingMesh || null;
      this.animatedMeshes = res.animatedMeshes || [];
    } else if (mode === 'redlight') {
      const res = buildRedlightWorld(THREE, this.group, variant);
      this.robotHead = res.robotHead || null;
      this.signalLightMesh = res.signalLightMesh || null;
      this.scannerBeam = res.scannerBeam || null;
      this.animatedMeshes = res.animatedMeshes || [];
    } else if (mode === 'ctf') {
      const res = buildCtfWorld(THREE, this.group, variant);
      this.redFlagMesh = res.redFlagMesh || null;
      this.blueFlagMesh = res.blueFlagMesh || null;
      this.jumpPadMeshes = res.jumpPadMeshes || [];
      this.animatedMeshes = res.animatedMeshes || [];
    } else if (mode === 'soccer') {
      const res = buildSoccerWorld(THREE, this.group, variant);
      this.soccerBallMesh = res.ballMesh || null;
      this.boostPadMeshes = res.boostPadMeshes || [];
      this.animatedMeshes = res.animatedMeshes || [];
    } else if (mode === 'lavatower') {
      const res = buildLavaTowerWorld(THREE, this.group, variant);
      this.lavaMesh = res.lavaMesh || null;
      this.jumpPadMeshes = res.jumpPadMeshes || [];
      this.animatedMeshes = res.animatedMeshes || [];
    } else if (mode === 'bossfight') {
      const res = buildBossWorld(THREE, this.group, variant);
      this.bossGroup = res.bossGroup || null;
      this.bossLaserBeam = res.laserBeam || null;
      this.bossShockRing = res.shockRing || null;
      this.animatedMeshes = res.animatedMeshes || [];
    } else if (mode === 'podium') {
      this._buildPodiumStage();
    }
  }

  _buildPodiumStage() {
    // Glossy 3D Victory Stage with Gold/Silver/Bronze pedestals & glowing arch
    const floor = new THREE.Mesh(
      new THREE.CylinderGeometry(14, 15, 1, 32),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.25, metalness: 0.4 })
    );
    floor.position.y = -0.5;
    floor.receiveShadow = true;
    this.group.add(floor);

    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(14.1, 0.28, 12, 48),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xf59e0b, emissiveIntensity: 0.9 })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.05;
    this.group.add(rim);

    const specs = [
      { x: 0, h: 3.4, color: 0xfacc15, emissive: 0xca8a04 },   // 1st Gold
      { x: -4.2, h: 2.3, color: 0xe2e8f0, emissive: 0x64748b }, // 2nd Silver
      { x: 4.2, h: 1.5, color: 0xfb923c, emissive: 0x9a3412 }   // 3rd Bronze
    ];
    for (const s of specs) {
      const ped = new THREE.Mesh(
        new THREE.CylinderGeometry(1.75, 2.0, s.h, 8),
        new THREE.MeshStandardMaterial({ color: s.color, emissive: s.emissive, emissiveIntensity: 0.35, roughness: 0.22, metalness: 0.6 })
      );
      ped.position.set(s.x, s.h / 2, 0);
      ped.castShadow = true;
      ped.receiveShadow = true;
      this.group.add(ped);
    }

    const arch = new THREE.Mesh(
      new THREE.TorusGeometry(9.5, 0.4, 12, 40, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 0.85 })
    );
    arch.position.set(0, 0, -4.5);
    this.group.add(arch);
  }

  spawnBurst(x, y, z, colorHex = 0xfacc15, count = 14) {
    for (let i = 0; i < count; i++) {
      if (this.particlePool.length >= MAX_PARTICLES) {
        this.particlePool.shift();
      }
      const a = Math.random() * Math.PI * 2;
      const spd = 3.5 + Math.random() * 6.5;
      this.particlePool.push({
        x, y, z,
        vx: Math.cos(a) * spd,
        vy: 3.5 + Math.random() * 6.5,
        vz: Math.sin(a) * spd,
        rx: Math.random() * 6,
        ry: Math.random() * 6,
        life: 0.65,
        maxLife: 0.65,
        color: colorHex
      });
    }
  }

  spawnTrailSpark(x, y, z, colorHex = 0x38bdf8) {
    if (this.particlePool.length >= MAX_PARTICLES) this.particlePool.shift();
    this.particlePool.push({
      x: x + (Math.random() - 0.5) * 0.45,
      y: y + 0.35 + Math.random() * 0.35,
      z: z + (Math.random() - 0.5) * 0.45,
      vx: (Math.random() - 0.5) * 1.4,
      vy: 1.2 + Math.random() * 1.4,
      vz: (Math.random() - 0.5) * 1.4,
      rx: Math.random() * 6,
      ry: Math.random() * 6,
      life: 0.36,
      maxLife: 0.36,
      color: colorHex
    });
  }

  update(dt, timeSec, extra = {}) {
    if (this.currentMode === 'tag' || this.currentMode === 'lobby') {
      updateTagWorld(this.animatedMeshes, this.jumpPadMeshes, dt, timeSec);
    } else if (this.currentMode === 'kart') {
      updateKartWorld(this.animatedMeshes, this.boostPadMeshes, dt, timeSec);
    } else if (this.currentMode === 'parkour') {
      updateParkourWorld(this.dynamicMeshes, this.sweeperMeshes, this.jumpPadMeshes, this.animatedMeshes, getPlatformPos, dt, timeSec, extra.sweeperSpeedMult || 1);
    } else if (this.currentMode === 'dodgeball') {
      updateDodgeballWorld(this.animatedMeshes, dt, timeSec);
    } else if (this.currentMode === 'hexfall') {
      updateHexfallWorld(this.tileMeshes, extra.hexBroken || {}, this.animatedMeshes, dt, timeSec);
    } else if (this.currentMode === 'koth') {
      updateKothWorld(this.hillZoneMesh, this.hillBeamMesh, extra.activeHill ?? 0, this.jumpPadMeshes, this.animatedMeshes, dt, timeSec);
    } else if (this.currentMode === 'sumo') {
      updateSumoWorld(this.sumoRingMesh, this.sumoDangerRingMesh, extra.sumoRadius ?? SUMO_MAP.baseRadius, this.animatedMeshes, dt, timeSec);
    } else if (this.currentMode === 'redlight') {
      updateRedlightWorld(this.robotHead, this.signalLightMesh, this.scannerBeam, extra.lightState || 'green', this.animatedMeshes, dt, timeSec);
    } else if (this.currentMode === 'ctf') {
      updateCtfWorld(this.redFlagMesh, this.blueFlagMesh, extra.ctfState || extra.ctf, this.jumpPadMeshes, this.animatedMeshes, dt, timeSec);
    } else if (this.currentMode === 'soccer') {
      updateSoccerWorld(this.soccerBallMesh, extra.ballState || extra.ball, this.boostPadMeshes, this.animatedMeshes, dt, timeSec);
    } else if (this.currentMode === 'lavatower') {
      updateLavaTowerWorld(this.lavaMesh, extra.lavaY ?? LAVATOWER_TUNING.lavaStartY, this.jumpPadMeshes, this.animatedMeshes, dt, timeSec);
    } else if (this.currentMode === 'bossfight') {
      updateBossWorld(this.bossGroup, this.bossLaserBeam, this.bossShockRing, extra.bossState || extra.boss, this.animatedMeshes, dt, timeSec);
    } else if (this.currentMode === 'podium') {
      if (Math.random() < dt * 7) {
        const colors = [0xfacc15, 0x38bdf8, 0xf43f5e, 0x4ade80, 0xa855f7];
        this.spawnBurst((Math.random() - 0.5) * 12, 5 + Math.random() * 3, (Math.random() - 0.5) * 6, colors[Math.floor(Math.random() * colors.length)], 8);
      }
    }

    // Update GPU-instanced particle pool (1 draw call!)
    const dummy = this._pDummy;
    const col = this._pColor;
    let count = 0;
    for (let i = this.particlePool.length - 1; i >= 0; i--) {
      const pt = this.particlePool[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        this.particlePool.splice(i, 1);
        continue;
      }
      pt.vy -= 18 * dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.z += pt.vz * dt;
      pt.rx += dt * 6;
      pt.ry += dt * 6;
      const s = Math.max(0.02, pt.life / pt.maxLife);
      dummy.position.set(pt.x, pt.y, pt.z);
      dummy.rotation.set(pt.rx, pt.ry, 0);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      this.particleMesh.setMatrixAt(count, dummy.matrix);
      col.setHex(pt.color);
      this.particleMesh.setColorAt(count, col);
      count++;
    }
    this.particleMesh.count = count;
    this.particleMesh.visible = count > 0;
    if (count > 0) {
      this.particleMesh.instanceMatrix.needsUpdate = true;
      if (this.particleMesh.instanceColor) this.particleMesh.instanceColor.needsUpdate = true;
    }
  }
}
