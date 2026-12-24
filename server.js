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
  VISORS,
  TRAILS,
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
import { getVariant, GAME_VARIANTS } from './src/game/variants.js';
import { HEXFALL_TUNING, generateHexTiles } from './src/game/minigames/hexfall.js';
import { KOTH_MAP, KOTH_TUNING } from './src/game/minigames/koth.js';
import { SUMO_MAP, SUMO_TUNING } from './src/game/minigames/sumo.js';
import { REDLIGHT_MAP, REDLIGHT_TUNING } from './src/game/minigames/redlight.js';
import { CTF_MAP, CTF_TUNING } from './src/game/minigames/ctf.js';
import { SOCCER_MAP, SOCCER_TUNING } from './src/game/minigames/soccer.js';
import { LAVATOWER_MAP, LAVATOWER_TUNING } from './src/game/minigames/lavatower.js';
import { BOSS_MAP, BOSS_TUNING } from './src/game/minigames/bossfight.js';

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

function assignTeams(room) {
  let i = 0;
  for (const p of room.players.values()) {
    p.team = room.teamsEnabled ? (i % 2 === 0 ? 'red' : 'blue') : null;
    i += 1;
  }
}

function getRoomSummary(room) {
  return {
    code: room.code,
    hostId: room.hostId,
    phase: room.phase,
    modeSetting: room.modeSetting,
    botCount: room.botCount,
    teamsEnabled: Boolean(room.teamsEnabled),
    currentMinigame: room.currentMinigame,
    roundIndex: room.roundIndex,
    totalRounds: room.queue.length,
    admin: room.admin,
    players: Array.from(room.players.values()).map((p) => ({
      id: p.id,
      name: p.name,
      color: p.color,
      hat: p.hat,
      visor: p.visor || 'none',
      trail: p.trail || 'none',
      team: p.team || null,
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
  if (minigame === 'sumo') {
    const angle = (index / Math.max(1, total)) * Math.PI * 2;
    const rad = Math.min(14, 7 + (index % 3) * 2.5);
    return { x: Math.cos(angle) * rad, y: 0.5, z: Math.sin(angle) * rad, yaw: angle + Math.PI };
  }
  if (minigame === 'redlight') {
    const spread = ((index % 8) - 3.5) * 3.2;
    const row = Math.floor(index / 8) * 2.4;
    return { x: spread, y: 0, z: REDLIGHT_MAP.startZ - row, yaw: Math.PI };
  }
  if (minigame === 'ctf') {
    const isRed = index % 2 === 0;
    const row = Math.floor(index / 2);
    return { x: isRed ? -24 : 24, y: 0, z: ((row % 5) - 2) * 3.5, yaw: isRed ? Math.PI / 2 : -Math.PI / 2 };
  }
  if (minigame === 'soccer') {
    const isRed = index % 2 === 0;
    const row = Math.floor(index / 2);
    return { x: isRed ? -22 : 22, y: 0.35, z: ((row % 5) - 2) * 4.2, yaw: isRed ? Math.PI / 2 : -Math.PI / 2 };
  }
  if (minigame === 'lavatower') {
    const a = (index / Math.max(1, total)) * Math.PI * 2;
    return { x: Math.cos(a) * 3.5, y: 0.5, z: Math.sin(a) * 3.5, yaw: a };
  }
  if (minigame === 'bossfight') {
    const a = (index / Math.max(1, total)) * Math.PI * 2;
    return { x: Math.cos(a) * 20, y: 0, z: Math.sin(a) * 20, yaw: a + Math.PI };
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
    visor: VISORS[idx % VISORS.length].id,
    trail: TRAILS[idx % TRAILS.length].id,
    team: room.teamsEnabled ? (idx % 2 === 0 ? 'red' : 'blue') : null,
    isBot: true,
    ws: null,
    score: 0,
    roundScore: 0,
    x: sp.x + (Math.random() - 0.5) * 4,
    y: sp.y,
    z: sp.z + (Math.random() - 0.5) * 4,
    prevX: sp.x,
    prevZ: sp.z,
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
    botSpeed: 17.5 + (idx % 6) * 1.5,
    botTargetIdx: 1,
    botShootCd: 1.8 + Math.random() * 2.0,
    botPulseCd: 3.5 + Math.random() * 3.0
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
  // Auto-enable Red vs Blue teams for CTF & Rocket Car Soccer!
  const forceTeams = mg.id === 'ctf' || mg.id === 'soccer';
  const prevTeams = room.teamsEnabled;
  if (forceTeams) room.teamsEnabled = true;
  assignTeams(room);
  if (forceTeams) room.teamsEnabled = prevTeams;

  room.phase = 'countdown';
  room.countdown = 3.0;
  room.timeLeft = mg.duration;
  room.roundDuration = mg.duration;
  room.potatoTimer = 10.0;
  room.sumoRadius = SUMO_MAP.baseRadius;
  room.lightState = 'green';
  room.lightNextChangeMs = Date.now() + 6200;
  room.redGraceUntil = 0;
  room.teamScores = { red: 0, blue: 0 };
  room.ctf = {
    red: { x: CTF_MAP.redBase.x, y: 0, z: CTF_MAP.redBase.z, carrierId: null },
    blue: { x: CTF_MAP.blueBase.x, y: 0, z: CTF_MAP.blueBase.z, carrierId: null }
  };
  room.ball = { x: 0, y: SOCCER_TUNING.ballRadius, z: 0, vx: 0, vy: 0, vz: 0 };
  room.lavaY = LAVATOWER_TUNING.lavaStartY;
  const maxHp = Math.max(800, BOSS_TUNING.bossMaxHp + room.players.size * 60);
  room.boss = {
    x: 0, z: 0, yaw: 0,
    hp: maxHp, maxHp,
    phase: 'chase',
    phaseUntil: Date.now() + 7000,
    laserAngle: 0,
    shockRadius: 0
  };
  room.twistTriggered = false;
  room.activeTwist = null;
  room.twistUntil = 0;
  room.voteOptions = [];
  room.votes = new Map();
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
    p.prevX = sp.x;
    p.prevZ = sp.z;
    p.vx = 0;
    p.vy = 0;
    p.vz = 0;
    p.yaw = sp.yaw;
    p.roundScore = 0;
    p.isIt = mg.id === 'tag' && idx === itIdx;
    p.wasTagged = p.isIt;
    p.frozen = false;
    p.onHill = false;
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

function generateVoteOptions(excludeMinigame) {
  const pool = PARTY_ORDER.filter((m) => m !== excludeMinigame);
  const picks = [];
  while (picks.length < 3 && pool.length > 0) {
    const idx = Math.floor(Math.random() * pool.length);
    const mId = pool.splice(idx, 1)[0];
    const mg = MINIGAMES[mId];
    const vList = GAME_VARIANTS[mId] || [];
    const v = vList[Math.floor(Math.random() * vList.length)];
    picks.push({
      minigame: mId,
      variantId: v ? v.id : 'random',
      icon: mg.icon,
      name: v ? v.name : mg.name,
      subLabel: v ? v.subLabel : mg.name
    });
  }
  return picks;
}

function finishRound(room) {
  if (room.phase !== 'playing') return;
  room.phase = 'intermission';
  room.intermissionLeft = 7.5;

  if (room.currentMinigame === 'parkour' || room.currentMinigame === 'redlight') {
    for (const p of room.players.values()) {
      if (!p.finished) {
        const bonus = p.checkpoint * 60;
        p.roundScore += bonus;
        p.score += bonus;
      }
    }
  } else if (room.currentMinigame === 'hexfall' || room.currentMinigame === 'sumo') {
    for (const p of room.players.values()) {
      if (!p.eliminated) {
        p.roundScore += 250;
        p.score += 250;
      }
    }
  } else if (room.currentMinigame === 'tag') {
    for (const p of room.players.values()) {
      if (!p.eliminated && !p.isIt && !p.frozen) {
        const bonus = p.wasTagged ? 150 : 200;
        p.roundScore += bonus;
        p.score += bonus;
      }
    }
  }

  const standings = Array.from(room.players.values())
    .map((p) => ({
      id: p.id,
      name: p.name,
      color: p.color,
      hat: p.hat,
      visor: p.visor || 'none',
      team: p.team || null,
      score: p.score,
      roundScore: p.roundScore,
      isBot: p.isBot
    }))
    .sort((a, b) => b.score - a.score);

  const roundTop = [...standings].sort((a, b) => b.roundScore - a.roundScore)[0];
  const mvpBadges = [];
  if (roundTop) {
    const modeLabel = {
      tag: '🔥 Tag Master',
      kart: '🏎️ Speed Demon',
      parkour: '🏃 Parkour Pro',
      dodgeball: '🎯 Sniper King',
      hexfall: '⬡ Last Survivor',
      koth: '👑 Hill Monarch',
      sumo: '🥋 Sumo Champion',
      redlight: '🚦 Ice Nerves'
    }[room.currentMinigame] || '⭐ Round MVP';
    mvpBadges.push(`${modeLabel}: ${roundTop.name} (+${roundTop.roundScore})`);
  }
  if (room.teamsEnabled) {
    let redPts = 0;
    let bluePts = 0;
    for (const s of standings) {
      if (s.team === 'red') redPts += s.score;
      else if (s.team === 'blue') bluePts += s.score;
    }
    mvpBadges.push(`🔴 Red ${redPts} vs 🔵 Blue ${bluePts}`);
  }

  const isFinal = room.roundIndex + 1 >= room.queue.length;
  if (isFinal) {
    room.phase = 'finished';
    room.voteOptions = [];
  } else {
    room.voteOptions = generateVoteOptions(room.currentMinigame);
    room.votes = new Map();
  }

  broadcast(room, {
    type: 'round_end',
    minigame: room.currentMinigame,
    isFinal,
    standings,
    mvpBadges,
    voteOptions: room.voteOptions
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
  const now = Date.now();
  const isSumo = room.currentMinigame === 'sumo';
  const radius = isSumo ? SUMO_TUNING.pulseRadius : KOTH_TUNING.pulseRadius;
  const baseForce = isSumo ? SUMO_TUNING.pulseForce : KOTH_TUNING.pulseForce;
  const variantMult = room.variant?.pulseMult || 1;
  const maxForce = isSumo ? 30 : 22;
  const immuneMs = isSumo ? 900 : 1400;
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
    if (other.id === source.id || other.eliminated) continue;
    if (now < (other.knockbackImmuneUntil || 0)) continue;
    const dx = other.x - source.x;
    const dz = other.z - source.z;
    const dist = Math.hypot(dx, dz);
    if (dist < radius && Math.abs(other.y - source.y) < 3.5) {
      const falloff = 1 - (dist / radius) * 0.45;
      const force = Math.min(maxForce, baseForce * variantMult * falloff);
      const liftY = isSumo
        ? Math.min(9, 6.8 * Math.min(1.3, variantMult) * (0.7 + 0.3 * falloff))
        : Math.min(7.5, 5.5 * Math.min(1.25, variantMult) * (0.7 + 0.3 * falloff));
      const nx = dist > 0.01 ? dx / dist : 1;
      const nz = dist > 0.01 ? dz / dist : 0;
      other.knockbackImmuneUntil = now + immuneMs;
      if (other.isBot) {
        other.vx = nx * force;
        other.vz = nz * force;
        other.vy = liftY;
        other.botKnockStunUntil = now + 550;
      } else if (other.ws && other.ws.readyState === 1) {
        other.ws.send(JSON.stringify({
          type: 'event',
          event: 'knockback',
          vx: nx * force,
          vy: liftY,
          vz: nz * force,
          fromName: source.name
        }));
      }
    }
  }
}

function resolveServerObstacles(entity, obstacles, radius = 0.74) {
  for (let pass = 0; pass < 3; pass++) {
    for (const ob of obstacles) {
      const obY = ob.y !== undefined ? ob.y : ob.h / 2;
      const hw = ob.w / 2 + radius;
      const hd = ob.d / 2 + radius;
      const topY = obY + ob.h / 2;
      if ((entity.y || 0) < topY - 0.15 && Math.abs(entity.x - ob.x) < hw && Math.abs(entity.z - ob.z) < hd) {
        const penX = hw - Math.abs(entity.x - ob.x);
        const penZ = hd - Math.abs(entity.z - ob.z);
        if (penX < penZ) entity.x += entity.x >= ob.x ? penX : -penX;
        else entity.z += entity.z >= ob.z ? penZ : -penZ;
      }
    }
  }
}

function initBotPersonality(bot, idxBot) {
  if (bot.aiInit) return;
  bot.aiInit = true;
  const traits = ['aggressive', 'cautious', 'trickster', 'speedster', 'explorer'];
  bot.aiTrait = traits[(idxBot + Math.floor(Math.random() * traits.length)) % traits.length];
  bot.aiSpeedVar = 0.74 + Math.random() * 0.16;
  bot.aiSteerX = 0;
  bot.aiSteerZ = 0;
  bot.aiWanderX = (Math.random() - 0.5) * 32;
  bot.aiWanderZ = (Math.random() - 0.5) * 32;
  bot.aiRetargetAt = 0;
  bot.aiLaneBias = ((idxBot % 9) - 4) * 3.1 + (Math.random() - 0.5) * 1.4;
  bot.aiRedReaction = bot.aiTrait === 'cautious' ? -0.15 : (bot.aiTrait === 'aggressive' ? 0.42 : 0.12);
}

function smoothMoveBot(bot, desiredX, desiredZ, speed, dt, turnSmooth = 6.5) {
  const len = Math.hypot(desiredX, desiredZ);
  const nx = len > 0.001 ? desiredX / len : 0;
  const nz = len > 0.001 ? desiredZ / len : 0;
  const blend = 1 - Math.exp(-turnSmooth * dt);
  bot.aiSteerX = (bot.aiSteerX || 0) + (nx - (bot.aiSteerX || 0)) * blend;
  bot.aiSteerZ = (bot.aiSteerZ || 0) + (nz - (bot.aiSteerZ || 0)) * blend;
  const sLen = Math.hypot(bot.aiSteerX, bot.aiSteerZ);
  if (sLen > 0.05) {
    bot.x += (bot.aiSteerX / sLen) * speed * Math.min(1, sLen) * dt;
    bot.z += (bot.aiSteerZ / sLen) * speed * Math.min(1, sLen) * dt;
    bot.yaw = Math.atan2(bot.aiSteerX, bot.aiSteerZ);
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
    initBotPersonality(bot, idxBot);
    if (timeSec >= (bot.aiRetargetAt || 0)) {
      bot.aiRetargetAt = timeSec + 2.2 + Math.random() * 2.8;
      bot.aiWanderX = (Math.random() - 0.5) * 44;
      bot.aiWanderZ = (Math.random() - 0.5) * 44;
    }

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
          tx = best.x - bot.x + Math.cos(spreadA) * 1.4;
          tz = best.z - bot.z + Math.sin(spreadA) * 1.4;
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
        if (frozenTeammates.length > 0 && distToIt > 8 && (bot.aiTrait === 'aggressive' || bot.aiTrait === 'explorer')) {
          let bestRD = 18;
          for (const fp of frozenTeammates) {
            const d = Math.hypot(fp.x - bot.x, fp.z - bot.z);
            if (d < bestRD) { bestRD = d; rescueTarget = fp; }
          }
        }
        if (rescueTarget) {
          tx = rescueTarget.x - bot.x;
          tz = rescueTarget.z - bot.z;
        } else if (nearestIt && distToIt < 14) {
          const dx = bot.x - nearestIt.x;
          const dz = bot.z - nearestIt.z;
          const safeDist = Math.max(0.5, distToIt);
          // Personality-driven evasion: tricksters juke sideways, speedsters sprint to jump pads!
          if (distToIt < 10 && bot.aiTrait === 'speedster') {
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
              tx = (dx / safeDist) * 14;
              tz = (dz / safeDist) * 14;
            }
          } else if (bot.aiTrait === 'trickster') {
            const juke = Math.sin(timeSec * 2.0 + idxBot) >= 0 ? 1 : -1;
            tx = (dx / safeDist) * 10 + (-dz / safeDist) * 6 * juke;
            tz = (dz / safeDist) * 10 + (dx / safeDist) * 6 * juke;
          } else {
            tx = (dx / safeDist) * 14 + Math.cos(spreadA) * 4;
            tz = (dz / safeDist) * 14 + Math.sin(spreadA) * 4;
          }
        } else {
          // Independent exploration around the arena!
          tx = bot.aiWanderX - bot.x;
          tz = bot.aiWanderZ - bot.z;
        }
      }
      const isJugg = room.variant?.subMode === 'juggernaut';
      const spd = (bot.isIt ? (isJugg ? 12.2 : 11.4) : 10.2) * (bot.aiSpeedVar || 0.82);
      const prevX = bot.x;
      const prevZ = bot.z;

      // Active anti-stuck detour steering around corners & cover walls
      if ((bot.detourTimer || 0) > 0) {
        bot.detourTimer -= dt;
        tx = bot.detourX || 0;
        tz = bot.detourZ || 0;
      }

      const len = Math.hypot(tx, tz) || 1;
      const dirX = tx / len;
      const dirZ = tz / len;
      smoothMoveBot(bot, tx, tz, spd, dt, 6.2);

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

      // Smart anti-stuck: wall-slide + hop over low cover + flip detour around corners
      const moved = Math.hypot(bot.x - prevX, bot.z - prevZ);
      if (moved < spd * dt * 0.42) {
        bot.stuckTime = (bot.stuckTime || 0) + dt;
        const side = bot.steerSide || (idxBot % 2 === 0 ? 1 : -1);
        bot.x += (-dirZ) * spd * dt * 0.95 * side;
        bot.z += (dirX) * spd * dt * 0.95 * side;
        resolveServerObstacles(bot, TAG_MAP.obstacles, 0.78);
        bot.x = Math.max(-lim, Math.min(lim, bot.x));
        bot.z = Math.max(-lim, Math.min(lim, bot.z));

        if (bot.stuckTime > 0.22) {
          bot.steerSide = -side;
          // Hop to clear low crates/hedges
          if (bot.y === 0) bot.vy = 14.0;
          if (bot.stuckTime > 0.85) {
            // Escape tight corner toward open arena center
            bot.detourX = -bot.x + (Math.random() - 0.5) * 8;
            bot.detourZ = -bot.z + (Math.random() - 0.5) * 8;
            bot.detourTimer = 0.75;
            bot.stuckTime = 0;
          } else {
            // Smooth perpendicular detour around the obstacle
            bot.detourX = (-dirZ) * side * 12 - dirX * 3;
            bot.detourZ = (dirX) * side * 12 - dirZ * 3;
            bot.detourTimer = 0.55;
          }
        }
      } else {
        bot.stuckTime = Math.max(0, (bot.stuckTime || 0) - dt * 2.5);
      }

      const mdx = bot.x - prevX;
      const mdz = bot.z - prevZ;
      if (Math.hypot(mdx, mdz) > 0.005) bot.yaw = Math.atan2(mdx, mdz);
    } else if (mode === 'kart') {
      if (bot.finished) continue;
      if (Date.now() < (bot.botStunUntil || 0)) {
        bot.yaw += dt * 11.5;
        continue;
      }
      // Dynamic apex racing line + mild occasional surge
      const boostWave = Math.sin(timeSec * 1.1 + idxBot * 1.7) > 0.8 ? 1.1 : 1.0;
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

      // Kart bots occasionally use Mario Kart items (bananas/shells) if <= 8 hazards active
      if (!manyBots || idxBot < 8) {
        bot.botShootCd = (bot.botShootCd || 6) - dt;
        if (bot.botShootCd <= 0 && room.kartHazards.length < 8) {
          bot.botShootCd = 9.0 + Math.random() * 7.0;
          const isShell = Math.random() < 0.35;
          room.kartHazards.push({
            id: makeId(isShell ? 'sh' : 'bn'),
            type: isShell ? 'shell' : 'banana',
            ownerId: bot.id,
            x: bot.x + (isShell ? tan.x * 2.6 : -tan.x * 2.8),
            z: bot.z + (isShell ? tan.z * 2.6 : -tan.z * 2.8),
            vx: isShell ? tan.x * 48 : 0,
            vz: isShell ? tan.z * 48 : 0,
            life: isShell ? 3.0 : 12,
            maxLife: isShell ? 3.0 : 12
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
      // Pause briefly on moving platforms or occasionally hesitate before jumping
      const waiting = (targetPlat.moveX && Math.abs(tp.x - bot.x) > 4.5 && dist < 11)
        || (dist < 4.5 && Math.sin(timeSec * 1.4 + idxBot * 2.1) > 0.72);
      const spd = waiting ? 1.8 : (6.8 + (idxBot % 4) * 0.45);
      if (dist < 1.8) {
        bot.botTargetIdx = Math.min(platforms.length - 1, idx + 1);
      } else {
        bot.x += (dx / dist) * spd * dt;
        bot.z += (dz / dist) * spd * dt;
        bot.yaw = Math.atan2(dx, dz);
      }
      // Crisp jump arc between platforms & over sweepers
      const jumpArc = dist > 2.8 ? Math.abs(Math.sin(timeSec * 6.5 + idxBot)) * 2.0 : 0;
      const targetY = tp.y + jumpArc;
      bot.y += (targetY - bot.y) * Math.min(1, dt * 8);
    } else if (mode === 'dodgeball') {
      // Casual Dodgeball AI: mild sidestepping + fair targeting across all rivals (not humans-only!)
      let dodgeX = 0;
      let dodgeZ = 0;
      for (let pi = 0; pi < Math.min(room.projectiles.length, 12); pi++) {
        const b = room.projectiles[pi];
        if (b.ownerId === bot.id) continue;
        const bx = bot.x - b.x;
        const bz = bot.z - b.z;
        const bd = Math.hypot(bx, bz);
        if (bd < 5.5) {
          const bLen = Math.hypot(b.vx, b.vz) || 1;
          const side = (idxBot % 2 === 0 ? 1 : -1);
          dodgeX += (-b.vz / bLen) * 5.5 * side;
          dodgeZ += (b.vx / bLen) * 5.5 * side;
        }
      }
      const orbitA = timeSec * (0.65 + (idxBot % 4) * 0.08) + idxBot * 1.1;
      const orbitR = 12 + (idxBot % 3) * 4;
      const desiredX = Math.cos(orbitA) * orbitR;
      const desiredZ = Math.sin(orbitA) * orbitR;
      bot.x += ((desiredX - bot.x) * 1.6 + dodgeX) * dt;
      bot.z += ((desiredZ - bot.z) * 1.6 + dodgeZ) * dt;
      bot.y = 0;
      resolveServerObstacles(bot, DODGEBALL_MAP.obstacles, 0.78);
      const rDist = Math.hypot(bot.x, bot.z);
      if (rDist > DODGEBALL_MAP.radius - 1.5) {
        bot.x = (bot.x / rDist) * (DODGEBALL_MAP.radius - 1.5);
        bot.z = (bot.z / rDist) * (DODGEBALL_MAP.radius - 1.5);
      }

      // Fair aiming at nearest rival (bots & humans equally) with human-like aim spread
      let target = null;
      let bestD = Infinity;
      const sampleCount = Math.min(list.length, 16);
      for (let j = 0; j < sampleCount; j++) {
        const other = list[(idxBot + j) % list.length];
        if (!other || other.id === bot.id || other.eliminated) continue;
        if (room.teamsEnabled && other.team && other.team === bot.team) continue;
        const d = Math.hypot(other.x - bot.x, other.z - bot.z);
        if (d < bestD) { bestD = d; target = other; }
      }
      if (target) {
        const baseDx = target.x - bot.x;
        const baseDz = target.z - bot.z;
        bot.yaw = Math.atan2(baseDx, baseDz);
        bot.botShootCd = (bot.botShootCd || 2.0) - dt;
        if (bot.botShootCd <= 0 && room.projectiles.length < 30) {
          bot.botShootCd = (manyBots ? 3.8 : 2.3) + Math.random() * 1.6;
          const spread = (Math.random() - 0.5) * 0.55;
          const aimA = Math.atan2(baseDx, baseDz) + spread;
          spawnProjectile(room, bot, bot.x, bot.y, bot.z, Math.sin(aimA), Math.cos(aimA));
        }
      }
    } else if (mode === 'hexfall') {
      if (bot.eliminated) continue;
      // Casual Hex-Fall AI: prefers intact tiles, occasionally steps on cracking tiles like humans
      let bestTile = null;
      let bestScore = Infinity;
      for (let ti = 0; ti < HEX_TILES.length; ti++) {
        const tile = HEX_TILES[ti];
        const st = room.hexBroken[tile.id];
        if (st && st.state === 'gone') continue;
        if (tile.y > bot.y + 1.2) continue;
        const dist = Math.hypot(tile.x - bot.x, tile.z - bot.z);
        const tierPenalty = (bot.y - tile.y) * 4.0;
        const warnPenalty = st ? 3.5 : 0;
        const spreadBias = ((ti + idxBot) % 7) * 0.55;
        const score = dist + tierPenalty + warnPenalty + spreadBias;
        if (score < bestScore) { bestScore = score; bestTile = tile; }
      }
      if (bestTile) {
        const dx = bestTile.x - bot.x;
        const dz = bestTile.z - bot.z;
        const dist = Math.hypot(dx, dz) || 1;
        const spd = 7.8 * (bot.aiSpeedVar || 0.82);
        if (dist > 0.35) {
          bot.x += (dx / dist) * spd * dt;
          bot.z += (dz / dist) * spd * dt;
          bot.yaw = Math.atan2(dx, dz);
        }
        // Jump across gaps if target tile is > 3.4u away and bot is grounded
        if (dist > 3.4 && dist < 7.0 && bot.vy === 0 && Math.abs(bot.y - bestTile.y) < 0.8) {
          bot.vy = 11.4;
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
      const nowMs = Date.now();
      const hill = KOTH_MAP.hills[room.activeHill] || KOTH_MAP.hills[0];
      bot.x += bot.vx * dt;
      bot.z += bot.vz * dt;
      bot.vx *= Math.pow(0.18, dt);
      bot.vz *= Math.pow(0.18, dt);

      if (nowMs >= (bot.botKnockStunUntil || 0)) {
        const spreadA = idxBot * 2.39996 + timeSec * 0.45;
        const spreadR = Math.min(hill.r + 1.4, 2.2 + (idxBot % 5) * 1.1);
        const dx = hill.x + Math.cos(spreadA) * spreadR - bot.x;
        const dz = hill.z + Math.sin(spreadA) * spreadR - bot.z;
        const dist = Math.hypot(dx, dz) || 1;
        const spd = 8.8 * (bot.aiSpeedVar || 0.82);
        if (dist > 1.0) {
          bot.x += (dx / dist) * spd * dt;
          bot.z += (dz / dist) * spd * dt;
          bot.yaw = Math.atan2(dx, dz);
        }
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
      bot.vy = (bot.vy || 0) - 30 * dt;
      bot.y = (bot.y || 0) + bot.vy * dt;
      if (bot.y <= floorY) {
        bot.y = floorY;
        bot.vy = 0;
      }

      // Rare, room-throttled Shockwave Pulse (targets any nearby rival equally, never spams!)
      bot.botPulseCd = (bot.botPulseCd || 4.0) - dt;
      if (
        bot.botPulseCd <= 0
        && nowMs >= (bot.botKnockStunUntil || 0)
        && nowMs - (room.lastBotPulseMs || 0) >= 2800
        && (!manyBots || idxBot < 8)
      ) {
        const closeRival = list.find((o) => o.id !== bot.id && !o.eliminated && Math.hypot(o.x - bot.x, o.z - bot.z) < 4.2 && Math.abs((o.y || 0) - (bot.y || 0)) < 2.5);
        if (closeRival) {
          bot.botPulseCd = 5.5 + Math.random() * 3.5;
          room.lastBotPulseMs = nowMs;
          triggerKothPulse(room, bot);
        }
      }
    } else if (mode === 'sumo') {
      const nowMs = Date.now();
      const rNow = room.sumoRadius || SUMO_MAP.baseRadius;
      bot.x += bot.vx * dt;
      bot.z += bot.vz * dt;
      bot.vx *= Math.pow(0.18, dt);
      bot.vz *= Math.pow(0.18, dt);

      const distCenter = Math.hypot(bot.x, bot.z);
      let tx = 0;
      let tz = 0;
      if (distCenter > rNow - 3.2) {
        // Scramble back toward center of the shrinking ring!
        tx = -bot.x;
        tz = -bot.z;
      } else {
        // Chase closest alive rival inside the ring to slam them off!
        let target = null;
        let bestD = Infinity;
        for (let j = 0; j < Math.min(list.length, 24); j++) {
          const o = list[(idxBot + j) % list.length];
          if (!o || o.id === bot.id || o.eliminated) continue;
          if (room.teamsEnabled && o.team && o.team === bot.team) continue;
          const d = Math.hypot(o.x - bot.x, o.z - bot.z);
          if (d < bestD) { bestD = d; target = o; }
        }
        if (target) {
          tx = target.x - bot.x;
          tz = target.z - bot.z;
          if (
            bestD < 4.2
            && (bot.botPulseCd || 0) <= 0
            && nowMs >= (bot.botKnockStunUntil || 0)
            && nowMs - (room.lastBotPulseMs || 0) >= 2400
            && (!manyBots || idxBot < 8)
          ) {
            bot.botPulseCd = 5.2 + Math.random() * 3.0;
            room.lastBotPulseMs = nowMs;
            triggerKothPulse(room, bot);
          }
        }
      }
      bot.botPulseCd = (bot.botPulseCd || 3.0) - dt;
      if (nowMs >= (bot.botKnockStunUntil || 0)) {
        const len = Math.hypot(tx, tz) || 1;
        const spd = 8.6 * (bot.aiSpeedVar || 0.82);
        bot.x += (tx / len) * spd * dt;
        bot.z += (tz / len) * spd * dt;
        bot.yaw = Math.atan2(tx, tz);
      }

      if (Math.hypot(bot.x, bot.z) > rNow + 0.5) {
        bot.vy = (bot.vy || 0) - 32 * dt;
        bot.y += bot.vy * dt;
        if (bot.y < -6.5) bot.eliminated = true;
      } else {
        bot.y = 0;
        bot.vy = 0;
      }
    } else if (mode === 'redlight') {
      if (bot.finished || bot.eliminated) continue;
      const shouldMoveGreen = room.lightState === 'green';
      const shouldMoveYellow = room.lightState === 'yellow' && bot.aiTrait !== 'cautious';
      // Bold/aggressive bots occasionally mistime Red Light by a split second and can get eliminated!
      const greedyMistake = room.lightState === 'red' && (bot.aiTrait === 'aggressive' || bot.aiTrait === 'speedster') && Math.random() < dt * 0.26;
      if (shouldMoveGreen || shouldMoveYellow || greedyMistake) {
        const laneX = Math.max(-REDLIGHT_MAP.width / 2 + 2, Math.min(REDLIGHT_MAP.width / 2 - 2, bot.aiLaneBias + Math.sin(timeSec * 0.7 + idxBot) * 1.4));
        let dx = laneX - bot.x;
        let dz = (REDLIGHT_MAP.finishZ - 2) - bot.z;
        // Proactively steer around cover blocks directly ahead!
        for (const ob of REDLIGHT_MAP.obstacles) {
          if (Math.abs(bot.x - ob.x) < ob.w / 2 + 1.4 && bot.z > ob.z && bot.z - ob.z < ob.d / 2 + 3.2) {
            dx += (bot.x >= ob.x ? 1 : -1) * 14;
          }
        }
        const baseSpd = shouldMoveYellow ? (bot.aiTrait === 'aggressive' ? 6.2 : 2.8) : 9.0;
        const spd = baseSpd * (bot.aiSpeedVar || 0.82);
        smoothMoveBot(bot, dx, dz, spd, dt, 6.2);
        resolveServerObstacles(bot, REDLIGHT_MAP.obstacles, 0.74);
        bot.x = Math.max(-REDLIGHT_MAP.width / 2 + 1, Math.min(REDLIGHT_MAP.width / 2 - 1, bot.x));
        bot.y = 0;
      } else {
        bot.aiSteerX *= 0.5;
        bot.aiSteerZ *= 0.5;
      }
    } else if (mode === 'ctf') {
      const myTeam = bot.team || 'red';
      const enemyKey = myTeam === 'red' ? 'blue' : 'red';
      const myBase = myTeam === 'red' ? CTF_MAP.redBase : CTF_MAP.blueBase;
      const enemyFlag = room.ctf[enemyKey];
      const carrying = enemyFlag && enemyFlag.carrierId === bot.id;
      let tx = carrying ? (myBase.x - bot.x) : (enemyFlag.x - bot.x);
      let tz = carrying ? (myBase.z - bot.z) : (enemyFlag.z - bot.z);
      if (!carrying && bot.aiTrait === 'cautious') {
        // Defensive bots guard near their own flag!
        tx = (myBase.x + Math.cos(timeSec + idxBot) * 6) - bot.x;
        tz = (myBase.z + Math.sin(timeSec + idxBot) * 6) - bot.z;
      }
      if ((bot.detourTimer || 0) > 0) {
        bot.detourTimer -= dt;
        tx = bot.detourX || 0;
        tz = bot.detourZ || 0;
      }
      const prevX = bot.x;
      const prevZ = bot.z;
      const spd = (carrying ? 8.4 : 9.6) * (bot.aiSpeedVar || 0.82);
      smoothMoveBot(bot, tx, tz, spd, dt, 6.2);
      resolveServerObstacles(bot, CTF_MAP.obstacles, 0.78);
      bot.x = Math.max(-CTF_MAP.halfX + 1, Math.min(CTF_MAP.halfX - 1, bot.x));
      bot.z = Math.max(-CTF_MAP.halfZ + 1, Math.min(CTF_MAP.halfZ - 1, bot.z));
      if (Math.hypot(bot.x - prevX, bot.z - prevZ) < spd * dt * 0.35) {
        const side = (idxBot % 2 === 0 ? 1 : -1);
        bot.detourX = -tz * side;
        bot.detourZ = tx * side;
        bot.detourTimer = 0.55;
      }
      bot.y = 0;
    } else if (mode === 'soccer') {
      const ball = room.ball;
      const myTeam = bot.team || 'red';
      const goalX = myTeam === 'red' ? SOCCER_MAP.halfX : -SOCCER_MAP.halfX;
      // Aim slightly behind the ball to knock it toward enemy goal!
      const bx = ball.x - Math.sign(goalX) * 2.2 + Math.cos(idxBot * 1.9 + timeSec) * 2.6;
      const bz = ball.z + Math.sin(idxBot * 1.9 + timeSec) * 2.6;
      const dx = bx - bot.x;
      const dz = bz - bot.z;
      const spd = 15.5 * (bot.aiSpeedVar || 0.82);
      smoothMoveBot(bot, dx, dz, spd, dt, 4.5);
      bot.x = Math.max(-SOCCER_MAP.halfX + 1.5, Math.min(SOCCER_MAP.halfX - 1.5, bot.x));
      bot.z = Math.max(-SOCCER_MAP.halfZ + 1.5, Math.min(SOCCER_MAP.halfZ - 1.5, bot.z));
      bot.y = 0.35;
    } else if (mode === 'lavatower') {
      if (bot.finished) continue;
      const plats = LAVATOWER_MAP.platforms;
      const targetIdx = Math.min(plats.length - 1, bot.botTargetIdx || 1);
      const target = plats[targetIdx];
      const dx = target.x - bot.x;
      const dz = target.z - bot.z;
      const dist = Math.hypot(dx, dz) || 1;
      const spd = (6.4 + (idxBot % 4) * 0.35) * (bot.aiSpeedVar || 0.82);
      smoothMoveBot(bot, dx, dz, spd, dt, 6.0);
      const jumpArc = dist > 2.2 ? Math.abs(Math.sin(timeSec * 6.0 + idxBot)) * 1.8 : 0;
      const desiredY = target.y + jumpArc;
      bot.y += (desiredY - bot.y) * Math.min(1, dt * 6.0);
      if (dist < 1.8 && Math.abs(bot.y - target.y) < 1.6) {
        if (targetIdx < plats.length - 1) bot.botTargetIdx = targetIdx + 1;
      }
    } else if (mode === 'bossfight') {
      const boss = room.boss;
      const orbitA = idxBot * 1.4 + timeSec * (0.45 + (idxBot % 3) * 0.14);
      const orbitR = 14 + (idxBot % 4) * 2.2;
      const desiredX = boss.x + Math.cos(orbitA) * orbitR;
      const desiredZ = boss.z + Math.sin(orbitA) * orbitR;
      smoothMoveBot(bot, desiredX - bot.x, desiredZ - bot.z, 9.5 * (bot.aiSpeedVar || 0.82), dt, 6.0);
      resolveServerObstacles(bot, BOSS_MAP.obstacles, 0.78);
      const dC = Math.hypot(bot.x, bot.z);
      if (dC > BOSS_MAP.radius - 1.5) {
        bot.x = (bot.x / dC) * (BOSS_MAP.radius - 1.5);
        bot.z = (bot.z / dC) * (BOSS_MAP.radius - 1.5);
      }
      bot.yaw = Math.atan2(boss.x - bot.x, boss.z - bot.z);
      // Hop over Boss Shockwave rings!
      const dBoss = Math.hypot(bot.x - boss.x, bot.z - boss.z);
      if (boss.phase === 'shock' && Math.abs(dBoss - (boss.shockRadius || 0)) < 3.2 && bot.y <= 0.05) {
        bot.vy = 13.5;
      }
      bot.vy = (bot.vy || 0) - 32 * dt;
      bot.y = Math.max(0, (bot.y || 0) + bot.vy * dt);
      if (bot.y === 0) bot.vy = 0;

      bot.botShootCd = (bot.botShootCd || 1.6) - dt;
      if (bot.botShootCd <= 0 && (!manyBots || idxBot < 10)) {
        bot.botShootCd = 1.6 + Math.random() * 1.1;
        spawnProjectile(room, bot, bot.x, bot.y, bot.z, boss.x - bot.x, boss.z - bot.z, 0);
      }
    }
  }
}

function tickRoom(room, dt) {
  const now = Date.now();
  const timeSec = (now - room.roundStartMs) / 1000;

  // Interactive 3D Lobby Playground live sync (~20Hz) so cousins can run around together while waiting!
  if (room.phase === 'lobby') {
    if (now - (room.lastLobbySync || 0) >= 50) {
      room.lastLobbySync = now;
      const list = Array.from(room.players.values());
      if (list.length > 0) {
        broadcast(room, {
          type: 'lobby_snap',
          cp: list.map((p) => [p.id, Math.round(p.x * 100) / 100, Math.round(p.y * 100) / 100, Math.round(p.z * 100) / 100, Math.round(p.yaw * 100) / 100])
        });
      }
    }
    return;
  }

  if (room.phase === 'countdown') {
    room.countdown -= dt;
    if (room.countdown <= 0) {
      room.phase = 'playing';
      room.roundStartMs = now;
      room.lastScoreTick = now;
      room.nextHillSwapMs = now + (room.variant?.shiftMs || 12000);
      room.lightState = 'green';
      room.lightNextChangeMs = now + 3200;
      broadcast(room, { type: 'phase', phase: 'playing' });
    }
    return;
  }

  if (room.phase === 'intermission') {
    // Wait for Host to pick the next game/settings and click Start Next Game!
    return;
  }

  if (room.phase !== 'playing') return;

  room.timeLeft = Math.max(0, room.timeLeft - dt);
  if (now >= (room.admin?.frozenUntil || 0)) {
    updateBots(room, dt * (room.admin?.speedMult || 1), timeSec);
  }

  const list = Array.from(room.players.values());
  const mode = room.currentMinigame;
  const twistPts = room.activeTwist === 'double_pts' ? 2 : 1;

  // --- TAG RULES (Classic / Virus / Freeze / Hot Potato) ---
  if (mode === 'tag') {
    const subMode = room.variant?.subMode || 'classic';
    const aliveList = list.filter((p) => !p.eliminated);

    if (now - room.lastScoreTick >= 1000) {
      room.lastScoreTick = now;
      const activeTaggers = aliveList.filter((t) => t.isIt);
      for (const p of aliveList) {
        if (!p.isIt && !p.frozen) {
          let nearestDist = Infinity;
          for (const t of activeTaggers) {
            const d = Math.hypot(p.x - t.x, p.z - t.z);
            if (d < nearestDist) nearestDist = d;
          }
          // Reward risky plays: closer to IT = bigger survival payout!
          const basePts = nearestDist <= 6.5 ? 30 : (nearestDist <= 12 ? 25 : 15);
          const earned = basePts * twistPts;
          p.roundScore += earned;
          p.score += earned;
        }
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
          nextIt.wasTagged = true;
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
            other.wasTagged = true;
            other.immuneUntil = now + 1100;
            const virusBonus = 85 * twistPts;
            tagger.roundScore += virusBonus;
            tagger.score += virusBonus;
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
            other.wasTagged = true;
            other.immuneUntil = now + 1000;
            const freezeBonus = 85 * twistPts;
            tagger.roundScore += freezeBonus;
            tagger.score += freezeBonus;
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
              tagger.roundScore += 200;
              tagger.score += 200;
              room.timeLeft = 0;
            }
          } else {
            // Classic, Hot Potato, Vampire & Juggernaut: transfer IT!
            tagger.isIt = false;
            tagger.immuneUntil = now + 1800;
            const bonus = (subMode === 'vampire' ? 75 : 40) * twistPts;
            tagger.roundScore += bonus;
            tagger.score += bonus;
            if (subMode === 'vampire') {
              other.roundScore = Math.max(0, other.roundScore - 50);
              other.score = Math.max(0, other.score - 50);
            }
            other.isIt = true;
            other.wasTagged = true;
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
          if (p.isBot) p.botStunUntil = now + 1100;
          const owner = room.players.get(hz.ownerId);
          if (owner && owner.id !== p.id) {
            owner.roundScore += 100 * twistPts;
            owner.score += 100 * twistPts;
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
            const pts = Math.max(120, 550 - room.finishCount * 100) * twistPts;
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

      const shooter = room.players.get(b.ownerId);
      for (const p of list) {
        if (p.id === b.ownerId || now < p.immuneUntil) continue;
        if (room.teamsEnabled && shooter && shooter.team && p.team === shooter.team) continue;
        if (Math.hypot(p.x - b.x, p.z - b.z) < 1.35 && Math.abs(p.y + 1 - b.y) < 1.8) {
          p.immuneUntil = now + 1800;
          if (shooter) {
            const hitPts = (room.variant?.subMode === 'sniper_speed' ? 300 : 150) * twistPts;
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
        if (!p.eliminated) { p.roundScore += 15 * twistPts; p.score += 15 * twistPts; }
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
      const ptsPerTick = (room.variant?.subMode === 'blitz' ? 30 : 15) * twistPts;
      for (const p of list) {
        if (p.onHill) {
          p.roundScore += ptsPerTick;
          p.score += ptsPerTick;
        }
      }
    }
  }

  // --- SUMO BUMPER ARENA RULES ---
  if (mode === 'sumo') {
    const shrinkMult = room.variant?.shrinkMult || 1;
    const shrinkRate = (SUMO_MAP.baseRadius - SUMO_MAP.minRadius) / (SUMO_MAP.shrinkDuration / shrinkMult);
    room.sumoRadius = Math.max(SUMO_MAP.minRadius, (room.sumoRadius ?? SUMO_MAP.baseRadius) - shrinkRate * dt);

    let aliveCount = 0;
    for (const p of list) {
      if (p.y < -6.0) p.eliminated = true;
      if (!p.eliminated) aliveCount += 1;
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

  // --- RED LIGHT, GREEN LIGHT RULES ---
  if (mode === 'redlight') {
    const cycleMult = room.variant?.cycleMult || 1;
    if (now >= (room.lightNextChangeMs || 0)) {
      if (room.lightState === 'green') {
        room.lightState = 'yellow';
        room.lightNextChangeMs = now + Math.round(850 / cycleMult);
      } else if (room.lightState === 'yellow') {
        room.lightState = 'red';
        room.redGraceUntil = now + 380;
        room.lightNextChangeMs = now + Math.round((2100 + Math.random() * 1100) / cycleMult);
      } else {
        room.lightState = 'green';
        room.lightNextChangeMs = now + Math.round((2600 + Math.random() * 1900) / cycleMult);
      }
      broadcast(room, { type: 'event', event: 'light_change', state: room.lightState });
    }

    let activeRunners = 0;
    for (const p of list) {
      if (p.finished || p.eliminated) continue;
      // Checkpoint progression
      for (let ci = 0; ci < REDLIGHT_MAP.checkpoints.length; ci++) {
        if (p.z <= REDLIGHT_MAP.checkpoints[ci] && p.checkpoint < ci + 1) {
          p.checkpoint = ci + 1;
          p.roundScore += 60;
          p.score += 60;
        }
      }
      // Finish line check!
      if (p.z <= REDLIGHT_MAP.finishZ) {
        p.finished = true;
        room.finishCount += 1;
        p.finishOrder = room.finishCount;
        const pts = Math.max(100, 420 - (room.finishCount - 1) * 90);
        p.roundScore += pts;
        p.score += pts;
        broadcast(room, { type: 'event', event: 'finish', playerId: p.id, name: p.name, place: room.finishCount });
        continue;
      }
      // Red Light movement detection -> ELIMINATION!
      const moved = Math.hypot(p.x - (p.prevX ?? p.x), p.z - (p.prevZ ?? p.z));
      if (room.lightState === 'red' && now > (room.redGraceUntil || 0) && !room.admin?.magnet && moved > 0.12) {
        p.eliminated = true;
        broadcast(room, { type: 'event', event: 'rl_elim', playerId: p.id, name: p.name, x: p.x, z: p.z });
        continue;
      }
      p.prevX = p.x;
      p.prevZ = p.z;
      activeRunners += 1;
    }
    if (list.length > 0 && activeRunners === 0 && room.timeLeft > 1.5) {
      room.timeLeft = 1.5;
    }
  }

  // --- CAPTURE THE FLAG RULES ---
  if (mode === 'ctf' && room.ctf) {
    const ptsMult = room.activeTwist === 'double_pts' ? 2 : 1;
    for (const flagKey of ['red', 'blue']) {
      const flag = room.ctf[flagKey];
      const home = flagKey === 'red' ? CTF_MAP.redBase : CTF_MAP.blueBase;
      if (flag.carrierId) {
        const carrier = room.players.get(flag.carrierId);
        if (!carrier || carrier.eliminated) {
          flag.carrierId = null;
          flag.x = home.x; flag.y = 0; flag.z = home.z;
        } else {
          flag.x = carrier.x;
          flag.y = carrier.y + 1.4;
          flag.z = carrier.z;
          // Check capture at carrier's own base!
          const carrierBase = carrier.team === 'red' ? CTF_MAP.redBase : CTF_MAP.blueBase;
          if (Math.hypot(carrier.x - carrierBase.x, carrier.z - carrierBase.z) < 3.6) {
            const teamKey = carrier.team === 'red' ? 'red' : 'blue';
            room.teamScores[teamKey] += 1;
            const bonus = 220 * ptsMult;
            carrier.roundScore += bonus;
            carrier.score += bonus;
            for (const tm of list) {
              if (tm.team === teamKey && tm.id !== carrier.id) {
                tm.roundScore += 80 * ptsMult;
                tm.score += 80 * ptsMult;
              }
            }
            flag.carrierId = null;
            flag.x = home.x; flag.y = 0; flag.z = home.z;
            broadcast(room, { type: 'event', event: 'admin_banner', text: `🚩 ${carrier.name} CAPTURED THE ${flagKey.toUpperCase()} FLAG!!` });
          } else {
            // Check enemy tag on carrier to return flag!
            for (const other of list) {
              if (other.team && other.team === flagKey && Math.hypot(other.x - carrier.x, other.z - carrier.z) < 2.1 && now > (other.immuneUntil || 0)) {
                flag.carrierId = null;
                flag.x = home.x; flag.y = 0; flag.z = home.z;
                other.immuneUntil = now + 1000;
                carrier.immuneUntil = now + 1200;
                other.roundScore += 90 * ptsMult;
                other.score += 90 * ptsMult;
                broadcast(room, { type: 'event', event: 'admin_banner', text: `🛡️ ${other.name} RETURNED THE ${flagKey.toUpperCase()} FLAG!` });
                break;
              }
            }
          }
        }
      } else {
        // Check enemy pickup of flag!
        for (const p of list) {
          if (p.team && p.team !== flagKey && now > (p.immuneUntil || 0) && Math.hypot(p.x - flag.x, p.z - flag.z) < 2.6) {
            flag.carrierId = p.id;
            broadcast(room, { type: 'event', event: 'admin_banner', text: `🚩 ${p.name} GRABBED THE ${flagKey.toUpperCase()} FLAG!` });
            break;
          }
        }
      }
    }
  }

  // --- ROCKET CAR SOCCER RULES ---
  if (mode === 'soccer' && room.ball) {
    const ball = room.ball;
    const ptsMult = room.activeTwist === 'double_pts' ? 2 : 1;
    const ballSpeedBoost = room.variant?.subMode === 'turbo_ball' ? 1.3 : 1.0;
    const bounceRest = room.variant?.subMode === 'bouncy_ball' ? 0.92 : 0.78;
    // Car-to-ball ram collisions
    for (const p of list) {
      const dx = ball.x - p.x;
      const dz = ball.z - p.z;
      const dist = Math.hypot(dx, dz);
      const minD = SOCCER_TUNING.ballRadius + 1.45;
      if (dist > 0.001 && dist < minD) {
        const nx = dx / dist;
        const nz = dz / dist;
        const pSpd = Math.hypot(p.vx || 0, p.vz || 0);
        const kick = Math.max(16, Math.min(44, pSpd * 1.45 + 14)) * ballSpeedBoost;
        ball.vx = nx * kick;
        ball.vz = nz * kick;
        ball.vy = Math.min(12, 4 + pSpd * 0.25);
        ball.x = p.x + nx * (minD + 0.1);
        ball.z = p.z + nz * (minD + 0.1);
        ball.lastTouchId = p.id;
        ball.lastTouchTeam = p.team;
      }
    }
    ball.vy -= 26 * dt;
    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;
    ball.z += ball.vz * dt;
    if (ball.y < SOCCER_TUNING.ballRadius) {
      ball.y = SOCCER_TUNING.ballRadius;
      ball.vy = Math.abs(ball.vy) > 2 ? -ball.vy * 0.62 : 0;
    }
    ball.vx *= Math.pow(0.42, dt);
    ball.vz *= Math.pow(0.42, dt);

    // Z wall bounce
    const limZ = SOCCER_MAP.halfZ - SOCCER_TUNING.ballRadius;
    if (Math.abs(ball.z) > limZ) {
      ball.z = Math.sign(ball.z) * limZ;
      ball.vz *= -bounceRest;
    }
    // X wall bounce OR GOAL!
    const limX = SOCCER_MAP.halfX - SOCCER_TUNING.ballRadius;
    if (Math.abs(ball.x) > limX) {
      if (Math.abs(ball.z) < SOCCER_MAP.goalWidth / 2) {
        // GOAL!!
        const scoringTeam = ball.x > 0 ? 'red' : 'blue';
        room.teamScores[scoringTeam] += 1;
        for (const p of list) {
          if (p.team === scoringTeam) {
            const gPts = (p.id === ball.lastTouchId ? 250 : 120) * ptsMult;
            p.roundScore += gPts;
            p.score += gPts;
          }
        }
        const scorer = room.players.get(ball.lastTouchId);
        broadcast(room, {
          type: 'event',
          event: 'goal',
          team: scoringTeam,
          scorerName: scorer ? scorer.name : `${scoringTeam.toUpperCase()} TEAM`,
          x: ball.x,
          z: ball.z
        });
        // Kickoff reset
        ball.x = 0; ball.y = SOCCER_TUNING.ballRadius + 2; ball.z = 0;
        ball.vx = 0; ball.vy = 0; ball.vz = 0;
      } else {
        ball.x = Math.sign(ball.x) * limX;
        ball.vx *= -bounceRest;
      }
    }
  }

  // --- FLOOR-IS-LAVA RISING TOWER RULES ---
  if (mode === 'lavatower') {
    const lavaMult = room.variant?.lavaMult || 1;
    room.lavaY = Math.min(31.2, (room.lavaY ?? LAVATOWER_TUNING.lavaStartY) + LAVATOWER_TUNING.lavaRiseSpeed * lavaMult * dt);
    const ptsMult = room.activeTwist === 'double_pts' ? 2 : 1;
    let aliveCount = 0;
    for (const p of list) {
      if (!p.eliminated && !p.finished && p.y < room.lavaY + 0.35) {
        p.eliminated = true;
      }
      if (!p.eliminated) aliveCount += 1;
      if (!p.eliminated && !p.finished && p.y >= 31.2 && Math.hypot(p.x, p.z) < 6.5) {
        p.finished = true;
        room.finishCount += 1;
        const pts = Math.max(120, 420 - (room.finishCount - 1) * 80) * ptsMult;
        p.roundScore += pts;
        p.score += pts;
        broadcast(room, { type: 'event', event: 'finish', playerId: p.id, name: p.name, place: room.finishCount, x: p.x, y: p.y, z: p.z });
      }
    }
    if (now - room.lastScoreTick >= 1000) {
      room.lastScoreTick = now;
      for (const p of list) {
        if (!p.eliminated && !p.finished) { p.roundScore += 12 * ptsMult; p.score += 12 * ptsMult; }
      }
    }
    if (list.length > 1 && aliveCount === 0) room.timeLeft = 0;
  }

  // --- BOSS FIGHT CO-OP RULES ---
  if (mode === 'bossfight' && room.boss) {
    const boss = room.boss;
    const ptsMult = room.activeTwist === 'double_pts' ? 2 : 1;
    const bSpd = room.variant?.bossSpeedMult || 1;

    // Boss phase cycle: chase -> laser -> shock -> chase
    if (now >= boss.phaseUntil) {
      if (boss.phase === 'chase') {
        boss.phase = 'laser';
        boss.phaseUntil = now + 4500;
        boss.shockRadius = 0;
        broadcast(room, { type: 'event', event: 'admin_banner', text: '🔴 MEGA-BOT LASER SWEEP! TAKE COVER!' });
      } else if (boss.phase === 'laser') {
        boss.phase = 'shock';
        boss.phaseUntil = now + 3200;
        boss.shockRadius = 1.0;
        broadcast(room, { type: 'event', event: 'admin_banner', text: '💥 MEGA-BOT SHOCKWAVE! JUMP OVER IT!' });
      } else {
        boss.phase = 'chase';
        boss.phaseUntil = now + 5200;
        boss.shockRadius = 0;
      }
    }

    if (boss.phase === 'chase') {
      const target = list.find((p) => !p.isBot && !p.eliminated) || list[0];
      if (target) {
        const dx = target.x - boss.x;
        const dz = target.z - boss.z;
        const dist = Math.hypot(dx, dz) || 1;
        if (dist > 4) {
          boss.x += (dx / dist) * 5.2 * bSpd * dt;
          boss.z += (dz / dist) * 5.2 * bSpd * dt;
          const bDist = Math.hypot(boss.x, boss.z);
          if (bDist > BOSS_MAP.radius - 4.5) {
            boss.x = (boss.x / bDist) * (BOSS_MAP.radius - 4.5);
            boss.z = (boss.z / bDist) * (BOSS_MAP.radius - 4.5);
          }
        }
        boss.yaw = Math.atan2(dx, dz);
      }
    } else if (boss.phase === 'laser') {
      boss.laserAngle = (boss.laserAngle || 0) + 0.95 * bSpd * dt;
      boss.yaw = boss.laserAngle;
      const lx = Math.sin(boss.laserAngle);
      const lz = Math.cos(boss.laserAngle);
      for (const p of list) {
        if (now < (p.immuneUntil || 0)) continue;
        const rx = p.x - boss.x;
        const rz = p.z - boss.z;
        const proj = rx * lx + rz * lz;
        const perp = Math.abs(rx * (-lz) + rz * lx);
        if (proj > 2 && proj < 26 && perp < 1.35 && p.y < 2.2) {
          p.immuneUntil = now + 1400;
          if (!p.isBot && p.ws && p.ws.readyState === 1) {
            p.ws.send(JSON.stringify({ type: 'event', event: 'knockback', vx: -lz * 18, vy: 11, vz: lx * 18, fromName: 'MEGA-BOT LASER' }));
          }
        }
      }
    } else if (boss.phase === 'shock') {
      boss.shockRadius = (boss.shockRadius || 1) + 12 * bSpd * dt;
      for (const p of list) {
        if (now < (p.immuneUntil || 0)) continue;
        const d = Math.hypot(p.x - boss.x, p.z - boss.z);
        if (Math.abs(d - boss.shockRadius) < 1.3 && p.y < 1.2) {
          p.immuneUntil = now + 1400;
          const nx = d > 0.1 ? (p.x - boss.x) / d : 1;
          const nz = d > 0.1 ? (p.z - boss.z) / d : 0;
          if (!p.isBot && p.ws && p.ws.readyState === 1) {
            p.ws.send(JSON.stringify({ type: 'event', event: 'knockback', vx: nx * 20, vy: 13, vz: nz * 20, fromName: 'MEGA-BOT STOMP' }));
          }
        }
      }
    }

    // Player projectiles hitting the Boss!
    for (let i = room.projectiles.length - 1; i >= 0; i--) {
      const b = room.projectiles[i];
      b.life -= dt;
      b.x += b.vx * dt;
      b.z += b.vz * dt;
      if (b.life <= 0 || Math.hypot(b.x, b.z) > BOSS_MAP.radius) {
        room.projectiles.splice(i, 1);
        continue;
      }
      if (Math.hypot(b.x - boss.x, b.z - boss.z) < 4.2) {
        boss.hp = Math.max(0, boss.hp - 22);
        const shooter = room.players.get(b.ownerId);
        if (shooter) {
          shooter.roundScore += 25 * ptsMult;
          shooter.score += 25 * ptsMult;
        }
        room.projectiles.splice(i, 1);
        if (boss.hp <= 0) {
          for (const p of list) { p.roundScore += 500; p.score += 500; }
          broadcast(room, { type: 'event', event: 'admin_banner', text: '🏆 MEGA-BOT DEFEATED! +500 CO-OP VICTORY!' });
          room.timeLeft = 0;
          break;
        }
      }
    }
  }

  // --- MID-ROUND INTERACTIVE ARENA TWISTS (10s surprise twist halfway through!) ---
  if (!room.twistTriggered && room.roundDuration && room.timeLeft <= room.roundDuration * 0.52 && room.timeLeft > 12) {
    room.twistTriggered = true;
    const twists = [
      { id: 'double_pts', label: '⚡ TWIST: DOUBLE POINTS (10s)!' },
      { id: 'low_grav', label: '🪐 TWIST: MOON GRAVITY (10s)!' },
      { id: 'speed_surge', label: '🚀 TWIST: TURBO SPEED SURGE (10s)!' }
    ];
    const pick = twists[Math.floor(Math.random() * twists.length)];
    room.activeTwist = pick.id;
    room.twistUntil = now + 10000;
    broadcast(room, { type: 'event', event: 'twist', id: pick.id, label: pick.label });
  }
  if (room.activeTwist && now >= room.twistUntil) {
    room.activeTwist = null;
    broadcast(room, { type: 'event', event: 'twist', id: null, label: '' });
  }

  // Continuous Host Admin Magnet (pulls bots toward host!)
  if (room.admin?.magnet) {
    const host = room.players.get(room.hostId);
    if (host) {
      for (const p of list) {
        if (!p.isBot || p.id === host.id || p.eliminated) continue;
        const dx = host.x - p.x;
        const dz = host.z - p.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 2.2) {
          p.x += (dx / dist) * 14 * dt;
          p.z += (dz / dist) * 14 * dt;
        }
      }
    }
  }

  // Broadcast 60Hz compact snapshot (~65% smaller payload for 100-300 bot swarms!)
  broadcast(room, {
    type: 'snapshot',
    timeLeft: Math.ceil(room.timeLeft),
    potatoTimer: mode === 'tag' && room.variant?.subMode === 'hotpotato' ? Math.ceil(room.potatoTimer || 0) : undefined,
    sumoRadius: mode === 'sumo' ? Math.round((room.sumoRadius ?? SUMO_MAP.baseRadius) * 100) / 100 : undefined,
    lightState: mode === 'redlight' ? room.lightState : undefined,
    ctf: mode === 'ctf' ? room.ctf : undefined,
    ball: mode === 'soccer' && room.ball ? {
      x: Math.round(room.ball.x * 100) / 100,
      y: Math.round(room.ball.y * 100) / 100,
      z: Math.round(room.ball.z * 100) / 100,
      vx: Math.round(room.ball.vx * 10) / 10,
      vz: Math.round(room.ball.vz * 10) / 10
    } : undefined,
    lavaY: mode === 'lavatower' ? Math.round((room.lavaY ?? -3) * 100) / 100 : undefined,
    boss: mode === 'bossfight' && room.boss ? {
      x: Math.round(room.boss.x * 100) / 100,
      z: Math.round(room.boss.z * 100) / 100,
      yaw: Math.round(room.boss.yaw * 100) / 100,
      hp: room.boss.hp,
      maxHp: room.boss.maxHp,
      phase: room.boss.phase,
      laserAngle: Math.round((room.boss.laserAngle || 0) * 100) / 100,
      shockRadius: Math.round((room.boss.shockRadius || 0) * 100) / 100
    } : undefined,
    teamScores: (mode === 'ctf' || mode === 'soccer') ? room.teamScores : undefined,
    twist: room.activeTwist || null,
    serverTime: timeSec,
    admin: room.admin,
    activeHill: mode === 'koth' ? room.activeHill : 0,
    hexBroken: mode === 'hexfall' ? room.hexBroken : undefined,
    cp: list.map((p) => [
      p.id,
      Math.round(p.x * 100) / 100,
      Math.round(p.y * 100) / 100,
      Math.round(p.z * 100) / 100,
      Math.round(p.yaw * 100) / 100,
      p.score,
      p.roundScore,
      (p.isIt ? 1 : 0) | (p.frozen ? 2 : 0) | (mode === 'koth' && p.onHill ? 4 : 0) | (p.eliminated ? 8 : 0) | (p.finished ? 16 : 0),
      p.lap || 1,
      p.checkpoint || 0,
      p.team === 'red' ? 1 : (p.team === 'blue' ? 2 : 0)
    ]),
    projectiles: (mode === 'dodgeball' || mode === 'bossfight') ? room.projectiles.map((b) => ({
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
      const visor = VISORS.some((v) => v.id === msg.visor) ? msg.visor : 'none';
      const trail = TRAILS.some((t) => t.id === msg.trail) ? msg.trail : 'none';

      let room;
      if (msg.type === 'create') {
        const code = makeRoomCode();
        room = {
          code,
          hostId: null,
          phase: 'lobby',
          modeSetting: 'party',
          botCount: 6,
          teamsEnabled: false,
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
          sumoRadius: SUMO_MAP.baseRadius,
          lightState: 'green',
          voteOptions: [],
          votes: new Map(),
          admin: {
            gravityMult: 1, speedMult: 1, sizeMult: 1, jumpMult: 1,
            infBoost: false, reverseControls: false, discoMode: false,
            airJump: false, iceFloor: false, hostInvisible: false,
            earthquake: false, magnet: false, floorLava: false, frozenUntil: 0
          }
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

      // Deduplicate identical player names cleanly (e.g. "Alex", "Alex #2")
      let finalName = name;
      const existingNames = new Set(Array.from(room.players.values()).map((p) => p.name.toLowerCase()));
      if (existingNames.has(finalName.toLowerCase())) {
        let suffix = 2;
        while (existingNames.has(`${name.slice(0, 11)} #${suffix}`.toLowerCase())) suffix += 1;
        finalName = `${name.slice(0, 11)} #${suffix}`;
      }

      const sp = getSpawnPoint(room.currentMinigame || 'tag', room.players.size, Math.max(4, room.players.size + 1));
      const needsTeam = room.teamsEnabled || room.currentMinigame === 'ctf' || room.currentMinigame === 'soccer';
      room.players.set(playerId, {
        id: playerId,
        name: finalName,
        color,
        hat,
        visor,
        trail,
        team: needsTeam ? (room.players.size % 2 === 0 ? 'red' : 'blue') : null,
        isBot: false,
        ws,
        score: 0,
        roundScore: 0,
        x: sp.x, y: sp.y, z: sp.z,
        prevX: sp.x, prevZ: sp.z,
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
          variant: room.variant,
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

    if (msg.type === 'emote') {
      const allowed = ['😂', '🔥', '💀', 'GG!', 'RUN!'];
      const text = allowed.includes(msg.text) ? msg.text : '🔥';
      broadcast(currentRoom, { type: 'event', event: 'emote', playerId, text });
      return;
    }

    if (msg.type === 'vote_map' && currentRoom.phase === 'intermission') {
      const idx = Number(msg.idx);
      if (Number.isInteger(idx) && idx >= 0 && idx < (currentRoom.voteOptions?.length || 0)) {
        if (!currentRoom.votes) currentRoom.votes = new Map();
        currentRoom.votes.set(playerId, idx);
        const counts = [0, 0, 0];
        for (const v of currentRoom.votes.values()) if (v >= 0 && v < 3) counts[v] += 1;
        broadcast(currentRoom, { type: 'vote_update', counts });
      }
      return;
    }

    if (msg.type === 'start' && currentRoom.hostId === playerId) {
      const mode = msg.mode || 'party';
      const botCount = Math.max(0, Math.min(100, Number(msg.botCount) || 0));
      currentRoom.modeSetting = mode;
      currentRoom.botCount = botCount;
      currentRoom.teamsEnabled = Boolean(msg.teamsEnabled);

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

    if (msg.type === 'next_round' && currentRoom.hostId === playerId) {
      const botCount = Math.max(0, Math.min(100, Number(msg.botCount ?? currentRoom.botCount) || 0));
      currentRoom.botCount = botCount;
      currentRoom.teamsEnabled = Boolean(msg.teamsEnabled);
      addBots(currentRoom, botCount);

      let nextMg = msg.mode || 'random';
      let nextVar = msg.variantId || 'random';
      if (nextMg === 'random') {
        const pool = PARTY_ORDER.filter((m) => m !== currentRoom.currentMinigame);
        nextMg = pool[Math.floor(Math.random() * pool.length)] || PARTY_ORDER[0];
        nextVar = 'random';
      }
      currentRoom.roundIndex = (currentRoom.roundIndex || 0) + 1;
      if (currentRoom.roundIndex >= currentRoom.queue.length) {
        currentRoom.queue.push(nextMg);
      } else {
        currentRoom.queue[currentRoom.roundIndex] = nextMg;
      }
      startMinigame(currentRoom, nextMg, nextVar);
      return;
    }

    if (msg.type === 'back_lobby' && currentRoom.hostId === playerId) {
      currentRoom.phase = 'lobby';
      currentRoom.activeTwist = null;
      currentRoom.projectiles = [];
      currentRoom.kartHazards = [];
      for (const [id, p] of currentRoom.players) {
        if (p.isBot) {
          currentRoom.players.delete(id);
        } else {
          p.isIt = false;
          p.frozen = false;
          p.eliminated = false;
          p.finished = false;
          p.onHill = false;
        }
      }
      broadcast(currentRoom, { type: 'room_update', room: getRoomSummary(currentRoom) });
      return;
    }

    if (msg.type === 'state' && (currentRoom.phase === 'playing' || currentRoom.phase === 'countdown' || currentRoom.phase === 'lobby')) {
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

    if (msg.type === 'shoot' && currentRoom.phase === 'playing' && (currentRoom.currentMinigame === 'dodgeball' || currentRoom.currentMinigame === 'bossfight')) {
      const now = Date.now();
      const sub = currentRoom.variant?.subMode;
      const cd = sub === 'rapid_frenzy' ? 120 : 240;
      if (now - (player.lastShot || 0) < cd) return;
      player.lastShot = now;
      if (msg.triple || sub === 'triple_mayhem' || sub === 'triple_coop') {
        spawnProjectile(currentRoom, player, player.x, player.y, player.z, msg.dx || 0, msg.dz || 1, -0.22);
        spawnProjectile(currentRoom, player, player.x, player.y, player.z, msg.dx || 0, msg.dz || 1, 0);
        spawnProjectile(currentRoom, player, player.x, player.y, player.z, msg.dx || 0, msg.dz || 1, 0.22);
      } else {
        spawnProjectile(currentRoom, player, player.x, player.y, player.z, msg.dx || 0, msg.dz || 1, 0);
      }
      return;
    }

    if (msg.type === 'pulse' && currentRoom.phase === 'playing' && (currentRoom.currentMinigame === 'koth' || currentRoom.currentMinigame === 'sumo')) {
      const now = Date.now();
      const cd = currentRoom.currentMinigame === 'sumo' ? SUMO_TUNING.pulseCooldownMs : KOTH_TUNING.pulseCooldownMs;
      if (now - (player.lastPulse || 0) < cd - 100) return;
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
      const boolKeys = new Set(['infBoost', 'reverseControls', 'discoMode', 'airJump', 'iceFloor', 'hostInvisible', 'earthquake', 'magnet', 'floorLava']);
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
            hostInvisible: on ? '👻 HOST WENT INVISIBLE!' : '👻 HOST VISIBLE AGAIN',
            earthquake: on ? '🌋 EARTHQUAKE CHAOS!!' : '🌋 EARTHQUAKE STOPPED',
            magnet: on ? '🧲 HOST MAGNET ACTIVE!' : '🧲 MAGNET OFF',
            floorLava: on ? '🔥 THE FLOOR IS LAVA!!' : '🔥 FLOOR IS SAFE AGAIN'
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
      } else if (act === 'meteor_shower') {
        const meteors = [];
        for (let i = 0; i < 8; i++) {
          meteors.push({ x: (Math.random() - 0.5) * 34, z: (Math.random() - 0.5) * 34 });
        }
        broadcast(currentRoom, { type: 'event', event: 'meteor_shower', meteors, fromName: player.name });
      } else if (act === 'swap_positions') {
        const alive = Array.from(currentRoom.players.values()).filter((p) => !p.eliminated);
        if (alive.length > 1) {
          const coords = alive.map((p) => ({ x: p.x, y: p.y, z: p.z }));
          for (let i = coords.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [coords[i], coords[j]] = [coords[j], coords[i]];
          }
          alive.forEach((p, idx) => {
            const c = coords[idx];
            p.x = c.x; p.y = c.y + 0.5; p.z = c.z;
            if (!p.isBot && p.ws && p.ws.readyState === 1) {
              p.ws.send(JSON.stringify({ type: 'event', event: 'tp_to', x: c.x, y: c.y + 0.8, z: c.z, byName: 'SWAP CHAOS' }));
            }
          });
        }
        broadcast(currentRoom, { type: 'event', event: 'admin_banner', text: '🔀 EVERYONE SWAPPED POSITIONS!!' });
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
          earthquake: false,
          magnet: false,
          floorLava: false,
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
