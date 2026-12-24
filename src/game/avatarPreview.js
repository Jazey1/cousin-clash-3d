import * as THREE from 'three';
import { createAvatar, getTrailColor } from './avatars.js';

/**
 * Interactive 3D character preview stage for the pre-room customizer.
 * Renders the live Three.js avatar on a glowing turntable pedestal with
 * drag-to-rotate, auto-spin, pop animation on cosmetic changes, and live
 * trail sparkle particles.
 */
export class AvatarPreview {
  constructor(container) {
    this.container = container;
    this.active = true;
    this.disposed = false;

    this.config = {
      name: 'Cousin',
      color: '#38bdf8',
      hat: 'crown',
      visor: 'none',
      trail: 'rainbow'
    };

    this.scene = new THREE.Scene();

    const rect = container.getBoundingClientRect();
    const initW = Math.max(rect.width || 260, 120);
    const initH = Math.max(rect.height || 240, 120);

    this.camera = new THREE.PerspectiveCamera(36, initW / initH, 0.1, 60);
    this._updateCameraFraming(initW / initH);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(initW, initH, false);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.domElement.className = 'avatar-preview-canvas';
    container.appendChild(this.renderer.domElement);

    // 3-point studio lighting matching main game feel
    this.hemiLight = new THREE.HemisphereLight(0xffffff, 0x334155, 1.2);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xfff7ed, 1.35);
    this.keyLight.position.set(5, 8, 6);
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.85);
    this.rimLight.position.set(-5, 5, -6);
    this.scene.add(this.rimLight);

    this.accentLight = new THREE.PointLight(0x38bdf8, 1.2, 10);
    this.accentLight.position.set(0, 0.6, -2.2);
    this.scene.add(this.accentLight);

    // Turntable pedestal
    this.stageGroup = new THREE.Group();
    this.scene.add(this.stageGroup);

    const baseGeo = new THREE.CylinderGeometry(1.16, 1.32, 0.24, 36);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.35,
      metalness: 0.45
    });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.position.y = -0.14;
    this.stageGroup.add(baseMesh);

    const topDiscGeo = new THREE.CylinderGeometry(1.1, 1.1, 0.04, 36);
    const topDiscMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.25,
      metalness: 0.55
    });
    const topDisc = new THREE.Mesh(topDiscGeo, topDiscMat);
    topDisc.position.y = -0.01;
    this.stageGroup.add(topDisc);

    this.ringMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.25,
      roughness: 0.2,
      metalness: 0.3
    });
    const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(1.17, 0.04, 12, 48), this.ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.y = -0.02;
    this.stageGroup.add(ringMesh);

    // Subtle ground contact shadow disc
    const shadowGeo = new THREE.CircleGeometry(0.76, 24);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x020617,
      transparent: true,
      opacity: 0.42
    });
    const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = 0.015;
    this.stageGroup.add(shadowDisc);

    // Live trail sparkle pool
    this.sparkPool = [];
    this.sparkGeo = new THREE.OctahedronGeometry(0.11, 0);
    for (let i = 0; i < 18; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0
      });
      const mesh = new THREE.Mesh(this.sparkGeo, mat);
      mesh.visible = false;
      this.scene.add(mesh);
      this.sparkPool.push({
        mesh,
        mat,
        life: 0,
        maxLife: 0.65,
        vx: 0,
        vy: 0,
        vz: 0
      });
    }
    this.sparkIdx = 0;
    this.sparkAccum = 0;
    this.tmpColor = new THREE.Color();

    // Avatar & rotation state
    this.avatar = null;
    this.yaw = 0.35;
    this.autoSpinResumeAt = 0;
    this.popTimer = 0;
    this.isDragging = false;
    this.lastPointerX = 0;

    this._bindEvents();
    this._rebuildAvatar(false);
  }

  _bindEvents() {
    const dom = this.renderer.domElement;

    this._onPointerDown = (e) => {
      this.isDragging = true;
      this.lastPointerX = e.clientX;
      dom.setPointerCapture?.(e.pointerId);
      dom.classList.add('dragging');
    };

    this._onPointerMove = (e) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.lastPointerX;
      this.lastPointerX = e.clientX;
      this.yaw += dx * 0.012;
      this.autoSpinResumeAt = performance.now() + 1800;
    };

    this._onPointerUp = (e) => {
      if (!this.isDragging) return;
      this.isDragging = false;
      dom.releasePointerCapture?.(e.pointerId);
      dom.classList.remove('dragging');
      this.autoSpinResumeAt = performance.now() + 1800;
    };

    dom.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerup', this._onPointerUp);
    window.addEventListener('pointercancel', this._onPointerUp);

    if (typeof ResizeObserver !== 'undefined') {
      this._resizeObserver = new ResizeObserver(() => this.resize());
      this._resizeObserver.observe(this.container);
    }
  }

  _updateCameraFraming(aspect) {
    const safeAspect = Math.max(aspect || 1, 0.35);
    const vFovRad = THREE.MathUtils.degToRad(this.camera.fov);
    const tanHalfV = Math.tan(vFovRad / 2);
    // Ensure full vertical height (pedestal + tall wizard hat + nameplate) AND full horizontal width fit cleanly
    const distV = 2.15 / tanHalfV;
    const distH = 1.65 / (tanHalfV * safeAspect);
    const z = Math.max(6.2, distV, distH);
    this.camera.position.set(0, 1.55 + z * 0.085, z);
    this.camera.lookAt(0, 1.45, 0);
  }

  resize() {
    if (this.disposed) return;
    const rect = this.container.getBoundingClientRect();
    const w = Math.floor(rect.width);
    const h = Math.floor(rect.height);
    if (w <= 0 || h <= 0) return;
    const aspect = w / h;
    this.camera.aspect = aspect;
    this._updateCameraFraming(aspect);
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  setActive(isActive) {
    const next = Boolean(isActive);
    if (this.active === next) return;
    this.active = next;
    if (next) {
      this.resize();
    }
  }

  setConfig(partial, { bounce = true } = {}) {
    const prevTrail = this.config.trail;
    const next = {
      ...this.config,
      ...partial
    };
    const changed =
      next.name !== this.config.name ||
      next.color !== this.config.color ||
      next.hat !== this.config.hat ||
      next.visor !== this.config.visor ||
      next.trail !== this.config.trail;

    if (!changed) return;
    this.config = next;
    this._rebuildAvatar(bounce);

    // If user just selected a trail, clear old sparks so new color shows immediately
    if (next.trail !== prevTrail) {
      for (const s of this.sparkPool) {
        s.life = 0;
        s.mesh.visible = false;
      }
      this.sparkAccum = 0.08;
    }
  }

  _rebuildAvatar(bounce = true) {
    if (this.avatar) {
      this.scene.remove(this.avatar.root);
      this.avatar.dispose?.();
      this.avatar = null;
    }

    const displayName = (this.config.name || '').trim() || 'Cousin';
    this.avatar = createAvatar({
      name: displayName,
      color: this.config.color || '#38bdf8',
      hat: this.config.hat || 'none',
      visor: this.config.visor || 'none',
      trail: this.config.trail || 'none'
    });
    this.avatar.setMode('default');
    this.avatar.root.position.set(0, 0.02, 0);
    this.avatar.root.rotation.y = this.yaw;
    if (this.avatar.label?.sprite) {
      this.avatar.label.sprite.scale.set(2.55, 0.64, 1);
      this.avatar.label.sprite.position.y = 3.12;
    }
    this.scene.add(this.avatar.root);

    // Tint pedestal accent ring & rim light subtly with character color
    const col = new THREE.Color(this.config.color || '#38bdf8');
    this.ringMat.color.copy(col);
    this.ringMat.emissive.copy(col);
    this.accentLight.color.copy(col);

    if (bounce) {
      this.popTimer = 0.28;
    }
  }

  _emitTrailSpark(nowSec) {
    if (!this.avatar || !this.config.trail || this.config.trail === 'none') return;
    const c = getTrailColor(this.config.trail, nowSec, this.tmpColor);
    if (!c) return;

    const s = this.sparkPool[this.sparkIdx];
    this.sparkIdx = (this.sparkIdx + 1) % this.sparkPool.length;

    // Spawn near the back trail crystal (local z = -0.76) rotated by current yaw
    const sinY = Math.sin(this.yaw);
    const cosY = Math.cos(this.yaw);
    const backDist = 0.78;
    const jitterX = (Math.random() - 0.5) * 0.28;
    const jitterY = (Math.random() - 0.5) * 0.24;
    const jitterZ = (Math.random() - 0.5) * 0.28;

    s.mesh.position.set(
      -sinY * backDist + jitterX,
      0.92 + jitterY,
      -cosY * backDist + jitterZ
    );
    // Drift gently backward & upward away from the character
    s.vx = -sinY * (0.9 + Math.random() * 0.6) + (Math.random() - 0.5) * 0.45;
    s.vy = 0.55 + Math.random() * 0.65;
    s.vz = -cosY * (0.9 + Math.random() * 0.6) + (Math.random() - 0.5) * 0.45;
    s.maxLife = 0.55 + Math.random() * 0.25;
    s.life = s.maxLife;
    s.mat.color.copy(c);
    s.mat.opacity = 0.95;
    s.mesh.scale.setScalar(0.8 + Math.random() * 0.5);
    s.mesh.visible = true;
  }

  update(dt, nowSec) {
    if (!this.active || this.disposed) return;

    const nowMs = performance.now();
    if (!this.isDragging && nowMs >= this.autoSpinResumeAt) {
      this.yaw += dt * 0.52;
    }

    if (this.avatar) {
      this.avatar.root.rotation.y = this.yaw;

      // Playful spring pop on customization change
      if (this.popTimer > 0) {
        this.popTimer = Math.max(0, this.popTimer - dt);
        const progress = 1 - this.popTimer / 0.28;
        const scale = 1 + Math.sin(progress * Math.PI) * 0.14;
        this.avatar.root.scale.setScalar(scale);
        this.avatar.root.position.y = 0.02 + Math.sin(progress * Math.PI) * 0.16;
      } else {
        this.avatar.root.scale.setScalar(1);
        this.avatar.root.position.y = 0.02;
      }

      this.avatar.updateVisual(dt, 0, true, 0);
    }

    // Update trail sparkle particles
    if (this.config.trail && this.config.trail !== 'none') {
      this.sparkAccum += dt;
      if (this.sparkAccum >= 0.075) {
        this.sparkAccum = 0;
        this._emitTrailSpark(nowSec);
      }
    }

    for (const s of this.sparkPool) {
      if (s.life <= 0) continue;
      s.life -= dt;
      if (s.life <= 0) {
        s.mesh.visible = false;
        continue;
      }
      s.mesh.position.x += s.vx * dt;
      s.mesh.position.y += s.vy * dt;
      s.mesh.position.z += s.vz * dt;
      s.mesh.rotation.y += dt * 4.5;
      s.mesh.rotation.x += dt * 3.0;
      const t = s.life / s.maxLife;
      s.mat.opacity = t * 0.92;
      s.mesh.scale.setScalar(0.35 + t * 0.85);
    }

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    const dom = this.renderer.domElement;
    dom.removeEventListener('pointerdown', this._onPointerDown);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onPointerUp);
    window.removeEventListener('pointercancel', this._onPointerUp);
    this._resizeObserver?.disconnect();
    if (this.avatar) {
      this.avatar.dispose?.();
      this.avatar = null;
    }
    this.renderer.dispose();
  }
}
