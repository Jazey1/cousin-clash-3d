// Shared map geometry, constants, and dynamic obstacle math for server & client

export const MINIGAMES = {
  tag: {
    id: 'tag',
    name: 'Arena Tag',
    icon: '🔥',
    duration: 45,
    hint: 'WASD Move · Space Jump · Shift Dash · Avoid IT!',
    actionLabel: 'JUMP',
    boostLabel: 'DASH'
  },
  kart: {
    id: 'kart',
    name: 'Turbo Hover-Kart',
    icon: '🏎️',
    duration: 90,
    laps: 2,
    hint: 'W/S Gas/Brake · A/D Steer · Space/Shift Turbo Boost!',
    actionLabel: 'TURBO',
    boostLabel: 'DRIFT'
  },
  parkour: {
    id: 'parkour',
    name: 'Sky Parkour Rush',
    icon: '🏃',
    duration: 55,
    hint: 'WASD Move · Space Jump · Shift Dash · Reach the Crown!',
    actionLabel: 'JUMP',
    boostLabel: 'DASH'
  },
  dodgeball: {
    id: 'dodgeball',
    name: 'Blaster Dodgeball',
    icon: '💥',
    duration: 45,
    hint: 'WASD Move · Mouse Aim + Click (or Space) Fire · Grab Power-Ups!',
    actionLabel: 'FIRE',
    boostLabel: 'DASH'
  },
  hexfall: {
    id: 'hexfall',
    name: 'Hex-Fall Survival',
    icon: '⬡',
    duration: 50,
    hint: 'WASD Move · Space Jump · Tiles Drop Behind You — Stay Alive!',
    actionLabel: 'JUMP',
    boostLabel: 'DASH'
  },
  koth: {
    id: 'koth',
    name: 'King of the Hill',
    icon: '👑',
    duration: 50,
    hint: 'WASD Move · Space Jump · E / Click Shockwave Pulse · Hold the Gold Hill!',
    actionLabel: 'PULSE',
    boostLabel: 'JUMP'
  },
  sumo: {
    id: 'sumo',
    name: 'Sumo Bumper Arena',
    icon: '🥋',
    duration: 45,
    hint: 'WASD Move · Space Jump · E / Click Sumo Slam · Knock Cousins Off the Shrinking Ring!',
    actionLabel: 'SLAM',
    boostLabel: 'DASH'
  },
  redlight: {
    id: 'redlight',
    name: 'Red Light, Green Light',
    icon: '🚦',
    duration: 55,
    hint: 'WASD Sprint on GREEN · FREEZE on RED · Reach the Finish Crown!',
    actionLabel: 'JUMP',
    boostLabel: 'SPRINT'
  },
  ctf: {
    id: 'ctf',
    name: 'Capture the Flag',
    icon: '🚩',
    duration: 60,
    hint: 'WASD Move · Space Jump · Grab Enemy Flag & Return to Your Base!',
    actionLabel: 'JUMP',
    boostLabel: 'DASH'
  },
  soccer: {
    id: 'soccer',
    name: 'Rocket Car Soccer',
    icon: '⚽',
    duration: 65,
    hint: 'W/S Gas/Brake · A/D Steer · Shift Boost · Ram the Ball Into Enemy Goal!',
    actionLabel: 'BOOST',
    boostLabel: 'DRIFT'
  },
  lavatower: {
    id: 'lavatower',
    name: 'Lava Rising Tower',
    icon: '🌋',
    duration: 55,
    hint: 'WASD Move · Space Jump · Climb the Spiral Before the Lava Rises!',
    actionLabel: 'JUMP',
    boostLabel: 'DASH'
  },
  bossfight: {
    id: 'bossfight',
    name: 'Boss Fight Co-op',
    icon: '🎯',
    duration: 65,
    hint: 'WASD Move · Click/Space Blast Mega-Bot · Dodge Lasers & Shockwaves!',
    actionLabel: 'FIRE',
    boostLabel: 'DASH'
  }
};

export const PARTY_ORDER = [
  'tag', 'kart', 'parkour', 'dodgeball', 'hexfall', 'koth',
  'sumo', 'redlight', 'ctf', 'soccer', 'lavatower', 'bossfight'
];

export const COLORS = [
  '#38bdf8', // Sky
  '#f43f5e', // Rose
  '#22c55e', // Green
  '#f59e0b', // Amber
  '#a855f7', // Purple
  '#ec4899', // Pink
  '#14b8a6', // Teal
  '#fb923c'  // Orange
];

export const HATS = [
  { id: 'none', label: 'None' },
  { id: 'crown', label: '👑 Crown' },
  { id: 'cap', label: '🧢 Cap' },
  { id: 'cone', label: '🚧 Cone' },
  { id: 'halo', label: '😇 Halo' },
  { id: 'tophat', label: '🎩 Top Hat' },
  { id: 'viking', label: '⚔️ Viking' },
  { id: 'wizard', label: '🧙 Wizard' },
  { id: 'headphones', label: '🎧 DJ' }
];

export const VISORS = [
  { id: 'none', label: 'None' },
  { id: 'shades', label: '🕶️ Shades' },
  { id: 'cyber', label: '🤖 Cyber' },
  { id: 'goggles', label: '🥽 Goggles' }
];

export const TRAILS = [
  { id: 'none', label: 'None' },
  { id: 'rainbow', label: '🌈 Rainbow' },
  { id: 'fire', label: '🔥 Fire' },
  { id: 'frost', label: '❄️ Frost' },
  { id: 'neon', label: '⚡ Neon' }
];

// --- 1. TAG ARENA ---
export const TAG_MAP = {
  halfSize: 28,
  obstacles: [
    // Central raised platform
    { x: 0, y: 1.5, z: 0, w: 8, h: 3, d: 8, color: '#6366f1', walkable: true },
    // Four corner cover pillars
    { x: -13, y: 2.2, z: -13, w: 4, h: 4.4, d: 4, color: '#f59e0b', walkable: true },
    { x: 13, y: 2.2, z: -13, w: 4, h: 4.4, d: 4, color: '#f59e0b', walkable: true },
    { x: -13, y: 2.2, z: 13, w: 4, h: 4.4, d: 4, color: '#f59e0b', walkable: true },
    { x: 13, y: 2.2, z: 13, w: 4, h: 4.4, d: 4, color: '#f59e0b', walkable: true },
    // Hedge / cover walls
    { x: 0, y: 1.4, z: -16, w: 10, h: 2.8, d: 2, color: '#10b981', walkable: true },
    { x: 0, y: 1.4, z: 16, w: 10, h: 2.8, d: 2, color: '#10b981', walkable: true },
    { x: -16, y: 1.4, z: 0, w: 2, h: 2.8, d: 10, color: '#10b981', walkable: true },
    { x: 16, y: 1.4, z: 0, w: 2, h: 2.8, d: 10, color: '#10b981', walkable: true },
    // Low crates to hop onto
    { x: -7, y: 0.75, z: -6, w: 3, h: 1.5, d: 3, color: '#ec4899', walkable: true },
    { x: 7, y: 0.75, z: 6, w: 3, h: 1.5, d: 3, color: '#ec4899', walkable: true },
    { x: -7, y: 0.75, z: 6, w: 3, h: 1.5, d: 3, color: '#38bdf8', walkable: true },
    { x: 7, y: 0.75, z: -6, w: 3, h: 1.5, d: 3, color: '#38bdf8', walkable: true }
  ],
  jumpPads: [
    { x: -8, z: 0, r: 2.2, power: 19 },
    { x: 8, z: 0, r: 2.2, power: 19 },
    { x: 0, z: -8, r: 2.2, power: 19 },
    { x: 0, z: 8, r: 2.2, power: 19 }
  ]
};

// --- 2. HOVER-KART CIRCUIT (Hockenheimring GP-Inspired Layout) ---
// Waypoints traced around the Hockenheimring GP:
// Start/Finish straight -> Nordkurve (T1) -> Bernie Ecclestone curve ->
// Long sweeping Parabolika -> Tight Hairpin (Spitzkehre) ->
// Fast right kink -> Mercedes Arena technical S-bends ->
// Mobil 1 Kurve -> Sachskurve -> Sudkurve back onto main straight!
import { KART_CIRCUITS } from './variants.js';

let ACTIVE_KART_WAYPOINTS = KART_CIRCUITS.hockenheim;

export const KART_TRACK = {
  rx: 90,
  rz: 120,
  width: 15,
  segments: 180,
  boostPads: [
    { angle: 0.08 },                 // Main straight launch
    { angle: Math.PI * 0.62 },       // Sweeping Parabolika full throttle
    { angle: Math.PI * 1.05 },       // Hairpin exit acceleration
    { angle: Math.PI * 1.88 }        // Sudkurve sprint to finish
  ],
  checkpoints: 12 // 12 track sectors along the GP lap
};

function catmullRom(p0, p1, p2, p3, t) {
  const t2 = t * t;
  const t3 = t2 * t;
  return 0.5 * (
    (2 * p1) +
    (-p0 + p2) * t +
    (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
    (-p0 + 3 * p1 - 3 * p2 + p3) * t3
  );
}

export function getKartTrackPoint(angle) {
  const n = ACTIVE_KART_WAYPOINTS.length;
  let u = (angle / (Math.PI * 2)) % 1;
  if (u < 0) u += 1;
  const scaled = u * n;
  const i1 = Math.floor(scaled) % n;
  const t = scaled - Math.floor(scaled);
  const p0 = ACTIVE_KART_WAYPOINTS[(i1 - 1 + n) % n];
  const p1 = ACTIVE_KART_WAYPOINTS[i1];
  const p2 = ACTIVE_KART_WAYPOINTS[(i1 + 1) % n];
  const p3 = ACTIVE_KART_WAYPOINTS[(i1 + 2) % n];
  return {
    x: catmullRom(p0.x, p1.x, p2.x, p3.x, t),
    z: catmullRom(p0.z, p1.z, p2.z, p3.z, t)
  };
}

export function getKartTrackTangent(angle) {
  const eps = 0.004;
  const p1 = getKartTrackPoint(angle - eps);
  const p2 = getKartTrackPoint(angle + eps);
  const dx = p2.x - p1.x;
  const dz = p2.z - p1.z;
  const len = Math.hypot(dx, dz) || 1;
  return { x: dx / len, z: dz / len };
}

// Pre-sampled track lookup table for ultra-fast wall clamping & lap sector detection
const TRACK_LUT_COUNT = 240;
let TRACK_LUT = [];

function rebuildTrackLut() {
  TRACK_LUT = Array.from({ length: TRACK_LUT_COUNT }, (_, i) => {
    const angle = (i / TRACK_LUT_COUNT) * Math.PI * 2;
    const pt = getKartTrackPoint(angle);
    return { angle, u: i / TRACK_LUT_COUNT, x: pt.x, z: pt.z };
  });
}
rebuildTrackLut();

export function setActiveKartCircuit(circuitKey = 'hockenheim') {
  ACTIVE_KART_WAYPOINTS = KART_CIRCUITS[circuitKey] || KART_CIRCUITS.hockenheim;
  rebuildTrackLut();
}

export function getNearestKartTrackSample(x, z) {
  let best = TRACK_LUT[0];
  let bestDistSq = Infinity;
  for (let i = 0; i < TRACK_LUT_COUNT; i++) {
    const s = TRACK_LUT[i];
    const dx = x - s.x;
    const dz = z - s.z;
    const d2 = dx * dx + dz * dz;
    if (d2 < bestDistSq) {
      bestDistSq = d2;
      best = s;
    }
  }
  return { ...best, dist: Math.sqrt(bestDistSq) };
}

// --- 3. SKY PARKOUR RUSH ---
export const PARKOUR_MAP = {
  platforms: [
    // Start island
    { id: 'start', x: 0, y: 0, z: 0, w: 14, h: 2, d: 10, color: '#38bdf8', checkpoint: 0 },
    // Stepping stones
    { id: 's1', x: -3.5, y: 0.6, z: -10, w: 4.5, h: 1.2, d: 4.5, color: '#818cf8' },
    { id: 's2', x: 3.5, y: 1.2, z: -16.5, w: 4.5, h: 1.2, d: 4.5, color: '#a855f7' },
    { id: 's3', x: -2, y: 1.8, z: -23, w: 4.5, h: 1.2, d: 4.5, color: '#ec4899' },
    // Checkpoint 1
    { id: 'cp1', x: 0, y: 2.2, z: -32, w: 10, h: 1.6, d: 7, color: '#10b981', checkpoint: 1 },
    // Moving platforms section
    { id: 'm1', x: 0, y: 2.6, z: -42, w: 5.5, h: 1.2, d: 4.5, color: '#f59e0b', moveX: 6.5, speed: 1.4, phase: 0 },
    { id: 'm2', x: 0, y: 3.0, z: -50, w: 5.5, h: 1.2, d: 4.5, color: '#f97316', moveX: 6.5, speed: 1.6, phase: Math.PI },
    // Checkpoint 2 + Sweeper bridge
    { id: 'cp2', x: 0, y: 3.4, z: -60, w: 10, h: 1.6, d: 7, color: '#10b981', checkpoint: 2 },
    { id: 'bridge', x: 0, y: 3.4, z: -74, w: 6.5, h: 1.2, d: 20, color: '#6366f1' },
    // Jump pad launch deck
    { id: 'paddeck', x: 0, y: 3.4, z: -89, w: 9, h: 1.6, d: 7, color: '#38bdf8' },
    // Upper sky tier
    { id: 'hi1', x: 0, y: 9.2, z: -102, w: 8, h: 1.5, d: 7, color: '#10b981', checkpoint: 3 },
    { id: 'hi2', x: -4, y: 9.8, z: -112, w: 4.2, h: 1.2, d: 4.5, color: '#ec4899' },
    { id: 'hi3', x: 4, y: 10.4, z: -119, w: 4.2, h: 1.2, d: 4.5, color: '#a855f7' },
    { id: 'hi4', x: 0, y: 11.0, z: -127, w: 5.5, h: 1.2, d: 4.5, color: '#f59e0b', moveX: 5.5, speed: 1.8, phase: 1.0 },
    // Golden Finish Crown Island!
    { id: 'finish', x: 0, y: 11.5, z: -140, w: 14, h: 2, d: 12, color: '#fbbf24', finish: true }
  ],
  jumpPads: [
    { x: 0, y: 4.2, z: -89.5, r: 2.4, power: 23 }
  ],
  sweepers: [
    { x: 0, y: 4.6, z: -70, length: 8, speed: 2.2, phase: 0 },
    { x: 0, y: 4.6, z: -78, length: 8, speed: -2.5, phase: 1.5 }
  ]
};

export function getPlatformPos(p, timeSec) {
  const x = p.moveX ? p.x + Math.sin(timeSec * p.speed + (p.phase || 0)) * p.moveX : p.x;
  return { x, y: p.y, z: p.z };
}

// --- 4. BLASTER DODGEBALL ARENA ---
export const DODGEBALL_MAP = {
  radius: 26,
  obstacles: [
    { x: 0, y: 1.6, z: 0, w: 5, h: 3.2, d: 5, color: '#6366f1' },
    { x: -11, y: 1.3, z: -9, w: 5, h: 2.6, d: 2.2, color: '#38bdf8' },
    { x: 11, y: 1.3, z: -9, w: 5, h: 2.6, d: 2.2, color: '#38bdf8' },
    { x: -11, y: 1.3, z: 9, w: 5, h: 2.6, d: 2.2, color: '#ec4899' },
    { x: 11, y: 1.3, z: 9, w: 5, h: 2.6, d: 2.2, color: '#ec4899' }
  ]
};
