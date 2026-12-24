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
    this.particles = [];
    this.currentMode = null;
  }

  clear() {
    while (this.group.children.length > 0) {
      this.group.remove(this.group.children[0]);
    }
    this.dynamicMeshes = [];
    this.sweeperMeshes = [];
    this.jumpPadMeshes = [];
    this.boostPadMeshes = [];
    this.animatedMeshes = [];
    this.tileMeshes = new Map();
    this.hillZoneMesh = null;
    this.hillBeamMesh = null;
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
      koth: 0x1e1b4b
    };
    const skyHex = (variant && typeof variant.sky === 'number') ? variant.sky : (skyColors[mode] || 0x1e293b);
    this.scene.background = new THREE.Color(skyHex);
    this.scene.fog = new THREE.FogExp2(skyHex, mode === 'kart' ? 0.0032 : 0.005);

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
    }
  }

  spawnBurst(x, y, z, colorHex = 0xfacc15, count = 14) {
    const mat = new THREE.MeshBasicMaterial({ color: colorHex });
    const geo = new THREE.BoxGeometry(0.28, 0.28, 0.28);
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      const a = Math.random() * Math.PI * 2;
      const spd = 4 + Math.random() * 7;
      this.scene.add(m);
      this.particles.push({
        mesh: m,
        vx: Math.cos(a) * spd,
        vy: 4 + Math.random() * 7,
        vz: Math.sin(a) * spd,
        life: 0.65
      });
    }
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
    }

    // Update burst particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        this.scene.remove(pt.mesh);
        this.particles.splice(i, 1);
      } else {
        pt.vy -= 22 * dt;
        pt.mesh.position.x += pt.vx * dt;
        pt.mesh.position.y += pt.vy * dt;
        pt.mesh.position.z += pt.vz * dt;
        pt.mesh.rotation.x += dt * 6;
        pt.mesh.rotation.y += dt * 6;
        const s = Math.max(0.01, pt.life / 0.65);
        pt.mesh.scale.setScalar(s);
      }
    }
  }
}
