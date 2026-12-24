import './style.css';
import * as THREE from 'three';
import {
  MINIGAMES,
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
} from './game/maps.js';
import { GAME_VARIANTS } from './game/variants.js';
import { createAvatar, SwarmRenderer } from './game/avatars.js';
import { AvatarPreview } from './game/avatarPreview.js';
import { WorldBuilder } from './game/world.js';
import { Minimap } from './game/minimap.js';
import { TAG_TUNING, TAG_PORTALS, TAG_ORBS } from './game/minigames/tag.js';
import { KART_TUNING, KART_COINS, KART_ITEM_BOXES, KART_OBSTACLES } from './game/minigames/kart.js';
import { PARKOUR_TUNING, PARKOUR_RINGS } from './game/minigames/parkour.js';
import { DODGEBALL_TUNING, DODGEBALL_POWERUPS } from './game/minigames/dodgeball.js';
import { HEXFALL_TUNING, generateHexTiles } from './game/minigames/hexfall.js';
import { KOTH_MAP, KOTH_TUNING } from './game/minigames/koth.js';
import { SUMO_MAP, SUMO_TUNING } from './game/minigames/sumo.js';
import { REDLIGHT_MAP, REDLIGHT_TUNING } from './game/minigames/redlight.js';
import { CTF_MAP, CTF_TUNING } from './game/minigames/ctf.js';
import { SOCCER_MAP, SOCCER_TUNING } from './game/minigames/soccer.js';
import { LAVATOWER_MAP, LAVATOWER_TUNING } from './game/minigames/lavatower.js';
import { BOSS_MAP, BOSS_TUNING } from './game/minigames/bossfight.js';
import {
  loadStats,
  recordRoundStats,
  getUnlockedBadges,
  loadTouchPrefs,
  saveTouchPrefs,
  applyTouchPrefs,
  toggleFullscreen,
  getRoomQrUrl
} from './game/extras.js';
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
const lobbyCard = document.querySelector('.lobby-card');
const setupPanel = document.getElementById('setup-panel');
const avatarPreviewStage = document.getElementById('avatar-preview-stage');
const roomPanel = document.getElementById('room-panel');
const playerNameInput = document.getElementById('player-name');
const colorPicker = document.getElementById('color-picker');
const hatPicker = document.getElementById('hat-picker');
const visorPicker = document.getElementById('visor-picker');
const trailPicker = document.getElementById('trail-picker');
const statsBar = document.getElementById('stats-bar');
const roomQrImg = document.getElementById('room-qr-img');
const btnLobbyPlayground = document.getElementById('btn-lobby-playground');
const btnShowLobbyMenu = document.getElementById('btn-show-lobby-menu');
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
const teamsSelect = document.getElementById('teams-select');
let activeVariant = null;
let potatoTimer = null;
let sumoRadius = SUMO_MAP.baseRadius;
let lightState = 'green';
let ctfState = null;
let ballState = null;
let lavaY = LAVATOWER_TUNING.lavaStartY;
let bossState = null;
let teamScores = { red: 0, blue: 0 };
let activeTwist = null;
let lobbyPlaygroundMode = false;
let kartPlace = 1;
let kartMinimapPts = [];
let spectateTargetId = null;
let lastSnapshotPlayers = [];
let cameraShake = 0;
let hitFlashTimeout = null;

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
const admEarthquake = document.getElementById('adm-earthquake');
const admMagnet = document.getElementById('adm-magnet');
const admLava = document.getElementById('adm-lava');
const btnMusic = document.getElementById('btn-music');
const btnFullscreen = document.getElementById('btn-fullscreen');
const btnTouchSettings = document.getElementById('btn-touch-settings');
const touchSettingsMenu = document.getElementById('touch-settings-menu');
const btnLeftHanded = document.getElementById('btn-left-handed');
const bossHpWrap = document.getElementById('boss-hp-wrap');
const bossHpFill = document.getElementById('boss-hp-fill');
const bossHpLabel = document.getElementById('boss-hp-label');
const teamScorePill = document.getElementById('team-score-pill');
const kartPlaceBadge = document.getElementById('kart-place-badge');
const twistBanner = document.getElementById('twist-banner');
const fxSpeedlines = document.getElementById('fx-speedlines');
const fxVignette = document.getElementById('fx-vignette');
const fxTagDanger = document.getElementById('fx-tag-danger');
const tagDangerLayer = document.getElementById('tag-danger-layer');
const redlightBanner = document.getElementById('redlight-banner');
const emoteBar = document.getElementById('emote-bar');
const btnSpectateNext = document.getElementById('btn-spectate-next');
const minimapCanvas = document.getElementById('minimap-canvas');
const minimap = minimapCanvas ? new Minimap(minimapCanvas) : null;
let selectedMode = 'party';

let touchPrefs = loadTouchPrefs();
applyTouchPrefs(touchPrefs);

function renderStatsBar() {
  if (!statsBar) return;
  const s = loadStats();
  const badges = getUnlockedBadges(s);
  statsBar.innerHTML = `
    <span class="stat-pill">🏆 ${s.wins} Wins</span>
    <span class="stat-pill">🎮 ${s.gamesPlayed} Played</span>
    <span class="stat-pill">⭐ Best ${s.bestScore}</span>
    ${badges.slice(0, 3).map((b) => `<span class="stat-badge">${b}</span>`).join('')}
  `;
}
renderStatsBar();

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
  earthquake: false,
  magnet: false,
  floorLava: false,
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
const podiumMvp = document.getElementById('podium-mvp');
const podiumList = document.getElementById('podium-list');
const podiumVoteWrap = document.getElementById('podium-vote-wrap');
const podiumVoteGrid = document.getElementById('podium-vote-grid');
const podiumFooter = document.getElementById('podium-footer');
const podiumActions = document.getElementById('podium-actions');

const touchControls = document.getElementById('touch-controls');
const standardTouchControls = document.getElementById('standard-touch-controls');
const kartTouchControls = document.getElementById('kart-touch-controls');
const touchBtnAction = document.getElementById('touch-btn-action');
const touchBtnBoost = document.getElementById('touch-btn-boost');
const joystickZone = document.getElementById('joystick-zone');
const joystickKnob = document.getElementById('joystick-knob');
const kartBtnLeft = document.getElementById('kart-btn-left');
const kartBtnRight = document.getElementById('kart-btn-right');
const kartBtnGas = document.getElementById('kart-btn-gas');
const kartBtnBrake = document.getElementById('kart-btn-brake');
const kartBtnDrift = document.getElementById('kart-btn-drift');
const kartBtnItem = document.getElementById('kart-btn-item');

// --- CLIENT STATE ---
let selectedColor = COLORS[Math.floor(Math.random() * COLORS.length)];
let selectedHat = 'crown';
let selectedVisor = 'none';
let selectedTrail = 'rainbow';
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
  frozen: false,
  onHill: false,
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
  driftTimer: 0,
  driftDir: 0,
  driftTier: 0,
  pickupCooldowns: new Map()
};

const avatars = new Map();
const swarmMeta = new Map();
const remoteTargets = new Map();
const projectileMeshes = new Map();
const kartHazardMeshes = new Map();

function triggerHitFlash(shakeAmt = 0.45) {
  cameraShake = Math.max(cameraShake, shakeAmt);
  if (fxVignette) {
    fxVignette.classList.add('active');
    clearTimeout(hitFlashTimeout);
    hitFlashTimeout = setTimeout(() => fxVignette.classList.remove('active'), 260);
  }
}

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
    if (kartBtnItem) kartBtnItem.textContent = local.heldItem.icon;
  } else {
    kartItemSlot.classList.add('empty');
    kartItemIcon.textContent = '❓';
    kartItemName.textContent = 'GRAB ? BOX';
    if (kartBtnItem) kartBtnItem.textContent = '❓';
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
let joystickTouchId = null;
let mouseNDC = new THREE.Vector2(0, 0);
let mouseDown = false;
const raycaster = new THREE.Raycaster();
const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

let isTouchDevice = 'ontouchstart' in window
  || navigator.maxTouchPoints > 0
  || Boolean(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

function resetTouchInputs() {
  joystickTouchId = null;
  joy.active = false;
  joy.x = 0;
  joy.y = 0;
  if (joystickKnob) joystickKnob.style.transform = 'translate(0px, 0px)';
  if (isTouchDevice) {
    keys.KeyW = false;
    keys.KeyA = false;
    keys.KeyS = false;
    keys.KeyD = false;
    keys.Space = false;
    keys.ShiftLeft = false;
  }
}

function syncTouchControlsVisibility() {
  if (!touchControls) return;
  const inPlayableRound = phase === 'countdown' || phase === 'playing';
  const inLobbyPlayground = phase === 'lobby' && lobbyPlaygroundMode;
  const shouldShow = isTouchDevice && (inPlayableRound || inLobbyPlayground);
  touchControls.classList.toggle('hidden', !shouldShow);
  if (!shouldShow) {
    resetTouchInputs();
    return;
  }
  const useKartTouch = inPlayableRound && (currentMode === 'kart' || currentMode === 'soccer');
  standardTouchControls?.classList.toggle('hidden', useKartTouch);
  kartTouchControls?.classList.toggle('hidden', !useKartTouch);
}

window.addEventListener('touchstart', () => {
  if (!isTouchDevice) {
    isTouchDevice = true;
    syncTouchControlsVisibility();
  }
}, { passive: true, once: true });

syncTouchControlsVisibility();

// --- THREE.JS SETUP (Stylized High-Polish Graphics + Silky 60Hz/120Hz Performance) ---
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 600);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
let currentPixelRatio = Math.min(window.devicePixelRatio, 1.5);
renderer.setPixelRatio(currentPixelRatio);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.debug.checkShaderErrors = false;
canvasContainer.appendChild(renderer.domElement);

// 3-Point Stylized Lighting (fast & vibrant on laptops + iPads!)
const hemiLight = new THREE.HemisphereLight(0xffffff, 0x334155, 1.05);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xfff7ed, 1.3);
dirLight.position.set(28, 48, 22);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(1024, 1024);
dirLight.shadow.bias = -0.0005;
dirLight.shadow.camera.near = 5;
dirLight.shadow.camera.far = 175;
const d = 58;
dirLight.shadow.camera.left = -d;
dirLight.shadow.camera.right = d;
dirLight.shadow.camera.top = d;
dirLight.shadow.camera.bottom = -d;
scene.add(dirLight);

const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.6);
rimLight.position.set(-28, 24, -30);
scene.add(rimLight);

const reticle = new THREE.Mesh(
  new THREE.RingGeometry(0.55, 0.85, 20),
  new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide })
);
reticle.rotation.x = -Math.PI / 2;
reticle.position.y = 0.08;
reticle.visible = false;
scene.add(reticle);

// Screen-edge Tag Danger Warning Badges (replaces confusing floor arrow!)
const tagDangerBadges = [];
if (tagDangerLayer) {
  for (let i = 0; i < 3; i++) {
    const el = document.createElement('div');
    el.className = 'tag-danger-badge hidden';
    const arrow = document.createElement('span');
    arrow.className = 'tag-danger-arrow';
    arrow.textContent = '▲';
    const text = document.createElement('span');
    text.className = 'tag-danger-text';
    el.append(arrow, text);
    tagDangerLayer.appendChild(el);
    tagDangerBadges.push({ el, arrow, text });
  }
}
const dangerProjVec = new THREE.Vector3();
const dangerCamVec = new THREE.Vector3();
let lastTagDangerActive = false;

function clearTagDangerBadges() {
  for (const b of tagDangerBadges) {
    if (!b.el.classList.contains('hidden')) b.el.classList.add('hidden');
  }
  if (lastTagDangerActive && fxTagDanger) {
    lastTagDangerActive = false;
    fxTagDanger.classList.remove('active');
  }
}

function updateTagDangerBadges() {
  if (phase !== 'playing' || currentMode !== 'tag' || local.isIt || local.eliminated) {
    clearTagDangerBadges();
    return;
  }

  const activeTaggers = [];
  for (const p of lastSnapshotPlayers) {
    if (!p.isIt || p.eliminated || p.id === myId) continue;
    const d = Math.hypot(p.x - local.x, p.z - local.z);
    activeTaggers.push({ p, d });
  }

  if (activeTaggers.length === 0) {
    clearTagDangerBadges();
    return;
  }

  activeTaggers.sort((a, b) => a.d - b.d);

  // Subtle pulsing red screen-edge glow when IT is dangerously close!
  const showProximityGlow = activeTaggers[0].d <= 8.5;
  if (showProximityGlow !== lastTagDangerActive && fxTagDanger) {
    lastTagDangerActive = showProximityGlow;
    fxTagDanger.classList.toggle('active', showProximityGlow);
  }

  const sub = activeVariant?.subMode || 'classic';
  const subLabels = {
    virus: '🦠 IT',
    freeze: '❄️ IT',
    hotpotato: '💣 BOMB',
    vampire: '🧛 IT',
    juggernaut: '👹 IT',
    classic: '⚠️ IT'
  };
  const labelPrefix = subLabels[sub] || subLabels.classic;

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const cx = vw * 0.5;
  const cy = vh * 0.5;
  const padX = Math.min(78, vw * 0.16);
  const padTop = 86;
  const padBottom = 96;

  let badgeIdx = 0;
  for (let i = 0; i < activeTaggers.length && badgeIdx < tagDangerBadges.length; i++) {
    const { p, d } = activeTaggers[i];
    dangerProjVec.set(p.x, (p.y || 0) + 1.6, p.z);
    dangerCamVec.copy(dangerProjVec).applyMatrix4(camera.matrixWorldInverse);
    const behind = dangerCamVec.z > 0;
    dangerProjVec.project(camera);

    let nx = dangerProjVec.x;
    let ny = dangerProjVec.y;
    if (behind) {
      nx = -nx;
      ny = -ny;
    }

    // Only show screen-edge badge when tagger is off-screen (on-screen taggers have tall beacon + overhead hazard marker)
    const onScreen = !behind && Math.abs(nx) < 0.88 && Math.abs(ny) < 0.84;
    if (onScreen) continue;

    const dx = nx * cx;
    const dy = -ny * cy;
    const maxX = Math.max(20, cx - padX);
    const maxY = Math.max(20, dy < 0 ? cy - padTop : cy - padBottom);
    const scale = Math.min(
      maxX / Math.max(Math.abs(dx), 0.001),
      maxY / Math.max(Math.abs(dy), 0.001)
    );
    const sx = cx + dx * scale;
    const sy = cy + dy * scale;
    const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

    const b = tagDangerBadges[badgeIdx++];
    b.el.classList.remove('hidden');
    b.el.dataset.sub = sub;
    b.el.classList.toggle('urgent', d <= 14);
    b.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
    b.arrow.style.transform = `rotate(${angleDeg.toFixed(1)}deg)`;
    b.text.textContent = `${labelPrefix} · ${Math.max(1, Math.round(d))}m`;
  }

  for (let i = badgeIdx; i < tagDangerBadges.length; i++) {
    if (!tagDangerBadges[i].el.classList.contains('hidden')) {
      tagDangerBadges[i].el.classList.add('hidden');
    }
  }
}

const swarmRenderer = new SwarmRenderer(scene, 320);
const world = new WorldBuilder(scene);
world.build('lobby');

// --- CUSTOMIZER UI & LIVE 3D CHARACTER PREVIEW ---
const avatarPreview = avatarPreviewStage ? new AvatarPreview(avatarPreviewStage) : null;

function syncAvatarPreview(bounce = true) {
  if (!avatarPreview) return;
  avatarPreview.setConfig(
    {
      name: playerNameInput.value || 'Cousin',
      color: selectedColor,
      hat: selectedHat,
      visor: selectedVisor,
      trail: selectedTrail
    },
    { bounce }
  );
}

COLORS.forEach((c) => {
  const el = document.createElement('button');
  el.className = `swatch ${c === selectedColor ? 'active' : ''}`;
  el.style.background = c;
  el.addEventListener('click', () => {
    selectedColor = c;
    colorPicker.querySelectorAll('.swatch').forEach((s) => s.classList.remove('active'));
    el.classList.add('active');
    syncAvatarPreview(true);
  });
  colorPicker.appendChild(el);
});

HATS.forEach((h) => {
  const el = document.createElement('button');
  el.className = `hat-chip ${h.id === selectedHat ? 'active' : ''}`;
  el.textContent = h.label;
  el.addEventListener('click', () => {
    selectedHat = h.id;
    hatPicker.querySelectorAll('.hat-chip').forEach((s) => s.classList.remove('active'));
    el.classList.add('active');
    syncAvatarPreview(true);
  });
  hatPicker.appendChild(el);
});

if (visorPicker) {
  VISORS.forEach((v) => {
    const el = document.createElement('button');
    el.className = `hat-chip ${v.id === selectedVisor ? 'active' : ''}`;
    el.textContent = v.label;
    el.addEventListener('click', () => {
      selectedVisor = v.id;
      visorPicker.querySelectorAll('.hat-chip').forEach((s) => s.classList.remove('active'));
      el.classList.add('active');
      syncAvatarPreview(true);
    });
    visorPicker.appendChild(el);
  });
}

if (trailPicker) {
  TRAILS.forEach((t) => {
    const el = document.createElement('button');
    el.className = `hat-chip ${t.id === selectedTrail ? 'active' : ''}`;
    el.textContent = t.label;
    el.addEventListener('click', () => {
      selectedTrail = t.id;
      trailPicker.querySelectorAll('.hat-chip').forEach((s) => s.classList.remove('active'));
      el.classList.add('active');
      syncAvatarPreview(true);
    });
    trailPicker.appendChild(el);
  });
}

const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('room')) {
  roomCodeInput.value = urlParams.get('room').toUpperCase().slice(0, 4);
}
const savedName = localStorage.getItem('cc3d_name');
if (savedName) playerNameInput.value = savedName;

syncAvatarPreview(false);

let namePreviewTimer = null;
playerNameInput.addEventListener('input', () => {
  clearTimeout(namePreviewTimer);
  namePreviewTimer = setTimeout(() => syncAvatarPreview(false), 120);
});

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
      if (av.dispose) av.dispose();
      avatars.delete(id);
      remoteTargets.delete(id);
    }
  }
  swarmMeta.clear();
  swarmRenderer.setMode(currentMode);

  let botIdx = 0;
  for (const p of players) {
    const useSwarm = Boolean(p.isBot && botIdx >= 20);
    if (p.isBot) botIdx += 1;
    if (useSwarm) {
      if (avatars.has(p.id)) {
        const old = avatars.get(p.id);
        scene.remove(old.root);
        if (old.dispose) old.dispose();
        avatars.delete(p.id);
      }
      swarmMeta.set(p.id, { color: p.color || '#38bdf8', team: p.team || null });
    } else if (!avatars.has(p.id)) {
      const av = createAvatar(p);
      av.setMode(currentMode);
      scene.add(av.root);
      avatars.set(p.id, av);
    } else {
      const av = avatars.get(p.id);
      av.setMode(currentMode);
      if (av.setTeam) av.setTeam(p.team || null);
    }
  }
}

function renderLobbyRoom(room) {
  currentRoom = room;
  setupPanel.classList.add('hidden');
  lobbyCard?.classList.remove('setup-mode');
  roomPanel.classList.remove('hidden');
  displayRoomCode.textContent = room.code;
  hudRoomCode.textContent = room.code;
  playerCountEl.textContent = room.players.length;
  if (roomQrImg) {
    const qrUrl = getRoomQrUrl(room.code);
    if (roomQrImg.dataset.code !== room.code) {
      roomQrImg.dataset.code = room.code;
      roomQrImg.src = qrUrl;
    }
  }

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
    currentMode = 'lobby';
    if (world.currentMode !== 'lobby') world.build('lobby');
    syncAvatars(room.players);
    for (const av of avatars.values()) {
      av.root.visible = true;
      av.setMode('default');
      av.setIt(false);
      if (av.setFrozen) av.setFrozen(false);
    }
    if (!lobbyPlaygroundMode) {
      lobbyOverlay.classList.remove('hidden');
      btnShowLobbyMenu?.classList.add('hidden');
    }
    syncTouchControlsVisibility();
    hud.classList.add('hidden');
    podiumOverlay.classList.add('hidden');
    redlightBanner?.classList.add('hidden');
    bossHpWrap?.classList.add('hidden');
    teamScorePill?.classList.add('hidden');
    kartPlaceBadge?.classList.add('hidden');
    twistBanner?.classList.add('hidden');
    btnSpectateNext?.classList.add('hidden');
    reticle.visible = false;
    clearTagDangerBadges();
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
  payload.visor = selectedVisor;
  payload.trail = selectedTrail;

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
    sfx.stopMusic();
    if (phase !== 'lobby' || wasInRoom) {
      lobbyPlaygroundMode = false;
      btnShowLobbyMenu?.classList.add('hidden');
      lobbyOverlay.classList.remove('hidden');
      setupPanel.classList.remove('hidden');
      lobbyCard?.classList.add('setup-mode');
      roomPanel.classList.add('hidden');
      hud.classList.add('hidden');
      podiumOverlay.classList.add('hidden');
      phase = 'lobby';
      syncTouchControlsVisibility();
      showError('Disconnected from room — tap Create or Join to play.');
    }
  };
  ws.onmessage = (e) => handleServerMessage(JSON.parse(e.data));
}

function updateRedlightBanner(state) {
  if (!redlightBanner) return;
  if (currentMode !== 'redlight' || phase === 'lobby' || phase === 'intermission' || phase === 'finished') {
    redlightBanner.classList.add('hidden');
    return;
  }
  redlightBanner.classList.remove('hidden', 'green', 'yellow', 'red');
  if (state === 'green') {
    redlightBanner.classList.add('green');
    redlightBanner.textContent = '🟢 GREEN LIGHT — GO!';
  } else if (state === 'yellow') {
    redlightBanner.classList.add('yellow');
    redlightBanner.textContent = '🟡 WATCH OUT...';
  } else {
    redlightBanner.classList.add('red');
    redlightBanner.textContent = '🔴 RED LIGHT — FREEZE!';
  }
}

function handleServerMessage(msg) {
  if (msg.type === 'error') { showError(msg.message); return; }
  if (msg.type === 'joined') { myId = msg.playerId; renderLobbyRoom(msg.room); return; }
  if (msg.type === 'room_update') { renderLobbyRoom(msg.room); return; }

  if (msg.type === 'vote_update' && podiumVoteGrid) {
    const counts = msg.counts || [0, 0, 0];
    podiumVoteGrid.querySelectorAll('.vote-card').forEach((card, idx) => {
      const badge = card.querySelector('.vote-count');
      if (badge) badge.textContent = `${counts[idx] || 0} votes`;
    });
    return;
  }

  if (msg.type === 'lobby_snap' && phase === 'lobby') {
    for (const a of msg.cp || []) {
      if (a[0] !== myId) {
        remoteTargets.set(a[0], { x: a[1], y: a[2], z: a[3], yaw: a[4], isIt: false, onHill: false, eliminated: false });
      }
    }
    return;
  }

  if (msg.type === 'round_start') {
    lobbyPlaygroundMode = false;
    btnShowLobbyMenu?.classList.add('hidden');
    currentRoom = msg.room;
    currentMode = msg.minigame;
    activeVariant = msg.variant || null;
    potatoTimer = null;
    sumoRadius = SUMO_MAP.baseRadius;
    lightState = 'green';
    ctfState = null;
    ballState = { x: 0, y: SOCCER_TUNING.ballRadius, z: 0, vx: 0, vz: 0 };
    lavaY = LAVATOWER_TUNING.lavaStartY;
    bossState = null;
    teamScores = { red: 0, blue: 0 };
    activeTwist = null;
    kartPlace = 1;
    spectateTargetId = null;
    if (currentMode === 'kart') {
      setActiveKartCircuit(activeVariant?.track || 'hockenheim');
      kartMinimapPts = [];
      for (let i = 0; i < 64; i++) {
        kartMinimapPts.push(getKartTrackPoint((i / 64) * Math.PI * 2));
      }
    }
    phase = 'countdown';
    hexBroken = {};
    activeHill = 0;
    lastLeaderboardKey = '';
    const mg = MINIGAMES[currentMode];

    lobbyOverlay.classList.add('hidden');
    podiumOverlay.classList.add('hidden');
    hud.classList.remove('hidden');
    btnSpectateNext?.classList.add('hidden');
    bossHpWrap?.classList.toggle('hidden', currentMode !== 'bossfight');
    teamScorePill?.classList.toggle('hidden', currentMode !== 'ctf' && currentMode !== 'soccer');
    kartPlaceBadge?.classList.toggle('hidden', currentMode !== 'kart');
    twistBanner?.classList.add('hidden');
    if (teamScorePill) teamScorePill.textContent = '🔴 0 — 0 🔵';

    hudGameIcon.textContent = mg.icon;
    hudGameTitle.textContent = activeVariant ? `${mg.name} — ${activeVariant.name}` : mg.name;
    hudGameSub.textContent = activeVariant ? `${activeVariant.subLabel} · Round ${msg.roundIndex + 1}/${msg.totalRounds}` : `Round ${msg.roundIndex + 1} / ${msg.totalRounds}`;
    hudControlsHint.textContent = mg.hint;
    boostLabel.textContent = mg.boostLabel;
    touchBtnAction.textContent = mg.actionLabel;
    touchBtnBoost.textContent = mg.boostLabel;
    syncTouchControlsVisibility();
    reticle.visible = (currentMode === 'dodgeball' || currentMode === 'bossfight') && !isTouchDevice;
    clearTagDangerBadges();
    updateRedlightBanner('green');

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
    local.onHill = false;
    local.stunTimer = 0;
    local.portalCooldownUntil = 0;
    local.speedBoostUntil = 0;
    local.tripleShotUntil = 0;
    local.heldItem = null;
    local.starUntil = 0;
    local.spinoutTimer = 0;
    local.kartVy = 0;
    local.driftTimer = 0;
    local.driftDir = 0;
    local.driftTier = 0;
    local.pickupCooldowns.clear();
    updateKartItemUI();

    const isHost = currentRoom && currentRoom.hostId === myId;
    btnSwitchGame.classList.toggle('hidden', !isHost);
    btnAdmin.classList.toggle('hidden', !isHost);
    switchGameMenu.classList.add('hidden');
    if (!isHost) adminPanel.classList.add('hidden');
    if (msg.room?.admin) { admin = { ...msg.room.admin }; syncAdminUI(); }
    updateAdminBotCount();

    const idx = Math.max(0, currentRoom.players.findIndex((p) => p.id === myId));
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
    } else if (currentMode === 'sumo') {
      const a = (idx / Math.max(1, total)) * Math.PI * 2;
      const rad = Math.min(14, 7 + (idx % 3) * 2.5);
      local.x = Math.cos(a) * rad;
      local.z = Math.sin(a) * rad;
      local.y = 0.5;
      local.yaw = a + Math.PI;
    } else if (currentMode === 'redlight') {
      local.x = ((idx % 8) - 3.5) * 3.2;
      local.z = REDLIGHT_MAP.startZ - Math.floor(idx / 8) * 2.4;
      local.y = 0;
      local.yaw = Math.PI;
    } else if (currentMode === 'ctf') {
      const meMeta = currentRoom.players.find((p) => p.id === myId);
      const isRed = meMeta?.team ? meMeta.team === 'red' : (idx % 2 === 0);
      local.x = isRed ? -24 : 24;
      local.z = ((Math.floor(idx / 2) % 5) - 2) * 3.5;
      local.y = 0;
      local.yaw = isRed ? Math.PI / 2 : -Math.PI / 2;
    } else if (currentMode === 'soccer') {
      const meMeta = currentRoom.players.find((p) => p.id === myId);
      const isRed = meMeta?.team ? meMeta.team === 'red' : (idx % 2 === 0);
      local.x = isRed ? -22 : 22;
      local.z = ((Math.floor(idx / 2) % 5) - 2) * 4.2;
      local.y = 0.35;
      local.yaw = isRed ? Math.PI / 2 : -Math.PI / 2;
    } else if (currentMode === 'lavatower') {
      const a = (idx / Math.max(1, total)) * Math.PI * 2;
      local.x = Math.cos(a) * 3.5;
      local.z = Math.sin(a) * 3.5;
      local.y = 0.5;
      local.yaw = a;
    } else if (currentMode === 'bossfight') {
      const a = (idx / Math.max(1, total)) * Math.PI * 2;
      local.x = Math.cos(a) * 20;
      local.z = Math.sin(a) * 20;
      local.y = 0;
      local.yaw = a + Math.PI;
    }

    sfx.setMusicUrgent(false);
    sfx.startMusic();
    showBanner(`${mg.icon} ${mg.name.toUpperCase()}!`, 1100);
    sfx.countdown(false);
    setTimeout(() => { if (phase === 'countdown') { showBanner('3', 800); sfx.countdown(false); } }, 800);
    setTimeout(() => { if (phase === 'countdown') { showBanner('2', 800); sfx.countdown(false); } }, 1600);
    setTimeout(() => { if (phase === 'countdown') { showBanner('1', 800); sfx.countdown(false); } }, 2300);
    return;
  }

  if (msg.type === 'phase' && msg.phase === 'playing') {
    phase = 'playing';
    syncTouchControlsVisibility();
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
    if (msg.event === 'goal') {
      sfx.victory();
      triggerHitFlash(0.6);
      world.spawnBurst(msg.x || 0, 3, msg.z || 0, msg.team === 'red' ? 0xef4444 : 0x38bdf8, 32);
      showBanner(`⚽ GOAL!! ${msg.scorerName} SCORES!`, 1800);
      return;
    }
    if (msg.event === 'twist') {
      activeTwist = msg.id || null;
      if (twistBanner) {
        if (msg.id && msg.label) {
          twistBanner.textContent = msg.label;
          twistBanner.classList.remove('hidden');
          sfx.checkpoint();
        } else {
          twistBanner.classList.add('hidden');
        }
      }
      return;
    }
    if (msg.event === 'emote') {
      const av = avatars.get(msg.playerId);
      if (av && av.showEmote) av.showEmote(msg.text);
      sfx.emote();
      return;
    }
    if (msg.event === 'light_change') {
      lightState = msg.state;
      updateRedlightBanner(lightState);
      if (lightState === 'red') sfx.redLight();
      else if (lightState === 'green') sfx.greenLight();
      return;
    }
    if (msg.event === 'rl_elim' || msg.event === 'rl_zap') {
      if (msg.playerId === myId || msg.event === 'rl_zap') {
        local.eliminated = true;
        local.vx = 0;
        local.vz = 0;
        sfx.hit();
        triggerHitFlash(0.85);
        world.spawnBurst(local.x, 1.2, local.z, 0xef4444, 28);
        btnSpectateNext?.classList.remove('hidden');
        showBanner('💀 CAUGHT MOVING ON RED LIGHT — ELIMINATED!', 2000);
      } else {
        world.spawnBurst(msg.x || 0, 1.2, msg.z || 0, 0xef4444, 18);
        showBanner(`🔴 ${msg.name || 'COUSIN'} ELIMINATED!`, 1100);
      }
      return;
    }
    if (msg.event === 'meteor_shower') {
      sfx.earthquake();
      triggerHitFlash(0.75);
      for (const m of msg.meteors || []) {
        world.spawnBurst(m.x, 2.0, m.z, 0xf97316, 18);
        if (Math.hypot(local.x - m.x, local.z - m.z) < 7.5) {
          local.vy = 20;
          local.grounded = false;
        }
      }
      showBanner(`☄️ METEOR SHOWER BY ${msg.fromName}!`, 1400);
      return;
    }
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
    if (msg.timeLeft !== handleServerMessage._lastTime) {
      handleServerMessage._lastTime = msg.timeLeft;
      hudTimer.textContent = msg.timeLeft;
      hudTimer.classList.toggle('urgent', msg.timeLeft <= 10);
      sfx.setMusicUrgent(msg.timeLeft <= 10 && msg.timeLeft > 0);
    }
    if (typeof msg.potatoTimer === 'number') potatoTimer = msg.potatoTimer;
    if (typeof msg.sumoRadius === 'number') sumoRadius = msg.sumoRadius;
    if (msg.ctf) ctfState = msg.ctf;
    if (msg.ball) ballState = msg.ball;
    if (typeof msg.lavaY === 'number') lavaY = msg.lavaY;
    if (msg.boss) {
      bossState = msg.boss;
      if (bossHpFill && bossState.maxHp > 0) {
        const pct = Math.max(0, Math.min(100, (bossState.hp / bossState.maxHp) * 100));
        bossHpFill.style.width = `${pct}%`;
        if (bossHpLabel) bossHpLabel.textContent = `🤖 MEGA-BOT HP: ${bossState.hp} / ${bossState.maxHp}`;
      }
    }
    if (msg.teamScores) {
      teamScores = msg.teamScores;
      if (teamScorePill) {
        const tStr = `🔴 ${teamScores.red} — ${teamScores.blue} 🔵`;
        if (teamScorePill.textContent !== tStr) teamScorePill.textContent = tStr;
      }
    }
    if (msg.lightState && msg.lightState !== lightState) {
      lightState = msg.lightState;
      updateRedlightBanner(lightState);
    }
    if (msg.hexBroken) hexBroken = msg.hexBroken;
    if (typeof msg.activeHill === 'number') activeHill = msg.activeHill;
    if (msg.admin) {
      const admKey = JSON.stringify(msg.admin);
      if (admKey !== handleServerMessage._lastAdmKey) {
        handleServerMessage._lastAdmKey = admKey;
        admin = msg.admin;
        syncAdminUI();
      }
    }

    // Decode compact array snapshot [id, x, y, z, yaw, score, roundScore, flags, lap, checkpoint, teamIdx]
    const decodedPlayers = msg.cp
      ? msg.cp.map((a) => ({
          id: a[0],
          x: a[1],
          y: a[2],
          z: a[3],
          yaw: a[4],
          score: a[5],
          roundScore: a[6],
          isIt: Boolean(a[7] & 1),
          frozen: Boolean(a[7] & 2),
          onHill: Boolean(a[7] & 4),
          eliminated: Boolean(a[7] & 8),
          finished: Boolean(a[7] & 16),
          lap: a[8] || 1,
          checkpoint: a[9] || 0,
          team: a[10] === 1 ? 'red' : (a[10] === 2 ? 'blue' : null)
        }))
      : (msg.players || []);

    lastSnapshotPlayers = decodedPlayers;
    const swarmList = [];
    const tagSub = activeVariant?.subMode || 'classic';

    for (const p of decodedPlayers) {
      const av = avatars.get(p.id);
      if (av) {
        av.setIt(Boolean(p.isIt), tagSub);
        if (av.setFrozen) av.setFrozen(Boolean(p.frozen) || (p.id === myId && local.stunTimer > 0));
        if (av.setTeam && p.team !== av.team) av.setTeam(p.team);
        const hideHost = Boolean(admin.hostInvisible && currentRoom && p.id === currentRoom.hostId && myId !== currentRoom.hostId);
        av.root.visible = !p.eliminated && !hideHost;
      } else if (swarmMeta.has(p.id)) {
        const sm = swarmMeta.get(p.id);
        swarmList.push({
          x: p.x,
          y: p.y,
          z: p.z,
          yaw: p.yaw,
          color: sm.color,
          isIt: p.isIt,
          eliminated: p.eliminated,
          scale: (currentMode === 'tag' && tagSub === 'juggernaut') ? (p.isIt ? 2.15 : 0.68) : (currentMode === 'koth' && tagSub === 'giant_king' && p.onHill ? 2.0 : 1)
        });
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
          btnSpectateNext?.classList.remove('hidden');
          showBanner('💀 ELIMINATED! TAP 👁️ TO SPECTATE!', 2200);
        }
      } else {
        remoteTargets.set(p.id, { x: p.x, y: p.y, z: p.z, yaw: p.yaw, isIt: Boolean(p.isIt), onHill: Boolean(p.onHill), eliminated: Boolean(p.eliminated) });
      }
    }

    swarmRenderer.update(swarmList, admin.sizeMult || 1, performance.now() / 1000);

    const mmNow = performance.now();
    if (minimap && mmNow - (minimap._lastDraw || 0) >= 85) {
      minimap._lastDraw = mmNow;
      const metaMap = new Map((currentRoom?.players || []).map((rp) => [rp.id, rp]));
      const mmPlayers = decodedPlayers.map((p) => {
        const m = metaMap.get(p.id);
        return {
          id: p.id,
          x: p.id === myId ? local.x : p.x,
          z: p.id === myId ? local.z : p.z,
          yaw: p.id === myId ? local.yaw : p.yaw,
          color: m?.color || '#38bdf8',
          isIt: p.isIt,
          frozen: p.frozen,
          eliminated: p.eliminated,
          isBot: Boolean(m?.isBot),
          team: p.team
        };
      });
      minimap.render({
        mode: currentMode,
        players: mmPlayers,
        myId,
        activeHill: KOTH_MAP.hills[activeHill] || activeHill,
        sumoRadius,
        lightState,
        kartPoints: kartMinimapPts
      });
    }

    const activeProjs = new Set();
    if (!handleServerMessage._sharedGeos) {
      handleServerMessage._sharedGeos = {
        proj: new THREE.SphereGeometry(0.48, 10, 10),
        projMats: new Map(),
        bananaGeo: new THREE.ConeGeometry(0.65, 1.0, 6),
        bananaMat: new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xeab308, emissiveIntensity: 0.55 }),
        shellGeo: new THREE.TorusGeometry(0.6, 0.28, 8, 14),
        shellMat: new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x16a34a, emissiveIntensity: 0.95 })
      };
    }
    const sg = handleServerMessage._sharedGeos;
    for (const b of msg.projectiles || []) {
      activeProjs.add(b.id);
      let mesh = projectileMeshes.get(b.id);
      if (!mesh) {
        const colKey = b.color || '#38bdf8';
        let mat = sg.projMats.get(colKey);
        if (!mat) {
          mat = new THREE.MeshStandardMaterial({ color: colKey, emissive: colKey, emissiveIntensity: 0.9 });
          sg.projMats.set(colKey, mat);
        }
        mesh = new THREE.Mesh(sg.proj, mat);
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

    // Sync Mario Kart 3D Banana Peels & Energy Shells (shared GPU geometries!)
    const activeHazards = new Set();
    for (const h of msg.kartHazards || []) {
      activeHazards.add(h.id);
      let mesh = kartHazardMeshes.get(h.id);
      if (!mesh) {
        if (h.type === 'banana') {
          mesh = new THREE.Mesh(sg.bananaGeo, sg.bananaMat);
          mesh.position.y = 0.5;
        } else {
          mesh = new THREE.Mesh(sg.shellGeo, sg.shellMat);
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

    if (mmNow - (handleServerMessage._lastLb || 0) >= 240) {
      handleServerMessage._lastLb = mmNow;
      renderLeaderboard(decodedPlayers);
      if (currentMode === 'kart' && kartPlaceBadge) {
        const sortedKart = [...decodedPlayers].sort((a, b) => (b.lap * 100 + b.score * 0.01) - (a.lap * 100 + a.score * 0.01));
        const pos = Math.max(1, sortedKart.findIndex((p) => p.id === myId) + 1);
        kartPlace = pos;
        const suffix = pos === 1 ? 'ST' : (pos === 2 ? 'ND' : (pos === 3 ? 'RD' : 'TH'));
        kartPlaceBadge.textContent = `${pos}${suffix}`;
        kartPlaceBadge.classList.remove('place-1', 'place-2', 'place-3');
        if (pos <= 3) kartPlaceBadge.classList.add(`place-${pos}`);
      }
    }
    updateHudStatus();
    return;
  }

  if (msg.type === 'round_end') {
    phase = msg.isFinal ? 'finished' : 'intermission';
    syncTouchControlsVisibility();
    sfx.setMusicUrgent(false);
    sfx.victory();
    clearTagDangerBadges();
    reticle.visible = false;
    redlightBanner?.classList.add('hidden');
    bossHpWrap?.classList.add('hidden');
    teamScorePill?.classList.add('hidden');
    kartPlaceBadge?.classList.add('hidden');
    twistBanner?.classList.add('hidden');
    btnSpectateNext?.classList.add('hidden');
    fxSpeedlines?.classList.remove('active');
    lastSpeedLines = false;

    // Record persistent cousin stats & badges!
    const myRow = (msg.standings || []).find((s) => s.id === myId);
    if (myRow) {
      recordRoundStats({ score: myRow.score || 0, won: msg.standings[0]?.id === myId });
      renderStatsBar();
    }

    // Build 3D Interactive Victory Podium Stage behind the overlay!
    world.build('podium');
    swarmRenderer.update([], 1, 0);
    const podiumCoords = [
      { x: 0, y: 3.4, z: 0 },
      { x: -4.2, y: 2.3, z: 0 },
      { x: 4.2, y: 1.5, z: 0 }
    ];
    for (const av of avatars.values()) av.root.visible = false;
    msg.standings.slice(0, 3).forEach((s, idx) => {
      const av = avatars.get(s.id);
      if (av) {
        av.setMode('default');
        av.setIt(false);
        if (av.setFrozen) av.setFrozen(false);
        av.root.visible = true;
        av.root.scale.setScalar(1.15);
        av.root.position.set(podiumCoords[idx].x, podiumCoords[idx].y, podiumCoords[idx].z);
        av.root.rotation.y = 0;
      }
    });

    podiumOverlay.classList.remove('hidden');
    podiumBadge.textContent = msg.isFinal ? '🏆 PARTY CHAMPION 🏆' : 'ROUND COMPLETE';
    podiumTitle.textContent = msg.isFinal
      ? `${msg.standings[0]?.name || 'Winner'} Wins the Party!`
      : `${MINIGAMES[msg.minigame]?.name || 'Round'} Standings`;

    // MVP Badges
    if (podiumMvp) {
      const badges = msg.mvpBadges || [];
      podiumMvp.innerHTML = badges.map((b) => `<span class="mvp-badge">${b}</span>`).join('');
      podiumMvp.classList.toggle('hidden', badges.length === 0);
    }

    const medals = ['🥇', '🥈', '🥉'];
    podiumList.innerHTML = '';
    msg.standings.slice(0, 8).forEach((s, idx) => {
      const row = document.createElement('div');
      row.className = `podium-row rank-${idx + 1}`;
      const teamTag = s.team === 'red' ? '🔴 ' : (s.team === 'blue' ? '🔵 ' : '');
      row.innerHTML = `
        <div class="podium-left">
          <span class="podium-medal">${medals[idx] || `#${idx + 1}`}</span>
          <span class="player-dot" style="background:${s.color}"></span>
          <span>${teamTag}${s.name}</span>
        </div>
        <span class="podium-pts">${s.score} pts</span>
      `;
      podiumList.appendChild(row);
    });

    // Post-Round Map Voting Cards!
    if (podiumVoteWrap && podiumVoteGrid) {
      const opts = msg.voteOptions || [];
      if (!msg.isFinal && opts.length > 0) {
        podiumVoteWrap.classList.remove('hidden');
        podiumVoteGrid.innerHTML = '';
        opts.forEach((opt, idx) => {
          const card = document.createElement('button');
          card.type = 'button';
          card.className = 'vote-card';
          card.innerHTML = `
            <span class="vote-icon">${opt.icon}</span>
            <span class="vote-name">${opt.name}</span>
            <span class="vote-sub">${opt.subLabel}</span>
            <span class="vote-count">0 votes</span>
          `;
          card.addEventListener('click', () => {
            podiumVoteGrid.querySelectorAll('.vote-card').forEach((c) => c.classList.remove('voted'));
            card.classList.add('voted');
            sfx.coin();
            if (ws && ws.readyState === 1) ws.send(JSON.stringify({ type: 'vote_map', idx }));
            // Also pre-fill Host Next-Game dropdowns for 1-tap convenience!
            const nMode = document.getElementById('next-mode-select');
            const nVar = document.getElementById('next-variant-select');
            if (nMode && nVar) {
              nMode.value = opt.minigame;
              populateNextVariantSelect(opt.minigame);
              nVar.value = opt.variantId || 'random';
            }
          });
          podiumVoteGrid.appendChild(card);
        });
      } else {
        podiumVoteWrap.classList.add('hidden');
      }
    }

    const isHost = currentRoom && currentRoom.hostId === myId;
    const podiumHostControls = document.getElementById('podium-host-controls');
    const nextBotSel = document.getElementById('next-bot-select');
    const nextTeamsSel = document.getElementById('next-teams-select');
    if (nextBotSel && currentRoom) nextBotSel.value = String(currentRoom.botCount ?? 6);
    if (nextTeamsSel && currentRoom) nextTeamsSel.value = currentRoom.teamsEnabled ? 'teams' : 'ffa';
    podiumHostControls?.classList.toggle('hidden', !isHost);
    podiumFooter.classList.toggle('hidden', isHost || msg.isFinal);
    podiumActions.classList.toggle('hidden', !msg.isFinal || !isHost);
  }
}

function populateNextVariantSelect(mode) {
  const nVar = document.getElementById('next-variant-select');
  if (!nVar) return;
  nVar.innerHTML = '<option value="random">🎲 Random Map & Mode</option>';
  const list = GAME_VARIANTS[mode];
  if (list && list.length) {
    for (const v of list) {
      const opt = document.createElement('option');
      opt.value = v.id;
      opt.textContent = `${v.name} — ${v.subLabel}`;
      nVar.appendChild(opt);
    }
  }
}
document.getElementById('next-mode-select')?.addEventListener('change', (e) => {
  populateNextVariantSelect(e.target.value);
});
document.getElementById('btn-next-game')?.addEventListener('click', () => {
  if (!ws || ws.readyState !== 1) return;
  const nMode = document.getElementById('next-mode-select')?.value || 'random';
  const nVar = document.getElementById('next-variant-select')?.value || 'random';
  const nBots = Number(document.getElementById('next-bot-select')?.value ?? 6);
  const nTeams = document.getElementById('next-teams-select')?.value === 'teams';
  ws.send(JSON.stringify({
    type: 'next_round',
    mode: nMode,
    variantId: nVar,
    botCount: nBots,
    teamsEnabled: nTeams
  }));
});

let lastHudStatusText = '';
function updateHudStatus() {
  const now = performance.now();
  let txt = '';
  if (currentMode === 'tag') {
    const buff = now < local.speedBoostUntil ? ' ⚡TURBO!' : '';
    const twistMult = activeTwist === 'double_pts' ? 2 : 1;
    let nearestItDist = Infinity;
    if (!local.isIt && !local.frozen && !local.eliminated) {
      for (const p of lastSnapshotPlayers) {
        if (!p.isIt || p.eliminated || p.id === myId) continue;
        const d = Math.hypot(p.x - local.x, p.z - local.z);
        if (d < nearestItDist) nearestItDist = d;
      }
    }
    const baseRate = nearestItDist <= 6.5 ? 30 : (nearestItDist <= 12 ? 25 : 15);
    const ptsLabel = nearestItDist <= 6.5
      ? `🔥 DANGER BONUS +${baseRate * twistMult} PTS/s`
      : (nearestItDist <= 12 ? `⚡ CLOSE CALL +${baseRate * twistMult} PTS/s` : `+${baseRate * twistMult} PTS/s`);
    const sub = activeVariant?.subMode;
    if (local.frozen) txt = '🧊 YOU ARE FROZEN! WAIT FOR A TEAMMATE!';
    else if (sub === 'virus') txt = (local.isIt ? '🦠 INFECT SURVIVORS!' : `🏃 SURVIVE THE HORDE! (${ptsLabel})`) + buff;
    else if (sub === 'freeze') txt = (local.isIt ? '❄️ FREEZE EVERYONE!' : `🏃 DODGE FREEZER · RESCUE TEAMMATES! (${ptsLabel})`) + buff;
    else if (sub === 'vampire') txt = (local.isIt ? '🧛 STEAL 50 PTS ON TAG!' : `🏃 AVOID THE VAMPIRE! (${ptsLabel})`) + buff;
    else if (sub === 'hotpotato' && potatoTimer !== null) txt = (local.isIt ? `💣 PASS THE BOMB! (${potatoTimer}s)` : `💣 STAY SAFE (${ptsLabel}) · BOMB: ${potatoTimer}s`) + buff;
    else txt = (local.isIt ? '🔥 YOU ARE IT! TAG SOMEONE!' : `🏃 STAY UNTAGGED! (${ptsLabel})`) + buff;
  } else if (currentMode === 'kart') {
    const driftTxt = local.driftTier > 0 ? [' ', ' · 💙 DRIFT!', ' · 🧡 SUPER DRIFT!', ' · 💜 ULTRA DRIFT!'][local.driftTier] : '';
    txt = local.finished ? '🏆 FINISHED!' : `🏁 LAP ${local.lap} / ${MINIGAMES.kart.laps}${driftTxt}`;
  } else if (currentMode === 'parkour') {
    txt = local.finished ? '👑 REACHED THE CROWN!' : `🚩 CHECKPOINT ${local.checkpoint} / 3`;
  } else if (currentMode === 'dodgeball') {
    const buff = now < local.tripleShotUntil ? ' 🌟 TRIPLE-SHOT ACTIVE!' : (now < local.speedBoostUntil ? ' ⚡ HYPER-SPEED!' : '');
    txt = '💥 BLAST COUSINS!' + buff;
  } else if (currentMode === 'hexfall') {
    txt = local.eliminated ? '💀 ELIMINATED — SPECTATING' : '⬡ KEEP MOVING — TILES DROP BEHIND YOU!';
  } else if (currentMode === 'koth') {
    const hill = KOTH_MAP.hills[activeHill] || KOTH_MAP.hills[0];
    txt = `👑 HOLD ${hill.name.toUpperCase()}! (E / CLICK TO PULSE)`;
  } else if (currentMode === 'sumo') {
    txt = local.eliminated ? '💀 KNOCKED OUT — SPECTATING' : `🥋 RING: ${Math.round(sumoRadius)}m · E / CLICK SUMO SLAM!`;
  } else if (currentMode === 'redlight') {
    txt = local.finished ? '🏆 CROSSED THE FINISH LINE!' : `🚦 CHECKPOINT ${local.checkpoint} / 3 · FREEZE ON RED!`;
  } else if (currentMode === 'ctf') {
    const carrying = ctfState && (ctfState.red?.carrierId === myId || ctfState.blue?.carrierId === myId);
    txt = carrying ? '🚩 YOU HAVE THE FLAG! RUN BACK TO YOUR BASE!' : '🚩 STEAL ENEMY FLAG & RETURN TO BASE!';
  } else if (currentMode === 'soccer') {
    txt = `⚽ ROCKET SOCCER · RED ${teamScores.red} - ${teamScores.blue} BLUE · RAM THE BALL!`;
  } else if (currentMode === 'lavatower') {
    txt = local.eliminated ? '🌋 MELTED — SPECTATING' : `🌋 CLIMB HIGHER! LAVA AT ${Math.max(0, Math.round(lavaY))}m`;
  } else if (currentMode === 'bossfight') {
    const hpPct = bossState ? Math.max(0, Math.round((bossState.hp / Math.max(1, bossState.maxHp)) * 100)) : 100;
    const buff = now < local.tripleShotUntil ? ' 🌟 TRIPLE-SHOT!' : '';
    txt = (bossState && bossState.hp <= 0) ? '🏆 MEGA-BOT DEFEATED!' : `🎯 BLAST MEGA-BOT (${hpPct}% HP) · DODGE LASERS!${buff}`;
  }
  if (txt !== lastHudStatusText) {
    lastHudStatusText = txt;
    hudStatus.textContent = txt;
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
  admEarthquake?.classList.toggle('active', Boolean(admin.earthquake));
  admMagnet?.classList.toggle('active', Boolean(admin.magnet));
  admLava?.classList.toggle('active', Boolean(admin.floorLava));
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
  [admInvis, 'hostInvisible'],
  [admEarthquake, 'earthquake'],
  [admMagnet, 'magnet'],
  [admLava, 'floorLava']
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
      ws.send(JSON.stringify({
        type: 'start',
        mode: selectedMode,
        botCount: Number(botCountSelect.value),
        teamsEnabled: teamsSelect ? teamsSelect.value === 'teams' : false
      }));
    }
  });
});

document.getElementById('btn-start-game').addEventListener('click', () => {
  if (!ws || ws.readyState !== 1) {
    showError('Reconnecting... please create or rejoin the room.');
    setupPanel.classList.remove('hidden');
    lobbyCard?.classList.add('setup-mode');
    roomPanel.classList.add('hidden');
    return;
  }
  ws.send(JSON.stringify({
    type: 'start',
    mode: selectedMode,
    variantId: variantSelect ? variantSelect.value : 'random',
    botCount: Number(botCountSelect.value),
    teamsEnabled: teamsSelect ? teamsSelect.value === 'teams' : false
  }));
});

document.getElementById('btn-play-again').addEventListener('click', () => {
  if (!ws || ws.readyState !== 1) return;
  ws.send(JSON.stringify({
    type: 'start',
    mode: selectedMode,
    variantId: variantSelect ? variantSelect.value : 'random',
    botCount: Number(botCountSelect.value),
    teamsEnabled: teamsSelect ? teamsSelect.value === 'teams' : false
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
  lobbyCard?.classList.add('setup-mode');
  roomPanel.classList.add('hidden');
});

document.getElementById('btn-mute').addEventListener('click', () => {
  const muted = sfx.toggleMute();
  document.getElementById('btn-mute').textContent = muted ? '🔇' : '🔊';
});

btnMusic?.addEventListener('click', () => {
  const mMuted = sfx.toggleMusic();
  btnMusic.textContent = mMuted ? '🔕' : '🎵';
});

btnFullscreen?.addEventListener('click', () => {
  toggleFullscreen();
});

function syncTouchSettingsUI() {
  if (!touchSettingsMenu) return;
  touchSettingsMenu.querySelectorAll('[data-tscale]').forEach((b) => {
    b.classList.toggle('active', Math.abs(Number(b.dataset.tscale) - (touchPrefs.scale || 1)) < 0.05);
  });
  if (btnLeftHanded) {
    btnLeftHanded.classList.toggle('active', Boolean(touchPrefs.leftHanded));
    btnLeftHanded.textContent = touchPrefs.leftHanded ? 'ON' : 'OFF';
  }
}
syncTouchSettingsUI();

btnTouchSettings?.addEventListener('click', () => {
  touchSettingsMenu?.classList.toggle('hidden');
  syncTouchSettingsUI();
});

touchSettingsMenu?.querySelectorAll('[data-tscale]').forEach((btn) => {
  btn.addEventListener('click', () => {
    touchPrefs.scale = Number(btn.dataset.tscale) || 1;
    saveTouchPrefs(touchPrefs);
    applyTouchPrefs(touchPrefs);
    syncTouchSettingsUI();
  });
});

btnLeftHanded?.addEventListener('click', () => {
  touchPrefs.leftHanded = !touchPrefs.leftHanded;
  saveTouchPrefs(touchPrefs);
  applyTouchPrefs(touchPrefs);
  syncTouchSettingsUI();
});

btnLobbyPlayground?.addEventListener('click', () => {
  lobbyPlaygroundMode = true;
  lobbyOverlay.classList.add('hidden');
  btnShowLobbyMenu?.classList.remove('hidden');
  touchBtnAction.textContent = 'JUMP';
  touchBtnBoost.textContent = 'BOOST';
  syncTouchControlsVisibility();
  showBanner('🏃 3D LOBBY PLAYGROUND! RUN AROUND WHILE WAITING!', 1800);
});

btnShowLobbyMenu?.addEventListener('click', () => {
  lobbyPlaygroundMode = false;
  btnShowLobbyMenu?.classList.add('hidden');
  if (phase === 'lobby') {
    lobbyOverlay.classList.remove('hidden');
  }
  syncTouchControlsVisibility();
});

emoteBar?.querySelectorAll('.emote-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const text = btn.dataset.emote || '🔥';
    const myAv = avatars.get(myId);
    if (myAv && myAv.showEmote) myAv.showEmote(text);
    sfx.emote();
    if (ws && ws.readyState === 1) ws.send(JSON.stringify({ type: 'emote', text }));
  });
});

btnSpectateNext?.addEventListener('click', () => {
  const alive = lastSnapshotPlayers.filter((p) => !p.eliminated && p.id !== myId && avatars.has(p.id));
  if (!alive.length) return;
  const curIdx = alive.findIndex((p) => p.id === spectateTargetId);
  const next = alive[(curIdx + 1) % alive.length];
  spectateTargetId = next.id;
  const meta = currentRoom?.players?.find((rp) => rp.id === next.id);
  showBanner(`👁️ SPECTATING ${meta?.name || 'SURVIVOR'}`, 1000);
});

// --- INPUT LISTENERS ---
window.addEventListener('keydown', (e) => {
  if (document.activeElement?.tagName === 'INPUT') return;
  keys[e.code] = true;
  if (phase === 'lobby' && lobbyPlaygroundMode) {
    if (e.code === 'Space') { e.preventDefault(); tryJump(); }
    return;
  }
  if (phase !== 'playing') return;
  if (e.code === 'Space') {
    e.preventDefault();
    if (currentMode === 'dodgeball' || currentMode === 'bossfight') fireBlaster();
    else if (currentMode === 'tag' || currentMode === 'parkour' || currentMode === 'hexfall' || currentMode === 'koth' || currentMode === 'sumo' || currentMode === 'redlight' || currentMode === 'ctf' || currentMode === 'lavatower') tryJump();
  }
  if (e.code === 'KeyE') {
    if (currentMode === 'koth' || currentMode === 'sumo') triggerPulse();
    else if (currentMode === 'kart') useKartItem();
    else if (currentMode === 'bossfight') tryJump();
  }
});

window.addEventListener('keyup', (e) => { keys[e.code] = false; });

window.addEventListener('mousemove', (e) => {
  mouseNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouseNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
});

window.addEventListener('mousedown', (e) => {
  if (e.button !== 0 || phase !== 'playing') return;
  if (e.target.closest('.overlay') || e.target.closest('.hud-pill') || e.target.closest('.switch-game-menu') || e.target.closest('.kart-item-slot') || e.target.closest('.admin-panel') || e.target.closest('.emote-bar') || e.target.closest('.spectate-btn') || e.target.closest('.touch-settings-menu')) return;
  mouseDown = true;
  if (currentMode === 'dodgeball' || currentMode === 'bossfight') fireBlaster();
  else if (currentMode === 'koth' || currentMode === 'sumo') triggerPulse();
  else if (currentMode === 'kart') useKartItem();
});

window.addEventListener('mouseup', () => { mouseDown = false; });

// Multi-touch joystick & buttons (iPad / tablet / phone friendly)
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
  if (phase === 'lobby' && lobbyPlaygroundMode) { tryJump(); return; }
  if (phase !== 'playing') return;
  if (currentMode === 'dodgeball' || currentMode === 'bossfight') { aimAtNearestIfTouch(); fireBlaster(); }
  else if (currentMode === 'kart' || currentMode === 'soccer') keys.Space = true;
  else if (currentMode === 'koth' || currentMode === 'sumo') triggerPulse();
  else tryJump();
}, { passive: false });
touchBtnAction.addEventListener('touchend', () => { keys.Space = false; });
touchBtnAction.addEventListener('touchcancel', () => { keys.Space = false; });

touchBtnBoost.addEventListener('touchstart', (e) => {
  e.preventDefault();
  if (currentMode === 'koth' || currentMode === 'bossfight') { tryJump(); return; }
  keys.ShiftLeft = true;
}, { passive: false });
touchBtnBoost.addEventListener('touchend', () => { keys.ShiftLeft = false; });
touchBtnBoost.addEventListener('touchcancel', () => { keys.ShiftLeft = false; });

function bindKartHold(el, keyCode) {
  if (!el) return;
  el.addEventListener('touchstart', (e) => { e.preventDefault(); keys[keyCode] = true; }, { passive: false });
  el.addEventListener('touchend', (e) => { e.preventDefault(); keys[keyCode] = false; }, { passive: false });
  el.addEventListener('touchcancel', () => { keys[keyCode] = false; });
}
bindKartHold(kartBtnLeft, 'KeyA');
bindKartHold(kartBtnRight, 'KeyD');
bindKartHold(kartBtnGas, 'KeyW');
bindKartHold(kartBtnBrake, 'KeyS');
bindKartHold(kartBtnDrift, 'ShiftLeft');
kartBtnItem?.addEventListener('touchstart', (e) => { e.preventDefault(); useKartItem(); }, { passive: false });
kartBtnItem?.addEventListener('click', useKartItem);

function aimAtNearestIfTouch() {
  if (!isTouchDevice) return;
  if (currentMode === 'bossfight' && bossState) {
    local.yaw = Math.atan2(bossState.x - local.x, bossState.z - local.z);
    return;
  }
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
          : currentMode === 'sumo'
            ? SUMO_TUNING.jumpVelocity
            : currentMode === 'redlight'
              ? REDLIGHT_TUNING.jumpVelocity
              : currentMode === 'ctf'
                ? CTF_TUNING.jumpVelocity
                : currentMode === 'lavatower'
                  ? LAVATOWER_TUNING.jumpVelocity
                  : currentMode === 'bossfight'
                    ? BOSS_TUNING.jumpVelocity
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
  const cd = currentMode === 'sumo' ? SUMO_TUNING.pulseCooldownMs : KOTH_TUNING.pulseCooldownMs;
  if (now - local.lastPulseMs < cd || !ws || ws.readyState !== 1) return;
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

let lastBoostPct = -1;
function updateBoost(dt) {
  if (admin.infBoost) {
    local.boostEnergy = 1.0;
    const wantBoost = (keys.ShiftLeft || keys.ShiftRight || ((currentMode === 'kart' || currentMode === 'soccer') && keys.Space));
    if (wantBoost && !local.boosting) sfx.boost();
    local.boosting = wantBoost;
    if (lastBoostPct !== 100) {
      lastBoostPct = 100;
      boostFill.style.transform = 'scaleX(1)';
    }
    return;
  }
  const wantBoost = (keys.ShiftLeft || keys.ShiftRight || ((currentMode === 'kart' || currentMode === 'soccer') && keys.Space));
  if (wantBoost && local.boostEnergy > 0.05) {
    if (!local.boosting) sfx.boost();
    local.boosting = true;
    local.boostEnergy = Math.max(0, local.boostEnergy - dt * 0.65);
  } else {
    local.boosting = false;
    local.boostEnergy = Math.min(1, local.boostEnergy + dt * 0.28);
  }
  const pct = Math.round(local.boostEnergy * 100);
  if (pct !== lastBoostPct) {
    lastBoostPct = pct;
    boostFill.style.transform = `scaleX(${pct / 100})`;
  }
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
  const isLobbyPlay = phase === 'lobby' && lobbyPlaygroundMode;
  if (phase !== 'playing' && !isLobbyPlay) return;
  if (local.frozen) return;
  const variantSpeed = activeVariant?.speedMult || 1;
  const variantGrav = activeVariant?.gravityMult ?? 1;
  const twistSpeed = activeTwist === 'speed_surge' ? 1.32 : 1;
  const twistGrav = activeTwist === 'low_grav' ? 0.42 : 1;
  const dt = Math.min(0.12, rawDt * (admin.speedMult || 1) * variantSpeed * twistSpeed);
  const gravMult = (admin.gravityMult ?? 1) * variantGrav * twistGrav;
  if (local.stunTimer > 0) { local.stunTimer -= dt; return; }

  const now = performance.now();
  updateBoost(rawDt);
  const { ix, iz } = getMoveInput(rawDt);

  if (currentMode === 'tag' || isLobbyPlay) {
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

      // Mario Kart Drift & Mini-Turbo (Hold Shift while steering!)
      const wantDrift = Boolean(keys.ShiftLeft || keys.ShiftRight);
      if (wantDrift && local.speed > 14 && Math.abs(steer) > 0.15) {
        if (local.driftDir === 0) local.driftDir = Math.sign(steer);
        local.driftTimer += dt;
        const prevTier = local.driftTier;
        if (local.driftTimer >= 2.0) local.driftTier = 3;
        else if (local.driftTimer >= 1.2) local.driftTier = 2;
        else if (local.driftTimer >= 0.5) local.driftTier = 1;
        if (local.driftTier > prevTier) {
          sfx.driftSpark(local.driftTier);
          const sparkColors = [0x38bdf8, 0x38bdf8, 0xf97316, 0xc084fc];
          world.spawnBurst(local.x, 0.5, local.z, sparkColors[local.driftTier], 10);
        }
      } else {
        if (local.driftTier > 0) {
          const boostBonus = [0, 8, 13, 19][local.driftTier];
          const boostDur = [0, 900, 1500, 2200][local.driftTier];
          local.speed = Math.min(KART_TUNING.padBoostSpeed + 7, local.speed + boostBonus);
          local.speedBoostUntil = Math.max(local.speedBoostUntil, now + boostDur);
          local.boostEnergy = Math.min(1, local.boostEnergy + 0.25 * local.driftTier);
          sfx.boost();
          const tierNames = ['', '💙 MINI-TURBO!', '🧡 SUPER MINI-TURBO!', '💜 ULTRA MINI-TURBO!!'];
          showBanner(tierNames[local.driftTier], 900);
        }
        local.driftTimer = 0;
        local.driftDir = 0;
        local.driftTier = 0;
      }

      const maxSpeed = (isStar
        ? KART_TUNING.padBoostSpeed + 6
        : isShroom
          ? KART_TUNING.padBoostSpeed + 4
          : local.boosting
            ? KART_TUNING.boostMaxSpeed
            : KART_TUNING.maxSpeed);

      // Slipstream / Drafting behind another kart!
      let drafting = false;
      if (local.speed > 14) {
        const fwdX = Math.sin(local.yaw);
        const fwdZ = Math.cos(local.yaw);
        for (const [id, av] of avatars) {
          if (id === myId || !av.root.visible) continue;
          const dx = av.root.position.x - local.x;
          const dz = av.root.position.z - local.z;
          const fwdDist = dx * fwdX + dz * fwdZ;
          const sideDist = Math.abs(dx * (-fwdZ) + dz * fwdX);
          if (fwdDist > 2.5 && fwdDist < 14 && sideDist < 2.4) {
            drafting = true;
            break;
          }
        }
      }
      const effMaxSpeed = drafting ? maxSpeed + 5.5 : maxSpeed;
      local.speed += (accel * KART_TUNING.accel + (drafting ? 18 : 0)) * dt;
      local.speed *= Math.pow(0.28, dt);
      local.speed = Math.max(-14, Math.min(effMaxSpeed, local.speed));
      if (drafting && Math.random() < dt * 16) {
        world.spawnTrailSpark(local.x, local.y + 0.5, local.z, 0x38bdf8);
      }

      const driftTurnBonus = local.driftDir !== 0 ? 1.28 : 1;
      const turnRate = KART_TUNING.turnRate * (local.speed >= 0 ? 1 : -1) * ((admin.iceFloor || activeVariant?.iceFloor) ? 1.32 : 1) * driftTurnBonus;
      local.yaw += steer * turnRate * dt;
    }

    if (admin.iceFloor || activeVariant?.iceFloor || local.driftDir !== 0) {
      const targetVx = Math.sin(local.yaw) * local.speed;
      const targetVz = Math.cos(local.yaw) * local.speed;
      const slipBlend = 1 - Math.exp(-(local.driftDir !== 0 ? 5.2 : 3.4) * dt);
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
            const totalRacers = Math.max(2, lastSnapshotPlayers.length);
            const r = Math.random();
            let pickId = 'mushroom';
            if (kartPlace === 1) {
              pickId = r < 0.65 ? 'banana' : 'shell';
            } else if (kartPlace >= Math.ceil(totalRacers / 2)) {
              pickId = r < 0.55 ? 'star' : (r < 0.90 ? 'mushroom' : 'shell');
            } else {
              pickId = r < 0.35 ? 'mushroom' : (r < 0.65 ? 'shell' : (r < 0.85 ? 'banana' : 'star'));
            }
            local.heldItem = KART_POWERUPS.find((p) => p.id === pickId) || KART_POWERUPS[0];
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
  } else if (currentMode === 'sumo') {
    if (local.eliminated) return;
    const orbBoost = now < local.speedBoostUntil ? 1.35 : 1.0;
    const spd = SUMO_TUNING.moveSpeed * (local.boosting ? SUMO_TUNING.boostMult : 1.0) * orbBoost;
    local.x += (ix * spd + local.vx) * dt;
    local.z += (iz * spd + local.vz) * dt;
    local.vx *= Math.pow(0.08, dt);
    local.vz *= Math.pow(0.08, dt);
    if (Math.hypot(ix, iz) > 0.1) local.yaw = Math.atan2(ix, iz);

    // Extra bouncy Sumo player-to-player collisions!
    for (const [id, av] of avatars) {
      if (id === myId || !av.root.visible) continue;
      const dx = local.x - av.root.position.x;
      const dz = local.z - av.root.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.001 && dist < 1.55 && Math.abs(local.y - av.root.position.y) < 1.8) {
        const nx = dx / dist;
        const nz = dz / dist;
        local.x += nx * (1.55 - dist);
        local.z += nz * (1.55 - dist);
        local.vx += nx * 12;
        local.vz += nz * 12;
        sfx.sumoBump();
      }
    }

    // Power-up orbs on Sumo ring
    for (const orb of SUMO_MAP.orbs) {
      const cdKey = `sumo_orb_${orb.id}`;
      if (now > (local.pickupCooldowns.get(cdKey) || 0) && Math.hypot(local.x - orb.x, local.z - orb.z) < 2.2) {
        local.pickupCooldowns.set(cdKey, now + 9000);
        local.speedBoostUntil = now + 4500;
        local.boostEnergy = 1.0;
        sfx.coin();
        world.spawnBurst(orb.x, 1.0, orb.z, orb.type === 'heavy' ? 0xf97316 : 0x38bdf8, 16);
        showBanner(orb.type === 'heavy' ? '🥋 HEAVYWEIGHT POWER!' : '⚡ SUMO TURBO!', 900);
      }
    }

    local.vy -= SUMO_TUNING.gravity * gravMult * dt;
    if (gravMult === 0) local.vy *= Math.pow(0.45, dt);
    local.y = Math.min(28, local.y + local.vy * dt);

    const onRing = Math.hypot(local.x, local.z) <= sumoRadius + 0.55;
    if (onRing && local.y <= 0 && local.y >= -1.2 && local.vy <= 0) {
      local.y = 0;
      local.vy = 0;
      local.grounded = true;
      coyoteTimer = 0.12;
    } else {
      local.grounded = false;
      coyoteTimer = Math.max(0, coyoteTimer - dt);
    }
  } else if (currentMode === 'redlight') {
    if (local.eliminated) return;
    const spd = REDLIGHT_TUNING.moveSpeed * (local.boosting ? REDLIGHT_TUNING.boostMult : 1.0);
    const prevY = local.y;
    local.x += ix * spd * dt;
    local.z += iz * spd * dt;
    if (Math.hypot(ix, iz) > 0.1) local.yaw = Math.atan2(ix, iz);

    local.x = Math.max(-REDLIGHT_MAP.width / 2 + 1, Math.min(REDLIGHT_MAP.width / 2 - 1, local.x));
    local.z = Math.max(REDLIGHT_MAP.finishZ - 4, Math.min(REDLIGHT_MAP.startZ + 4, local.z));

    // Cover block collisions
    let floorY = resolveBoxCollisions(
      REDLIGHT_MAP.obstacles.map((o) => ({ x: o.x, y: o.h / 2, z: o.z, w: o.w, h: o.h, d: o.d })),
      prevY,
      0.7
    );
    local.vy -= REDLIGHT_TUNING.gravity * gravMult * dt;
    if (gravMult === 0) local.vy *= Math.pow(0.45, dt);
    local.y = Math.min(22, local.y + local.vy * dt);
    if (local.y <= floorY) {
      local.y = floorY;
      local.vy = 0;
      local.grounded = true;
      coyoteTimer = 0.1;
    } else {
      local.grounded = false;
      coyoteTimer = Math.max(0, coyoteTimer - dt);
    }
  } else if (currentMode === 'ctf') {
    const carrying = ctfState && (ctfState.red?.carrierId === myId || ctfState.blue?.carrierId === myId);
    const spd = CTF_TUNING.moveSpeed * (local.boosting ? CTF_TUNING.boostMult : 1.0) * (carrying ? CTF_TUNING.carrierSpeedMult : 1.0);
    const prevY = local.y;
    local.x += ix * spd * dt;
    local.z += iz * spd * dt;
    if (Math.hypot(ix, iz) > 0.1) local.yaw = Math.atan2(ix, iz);
    resolvePlayerCollisions(1.26);
    let floorY = resolveBoxCollisions(CTF_MAP.obstacles, prevY, 0.72);
    local.x = Math.max(-CTF_MAP.halfX + 1, Math.min(CTF_MAP.halfX - 1, local.x));
    local.z = Math.max(-CTF_MAP.halfZ + 1, Math.min(CTF_MAP.halfZ - 1, local.z));

    local.vy -= CTF_TUNING.gravity * gravMult * dt;
    if (gravMult === 0) local.vy *= Math.pow(0.45, dt);
    local.y = Math.min(26, local.y + local.vy * dt);
    floorY = resolveBoxCollisions(CTF_MAP.obstacles, prevY, 0.72);
    if (local.y <= floorY) {
      local.y = floorY;
      local.vy = 0;
      local.grounded = true;
      coyoteTimer = 0.1;
    } else {
      local.grounded = false;
      coyoteTimer = Math.max(0, coyoteTimer - dt);
    }
    for (const jp of CTF_MAP.jumpPads) {
      if (Math.hypot(local.x - jp.x, local.z - jp.z) < jp.r && local.y < 1.0) {
        local.vy = jp.power;
        local.grounded = false;
        sfx.bounce();
        world.spawnBurst(jp.x, 0.5, jp.z, 0xfacc15, 10);
      }
    }
  } else if (currentMode === 'soccer') {
    const accel = (keys.KeyW || keys.ArrowUp || (joy.active && joy.y < -0.2)) ? 1 : ((keys.KeyS || keys.ArrowDown || (joy.active && joy.y > 0.2)) ? -0.65 : 0);
    const steer = ((keys.KeyA || keys.ArrowLeft) ? 1 : 0) - ((keys.KeyD || keys.ArrowRight) ? 1 : 0) - (joy.active ? joy.x : 0);
    const maxSpeed = local.boosting ? SOCCER_TUNING.boostMaxSpeed : SOCCER_TUNING.maxSpeed;
    local.speed += accel * SOCCER_TUNING.accel * dt;
    local.speed *= Math.pow(0.24, dt);
    local.speed = Math.max(-14, Math.min(maxSpeed, local.speed));
    local.yaw += steer * SOCCER_TUNING.turnRate * (local.speed >= 0 ? 1 : -1) * dt;
    local.vx = Math.sin(local.yaw) * local.speed;
    local.vz = Math.cos(local.yaw) * local.speed;
    local.x = Math.max(-SOCCER_MAP.halfX + 1.4, Math.min(SOCCER_MAP.halfX - 1.4, local.x + local.vx * dt));
    local.z = Math.max(-SOCCER_MAP.halfZ + 1.4, Math.min(SOCCER_MAP.halfZ - 1.4, local.z + local.vz * dt));
    local.y = 0.35 + Math.sin(serverTime * 8) * 0.05;
    for (const bp of SOCCER_MAP.boostPads) {
      if (Math.hypot(local.x - bp.x, local.z - bp.z) < 2.6) {
        local.boostEnergy = Math.min(1, local.boostEnergy + 0.45);
        local.speed = Math.min(SOCCER_TUNING.boostMaxSpeed + 5, local.speed + 9);
        sfx.boost();
      }
    }
  } else if (currentMode === 'lavatower') {
    if (local.eliminated) return;
    const spd = LAVATOWER_TUNING.moveSpeed * (local.boosting ? LAVATOWER_TUNING.boostMult : 1.0);
    local.x += ix * spd * dt;
    local.z += iz * spd * dt;
    resolvePlayerCollisions(1.2);
    if (Math.hypot(ix, iz) > 0.1) local.yaw = Math.atan2(ix, iz);

    local.vy -= LAVATOWER_TUNING.gravity * gravMult * dt;
    if (gravMult === 0) local.vy *= Math.pow(0.45, dt);
    local.y = Math.min(44, local.y + local.vy * dt);

    let landed = false;
    for (const p of LAVATOWER_MAP.platforms) {
      const hw = p.w / 2 + 0.45;
      const hd = p.d / 2 + 0.45;
      if (Math.abs(local.x - p.x) <= hw && Math.abs(local.z - p.z) <= hd) {
        if (local.y <= p.y + 0.4 && local.y >= p.y - 1.3 && local.vy <= 0) {
          local.y = p.y;
          local.vy = 0;
          local.grounded = true;
          coyoteTimer = 0.12;
          landed = true;
          break;
        }
      }
    }
    if (!landed) {
      local.grounded = false;
      coyoteTimer = Math.max(0, coyoteTimer - dt);
    }
    for (const jp of LAVATOWER_MAP.jumpPads) {
      if (Math.hypot(local.x - jp.x, local.z - jp.z) < jp.r && Math.abs(local.y - jp.y) < 1.3) {
        local.vy = jp.power;
        local.grounded = false;
        sfx.bounce();
        world.spawnBurst(jp.x, jp.y + 0.3, jp.z, 0xfacc15, 12);
      }
    }
  } else if (currentMode === 'bossfight') {
    const buffMult = now < local.speedBoostUntil ? 1.35 : 1.0;
    const spd = BOSS_TUNING.moveSpeed * (local.boosting ? BOSS_TUNING.boostMult : 1.0) * buffMult;
    const prevY = local.y;
    local.x += (ix * spd + local.vx) * dt;
    local.z += (iz * spd + local.vz) * dt;
    local.vx *= Math.pow(0.06, dt);
    local.vz *= Math.pow(0.06, dt);
    if (!isTouchDevice) {
      raycaster.setFromCamera(mouseNDC, camera);
      const hitPt = new THREE.Vector3();
      if (raycaster.ray.intersectPlane(groundPlane, hitPt)) {
        reticle.position.set(hitPt.x, 0.08, hitPt.z);
        local.yaw = Math.atan2(hitPt.x - local.x, hitPt.z - local.z);
      } else if (Math.hypot(ix, iz) > 0.1) {
        local.yaw = Math.atan2(ix, iz);
      }
    } else if (bossState) {
      local.yaw = Math.atan2(bossState.x - local.x, bossState.z - local.z);
    } else if (Math.hypot(ix, iz) > 0.1) {
      local.yaw = Math.atan2(ix, iz);
    }
    resolvePlayerCollisions(1.24);
    let floorY = resolveBoxCollisions(BOSS_MAP.obstacles, prevY, 0.72);
    const dist = Math.hypot(local.x, local.z);
    const rLim = BOSS_MAP.radius - 1.1;
    if (dist > rLim) {
      local.x = (local.x / dist) * rLim;
      local.z = (local.z / dist) * rLim;
    }
    local.vy -= BOSS_TUNING.gravity * gravMult * dt;
    if (gravMult === 0) local.vy *= Math.pow(0.45, dt);
    local.y = Math.min(20, local.y + local.vy * dt);
    if (local.y <= floorY) {
      local.y = floorY;
      local.vy = 0;
      local.grounded = true;
      coyoteTimer = 0.1;
    } else {
      local.grounded = false;
      coyoteTimer = Math.max(0, coyoteTimer - dt);
    }
    for (const pu of BOSS_MAP.powerups) {
      const cdKey = `boss_pu_${pu.id}`;
      if (now < (local.pickupCooldowns.get(cdKey) || 0)) continue;
      if (Math.hypot(local.x - pu.x, local.z - pu.z) < 2.2) {
        local.pickupCooldowns.set(cdKey, now + 9000);
        sfx.coin();
        world.spawnBurst(pu.x, 1.2, pu.z, pu.color, 14);
        if (pu.type === 'triple') {
          local.tripleShotUntil = now + 7000;
          showBanner('🌟 TRIPLE-SHOT!', 900);
        } else {
          local.speedBoostUntil = now + 6000;
          showBanner('⚡ HYPER-SPEED!', 900);
        }
      }
    }
    if (mouseDown) fireBlaster();
  }

  // Host Admin Continuous Chaos: Earthquake, Magnet & Floor is Lava!
  if (admin.earthquake) {
    cameraShake = Math.max(cameraShake, 0.25);
    if (local.grounded && Math.random() < dt * 2.4) {
      local.vy = 9 + Math.random() * 5;
      local.grounded = false;
    }
  }
  if (admin.floorLava && local.y <= 0.12 && currentMode !== 'kart' && currentMode !== 'soccer') {
    local.vy = 16;
    local.grounded = false;
    sfx.bounce();
    world.spawnBurst(local.x, 0.2, local.z, 0xf97316, 8);
  }
  if (admin.magnet && currentRoom && currentRoom.hostId !== myId) {
    const hostAv = avatars.get(currentRoom.hostId);
    if (hostAv) {
      const dx = hostAv.root.position.x - local.x;
      const dz = hostAv.root.position.z - local.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 2.4) {
        local.x += (dx / dist) * 14 * dt;
        local.z += (dz / dist) * 14 * dt;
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
  if (phase === 'intermission' || phase === 'finished') {
    // 3D Interactive Victory Podium Camera!
    camera.position.set(Math.sin(nowSec * 0.45) * 4.5, 5.6, 12.5);
    camera.lookAt(0, 3.2, 0);
    return;
  }
  const camSmooth = 1 - Math.exp(-8 * dt);
  if (phase === 'lobby') {
    if (lobbyPlaygroundMode) {
      camDesired.set(local.x, local.y + 16, local.z + 16);
      camTarget.set(local.x, local.y + 0.8, local.z);
      camera.position.lerp(camDesired, camSmooth);
      camera.lookAt(camTarget);
    } else {
      camera.position.set(Math.cos(nowSec * 0.25) * 34, 18, Math.sin(nowSec * 0.25) * 34);
      camera.lookAt(0, 2, 0);
    }
    return;
  }

  if (local.eliminated && (currentMode === 'hexfall' || currentMode === 'sumo' || currentMode === 'tag' || currentMode === 'redlight' || currentMode === 'lavatower')) {
    // Spectator Follow-Cam!
    let targetAv = spectateTargetId ? avatars.get(spectateTargetId) : null;
    if (!targetAv || !targetAv.root.visible) {
      for (const [id, av] of avatars) {
        if (id !== myId && av.root.visible) { targetAv = av; spectateTargetId = id; break; }
      }
    }
    if (targetAv) {
      camDesired.set(targetAv.root.position.x, targetAv.root.position.y + 16, targetAv.root.position.z + 16);
      camTarget.set(targetAv.root.position.x, targetAv.root.position.y + 1, targetAv.root.position.z);
      camera.position.lerp(camDesired, camSmooth);
      camera.lookAt(camTarget);
    } else {
      camera.position.set(Math.cos(nowSec * 0.3) * 26, 20, Math.sin(nowSec * 0.3) * 26);
      camera.lookAt(0, 6, 0);
    }
  } else if (currentMode === 'kart' || currentMode === 'soccer') {
    const backDist = currentMode === 'soccer' ? 14.5 : 12.0;
    const backX = local.x - Math.sin(local.yaw) * backDist;
    const backZ = local.z - Math.cos(local.yaw) * backDist;
    camDesired.set(backX, local.y + (currentMode === 'soccer' ? 7.2 : 6.0), backZ);
    camTarget.set(local.x + Math.sin(local.yaw) * 7, local.y + 1.5, local.z + Math.cos(local.yaw) * 7);
    camera.position.lerp(camDesired, camSmooth);
    camera.lookAt(camTarget);
    const fastFov = (local.boosting || performance.now() < local.speedBoostUntil || performance.now() < local.starUntil) ? 75 : 62;
    camera.fov += (fastFov - camera.fov) * (1 - Math.exp(-6 * dt));
    camera.updateProjectionMatrix();
  } else if (currentMode === 'parkour' || currentMode === 'redlight') {
    camDesired.set(local.x * 0.65, local.y + 9.5, local.z + 14.5);
    camTarget.set(local.x, local.y + 1.5, local.z - 6);
    camera.position.lerp(camDesired, camSmooth);
    camera.lookAt(camTarget);
  } else if (currentMode === 'lavatower') {
    camDesired.set(local.x * 1.15, local.y + 12, local.z + 16);
    camTarget.set(local.x * 0.5, local.y + 2.5, local.z * 0.5);
    camera.position.lerp(camDesired, camSmooth);
    camera.lookAt(camTarget);
  } else {
    camDesired.set(local.x, local.y + 18, local.z + 18);
    camTarget.set(local.x, local.y + 0.5, local.z);
    camera.position.lerp(camDesired, camSmooth);
    camera.lookAt(camTarget);
  }

  if (currentMode !== 'kart' && currentMode !== 'soccer' && Math.abs(camera.fov - 62) > 0.05) {
    camera.fov += (62 - camera.fov) * (1 - Math.exp(-6 * dt));
    camera.updateProjectionMatrix();
  }

  // Apply subtle arcade camera shake!
  if (cameraShake > 0.01) {
    camera.position.x += (Math.random() - 0.5) * cameraShake;
    camera.position.y += (Math.random() - 0.5) * cameraShake;
    cameraShake = Math.max(0, cameraShake - dt * 2.2);
  }
}

// --- MAIN LOOP (Native 60Hz & 120Hz ProMotion + Adaptive DPR) ---
let prevMs = performance.now();
let fpsFrames = 0;
let fpsLastMs = performance.now();
let lowFpsStreak = 0;
let trailEmitAccum = 0;
let lastSpeedLines = false;
const tmpTrailCol = new THREE.Color();

function animate(nowMs) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, Math.max(0.001, (nowMs - prevMs) / 1000));
  prevMs = nowMs;
  const nowSec = nowMs / 1000;

  // Live FPS readout + Adaptive Pixel Ratio for silky 120Hz/60Hz on iPads!
  fpsFrames += 1;
  if (nowMs - fpsLastMs >= 600) {
    const fps = Math.round((fpsFrames * 1000) / (nowMs - fpsLastMs));
    if (hudFps) hudFps.textContent = `${fps} FPS`;
    if (fps < 48 && currentPixelRatio > 1.0) {
      lowFpsStreak += 1;
      if (lowFpsStreak >= 3) {
        currentPixelRatio = Math.max(1.0, currentPixelRatio - 0.25);
        renderer.setPixelRatio(currentPixelRatio);
        lowFpsStreak = 0;
      }
    } else {
      lowFpsStreak = 0;
    }
    fpsFrames = 0;
    fpsLastMs = nowMs;
  }

  stepLocalPhysics(dt);
  world.update(dt, phase === 'playing' ? serverTime : nowSec, {
    hexBroken,
    activeHill,
    sumoRadius,
    lightState,
    sweeperSpeedMult: activeVariant?.sweeperSpeedMult || 1,
    ctf: ctfState,
    ball: ballState,
    lavaY,
    boss: bossState
  });

  // Boost Speed-Lines Juice!
  if (fxSpeedlines) {
    const showLines = phase === 'playing' && (local.boosting || nowMs < local.speedBoostUntil || nowMs < local.starUntil || local.driftTier >= 2);
    if (showLines !== lastSpeedLines) {
      lastSpeedLines = showLines;
      fxSpeedlines.classList.toggle('active', showLines);
    }
  }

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

  if (phase !== 'intermission' && phase !== 'finished') {
    if (myAv) {
      const prevMx = myAv.root.position.x;
      const prevMz = myAv.root.position.z;
      myAv.root.position.set(local.x, local.y, local.z);
      myAv.root.rotation.y = local.yaw;
      let myTargetScale = baseScale;
      if (isJuggernaut) myTargetScale *= local.isIt ? 2.15 : 0.68;
      else if (isGiantKing && local.onHill) myTargetScale *= 2.0;
      const ns = myAv.root.scale.x + (myTargetScale - myAv.root.scale.x) * scaleSmooth;
      myAv.root.scale.setScalar(ns);
      myAv.itRing.rotation.z = nowSec * 3;
      if (myAv.itOuterRing) myAv.itOuterRing.rotation.z = -nowSec * 2.2;
      if (myAv.updateVisual) {
        const moveSpd = Math.hypot(local.x - prevMx, local.z - prevMz) / Math.max(dt, 0.001);
        const spd = (currentMode === 'kart' || currentMode === 'soccer') ? Math.abs(local.speed) : moveSpd;
        myAv.updateVisual(dt, spd, local.grounded, local.driftTier);
      }
      if (myAv.setStatusFX) {
        myAv.setStatusFX({
          hotPotato: currentMode === 'tag' && activeVariant?.subMode === 'hotpotato' && local.isIt,
          onHill: currentMode === 'koth' && local.onHill,
          boosted: local.boosting || nowMs < local.speedBoostUntil,
          superStar: nowMs < local.starUntil,
          tripleShot: (currentMode === 'dodgeball' || currentMode === 'bossfight') && nowMs < local.tripleShotUntil,
          redLightState: currentMode === 'redlight' ? lightState : null,
          nowSec
        });
      }
      // Emit stylized trail sparkles when moving!
      if (myAv.trailType && myAv.trailType !== 'none' && (phase === 'playing' || lobbyPlaygroundMode)) {
        trailEmitAccum += dt;
        if (trailEmitAccum >= 0.065) {
          trailEmitAccum = 0;
          const c = myAv.getTrailColor(nowSec, tmpTrailCol);
          if (c) world.spawnTrailSpark(local.x, local.y, local.z, c.getHex());
        }
      }
    }

    // Smooth frame-rate-independent interpolation (works identically at 60Hz & 120Hz)
    const remoteSmooth = 1 - Math.exp(-13 * dt);
    for (const [id, target] of remoteTargets) {
      const av = avatars.get(id);
      if (!av) continue;
      const prevRx = av.root.position.x;
      const prevRz = av.root.position.z;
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
      if (av.itOuterRing) av.itOuterRing.rotation.z = -nowSec * 2.2;
      if (av.updateVisual) {
        const rSpd = Math.hypot(av.root.position.x - prevRx, av.root.position.z - prevRz) / Math.max(dt, 0.001);
        av.updateVisual(dt, rSpd, av.root.position.y <= 0.15, 0);
      }
      if (av.setStatusFX) {
        av.setStatusFX({
          hotPotato: currentMode === 'tag' && activeVariant?.subMode === 'hotpotato' && target.isIt,
          onHill: currentMode === 'koth' && target.onHill,
          redLightState: currentMode === 'redlight' ? lightState : null,
          nowSec
        });
      }
    }
  } else {
    // Animate podium winners celebrating!
    for (const av of avatars.values()) {
      if (av.root.visible && av.updateVisual) {
        av.root.rotation.y = Math.sin(nowSec * 1.6) * 0.35;
        av.updateVisual(dt, 8, false, 0);
      }
    }
  }

  // Send state to server at 60Hz (16ms) during gameplay, or 20Hz (50ms) in 3D Lobby Playground
  const sendInterval = (phase === 'lobby' && lobbyPlaygroundMode) ? 50 : 16;
  if ((phase === 'playing' || phase === 'countdown' || (phase === 'lobby' && lobbyPlaygroundMode)) && ws && ws.readyState === 1 && nowMs - lastStateSend >= sendInterval) {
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
  updateTagDangerBadges();
  renderer.render(scene, camera);

  if (avatarPreview) {
    const previewVisible = !lobbyOverlay.classList.contains('hidden') && !setupPanel.classList.contains('hidden');
    avatarPreview.setActive(previewVisible);
    if (previewVisible) {
      avatarPreview.update(dt, nowSec);
    }
  }
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

requestAnimationFrame(animate);
