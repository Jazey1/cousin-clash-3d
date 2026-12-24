import './style.css';
import * as THREE from 'three';
import {
  MINIGAMES,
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
} from './game/maps.js';
import { GAME_VARIANTS } from './game/variants.js';
import { createAvatar, createSwarmAvatar } from './game/avatars.js';
import { WorldBuilder } from './game/world.js';
import { TAG_TUNING, TAG_PORTALS, TAG_ORBS } from './game/minigames/tag.js';
import { KART_TUNING, KART_COINS, KART_ITEM_BOXES, KART_OBSTACLES } from './game/minigames/kart.js';
import { PARKOUR_TUNING, PARKOUR_RINGS } from './game/minigames/parkour.js';
import { DODGEBALL_TUNING, DODGEBALL_POWERUPS } from './game/minigames/dodgeball.js';
import { HEXFALL_TUNING, generateHexTiles } from './game/minigames/hexfall.js';
import { KOTH_MAP, KOTH_TUNING } from './game/minigames/koth.js';
import { sfx } from './audio.js';

const HEX_TILES = generateHexTiles();
const KART_POWERUPS = [
  { id: 'mushroom', icon: '🍄', name: 'TURBO SHROOM' },
  { id: 'banana', icon: '🍌', name: 'BANANA PEEL' },
  { id: 'shell', icon: '🐢', name: 'ENERGY SHELL' },
  { id: 'star', icon: '⭐', name: 'SUPER STAR' }
];

// --- DOM ELEMENTS ---
const canvasContainer = document.getElementById('canvas-container');
const lobbyOverlay = document.getElementById('lobby-overlay');
const setupPanel = document.getElementById('setup-panel');
const roomPanel = document.getElementById('room-panel');
const playerNameInput = document.getElementById('player-name');
const colorPicker = document.getElementById('color-picker');
const hatPicker = document.getElementById('hat-picker');
const roomCodeInput = document.getElementById('room-code-input');
const lobbyError = document.getElementById('lobby-error');
const displayRoomCode = document.getElementById('display-room-code');
const playerCountEl = document.getElementById('player-count');
const playerListEl = document.getElementById('player-list');
const hostControls = document.getElementById('host-controls');
const guestWaiting = document.getElementById('guest-waiting');
const modePicker = document.getElementById('mode-picker');
const variantSelect = document.getElementById('variant-select');
const botCountSelect = document.getElementById('bot-count');
let activeVariant = null;
let potatoTimer = null;
const btnSwitchGame = document.getElementById('btn-switch-game');
const switchGameMenu = document.getElementById('switch-game-menu');
const btnAdmin = document.getElementById('btn-admin');
const adminPanel = document.getElementById('admin-panel');
const btnAdminClose = document.getElementById('btn-admin-close');
const adminBotCountEl = document.getElementById('admin-bot-count');
const admInfBoost = document.getElementById('adm-inf-boost');
const admReverse = document.getElementById('adm-reverse');
const admDisco = document.getElementById('adm-disco');
const admAirjump = document.getElementById('adm-airjump');
const admIce = document.getElementById('adm-ice');
const admInvis = document.getElementById('adm-invis');
let selectedMode = 'party';

let admin = {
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

const hud = document.getElementById('hud');
const hudGameIcon = document.getElementById('hud-game-icon');
const hudGameTitle = document.getElementById('hud-game-title');
const hudGameSub = document.getElementById('hud-game-sub');
const hudTimer = document.getElementById('hud-timer');
const hudRoomCode = document.getElementById('hud-room-code');
const hudFps = document.getElementById('hud-fps');
const hudLeaderboard = document.getElementById('hud-leaderboard');
const hudStatus = document.getElementById('hud-status');
const hudControlsHint = document.getElementById('hud-controls-hint');
const boostLabel = document.getElementById('boost-label');
const boostFill = document.getElementById('boost-fill');
const centerBanner = document.getElementById('center-banner');
const kartItemSlot = document.getElementById('kart-item-slot');
const kartItemIcon = document.getElementById('kart-item-icon');
const kartItemName = document.getElementById('kart-item-name');

const podiumOverlay = document.getElementById('podium-overlay');
const podiumBadge = document.getElementById('podium-badge');
const podiumTitle = document.getElementById('podium-title');
const podiumList = document.getElementById('podium-list');
const podiumFooter = document.getElementById('podium-footer');
const podiumActions = document.getElementById('podium-actions');

const touchControls = document.getElementById('touch-controls');
const touchBtnAction = document.getElementById('touch-btn-action');
const touchBtnBoost = document.getElementById('touch-btn-boost');
const joystickZone = document.getElementById('joystick-zone');
const joystickKnob = document.getElementById('joystick-knob');

// --- CLIENT STATE ---
let selectedColor = COLORS[Math.floor(Math.random() * COLORS.length)];
let selectedHat = 'crown';
let ws = null;
let myId = null;
let currentRoom = null;
let currentMode = 'lobby';
let phase = 'lobby';
let serverTime = 0;
let lastStateSend = 0;
let hexBroken = {};
let activeHill = 0;

// Local player physics state
const local = {
  x: 0, y: 0, z: 0,
  vx: 0, vy: 0, vz: 0,
  yaw: 0,
  speed: 0,
  grounded: true,
  boostEnergy: 1.0,
  boosting: false,
  checkpoint: 0,
  lap: 1,
  isIt: false,
  eliminated: false,
  finished: false,
  stunTimer: 0,
  portalCooldownUntil: 0,
  speedBoostUntil: 0,
  tripleShotUntil: 0,
  lastPulseMs: 0,
  heldItem: null,
  starUntil: 0,
  spinoutTimer: 0,
  kartVy: 0,
  pickupCooldowns: new Map()
};

const avatars = new Map();
const remoteTargets = new Map();
const projectileMeshes = new Map();
const kartHazardMeshes = new Map();

function updateKartItemUI() {
  if (currentMode !== 'kart') {
    kartItemSlot.classList.add('hidden');
    return;
  }
  kartItemSlot.classList.remove('hidden');
  if (local.heldItem) {
    kartItemSlot.classList.remove('empty');
    kartItemIcon.textContent = local.heldItem.icon;
    kartItemName.textContent = `${local.heldItem.name} (E / TAP)`;
  } else {
    kartItemSlot.classList.add('empty');
    kartItemIcon.textContent = '❓';
    kartItemName.textContent = 'GRAB ? BOX';
  }
}

function useKartItem() {
  if (phase !== 'playing' || currentMode !== 'kart' || !local.heldItem) return;
  const item = local.heldItem;
  local.heldItem = null;
  updateKartItemUI();

  const now = performance.now();
  if (item.id === 'mushroom') {
    local.speed = KART_TUNING.padBoostSpeed + 6;
    local.boostEnergy = 1.0;
    local.speedBoostUntil = now + 2600;
    sfx.boost();
    world.spawnBurst(local.x, 1.0, local.z, 0xf43f5e, 16);
    showBanner('🍄 TURBO MUSHROOM!', 900);
  } else if (item.id === 'star') {
    local.starUntil = now + 5500;
    local.boostEnergy = 1.0;
    sfx.victory();
    world.spawnBurst(local.x, 1.2, local.z, 0xfacc15, 22);
    showBanner('⭐ SUPER STAR! INVINCIBLE!', 1300);
  } else if (item.id === 'banana' || item.id === 'shell') {
    if (ws && ws.readyState === 1) {
      ws.send(JSON.stringify({
        type: 'kart_item',
        item: item.id,
        dx: Math.sin(local.yaw),
        dz: Math.cos(local.yaw)
      }));
    }
    sfx.shoot();
    showBanner(item.id === 'banana' ? '🍌 BANANA DROPPED!' : '🐢 SHELL FIRED!', 850);
  }
}

kartItemSlot.addEventListener('click', useKartItem);
kartItemSlot.addEventListener('touchstart', (e) => { e.preventDefault(); useKartItem(); }, { passive: false });

// Input state
const keys = {};
const joy = { x: 0, y: 0, active: false };
let mouseNDC = new THREE.Vector2(0, 0);
let mouseDown = false;
const raycaster = new THREE.Raycaster();
const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

// --- THREE.JS SETUP ---
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 600);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
canvasContainer.appendChild(renderer.domElement);

const hemiLight = new THREE.HemisphereLight(0xffffff, 0x334155, 0.95);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 1.1);
dirLight.position.set(28, 48, 22);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(1024, 1024);
dirLight.shadow.camera.near = 5;
dirLight.shadow.camera.far = 170;
const d = 58;
dirLight.shadow.camera.left = -d;
dirLight.shadow.camera.right = d;
dirLight.shadow.camera.top = d;
dirLight.shadow.camera.bottom = -d;
scene.add(dirLight);

const reticle = new THREE.Mesh(
  new THREE.RingGeometry(0.55, 0.85, 20),
  new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide })
);
reticle.rotation.x = -Math.PI / 2;
reticle.position.y = 0.08;
reticle.visible = false;
scene.add(reticle);

const world = new WorldBuilder(scene);
world.build('lobby');

// --- CUSTOMIZER UI ---
COLORS.forEach((c) => {
  const el = document.createElement('button');
  el.className = `swatch ${c === selectedColor ? 'active' : ''}`;
  el.style.background = c;
  el.addEventListener('click', () => {
    selectedColor = c;
    document.querySelectorAll('.swatch').forEach((s) => s.classList.remove('active'));
    el.classList.add('active');
  });
  colorPicker.appendChild(el);
});

HATS.forEach((h) => {
  const el = document.createElement('button');
  el.className = `hat-chip ${h.id === selectedHat ? 'active' : ''}`;
  el.textContent = h.label;
  el.addEventListener('click', () => {
    selectedHat = h.id;
    document.querySelectorAll('.hat-chip').forEach((s) => s.classList.remove('active'));
    el.classList.add('active');
  });
  hatPicker.appendChild(el);
});

const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('room')) {
  roomCodeInput.value = urlParams.get('room').toUpperCase().slice(0, 4);
}
const savedName = localStorage.getItem('cc3d_name');
if (savedName) playerNameInput.value = savedName;

const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
if (isTouchDevice) {
  touchControls.classList.remove('hidden');
}

// --- UI HELPERS ---
let bannerTimeout = null;
function showBanner(text, ms = 1400) {
  centerBanner.textContent = text;
  centerBanner.classList.remove('hidden');
  clearTimeout(bannerTimeout);
  if (ms > 0) {
    bannerTimeout = setTimeout(() => centerBanner.classList.add('hidden'), ms);
  }
}

function showError(msg) {
  lobbyError.textContent = msg;
  lobbyError.classList.remove('hidden');
  setTimeout(() => lobbyError.classList.add('hidden'), 4000);
}

function syncAvatars(players) {
  const activeIds = new Set(players.map((p) => p.id));
  for (const [id, av] of avatars) {
    if (!activeIds.has(id)) {
      scene.remove(av.root);
      avatars.delete(id);
      remoteTargets.delete(id);
    }
  }
  let botIdx = 0;
  for (const p of players) {
    const useSwarm = Boolean(p.isBot && botIdx >= 12);
    if (p.isBot) botIdx += 1;
    if (!avatars.has(p.id)) {
      const av = useSwarm ? createSwarmAvatar(p) : createAvatar(p);
      av.setMode(currentMode);
      scene.add(av.root);
      avatars.set(p.id, av);
    } else {
      avatars.get(p.id).setMode(currentMode);
    }
  }
}

function renderLobbyRoom(room) {
  currentRoom = room;
  setupPanel.classList.add('hidden');
  roomPanel.classList.remove('hidden');
  displayRoomCode.textContent = room.code;
  hudRoomCode.textContent = room.code;
  playerCountEl.textContent = room.players.length;

  playerListEl.innerHTML = '';
  for (const p of room.players) {
    const row = document.createElement('div');
    row.className = 'player-chip';
    row.innerHTML = `
      <div class="player-chip-left">
        <span class="player-dot" style="background:${p.color}"></span>
        <span>${p.name}${p.id === myId ? ' (You)' : ''}</span>
      </div>
      ${p.id === room.hostId ? '<span class="host-tag">HOST</span>' : ''}
    `;
    playerListEl.appendChild(row);
  }

  const isHost = room.hostId === myId;
  hostControls.classList.toggle('hidden', !isHost);
  guestWaiting.classList.toggle('hidden', isHost);

  if (room.phase === 'lobby') {
    phase = 'lobby';
    lobbyOverlay.classList.remove('hidden');
    hud.classList.add('hidden');
    podiumOverlay.classList.add('hidden');
  }
}

let lastLeaderboardKey = '';
function renderLeaderboard(players) {
  const sorted = [...players].sort((a, b) => b.score - a.score);
  const top = sorted.slice(0, 8);
  if (myId && !top.some((p) => p.id === myId)) {
    const me = sorted.find((p) => p.id === myId);
    if (me) top.push(me);
  }
  const key = top.map((p) => `${p.id}:${p.score}:${p.isIt ? 1 : 0}:${p.eliminated ? 1 : 0}`).join('|');
  if (key === lastLeaderboardKey) return;
  lastLeaderboardKey = key;

  hudLeaderboard.innerHTML = '';
  for (const p of top) {
    const meta = currentRoom?.players.find((x) => x.id === p.id);
    const row = document.createElement('div');
    row.className = `lb-row ${p.id === myId ? 'me' : ''} ${p.isIt ? 'is-it' : ''}`;
    row.innerHTML = `
      <div class="lb-name">
        <span class="player-dot" style="background:${meta?.color || '#38bdf8'};width:10px;height:10px;"></span>
        <span>${p.isIt ? '🔥 ' : (p.eliminated ? '💀 ' : '')}${meta?.name || 'Player'}</span>
      </div>
      <span class="lb-score">${p.score}</span>
    `;
    hudLeaderboard.appendChild(row);
  }
}

// --- WEBSOCKET CONNECTION ---
function connectAndSend(payload) {
  sfx.init();
  const name = playerNameInput.value.trim() || `Cousin${Math.floor(Math.random() * 90 + 10)}`;
  localStorage.setItem('cc3d_name', name);
  payload.name = name;
  payload.color = selectedColor;
  payload.hat = selectedHat;

  if (ws && ws.readyState === 1) {
    ws.send(JSON.stringify(payload));
    return;
  }

  const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
  ws = new WebSocket(`${proto}//${location.host}/ws`);
  ws.onopen = () => ws.send(JSON.stringify(payload));
  ws.onerror = () => showError('Connection failed. Please try again.');
  ws.onclose = () => {
    const wasInRoom = Boolean(currentRoom);
    ws = null;
    currentRoom = null;
    if (phase !== 'lobby' || wasInRoom) {
      lobbyOverlay.classList.remove('hidden');
      setupPanel.classList.remove('hidden');
      roomPanel.classList.add('hidden');
      hud.classList.add('hidden');
      podiumOverlay.classList.add('hidden');
      phase = 'lobby';
      showError('Disconnected from room — tap Create or Join to play.');
    }
  };
  ws.onmessage = (e) => handleServerMessage(JSON.parse(e.data));
}

function handleServerMessage(msg) {
  if (msg.type === 'error') { showError(msg.message); return; }
  if (msg.type === 'joined') { myId = msg.playerId; renderLobbyRoom(msg.room); return; }
  if (msg.type === 'room_update') { renderLobbyRoom(msg.room); return; }

  if (msg.type === 'round_start') {
    currentRoom = msg.room;
    currentMode = msg.minigame;
    activeVariant = msg.variant || null;
    potatoTimer = null;
    if (currentMode === 'kart') {
      setActiveKartCircuit(activeVariant?.track || 'hockenheim');
    }
    phase = 'countdown';
    hexBroken = {};
    activeHill = 0;
    lastLeaderboardKey = '';
    const mg = MINIGAMES[currentMode];

    lobbyOverlay.classList.add('hidden');
    podiumOverlay.classList.add('hidden');
    hud.classList.remove('hidden');

    hudGameIcon.textContent = mg.icon;
    hudGameTitle.textContent = activeVariant ? `${mg.name} — ${activeVariant.name}` : mg.name;
    hudGameSub.textContent = activeVariant ? `${activeVariant.subLabel} · Round ${msg.roundIndex + 1}/${msg.totalRounds}` : `Round ${msg.roundIndex + 1} / ${msg.totalRounds}`;
    hudControlsHint.textContent = mg.hint;
    boostLabel.textContent = mg.boostLabel;
    touchBtnAction.textContent = mg.actionLabel;
    touchBtnBoost.textContent = mg.boostLabel;
    reticle.visible = currentMode === 'dodgeball' && !isTouchDevice;

    world.build(currentMode, activeVariant);
    syncAvatars(currentRoom.players);

    for (const mesh of projectileMeshes.values()) scene.remove(mesh);
    projectileMeshes.clear();
    for (const mesh of kartHazardMeshes.values()) scene.remove(mesh);
    kartHazardMeshes.clear();

    local.vx = 0; local.vy = 0; local.vz = 0;
    local.speed = 0;
    local.boostEnergy = 1.0;
    local.checkpoint = 0;
    local.lap = 1;
    local.finished = false;
    local.eliminated = false;
    local.frozen = false;
    local.stunTimer = 0;
    local.portalCooldownUntil = 0;
    local.speedBoostUntil = 0;
    local.tripleShotUntil = 0;
    local.heldItem = null;
    local.starUntil = 0;
    local.spinoutTimer = 0;
    local.kartVy = 0;
    local.pickupCooldowns.clear();
    updateKartItemUI();

    const isHost = currentRoom && currentRoom.hostId === myId;
    btnSwitchGame.classList.toggle('hidden', !isHost);
    btnAdmin.classList.toggle('hidden', !isHost);
    switchGameMenu.classList.add('hidden');
    if (!isHost) adminPanel.classList.add('hidden');
    if (msg.room?.admin) { admin = { ...msg.room.admin }; syncAdminUI(); }
    updateAdminBotCount();

    const idx = currentRoom.players.findIndex((p) => p.id === myId);
    const total = currentRoom.players.length;
    if (currentMode === 'tag' || currentMode === 'dodgeball') {
      const a = (idx / Math.max(1, total)) * Math.PI * 2;
      local.x = Math.cos(a) * 17;
      local.z = Math.sin(a) * 17;
      local.y = 0;
      local.yaw = a + Math.PI;
    } else if (currentMode === 'kart') {
      const sa = -0.02 - Math.floor(idx / 2) * 0.022;
      const pt = getKartTrackPoint(sa);
      const tan = getKartTrackTangent(sa);
      const nx = -tan.z;
      const nz = tan.x;
      const lane = idx % 2 === 0 ? -2.6 : 2.6;
      local.x = pt.x + nx * lane;
      local.z = pt.z + nz * lane;
      local.y = 0.35;
      local.yaw = Math.atan2(tan.x, tan.z);
    } else if (currentMode === 'parkour') {
      local.x = ((idx % 4) - 1.5) * 2.6;
      local.z = 2 - Math.floor(idx / 4) * 2.5;
      local.y = 0.6;
      local.yaw = Math.PI;
    } else if (currentMode === 'hexfall') {
      const a = (idx / Math.max(1, total)) * Math.PI * 2;
      local.x = Math.cos(a) * 7.5;
      local.z = Math.sin(a) * 7.5;
      local.y = 12.2;
      local.yaw = a + Math.PI;
    } else if (currentMode === 'koth') {
      const a = (idx / Math.max(1, total)) * Math.PI * 2;
      local.x = Math.cos(a) * 20;
      local.z = Math.sin(a) * 20;
      local.y = 0.5;
      local.yaw = a + Math.PI;
    }

    showBanner(`${mg.icon} ${mg.name.toUpperCase()}!`, 1100);
    sfx.countdown(false);
    setTimeout(() => { if (phase === 'countdown') { showBanner('3', 800); sfx.countdown(false); } }, 800);
    setTimeout(() => { if (phase === 'countdown') { showBanner('2', 800); sfx.countdown(false); } }, 1600);
    setTimeout(() => { if (phase === 'countdown') { showBanner('1', 800); sfx.countdown(false); } }, 2300);
    return;
  }

  if (msg.type === 'phase' && msg.phase === 'playing') {
    phase = 'playing';
    showBanner('GO!!', 900);
    sfx.countdown(true);
    return;
  }

  if (msg.type === 'bots_sync') {
    currentRoom = msg.room;
    syncAvatars(currentRoom.players);
    updateAdminBotCount();
    return;
  }

  if (msg.type === 'event') {
    if (msg.event === 'admin_banner') {
      sfx.checkpoint();
      showBanner(msg.text, 1300);
      return;
    }
    if (msg.event === 'mega_blast') {
      sfx.bounce();
      world.spawnBurst(local.x, local.y + 1, local.z, 0xfacc15, 24);
      local.vy = 24;
      local.kartVy = 18;
      local.grounded = false;
      const a = Math.random() * Math.PI * 2;
      local.vx = Math.cos(a) * 18;
      local.vz = Math.sin(a) * 18;
      showBanner(`💥 MEGA BLAST BY ${msg.fromName}!`, 1200);
      return;
    }
    if (msg.event === 'freeze_tag') {
      sfx.hit();
      world.spawnBurst(msg.x, msg.y, msg.z, 0x7dd3fc, 20);
      if (msg.targetId === myId) showBanner('🧊 FROZEN! WAIT FOR A RESCUE!', 1600);
      else showBanner(`🧊 ${msg.targetName} FROZEN BY ${msg.byName}!`, 1100);
      return;
    }
    if (msg.event === 'unfreeze_tag') {
      sfx.checkpoint();
      world.spawnBurst(msg.x, msg.y, msg.z, 0x38bdf8, 18);
      if (msg.targetId === myId) showBanner(`🔥 UNFROZEN BY ${msg.byName}!`, 1200);
      else showBanner(`💙 ${msg.byName} RESCUED ${msg.targetName}! +80`, 1000);
      return;
    }
    if (msg.event === 'tag') {
      sfx.tag();
      world.spawnBurst(msg.x, msg.y, msg.z, 0xef4444, 18);
      if (msg.toId === myId) showBanner('🔥 YOU ARE IT!', 1300);
      else showBanner(`${msg.to} is IT!`, 1000);
    } else if (msg.event === 'hit') {
      sfx.hit();
      world.spawnBurst(msg.x, msg.y, msg.z, 0xa855f7, 20);
      if (msg.targetId === myId) {
        showBanner(`💥 BLASTED BY ${msg.shooterName}!`, 1200);
        const a = Math.random() * Math.PI * 2;
        local.x = Math.cos(a) * 18;
        local.z = Math.sin(a) * 18;
        local.y = 1.5;
        local.stunTimer = 0.45;
      } else if (msg.shooterId === myId) {
        showBanner(`🎯 HIT ${msg.targetName}! +150`, 950);
      }
    } else if (msg.event === 'pulse') {
      sfx.bounce();
      world.spawnBurst(msg.x, msg.y, msg.z, 0xfbbf24, 22);
    } else if (msg.event === 'knockback') {
      local.vx = msg.vx;
      local.vy = msg.vy;
      local.vz = msg.vz;
      local.grounded = false;
      sfx.hit();
      showBanner(`⚡ LAUNCHED BY ${msg.fromName}!`, 900);
    } else if (msg.event === 'hill_shift') {
      activeHill = msg.hillIndex;
      sfx.checkpoint();
      showBanner(`👑 HILL SHIFTED: ${msg.hillName.toUpperCase()}!`, 1400);
    } else if (msg.event === 'checkpoint' && msg.playerId === myId) {
      sfx.checkpoint();
      local.checkpoint = msg.checkpoint;
      showBanner(`🚩 CHECKPOINT ${msg.checkpoint}!`, 1000);
    } else if (msg.event === 'lap' && msg.playerId === myId) {
      sfx.checkpoint();
      local.lap = msg.lap;
      showBanner(`🏁 LAP ${msg.lap} / ${MINIGAMES.kart.laps}!`, 1200);
    } else if (msg.event === 'spinout') {
      sfx.hit();
      world.spawnBurst(msg.x, msg.y, msg.z, msg.hazardType === 'banana' ? 0xfacc15 : 0x22c55e, 18);
      if (msg.targetId === myId && performance.now() > local.starUntil) {
        local.spinoutTimer = 1.05;
        local.speed *= 0.25;
        showBanner(msg.hazardType === 'banana' ? '🍌 SLIPPED ON A BANANA!' : `🐢 SHELL HIT BY ${msg.byName}!`, 1200);
      }
    } else if (msg.event === 'finish') {
      sfx.victory();
      world.spawnBurst(msg.x, msg.y, msg.z, 0xfbbf24, 24);
      if (msg.playerId === myId) {
        local.finished = true;
        showBanner(`🏆 FINISHED #${msg.place}!`, 2000);
      } else {
        showBanner(`🏆 ${msg.name} finished #${msg.place}!`, 1200);
      }
    }
    return;
  }

  if (msg.type === 'snapshot') {
    serverTime = msg.serverTime;
    hudTimer.textContent = msg.timeLeft;
    hudTimer.classList.toggle('urgent', msg.timeLeft <= 10);
    if (typeof msg.potatoTimer === 'number') potatoTimer = msg.potatoTimer;
    if (msg.hexBroken) hexBroken = msg.hexBroken;
    if (typeof msg.activeHill === 'number') activeHill = msg.activeHill;
    if (msg.admin) {
      admin = msg.admin;
      syncAdminUI();
    }

    for (const p of msg.players) {
      const av = avatars.get(p.id);
      if (av) {
        av.setIt(Boolean(p.isIt));
        const hideHost = Boolean(admin.hostInvisible && currentRoom && p.id === currentRoom.hostId && myId !== currentRoom.hostId);
        av.root.visible = !p.eliminated && !hideHost;
      }
      if (p.id === myId) {
        local.isIt = Boolean(p.isIt);
        local.frozen = Boolean(p.frozen);
        local.onHill = Boolean(p.onHill);
        local.lap = p.lap || 1;
        local.checkpoint = p.checkpoint || 0;
        local.finished = Boolean(p.finished);
        if (p.eliminated && !local.eliminated) {
          local.eliminated = true;
          showBanner('💀 ELIMINATED! WATCHING SURVIVORS...', 2200);
        }
      } else {
        remoteTargets.set(p.id, { x: p.x, y: p.y, z: p.z, yaw: p.yaw, isIt: Boolean(p.isIt), onHill: Boolean(p.onHill) });
      }
    }

    const activeProjs = new Set();
    for (const b of msg.projectiles || []) {
      activeProjs.add(b.id);
      let mesh = projectileMeshes.get(b.id);
      if (!mesh) {
        mesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.48, 12, 12),
          new THREE.MeshStandardMaterial({
            color: b.color || '#38bdf8',
            emissive: b.color || '#38bdf8',
            emissiveIntensity: 0.9
          })
        );
        scene.add(mesh);
        projectileMeshes.set(b.id, mesh);
      }
      mesh.position.set(b.x, b.y, b.z);
    }
    for (const [id, mesh] of projectileMeshes) {
      if (!activeProjs.has(id)) {
        scene.remove(mesh);
        projectileMeshes.delete(id);
      }
    }

    // Sync Mario Kart 3D Banana Peels & Energy Shells
    const activeHazards = new Set();
    for (const h of msg.kartHazards || []) {
      activeHazards.add(h.id);
      let mesh = kartHazardMeshes.get(h.id);
      if (!mesh) {
        if (h.type === 'banana') {
          mesh = new THREE.Mesh(
            new THREE.ConeGeometry(0.65, 1.0, 6),
            new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xeab308, emissiveIntensity: 0.55 })
          );
          mesh.position.y = 0.5;
        } else {
          mesh = new THREE.Mesh(
            new THREE.TorusGeometry(0.6, 0.28, 10, 16),
            new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x16a34a, emissiveIntensity: 0.95 })
          );
          mesh.rotation.x = Math.PI / 2;
          mesh.position.y = 0.65;
        }
        scene.add(mesh);
        kartHazardMeshes.set(h.id, mesh);
      }
      mesh.position.x = h.x;
      mesh.position.z = h.z;
      if (h.type === 'shell') mesh.rotation.z += 0.25;
    }
    for (const [id, mesh] of kartHazardMeshes) {
      if (!activeHazards.has(id)) {
        scene.remove(mesh);
        kartHazardMeshes.delete(id);
      }
    }

    renderLeaderboard(msg.players);
    updateHudStatus();
    return;
  }

  if (msg.type === 'round_end') {
    phase = msg.isFinal ? 'finished' : 'intermission';
    sfx.victory();
    podiumOverlay.classList.remove('hidden');
    podiumBadge.textContent = msg.isFinal ? '🏆 PARTY CHAMPION 🏆' : 'ROUND COMPLETE';
    podiumTitle.textContent = msg.isFinal
      ? `${msg.standings[0]?.name || 'Winner'} Wins the Party!`
      : `${MINIGAMES[msg.minigame]?.name || 'Round'} Standings`;

    const medals = ['🥇', '🥈', '🥉'];
    podiumList.innerHTML = '';
    msg.standings.forEach((s, idx) => {
      const row = document.createElement('div');
      row.className = `podium-row rank-${idx + 1}`;
      row.innerHTML = `
        <div class="podium-left">
          <span class="podium-medal">${medals[idx] || `#${idx + 1}`}</span>
          <span class="player-dot" style="background:${s.color}"></span>
          <span>${s.name}</span>
        </div>
        <span class="podium-pts">${s.score} pts</span>
      `;
      podiumList.appendChild(row);
    });

    const isHost = currentRoom && currentRoom.hostId === myId;
    podiumFooter.classList.toggle('hidden', msg.isFinal);
    podiumActions.classList.toggle('hidden', !msg.isFinal || !isHost);
  }
}

function updateHudStatus() {
  const now = performance.now();
  if (currentMode === 'tag') {
    const buff = now < local.speedBoostUntil ? ' ⚡TURBO!' : '';
    hudStatus.textContent = (local.isIt ? '🔥 YOU ARE IT! TAG SOMEONE!' : '🏃 RUN! USE PORTALS & ORBS!') + buff;
  } else if (currentMode === 'kart') {
    hudStatus.textContent = local.finished ? '🏆 FINISHED!' : `🏁 HOCKENHEIM GP · LAP ${local.lap} / ${MINIGAMES.kart.laps}`;
  } else if (currentMode === 'parkour') {
    hudStatus.textContent = local.finished ? '👑 REACHED THE CROWN!' : `🚩 CHECKPOINT ${local.checkpoint} / 3`;
  } else if (currentMode === 'dodgeball') {
    const buff = now < local.tripleShotUntil ? ' 🌟 TRIPLE-SHOT ACTIVE!' : (now < local.speedBoostUntil ? ' ⚡ HYPER-SPEED!' : '');
    hudStatus.textContent = '💥 BLAST COUSINS!' + buff;
  } else if (currentMode === 'hexfall') {
    hudStatus.textContent = local.eliminated ? '💀 ELIMINATED — SPECTATING' : '⬡ KEEP MOVING — TILES DROP BEHIND YOU!';
  } else if (currentMode === 'koth') {
    const hill = KOTH_MAP.hills[activeHill] || KOTH_MAP.hills[0];
    hudStatus.textContent = `👑 HOLD ${hill.name.toUpperCase()}! (E / CLICK TO PULSE)`;
  }
}

// --- BUTTON HANDLERS ---
document.getElementById('btn-create-room').addEventListener('click', () => connectAndSend({ type: 'create' }));
document.getElementById('btn-join-room').addEventListener('click', () => {
  const code = roomCodeInput.value.trim().toUpperCase();
  if (code.length < 4) { showError('Enter a 4-letter room code.'); return; }
  connectAndSend({ type: 'join', code });
});

document.getElementById('btn-copy-link').addEventListener('click', () => {
  if (!currentRoom) return;
  const link = `${location.origin}/?room=${currentRoom.code}`;
  navigator.clipboard?.writeText(link).then(() => {
    const btn = document.getElementById('btn-copy-link');
    btn.textContent = 'Copied!';
    setTimeout(() => (btn.textContent = 'Copy Invite Link'), 1800);
  }).catch(() => {});
});

function populateVariantSelect(mode) {
  if (!variantSelect) return;
  variantSelect.innerHTML = '<option value="random">🎲 Random Map & Mode</option>';
  const list = GAME_VARIANTS[mode];
  if (list && list.length) {
    for (const v of list) {
      const opt = document.createElement('option');
      opt.value = v.id;
      opt.textContent = `${v.name} — ${v.subLabel}`;
      variantSelect.appendChild(opt);
    }
  }
}
populateVariantSelect(selectedMode);

modePicker.querySelectorAll('.mode-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    selectedMode = chip.dataset.mode || 'party';
    modePicker.querySelectorAll('.mode-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    populateVariantSelect(selectedMode);
  });
});

btnSwitchGame.addEventListener('click', () => {
  adminPanel.classList.add('hidden');
  switchGameMenu.classList.toggle('hidden');
});

function updateAdminBotCount() {
  if (!adminBotCountEl || !currentRoom) return;
  const bots = currentRoom.players.filter((p) => p.isBot).length;
  adminBotCountEl.textContent = String(bots);
}

function syncAdminUI() {
  if (!adminPanel) return;
  adminPanel.querySelectorAll('.adm-chip[data-set]').forEach((btn) => {
    const k = btn.dataset.set;
    const v = Number(btn.dataset.val);
    btn.classList.toggle('active', Math.abs((admin[k] ?? 1) - v) < 0.01);
  });
  admInfBoost?.classList.toggle('active', Boolean(admin.infBoost));
  admReverse?.classList.toggle('active', Boolean(admin.reverseControls));
  admDisco?.classList.toggle('active', Boolean(admin.discoMode));
  admAirjump?.classList.toggle('active', Boolean(admin.airJump));
  admIce?.classList.toggle('active', Boolean(admin.iceFloor));
  admInvis?.classList.toggle('active', Boolean(admin.hostInvisible));
}

btnAdmin?.addEventListener('click', () => {
  switchGameMenu?.classList.add('hidden');
  adminPanel?.classList.toggle('hidden');
  updateAdminBotCount();
  syncAdminUI();
});

btnAdminClose?.addEventListener('click', () => adminPanel?.classList.add('hidden'));

const toggleMap = [
  [admInfBoost, 'infBoost'],
  [admReverse, 'reverseControls'],
  [admDisco, 'discoMode'],
  [admAirjump, 'airJump'],
  [admIce, 'iceFloor'],
  [admInvis, 'hostInvisible']
];
for (const [el, key] of toggleMap) {
  if (!el) continue;
  el.addEventListener('click', () => {
    if (!ws || ws.readyState !== 1) return;
    ws.send(JSON.stringify({ type: 'admin', action: 'set', key, value: !admin[key] }));
  });
}

adminPanel?.querySelectorAll('.adm-chip[data-set]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (!ws || ws.readyState !== 1) return;
    ws.send(JSON.stringify({ type: 'admin', action: 'set', key: btn.dataset.set, value: Number(btn.dataset.val) }));
  });
});

adminPanel?.querySelectorAll('.adm-chip[data-action]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;
    if (action === 'give_powerup') {
      const now = performance.now();
      local.boostEnergy = 1.0;
      local.speedBoostUntil = now + 8000;
      if (currentMode === 'kart') {
        local.heldItem = KART_POWERUPS[3]; // Super Star!
        updateKartItemUI();
        local.starUntil = now + 7000;
        showBanner('⭐ ADMIN SUPER STAR!', 1100);
      } else if (currentMode === 'dodgeball') {
        local.tripleShotUntil = now + 10000;
        showBanner('🌟 ADMIN TRIPLE-SHOT + SPEED!', 1100);
      } else {
        showBanner('⚡ ADMIN TURBO POWER!', 1000);
      }
      sfx.victory();
      return;
    }
    if (!ws || ws.readyState !== 1) return;
    ws.send(JSON.stringify({ type: 'admin', action, value: btn.dataset.val ? Number(btn.dataset.val) : undefined }));
  });
});
switchGameMenu?.querySelectorAll('.switch-opt').forEach((opt) => {
  opt.addEventListener('click', () => {
    selectedMode = opt.dataset.mode || 'party';
    switchGameMenu.classList.add('hidden');
    if (ws && ws.readyState === 1) {
      ws.send(JSON.stringify({ type: 'start', mode: selectedMode, botCount: Number(botCountSelect.value) }));
    }
  });
});

document.getElementById('btn-start-game').addEventListener('click', () => {
  if (!ws || ws.readyState !== 1) {
    showError('Reconnecting... please create or rejoin the room.');
    setupPanel.classList.remove('hidden');
    roomPanel.classList.add('hidden');
    return;
  }
  ws.send(JSON.stringify({
    type: 'start',
    mode: selectedMode,
    variantId: variantSelect ? variantSelect.value : 'random',
    botCount: Number(botCountSelect.value)
  }));
});

document.getElementById('btn-play-again').addEventListener('click', () => {
  if (!ws || ws.readyState !== 1) return;
  ws.send(JSON.stringify({
    type: 'start',
    mode: selectedMode,
    variantId: variantSelect ? variantSelect.value : 'random',
    botCount: Number(botCountSelect.value)
  }));
});

document.getElementById('btn-back-lobby').addEventListener('click', () => {
  if (!ws || ws.readyState !== 1) return;
  ws.send(JSON.stringify({ type: 'back_lobby' }));
});

document.getElementById('btn-leave-room').addEventListener('click', () => {
  currentRoom = null;
  if (ws) {
    const oldWs = ws;
    ws = null;
    oldWs.close();
  }
  setupPanel.classList.remove('hidden');
  roomPanel.classList.add('hidden');
});

document.getElementById('btn-mute').addEventListener('click', () => {
  const muted = sfx.toggleMute();
  document.getElementById('btn-mute').textContent = muted ? '🔇' : '🔊';
});

// --- INPUT LISTENERS ---
window.addEventListener('keydown', (e) => {
  if (document.activeElement?.tagName === 'INPUT') return;
  keys[e.code] = true;
  if (phase !== 'playing') return;
  if (e.code === 'Space') {
    e.preventDefault();
    if (currentMode === 'dodgeball') fireBlaster();
    else if (currentMode === 'tag' || currentMode === 'parkour' || currentMode === 'hexfall' || currentMode === 'koth') tryJump();
  }
  if (e.code === 'KeyE') {
    if (currentMode === 'koth') triggerPulse();
    else if (currentMode === 'kart') useKartItem();
  }
});

window.addEventListener('keyup', (e) => { keys[e.code] = false; });

window.addEventListener('mousemove', (e) => {
  mouseNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouseNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
});

window.addEventListener('mousedown', (e) => {
  if (e.button !== 0 || phase !== 'playing') return;
  if (e.target.closest('.overlay') || e.target.closest('.hud-pill') || e.target.closest('.switch-game-menu') || e.target.closest('.kart-item-slot') || e.target.closest('.admin-panel')) return;
  mouseDown = true;
  if (currentMode === 'dodgeball') fireBlaster();
  else if (currentMode === 'koth') triggerPulse();
  else if (currentMode === 'kart') useKartItem();
});

window.addEventListener('mouseup', () => { mouseDown = false; });

// Multi-touch joystick & buttons (iPad / tablet / phone friendly)
let joystickTouchId = null;

joystickZone.addEventListener('touchstart', (e) => {
  e.preventDefault();
  if (joystickTouchId !== null) return;
  const t = e.changedTouches[0];
  joystickTouchId = t.identifier;
  joy.active = true;
  updateJoystick(t);
}, { passive: false });

joystickZone.addEventListener('touchmove', (e) => {
  e.preventDefault();
  if (joystickTouchId === null) return;
  for (const t of e.changedTouches) {
    if (t.identifier === joystickTouchId) { updateJoystick(t); break; }
  }
}, { passive: false });

function endJoystick(e) {
  for (const t of e.changedTouches) {
    if (t.identifier === joystickTouchId) {
      joystickTouchId = null;
      joy.active = false;
      joy.x = 0; joy.y = 0;
      joystickKnob.style.transform = 'translate(0px, 0px)';
      break;
    }
  }
}
joystickZone.addEventListener('touchend', endJoystick);
joystickZone.addEventListener('touchcancel', endJoystick);

function updateJoystick(touch) {
  const rect = joystickZone.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  let dx = touch.clientX - cx;
  let dy = touch.clientY - cy;
  const maxR = 44;
  const dist = Math.hypot(dx, dy);
  if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
  joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  joy.x = dx / maxR;
  joy.y = dy / maxR;
}

touchBtnAction.addEventListener('touchstart', (e) => {
  e.preventDefault();
  if (phase !== 'playing') return;
  if (currentMode === 'dodgeball') { aimAtNearestIfTouch(); fireBlaster(); }
  else if (currentMode === 'kart') keys.Space = true;
  else if (currentMode === 'koth') triggerPulse();
  else tryJump();
}, { passive: false });
touchBtnAction.addEventListener('touchend', () => { keys.Space = false; });
touchBtnAction.addEventListener('touchcancel', () => { keys.Space = false; });

touchBtnBoost.addEventListener('touchstart', (e) => {
  e.preventDefault();
  if (currentMode === 'koth') { tryJump(); return; }
  keys.ShiftLeft = true;
}, { passive: false });
touchBtnBoost.addEventListener('touchend', () => { keys.ShiftLeft = false; });
touchBtnBoost.addEventListener('touchcancel', () => { keys.ShiftLeft = false; });

function aimAtNearestIfTouch() {
  if (!isTouchDevice) return;
  let best = null;
  let bestDist = 28;
  for (const [id, av] of avatars) {
    if (id === myId) continue;
    const d = Math.hypot(av.root.position.x - local.x, av.root.position.z - local.z);
    if (d < bestDist) { bestDist = d; best = av.root.position; }
  }
  if (best) local.yaw = Math.atan2(best.x - local.x, best.z - local.z);
}

let coyoteTimer = 0;
function tryJump() {
  const zeroG = (admin.gravityMult ?? 1) === 0;
  if (local.grounded || coyoteTimer > 0 || zeroG || admin.airJump) {
    const baseJump = currentMode === 'parkour'
      ? PARKOUR_TUNING.jumpVelocity
      : currentMode === 'hexfall'
        ? HEXFALL_TUNING.jumpVelocity
        : currentMode === 'koth'
          ? KOTH_TUNING.jumpVelocity
          : TAG_TUNING.jumpVelocity;
    local.vy = (zeroG ? 6.5 : baseJump) * (admin.jumpMult || 1) * (activeVariant?.jumpMult || 1);
    local.grounded = false;
    coyoteTimer = 0;
    sfx.jump();
  }
}

let lastFireMs = 0;
function fireBlaster() {
  const now = performance.now();
  if (now - lastFireMs < DODGEBALL_TUNING.fireCooldownMs || !ws || ws.readyState !== 1) return;
  lastFireMs = now;
  const dx = Math.sin(local.yaw);
  const dz = Math.cos(local.yaw);
  ws.send(JSON.stringify({ type: 'shoot', dx, dz, triple: now < local.tripleShotUntil }));
  sfx.shoot();
}

function triggerPulse() {
  const now = performance.now();
  if (now - local.lastPulseMs < KOTH_TUNING.pulseCooldownMs || !ws || ws.readyState !== 1) return;
  local.lastPulseMs = now;
  ws.send(JSON.stringify({ type: 'pulse' }));
}

// --- PHYSICS PER MINIGAME ---
let iceVx = 0;
let iceVz = 0;
function getMoveInput(dt = 0.016) {
  let ix = 0;
  let iz = 0;
  if (keys.KeyW || keys.ArrowUp) iz -= 1;
  if (keys.KeyS || keys.ArrowDown) iz += 1;
  if (keys.KeyA || keys.ArrowLeft) ix -= 1;
  if (keys.KeyD || keys.ArrowRight) ix += 1;
  if (joy.active) { ix += joy.x; iz += joy.y; }
  const len = Math.hypot(ix, iz);
  if (len > 1) { ix /= len; iz /= len; }

  // Reverse Controls troll (applies to everyone except the Host!)
  const isHost = currentRoom && currentRoom.hostId === myId;
  if (admin.reverseControls && !isHost) {
    ix = -ix;
    iz = -iz;
  }

  // Super Slippery Ice Floor momentum (Admin toggle OR Glacier Driftway variant!)
  if (admin.iceFloor || activeVariant?.iceFloor) {
    const blend = 1 - Math.exp(-2.2 * dt);
    iceVx += (ix - iceVx) * blend;
    iceVz += (iz - iceVz) * blend;
    return { ix: iceVx, iz: iceVz };
  }
  iceVx = ix;
  iceVz = iz;
  return { ix, iz };
}

function updateBoost(dt) {
  if (admin.infBoost) {
    local.boostEnergy = 1.0;
    const wantBoost = (keys.ShiftLeft || keys.ShiftRight || (currentMode === 'kart' && keys.Space));
    if (wantBoost && !local.boosting) sfx.boost();
    local.boosting = wantBoost;
    boostFill.style.width = '100%';
    return;
  }
  const wantBoost = (keys.ShiftLeft || keys.ShiftRight || (currentMode === 'kart' && keys.Space));
  if (wantBoost && local.boostEnergy > 0.05) {
    if (!local.boosting) sfx.boost();
    local.boosting = true;
    local.boostEnergy = Math.max(0, local.boostEnergy - dt * 0.65);
  } else {
    local.boosting = false;
    local.boostEnergy = Math.min(1, local.boostEnergy + dt * 0.28);
  }
  boostFill.style.width = `${Math.round(local.boostEnergy * 100)}%`;
}

function resolveBoxCollisions(obstacles, prevY, radius = 0.72) {
  let floorY = 0;
  for (let pass = 0; pass < 2; pass++) {
    for (const ob of obstacles) {
      const hw = ob.w / 2 + radius;
      const hd = ob.d / 2 + radius;
      const topY = ob.y + ob.h / 2;
      if (Math.abs(local.x - ob.x) < hw && Math.abs(local.z - ob.z) < hd) {
        if (ob.walkable && prevY >= topY - 0.18 && local.vy <= 0) {
          floorY = Math.max(floorY, topY);
        } else if (local.y < topY - 0.05) {
          const penX = hw - Math.abs(local.x - ob.x);
          const penZ = hd - Math.abs(local.z - ob.z);
          if (penX < penZ) local.x += local.x >= ob.x ? penX : -penX;
          else local.z += local.z >= ob.z ? penZ : -penZ;
        }
      }
    }
  }
  return floorY;
}

function resolvePlayerCollisions(baseDist = 1.32) {
  const scale = admin.sizeMult || 1;
  const minDist = baseDist * scale;
  const maxDy = 1.9 * scale;
  for (const [id, av] of avatars) {
    if (id === myId || !av.root.visible) continue;
    const dy = Math.abs(local.y - av.root.position.y);
    if (dy > maxDy) continue;
    const dx = local.x - av.root.position.x;
    const dz = local.z - av.root.position.z;
    const distSq = dx * dx + dz * dz;
    if (distSq > 0.0001 && distSq < minDist * minDist) {
      const dist = Math.sqrt(distSq);
      const push = (minDist - dist) * 0.65;
      local.x += (dx / dist) * push;
      local.z += (dz / dist) * push;
    }
  }
}

function stepLocalPhysics(rawDt) {
  if (phase !== 'playing') return;
  if (local.frozen) return;
  const variantSpeed = activeVariant?.speedMult || 1;
  const variantGrav = activeVariant?.gravityMult ?? 1;
  const dt = Math.min(0.12, rawDt * (admin.speedMult || 1) * variantSpeed);
  const gravMult = (admin.gravityMult ?? 1) * variantGrav;
  if (local.stunTimer > 0) { local.stunTimer -= dt; return; }

  const now = performance.now();
  updateBoost(rawDt);
  const { ix, iz } = getMoveInput(rawDt);

  if (currentMode === 'tag') {
    const baseSpeed = local.isIt ? TAG_TUNING.itSpeed : TAG_TUNING.normalSpeed;
    const orbMult = now < local.speedBoostUntil ? 1.32 : 1.0;
    const spd = baseSpeed * (local.boosting ? TAG_TUNING.boostMult : 1.0) * orbMult;
    const lim = TAG_MAP.halfSize - 0.9;
    const prevY = local.y;

    const subSteps = 2;
    const subDt = dt / subSteps;
    let floorY = 0;
    for (let s = 0; s < subSteps; s++) {
      local.x += ix * spd * subDt;
      local.z += iz * spd * subDt;
      resolvePlayerCollisions(1.28);
      floorY = resolveBoxCollisions(TAG_MAP.obstacles, prevY, 0.72);
      local.x = Math.max(-lim, Math.min(lim, local.x));
      local.z = Math.max(-lim, Math.min(lim, local.z));
    }
    if (Math.hypot(ix, iz) > 0.1) local.yaw = Math.atan2(ix, iz);

    local.vy -= TAG_TUNING.gravity * gravMult * dt;
    if (gravMult === 0) local.vy *= Math.pow(0.45, dt);
    local.y = Math.min(26, local.y + local.vy * dt);
    floorY = resolveBoxCollisions(TAG_MAP.obstacles, prevY, 0.72);
    if (local.y <= floorY) {
      local.y = floorY;
      local.vy = 0;
      local.grounded = true;
      coyoteTimer = 0.08;
    } else {
      local.grounded = false;
      coyoteTimer = Math.max(0, coyoteTimer - dt);
    }

    for (const jp of TAG_MAP.jumpPads) {
      if (Math.hypot(local.x - jp.x, local.z - jp.z) < jp.r && local.y < 1.0) {
        local.vy = jp.power;
        local.grounded = false;
        sfx.bounce();
        world.spawnBurst(jp.x, 0.5, jp.z, 0xfacc15, 10);
      }
    }

    // Swirling Teleport Portals!
    if (now > local.portalCooldownUntil) {
      for (const portal of TAG_PORTALS) {
        if (Math.hypot(local.x - portal.x, local.z - portal.z) < 2.2 && local.y < 2.5) {
          local.x = portal.targetX;
          local.z = portal.targetZ;
          local.portalCooldownUntil = now + 2600;
          sfx.checkpoint();
          world.spawnBurst(portal.targetX, 1.2, portal.targetZ, portal.color, 18);
          showBanner('🌀 TELEPORTED!', 800);
          break;
        }
      }
    }

    // Golden Turbo Orbs!
    for (const orb of TAG_ORBS) {
      const cdKey = `tag_orb_${orb.id}`;
      if (now > (local.pickupCooldowns.get(cdKey) || 0) && Math.hypot(local.x - orb.x, local.z - orb.z) < 2.0) {
        local.pickupCooldowns.set(cdKey, now + 8000);
        local.speedBoostUntil = now + 4500;
        local.boostEnergy = 1.0;
        sfx.coin();
        world.spawnBurst(orb.x, 1.2, orb.z, 0xfacc15, 14);
        showBanner('⚡ TURBO ORB!', 850);
      }
    }
  } else if (currentMode === 'kart') {
    const isStar = now < local.starUntil;
    const isShroom = now < local.speedBoostUntil;

    if (local.spinoutTimer > 0) {
      local.spinoutTimer -= dt;
      local.yaw += dt * 11.5;
      local.speed *= Math.pow(0.15, dt);
    } else {
      const accel = (keys.KeyW || keys.ArrowUp || (joy.active && joy.y < -0.2)) ? 1 : ((keys.KeyS || keys.ArrowDown || (joy.active && joy.y > 0.2)) ? -0.6 : 0);
      const steer = ((keys.KeyA || keys.ArrowLeft) ? 1 : 0) - ((keys.KeyD || keys.ArrowRight) ? 1 : 0) - (joy.active ? joy.x : 0);

      const maxSpeed = isStar
        ? KART_TUNING.padBoostSpeed + 6
        : isShroom
          ? KART_TUNING.padBoostSpeed + 4
          : local.boosting
            ? KART_TUNING.boostMaxSpeed
            : KART_TUNING.maxSpeed;
      local.speed += accel * KART_TUNING.accel * dt;
      local.speed *= Math.pow(0.28, dt);
      local.speed = Math.max(-14, Math.min(maxSpeed, local.speed));

      const turnRate = KART_TUNING.turnRate * (local.speed >= 0 ? 1 : -1) * ((admin.iceFloor || activeVariant?.iceFloor) ? 1.32 : 1);
      local.yaw += steer * turnRate * dt;
    }

    if (admin.iceFloor || activeVariant?.iceFloor) {
      const targetVx = Math.sin(local.yaw) * local.speed;
      const targetVz = Math.cos(local.yaw) * local.speed;
      const slipBlend = 1 - Math.exp(-3.4 * dt);
      local.vx += (targetVx - local.vx) * slipBlend;
      local.vz += (targetVz - local.vz) * slipBlend;
      local.x += local.vx * dt;
      local.z += local.vz * dt;
    } else {
      local.vx = Math.sin(local.yaw) * local.speed;
      local.vz = Math.cos(local.yaw) * local.speed;
      local.x += local.vx * dt;
      local.z += local.vz * dt;
    }

    // Launch ramp airtime gravity
    const hoverY = 0.35 + Math.sin(serverTime * 8) * 0.06;
    if (local.y > hoverY + 0.05 || local.kartVy > 0) {
      local.kartVy -= 28 * dt;
      local.y += local.kartVy * dt;
      if (local.y <= hoverY) {
        local.y = hoverY;
        local.kartVy = 0;
        local.speed = Math.min(KART_TUNING.padBoostSpeed, local.speed + 6);
        sfx.boost();
      }
    } else {
      local.y = hoverY;
    }

    const nearest = getNearestKartTrackSample(local.x, local.z);
    const maxOff = KART_TRACK.width / 2 - 1.1;
    if (nearest.dist > maxOff && nearest.dist > 0.001) {
      const dx = local.x - nearest.x;
      const dz = local.z - nearest.z;
      local.x = nearest.x + (dx / nearest.dist) * maxOff;
      local.z = nearest.z + (dz / nearest.dist) * maxOff;
      local.speed *= 0.9;
    }

    // Kart-to-kart bump collisions!
    const kartMinDist = 2.25;
    for (const [id, av] of avatars) {
      if (id === myId || !av.root.visible) continue;
      const dx = local.x - av.root.position.x;
      const dz = local.z - av.root.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.001 && dist < kartMinDist) {
        const push = (kartMinDist - dist) * 0.85;
        const nx = dx / dist;
        const nz = dz / dist;
        local.x += nx * push;
        local.z += nz * push;
        if (!isStar) local.speed *= 0.88;
        const bumpCdKey = `kart_bump_${id}`;
        if (now > (local.pickupCooldowns.get(bumpCdKey) || 0)) {
          local.pickupCooldowns.set(bumpCdKey, now + 320);
          sfx.hit();
          world.spawnBurst((local.x + av.root.position.x) * 0.5, 0.8, (local.z + av.root.position.z) * 0.5, isStar ? 0xfacc15 : 0x38bdf8, 8);
        }
      }
    }

    // Track boost pads
    for (const bp of KART_TRACK.boostPads) {
      const pt = getKartTrackPoint(bp.angle);
      if (Math.hypot(local.x - pt.x, local.z - pt.z) < 4.2) {
        local.speed = KART_TUNING.padBoostSpeed;
        local.boostEnergy = Math.min(1, local.boostEnergy + 0.35);
        sfx.boost();
      }
    }

    // Mario Kart Rainbow ? Item Boxes!
    if (!local.heldItem) {
      const boxCd = activeVariant?.subMode === 'chaos_items' ? 3000 : 6500;
      for (const ib of KART_ITEM_BOXES) {
        const cdKey = `kart_ib_${ib.id}`;
        if (now < (local.pickupCooldowns.get(cdKey) || 0)) continue;
        const pt = getKartTrackPoint(ib.angle);
        const tan = getKartTrackTangent(ib.angle);
        const bx = pt.x + (-tan.z) * ib.lane;
        const bz = pt.z + (tan.x) * ib.lane;
        if (Math.hypot(local.x - bx, local.z - bz) < 2.6) {
          local.pickupCooldowns.set(cdKey, now + boxCd);
          if (activeVariant?.subMode === 'star_frenzy') {
            const frenzyPool = KART_POWERUPS.filter((p) => p.id === 'star' || p.id === 'shell');
            local.heldItem = frenzyPool[Math.floor(Math.random() * frenzyPool.length)] || KART_POWERUPS[0];
          } else {
            local.heldItem = KART_POWERUPS[Math.floor(Math.random() * KART_POWERUPS.length)];
          }
          updateKartItemUI();
          sfx.checkpoint();
          world.spawnBurst(bx, 1.5, bz, 0xfacc15, 16);
          showBanner(`${local.heldItem.icon} GOT ${local.heldItem.name}!`, 1000);
          break;
        }
      }
    }

    // Mario Kart Track Obstacles (Bumpers, Oil Slicks & Launch Ramps)!
    for (const ob of KART_OBSTACLES) {
      const pt = getKartTrackPoint(ob.angle);
      const tan = getKartTrackTangent(ob.angle);
      const ox = pt.x + (-tan.z) * ob.lane;
      const oz = pt.z + (tan.x) * ob.lane;
      const dist = Math.hypot(local.x - ox, local.z - oz);

      if (ob.type === 'ramp' && dist < ob.r && local.y < 1.2) {
        local.kartVy = 14.5;
        local.speed = Math.max(local.speed, KART_TUNING.boostMaxSpeed);
        sfx.bounce();
        world.spawnBurst(ox, 0.8, oz, 0xfacc15, 12);
      } else if (!isStar && ob.type === 'bumper' && dist < ob.r + 0.85 && local.y < 2.0) {
        const nx = dist > 0.01 ? (local.x - ox) / dist : 1;
        const nz = dist > 0.01 ? (local.z - oz) / dist : 0;
        local.x = ox + nx * (ob.r + 0.9);
        local.z = oz + nz * (ob.r + 0.9);
        local.speed *= 0.45;
        const cdKey = `ob_${ob.id}`;
        if (now > (local.pickupCooldowns.get(cdKey) || 0)) {
          local.pickupCooldowns.set(cdKey, now + 450);
          sfx.hit();
          world.spawnBurst(ox, 1.2, oz, 0xf97316, 12);
        }
      } else if (!isStar && ob.type === 'oil' && dist < ob.r && local.y < 0.8 && local.spinoutTimer <= 0) {
        const cdKey = `ob_${ob.id}`;
        if (now > (local.pickupCooldowns.get(cdKey) || 0)) {
          local.pickupCooldowns.set(cdKey, now + 2200);
          local.spinoutTimer = 0.75;
          local.speed *= 0.35;
          sfx.hit();
          showBanner('🛢️ OIL SLICK!', 850);
        }
      }
    }

    // Collectible Hockenheim Turbo Coins!
    for (let i = 0; i < KART_COINS.length; i++) {
      const cdKey = `kart_coin_${i}`;
      if (now < (local.pickupCooldowns.get(cdKey) || 0)) continue;
      const pt = getKartTrackPoint(KART_COINS[i].angle);
      if (Math.hypot(local.x - pt.x, local.z - pt.z) < 3.0) {
        local.pickupCooldowns.set(cdKey, now + 9000);
        local.boostEnergy = Math.min(1, local.boostEnergy + 0.4);
        local.speed = Math.min(KART_TUNING.padBoostSpeed, local.speed + 8);
        sfx.coin();
        world.spawnBurst(pt.x, 1.4, pt.z, 0xfbbf24, 12);
        if (ws && ws.readyState === 1) ws.send(JSON.stringify({ type: 'bonus', pts: 25 }));
      }
    }
  } else if (currentMode === 'parkour') {
    const ringMult = now < local.speedBoostUntil ? 1.3 : 1.0;
    const spd = PARKOUR_TUNING.moveSpeed * (local.boosting ? PARKOUR_TUNING.boostMult : 1.0) * ringMult;
    local.x += ix * spd * dt;
    local.z += iz * spd * dt;
    resolvePlayerCollisions(1.22);
    if (Math.hypot(ix, iz) > 0.1) local.yaw = Math.atan2(ix, iz);

    local.vy -= PARKOUR_TUNING.gravity * gravMult * dt;
    if (gravMult === 0) local.vy *= Math.pow(0.45, dt);
    local.y = Math.min(34, local.y + local.vy * dt);

    let landed = false;
    for (const p of PARKOUR_MAP.platforms) {
      const pos = getPlatformPos(p, serverTime);
      const hw = p.w / 2 + 0.45;
      const hd = p.d / 2 + 0.45;
      if (Math.abs(local.x - pos.x) <= hw && Math.abs(local.z - pos.z) <= hd) {
        if (local.y <= pos.y + 0.35 && local.y >= pos.y - 1.2 && local.vy <= 0) {
          local.y = pos.y;
          local.vy = 0;
          local.grounded = true;
          coyoteTimer = PARKOUR_TUNING.coyoteTime;
          landed = true;
          if (p.moveX) {
            const velX = Math.cos(serverTime * p.speed + (p.phase || 0)) * p.moveX * p.speed;
            local.x += velX * dt;
          }
          break;
        }
      }
    }
    if (!landed) {
      local.grounded = false;
      coyoteTimer = Math.max(0, coyoteTimer - dt);
    }

    for (const jp of PARKOUR_MAP.jumpPads) {
      if (Math.hypot(local.x - jp.x, local.z - jp.z) < jp.r && Math.abs(local.y - (jp.y - 0.8)) < 1.2) {
        local.vy = jp.power;
        local.grounded = false;
        sfx.bounce();
        world.spawnBurst(jp.x, jp.y, jp.z, 0xfacc15, 12);
      }
    }

    // Mid-air Speed Boost Rings!
    for (const ring of PARKOUR_RINGS) {
      const cdKey = `pk_ring_${ring.id}`;
      if (now < (local.pickupCooldowns.get(cdKey) || 0)) continue;
      if (Math.hypot(local.x - ring.x, local.z - ring.z) < 2.8 && Math.abs(local.y + 1 - ring.y) < 2.8) {
        local.pickupCooldowns.set(cdKey, now + 6000);
        local.speedBoostUntil = now + 3500;
        local.boostEnergy = 1.0;
        sfx.coin();
        world.spawnBurst(ring.x, ring.y, ring.z, 0x22d3ee, 14);
        if (ws && ws.readyState === 1) ws.send(JSON.stringify({ type: 'bonus', pts: 35 }));
      }
    }

    const swMult = activeVariant?.sweeperSpeedMult || 1;
    for (const sw of PARKOUR_MAP.sweepers) {
      const angle = serverTime * sw.speed * swMult + (sw.phase || 0);
      const bx = Math.cos(angle);
      const bz = -Math.sin(angle);
      const relX = local.x - sw.x;
      const relZ = local.z - sw.z;
      const proj = relX * bx + relZ * bz;
      const perp = Math.abs(relX * (-bz) + relZ * bx);
      if (Math.abs(proj) < sw.length && perp < 0.85 && Math.abs(local.y + 0.8 - sw.y) < 1.1) {
        local.vy = 9;
        local.x += -bz * 4;
        sfx.hit();
      }
    }

    if (local.y < -10) {
      const cpPlat = PARKOUR_MAP.platforms.find((p) => p.checkpoint === local.checkpoint) || PARKOUR_MAP.platforms[0];
      local.x = cpPlat.x; local.y = cpPlat.y + 1.5; local.z = cpPlat.z;
      local.vx = 0; local.vy = 0; local.vz = 0;
      sfx.hit();
    }
  } else if (currentMode === 'dodgeball') {
    const buffMult = now < local.speedBoostUntil ? 1.35 : 1.0;
    const spd = DODGEBALL_TUNING.moveSpeed * (local.boosting ? DODGEBALL_TUNING.boostMult : 1.0) * buffMult;
    local.x += ix * spd * dt;
    local.z += iz * spd * dt;
    local.y = 0;

    if (!isTouchDevice) {
      raycaster.setFromCamera(mouseNDC, camera);
      const hitPt = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(groundPlane, hitPt)) {
        reticle.position.set(hitPt.x, 0.08, hitPt.z);
        local.yaw = Math.atan2(hitPt.x - local.x, hitPt.z - local.z);
      } else if (Math.hypot(ix, iz) > 0.1) {
        local.yaw = Math.atan2(ix, iz);
      }
    } else if (Math.hypot(ix, iz) > 0.1) {
      local.yaw = Math.atan2(ix, iz);
    }

    resolvePlayerCollisions(1.28);
    resolveBoxCollisions(DODGEBALL_MAP.obstacles, 0, 0.72);
    const dist = Math.hypot(local.x, local.z);
    const rLim = DODGEBALL_MAP.radius - 1.1;
    if (dist > rLim) {
      local.x = (local.x / dist) * rLim;
      local.z = (local.z / dist) * rLim;
    }

    // Power-up pads (Triple-Shot & Speed)!
    for (const pu of DODGEBALL_POWERUPS) {
      const cdKey = `db_pu_${pu.id}`;
      if (now < (local.pickupCooldowns.get(cdKey) || 0)) continue;
      if (Math.hypot(local.x - pu.x, local.z - pu.z) < 2.2) {
        local.pickupCooldowns.set(cdKey, now + 9000);
        sfx.coin();
        world.spawnBurst(pu.x, 1.2, pu.z, pu.color, 16);
        if (pu.type === 'triple') {
          local.tripleShotUntil = now + 7000;
          showBanner('🌟 TRIPLE-SHOT!', 1000);
        } else {
          local.speedBoostUntil = now + 6000;
          showBanner('⚡ HYPER-SPEED!', 1000);
        }
      }
    }

    if (mouseDown) fireBlaster();
  } else if (currentMode === 'hexfall') {
    if (local.eliminated) return;
    const spd = HEXFALL_TUNING.moveSpeed * (local.boosting ? HEXFALL_TUNING.boostMult : 1.0);
    local.x += ix * spd * dt;
    local.z += iz * spd * dt;
    resolvePlayerCollisions(1.24);
    if (Math.hypot(ix, iz) > 0.1) local.yaw = Math.atan2(ix, iz);

    local.vy -= HEXFALL_TUNING.gravity * gravMult * dt;
    if (gravMult === 0) local.vy *= Math.pow(0.45, dt);
    local.y = Math.min(28, local.y + local.vy * dt);

    let landed = false;
    for (const tile of HEX_TILES) {
      const st = hexBroken[tile.id];
      if (st && st.state === 'gone') continue;
      if (Math.hypot(local.x - tile.x, local.z - tile.z) < HEXFALL_TUNING.tileRadius && local.y <= tile.y + 0.35 && local.y >= tile.y - 1.2 && local.vy <= 0) {
        local.y = tile.y;
        local.vy = 0;
        local.grounded = true;
        coyoteTimer = 0.12;
        landed = true;
        break;
      }
    }
    if (!landed) {
      local.grounded = false;
      coyoteTimer = Math.max(0, coyoteTimer - dt);
    }
  } else if (currentMode === 'koth') {
    const spd = KOTH_TUNING.moveSpeed * (local.boosting ? KOTH_TUNING.boostMult : 1.0);
    const lim = KOTH_MAP.halfSize - 0.9;
    const prevY = local.y;

    // Knockback velocity decay
    local.x += (ix * spd + local.vx) * dt;
    local.z += (iz * spd + local.vz) * dt;
    local.vx *= Math.pow(0.06, dt);
    local.vz *= Math.pow(0.06, dt);
    if (Math.hypot(ix, iz) > 0.1) local.yaw = Math.atan2(ix, iz);

    resolvePlayerCollisions(1.28);
    let floorY = resolveBoxCollisions(KOTH_MAP.platforms, prevY, 0.72);
    local.x = Math.max(-lim, Math.min(lim, local.x));
    local.z = Math.max(-lim, Math.min(lim, local.z));

    local.vy -= KOTH_TUNING.gravity * gravMult * dt;
    if (gravMult === 0) local.vy *= Math.pow(0.45, dt);
    local.y = Math.min(28, local.y + local.vy * dt);
    floorY = resolveBoxCollisions(KOTH_MAP.platforms, prevY, 0.72);
    if (local.y <= floorY) {
      local.y = floorY;
      local.vy = 0;
      local.grounded = true;
      coyoteTimer = 0.1;
    } else {
      local.grounded = false;
      coyoteTimer = Math.max(0, coyoteTimer - dt);
    }

    for (const jp of KOTH_MAP.jumpPads) {
      if (Math.hypot(local.x - jp.x, local.z - jp.z) < jp.r && local.y < 1.0) {
        local.vy = jp.power;
        local.grounded = false;
        sfx.bounce();
        world.spawnBurst(jp.x, 0.5, jp.z, 0xfacc15, 10);
      }
    }
  }
}

function lerpAngle(a, b, t) {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}

// --- CAMERA UPDATE ---
const camTarget = new THREE.Vector3();
const camDesired = new THREE.Vector3();

function updateCamera(dt, nowSec) {
  if (phase === 'lobby') {
    camera.position.set(Math.cos(nowSec * 0.25) * 34, 18, Math.sin(nowSec * 0.25) * 34);
    camera.lookAt(0, 2, 0);
    return;
  }

  const camSmooth = 1 - Math.exp(-8 * dt);
  if (currentMode === 'kart') {
    const backX = local.x - Math.sin(local.yaw) * 12.0;
    const backZ = local.z - Math.cos(local.yaw) * 12.0;
    camDesired.set(backX, local.y + 6.0, backZ);
    camTarget.set(local.x + Math.sin(local.yaw) * 7, local.y + 1.5, local.z + Math.cos(local.yaw) * 7);
    camera.position.lerp(camDesired, camSmooth);
    camera.lookAt(camTarget);
    camera.fov += ((local.boosting ? 74 : 62) - camera.fov) * (1 - Math.exp(-6 * dt));
    camera.updateProjectionMatrix();
  } else if (currentMode === 'parkour') {
    camDesired.set(local.x * 0.65, local.y + 9.5, local.z + 14.5);
    camTarget.set(local.x, local.y + 1.5, local.z - 5);
    camera.position.lerp(camDesired, camSmooth);
    camera.lookAt(camTarget);
  } else if (currentMode === 'hexfall' && local.eliminated) {
    camera.position.set(Math.cos(nowSec * 0.3) * 26, 20, Math.sin(nowSec * 0.3) * 26);
    camera.lookAt(0, 6, 0);
  } else {
    camDesired.set(local.x, local.y + 18, local.z + 18);
    camTarget.set(local.x, local.y + 0.5, local.z);
    camera.position.lerp(camDesired, camSmooth);
    camera.lookAt(camTarget);
  }
}

// --- MAIN LOOP (Native 60Hz & 120Hz ProMotion) ---
let prevMs = performance.now();
let fpsFrames = 0;
let fpsLastMs = performance.now();

function animate(nowMs) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, Math.max(0.001, (nowMs - prevMs) / 1000));
  prevMs = nowMs;
  const nowSec = nowMs / 1000;

  // Live FPS readout (60Hz / 120Hz)
  fpsFrames += 1;
  if (nowMs - fpsLastMs >= 600) {
    const fps = Math.round((fpsFrames * 1000) / (nowMs - fpsLastMs));
    if (hudFps) hudFps.textContent = `${fps} FPS`;
    fpsFrames = 0;
    fpsLastMs = nowMs;
  }

  stepLocalPhysics(dt);
  world.update(dt, phase === 'playing' ? serverTime : nowSec, {
    hexBroken,
    activeHill,
    sweeperSpeedMult: activeVariant?.sweeperSpeedMult || 1
  });

  // Disco Party Mode rainbow sky & lighting!
  if (admin.discoMode && scene.background && scene.background.setHSL) {
    const hue = (nowSec * 0.45) % 1;
    scene.background.setHSL(hue, 0.72, 0.24);
    if (scene.fog) scene.fog.color.setHSL(hue, 0.72, 0.24);
    hemiLight.color.setHSL((hue + 0.5) % 1, 0.85, 0.7);
  } else {
    hemiLight.color.setHex(0xffffff);
  }

  const baseScale = admin.sizeMult || 1;
  const isJuggernaut = currentMode === 'tag' && activeVariant?.subMode === 'juggernaut';
  const isGiantKing = currentMode === 'koth' && activeVariant?.subMode === 'giant_king';
  const scaleSmooth = 1 - Math.exp(-9 * dt);
  const myAv = avatars.get(myId);
  if (myAv) {
    myAv.root.position.set(local.x, local.y, local.z);
    myAv.root.rotation.y = local.yaw;
    let myTargetScale = baseScale;
    if (isJuggernaut) myTargetScale *= local.isIt ? 2.15 : 0.68;
    else if (isGiantKing && local.onHill) myTargetScale *= 2.0;
    const ns = myAv.root.scale.x + (myTargetScale - myAv.root.scale.x) * scaleSmooth;
    myAv.root.scale.setScalar(ns);
    myAv.itRing.rotation.z = nowSec * 3;
  }

  // Smooth frame-rate-independent interpolation (works identically at 60Hz & 120Hz)
  const remoteSmooth = 1 - Math.exp(-13 * dt);
  for (const [id, target] of remoteTargets) {
    const av = avatars.get(id);
    if (!av) continue;
    av.root.position.x += (target.x - av.root.position.x) * remoteSmooth;
    av.root.position.y += (target.y - av.root.position.y) * remoteSmooth;
    av.root.position.z += (target.z - av.root.position.z) * remoteSmooth;
    av.root.rotation.y = lerpAngle(av.root.rotation.y, target.yaw, remoteSmooth);
    let rTargetScale = baseScale;
    if (isJuggernaut) rTargetScale *= target.isIt ? 2.15 : 0.68;
    else if (isGiantKing && target.onHill) rTargetScale *= 2.0;
    const ns = av.root.scale.x + (rTargetScale - av.root.scale.x) * scaleSmooth;
    av.root.scale.setScalar(ns);
    av.itRing.rotation.z = nowSec * 3;
  }

  // Send state to server at 60Hz (16ms)
  if ((phase === 'playing' || phase === 'countdown') && ws && ws.readyState === 1 && nowMs - lastStateSend >= 16) {
    lastStateSend = nowMs;
    ws.send(JSON.stringify({
      type: 'state',
      x: local.x,
      y: local.y,
      z: local.z,
      yaw: local.yaw
    }));
  }

  updateCamera(dt, nowSec);
  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

requestAnimationFrame(animate);
