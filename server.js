import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import { WebSocketServer } from 'ws';
import {
  MINIGAMES,
  PARTY_ORDER,
  COLORS,
  HATS,
  TAG_MAP,
  KART_TRACK,
  getKartTrackPoint,
  getKartTrackTangent,
  getNearestKartTrackSample,
  setActiveKartCircuit,
  PARKOUR_MAP,
  getPlatformPos,
  DODGEBALL_MAP
} from './src/game/maps.js';
import { getVariant } from './src/game/variants.js';
import { HEXFALL_TUNING, generateHexTiles } from './src/game/minigames/hexfall.js';
import { KOTH_MAP, KOTH_TUNING } from './src/game/minigames/koth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const distDir = path.join(__dirname, 'dist');
app.use('/assets', express.static(path.join(distDir, 'assets'), { maxAge: '1y', immutable: true }));
app.get('/health', (_req, res) => res.json({ ok: true }));
app.get('*', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.sendFile(path.join(distDir, 'index.html'));
});

const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });

const rooms = new Map();
const BOT_NAMES = ['Turbo-Tim', 'Sky-Sam', 'Blaster-B', 'Zappy-Zoe'];
const ROOM_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const HEX_TILES = generateHexTiles();

function makeRoomCode() {
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += ROOM_CHARS[Math.floor(Math.random() * ROOM_CHARS.length)];
  }
  return rooms.has(code) ? makeRoomCode() : code;
}

function makeId(prefix = 'p') {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

function broadcast(room, payload) {
  const raw = JSON.stringify(payload);
  for (const p of room.players.values()) {
    if (!p.isBot && p.ws && p.ws.readyState === 1) {
      p.ws.send(raw);
    }
  }
}

function getRoomSummary(room) {
  return {
    code: room.code,
    hostId: room.hostId,
    phase: room.phase,
    modeSetting: room.modeSetting,
    botCount: room.botCount,
    currentMinigame: room.currentMinigame,
    roundIndex: room.roundIndex,
    totalRounds: room.queue.length,
    admin: room.admin,
    players: Array.from(room.players.values()).map((p) => ({
      id: p.id,
      name: p.name,
      color: p.color,
      hat: p.hat,
      isBot: p.isBot,
      score: p.score,
      roundScore: p.roundScore
    }))
  };
}

function getSpawnPoint(minigame, index, total) {
  if (minigame === 'tag') {
    const angle = (index / Math.max(1, total)) * Math.PI * 2;
    return { x: Math.cos(angle) * 18, y: 0, z: Math.sin(angle) * 18, yaw: angle + Math.PI };
  }
  if (minigame === 'kart') {
    const startAngle = -0.02 - Math.floor(index / 2) * 0.022;
    const pt = getKartTrackPoint(startAngle);
    const tan = getKartTrackTangent(startAngle);
    const nx = -tan.z;
    const nz = tan.x;
    const lane = index % 2 === 0 ? -2.6 : 2.6;
    return {
      x: pt.x + nx * lane,
      y: 0.35,
      z: pt.z + nz * lane,
      yaw: Math.atan2(tan.x, tan.z)
    };
  }
  if (minigame === 'parkour') {
    const spread = ((index % 4) - 1.5) * 2.6;
    const row = Math.floor(index / 4) * 2.5;
    return { x: spread, y: 0.5, z: 2 - row, yaw: Math.PI };
  }
  if (minigame === 'hexfall') {
    const angle = (index / Math.max(1, total)) * Math.PI * 2;
    return { x: Math.cos(angle) * 7.5, y: 12.2, z: Math.sin(angle) * 7.5, yaw: angle + Math.PI };
  }
  if (minigame === 'koth') {
    const angle = (index / Math.max(1, total)) * Math.PI * 2;
    return { x: Math.cos(angle) * 20, y: 0.5, z: Math.sin(angle) * 20, yaw: angle + Math.PI };
  }
  // dodgeball
  const angle = (index / Math.max(1, total)) * Math.PI * 2;
  return { x: Math.cos(angle) * 17, y: 0, z: Math.sin(angle) * 17, yaw: angle + Math.PI };
}

function createBotEntity(room, idx) {
  const id = makeId('bot');
  const sp = getSpawnPoint(room.currentMinigame || 'tag', idx, Math.max(4, room.players.size + 1));
  return {
    id,
    name: `${BOT_NAMES[idx % BOT_NAMES.length]}${idx >= 4 ? `-${idx + 1}` : ''}`,
    color: COLORS[idx % COLORS.length],
    hat: HATS[(idx + 1) % HATS.length].id,
    isBot: true,
    ws: null,
    score: 0,
    roundScore: 0,
    x: sp.x + (Math.random() - 0.5) * 4,
    y: sp.y,
    z: sp.z + (Math.random() - 0.5) * 4,
    vx: 0,
    vy: 0,
    vz: 0,
    yaw: sp.yaw,
    isIt: false,
    eliminated: false,
    immuneUntil: Date.now() + 1500,
    checkpoint: 0,
    lap: 1,
    kartSector: 0,
    kartAngle: -0.02 - (idx % 12) * 0.04,
    finished: false,
    finishOrder: 0,
    botLane: ((idx % 5) - 2) * 1.9,
    botSpeed: 22 + (idx % 6) * 2.1,
    botTargetIdx: 1,
    botShootCd: 0.8 + Math.random() * 1.5,
    botPulseCd: 1.5 + Math.random() * 1.5
  };
}

function addBots(room, count) {
  for (const [id, p] of room.players) {
    if (p.isBot) room.players.delete(id);
  }
  const maxAdd = Math.min(count, 300);
  for (let i = 0; i < maxAdd; i++) {
    const bot = createBotEntity(room, i);
    room.players.set(bot.id, bot);
  }
}

function spawnExtraBots(room, count) {
  let existingBots = 0;
  for (const p of room.players.values()) if (p.isBot) existingBots++;
  const canAdd = Math.min(count, Math.max(0, 300 - existingBots));
  for (let i = 0; i < canAdd; i++) {
    const bot = createBotEntity(room, existingBots + i);
    room.players.set(bot.id, bot);
  }
  return existingBots + canAdd;
}

function startMinigame(room, minigameId, requestedVariantId = 'random') {
  const mg = MINIGAMES[minigameId] || MINIGAMES.tag;
  const variant = getVariant(mg.id, requestedVariantId);
  room.currentMinigame = mg.id;
  room.variant = variant;
  if (mg.id === 'kart') {
    setActiveKartCircuit(variant?.track || 'hockenheim');
  }
  room.phase = 'countdown';
  room.countdown = 3.0;
  room.timeLeft = mg.duration;
  room.potatoTimer = 10.0;
  room.roundStartMs = Date.now();
  room.projectiles = [];
  room.kartHazards = [];
  room.hexBroken = {};
  room.activeHill = 0;
  room.nextHillSwapMs = Date.now() + (variant?.shiftMs || 12000) + 3000;
  room.finishCount = 0;
  room.lastScoreTick = Date.now();

  const list = Array.from(room.players.values());
  const itIdx = Math.floor(Math.random() * list.length);

  list.forEach((p, idx) => {
    const sp = getSpawnPoint(mg.id, idx, list.length);
    p.x = sp.x;
    p.y = sp.y;
    p.z = sp.z;
    p.vx = 0;
    p.vy = 0;
    p.vz = 0;
    p.yaw = sp.yaw;
    p.roundScore = 0;
    p.isIt = mg.id === 'tag' && idx === itIdx;
    p.frozen = false;
    p.eliminated = false;
    p.immuneUntil = Date.now() + 2500;
    p.checkpoint = 0;
    p.lap = 1;
    p.kartSector = 0;
    p.kartAngle = -0.02 - Math.floor(idx / 2) * 0.022;
    p.finished = false;
    p.finishOrder = 0;
    p.botTargetIdx = 1;
    p.botShootCd = 1 + Math.random();
    p.botPulseCd = 1.8 + Math.random();
  });

  broadcast(room, {
    type: 'round_start',
    minigame: mg.id,
    variant,
    roundIndex: room.roundIndex,
    totalRounds: room.queue.length,
    countdown: 3,
    room: getRoomSummary(room)
  });
}

function finishRound(room) {
  if (room.phase !== 'playing') return;
  room.phase = 'intermission';
  room.intermissionLeft = 6.0;

  if (room.currentMinigame === 'parkour') {
    for (const p of room.players.values()) {
      if (!p.finished) {
        const bonus = p.checkpoint * 60;
        p.roundScore += bonus;
        p.score += bonus;
      }
    }
  } else if (room.currentMinigame === 'hexfall') {
    for (const p of room.players.values()) {
      if (!p.eliminated) {
        p.roundScore += 250;
        p.score += 250;
      }
    }
  }

  const standings = Array.from(room.players.values())
    .map((p) => ({
      id: p.id,
      name: p.name,
      color: p.color,
      score: p.score,
      roundScore: p.roundScore,
      isBot: p.isBot
    }))
    .sort((a, b) => b.score - a.score);

  const isFinal = room.roundIndex + 1 >= room.queue.length;
  if (isFinal) room.phase = 'finished';

  broadcast(room, {
    type: 'round_end',
    minigame: room.currentMinigame,
    isFinal,
    standings
  });
}

function spawnProjectile(room, shooter, x, y, z, dx, dz, spreadAngle = 0) {
  const len = Math.hypot(dx, dz) || 1;
  const baseAngle = Math.atan2(dx / len, dz / len) + spreadAngle;
  const speed = 34 * (room.variant?.ballSpeedMult || 1);
  const ndx = Math.sin(baseAngle);
  const ndz = Math.cos(baseAngle);
  room.projectiles.push({
    id: makeId('b'),
    ownerId: shooter.id,
    color: shooter.color,
    x: x + ndx * 1.2,
    y: y + 1.0,
    z: z + ndz * 1.2,
    vx: ndx * speed,
    vz: ndz * speed,
    bounces: 0,
    life: 2.2
  });
}

function triggerKothPulse(room, source) {
  const list = Array.from(room.players.values());
  broadcast(room, {
    type: 'event',
    event: 'pulse',
    playerId: source.id,
    x: source.x,
    y: source.y + 1,
    z: source.z
  });
  for (const other of list) {
    if (other.id === source.id) continue;
    const dx = other.x - source.x;
    const dz = other.z - source.z;
    const dist = Math.hypot(dx, dz);
    if (dist < KOTH_TUNING.pulseRadius && Math.abs(other.y - source.y) < 3.5) {
      const force = KOTH_TUNING.pulseForce * (room.variant?.pulseMult || 1);
      const nx = dist > 0.01 ? dx / dist : 1;
      const nz = dist > 0.01 ? dz / dist : 0;
      if (other.isBot) {
        other.vx = nx * force;
        other.vz = nz * force;
        other.vy = 9;
      } else if (other.ws && other.ws.readyState === 1) {
        other.ws.send(JSON.stringify({
          type: 'event',
          event: 'knockback',
          vx: nx * force,
          vy: 10 * (room.variant?.pulseMult ? Math.min(1.6, room.variant.pulseMult) : 1),
          vz: nz * force,
          fromName: source.name
        }));
      }
    }
  }
}

function resolveServerObstacles(entity, obstacles, radius = 0.72) {
  for (let pass = 0; pass < 2; pass++) {
    for (const ob of obstacles) {
      const hw = ob.w / 2 + radius;
      const hd = ob.d / 2 + radius;
      const topY = ob.y + ob.h / 2;
      if (entity.y < topY - 0.15 && Math.abs(entity.x - ob.x) < hw && Math.abs(entity.z - ob.z) < hd) {
        const penX = hw - Math.abs(entity.x - ob.x);
        const penZ = hd - Math.abs(entity.z - ob.z);
        if (penX < penZ) entity.x += entity.x >= ob.x ? penX : -penX;
        else entity.z += entity.z >= ob.z ? penZ : -penZ;
      }
    }
  }
}

function updateBots(room, dt, timeSec) {
  const list = Array.from(room.players.values());
  const humans = list.filter((p) => !p.isBot);
  const mode = room.currentMinigame;
  const taggers = mode === 'tag' ? list.filter((p) => p.isIt && !p.eliminated) : [];
  const tagTargets = mode === 'tag' ? list.filter((p) => !p.isIt && !p.frozen && !p.eliminated) : [];
  const frozenTeammates = (mode === 'tag' && room.variant?.subMode === 'freeze')
    ? list.filter((p) => p.frozen && !p.eliminated)
    : [];
  const manyBots = list.length > 24;

  for (let idxBot = 0; idxBot < list.length; idxBot++) {
    const bot = list[idxBot];
    if (!bot.isBot || bot.frozen || bot.eliminated) continue;

    if (mode === 'tag') {
      let tx = 0;
      let tz = 0;
      const spreadA = (idxBot * 2.39996) + timeSec * 0.5;
      if (bot.isIt) {
        // Predictive intercept: chase the CLOSEST valid target (bots AND humans equally!)
        let best = null;
        let bestD = Infinity;
        const nTargets = tagTargets.length;
        if (nTargets <= 36) {
          for (let i = 0; i < nTargets; i++) {
            const other = tagTargets[i];
            if (other.id === bot.id) continue;
            const d = Math.hypot(other.x - bot.x, other.z - bot.z);
            if (d < bestD) { bestD = d; best = other; }
          }
        } else {
          // O(1) fair sampling across massive bot swarms + humans
          const step = Math.max(1, Math.floor(nTargets / 24));
          const offset = (idxBot * 7) % nTargets;
          for (let k = 0; k < 24; k++) {
            const other = tagTargets[(offset + k * step) % nTargets];
            if (!other || other.id === bot.id) continue;
            const d = Math.hypot(other.x - bot.x, other.z - bot.z);
            if (d < bestD) { bestD = d; best = other; }
          }
          for (const other of humans) {
            if (other.isIt || other.frozen || other.eliminated) continue;
            const d = Math.hypot(other.x - bot.x, other.z - bot.z);
            if (d < bestD) { bestD = d; best = other; }
          }
        }
        if (best) {
          tx = (best.x + (best.vx || 0) * 0.35) - bot.x;
          tz = (best.z + (best.vz || 0) * 0.35) - bot.z;
        }
      } else {
        // Find the NEAREST active tagger (supports Virus Tag multi-taggers!)
        let nearestIt = null;
        let distToIt = Infinity;
        for (let i = 0; i < taggers.length; i++) {
          const t = taggers[i];
          const d = Math.hypot(bot.x - t.x, bot.z - t.z);
          if (d < distToIt) { distToIt = d; nearestIt = t; }
        }
        // In Freeze Tag, rescue nearby frozen teammates if safe!
        let rescueTarget = null;
        if (frozenTeammates.length > 0 && distToIt > 8) {
          let bestRD = 18;
          for (const fp of frozenTeammates) {
            const d = Math.hypot(fp.x - bot.x, fp.z - bot.z);
            if (d < bestRD) { bestRD = d; rescueTarget = fp; }
          }
        }
        if (rescueTarget) {
          tx = rescueTarget.x - bot.x;
          tz = rescueTarget.z - bot.z;
        } else if (nearestIt) {
          const dx = bot.x - nearestIt.x;
          const dz = bot.z - nearestIt.z;
          const safeDist = Math.max(0.5, distToIt);
          // If IT is close, sprint toward nearest jump pad or evade!
          if (distToIt < 12) {
            let bestEsc = null;
            let bestEscD = Infinity;
            for (const jp of TAG_MAP.jumpPads) {
              const d = Math.hypot(jp.x - bot.x, jp.z - bot.z);
              if (d < bestEscD && d < 10) { bestEscD = d; bestEsc = jp; }
            }
            if (bestEsc) {
              tx = bestEsc.x - bot.x;
              tz = bestEsc.z - bot.z;
            } else {
              tx = (dx / safeDist) * 14 + Math.cos(spreadA) * 5;
              tz = (dz / safeDist) * 14 + Math.sin(spreadA) * 5;
            }
          } else {
            // Patrol arena smartly & spread out
            tx = (dx / safeDist) * 8 + Math.cos(spreadA) * 10;
            tz = (dz / safeDist) * 8 + Math.sin(spreadA) * 10;
          }
        }
      }
      const len = Math.hypot(tx, tz) || 1;
      const isJugg = room.variant?.subMode === 'juggernaut';
      const spd = bot.isIt ? (isJugg ? 14.8 : 13.4) : 11.8;
      const prevX = bot.x;
      const prevZ = bot.z;
      bot.x += (tx / len) * spd * dt;
      bot.z += (tz / len) * spd * dt;

      // Vertical physics + jump pad launches for bots!
      bot.vy = (bot.vy || 0) - 32 * dt;
      bot.y = Math.max(0, bot.y + bot.vy * dt);
      if (bot.y === 0) bot.vy = 0;
      for (const jp of TAG_MAP.jumpPads) {
        if (Math.hypot(bot.x - jp.x, bot.z - jp.z) < jp.r && bot.y < 0.8) {
          bot.vy = jp.power * 0.85;
        }
      }

      resolveServerObstacles(bot, TAG_MAP.obstacles, 0.78);
      const lim = TAG_MAP.halfSize - 1.0;
      bot.x = Math.max(-lim, Math.min(lim, bot.x));
      bot.z = Math.max(-lim, Math.min(lim, bot.z));

      // Smart tangential wall slide if blocked
      const moved = Math.hypot(bot.x - prevX, bot.z - prevZ);
      if (moved < spd * dt * 0.35) {
        const side = (idxBot % 2 === 0 ? 1 : -1);
        bot.x += (-tz / len) * spd * dt * 0.95 * side;
        bot.z += (tx / len) * spd * dt * 0.95 * side;
        resolveServerObstacles(bot, TAG_MAP.obstacles, 0.78);
        bot.x = Math.max(-lim, Math.min(lim, bot.x));
        bot.z = Math.max(-lim, Math.min(lim, bot.z));
      }

      const mdx = bot.x - prevX;
      const mdz = bot.z - prevZ;
      if (Math.hypot(mdx, mdz) > 0.005) bot.yaw = Math.atan2(mdx, mdz);
    } else if (mode === 'kart') {
      if (bot.finished) continue;
      // Dynamic apex racing line + occasional turbo surge
      const boostWave = Math.sin(timeSec * 1.1 + idxBot * 1.7) > 0.75 ? 1.24 : 1.0;
      const angularSpeed = ((bot.botSpeed * boostWave) / 102);
      bot.kartAngle += angularSpeed * dt;
      const pt = getKartTrackPoint(bot.kartAngle);
      const tan = getKartTrackTangent(bot.kartAngle);
      const nx = -tan.z;
      const nz = tan.x;
      const targetLane = Math.sin(timeSec * 0.7 + idxBot) * 3.8;
      bot.botLane += (targetLane - bot.botLane) * Math.min(1, dt * 2.5);
      bot.x = pt.x + nx * bot.botLane;
      bot.z = pt.z + nz * bot.botLane;
      bot.y = 0.35;
      bot.yaw = Math.atan2(tan.x, tan.z);

      // Smart Kart bots occasionally use Mario Kart items (bananas/shells) if <= 16 hazards active
      if (!manyBots || idxBot < 12) {
        bot.botShootCd = (bot.botShootCd || 3) - dt;
        if (bot.botShootCd <= 0 && room.kartHazards.length < 16) {
          bot.botShootCd = 5.5 + Math.random() * 5;
          const isShell = Math.random() < 0.45;
          room.kartHazards.push({
            id: makeId(isShell ? 'sh' : 'bn'),
            type: isShell ? 'shell' : 'banana',
            ownerId: bot.id,
            x: bot.x + (isShell ? tan.x * 2.6 : -tan.x * 2.8),
            z: bot.z + (isShell ? tan.z * 2.6 : -tan.z * 2.8),
            vx: isShell ? tan.x * 58 : 0,
            vz: isShell ? tan.z * 58 : 0,
            life: isShell ? 3.5 : 15,
            maxLife: isShell ? 3.5 : 15
          });
        }
      }
    } else if (mode === 'parkour') {
      if (bot.finished) continue;
      const platforms = PARKOUR_MAP.platforms;
      const idx = Math.min(platforms.length - 1, bot.botTargetIdx || 1);
      const targetPlat = platforms[idx];
      const tp = getPlatformPos(targetPlat, timeSec);
      const dx = tp.x + ((idxBot % 5) - 2) * 0.55 - bot.x;
      const dz = tp.z - bot.z;
      const dist = Math.hypot(dx, dz);
      // Wait briefly if moving platform is far off-center
      const waiting = targetPlat.moveX && Math.abs(tp.x - bot.x) > 5.5 && dist < 11;
      const spd = waiting ? 2.5 : (9.8 + (idxBot % 4) * 0.6);
      if (dist < 1.8) {
        bot.botTargetIdx = Math.min(platforms.length - 1, idx + 1);
      } else {
        bot.x += (dx / dist) * spd * dt;
        bot.z += (dz / dist) * spd * dt;
        bot.yaw = Math.atan2(dx, dz);
      }
      // Crisp jump arc between platforms & over sweepers
      const jumpArc = dist > 2.8 ? Math.abs(Math.sin(timeSec * 7 + idxBot)) * 2.2 : 0;
      const targetY = tp.y + jumpArc;
      bot.y += (targetY - bot.y) * Math.min(1, dt * 10);
    } else if (mode === 'dodgeball') {
      // Smart Dodgeball AI: actively sidesteps incoming dodgeballs + strafes around cover!
      let dodgeX = 0;
      let dodgeZ = 0;
      for (let pi = 0; pi < Math.min(room.projectiles.length, 20); pi++) {
        const b = room.projectiles[pi];
        if (b.ownerId === bot.id) continue;
        const bx = bot.x - b.x;
        const bz = bot.z - b.z;
        const bd = Math.hypot(bx, bz);
        if (bd < 9) {
          // Sidestep perpendicular to projectile velocity
          const bLen = Math.hypot(b.vx, b.vz) || 1;
          const side = (idxBot % 2 === 0 ? 1 : -1);
          dodgeX += (-b.vz / bLen) * 16 * side;
          dodgeZ += (b.vx / bLen) * 16 * side;
        }
      }
      const orbitA = timeSec * (0.85 + (idxBot % 4) * 0.12) + idxBot * 1.1;
      const orbitR = 12 + (idxBot % 3) * 4;
      const desiredX = Math.cos(orbitA) * orbitR;
      const desiredZ = Math.sin(orbitA) * orbitR;
      bot.x += ((desiredX - bot.x) * 2.1 + dodgeX) * dt;
      bot.z += ((desiredZ - bot.z) * 2.1 + dodgeZ) * dt;
      bot.y = 0;
      resolveServerObstacles(bot, DODGEBALL_MAP.obstacles, 0.78);
      const rDist = Math.hypot(bot.x, bot.z);
      if (rDist > DODGEBALL_MAP.radius - 1.5) {
        bot.x = (bot.x / rDist) * (DODGEBALL_MAP.radius - 1.5);
        bot.z = (bot.z / rDist) * (DODGEBALL_MAP.radius - 1.5);
      }

      // Predictive aiming at nearest human (or sampled rival)
      let target = null;
      let bestD = Infinity;
      const pool = humans.length > 0 ? humans : list.slice(0, 12);
      for (const other of pool) {
        if (other.id === bot.id) continue;
        const d = Math.hypot(other.x - bot.x, other.z - bot.z);
        if (d < bestD) { bestD = d; target = other; }
      }
      if (target) {
        const lead = Math.min(0.45, bestD / 36);
        const dx = (target.x + (target.vx || 0) * lead) - bot.x;
        const dz = (target.z + (target.vz || 0) * lead) - bot.z;
        bot.yaw = Math.atan2(dx, dz);
        bot.botShootCd = (bot.botShootCd || 1) - dt;
        if (bot.botShootCd <= 0 && room.projectiles.length < 40) {
          bot.botShootCd = (manyBots ? 2.6 : 1.1) + Math.random() * 1.0;
          spawnProjectile(room, bot, bot.x, bot.y, bot.z, dx, dz);
        }
      }
    } else if (mode === 'hexfall') {
      if (bot.eliminated) continue;
      // Smart Hex-Fall AI: prefers intact tiles on same tier away from cracking tiles, jumps gaps!
      let bestTile = null;
      let bestScore = Infinity;
      for (let ti = 0; ti < HEX_TILES.length; ti++) {
        const tile = HEX_TILES[ti];
        const st = room.hexBroken[tile.id];
        if (st && st.state === 'gone') continue;
        if (tile.y > bot.y + 1.2) continue;
        const dist = Math.hypot(tile.x - bot.x, tile.z - bot.z);
        const tierPenalty = (bot.y - tile.y) * 4.5;
        const warnPenalty = st ? 14 : 0;
        const spreadBias = ((ti + idxBot) % 7) * 0.35;
        const score = dist + tierPenalty + warnPenalty + spreadBias;
        if (score < bestScore) { bestScore = score; bestTile = tile; }
      }
      if (bestTile) {
        const dx = bestTile.x - bot.x;
        const dz = bestTile.z - bot.z;
        const dist = Math.hypot(dx, dz) || 1;
        const spd = 10.2;
        if (dist > 0.35) {
          bot.x += (dx / dist) * spd * dt;
          bot.z += (dz / dist) * spd * dt;
          bot.yaw = Math.atan2(dx, dz);
        }
        // Jump across gaps if target tile is > 3.2u away and bot is grounded!
        if (dist > 3.2 && bot.vy === 0 && Math.abs(bot.y - bestTile.y) < 0.8) {
          bot.vy = 12.2;
        }
      }
      bot.vy = (bot.vy || 0) - 30 * dt;
      bot.y += bot.vy * dt;
      for (let ti = 0; ti < HEX_TILES.length; ti++) {
        const tile = HEX_TILES[ti];
        const st = room.hexBroken[tile.id];
        if (st && st.state === 'gone') continue;
        if (Math.hypot(bot.x - tile.x, bot.z - tile.z) < HEXFALL_TUNING.tileRadius && bot.y <= tile.y + 0.3 && bot.y >= tile.y - 1.2 && bot.vy <= 0) {
          bot.y = tile.y;
          bot.vy = 0;
          break;
        }
      }
      if (bot.y < -7.5) bot.eliminated = true;
    } else if (mode === 'koth') {
      const hill = KOTH_MAP.hills[room.activeHill] || KOTH_MAP.hills[0];
      bot.x += bot.vx * dt;
      bot.z += bot.vz * dt;
      bot.vx *= Math.pow(0.08, dt);
      bot.vz *= Math.pow(0.08, dt);

      const spreadA = idxBot * 2.39996 + timeSec * 0.6;
      const spreadR = Math.min(hill.r - 0.8, 1.5 + (idxBot % 4) * 0.9);
      const dx = hill.x + Math.cos(spreadA) * spreadR - bot.x;
      const dz = hill.z + Math.sin(spreadA) * spreadR - bot.z;
      const dist = Math.hypot(dx, dz) || 1;
      const spd = 11.4;
      if (dist > 0.9) {
        bot.x += (dx / dist) * spd * dt;
        bot.z += (dz / dist) * spd * dt;
        bot.yaw = Math.atan2(dx, dz);
      }
      const lim = KOTH_MAP.halfSize - 1.0;
      bot.x = Math.max(-lim, Math.min(lim, bot.x));
      bot.z = Math.max(-lim, Math.min(lim, bot.z));

      let floorY = 0;
      for (const pl of KOTH_MAP.platforms) {
        if (Math.abs(bot.x - pl.x) <= pl.w / 2 + 0.6 && Math.abs(bot.z - pl.z) <= pl.d / 2 + 0.6) {
          floorY = Math.max(floorY, pl.y + pl.h / 2);
        }
      }
      bot.y += (floorY - bot.y) * Math.min(1, dt * 10);

      // Timed Shockwave Pulse when a human is near on the hill!
      bot.botPulseCd = (bot.botPulseCd || 2) - dt;
      if (bot.botPulseCd <= 0 && (!manyBots || idxBot < 10)) {
        const closeHuman = humans.find((h) => Math.hypot(h.x - bot.x, h.z - bot.z) < 5.2);
        if (closeHuman) {
          bot.botPulseCd = 2.4 + Math.random() * 1.2;
          triggerKothPulse(room, bot);
        }
      }
    }
  }
}

function tickRoom(room, dt) {
  const now = Date.now();
  const timeSec = (now - room.roundStartMs) / 1000;

  if (room.phase === 'countdown') {
    room.countdown -= dt;
    if (room.countdown <= 0) {
      room.phase = 'playing';
      room.roundStartMs = now;
      room.lastScoreTick = now;
      room.nextHillSwapMs = now + 12000;
      broadcast(room, { type: 'phase', phase: 'playing' });
    }
    return;
  }

  if (room.phase === 'intermission') {
    room.intermissionLeft -= dt;
    if (room.intermissionLeft <= 0) {
      room.roundIndex += 1;
      if (room.roundIndex < room.queue.length) {
        startMinigame(room, room.queue[room.roundIndex]);
      } else {
        room.phase = 'finished';
      }
    }
    return;
  }

  if (room.phase !== 'playing') return;

  room.timeLeft = Math.max(0, room.timeLeft - dt);
  if (now >= (room.admin?.frozenUntil || 0)) {
    updateBots(room, dt * (room.admin?.speedMult || 1), timeSec);
  }

  const list = Array.from(room.players.values());
  const mode = room.currentMinigame;

  // --- TAG RULES (Classic / Virus / Freeze / Hot Potato) ---
  if (mode === 'tag') {
    const subMode = room.variant?.subMode || 'classic';
    const aliveList = list.filter((p) => !p.eliminated);

    if (now - room.lastScoreTick >= 1000) {
      room.lastScoreTick = now;
      for (const p of aliveList) {
        if (!p.isIt && !p.frozen) { p.roundScore += 10; p.score += 10; }
      }
    }

    // Hot Potato ticking bomb countdown!
    if (subMode === 'hotpotato') {
      room.potatoTimer = Math.max(0, (room.potatoTimer ?? 10) - dt);
      if (room.potatoTimer <= 0) {
        const holder = aliveList.find((p) => p.isIt);
        if (holder) {
          holder.isIt = false;
          holder.eliminated = true;
          broadcast(room, {
            type: 'event',
            event: 'admin_banner',
            text: `💣 BOOM! ${holder.name} EXPLODED!`
          });
        }
        const remaining = list.filter((p) => !p.eliminated);
        if (remaining.length <= 1) {
          room.timeLeft = 0;
        } else {
          const nextIt = remaining[Math.floor(Math.random() * remaining.length)];
          nextIt.isIt = true;
          nextIt.immuneUntil = now + 900;
          room.potatoTimer = 8.5;
          broadcast(room, { type: 'event', event: 'tag', from: 'BOMB', to: nextIt.name, toId: nextIt.id, x: nextIt.x, y: nextIt.y + 1, z: nextIt.z });
        }
      }
    }

    // Check tags from ALL active taggers (supports multiple taggers in Virus mode!)
    const taggers = aliveList.filter((p) => p.isIt && now > p.immuneUntil);
    const tagReach = subMode === 'juggernaut' ? 2.45 : 1.9;
    for (const tagger of taggers) {
      for (const other of aliveList) {
        if (other.id === tagger.id || other.isIt || other.frozen || now < other.immuneUntil) continue;
        const dist = Math.hypot(other.x - tagger.x, other.z - tagger.z);
        const dy = Math.abs(other.y - tagger.y);
        if (dist < tagReach && dy < 2.2) {
          if (subMode === 'virus') {
            // Virus Tag: tagged player ALSO becomes infected!
            other.isIt = true;
            other.immuneUntil = now + 1100;
            tagger.roundScore += 100;
            tagger.score += 100;
            broadcast(room, {
              type: 'event',
              event: 'tag',
              from: tagger.name,
              to: `${other.name} INFECTED! 🦠`,
              toId: other.id,
              x: other.x,
              y: other.y + 1,
              z: other.z
            });
            const survivors = aliveList.filter((p) => !p.isIt);
            if (survivors.length === 0) room.timeLeft = 0;
          } else if (subMode === 'freeze') {
            // Freeze Tag: tagged player freezes solid until rescued by a teammate!
            other.frozen = true;
            other.immuneUntil = now + 1000;
            tagger.roundScore += 100;
            tagger.score += 100;
            broadcast(room, {
              type: 'event',
              event: 'freeze_tag',
              targetId: other.id,
              targetName: other.name,
              byName: tagger.name,
              x: other.x,
              y: other.y + 1,
              z: other.z
            });
            const unfrozen = aliveList.filter((p) => !p.isIt && !p.frozen);
            if (unfrozen.length === 0) {
              tagger.roundScore += 250;
              tagger.score += 250;
              room.timeLeft = 0;
            }
          } else {
            // Classic, Hot Potato, Vampire & Juggernaut: transfer IT!
            tagger.isIt = false;
            tagger.immuneUntil = now + 1800;
            const bonus = subMode === 'vampire' ? 170 : 120;
            tagger.roundScore += bonus;
            tagger.score += bonus;
            if (subMode === 'vampire') {
              other.roundScore = Math.max(0, other.roundScore - 50);
              other.score = Math.max(0, other.score - 50);
            }
            other.isIt = true;
            other.immuneUntil = now + 900;
            if (subMode === 'hotpotato') room.potatoTimer = 8.5;
            broadcast(room, {
              type: 'event',
              event: 'tag',
              from: tagger.name,
              to: subMode === 'vampire' ? `${other.name} (-50 PTS 🧛)` : other.name,
              toId: other.id,
              x: other.x,
              y: other.y + 1,
              z: other.z
            });
          }
          break;
        }
      }
    }

    // Freeze Tag rescue check: non-taggers unfreeze frozen teammates on touch!
    if (subMode === 'freeze') {
      const rescuers = aliveList.filter((p) => !p.isIt && !p.frozen);
      const frozenPlayers = aliveList.filter((p) => p.frozen && now > p.immuneUntil);
      for (const fp of frozenPlayers) {
        for (const r of rescuers) {
          if (Math.hypot(r.x - fp.x, r.z - fp.z) < 2.25 && Math.abs(r.y - fp.y) < 2.1) {
            fp.frozen = false;
            fp.immuneUntil = now + 1400;
            r.roundScore += 80;
            r.score += 80;
            broadcast(room, {
              type: 'event',
              event: 'unfreeze_tag',
              targetId: fp.id,
              targetName: fp.name,
              byName: r.name,
              x: fp.x,
              y: fp.y + 1,
              z: fp.z
            });
            break;
          }
        }
      }
    }
  }

  // --- HOVER-KART RULES ---
  if (mode === 'kart') {
    const sectors = KART_TRACK.checkpoints;
    for (const p of list) {
      if (p.finished) continue;
      const sample = getNearestKartTrackSample(p.x, p.z);
      const sector = Math.floor(sample.u * sectors) % sectors;
      const diff = (sector - p.kartSector + sectors) % sectors;
      if (diff >= 1 && diff <= 4) {
        if (p.kartSector >= sectors - 3 && sector <= 1) {
          p.lap += 1;
          if (p.lap > MINIGAMES.kart.laps) {
            p.finished = true;
            room.finishCount += 1;
            p.finishOrder = room.finishCount;
            const pts = Math.max(100, 550 - room.finishCount * 100);
            p.roundScore += pts;
            p.score += pts;
            broadcast(room, {
              type: 'event',
              event: 'finish',
              playerId: p.id,
              name: p.name,
              place: room.finishCount,
              x: p.x,
              y: p.y + 1,
              z: p.z
            });
            if (room.finishCount === 1 && room.timeLeft > 8) room.timeLeft = 8;
          } else {
            broadcast(room, { type: 'event', event: 'lap', playerId: p.id, lap: p.lap });
          }
        }
        p.kartSector = sector;
      }
    }

    // Simulate Mario Kart Banana Peels & Homing Energy Shells
    for (let i = room.kartHazards.length - 1; i >= 0; i--) {
      const hz = room.kartHazards[i];
      hz.life -= dt;
      if (hz.type === 'shell') {
        hz.x += hz.vx * dt;
        hz.z += hz.vz * dt;
      }
      if (hz.life <= 0) {
        room.kartHazards.splice(i, 1);
        continue;
      }
      for (const p of list) {
        if (p.id === hz.ownerId && hz.life > hz.maxLife - 0.8) continue;
        if (Math.hypot(p.x - hz.x, p.z - hz.z) < 2.35) {
          const owner = room.players.get(hz.ownerId);
          if (owner && owner.id !== p.id) {
            owner.roundScore += 100;
            owner.score += 100;
          }
          broadcast(room, {
            type: 'event',
            event: 'spinout',
            targetId: p.id,
            targetName: p.name,
            hazardType: hz.type,
            byName: owner ? owner.name : 'Hazard',
            x: p.x,
            y: p.y + 1,
            z: p.z
          });
          room.kartHazards.splice(i, 1);
          break;
        }
      }
    }
  }

  // --- SKY PARKOUR RULES ---
  if (mode === 'parkour') {
    for (const p of list) {
      if (p.finished) continue;
      for (const plat of PARKOUR_MAP.platforms) {
        if (plat.checkpoint !== undefined && plat.checkpoint > p.checkpoint) {
          if (Math.abs(p.x - plat.x) <= plat.w / 2 + 1 && Math.abs(p.z - plat.z) <= plat.d / 2 + 1 && p.y >= plat.y - 1) {
            p.checkpoint = plat.checkpoint;
            broadcast(room, { type: 'event', event: 'checkpoint', playerId: p.id, checkpoint: p.checkpoint });
          }
        }
        if (plat.finish) {
          if (Math.abs(p.x - plat.x) <= plat.w / 2 + 1 && Math.abs(p.z - plat.z) <= plat.d / 2 + 1 && p.y >= plat.y - 1.5) {
            p.finished = true;
            room.finishCount += 1;
            p.finishOrder = room.finishCount;
            const pts = Math.max(120, 550 - room.finishCount * 100);
            p.roundScore += pts;
            p.score += pts;
            broadcast(room, {
              type: 'event',
              event: 'finish',
              playerId: p.id,
              name: p.name,
              place: room.finishCount,
              x: p.x,
              y: p.y + 1,
              z: p.z
            });
            if (room.finishCount === 1 && room.timeLeft > 8) room.timeLeft = 8;
          }
        }
      }
    }
  }

  // --- BLASTER DODGEBALL RULES ---
  if (mode === 'dodgeball') {
    const rLimit = DODGEBALL_MAP.radius - 0.8;
    for (let i = room.projectiles.length - 1; i >= 0; i--) {
      const b = room.projectiles[i];
      b.life -= dt;
      b.x += b.vx * dt;
      b.z += b.vz * dt;

      const distFromCenter = Math.hypot(b.x, b.z);
      if (distFromCenter > rLimit) {
        const nx = b.x / distFromCenter;
        const nz = b.z / distFromCenter;
        const dot = b.vx * nx + b.vz * nz;
        b.vx -= 2 * dot * nx;
        b.vz -= 2 * dot * nz;
        b.x = nx * (rLimit - 0.2);
        b.z = nz * (rLimit - 0.2);
        b.bounces += 1;
      }

      for (const ob of DODGEBALL_MAP.obstacles) {
        if (Math.abs(b.x - ob.x) < ob.w / 2 + 0.45 && Math.abs(b.z - ob.z) < ob.d / 2 + 0.45) {
          const dx = Math.abs(b.x - ob.x) - ob.w / 2;
          const dz = Math.abs(b.z - ob.z) - ob.d / 2;
          if (dx > dz) b.vx *= -1;
          else b.vz *= -1;
          b.bounces += 1;
          break;
        }
      }

      const maxBounces = room.variant?.subMode === 'ricochet' ? 5 : 2;
      if (b.life <= 0 || b.bounces > maxBounces) {
        room.projectiles.splice(i, 1);
        continue;
      }

      for (const p of list) {
        if (p.id === b.ownerId || now < p.immuneUntil) continue;
        if (Math.hypot(p.x - b.x, p.z - b.z) < 1.35 && Math.abs(p.y + 1 - b.y) < 1.8) {
          p.immuneUntil = now + 1800;
          const shooter = room.players.get(b.ownerId);
          if (shooter) {
            const hitPts = room.variant?.subMode === 'sniper_speed' ? 300 : 150;
            shooter.roundScore += hitPts;
            shooter.score += hitPts;
          }
          broadcast(room, {
            type: 'event',
            event: 'hit',
            shooterId: b.ownerId,
            shooterName: shooter ? shooter.name : 'Someone',
            targetId: p.id,
            targetName: p.name,
            x: p.x,
            y: p.y + 1,
            z: p.z
          });
          room.projectiles.splice(i, 1);
          break;
        }
      }
    }
  }

  // --- HEX-FALL SURVIVAL RULES ---
  if (mode === 'hexfall') {
    const fallDelay = room.variant?.fallDelay || HEXFALL_TUNING.fallDelaySec;
    for (const id of Object.keys(room.hexBroken)) {
      const entry = room.hexBroken[id];
      if (entry.state === 'warning') {
        entry.t += dt;
        if (entry.t >= fallDelay) {
          entry.state = 'gone';
          entry.t = 0;
        }
      }
    }
    let aliveCount = 0;
    for (const p of list) {
      if (p.y < -7.5) p.eliminated = true;
      if (p.eliminated) continue;
      aliveCount += 1;
      for (const tile of HEX_TILES) {
        if (room.hexBroken[tile.id]) continue;
        if (Math.abs(p.y - tile.y) < 0.85 && Math.hypot(p.x - tile.x, p.z - tile.z) < HEXFALL_TUNING.tileRadius - 0.15) {
          room.hexBroken[tile.id] = { state: 'warning', t: 0 };
        }
      }
    }
    if (now - room.lastScoreTick >= 1000) {
      room.lastScoreTick = now;
      for (const p of list) {
        if (!p.eliminated) { p.roundScore += 15; p.score += 15; }
      }
    }
    if (list.length > 1 && aliveCount <= 1 && room.timeLeft > 2) {
      room.timeLeft = 2;
    } else if (aliveCount === 0) {
      room.timeLeft = 0;
    }
  }

  // --- KING OF THE HILL RULES ---
  if (mode === 'koth') {
    if (now >= room.nextHillSwapMs) {
      room.nextHillSwapMs = now + (room.variant?.shiftMs || 12000);
      room.activeHill = (room.activeHill + 1) % KOTH_MAP.hills.length;
      const h = KOTH_MAP.hills[room.activeHill];
      broadcast(room, { type: 'event', event: 'hill_shift', hillIndex: room.activeHill, hillName: h.name });
    }
    const hill = KOTH_MAP.hills[room.activeHill];
    for (const p of list) {
      p.onHill = Math.hypot(p.x - hill.x, p.z - hill.z) <= hill.r + 0.5 && p.y >= hill.y - 0.8;
    }
    if (now - room.lastScoreTick >= 500) {
      room.lastScoreTick = now;
      const ptsPerTick = room.variant?.subMode === 'blitz' ? 30 : 15;
      for (const p of list) {
        if (p.onHill) {
          p.roundScore += ptsPerTick;
          p.score += ptsPerTick;
        }
      }
    }
  }

  // Broadcast 60Hz snapshot
  broadcast(room, {
    type: 'snapshot',
    timeLeft: Math.ceil(room.timeLeft),
    potatoTimer: mode === 'tag' && room.variant?.subMode === 'hotpotato' ? Math.ceil(room.potatoTimer || 0) : undefined,
    serverTime: timeSec,
    admin: room.admin,
    activeHill: mode === 'koth' ? room.activeHill : 0,
    hexBroken: mode === 'hexfall' ? room.hexBroken : undefined,
    players: list.map((p) => ({
      id: p.id,
      x: Math.round(p.x * 100) / 100,
      y: Math.round(p.y * 100) / 100,
      z: Math.round(p.z * 100) / 100,
      yaw: Math.round(p.yaw * 100) / 100,
      score: p.score,
      roundScore: p.roundScore,
      isIt: p.isIt,
      frozen: p.frozen,
      onHill: mode === 'koth' ? Boolean(p.onHill) : false,
      eliminated: p.eliminated,
      lap: p.lap,
      checkpoint: p.checkpoint,
      finished: p.finished
    })),
    projectiles: mode === 'dodgeball' ? room.projectiles.map((b) => ({
      id: b.id,
      x: Math.round(b.x * 100) / 100,
      y: Math.round(b.y * 100) / 100,
      z: Math.round(b.z * 100) / 100,
      color: b.color
    })) : [],
    kartHazards: mode === 'kart' ? room.kartHazards.map((h) => ({
      id: h.id,
      type: h.type,
      x: Math.round(h.x * 100) / 100,
      z: Math.round(h.z * 100) / 100
    })) : []
  });

  if (room.timeLeft <= 0 || (room.finishCount > 0 && room.finishCount >= list.length)) {
    finishRound(room);
  }
}

// 60Hz Game Loop for silky-smooth 60Hz & 120Hz gameplay!
setInterval(() => {
  for (const room of rooms.values()) {
    tickRoom(room, 1 / 60);
  }
}, 16);

wss.on('connection', (ws) => {
  let currentRoom = null;
  let playerId = null;

  ws.on('message', (raw) => {
    let msg;
    try { msg = JSON.parse(raw.toString()); } catch { return; }

    if (msg.type === 'create' || msg.type === 'join') {
      const name = String(msg.name || 'Cousin').trim().slice(0, 14) || 'Cousin';
      const color = COLORS.includes(msg.color) ? msg.color : COLORS[0];
      const hat = HATS.some((h) => h.id === msg.hat) ? msg.hat : 'none';

      let room;
      if (msg.type === 'create') {
        const code = makeRoomCode();
        room = {
          code,
          hostId: null,
          phase: 'lobby',
          modeSetting: 'party',
          botCount: 6,
          queue: [],
          roundIndex: 0,
          currentMinigame: 'tag',
          timeLeft: 0,
          countdown: 0,
          intermissionLeft: 0,
          roundStartMs: Date.now(),
          players: new Map(),
          projectiles: [],
          kartHazards: [],
          hexBroken: {},
          activeHill: 0,
          admin: { gravityMult: 1, speedMult: 1, sizeMult: 1, jumpMult: 1, infBoost: false }
        };
        rooms.set(code, room);
      } else {
        const code = String(msg.code || '').trim().toUpperCase();
        room = rooms.get(code);
        if (!room) {
          ws.send(JSON.stringify({ type: 'error', message: `Room "${code}" not found. Check the 4-letter code!` }));
          return;
        }
        const humanCount = Array.from(room.players.values()).filter((p) => !p.isBot).length;
        if (humanCount >= 12) {
          ws.send(JSON.stringify({ type: 'error', message: 'That room is full (max 12 human players).' }));
          return;
        }
      }

      playerId = makeId('p');
      currentRoom = room;
      if (!room.hostId) room.hostId = playerId;

      const sp = getSpawnPoint(room.currentMinigame || 'tag', room.players.size, Math.max(4, room.players.size + 1));
      room.players.set(playerId, {
        id: playerId,
        name,
        color,
        hat,
        isBot: false,
        ws,
        score: 0,
        roundScore: 0,
        x: sp.x, y: sp.y, z: sp.z,
        vx: 0, vy: 0, vz: 0,
        yaw: sp.yaw,
        isIt: false,
        eliminated: false,
        immuneUntil: Date.now() + 2000,
        checkpoint: 0,
        lap: 1,
        kartSector: 0,
        finished: false,
        finishOrder: 0
      });

      ws.send(JSON.stringify({ type: 'joined', playerId, room: getRoomSummary(room) }));
      if (room.phase === 'playing' || room.phase === 'countdown') {
        ws.send(JSON.stringify({
          type: 'round_start',
          minigame: room.currentMinigame,
          roundIndex: room.roundIndex,
          totalRounds: room.queue.length,
          countdown: 0,
          room: getRoomSummary(room)
        }));
        if (room.phase === 'playing') {
          ws.send(JSON.stringify({ type: 'phase', phase: 'playing' }));
        }
        broadcast(room, { type: 'bots_sync', room: getRoomSummary(room) });
      } else {
        broadcast(room, { type: 'room_update', room: getRoomSummary(room) });
      }
      return;
    }

    if (!currentRoom || !playerId) return;
    const player = currentRoom.players.get(playerId);
    if (!player) return;

    if (msg.type === 'start' && currentRoom.hostId === playerId) {
      const mode = msg.mode || 'party';
      const botCount = Math.max(0, Math.min(100, Number(msg.botCount) || 0));
      currentRoom.modeSetting = mode;
      currentRoom.botCount = botCount;

      for (const p of currentRoom.players.values()) {
        p.score = 0;
        p.roundScore = 0;
      }
      addBots(currentRoom, botCount);
      currentRoom.queue = mode === 'party' ? [...PARTY_ORDER] : [mode];
      currentRoom.roundIndex = 0;
      startMinigame(currentRoom, currentRoom.queue[0], msg.variantId || 'random');
      return;
    }

    if (msg.type === 'back_lobby' && currentRoom.hostId === playerId) {
      currentRoom.phase = 'lobby';
      for (const [id, p] of currentRoom.players) {
        if (p.isBot) currentRoom.players.delete(id);
      }
      broadcast(currentRoom, { type: 'room_update', room: getRoomSummary(currentRoom) });
      return;
    }

    if (msg.type === 'state' && (currentRoom.phase === 'playing' || currentRoom.phase === 'countdown')) {
      if (Number.isFinite(msg.x)) {
        player.vx = (msg.x - player.x) * 30;
        player.x = msg.x;
      }
      if (Number.isFinite(msg.y)) player.y = msg.y;
      if (Number.isFinite(msg.z)) {
        player.vz = (msg.z - player.z) * 30;
        player.z = msg.z;
      }
      if (Number.isFinite(msg.yaw)) player.yaw = msg.yaw;
      return;
    }

    if (msg.type === 'bonus' && currentRoom.phase === 'playing') {
      const pts = Math.max(0, Math.min(100, Number(msg.pts) || 0));
      player.roundScore += pts;
      player.score += pts;
      return;
    }

    if (msg.type === 'shoot' && currentRoom.phase === 'playing' && currentRoom.currentMinigame === 'dodgeball') {
      const now = Date.now();
      const sub = currentRoom.variant?.subMode;
      const cd = sub === 'rapid_frenzy' ? 120 : 250;
      if (now - (player.lastShot || 0) < cd) return;
      player.lastShot = now;
      if (msg.triple || sub === 'triple_mayhem') {
        spawnProjectile(currentRoom, player, player.x, player.y, player.z, msg.dx || 0, msg.dz || 1, -0.22);
        spawnProjectile(currentRoom, player, player.x, player.y, player.z, msg.dx || 0, msg.dz || 1, 0);
        spawnProjectile(currentRoom, player, player.x, player.y, player.z, msg.dx || 0, msg.dz || 1, 0.22);
      } else {
        spawnProjectile(currentRoom, player, player.x, player.y, player.z, msg.dx || 0, msg.dz || 1, 0);
      }
      return;
    }

    if (msg.type === 'pulse' && currentRoom.phase === 'playing' && currentRoom.currentMinigame === 'koth') {
      const now = Date.now();
      if (now - (player.lastPulse || 0) < KOTH_TUNING.pulseCooldownMs - 100) return;
      player.lastPulse = now;
      triggerKothPulse(currentRoom, player);
      return;
    }

    if (msg.type === 'kart_item' && currentRoom.phase === 'playing' && currentRoom.currentMinigame === 'kart') {
      const dx = Number(msg.dx) || 0;
      const dz = Number(msg.dz) || 1;
      const len = Math.hypot(dx, dz) || 1;
      const ndx = dx / len;
      const ndz = dz / len;
      if (msg.item === 'banana') {
        currentRoom.kartHazards.push({
          id: makeId('bn'),
          type: 'banana',
          ownerId: player.id,
          x: player.x - ndx * 2.8,
          z: player.z - ndz * 2.8,
          vx: 0,
          vz: 0,
          life: 18,
          maxLife: 18
        });
      } else if (msg.item === 'shell') {
        currentRoom.kartHazards.push({
          id: makeId('sh'),
          type: 'shell',
          ownerId: player.id,
          x: player.x + ndx * 2.4,
          z: player.z + ndz * 2.4,
          vx: ndx * 62,
          vz: ndz * 62,
          life: 3.8,
          maxLife: 3.8
        });
      }
      return;
    }

    // --- HOST ADMIN CHAOS CONTROLS ---
    if (msg.type === 'admin' && currentRoom.hostId === playerId) {
      const act = msg.action;
      const boolKeys = new Set(['infBoost', 'reverseControls', 'discoMode', 'airJump', 'iceFloor', 'hostInvisible']);
      if (act === 'set' && msg.key in currentRoom.admin) {
        if (boolKeys.has(msg.key)) {
          currentRoom.admin[msg.key] = Boolean(msg.value);
          const on = currentRoom.admin[msg.key];
          const banners = {
            infBoost: on ? '⚡ INFINITE BOOST ON!' : '⚡ INFINITE BOOST OFF',
            reverseControls: on ? '🔄 CONTROLS REVERSED!' : '🔄 CONTROLS NORMAL',
            discoMode: on ? '🪩 DISCO PARTY MODE!' : '🪩 DISCO MODE OFF',
            airJump: on ? '🦘 INFINITE AIR JUMP ON!' : '🦘 AIR JUMP OFF',
            iceFloor: on ? '🧊 SUPER SLIPPERY ICE FLOOR!' : '🧊 ICE FLOOR OFF',
            hostInvisible: on ? '👻 HOST WENT INVISIBLE!' : '👻 HOST VISIBLE AGAIN'
          };
          broadcast(currentRoom, { type: 'event', event: 'admin_banner', text: banners[msg.key] || '⚡ ADMIN UPDATED!' });
        } else {
          const val = Math.max(0, Math.min(4, Number(msg.value)));
          if (Number.isFinite(val)) {
            currentRoom.admin[msg.key] = val;
            const labels = {
              gravityMult: val === 0 ? '🪐 ZERO GRAVITY!' : `🪐 GRAVITY ${val}x!`,
              speedMult: val < 0.8 ? '🐢 SLOW-MO!' : (val > 1.2 ? `🚀 ${val}x HYPER SPEED!` : '⚡ NORMAL SPEED'),
              sizeMult: val > 1.5 ? '🦖 GIANT PLAYERS!' : (val < 0.8 ? '🐜 TINY PLAYERS!' : '⚡ NORMAL SIZE'),
              jumpMult: val > 1.2 ? `🦘 ${val}x SUPER JUMP!` : '⚡ NORMAL JUMP'
            };
            broadcast(currentRoom, { type: 'event', event: 'admin_banner', text: labels[msg.key] || '⚡ ADMIN UPDATED!' });
          }
        }
      } else if (act === 'spawn_bots') {
        const count = Math.max(1, Math.min(100, Number(msg.value) || 1));
        const totalBots = spawnExtraBots(currentRoom, count);
        broadcast(currentRoom, { type: 'bots_sync', room: getRoomSummary(currentRoom), botCount: totalBots });
        broadcast(currentRoom, { type: 'event', event: 'admin_banner', text: `🤖 BOT SWARM! (${totalBots} BOTS!)` });
      } else if (act === 'clear_bots') {
        for (const [id, p] of currentRoom.players) {
          if (p.isBot) currentRoom.players.delete(id);
        }
        broadcast(currentRoom, { type: 'bots_sync', room: getRoomSummary(currentRoom), botCount: 0 });
        broadcast(currentRoom, { type: 'event', event: 'admin_banner', text: '🧹 BOTS CLEARED!' });
      } else if (act === 'mega_blast') {
        broadcast(currentRoom, { type: 'event', event: 'mega_blast', fromName: player.name });
      } else if (act === 'tp_all') {
        for (const p of currentRoom.players.values()) {
          if (p.id === playerId) continue;
          const a = Math.random() * Math.PI * 2;
          const tx = player.x + Math.cos(a) * 2.5;
          const tz = player.z + Math.sin(a) * 2.5;
          if (p.isBot) {
            p.x = tx; p.y = player.y + 0.5; p.z = tz;
          } else if (p.ws && p.ws.readyState === 1) {
            p.ws.send(JSON.stringify({ type: 'event', event: 'tp_to', x: tx, y: player.y + 1, z: tz, byName: player.name }));
          }
        }
        broadcast(currentRoom, { type: 'event', event: 'admin_banner', text: `🧲 EVERYONE TELEPORTED TO ${player.name}!` });
      } else if (act === 'freeze_others') {
        currentRoom.admin.frozenUntil = Date.now() + 5000;
        for (const p of currentRoom.players.values()) {
          if (p.id !== playerId && !p.isBot && p.ws && p.ws.readyState === 1) {
            p.ws.send(JSON.stringify({ type: 'event', event: 'frozen', durationMs: 5000, byName: player.name }));
          }
        }
        broadcast(currentRoom, { type: 'event', event: 'admin_banner', text: '🥶 EVERYONE FROZEN FOR 5s!' });
      } else if (act === 'chaos_rain') {
        const mode = currentRoom.currentMinigame;
        if (mode === 'kart') {
          for (let i = 0; i < 14; i++) {
            const a = Math.random() * Math.PI * 2;
            const pt = getKartTrackPoint(a);
            const tan = getKartTrackTangent(a);
            const lane = (Math.random() - 0.5) * (KART_TRACK.width - 3);
            currentRoom.kartHazards.push({
              id: makeId('bn'),
              type: i % 3 === 0 ? 'shell' : 'banana',
              ownerId: player.id,
              x: pt.x + (-tan.z) * lane,
              z: pt.z + (tan.x) * lane,
              vx: i % 3 === 0 ? tan.x * 48 : 0,
              vz: i % 3 === 0 ? tan.z * 48 : 0,
              life: i % 3 === 0 ? 4.5 : 18,
              maxLife: 18
            });
          }
          broadcast(currentRoom, { type: 'event', event: 'admin_banner', text: '🍌 BANANA & SHELL RAIN!!' });
        } else if (mode === 'dodgeball') {
          for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            spawnProjectile(currentRoom, player, Math.cos(a) * 18, 0.5, Math.sin(a) * 18, -Math.cos(a), -Math.sin(a), (Math.random() - 0.5) * 0.5);
          }
          broadcast(currentRoom, { type: 'event', event: 'admin_banner', text: '☄️ DODGEBALL METEOR STORM!' });
        } else if (mode === 'hexfall') {
          const intact = HEX_TILES.filter((t) => !currentRoom.hexBroken[t.id]);
          for (let i = 0; i < Math.min(18, intact.length); i++) {
            const pick = intact.splice(Math.floor(Math.random() * intact.length), 1)[0];
            if (pick) currentRoom.hexBroken[pick.id] = { state: 'warning', t: 0 };
          }
          broadcast(currentRoom, { type: 'event', event: 'admin_banner', text: '☄️ HEX SHATTER STORM!' });
        } else {
          broadcast(currentRoom, { type: 'event', event: 'mega_blast', fromName: 'METEOR STORM' });
        }
      } else if (act === 'give_points') {
        player.roundScore += 500;
        player.score += 500;
        broadcast(currentRoom, { type: 'event', event: 'admin_banner', text: `💰 ${player.name} CLAIMED +500 PTS!` });
      } else if (act === 'shuffle_it') {
        const list = Array.from(currentRoom.players.values());
        list.forEach((p) => (p.isIt = false));
        const pick = list[Math.floor(Math.random() * list.length)];
        if (pick) {
          pick.isIt = true;
          broadcast(currentRoom, { type: 'event', event: 'admin_banner', text: `🔥 ${pick.name} IS NOW IT!` });
        }
      } else if (act === 'add_time') {
        currentRoom.timeLeft += 30;
        broadcast(currentRoom, { type: 'event', event: 'admin_banner', text: '⏱️ +30 SECONDS ADDED!' });
      } else if (act === 'skip_round') {
        finishRound(currentRoom);
      } else if (act === 'reset') {
        currentRoom.admin = {
          gravityMult: 1,
          speedMult: 1,
          sizeMult: 1,
          jumpMult: 1,
          infBoost: false,
          reverseControls: false,
          discoMode: false,
          airJump: false,
          iceFloor: false,
          hostInvisible: false,
          frozenUntil: 0
        };
        broadcast(currentRoom, { type: 'event', event: 'admin_banner', text: '🔄 ALL ADMIN MODS RESET!' });
      }
    }
  });

  ws.on('close', () => {
    if (!currentRoom || !playerId) return;
    currentRoom.players.delete(playerId);

    const humans = Array.from(currentRoom.players.values()).filter((p) => !p.isBot);
    if (humans.length === 0) {
      rooms.delete(currentRoom.code);
    } else {
      if (currentRoom.hostId === playerId) currentRoom.hostId = humans[0].id;
      broadcast(currentRoom, { type: 'room_update', room: getRoomSummary(currentRoom) });
    }
  });
});

const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
server.listen(PORT, HOST, () => {
  console.log(`Cousin Clash 3D server running at http://localhost:${PORT}`);
});
