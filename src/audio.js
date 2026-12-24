// Procedural Web Audio API sound effects & arcade background music (zero external assets required)

// Upbeat C-major pentatonic synth melody (Hz, 0 = rest)
const MELODY_PATTERN = [
  523.25, 0, 659.25, 783.99,
  880.0, 783.99, 659.25, 0,
  587.33, 659.25, 783.99, 0,
  1046.5, 880.0, 783.99, 659.25
];

// Bouncy arcade bassline (Hz, 0 = rest)
const BASS_PATTERN = [
  130.81, 0, 261.63, 0,
  196.0, 0, 196.0, 0,
  220.0, 0, 220.0, 0,
  174.61, 0, 196.0, 0
];

const BASE_MUSIC_STEP_MS = 165;
const URGENT_TEMPO_MULT = 1.28;

class SoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicMuted = false;
    this.musicPlaying = false;
    this.musicUrgent = false;
    this._musicTimer = null;
    this._musicStep = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playTone(freq, endFreq, duration, type = 'sine', volume = 0.16) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  jump() {
    this.playTone(260, 560, 0.16, 'triangle', 0.16);
  }

  bounce() {
    this.playTone(220, 880, 0.25, 'sine', 0.2);
  }

  boost() {
    this.playTone(300, 920, 0.22, 'sawtooth', 0.11);
  }

  shoot() {
    this.playTone(720, 180, 0.12, 'square', 0.1);
  }

  hit() {
    this.playTone(180, 55, 0.22, 'sawtooth', 0.2);
  }

  tag() {
    this.playTone(520, 260, 0.14, 'square', 0.15);
    setTimeout(() => this.playTone(680, 880, 0.16, 'triangle', 0.15), 90);
  }

  coin() {
    this.playTone(880, 1320, 0.12, 'sine', 0.14);
  }

  checkpoint() {
    this.playTone(523, 659, 0.12, 'triangle', 0.16);
    setTimeout(() => this.playTone(659, 1046, 0.2, 'triangle', 0.16), 100);
  }

  countdown(final = false) {
    this.playTone(final ? 880 : 440, final ? 1100 : 440, final ? 0.28 : 0.12, 'triangle', 0.18);
  }

  victory() {
    const notes = [523, 659, 784, 1046];
    notes.forEach((n, i) => {
      setTimeout(() => this.playTone(n, n * 1.02, 0.22, 'triangle', 0.16), i * 110);
    });
  }

  // --- New arcade SFX ---

  emote() {
    this.playTone(587.33, 880, 0.09, 'sine', 0.14);
    setTimeout(() => this.playTone(880, 1174.66, 0.12, 'triangle', 0.13), 70);
  }

  driftSpark(tier = 1) {
    const level = Math.max(1, Math.min(3, Number(tier) || 1));
    const base = level === 1 ? 660 : level === 2 ? 880 : 1175;
    this.playTone(base, base * 1.45, 0.11, 'sawtooth', 0.09);
    setTimeout(() => this.playTone(base * 1.5, base * 1.8, 0.09, 'triangle', 0.11), 55);
  }

  redLight() {
    this.playTone(392, 196, 0.22, 'sawtooth', 0.15);
    setTimeout(() => this.playTone(261.63, 130.81, 0.24, 'square', 0.12), 110);
  }

  greenLight() {
    this.playTone(523.25, 659.25, 0.11, 'triangle', 0.15);
    setTimeout(() => this.playTone(783.99, 1046.5, 0.18, 'sine', 0.16), 85);
  }

  earthquake() {
    this.playTone(95, 42, 0.38, 'sawtooth', 0.16);
    setTimeout(() => this.playTone(78, 36, 0.34, 'triangle', 0.18), 90);
    setTimeout(() => this.playTone(64, 30, 0.32, 'sawtooth', 0.14), 190);
  }

  sumoBump() {
    this.playTone(170, 62, 0.16, 'triangle', 0.2);
    this.playTone(320, 140, 0.1, 'sine', 0.14);
  }

  // --- Procedural arcade background music ---

  _playMusicStep() {
    if (!this.musicPlaying || this.muted || this.musicMuted) return;
    if (!this.ctx || this.ctx.state !== 'running') return;

    const step = this._musicStep % MELODY_PATTERN.length;
    this._musicStep = (this._musicStep + 1) % MELODY_PATTERN.length;

    const stepSec = (this.musicUrgent ? BASE_MUSIC_STEP_MS / URGENT_TEMPO_MULT : BASE_MUSIC_STEP_MS) / 1000;
    const mel = MELODY_PATTERN[step];
    const bass = BASS_PATTERN[step];

    if (mel > 0) {
      const pitch = this.musicUrgent ? mel * 1.05946 : mel; // subtle +1 semitone lift when urgent
      this.playTone(pitch, pitch * 1.004, Math.min(0.14, stepSec * 0.85), 'triangle', 0.045);
    }
    if (bass > 0) {
      const bPitch = this.musicUrgent ? bass * 1.05946 : bass;
      this.playTone(bPitch, bPitch * 0.98, Math.min(0.16, stepSec * 0.9), 'sine', 0.038);
    }
  }

  _restartMusicInterval() {
    if (this._musicTimer) {
      clearInterval(this._musicTimer);
      this._musicTimer = null;
    }
    if (!this.musicPlaying) return;
    const intervalMs = this.musicUrgent
      ? Math.round(BASE_MUSIC_STEP_MS / URGENT_TEMPO_MULT)
      : BASE_MUSIC_STEP_MS;
    this._musicTimer = setInterval(() => this._playMusicStep(), intervalMs);
  }

  startMusic() {
    this.init();
    this.musicPlaying = true;
    if (!this._musicTimer) {
      this._restartMusicInterval();
    }
  }

  stopMusic() {
    this.musicPlaying = false;
    if (this._musicTimer) {
      clearInterval(this._musicTimer);
      this._musicTimer = null;
    }
    this._musicStep = 0;
  }

  toggleMusic() {
    this.musicMuted = !this.musicMuted;
    if (!this.musicMuted && this.musicPlaying && !this._musicTimer) {
      this._restartMusicInterval();
    }
    return this.musicMuted;
  }

  setMusicUrgent(urgent) {
    const next = Boolean(urgent);
    if (this.musicUrgent === next) return;
    this.musicUrgent = next;
    if (this.musicPlaying) {
      this._restartMusicInterval();
    }
  }
}

export const sfx = new SoundFX();
