// Persistent Cousin Stats, Unlocks, Touch Preferences, Fullscreen & Scannable QR Helper

const STATS_KEY = 'cc3d_stats_v1';
const TOUCH_KEY = 'cc3d_touch_v1';

export function loadStats() {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (raw) return { gamesPlayed: 0, wins: 0, bestScore: 0, totalScore: 0, ...JSON.parse(raw) };
  } catch {}
  return { gamesPlayed: 0, wins: 0, bestScore: 0, totalScore: 0 };
}

export function recordRoundStats({ score = 0, won = false } = {}) {
  const s = loadStats();
  s.gamesPlayed += 1;
  if (won) s.wins += 1;
  s.totalScore += Math.max(0, score);
  if (score > s.bestScore) s.bestScore = score;
  try { localStorage.setItem(STATS_KEY, JSON.stringify(s)); } catch {}
  return s;
}

export function getUnlockedBadges(stats) {
  const badges = [];
  if (stats.gamesPlayed >= 1) badges.push('🎮 Rookie');
  if (stats.wins >= 1) badges.push('🏆 Winner');
  if (stats.wins >= 3) badges.push('👑 Legend');
  if (stats.bestScore >= 1000) badges.push('🔥 1K Club');
  if (stats.gamesPlayed >= 10) badges.push('💎 Veteran');
  return badges;
}

export function loadTouchPrefs() {
  try {
    const raw = localStorage.getItem(TOUCH_KEY);
    if (raw) return { scale: 1.0, leftHanded: false, ...JSON.parse(raw) };
  } catch {}
  return { scale: 1.0, leftHanded: false };
}

export function saveTouchPrefs(prefs) {
  try { localStorage.setItem(TOUCH_KEY, JSON.stringify(prefs)); } catch {}
  applyTouchPrefs(prefs);
}

export function applyTouchPrefs(prefs) {
  const root = document.documentElement;
  root.style.setProperty('--touch-scale', String(prefs.scale || 1));
  document.body.classList.toggle('touch-left-handed', Boolean(prefs.leftHanded));
}

export function toggleFullscreen() {
  const doc = document;
  const el = doc.documentElement;
  const isFs = doc.fullscreenElement || doc.webkitFullscreenElement;
  if (!isFs) {
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (req) req.call(el).catch?.(() => {});
    return true;
  }
  const exit = doc.exitFullscreen || doc.webkitExitFullscreen;
  if (exit) exit.call(doc).catch?.(() => {});
  return false;
}

export function getRoomQrUrl(roomCode) {
  const joinUrl = `${location.origin}/?room=${encodeURIComponent(roomCode)}`;
  return `https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=6&data=${encodeURIComponent(joinUrl)}`;
}
