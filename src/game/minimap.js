// Sleek circular glassmorphic radar minimap for all PolyParty 3D minigames

const CSS_SIZE = 144;
const BACKING_SIZE = 288;
const DPR = BACKING_SIZE / CSS_SIZE;
const CX = CSS_SIZE / 2;
const CY = CSS_SIZE / 2;
const RADAR_R = 66;
const MAX_BOT_DOTS = 60;

const KOTH_HILLS = [
  { id: 0, x: 0, z: 0, r: 5.5 },
  { id: 1, x: -16, z: -15, r: 5.0 },
  { id: 2, x: 16, z: -15, r: 5.0 },
  { id: 3, x: 0, z: 17, r: 5.2 }
];

export class Minimap {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    if (this.canvas) {
      this.canvas.width = BACKING_SIZE;
      this.canvas.height = BACKING_SIZE;
      this.canvas.style.width = `${CSS_SIZE}px`;
      this.canvas.style.height = `${CSS_SIZE}px`;
    }
    this._cachedKartRef = null;
    this._cachedKartBounds = null;
  }

  _getKartBounds(kartPoints) {
    if (this._cachedKartRef === kartPoints && this._cachedKartBounds) {
      return this._cachedKartBounds;
    }
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (let i = 0; i < kartPoints.length; i++) {
      const pt = kartPoints[i];
      if (!pt) continue;
      if (pt.x < minX) minX = pt.x;
      if (pt.x > maxX) maxX = pt.x;
      if (pt.z < minZ) minZ = pt.z;
      if (pt.z > maxZ) maxZ = pt.z;
    }
    const centerX = (minX + maxX) * 0.5;
    const centerZ = (minZ + maxZ) * 0.5;
    let maxDist = 1;
    for (let i = 0; i < kartPoints.length; i++) {
      const pt = kartPoints[i];
      if (!pt) continue;
      const d = Math.hypot(pt.x - centerX, pt.z - centerZ);
      if (d > maxDist) maxDist = d;
    }
    const bounds = {
      centerX,
      centerZ,
      scale: (RADAR_R * 0.78) / maxDist
    };
    this._cachedKartRef = kartPoints;
    this._cachedKartBounds = bounds;
    return bounds;
  }

  _getProjection(mode, kartPoints, sumoRadius) {
    if (mode === 'kart' && Array.isArray(kartPoints) && kartPoints.length >= 2) {
      const b = this._getKartBounds(kartPoints);
      return { cx: b.centerX, cz: b.centerZ, scale: b.scale };
    }
    if (mode === 'parkour') {
      return { cx: 0, cz: -70, scale: (RADAR_R * 0.84) / 78 };
    }
    if (mode === 'hexfall') {
      return { cx: 0, cz: 0, scale: (RADAR_R * 0.84) / 18 };
    }
    if (mode === 'sumo') {
      const maxR = Math.max(24, Number.isFinite(sumoRadius) ? sumoRadius : 24);
      return { cx: 0, cz: 0, scale: (RADAR_R * 0.82) / maxR };
    }
    if (mode === 'redlight') {
      return { cx: 0, cz: 0, scale: (RADAR_R * 0.82) / 48 };
    }
    if (mode === 'dodgeball' || mode === 'bossfight') {
      return { cx: 0, cz: 0, scale: (RADAR_R * 0.84) / 28 };
    }
    if (mode === 'ctf') {
      return { cx: 0, cz: 0, scale: (RADAR_R * 0.84) / 32 };
    }
    if (mode === 'soccer') {
      return { cx: 0, cz: 0, scale: (RADAR_R * 0.84) / 36 };
    }
    if (mode === 'lavatower') {
      return { cx: 0, cz: 0, scale: (RADAR_R * 0.84) / 16 };
    }
    // tag, koth, or default arena (halfSize ~ 28)
    return { cx: 0, cz: 0, scale: (RADAR_R * 0.82) / 31 };
  }

  _project(wx, wz, proj) {
    let dx = (wx - proj.cx) * proj.scale;
    let dz = (wz - proj.cz) * proj.scale;
    const dist = Math.hypot(dx, dz);
    const maxR = RADAR_R - 5.5;
    if (dist > maxR && dist > 0) {
      const k = maxR / dist;
      dx *= k;
      dz *= k;
    }
    return { x: CX + dx, y: CY + dz };
  }

  _drawRadarBackground(ctx) {
    // Soft outer ambient shadow ring
    ctx.save();
    ctx.beginPath();
    ctx.arc(CX, CY, RADAR_R + 1.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(2, 6, 23, 0.55)';
    ctx.fill();
    ctx.restore();

    // Clip to circular radar dish
    ctx.save();
    ctx.beginPath();
    ctx.arc(CX, CY, RADAR_R, 0, Math.PI * 2);
    ctx.clip();

    // Dark glassmorphic radial fill
    const bg = ctx.createRadialGradient(CX - 14, CY - 18, 6, CX, CY, RADAR_R);
    bg.addColorStop(0, 'rgba(30, 41, 59, 0.86)');
    bg.addColorStop(0.55, 'rgba(15, 23, 42, 0.90)');
    bg.addColorStop(1, 'rgba(2, 6, 23, 0.95)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, CSS_SIZE, CSS_SIZE);

    // Subtle concentric grid rings
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.lineWidth = 0.75;
    for (const frac of [0.33, 0.66]) {
      ctx.beginPath();
      ctx.arc(CX, CY, RADAR_R * frac, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Subtle crosshairs
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.10)';
    ctx.beginPath();
    ctx.moveTo(CX - RADAR_R, CY);
    ctx.lineTo(CX + RADAR_R, CY);
    ctx.moveTo(CX, CY - RADAR_R);
    ctx.lineTo(CX, CY + RADAR_R);
    ctx.stroke();

    // Subtle top glass specular sheen
    const sheen = ctx.createLinearGradient(0, CY - RADAR_R, 0, CY);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
    sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, CY - RADAR_R, CSS_SIZE, RADAR_R);
  }

  _drawLandmarks(ctx, { mode, activeHill, sumoRadius, lightState, kartPoints }, proj, nowSec) {
    if (mode === 'kart' && Array.isArray(kartPoints) && kartPoints.length >= 2) {
      ctx.save();
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      // Outer road bed
      ctx.beginPath();
      for (let i = 0; i < kartPoints.length; i++) {
        const pt = kartPoints[i];
        const x = CX + (pt.x - proj.cx) * proj.scale;
        const y = CY + (pt.z - proj.cz) * proj.scale;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.lineWidth = 6.5;
      ctx.stroke();

      // Bright cyan/white circuit centerline
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Start/finish marker
      const p0 = kartPoints[0];
      const sx = CX + (p0.x - proj.cx) * proj.scale;
      const sy = CY + (p0.z - proj.cz) * proj.scale;
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      return;
    }

    if (mode === 'koth') {
      ctx.save();
      const halfPx = 28 * proj.scale;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
      ctx.lineWidth = 1.1;
      ctx.strokeRect(CX - halfPx, CY - halfPx, halfPx * 2, halfPx * 2);

      // Faint inactive hill rings
      for (let i = 0; i < KOTH_HILLS.length; i++) {
        const h = KOTH_HILLS[i];
        const hx = CX + (h.x - proj.cx) * proj.scale;
        const hy = CY + (h.z - proj.cz) * proj.scale;
        ctx.beginPath();
        ctx.arc(hx, hy, h.r * proj.scale, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Active golden hill
      let hill = null;
      if (activeHill && typeof activeHill === 'object' && Number.isFinite(activeHill.x)) {
        hill = { x: activeHill.x, z: activeHill.z, r: activeHill.r || 5.5 };
      } else {
        const idx = typeof activeHill === 'number' ? activeHill : 0;
        hill = KOTH_HILLS[idx] || KOTH_HILLS[0];
      }
      if (hill) {
        const hx = CX + (hill.x - proj.cx) * proj.scale;
        const hy = CY + (hill.z - proj.cz) * proj.scale;
        const hr = Math.max(5, hill.r * proj.scale);
        const pulse = 1 + Math.sin(nowSec * 5) * 0.14;

        ctx.beginPath();
        ctx.arc(hx, hy, hr * pulse + 2.5, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.38)';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(hx, hy, hr, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(251, 191, 36, 0.28)';
        ctx.fill();
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    if (mode === 'sumo') {
      ctx.save();
      const maxR = Math.max(24, Number.isFinite(sumoRadius) ? sumoRadius : 24);
      const curR = Number.isFinite(sumoRadius) ? Math.max(1, sumoRadius) : maxR;
      const outerPx = maxR * proj.scale;
      const curPx = curR * proj.scale;
      const ratio = Math.min(1, curR / 24);

      // Dashed outer boundary
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.arc(CX, CY, outerPx, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(248, 113, 113, 0.35)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.setLineDash([]);

      // Shrinking safe ring
      const ringColor = ratio > 0.55 ? '#38bdf8' : ratio > 0.3 ? '#fbbf24' : '#f43f5e';
      const fillColor = ratio > 0.55
        ? 'rgba(56, 189, 248, 0.14)'
        : ratio > 0.3
          ? 'rgba(251, 191, 36, 0.16)'
          : 'rgba(244, 63, 94, 0.22)';

      ctx.beginPath();
      ctx.arc(CX, CY, curPx, 0, Math.PI * 2);
      ctx.fillStyle = fillColor;
      ctx.fill();
      ctx.strokeStyle = ringColor;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Center dot
      ctx.fillStyle = 'rgba(226, 232, 240, 0.45)';
      ctx.beginPath();
      ctx.arc(CX, CY, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    if (mode === 'redlight') {
      ctx.save();
      const halfW = 24 * proj.scale;
      const topY = CY - 36 * proj.scale;
      const botY = CY + 36 * proj.scale;

      // Track corridor
      ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
      ctx.fillRect(CX - halfW, topY, halfW * 2, botY - topY);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.26)';
      ctx.lineWidth = 1;
      ctx.strokeRect(CX - halfW, topY, halfW * 2, botY - topY);

      // Finish band (top, gold/white)
      ctx.fillStyle = 'rgba(251, 191, 36, 0.85)';
      ctx.fillRect(CX - halfW, topY - 2, halfW * 2, 4.5);

      // Start band (bottom, emerald)
      ctx.fillStyle = 'rgba(34, 197, 94, 0.72)';
      ctx.fillRect(CX - halfW, botY - 2.5, halfW * 2, 4.5);

      // Top traffic light indicator
      const state = typeof lightState === 'string' ? lightState.toLowerCase() : 'green';
      const lightColor = state === 'red' ? '#ef4444' : state === 'yellow' ? '#facc15' : '#22c55e';
      const lightGlow = state === 'red'
        ? 'rgba(239, 68, 68, 0.45)'
        : state === 'yellow'
          ? 'rgba(250, 204, 21, 0.45)'
          : 'rgba(34, 197, 94, 0.45)';

      const ly = CY - RADAR_R + 11;
      ctx.beginPath();
      ctx.arc(CX, ly, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = lightGlow;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(CX, ly, 5, 0, Math.PI * 2);
      ctx.fillStyle = lightColor;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
      return;
    }

    if (mode === 'parkour') {
      ctx.save();
      const startY = CY + (0 - proj.cz) * proj.scale;
      const finishY = CY + (-140 - proj.cz) * proj.scale;
      const courseHalfW = 10;

      // Vertical course lane
      ctx.fillStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.fillRect(CX - courseHalfW, finishY, courseHalfW * 2, startY - finishY);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
      ctx.lineWidth = 1;
      ctx.strokeRect(CX - courseHalfW, finishY, courseHalfW * 2, startY - finishY);

      // Start marker
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(CX, startY, 3, 0, Math.PI * 2);
      ctx.fill();

      // Finish crown marker
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(CX, finishY, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
      return;
    }

    if (mode === 'hexfall') {
      ctx.save();
      const hexR = 16.5 * proj.scale;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i - Math.PI / 6;
        const hx = CX + Math.cos(a) * hexR;
        const hy = CY + Math.sin(a) * hexR;
        if (i === 0) ctx.moveTo(hx, hy);
        else ctx.lineTo(hx, hy);
      }
      ctx.closePath();
      ctx.fillStyle = 'rgba(168, 85, 247, 0.10)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Center marker
      ctx.fillStyle = 'rgba(192, 132, 252, 0.55)';
      ctx.beginPath();
      ctx.arc(CX, CY, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    if (mode === 'dodgeball') {
      ctx.save();
      const arenaR = 26 * proj.scale;
      ctx.beginPath();
      ctx.arc(CX, CY, arenaR, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.06)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.42)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Center pillar marker
      ctx.fillStyle = 'rgba(99, 102, 241, 0.45)';
      ctx.fillRect(CX - 4, CY - 4, 8, 8);
      ctx.restore();
      return;
    }

    // Default / Tag arena bounds & center platform
    ctx.save();
    const halfPx = 28 * proj.scale;
    ctx.fillStyle = 'rgba(99, 102, 241, 0.06)';
    ctx.fillRect(CX - halfPx, CY - halfPx, halfPx * 2, halfPx * 2);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.36)';
    ctx.lineWidth = 1.3;
    ctx.strokeRect(CX - halfPx, CY - halfPx, halfPx * 2, halfPx * 2);

    // Center platform
    const midPx = 4 * proj.scale;
    ctx.fillStyle = 'rgba(99, 102, 241, 0.32)';
    ctx.fillRect(CX - midPx, CY - midPx, midPx * 2, midPx * 2);
    ctx.strokeStyle = 'rgba(129, 140, 248, 0.55)';
    ctx.lineWidth = 1;
    ctx.strokeRect(CX - midPx, CY - midPx, midPx * 2, midPx * 2);
    ctx.restore();
  }

  _getDotColor(p) {
    if (p.team === 'red') return '#ef4444';
    if (p.team === 'blue') return '#38bdf8';
    return p.color || '#e2e8f0';
  }

  _drawPlayerDot(ctx, p, proj, isMe, nowSec) {
    const pos = this._project(p.x || 0, p.z || 0, proj);
    const dotColor = this._getDotColor(p);
    const radius = isMe ? 4.2 : p.isIt ? 3.8 : p.isBot ? 2.4 : 3.2;

    // Pulsing red ring for IT
    if (p.isIt) {
      const pulse = 1 + Math.sin(nowSec * 9) * 0.25;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, (radius + 3.2) * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.85)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    // Ice-blue ring for frozen players
    if (p.frozen) {
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, radius + 2.4, 0, Math.PI * 2);
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    // Directional arrow for local player
    if (isMe) {
      const yaw = Number.isFinite(p.yaw) ? p.yaw : Number.isFinite(p.rotY) ? p.rotY : 0;
      const fx = Math.sin(yaw);
      const fz = Math.cos(yaw);
      const angle = Math.atan2(fz, fx);
      ctx.save();
      ctx.translate(pos.x, pos.y);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(radius + 5.8, 0);
      ctx.lineTo(radius + 1.2, -3.2);
      ctx.lineTo(radius + 1.2, 3.2);
      ctx.closePath();
      ctx.fillStyle = '#fbbf24';
      ctx.fill();
      ctx.restore();
    }

    // Main player dot
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, radius, 0, Math.PI * 2);
    ctx.fillStyle = p.isIt ? '#ef4444' : dotColor;
    ctx.fill();

    if (isMe) {
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 1.8;
      ctx.stroke();
    } else if (!p.isBot) {
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  _drawRadarRim(ctx) {
    // Restore clip before drawing outer bezel
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(CX, CY, RADAR_R, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.42)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(CX, CY, RADAR_R - 1.5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.20)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();
  }

  render({
    mode = 'tag',
    players = [],
    myId = null,
    activeHill = 0,
    sumoRadius = 24,
    lightState = 'green',
    kartPoints = null
  } = {}) {
    const ctx = this.ctx;
    if (!ctx) return;

    const nowSec = performance.now() * 0.001;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, CSS_SIZE, CSS_SIZE);

    const proj = this._getProjection(mode, kartPoints, sumoRadius);

    this._drawRadarBackground(ctx);
    this._drawLandmarks(ctx, { mode, activeHill, sumoRadius, lightState, kartPoints }, proj, nowSec);

    // Partition players efficiently (handles up to 300 players: all humans + up to 60 bots)
    const list = Array.isArray(players)
      ? players
      : players && typeof players.values === 'function'
        ? Array.from(players.values())
        : [];

    let me = null;
    const humans = [];
    const bots = [];
    const itBots = [];

    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.z)) continue;
      if (p.id === myId) {
        me = p;
        continue;
      }
      if (p.eliminated) continue;
      if (p.isBot) {
        if (p.isIt) itBots.push(p);
        else bots.push(p);
      } else {
        humans.push(p);
      }
    }

    // Draw bots first (up to MAX_BOT_DOTS total, evenly sampled when > 60)
    let botBudget = MAX_BOT_DOTS;
    for (let i = 0; i < itBots.length && botBudget > 0; i++) {
      this._drawPlayerDot(ctx, itBots[i], proj, false, nowSec);
      botBudget--;
    }
    if (bots.length > 0 && botBudget > 0) {
      if (bots.length <= botBudget) {
        for (let i = 0; i < bots.length; i++) {
          this._drawPlayerDot(ctx, bots[i], proj, false, nowSec);
        }
      } else {
        const step = bots.length / botBudget;
        for (let i = 0; i < botBudget; i++) {
          const idx = Math.floor(i * step);
          this._drawPlayerDot(ctx, bots[idx], proj, false, nowSec);
        }
      }
    }

    // Draw all human players on top of bots
    for (let i = 0; i < humans.length; i++) {
      this._drawPlayerDot(ctx, humans[i], proj, false, nowSec);
    }

    // Draw local player on very top
    if (me && !me.eliminated) {
      this._drawPlayerDot(ctx, me, proj, true, nowSec);
    }

    this._drawRadarRim(ctx);
  }
}
