// Vinilo en la esquina: gira cuando suena algo y dibuja un anillo de barras con la música real.
// Se puede elegir una de las 6 canciones generadas (songs.js) o subir una canción propia.
import {SONGS, createSongPlayer} from './songs.js?v=202612042257';

export function initMusic({openSheet, loadSong, saveSong, saveChoice}) {
  const $ = s => document.querySelector(s);
  const disc = $('#vinyl'), cv = $('#viz'), label = $('#vinylLabel');
  const g = cv.getContext('2d');
  const audio = new Audio(); audio.loop = true; audio.preload = 'auto';
  let ctx = null, an = null, data = null, songs = null, playing = false;
  let choice = null; // {kind:'song', id} | {kind:'file', name}
  let fileBlob = null, fileName = '';

  function ensureCtx() {
    if (ctx) return true;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      an = ctx.createAnalyser(); an.fftSize = 128; an.smoothingTimeConstant = .78; an.connect(ctx.destination);
      data = new Uint8Array(an.frequencyBinCount);
      ctx.createMediaElementSource(audio).connect(an);
      songs = createSongPlayer(ctx, an);
      return true;
    } catch (e) { ctx = null; return false; }
  }
  const nameOf = c => !c ? '' : c.kind === 'song' ? (SONGS.find(s => s.id === c.id) || {}).name || '' : (c.name || 'Tu canción');
  function ui() {
    disc.classList.toggle('on', playing); disc.setAttribute('aria-label', playing ? 'Pausar música' : 'Poner música');
    label.textContent = choice ? nameOf(choice) : 'Música';
    $('#mNow').textContent = choice ? (playing ? 'Suena: ' : 'En pausa: ') + nameOf(choice) : 'Elige una canción para tu mundo.';
    $('#mStop').hidden = true; const mp = $('#mPlay'); mp.hidden = !choice; mp.classList.toggle('on', playing); mp.setAttribute('aria-label', playing ? 'Pausar' : 'Poner música');
    document.querySelectorAll('#songs button').forEach(b => b.setAttribute('aria-pressed', !!(choice && choice.kind === 'song' && choice.id === b.dataset.id)));
    $('#mFileBtn').textContent = choice && choice.kind === 'file' ? 'Cambiar canción' : 'Elegir archivo';
  }
  async function play() {
    if (!choice || !ensureCtx()) return;
    try { if (ctx.state === 'suspended') await ctx.resume(); } catch (e) {}
    if (choice.kind === 'song') { audio.pause(); songs.play(choice.id); playing = true; }
    else if (fileBlob) { songs.stop(true); try { await audio.play(); playing = true; } catch (e) { playing = false; } }
    ui();
  }
  function pause() { if (songs) songs.stop(); audio.pause(); playing = false; ui(); }

  // song cards
  const box = $('#songs'); box.replaceChildren();
  for (const s of SONGS) {
    const b = document.createElement('button'); b.dataset.id = s.id;
    const art = document.createElement('span'); art.className = 'art'; art.style.background = `radial-gradient(circle at 50% 50%, #fffaf0 0 9%, transparent 10%), radial-gradient(circle at 30% 25%, ${s.a}, ${s.b})`;
    const t = document.createElement('span'); const n = document.createElement('b'); n.textContent = s.name; const m = document.createElement('small'); m.textContent = s.mood; t.append(n, m);
    b.append(art, t); box.append(b);
    b.onclick = async () => { if (playing && choice && choice.kind === 'song' && choice.id === s.id) { pause(); return; } choice = {kind: 'song', id: s.id}; await play(); saveChoice && saveChoice(choice); };
  }
  disc.onclick = () => { ui(); openSheet('#musicSheet'); };
  label.onclick = () => { ui(); openSheet('#musicSheet'); };
  $('#mStop').onclick = pause;
  $('#mPlay').onclick = () => { if (playing) pause(); else play(); };
  $('#mFileBtn').onclick = () => $('#mFile').click();
  $('#mFile').onchange = async e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    $('#mStatus').textContent = '';
    setFile(f, f.name); choice = {kind: 'file', name: fileName}; await play();
    if (saveSong) { $('#mStatus').textContent = 'Guardando…'; const ok = await saveSong(f, fileName); $('#mStatus').textContent = ok ? 'Guardada.' : 'Suena ahora, pero no se ha podido guardar para la próxima vez.'; }
    saveChoice && saveChoice(choice);
  };
  function setFile(blob, name) { if (audio.src) URL.revokeObjectURL(audio.src); fileBlob = blob; fileName = (name || '').replace(/\.[a-z0-9]+$/i, ''); audio.src = URL.createObjectURL(blob); }

  // visualizer
  const N = 48, lv = new Float32Array(N);
  function draw() {
    const dpr = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight;
    if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2, r0 = W * .34;
    let live = false;
    if (playing && an) { an.getByteFrequencyData(data); for (let i = 0; i < data.length; i++) if (data[i] > 2) { live = true; break; } }
    const t = performance.now() / 1000;
    for (let i = 0; i < N; i++) {
      const k = i < N / 2 ? i : N - 1 - i; // mirror so lows sit at the top and bottom
      // Some phones (iOS Safari) can return silence from the analyser: then animate to a soft beat instead.
      const v = !playing ? 0 : live ? data[Math.min(data.length - 1, Math.floor(k / (N / 2) * data.length * .7))] / 255
        : .25 + .3 * Math.pow(Math.max(0, Math.sin(t * Math.PI * 2 * 1.4)), 4) * (1 - k / N) + .18 * Math.abs(Math.sin(t * 2.6 + i * 1.3) * Math.sin(t * 1.1 + i * .7));
      lv[i] += (v - lv[i]) * .3;
      const a = i / N * Math.PI * 2 - Math.PI / 2, len = 2 + lv[i] * W * .15;
      g.strokeStyle = `hsla(${262 + lv[i] * 80 + k * 2},85%,${80 - lv[i] * 12}%,${.3 + lv[i] * .7})`;
      g.lineWidth = 3; g.lineCap = 'round'; g.beginPath();
      g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * (r0 + len), cy + Math.sin(a) * (r0 + len)); g.stroke();
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);

  ui();
  return {
    async setChoice(c) {
      if (!c || (choice && JSON.stringify(c) === JSON.stringify(choice))) return;
      if (c.kind === 'file') { try { const s = loadSong && await loadSong(); if (s && s.blob) { setFile(s.blob, s.name); choice = {kind: 'file', name: fileName}; } } catch (e) {} }
      else if (c.kind === 'song' && SONGS.find(s => s.id === c.id)) choice = c;
      ui();
    },
    play, pause,
    get hasChoice() { return !!choice; },
  };
}
