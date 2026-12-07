/**
 * Zero-Dependency Procedural Web Audio Synthesizer for TouBi (透壁) v1.2.0.
 * Synthesizes toilet flush siphon gurgles, pressurized flue fan whooshes,
 * Geiger HCHO dosimeter ticks, flashlight clicks, coin-tap acoustics, and socket tester buzz.
 */
export class LabSoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this._lastTickMs = 0;
  }

  _ensureContext() {
    if (this.muted) return null;
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    return this.muted;
  }

  toggleMute() {
    return this.setMuted(!this.muted);
  }

  _createNoiseBuffer(ctx, seconds = 1.5) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  playFlushSiphon(isStandard = false) {
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Rushing stack waterfall noise
    const src = ctx.createBufferSource();
    src.buffer = this._createNoiseBuffer(ctx, 1.8);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(isStandard ? 420 : 680, now);
    filter.frequency.exponentialRampToValueAtTime(210, now + 1.6);
    filter.Q.value = isStandard ? 1.8 : 3.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(isStandard ? 0.12 : 0.2, now + 0.16);
    gain.gain.exponentialRampToValueAtTime(0.002, now + 1.75);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 1.8);

    if (!isStandard) {
      // Defect "glug-glug" negative-pressure trap dry suction bubbles
      [0.45, 0.72, 1.0].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(125 + idx * 18, now + offset);
        osc.frequency.exponentialRampToValueAtTime(270, now + offset + 0.14);
        g.gain.setValueAtTime(0.16, now + offset);
        g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.16);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.18);
      });
    } else {
      this._chime(ctx, now + 0.35, 660, 880);
    }
  }

  playFlueWhoosh(isStandard = false) {
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this._createNoiseBuffer(ctx, 1.6);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(320, now);
    filter.frequency.linearRampToValueAtTime(980, now + 0.55);
    filter.frequency.exponentialRampToValueAtTime(260, now + 1.5);
    filter.Q.value = 2.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(isStandard ? 0.1 : 0.18, now + 0.22);
    gain.gain.exponentialRampToValueAtTime(0.002, now + 1.55);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 1.6);

    if (isStandard) {
      // Metallic check-valve damper snap shut click!
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1250, now + 0.18);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.25);
      g.gain.setValueAtTime(0.22, now + 0.18);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + 0.18);
      osc.stop(now + 0.28);
    }
  }

  playThermalTick(ratio = 1) {
    const nowMs = Date.now();
    if (nowMs - this._lastTickMs < 70) return;
    this._lastTickMs = nowMs;

    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'square';
    const freq = Math.min(1800, 520 + ratio * 240);
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.05, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.035);
  }

  playSpotTool(toolType = 'flashlight', isStandard = false) {
    const ctx = this._ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (toolType === 'electrical') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = isStandard ? 'sine' : 'sawtooth';
      osc.frequency.setValueAtTime(isStandard ? 880 : 100, now);
      g.gain.setValueAtTime(isStandard ? 0.1 : 0.12, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (toolType === 'acoustic') {
      // Hollow drum "dong-dong" vs crisp solid "ting"
      [0, 0.14].forEach((off) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(isStandard ? 1320 : 185, now + off);
        osc.frequency.exponentialRampToValueAtTime(isStandard ? 980 : 110, now + off + 0.12);
        g.gain.setValueAtTime(0.16, now + off);
        g.gain.exponentialRampToValueAtTime(0.001, now + off + 0.13);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now + off);
        osc.stop(now + off + 0.14);
      });
    } else if (toolType === 'water') {
      [0, 0.09, 0.18].forEach((off, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(380 + i * 90, now + off);
        osc.frequency.exponentialRampToValueAtTime(620 + i * 90, now + off + 0.07);
        g.gain.setValueAtTime(0.09, now + off);
        g.gain.exponentialRampToValueAtTime(0.001, now + off + 0.08);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now + off);
        osc.stop(now + off + 0.09);
      });
    } else {
      // Flashlight click
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(400, now + 0.035);
      g.gain.setValueAtTime(0.14, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.045);
    }
  }

  _chime(ctx, startAt, f1, f2) {
    [f1, f2].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, startAt + idx * 0.1);
      g.gain.setValueAtTime(0.09, startAt + idx * 0.1);
      g.gain.exponentialRampToValueAtTime(0.001, startAt + idx * 0.1 + 0.18);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(startAt + idx * 0.1);
      osc.stop(startAt + idx * 0.1 + 0.2);
    });
  }
}
