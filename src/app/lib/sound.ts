"use client";

/**
 * Generative ambience, built with the Web Audio API (no audio files):
 * a dark detuned pad cycling Am – F – C – G, occasional "plucked silk" notes
 * through a delay, a filter that opens up when you scroll fast, and soft
 * hover blips. Nothing plays until the visitor turns it on.
 */

type Engine = {
  ctx: AudioContext;
  master: GainNode;
  filter: BiquadFilterNode;
  pluckBus: GainNode;
  voices: OscillatorNode[][];
  timers: number[];
  raf: number;
};

let eng: Engine | null = null;
let enabled = false;
const listeners = new Set<(on: boolean) => void>();

const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);
const CHORDS = [
  [45, 48, 52], // Am
  [41, 45, 48], // F
  [48, 52, 55], // C
  [43, 47, 50], // G
];
const PLUCKS = [69, 72, 74, 76, 79, 81]; // A minor pentatonic

function build(): Engine {
  const ctx = new AudioContext();
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 700;
  filter.Q.value = 0.8;
  filter.connect(master);

  // slow breathing on the filter
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.value = 0.06;
  lfoGain.gain.value = 260;
  lfo.connect(lfoGain).connect(filter.frequency);
  lfo.start();

  // echo for the plucks
  const delay = ctx.createDelay(1);
  delay.delayTime.value = 0.42;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.38;
  delay.connect(feedback).connect(delay);
  delay.connect(master);
  const pluckBus = ctx.createGain();
  pluckBus.gain.value = 0.9;
  pluckBus.connect(filter);
  pluckBus.connect(delay);

  // pad: three voices, two detuned saws each
  const voices = CHORDS[0].map((note) => {
    const g = ctx.createGain();
    g.gain.value = 0.05;
    g.connect(filter);
    return [-7, 7].map((cents) => {
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.value = hz(note);
      o.detune.value = cents;
      o.connect(g);
      o.start();
      return o;
    });
  });

  return { ctx, master, filter, pluckBus, voices, timers: [], raf: 0 };
}

function pluck(e: Engine) {
  const t = e.ctx.currentTime;
  const o = e.ctx.createOscillator();
  const g = e.ctx.createGain();
  o.type = "triangle";
  o.frequency.value = hz(PLUCKS[(Math.random() * PLUCKS.length) | 0]);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(0.09, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
  o.connect(g).connect(e.pluckBus);
  o.start(t);
  o.stop(t + 1.7);
}

function schedule(e: Engine) {
  let step = 0;
  const chordTimer = window.setInterval(() => {
    step = (step + 1) % CHORDS.length;
    const t = e.ctx.currentTime;
    CHORDS[step].forEach((note, i) =>
      e.voices[i].forEach((o) => o.frequency.setTargetAtTime(hz(note), t, 0.8))
    );
  }, 8000);
  const pluckLoop = () => {
    if (!enabled) return;
    pluck(e);
    e.timers.push(window.setTimeout(pluckLoop, 1200 + Math.random() * 2600));
  };
  e.timers.push(chordTimer, window.setTimeout(pluckLoop, 1500));

  // scroll speed opens the filter
  let last = window.scrollY;
  let level = 0;
  const tick = () => {
    const v = Math.abs(window.scrollY - last);
    last = window.scrollY;
    level += (Math.min(v, 60) - level) * 0.1;
    e.filter.frequency.setTargetAtTime(700 + level * 45, e.ctx.currentTime, 0.1);
    e.raf = requestAnimationFrame(tick);
  };
  e.raf = requestAnimationFrame(tick);
}

export async function setSound(on: boolean) {
  enabled = on;
  listeners.forEach((l) => l(on));
  if (on) {
    if (!eng) eng = build();
    await eng.ctx.resume();
    eng.timers.forEach((t) => {
      window.clearInterval(t);
      window.clearTimeout(t);
    });
    eng.timers = [];
    cancelAnimationFrame(eng.raf);
    schedule(eng);
    eng.master.gain.setTargetAtTime(0.22, eng.ctx.currentTime, 0.6);
  } else if (eng) {
    const e = eng;
    e.master.gain.setTargetAtTime(0, e.ctx.currentTime, 0.25);
    e.timers.forEach((t) => {
      window.clearInterval(t);
      window.clearTimeout(t);
    });
    e.timers = [];
    cancelAnimationFrame(e.raf);
    window.setTimeout(() => {
      if (!enabled) e.ctx.suspend();
    }, 1200);
  }
}

export function soundOn() {
  return enabled;
}

export function onSoundChange(cb: (on: boolean) => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

/** A tiny tick for hovers; silent unless sound is on. */
export function blip(pitch = 1) {
  if (!enabled || !eng) return;
  const t = eng.ctx.currentTime;
  const o = eng.ctx.createOscillator();
  const g = eng.ctx.createGain();
  o.type = "sine";
  o.frequency.value = 1400 * pitch;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.05, t + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
  o.connect(g).connect(eng.master);
  o.start(t);
  o.stop(t + 0.08);
}
