/**
 * SoundEngine — Web Audio API procedural sound synthesizer & haptics wrapper.
 *
 * Generates kicks, goalpost clangs, tackles, whistles, crowd goal cheers,
 * skill whooshes, rising pentatonic combo chimes, blocks, saves, and Zone swells
 * with zero external audio files.
 */
const PENTATONIC_HZ = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]; // C5, D5, E5, G5, A5, C6

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  unlock() {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        try {
          this.ctx = new AudioCtx();
        } catch {
          this.ctx = null;
        }
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  haptic(pattern = 20) {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(pattern);
      } catch {
        // Ignore vibration denials on restricted devices
      }
    }
  }

  _ready() {
    if (this.muted) return false;
    this.unlock();
    return Boolean(this.ctx);
  }

  _createNoiseBuffer(durationSec) {
    const sampleRate = this.ctx.sampleRate;
    const bufferSize = Math.max(1, Math.floor(sampleRate * durationSec));
    const buffer = this.ctx.createBuffer(1, bufferSize, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  playKick(power = 0.6) {
    if (!this._ready()) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    const startFreq = 135 + power * 78;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.11);

    gain.gain.setValueAtTime(0.28 + power * 0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);

    // Subtle crisp boot-leather transient
    const noise = this.ctx.createBufferSource();
    noise.buffer = this._createNoiseBuffer(0.06);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400 + power * 600, now);
    filter.Q.setValueAtTime(1.1, now);
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.11 + power * 0.08, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(this.ctx.destination);
    noise.start(now);
  }

  playPostHit() {
    if (!this._ready()) return;

    const now = this.ctx.currentTime;
    [420, 695, 1180, 1740].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.18 / (idx + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (idx === 0 ? 0.5 : 0.42));
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.52);
    });
  }

  playTackle() {
    if (!this._ready()) return;

    const now = this.ctx.currentTime;
    const buffer = this._createNoiseBuffer(0.16);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] *= 1 - i / data.length;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(950, now);
    filter.frequency.exponentialRampToValueAtTime(320, now + 0.15);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start(now);
  }

  playWhistle(kind = 'kickoff') {
    if (!this._ready()) return;

    const now = this.ctx.currentTime;
    const notes = kind === 'fulltime' ? [[0, 0.16], [0.22, 0.16], [0.44, 0.42]] : [[0, 0.24]];

    for (const [offset, dur] of notes) {
      const osc = this.ctx.createOscillator();
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(2750, now + offset);
      lfo.frequency.setValueAtTime(34, now + offset);
      lfoGain.gain.setValueAtTime(95, now + offset);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(0.11, now + offset + 0.02);
      gain.gain.setValueAtTime(0.11, now + offset + dur - 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + dur);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + offset);
      lfo.start(now + offset);
      osc.stop(now + offset + dur + 0.02);
      lfo.stop(now + offset + dur + 0.02);
    }
  }

  playGoalCheer() {
    if (!this._ready()) return;

    const now = this.ctx.currentTime;
    // Stadium fanfare chord (C5-E5-G5-C6)
    const freqs = [523.25, 659.25, 783.99, 1046.5];
    freqs.forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.055;
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.12, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.78);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.8);
    });

    // Crowd roar wash
    const roar = this.ctx.createBufferSource();
    roar.buffer = this._createNoiseBuffer(1.1);
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'bandpass';
    lp.frequency.setValueAtTime(720, now);
    lp.frequency.exponentialRampToValueAtTime(1180, now + 0.35);
    lp.frequency.exponentialRampToValueAtTime(520, now + 1.08);
    lp.Q.setValueAtTime(0.7, now);
    const rGain = this.ctx.createGain();
    rGain.gain.setValueAtTime(0.001, now);
    rGain.gain.linearRampToValueAtTime(0.14, now + 0.14);
    rGain.gain.exponentialRampToValueAtTime(0.001, now + 1.08);
    roar.connect(lp);
    lp.connect(rGain);
    rGain.connect(this.ctx.destination);
    roar.start(now);
  }

  /**
   * Rising pentatonic marimba/synth chime scaled by comboCount (C5..C6).
   */
  playComboChime(comboCount = 1) {
    if (!this._ready()) return;

    const now = this.ctx.currentTime;
    const idx = Math.max(0, Math.min(PENTATONIC_HZ.length - 1, Math.floor(comboCount) - 1));
    const freq = PENTATONIC_HZ[idx];

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const otGain = this.ctx.createGain();
    otGain.gain.setValueAtTime(0.06, now);
    otGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

    osc.connect(gain);
    overtone.connect(otGain);
    otGain.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 0.36);
    overtone.stop(now + 0.15);
  }

  /**
   * Filtered noise swoosh tailored to Cut / Marseille / Phantom dribble moves.
   */
  playWhoosh(kind = 'CUT') {
    if (!this._ready()) return;

    const now = this.ctx.currentTime;
    const upper = String(kind).toUpperCase();
    const dur = upper.includes('MARSEILLE') ? 0.24 : upper.includes('PHANTOM') ? 0.19 : 0.14;
    const startFreq = upper.includes('PHANTOM') ? 1650 : upper.includes('MARSEILLE') ? 760 : 1200;
    const endFreq = upper.includes('MARSEILLE') ? 2100 : 380;

    const noise = this.ctx.createBufferSource();
    noise.buffer = this._createNoiseBuffer(dur);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(upper.includes('MARSEILLE') ? 2.2 : 1.5, now);
    filter.frequency.setValueAtTime(startFreq, now);
    filter.frequency.exponentialRampToValueAtTime(endFreq, now + dur);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(upper.includes('CUT') ? 0.16 : 0.21, now + dur * 0.3);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start(now);
  }

  /**
   * Dull low body thud when a defender blocks a shot.
   */
  playBlock() {
    if (!this._ready()) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(118, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.14);

    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  /**
   * Crisp palm glove slap when the goalkeeper makes a save.
   */
  playSave() {
    if (!this._ready()) return;

    const now = this.ctx.currentTime;
    const noise = this.ctx.createBufferSource();
    noise.buffer = this._createNoiseBuffer(0.09);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1850, now);
    filter.Q.setValueAtTime(1.2, now);

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.28, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(this.ctx.destination);
    noise.start(now);

    const thump = this.ctx.createOscillator();
    const tGain = this.ctx.createGain();
    thump.type = 'triangle';
    thump.frequency.setValueAtTime(210, now);
    thump.frequency.exponentialRampToValueAtTime(75, now + 0.08);
    tGain.gain.setValueAtTime(0.18, now);
    tGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    thump.connect(tGain);
    tGain.connect(this.ctx.destination);
    thump.start(now);
    thump.stop(now + 0.1);
  }

  /**
   * Electrifying rising synth swell when Zone Mode x2 ignites.
   */
  playZoneStart() {
    if (!this._ready()) return;

    const now = this.ctx.currentTime;
    [261.63, 392.0, 523.25].forEach((base, idx) => {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(base, now);
      osc.frequency.exponentialRampToValueAtTime(base * 2, now + 0.48);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(600, now);
      filter.frequency.exponentialRampToValueAtTime(3800, now + 0.45);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.09 : 0.075, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.56);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.58);
    });
  }

  /**
   * Layered deep sub-bass punch + crisp harmonic crack for sweet-spot PURE strikes.
   */
  playPureStrike() {
    if (!this._ready()) return;

    const now = this.ctx.currentTime;

    // 1. Deep sub-bass chest thump
    const subOsc = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(148, now);
    subOsc.frequency.exponentialRampToValueAtTime(34, now + 0.19);
    subGain.gain.setValueAtTime(0.42, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.21);
    subOsc.connect(subGain);
    subGain.connect(this.ctx.destination);
    subOsc.start(now);
    subOsc.stop(now + 0.22);

    // 2. Punchy mid body transient
    const bodyOsc = this.ctx.createOscillator();
    const bodyGain = this.ctx.createGain();
    bodyOsc.type = 'triangle';
    bodyOsc.frequency.setValueAtTime(260, now);
    bodyOsc.frequency.exponentialRampToValueAtTime(64, now + 0.11);
    bodyGain.gain.setValueAtTime(0.28, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    bodyOsc.connect(bodyGain);
    bodyGain.connect(this.ctx.destination);
    bodyOsc.start(now);
    bodyOsc.stop(now + 0.13);

    // 3. Crisp harmonic crack + leather snap
    [760, 1520].forEach((freq, idx) => {
      const crackOsc = this.ctx.createOscillator();
      const crackGain = this.ctx.createGain();
      crackOsc.type = idx === 0 ? 'triangle' : 'sine';
      crackOsc.frequency.setValueAtTime(freq, now);
      crackOsc.frequency.exponentialRampToValueAtTime(freq * 0.42, now + 0.065);
      crackGain.gain.setValueAtTime(idx === 0 ? 0.14 : 0.085, now);
      crackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
      crackOsc.connect(crackGain);
      crackGain.connect(this.ctx.destination);
      crackOsc.start(now);
      crackOsc.stop(now + 0.08);
    });

    const snap = this.ctx.createBufferSource();
    snap.buffer = this._createNoiseBuffer(0.065);
    const snapFilter = this.ctx.createBiquadFilter();
    snapFilter.type = 'bandpass';
    snapFilter.frequency.setValueAtTime(2400, now);
    snapFilter.Q.setValueAtTime(1.1, now);
    const snapGain = this.ctx.createGain();
    snapGain.gain.setValueAtTime(0.26, now);
    snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    snap.connect(snapFilter);
    snapFilter.connect(snapGain);
    snapGain.connect(this.ctx.destination);
    snap.start(now);
  }

  /**
   * Flat dull scuff thud for off-center or mistimed mishits.
   */
  playMishit() {
    if (!this._ready()) return;

    const now = this.ctx.currentTime;

    const thud = this.ctx.createOscillator();
    const thudGain = this.ctx.createGain();
    thud.type = 'triangle';
    thud.frequency.setValueAtTime(104, now);
    thud.frequency.exponentialRampToValueAtTime(42, now + 0.11);
    thudGain.gain.setValueAtTime(0.24, now);
    thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    thud.connect(thudGain);
    thudGain.connect(this.ctx.destination);
    thud.start(now);
    thud.stop(now + 0.13);

    const scuff = this.ctx.createBufferSource();
    scuff.buffer = this._createNoiseBuffer(0.11);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(520, now);
    filter.frequency.exponentialRampToValueAtTime(230, now + 0.1);
    filter.Q.setValueAtTime(0.9, now);
    const sGain = this.ctx.createGain();
    sGain.gain.setValueAtTime(0.18, now);
    sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.105);
    scuff.connect(filter);
    filter.connect(sGain);
    sGain.connect(this.ctx.destination);
    scuff.start(now);
  }

  /**
   * Hollow air-whoosh swoosh (low-to-high-to-low bandpass noise) for whiffed swings.
   */
  playWhiff() {
    if (!this._ready()) return;

    const now = this.ctx.currentTime;
    const dur = 0.24;
    const noise = this.ctx.createBufferSource();
    noise.buffer = this._createNoiseBuffer(dur);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(2.0, now);
    filter.frequency.setValueAtTime(260, now);
    filter.frequency.exponentialRampToValueAtTime(1380, now + dur * 0.44);
    filter.frequency.exponentialRampToValueAtTime(240, now + dur);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + dur * 0.42);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start(now);
  }

  /**
   * Short crisp leather "tok!" sound for nimble tap ball-touches.
   */
  playBallTap(forward = false) {
    if (!this._ready()) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(forward ? 240 : 210, now);
    osc.frequency.exponentialRampToValueAtTime(92, now + 0.055);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);

    const click = this.ctx.createBufferSource();
    click.buffer = this._createNoiseBuffer(0.03);
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.Q.setValueAtTime(1.4, now);
    const cGain = this.ctx.createGain();
    cGain.gain.setValueAtTime(0.11, now);
    cGain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
    click.connect(filter);
    filter.connect(cGain);
    cGain.connect(this.ctx.destination);
    click.start(now);
  }
}
