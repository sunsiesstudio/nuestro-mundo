// Seis canciones originales que se tocan en directo con Web Audio.
// Cada una es un pequeño secuenciador: acordes, bajo, melodía y percusión
// generados con osciladores y ruido. La melodía se varía con una semilla por compás,
// así que cada bucle de 8 compases se repite igual y suena a canción, no a ruido.

export const SONGS = [
  {id: 'bosque', name: 'Bosque élfico', mood: 'Arpa y flauta entre árboles', a: '#8fc59b', b: '#d6c6f2'},
  {id: 'nana', name: 'Nana de luna', mood: 'Caja de música para dormir', a: '#b4ddea', b: '#f6dd9b'},
  {id: 'tren', name: 'Viaje en tren', mood: 'Alegre, de ventanilla y bocadillo', a: '#f6dd9b', b: '#f2c3ae'},
  {id: 'mar', name: 'Mar en calma', mood: 'Olas, pads y campanitas', a: '#9fe3da', b: '#5f9fcf'},
  {id: 'fiesta', name: 'Fiesta de pueblo', mood: 'Acordeón, pandereta y baile', a: '#f5c6d4', b: '#e6c068'},
  {id: 'estrellas', name: 'Noche de estrellas', mood: 'Lo-fi tranquilo con crepitar de vinilo', a: '#302b70', b: '#b9a6e6'},
];

const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
const seeded = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

export function createSongPlayer(ctx, out) {
  const master = ctx.createGain(); master.gain.value = 0; master.connect(out);
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3; comp.connect(master);
  const bus = ctx.createGain(); bus.gain.value = .8;
  const dry = ctx.createGain(); dry.gain.value = .85; bus.connect(dry); dry.connect(comp);
  const conv = ctx.createConvolver(); conv.buffer = impulse(3.2, 2.4); const wet = ctx.createGain(); wet.gain.value = .32; bus.connect(conv); conv.connect(wet); wet.connect(comp);
  const noiseBuf = (() => { const b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; })();

  function impulse(sec, decay) {
    const n = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, decay); }
    return b;
  }
  const env = (g, t, a, peak, d, sustain = 0.0001) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(peak, .0002), t + a); g.gain.exponentialRampToValueAtTime(Math.max(sustain, .0001), t + a + d); };
  const osc = (type, f, t, stop, dest, detune = 0) => { const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = detune; o.connect(dest); o.start(t); o.stop(stop); return o; };
  const lp = (f, q = .7) => { const x = ctx.createBiquadFilter(); x.type = 'lowpass'; x.frequency.value = f; x.Q.value = q; return x; };

  const I = {
    pluck(t, m, vel = .3, dur = 1.2, bright = 3) { const g = ctx.createGain(), f = lp(mtof(m) * bright); f.connect(g); g.connect(bus); env(g, t, .004, vel, dur); osc('triangle', mtof(m), t, t + dur + .1, f); osc('sine', mtof(m) * 2, t, t + dur * .5, f); },
    bell(t, m, vel = .2, dur = 2.2) { const g = ctx.createGain(); g.connect(bus); env(g, t, .003, vel, dur); [[1, .6], [2.76, .22], [5.4, .08]].forEach(([r, a]) => { const gg = ctx.createGain(); gg.gain.value = a; gg.connect(g); osc('sine', mtof(m) * r, t, t + dur + .1, gg); }); },
    pad(t, notes, dur, vel = .06, cut = 900) { const g = ctx.createGain(), f = lp(cut); f.connect(g); g.connect(bus); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + Math.min(1.2, dur * .4)); g.gain.setValueAtTime(vel, t + dur * .75); g.gain.exponentialRampToValueAtTime(.0001, t + dur + .8);
      for (const n of notes) { osc('sawtooth', mtof(n), t, t + dur + .9, f, -7); osc('sawtooth', mtof(n), t, t + dur + .9, f, 7); } },
    bass(t, m, dur = .4, vel = .3) { const g = ctx.createGain(), f = lp(500); f.connect(g); g.connect(bus); env(g, t, .01, vel, dur, vel * .3); g.gain.exponentialRampToValueAtTime(.0001, t + dur + .08); osc('triangle', mtof(m), t, t + dur + .1, f); osc('sine', mtof(m - 12), t, t + dur + .1, f); },
    lead(t, m, dur, vel = .12, type = 'sine', vib = 6) { const g = ctx.createGain(); g.connect(bus); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vel, t + .05); g.gain.setValueAtTime(vel, t + dur * .7); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      const f = type === 'sine' ? g : (() => { const x = lp(2200); x.connect(g); return x; })();
      const o = osc(type, mtof(m), t, t + dur + .05, f); const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 5.2; lg.gain.value = vib; lfo.connect(lg); lg.connect(o.detune); lfo.start(t); lfo.stop(t + dur + .05); },
    keys(t, notes, dur, vel = .07) { for (const n of notes) { const g = ctx.createGain(); g.connect(bus); env(g, t, .008, vel, dur, vel * .2); g.gain.exponentialRampToValueAtTime(.0001, t + dur + .3); osc('sine', mtof(n), t, t + dur + .35, g); const g2 = ctx.createGain(); g2.gain.value = .25; g2.connect(g); osc('sine', mtof(n) * 2, t, t + dur * .4, g2, 3); } },
    noise(t, dur, vel, type, freq, q = 1) { const s = ctx.createBufferSource(); s.buffer = noiseBuf; const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; const g = ctx.createGain(); s.connect(f); f.connect(g); g.connect(dry); env(g, t, .002, vel, dur); s.start(t, Math.random()); s.stop(t + dur + .05); },
    kick(t, vel = .5) { const g = ctx.createGain(); g.connect(dry); env(g, t, .002, vel, .32); const o = osc('sine', 130, t, t + .4, g); o.frequency.exponentialRampToValueAtTime(42, t + .14); },
    snare(t, vel = .2) { I.noise(t, .16, vel, 'bandpass', 1900, .8); const g = ctx.createGain(); g.connect(dry); env(g, t, .002, vel * .6, .08); osc('triangle', 190, t, t + .1, g); },
    hat(t, vel = .06) { I.noise(t, .04, vel, 'highpass', 7500); },
    shaker(t, vel = .05) { I.noise(t, .07, vel, 'bandpass', 9000, 1.5); },
  };

  // ambient loops (waves, vinyl crackle)
  let ambient = [];
  function startWaves(vel = .07) {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true; const f = lp(420); const g = ctx.createGain(); g.gain.value = vel;
    const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = .09; lg.gain.value = vel * .9; lfo.connect(lg); lg.connect(g.gain);
    s.connect(f); f.connect(g); g.connect(comp); s.start(); lfo.start(); ambient.push(s, lfo);
  }
  function startCrackle(vel = .035) {
    const n = ctx.sampleRate * 3, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() < .0009 ? (Math.random() * 2 - 1) : (Math.random() * 2 - 1) * .015;
    const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1200; const g = ctx.createGain(); g.gain.value = vel;
    s.connect(f); f.connect(g); g.connect(comp); s.start(); ambient.push(s);
  }

  const scale = (root, steps) => i => { const o = Math.floor(i / steps.length); return root + steps[((i % steps.length) + steps.length) % steps.length] + 12 * o; };
  const TRACKS = {
    bosque: { bpm: 84, div: 4, bar: 16,
      chords: [[50, 57, 62, 65], [48, 55, 60, 64], [46, 53, 58, 62], [48, 55, 60, 67]],
      step(s, t, sp, b) { const c = this.chords[b % 4], deg = scale(62, [0, 2, 3, 5, 7, 9, 10]);
        if (s === 0) { I.pad(t, c.map(n => n + 12), sp * 16, .045, 1100); I.bass(t, c[0] - 12, sp * 7, .22); }
        if (s === 8) I.bass(t, c[0] - 5, sp * 6, .16);
        if (s % 2 === 0) { const arp = [0, 1, 2, 3, 2, 1, 3, 2][(s / 2) % 8]; I.pluck(t, c[arp] + 24 - (arp === 3 ? 12 : 0), .16, 1.4, 4); }
        if (b % 8 >= 4 && s % 4 === 0 && seeded(b % 8, s) < .7) { const i = Math.floor(seeded(s, b % 8 + 9) * 7) + 4; I.lead(t, deg(i), sp * (s % 8 === 0 ? 6 : 3), .1, 'sine', 9); }
      } },
    nana: { bpm: 66, div: 2, bar: 6,
      chords: [[48, 55, 64], [45, 52, 60], [41, 48, 57], [43, 50, 59]],
      tune: [[76, 74, 72, 74, 76, 76], [76, 74, 72, 72, 71, 72], [77, 76, 74, 72, 74, 77], [76, 74, 71, 72, 74, 74], [79, 77, 76, 77, 76, 74], [72, 74, 76, 74, 72, 69], [69, 71, 72, 74, 76, 74], [72, 71, 72, 72, 0, 0]],
      step(s, t, sp, b) { const c = this.chords[b % 4];
        if (s === 0) { I.pad(t, c.map(n => n + 12), sp * 6, .03, 800); I.bass(t, c[0] - 12, sp * 5, .14); }
        if (s === 2 || s === 4) I.pluck(t, c[1 + (s === 4 ? 1 : 0)] + 12, .07, .9, 2);
        const n = this.tune[b % 8][s]; if (n && (s % 2 === 0 || seeded(b % 8, s) < .6)) I.bell(t, n + 12, .14, 2.4);
      } },
    tren: { bpm: 116, div: 4, bar: 16,
      chords: [[55, 59, 62], [50, 54, 57], [52, 55, 59], [48, 52, 55]],
      tune: [79, 81, 83, 81, 79, 76, 74, 76, 79, 79, 81, 83, 86, 83, 81, 79],
      step(s, t, sp, b) { const c = this.chords[b % 4];
        if (s % 8 === 0) I.kick(t, .5); if (s === 4 || s === 12) I.snare(t, .16); if (s % 2 === 1) I.hat(t, .05); I.shaker(t, s % 4 === 0 ? .04 : .022);
        if (s % 2 === 0) I.bass(t, c[0] - 12 + (s % 4 === 2 ? 12 : 0), sp * 1.6, .26);
        if (s % 4 === 2) I.keys(t, c.map(n => n + 12), sp * 1.2, .05);
        if (b % 8 >= 2 && s % 2 === 0 && seeded(b % 4, s) < .75) { const n = this.tune[(s / 2 + (b % 2) * 8) % 16]; I.lead(t, n, sp * 1.8, .08, 'square', 4); }
      } },
    mar: { bpm: 56, div: 2, bar: 16,
      start() { startWaves(.08); },
      chords: [[52, 59, 63, 68], [49, 56, 59, 64], [45, 52, 56, 61], [47, 54, 57, 63]],
      step(s, t, sp, b) { const c = this.chords[b % 4], pent = scale(76, [0, 2, 4, 7, 9]);
        if (s === 0) { I.pad(t, c, sp * 16, .05, 700); I.bass(t, c[0] - 12, sp * 12, .12); }
        if (seeded(b % 8, s) < .2) I.bell(t, pent(Math.floor(seeded(s, b % 8 + 3) * 8)), .09, 3.2);
        if (s === 8) I.pad(t, [c[1] + 12, c[3] + 12], sp * 8, .025, 1200);
      } },
    fiesta: { bpm: 140, div: 2, bar: 8,
      chords: [[45, 52, 57, 60], [40, 47, 56, 59], [45, 52, 57, 60], [40, 47, 56, 59], [38, 50, 53, 57], [45, 52, 57, 60], [40, 47, 56, 59], [45, 52, 57, 60]],
      tune: [[69, 71, 72, 74, 76, 74, 72, 71], [68, 71, 74, 76, 74, 71, 68, 71], [69, 72, 76, 81, 79, 77, 76, 74], [76, 74, 72, 71, 72, 71, 69, 68], [74, 77, 81, 77, 74, 72, 74, 77], [76, 72, 69, 72, 76, 79, 81, 76], [74, 72, 71, 68, 71, 74, 76, 71], [69, 69, 72, 69, 0, 0, 0, 0]],
      step(s, t, sp, b) { const c = this.chords[b % 8];
        if (s % 4 === 0) I.bass(t, c[0] - 12 + (s === 4 ? 7 : 0), sp * 1.5, .3); if (s % 4 === 2) I.keys(t, c.slice(1).map(n => n + 12), sp * .8, .05);
        I.shaker(t, s % 2 === 0 ? .07 : .04); if (s % 4 === 0) I.kick(t, .3); if (s === 6) I.snare(t, .1);
        const n = this.tune[b % 8][s]; if (n) I.lead(t, n, sp * .95, .07, 'sawtooth', 12);
      } },
    estrellas: { bpm: 78, div: 4, bar: 16, swing: .14,
      start() { startCrackle(.04); },
      chords: [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]],
      step(s, t, sp, b) { const c = this.chords[b % 4], pent = scale(72, [0, 2, 4, 7, 9]);
        if (s === 0) I.keys(t, c.map(n => n + 12), sp * 9, .06); if (s === 10) I.keys(t, c.slice(1).map(n => n + 12), sp * 5, .045);
        if (s === 0 || s === 7 || s === 10) I.kick(t, .38); if (s === 4 || s === 12) I.snare(t, .12); if (s % 2 === 0) I.hat(t, .035);
        if (s === 0 || s === 8) I.bass(t, c[0] - 12 + (s === 8 ? 7 : 0), sp * 6, .22);
        if (b % 8 >= 4 && s % 2 === 0 && seeded(b % 8, s) < .35) I.lead(t, pent(Math.floor(seeded(s, b % 8 + 1) * 7)), sp * 3, .07, 'sine', 3);
      } },
  };

  let timer = null, tr = null, step = 0, nextT = 0, current = null;
  function tick() {
    const sp = 60 / tr.bpm / tr.div;
    while (nextT < ctx.currentTime + .15) {
      const s = step % tr.bar, b = Math.floor(step / tr.bar);
      try { tr.step(s, nextT, sp, b); } catch (e) {}
      step++;
      nextT += tr.swing ? sp * (s % 2 === 0 ? 1 + tr.swing : 1 - tr.swing) : sp;
    }
  }
  return {
    get current() { return current; },
    play(id) {
      this.stop(true); tr = TRACKS[id]; if (!tr) return; current = id; step = 0; nextT = ctx.currentTime + .08;
      master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(.9, ctx.currentTime, .25);
      if (tr.start) tr.start(); tick(); timer = setInterval(tick, 25);
    },
    stop(instant) {
      if (timer) clearInterval(timer); timer = null; current = null;
      master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0, ctx.currentTime, instant ? .02 : .3);
      const old = ambient; ambient = []; setTimeout(() => old.forEach(n => { try { n.stop(); } catch (e) {} }), instant ? 60 : 1200);
    },
  };
}
