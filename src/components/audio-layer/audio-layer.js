// audio-layer/ — the "hearable" world: ambient bed + optional narration.
// Uses the WebAudio API to synthesise a gentle ambient pad so the demo needs
// no audio asset (and no licensing). Interns can swap in a real narration track.
// Intern task surface: ambience character, per-hotspot narration, mute UX.
export class AudioLayer {
  constructor() {
    this.ctx = null;
    this.on = false;
  }

  toggle() {
    this.on ? this.stop() : this.start();
    return this.on;
  }

  start() {
    if (this.on) return;
    this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0.06;
    this.master.connect(ctx.destination);
    // Two detuned oscillators + slow LFO = a calm "old courtyard" ambience.
    this.voices = [220, 277.18].map((f, i) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = i ? 0.4 : 0.6;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.07 + i * 0.03;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 6;
      lfo.connect(lfoGain).connect(o.frequency);
      o.connect(g).connect(this.master);
      o.start();
      lfo.start();
      return { o, lfo };
    });
    this.on = true;
  }

  stop() {
    if (!this.on) return;
    this.voices.forEach((v) => {
      v.o.stop();
      v.lfo.stop();
    });
    this.on = false;
  }
}
