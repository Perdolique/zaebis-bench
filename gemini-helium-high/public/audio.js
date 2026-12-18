// Zero-asset synthesized Web Audio engine with dynamics limiting.
const PENTATONIC = [
  261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0,
  1046.5, 1174.66, 1318.51,
];

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.compressor = null;
    this.noiseBuffer = null;
    this.enabled = true;
    this.lastPopAt = 0;
  }

  ensure() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -14;
      this.compressor.knee.value = 18;
      this.compressor.ratio.value = 10;
      this.compressor.attack.value = 0.004;
      this.compressor.release.value = 0.14;

      this.master = this.ctx.createGain();
      this.master.gain.value = 0.34;

      this.compressor.connect(this.master);
      this.master.connect(this.ctx.destination);
      this.noiseBuffer = this.buildNoiseBuffer();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  buildNoiseBuffer() {
    const length = Math.floor(this.ctx.sampleRate * 0.45);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  setEnabled(value) {
    this.enabled = value;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(value ? 0.34 : 0, this.ctx.currentTime, 0.03);
    }
  }

  playPress(clicks, tier, combo) {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1. Punchy tactile bass thump
    const kick = ctx.createOscillator();
    const kickGain = ctx.createGain();
    kick.type = tier >= 6 ? "sawtooth" : "triangle";
    const startFreq = 150 + Math.min(tier * 16, 140) + Math.min(combo * 8, 90);
    kick.frequency.setValueAtTime(startFreq, now);
    kick.frequency.exponentialRampToValueAtTime(42, now + 0.13);
    kickGain.gain.setValueAtTime(0.32, now);
    kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    kick.connect(kickGain);
    kickGain.connect(this.compressor);
    kick.start(now);
    kick.stop(now + 0.17);

    // 2. Escalating harmonic sparkle note
    const noteIndex = (clicks + Math.floor(combo / 2)) % PENTATONIC.length;
    const baseFreq = PENTATONIC[noteIndex] * (tier >= 8 ? 1.5 : tier >= 4 ? 1.25 : 1);
    const lead = ctx.createOscillator();
    const leadGain = ctx.createGain();
    lead.type = tier >= 5 ? "square" : "sine";
    lead.frequency.setValueAtTime(baseFreq, now);
    lead.frequency.exponentialRampToValueAtTime(baseFreq * 1.03, now + 0.14);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1800 + tier * 520, now);

    leadGain.gain.setValueAtTime(0.001, now);
    leadGain.gain.linearRampToValueAtTime(0.14, now + 0.01);
    leadGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    lead.connect(filter);
    filter.connect(leadGain);
    leadGain.connect(this.compressor);
    lead.start(now);
    lead.stop(now + 0.25);

    // 3. Laser pew at tier >= 3
    if (tier >= 3 && Math.random() < 0.45 + Math.min(tier * 0.04, 0.35)) {
      const pew = ctx.createOscillator();
      const pewGain = ctx.createGain();
      pew.type = "sawtooth";
      pew.frequency.setValueAtTime(1100 + Math.random() * 600, now);
      pew.frequency.exponentialRampToValueAtTime(190, now + 0.14);
      pewGain.gain.setValueAtTime(0.06, now);
      pewGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      pew.connect(pewGain);
      pewGain.connect(this.compressor);
      pew.start(now);
      pew.stop(now + 0.16);
    }

    // 4. Extra chord harmony at tier >= 5
    if (tier >= 5) {
      const chordOsc = ctx.createOscillator();
      const chordGain = ctx.createGain();
      chordOsc.type = "triangle";
      chordOsc.frequency.setValueAtTime(baseFreq * 1.5, now);
      chordGain.gain.setValueAtTime(0.08, now);
      chordGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      chordOsc.connect(chordGain);
      chordGain.connect(this.compressor);
      chordOsc.start(now);
      chordOsc.stop(now + 0.24);
    }
  }

  playBoom(strength = 1) {
    const ctx = this.ensure();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    if (now - this.lastPopAt < 0.055) return;
    this.lastPopAt = now;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(520 + Math.random() * 900, now);
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.11 * Math.min(strength, 1.3), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);
    src.start(now);
    src.stop(now + 0.3);
  }

  playTierUp(tier) {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const chord = [1, 1.25, 1.5, 2];
    const root = 261.63 * Math.pow(1.06, Math.min(tier, 10));

    chord.forEach((ratio, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 3 ? "sine" : "triangle";
      const t = now + idx * 0.055;
      osc.frequency.setValueAtTime(root * ratio, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.15, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.56);
      osc.connect(gain);
      gain.connect(this.compressor);
      osc.start(t);
      osc.stop(t + 0.58);
    });
  }
}
