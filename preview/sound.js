// Simulation sounds, synthesised with Web Audio (no sound files to download).
// Off by default so a room of 30-40 iPads stays quiet until a student opts in.
import { catalog, coilTypes } from './catalog.js?v=f8ea7801';

const KEY = 'relaylab.sound';
const isBuzzer = (c) => /buzzer|bell|ring|siren|horn/i.test(c.type);
// Motors and motor-driven machine loads (pumps, fans, conveyors, compressors, hoists).
const isMotor = (c) =>
  (/motor|pump|fan|conveyor|compressor|hoist/i.test(c.type) && !/breaker/i.test(c.type)) ||
  catalog[c.type]?.supply === '3~';

export function createSound() {
  let enabled = false;
  try {
    enabled = localStorage.getItem(KEY) === 'on';
  } catch {}
  let ctx = null,
    master = null,
    buzz = null,
    hum = null,
    noiseBuf = null;
  let prevCoils = null,
    prevFault = false,
    prevTrips = 0;

  function audio() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.6;
    master.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.3, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return ctx;
  }
  const now = () => ctx.currentTime;

  // Mechanical "tok": short low-passed knock plus a soft thump. No bright noise,
  // so it reads as metal armature hitting the core, not an electrical spark.
  function click(strength = 1, on = true) {
    if (!audio()) return;
    const t = now();
    const n = ctx.createBufferSource();
    n.buffer = noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = on ? 1400 : 1800;
    f.Q.value = 0.7;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.32 * strength, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.018);
    n.connect(f).connect(g).connect(master);
    n.start(t);
    n.stop(t + 0.03);
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(on ? 140 : 190, t);
    o.frequency.exponentialRampToValueAtTime(60, t + 0.04);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.5 * strength, t);
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    o.connect(og).connect(master);
    o.start(t);
    o.stop(t + 0.06);
  }

  // Breaker trip / fuse on a short circuit: one hard mechanical snap and a rattle, no crackle.
  function trip() {
    if (!audio()) return;
    click(1.8, true);
    setTimeout(() => click(0.7, false), 70);
  }

  // Continuous voices fade in/out instead of starting and stopping abruptly.
  function voice(build) {
    const g = ctx.createGain();
    g.gain.value = 0;
    g.connect(master);
    return { g, parts: build(g), level: 0 };
  }
  function setLevel(v, level, fade = 0.08) {
    if (!v || v.level === level) return;
    v.level = level;
    v.g.gain.cancelScheduledValues(now());
    v.g.gain.setTargetAtTime(level, now(), fade);
  }

  // Soft pulsing beep, like a panel buzzer, rather than a harsh square wave.
  function buzzVoice() {
    return voice((g) => {
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.value = 880;
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 1600;
      const am = ctx.createGain();
      am.gain.value = 0.6;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 4;
      const depth = ctx.createGain();
      depth.gain.value = 0.4;
      lfo.connect(depth).connect(am.gain);
      o.connect(f).connect(am).connect(g);
      o.start();
      lfo.start();
      return {};
    });
  }
  // Smooth motor run: low sine rumble plus airy fan noise, no buzzy sawtooth.
  function humVoice() {
    return voice((g) => {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = 25;
      const o2 = ctx.createOscillator();
      o2.type = 'sine';
      o2.frequency.value = 100;
      const o2g = ctx.createGain();
      o2g.gain.value = 0.25;
      const n = ctx.createBufferSource();
      n.buffer = noiseBuf;
      n.loop = true;
      const nf = ctx.createBiquadFilter();
      nf.type = 'bandpass';
      nf.frequency.value = 500;
      nf.Q.value = 0.8;
      const ng = ctx.createGain();
      ng.gain.value = 0.35;
      o.connect(g);
      o2.connect(o2g).connect(g);
      n.connect(nf).connect(ng).connect(g);
      o.start();
      o2.start();
      n.start();
      return { rumble: o, air: nf };
    });
  }

  function silence() {
    setLevel(buzz, 0);
    setLevel(hum, 0, 0.25);
  }

  function update({ doc, rt, running, paused }) {
    const active = running || paused;
    if (!active) {
      prevCoils = null;
      prevFault = false;
      prevTrips = 0;
      if (ctx) silence();
      return;
    }
    const coils = {};
    for (const c of doc.components) if (coilTypes.has(c.type)) coils[c.id] = !!rt.tags[c.tag];
    const fault = rt.faults.length > 0,
      tripped = rt.trips?.length || 0;
    if (enabled && audio()) {
      if (ctx.state === 'suspended') ctx.resume();
      // One clack per update, however many coils changed together, so a big circuit doesn't roar.
      let on = 0,
        off = 0;
      for (const [id, v] of Object.entries(coils))
        if (v !== (prevCoils?.[id] ?? false)) v ? on++ : off++;
      if (on) click(Math.min(1.3, 0.8 + on * 0.15), true);
      else if (off) click(Math.min(1.1, 0.6 + off * 0.15), false);
      if ((fault && !prevFault) || tripped > prevTrips) trip();
      const sounding = running && !fault;
      const buzzers = sounding && doc.components.some((c) => isBuzzer(c) && rt.powered[c.id]);
      const motors = sounding
        ? doc.components.filter((c) => isMotor(c) && rt.powered[c.id]).length
        : 0;
      if (buzzers && !buzz) buzz = buzzVoice();
      if (motors && !hum) hum = humVoice();
      setLevel(buzz, buzzers ? 0.09 : 0, 0.02);
      setLevel(hum, motors ? Math.min(0.35, 0.22 + motors * 0.04) : 0, 0.3);
      if (hum) {
        hum.parts.rumble.frequency.setTargetAtTime(motors ? 48 : 20, now(), 0.5);
        hum.parts.air.frequency.setTargetAtTime(motors ? 650 : 250, now(), 0.6);
      }
    }
    prevCoils = coils;
    prevFault = fault;
    prevTrips = tripped;
  }

  function setEnabled(v) {
    enabled = v;
    try {
      localStorage.setItem(KEY, v ? 'on' : 'off');
    } catch {}
    if (v) {
      if (audio() && ctx.state !== 'running') ctx.resume();
    } else if (ctx) silence();
  }
  return {
    update,
    setEnabled,
    get enabled() {
      return enabled;
    },
    click,
  };
}
