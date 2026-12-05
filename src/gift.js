// Papeles de regalo y la animación de abrir el regalo.

const svg = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const star = (x, y, r, c) => `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z" fill="${c}"/>`;
const flower = (x, y, r, c, m) => [0, 72, 144, 216, 288].map(a => `<circle cx="${x + Math.cos(a * Math.PI / 180) * r}" cy="${y + Math.sin(a * Math.PI / 180) * r}" r="${r * .75}" fill="${c}"/>`).join('') + `<circle cx="${x}" cy="${y}" r="${r * .55}" fill="${m}"/>`;

export const PAPERS = [
  {id: 'estrellas', name: 'Noche estrellada', bg: '#302b70', ribbon: '#e9c46a', bow: '#f3d88f',
    pat: svg(`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48">${star(12, 12, 6, '#f3d88f')}${star(36, 34, 4, '#f3d88f')}<circle cx="34" cy="10" r="1.4" fill="#fff"/><circle cx="8" cy="36" r="1.2" fill="#d9ccff"/><circle cx="24" cy="24" r="1" fill="#fff"/></svg>`)},
  {id: 'gatitos', name: 'Gatitos', bg: '#1c1a22', ribbon: '#f5c6d4', bow: '#f8d3df',
    pat: svg(`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><g transform="translate(12 14)"><path d="M-7 -2 L-6 -10 L-2 -5 L2 -5 L6 -10 L7 -2 Q8 6 0 7 Q-8 6 -7 -2Z" fill="#fff"/><circle cx="-2.6" cy="0" r="1" fill="#6f5a7a"/><circle cx="2.6" cy="0" r="1" fill="#6f5a7a"/><path d="M-1 2.4 L1 2.4 L0 3.4Z" fill="#e98fb0"/></g><g transform="translate(36 38)"><path d="M-7 -2 L-6 -10 L-2 -5 L2 -5 L6 -10 L7 -2 Q8 6 0 7 Q-8 6 -7 -2Z" fill="#fbe3c4"/><circle cx="-2.6" cy="0" r="1" fill="#6f5a7a"/><circle cx="2.6" cy="0" r="1" fill="#6f5a7a"/><path d="M-1 2.4 L1 2.4 L0 3.4Z" fill="#e98fb0"/></g><circle cx="38" cy="10" r="1.6" fill="#fff"/><path d="M10 40c-1.5-2-4.5-.7-3 1.4l3 3 3-3c1.5-2.1-1.5-3.4-3-1.4z" fill="#fff" opacity=".85"/></svg>`)},
  {id: 'lunares', name: 'Lunares menta', bg: '#b8e6c4', ribbon: '#e98fb0', bow: '#f5b3c8',
    pat: svg(`<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30"><circle cx="7.5" cy="7.5" r="4" fill="#fff"/><circle cx="22.5" cy="22.5" r="4" fill="#fff"/></svg>`)},
  {id: 'rayas', name: 'Rayas lila', bg: '#d6c6f2', ribbon: '#7a64b4', bow: '#9a86d6',
    pat: svg(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><path d="M-6 30L30 -6M-6 6L6 -6M18 30L30 18" stroke="#fff" stroke-width="5"/></svg>`)},
  {id: 'hojas', name: 'Bosque élfico', bg: '#8fc59b', ribbon: '#e6c068', bow: '#f3d88f',
    pat: svg(`<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><ellipse cx="10" cy="10" rx="7" ry="3" fill="#5f9d74" transform="rotate(-35 10 10)"/><ellipse cx="30" cy="28" rx="7" ry="3" fill="#a9dcb6" transform="rotate(35 30 28)"/><circle cx="31" cy="9" r="1.5" fill="#f3d88f"/></svg>`)},
  {id: 'cuadros', name: 'Vichy de fresa', bg: '#fbf1e3', ribbon: '#d9534f', bow: '#e67470',
    pat: svg(`<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><rect width="14" height="28" fill="#e98f8f" opacity=".35"/><rect width="28" height="14" fill="#e98f8f" opacity=".35"/></svg>`)},
  {id: 'corazones', name: 'Corazones', bg: '#fbd6dc', ribbon: '#c94f6d', bow: '#e47b93',
    pat: svg(`<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><path d="M10 14c-3-5-10-2-7 3l7 7 7-7c3-5-4-8-7-3z" fill="#f08aa2"/><path d="M30 34c-2-3-7-1-5 2l5 5 5-5c2-3-3-5-5-2z" fill="#fff"/></svg>`)},
  {id: 'flores', name: 'Flores silvestres', bg: '#fff4d6', ribbon: '#7aa86f', bow: '#a6cf98',
    pat: svg(`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48">${flower(12, 12, 4, '#f5a3b8', '#f3d88f')}${flower(36, 34, 3.4, '#b9a6e6', '#fff')}<circle cx="36" cy="10" r="1.6" fill="#7aa86f"/><circle cx="10" cy="38" r="1.6" fill="#7aa86f"/></svg>`)},
  {id: 'luna', name: 'Lunas doradas', bg: '#1f3b5c', ribbon: '#e9c46a', bow: '#f3d88f',
    pat: svg(`<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44"><path d="M14 6a8 8 0 1 0 6 13a7 7 0 1 1-6-13z" fill="#f3d88f"/><circle cx="34" cy="30" r="1.6" fill="#fff"/><circle cx="30" cy="12" r="1" fill="#cfe8ff"/>${star(32, 36, 3, '#f3d88f')}</svg>`)},
];
export const paperById = id => PAPERS.find(p => p.id === id) || PAPERS[0];
export const paperStyle = p => `background-color:${p.bg};background-image:${p.pat}`;

function el(tag, cls, parent, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.append(e); return e; }

export function giftBox(paper, parent) {
  const box = el('div', 'gift', parent);
  box.style.setProperty('--rib', paper.ribbon); box.style.setProperty('--bow', paper.bow);
  const body = el('div', 'g-body', box);
  for (const side of ['l', 'r']) { const h = el('div', 'g-half ' + side, body); h.setAttribute('style', paperStyle(paper)); el('i', 'g-rib-v', h); el('i', 'g-rib-h', h); }
  const lid = el('div', 'g-lid', box); lid.setAttribute('style', paperStyle(paper)); el('i', 'g-rib-v', lid);
  const bow = el('div', 'g-bow', lid);
  // Lazo: dos lazadas con pliegue, dos colas y nudo, todo con el color de la cinta
  bow.innerHTML = `<svg viewBox="0 0 120 64" aria-hidden="true">
    <path d="M58 40 L40 62 L33 54 L50 38Z" fill="${paper.ribbon}"/><path d="M62 40 L80 62 L87 54 L70 38Z" fill="${paper.ribbon}"/>
    <path d="M60 36 C46 14 20 4 12 16 C5 27 22 44 60 38Z" fill="${paper.bow}" stroke="${paper.ribbon}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M60 36 C74 14 100 4 108 16 C115 27 98 44 60 38Z" fill="${paper.bow}" stroke="${paper.ribbon}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M56 34 C44 24 30 18 22 20" fill="none" stroke="${paper.ribbon}" stroke-width="2.5" stroke-linecap="round" opacity=".55"/>
    <path d="M64 34 C76 24 90 18 98 20" fill="none" stroke="${paper.ribbon}" stroke-width="2.5" stroke-linecap="round" opacity=".55"/>
    <ellipse cx="60" cy="37" rx="9" ry="8" fill="${paper.ribbon}"/><ellipse cx="58" cy="35" rx="3" ry="2" fill="#fff" opacity=".35"/></svg>`;
  return box;
}

export function playGift({paper, to, from, msg}, {onOpen, preview} = {}) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const p = paperById(paper);
  const ov = el('div', 'gift-ov', document.body);
  document.body.classList.add('gifting');
  const stage = el('div', 'gift-stage', ov);
  el('p', 'gift-kicker', stage, to ? `Para ${to}` : 'Tienes un regalo');
  const wrap = el('div', 'gift-wrap', stage);
  const light = el('div', 'g-light', wrap);
  const box = giftBox(p, wrap);
  const hint = el('p', 'gift-hint', stage, 'Toca el regalo para abrirlo');
  const env = el('div', 'env', stage); env.hidden = true;
  for (let i = 0; i < 26; i++) { const s = el('i', 'gsparkle', ov); s.style.left = Math.random() * 100 + '%'; s.style.top = Math.random() * 100 + '%'; s.style.animationDelay = (Math.random() * 3).toFixed(2) + 's'; }
  const letter = el('div', 'letter', env);
  if (to) el('p', 'l-to', letter, `Para ${to}`);
  el('p', 'l-msg', letter, msg || 'Un mundo con todos nuestros lugares.');
  if (from) el('p', 'l-from', letter, `De ${from}`);
  el('div', 'env-back', env); el('div', 'env-front', env); el('div', 'env-flap', env);
  let draftB = null, row = stage;
  if (preview) { row = el('div', 'gift-row', stage); draftB = el('button', 'gift-draft', row, 'Guardar borrador'); draftB.hidden = true; }
  const go = el('button', 'gift-go', row, preview ? 'Mandar ya' : 'Ver nuestro mundo'); go.hidden = true;
  let closeX = null;
  if (preview) { el('p', 'gift-prev', ov, 'Vista previa'); closeX = el('button', 'gift-x', ov, '✕'); closeX.setAttribute('aria-label', 'Cerrar la vista previa'); }
  return new Promise(resolve => {
    let opened = false;
    const open = () => {
      if (opened) return; opened = true; hint.textContent = '';
      box.classList.add('shake');
      setTimeout(() => {
        box.classList.add('open'); light.classList.add('on');
        for (let i = 0; i < 46; i++) {
          const c = el('i', 'confetti', wrap); const a = Math.random() * Math.PI * 2, d = 90 + Math.random() * 170;
          c.style.setProperty('--x', Math.cos(a) * d + 'px'); c.style.setProperty('--y', Math.sin(a) * d - 60 + 'px');
          c.style.background = [p.ribbon, p.bow, '#fff', '#f3d88f', '#d6c6f2', '#f5c6d4'][i % 6]; c.style.animationDelay = Math.random() * .15 + 's';
        }
      }, reduce ? 0 : 520);
      setTimeout(() => { wrap.classList.add('gone'); env.hidden = false; { const lift = Math.max(60, letter.offsetHeight - 26); letter.style.setProperty('--lift', -lift + 'px'); env.style.marginTop = (lift + 14) + 'px'; } requestAnimationFrame(() => env.classList.add('in')); ov.classList.add('see'); if (onOpen) onOpen(); }, reduce ? 50 : 1500);
      setTimeout(() => env.classList.add('open'), reduce ? 100 : 2150);
      setTimeout(() => { go.hidden = false; if (draftB) draftB.hidden = false; requestAnimationFrame(() => { go.classList.add('in'); if (draftB) draftB.classList.add('in'); }); }, reduce ? 150 : 2900);
    };
    wrap.onclick = open; wrap.tabIndex = 0; wrap.setAttribute('role', 'button'); wrap.setAttribute('aria-label', 'Abrir el regalo');
    wrap.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') open(); };
    const done = (act) => { ov.classList.add('out'); document.body.classList.remove('gifting'); setTimeout(() => ov.remove(), 700); resolve(act); };
    go.onclick = () => done(preview ? 'send' : 'go'); if (closeX) closeX.onclick = () => done('edit'); if (draftB) draftB.onclick = () => done('draft');
  });
}
