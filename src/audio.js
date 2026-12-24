// Procedural Web Audio API sound effects (zero external assets required)
class SoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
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
}

export const sfx = new SoundFX();
