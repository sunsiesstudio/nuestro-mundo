// Monumentos "héroe": uno por ciudad, con mucho más detalle y pasados a estilo élfico
// (piedra perla, oro, cristales que brillan, faroles, hiedra y flores alrededor).
// Cada uno se construye con el eje Y hacia arriba y la base en y = 0.

let HALO = null;
function haloTex(THREE) {
  if (HALO) return HALO;
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,250,235,1)'); r.addColorStop(.3, 'rgba(255,230,180,.55)'); r.addColorStop(1, 'rgba(255,220,170,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); HALO = new THREE.CanvasTexture(c); HALO.colorSpace = THREE.SRGBColorSpace; return HALO;
}
function halo(THREE, parent, x, y, z, s, color = '#ffe9b8', op = .8) {
  const m = new THREE.Sprite(new THREE.SpriteMaterial({map: haloTex(THREE), color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: op}));
  m.position.set(x, y, z); m.scale.setScalar(s); parent.add(m); return m;
}

export const HEROES = new Set(['sagrada', 'eiffel', 'bigben', 'colosseo', 'alcala', 'giralda', 'brandenburg', 'windmill', 'belem', 'mosque', 'liberty', 'tokyotower',
  'empire', 'brooklyn', 'towerbridge', 'eye', 'arc', 'notredame', 'batllo', 'parkguell', 'palacio', 'cibeles', 'plazaespana', 'torreoro', 'stpeters', 'pantheon',
  'fernsehturm', 'reichstag', 'canal', 'rijks', 'cristorei', 'elevador', 'galata', 'bluemosque', 'skytree', 'pagoda',
  'gironacat', 'onyar', 'peixateries', 'frauenkirche', 'rathaus', 'allianz', 'sukiennice', 'mariacki', 'wawel', 'pkin', 'zamek', 'zygmunt', 'oslopera', 'oslohall', 'holmenkollen', 'mantownhall', 'beetham', 'mancentral', 'liver', 'livcat', 'albertdock', 'radcliffe', 'tomtower', 'sighs', 'bhamlib', 'selfridges', 'oldjoe', 'fourviere', 'saintjean', 'crayon', 'tyn', 'charles', 'orloj', 'hemisferic', 'serranos', 'micalet', 'seupalma', 'bellver', 'jonquet', 'cadizcat', 'tavira', 'sansebastian', 'alhambra', 'granadacat', 'generalife', 'mezquita', 'puenteromano', 'alcazarcor']);

export function buildHero(k, THREE) {
  const g = new THREE.Group();
  const mats = new Map();
  const M = (c, o = {}) => {
    const key = c + JSON.stringify(o);
    if (!mats.has(key)) mats.set(key, new THREE.MeshStandardMaterial({color: c, roughness: .7, ...o}));
    return mats.get(key);
  };
  const P = {
    stone: '#f4ede0', warm: '#ecdcc0', sand: '#e6d2ad', lilac: '#c9b6ef', mint: '#a8dccf', rose: '#f0bccb',
    slate: '#8f9fd6', sky: '#b4ddea', leaf: '#7cc48f', leaf2: '#9bd6a3', bloom: '#f5c6d4', bloom2: '#f6dd9b',
  };
  const gold = '#e6c068', goldO = {metalness: .5, roughness: .3, emissive: '#5a3c0c', emissiveIntensity: .3};
  const glowO = c => ({emissive: c, emissiveIntensity: .9, roughness: .2, transparent: true, opacity: .92});
  const add = (geo, c, x = 0, y = 0, z = 0, o, parent = g) => { const m = new THREE.Mesh(geo, M(c, o)); m.position.set(x, y, z); parent.add(m); return m; };
  const box = (w, h, d, c, x = 0, y = 0, z = 0, o, p) => add(new THREE.BoxGeometry(w, h, d), c, x, y + h / 2, z, o, p);
  const cyl = (rt, rb, h, c, x = 0, y = 0, z = 0, seg = 16, o, p) => add(new THREE.CylinderGeometry(rt, rb, h, seg), c, x, y + h / 2, z, o, p);
  const cone = (r, h, c, x = 0, y = 0, z = 0, seg = 16, o, p) => add(new THREE.ConeGeometry(r, h, seg), c, x, y + h / 2, z, o, p);
  const sph = (r, c, x = 0, y = 0, z = 0, o, p) => add(new THREE.SphereGeometry(r, 18, 12), c, x, y, z, o, p);
  const dome = (r, c, x = 0, y = 0, z = 0, o, p) => add(new THREE.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), c, x, y, z, o, p);
  const lathe = (pts, c, x = 0, y = 0, z = 0, seg = 24, o, p) => add(new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), seg), c, x, y, z, o, p);
  const torus = (r, t, c, x = 0, y = 0, z = 0, arc = Math.PI * 2, o, p) => { const m = add(new THREE.TorusGeometry(r, t, 8, 32, arc), c, x, y, z, o, p); return m; };
  const ped = (w, h, d, c, x, y, z) => { const sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(0, h); sh.closePath(); const m = add(new THREE.ExtrudeGeometry(sh, {depth: d, bevelEnabled: false}), c, x, y, z - d / 2); return m; };
  const ring = (n, rad, fn, a0 = 0) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * Math.PI * 2; fn(Math.cos(a) * rad, Math.sin(a) * rad, a, i); } };
  const crystal = (x, y, z, s, c = '#d9ccff') => { const m = add(new THREE.OctahedronGeometry(s), c, x, y, z, glowO(c)); m.scale.y = 1.8; halo(THREE, g, x, y, z, s * 9, c, .7); return m; };
  const lantern = (x, z, h = .012) => { cyl(.0006, .0008, h, '#6f6892', x, 0, z, 6); sph(.0017, '#fff1c4', x, h + .0012, z, glowO('#ffd98a')); halo(THREE, g, x, h + .0012, z, .012, '#ffd98a', .6); cone(.0019, .0018, gold, x, h + .0024, z, 8, goldO); };
  const flag = (x, y, z, c) => { cyl(.0004, .0004, .014, gold, x, y, z, 6, goldO); const f = box(.0001, .005, .007, c, x, y + .008, z + .0035); f.material = M(c, {side: THREE.DoubleSide}); };
  const ivy = (x, y, z, r, n = 5) => { for (let i = 0; i < n; i++) sph(r * (.6 + (i % 3) * .2), i % 4 === 0 ? P.bloom : (i % 2 ? P.leaf : P.leaf2), x + Math.sin(i * 2.1) * r, y + i * r * .55, z + Math.cos(i * 1.7) * r); };
  const arch = (x, y, z, w, h, d, c, rotY = 0, p) => { // arco: dos pilares y medio toro
    const grp = new THREE.Group(); grp.position.set(x, y, z); grp.rotation.y = rotY; (p || g).add(grp);
    box(w * .18, h - w / 2, d, c, -w / 2 + w * .09, 0, 0, undefined, grp); box(w * .18, h - w / 2, d, c, w / 2 - w * .09, 0, 0, undefined, grp);
    const t = add(new THREE.TorusGeometry(w / 2 - w * .09, w * .09, 6, 16, Math.PI), c, 0, h - w / 2, 0, undefined, grp); t.scale.z = d / (w * .18);
    return grp;
  };
  // Jardín élfico: plataforma con escalones, césped, flores y faroles.
  const garden = () => {}; // sin plaza: las casas van pegadas al monumento

  switch (k) {
    case 'sagrada': {
      garden(.05);
      // nave con contrafuertes y ventanales
      box(.05, .022, .026, P.warm, 0, 0, 0);
      for (let i = -2; i <= 2; i++) for (const z of [-.0135, .0135]) { box(.004, .026, .003, P.sand, i * .011, 0, z); cone(.002, .008, P.sand, i * .011, .026, z, 8); add(new THREE.BoxGeometry(.004, .012, .0004), P.lilac, i * .011 + .0055, .013, z, glowO('#bfa8ff')); }
      add(new THREE.CylinderGeometry(.013, .013, .026, 4, 1), P.slate, 0, .028, 0).rotation.y = Math.PI / 4;
      // tres fachadas de cuatro torres (apóstoles), con frutos de colores y anillos
      const spire = (x, z, h, r) => {
        lathe([[r, 0], [r * 1.05, h * .3], [r * .9, h * .55], [r * .75, h * .75], [r * .45, h * .9], [r * .15, h], [0, h * 1.02]], P.stone, x, .02, z, 14);
        for (let j = 1; j < 6; j++) torus(r * (1 - j * .1), .0004, P.sand, x, .02 + h * j * .14, z).rotation.x = Math.PI / 2;
        for (let j = 0; j < 4; j++) add(new THREE.BoxGeometry(.0008, .004, .0008), P.lilac, x + Math.cos(j * 1.57) * r * .9, .02 + h * .45, z + Math.sin(j * 1.57) * r * .9, glowO('#bfa8ff'));
        const fr = [P.bloom, P.bloom2, '#9fd6a8', '#f2a3a3'][Math.abs(Math.round(x * 997 + z * 331)) % 4];
        sph(r * .7, fr, x, .02 + h * 1.04, z, {roughness: .4}); ring(5, r * .55, (a, b) => sph(r * .28, '#fffaf0', x + a, .02 + h * 1.04 + .001, z + b));
      };
      for (const [fx, fz, rot] of [[-.03, 0, 1], [.03, 0, 1], [0, -.02, 0]]) for (let i = 0; i < 4; i++) {
        const o = (i - 1.5) * .0065; const h = .055 + (i === 1 || i === 2 ? .012 : 0);
        spire(fx + (rot ? 0 : o), fz + (rot ? o : 0), h, .0033);
      }
      // torres de los evangelistas y torre central con estrella
      ring(4, .011, (x, z) => { lathe([[.004, 0], [.0042, .06], [.003, .08], [.0012, .095], [0, .098]], P.stone, x, .02, z, 14); crystal(x, .121, z, .0022, '#ffe7a8'); }, Math.PI / 4);
      lathe([[.0068, 0], [.007, .05], [.006, .085], [.004, .11], [.0015, .128], [0, .132]], P.stone, 0, .02, 0, 18);
      for (let j = 1; j < 8; j++) torus(.0068 - j * .0006, .0005, gold, 0, .02 + j * .015, 0, Math.PI * 2, goldO).rotation.x = Math.PI / 2;
      const star = new THREE.Group(); star.position.y = .162; g.add(star); star.userData.spin = .6;
      for (let j = 0; j < 3; j++) { const c = add(new THREE.OctahedronGeometry(.004), '#fff3c4', 0, 0, 0, glowO('#ffe08a'), star); c.rotation.set(j * .8, j * .6, 0); c.scale.set(.6, 1.6, .6); }
      ivy(-.024, .002, .014, .003); ivy(.024, .002, -.014, .003); ivy(.02, .002, .015, .0028);
      break;
    }
    case 'eiffel': {
      garden(.045, 8);
      const legs = [];
      ring(4, 1, (cx, cz) => {
        const pts = []; for (let j = 0; j <= 12; j++) { const t = j / 12; const r = .03 * Math.pow(1 - t, 1.6) + .0012; pts.push(new THREE.Vector3(cx * r, t * .14, cz * r)); }
        legs.push(pts);
        add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .0017, 6), '#c9a27e', 0, 0, 0, {roughness: .5, metalness: .2});
        // celosía: diagonales a lo largo de la pata
        for (let j = 0; j < 9; j++) { const a = pts[j], b = pts[j + 1]; const m = add(new THREE.CylinderGeometry(.0004, .0004, a.distanceTo(b) * 1.4, 4), '#b48d69', (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); m.lookAt(b.x + (cz * .004), b.y, b.z - cx * .004); m.rotateX(Math.PI / 2); }
      }, Math.PI / 4);
      // arcos de la base
      ring(4, .0175, (x, z, a) => { const t = torus(.0125, .0011, '#c9a27e', x, .0, z, Math.PI, {roughness: .5}); t.rotation.y = -a + Math.PI / 2; });
      // plataformas con barandilla dorada y luces
      for (const [y, s] of [[.03, .022], [.062, .013], [.112, .0055]]) {
        for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) box(dx ? .0026 : s * 2, .0022, dz ? .0026 : s * 2, '#b48d69', dx * (s - .0013), y, dz * (s - .0013));
        for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) box(dx ? .0004 : s * 2, .0022, dz ? .0004 : s * 2, gold, dx * s, y + .0022, dz * s, goldO);
        ring(8, s * .95, (x, z) => sph(.0009, '#fff1c4', x, y + .0035, z, glowO('#ffd98a')));
      }
      cyl(.0006, .0012, .022, '#c9a27e', 0, .138, 0, 8); crystal(0, .164, 0, .0028, '#ffe7a8');
      // hiedra que trepa por las patas
      for (const pts of legs) for (let j = 0; j < 7; j++) if (j % 2 === 0) sph(.0018, j % 4 ? P.leaf : P.bloom, pts[j].x * 1.08, pts[j].y, pts[j].z * 1.08);
      break;
    }
    case 'bigben': {
      garden(.04);
      // ala del Parlamento con pináculos
      box(.06, .02, .014, P.sand, -.03, 0, 0);
      for (let i = 0; i < 9; i++) { const x = -.058 + i * .0068; cyl(.0012, .0012, .026, P.warm, x, 0, .0072, 6); cone(.0016, .006, P.slate, x, .026, .0072, 6); add(new THREE.BoxGeometry(.003, .009, .0004), P.lilac, x + .0034, .007, .0072, glowO('#bfa8ff')); }
      cone(.012, .008, P.slate, -.03, .02, 0, 4).scale.x = 2.4;
      // torre del reloj
      const T = .0075;
      box(T * 2, .07, T * 2, P.warm, 0, 0, 0);
      for (const [x, z] of [[T, T], [-T, T], [T, -T], [-T, -T]]) { box(.0022, .074, .0022, P.sand, x, 0, z); cone(.0018, .008, gold, x, .074, z, 6, goldO); }
      for (let j = 0; j < 7; j++) for (const s of [-1, 1]) { add(new THREE.BoxGeometry(.0024, .006, .0004), P.lilac, s * .0035, .008 + j * .007, T + .0002, glowO('#bfa8ff')); add(new THREE.BoxGeometry(.0004, .006, .0024), P.lilac, T + .0002, .008 + j * .007, s * .0035, glowO('#bfa8ff')); }
      for (const [x, z, rx, rz] of [[0, T + .0008, Math.PI / 2, 0], [0, -T - .0008, Math.PI / 2, 0], [T + .0008, 0, 0, Math.PI / 2], [-T - .0008, 0, 0, Math.PI / 2]]) {
        const f = add(new THREE.CylinderGeometry(.0058, .0058, .0012, 32), gold, x, .078, z, goldO); f.rotation.set(rx, 0, rz);
        const d = add(new THREE.CylinderGeometry(.005, .005, .0014, 32), '#fffaf0', x * 1.02, .078, z * 1.02, glowO('#fff3d0')); d.rotation.set(rx, 0, rz);
        const h1 = box(.0005, .0036, .0005, '#2b2546', x * 1.06, .078, z * 1.06); h1.rotation.set(rx ? 0 : 0, 0, rz ? 0 : .4);
      }
      box(T * 2.2, .016, T * 2.2, P.stone, 0, .07, 0);
      box(T * 2.4, .002, T * 2.4, gold, 0, .086, 0, goldO);
      ring(4, T * .95, (x, z, a) => arch(x, .088, z, .006, .01, .0012, P.warm, -a + Math.PI / 2), Math.PI / 4);
      box(T * 1.6, .012, T * 1.6, P.stone, 0, .088, 0);
      for (const [x, z] of [[T, T], [-T, T], [T, -T], [-T, -T]]) { cyl(.0012, .0016, .01, P.sand, x * .9, .1, z * .9, 6); cone(.0018, .009, P.slate, x * .9, .11, z * .9, 6); crystal(x * .9, .121, z * .9, .0009); }
      cone(.0085, .042, P.slate, 0, .1, 0, 4).rotation.y = Math.PI / 4;
      for (let j = 0; j < 4; j++) torus(.0075 - j * .0016, .0004, gold, 0, .106 + j * .008, 0, Math.PI * 2, goldO).rotation.x = Math.PI / 2;
      cyl(.0004, .0006, .01, gold, 0, .142, 0, 6, goldO); crystal(0, .154, 0, .0022, '#ffe7a8');
      flag(-.058, .026, .007, P.rose); ivy(.008, 0, .008, .0026, 6);
      break;
    }
    case 'colosseo': {
      garden(.058, 8);
      const RX = .036, RZ = .028;
      const N = 32;
      for (let tier = 0; tier < 3; tier++) {
        const y = tier * .014, h = .014;
        for (let i = 0; i < N; i++) {
          const a = i / N * Math.PI * 2; if (tier === 2 && a > Math.PI * .9 && a < Math.PI * 1.7) continue; // lado en ruinas
          const x = Math.cos(a) * RX, z = Math.sin(a) * RZ;
          arch(x, y, z, .0068, h, .0035, tier === 1 ? P.warm : P.stone, -a + Math.PI / 2);
          if (tier === 0 && i % 4 === 0) ivy(x * 1.05, .001, z * 1.05, .0018, 4);
          if (tier === 2 && i % 3 === 0) sph(.0016, P.leaf, x, y + h + .0012, z);
        }
        const t = add(new THREE.TorusGeometry(1, .0012, 6, 64), P.sand, 0, y + h, 0); t.rotation.x = Math.PI / 2; t.scale.set(RX, RZ, 1);
      }
      // arena con hierba y flores
      const ar = add(new THREE.CylinderGeometry(1, 1, .002, 48), '#ead7b0', 0, .001, 0); ar.scale.set(RX * .78, 1, RZ * .78);
      const gr = add(new THREE.CylinderGeometry(1, 1, .0022, 48), P.leaf2, 0, .0012, 0); gr.scale.set(RX * .5, 1, RZ * .5);
      ring(10, .01, (x, z, a, i) => sph(.0016, i % 2 ? P.bloom : P.bloom2, x * 1.3, .003, z));
      crystal(0, .012, 0, .003, '#d9ccff');
      ring(6, RX * .66, (x, z) => lantern(x, z * RZ / RX, .008));
      break;
    }
    case 'alcala': {
      garden(.05);
      box(.07, .004, .016, P.warm, 0, 0, 0);
      // tres arcos y dos puertas rectas
      for (const x of [-.014, 0, .014]) arch(x, .004, 0, .011, .03, .014, P.stone);
      for (const x of [-.03, .03]) { box(.004, .03, .014, P.stone, x - .0045, .004, 0); box(.004, .03, .014, P.stone, x + .0045, .004, 0); box(.013, .004, .014, P.stone, x, .026, 0); }
      for (let i = 0; i < 10; i++) { const x = -.0345 + i * .00766; cyl(.0011, .0013, .026, '#fffaf0', x, .004, .0078, 10); cyl(.0018, .0018, .0016, gold, x, .03, .0078, 10, goldO); }
      box(.074, .004, .017, P.sand, 0, .031, 0);
      box(.074, .0015, .018, gold, 0, .035, 0, goldO);
      // frontón central con escudo y estatuas
      ped(.036, .012, .012, P.stone, 0, .0362, 0);
      sph(.0028, P.rose, 0, .041, .0062); crystal(0, .052, 0, .0022, '#ffe7a8');
      for (const x of [-.026, -.012, .012, .026]) { cyl(.0014, .0018, .007, P.stone, x, .0365, .004, 8); sph(.0018, '#fffaf0', x, .0455, .004); }
      for (const x of [-.03, .03]) { box(.01, .005, .012, P.stone, x, .0365, 0); sph(.003, gold, x, .044, 0, goldO); }
      ivy(-.036, .004, .008, .0024); ivy(.036, .004, .008, .0024); flag(-.03, .04, -.004, P.rose); flag(.03, .04, -.004, P.lilac);
      break;
    }
    case 'giralda': {
      garden(.034);
      box(.016, .07, .016, '#ecc79a', 0, 0, 0);
      // paños de sebka (rombos) y ventanas
      for (let j = 0; j < 5; j++) for (const [x, z, ry] of [[0, .0081, 0], [0, -.0081, 0], [.0081, 0, Math.PI / 2], [-.0081, 0, Math.PI / 2]]) {
        const w = add(new THREE.BoxGeometry(.0034, .007, .0004), P.lilac, x, .01 + j * .012, z, glowO('#bfa8ff')); w.rotation.y = ry;
        const d = add(new THREE.OctahedronGeometry(.0018), '#e0b383', x * 1.02, .016 + j * .012, z * 1.02); d.rotation.y = ry; d.scale.z = .2;
      }
      box(.0175, .003, .0175, gold, 0, .07, 0, goldO);
      // campanario con arcos y campanas
      box(.014, .002, .014, P.stone, 0, .073, 0);
      ring(4, .006, (x, z, a) => arch(x, .075, z, .0055, .013, .0015, P.stone, -a + Math.PI / 2), Math.PI / 4);
      for (const [x, z] of [[.0055, .0055], [-.0055, .0055], [.0055, -.0055], [-.0055, -.0055]]) box(.0022, .013, .0022, P.stone, x, .075, z);
      lathe([[.0001, 0], [.0024, .0005], [.0026, .004], [.001, .0055], [0, .0056]], gold, 0, .079, 0, 14, goldO);
      box(.012, .003, .012, P.stone, 0, .088, 0);
      box(.009, .012, .009, '#ecc79a', 0, .091, 0); box(.0065, .008, .0065, P.stone, 0, .103, 0);
      dome(.0034, gold, 0, .111, 0, goldO);
      for (const y of [.1155, .1185, .1215]) sph(.0016 - (y - .1155) * .15, gold, 0, y, 0, goldO);
      cyl(.0004, .0004, .008, gold, 0, .123, 0, 6, goldO); crystal(0, .133, 0, .0018, '#ffe7a8');
      ivy(.0085, 0, .0085, .0024, 6); ivy(-.0085, 0, -.0085, .0022, 5);
      break;
    }
    case 'brandenburg': {
      garden(.05);
      box(.064, .004, .02, P.warm, 0, 0, 0);
      for (const z of [-.0065, .0065]) for (let i = 0; i < 6; i++) { const x = -.025 + i * .01; cyl(.0016, .0019, .028, P.stone, x, .004, z, 14); cyl(.0022, .0022, .0014, P.sand, x, .0315, z, 14); }
      for (const x of [-.03, .03]) box(.006, .028, .018, P.stone, x, .004, 0);
      box(.066, .006, .02, P.stone, 0, .033, 0);
      for (let i = 0; i < 16; i++) box(.002, .0026, .0004, P.sand, -.03 + i * .004, .0345, .0102);
      box(.066, .0012, .021, gold, 0, .039, 0, goldO);
      box(.03, .008, .016, P.stone, 0, .04, 0); box(.032, .0012, .017, gold, 0, .048, 0, goldO);
      // cuadriga dorada: cuatro caballos y la diosa con su estandarte
      for (let i = 0; i < 4; i++) {
        const x = -.0075 + i * .005, y = .049;
        const body = add(new THREE.CapsuleGeometry(.0013, .004, 4, 8), gold, x, y + .005, .002, goldO); body.rotation.x = Math.PI / 2;
        for (const dz of [-.0016, .0016]) for (const dx of [-.0008, .0008]) cyl(.00035, .00035, .004, gold, x + dx, y, .002 + dz, 6, goldO);
        const neck = add(new THREE.CapsuleGeometry(.0008, .003, 4, 8), gold, x, y + .008, .005, goldO); neck.rotation.x = .5;
        sph(.0011, gold, x, y + .0098, .0062, goldO);
      }
      box(.008, .004, .004, gold, 0, .049, -.003, goldO);
      lathe([[.0018, 0], [.001, .006], [.0012, .009], [0, .0105]], gold, 0, .053, -.003, 12, goldO);
      cyl(.0003, .0003, .014, gold, .002, .053, -.003, 6, goldO); crystal(.002, .07, -.003, .0016, '#ffe7a8');
      for (const x of [-.03, .03]) { ivy(x, .004, .01, .0022); lantern(x, .016); }
      break;
    }
    case 'windmill': {
      garden(.034);
      // cuerpo octogonal con tejado de paja élfica
      lathe([[.014, 0], [.0135, .012], [.011, .03], [.009, .042]], P.stone, 0, 0, 0, 8);
      lathe([[.0145, .012], [.0115, .03], [.0092, .044]], '#d8c39a', 0, 0, 0, 8);
      for (let j = 0; j < 8; j++) { const a = j / 8 * Math.PI * 2; const w = add(new THREE.BoxGeometry(.003, .004, .0004), P.lilac, Math.cos(a) * .0128, .022, Math.sin(a) * .0128, glowO('#bfa8ff')); w.rotation.y = -a + Math.PI / 2; }
      arch(0, 0, .0135, .006, .009, .001, '#b98c6a');
      cyl(.017, .017, .0012, '#b48d69', 0, .012, 0, 24); ring(16, .0168, (x, z) => cyl(.0002, .0002, .003, gold, x, .0132, z, 4, goldO));
      // capota
      const cap = lathe([[.0098, 0], [.0094, .004], [.007, .009], [.003, .012], [0, .0128]], P.slate, 0, .042, 0, 16);
      crystal(0, .058, 0, .0016, '#ffe7a8');
      // aspas con celosía que giran
      const hub = new THREE.Group(); hub.position.set(0, .046, .011); g.add(hub); hub.userData.spin = .5;
      sph(.0018, gold, 0, 0, 0, goldO, hub);
      for (let i = 0; i < 4; i++) {
        const arm = new THREE.Group(); arm.rotation.z = i * Math.PI / 2; hub.add(arm);
        box(.0009, .036, .0008, '#b48d69', 0, 0, 0, undefined, arm);
        box(.0065, .028, .0002, '#fffaf0', .0036, .008, 0, {transparent: true, opacity: .9, side: THREE.DoubleSide}, arm);
        for (let j = 0; j < 7; j++) box(.007, .0004, .0005, '#b48d69', .0036, .008 + j * .004, .0003, undefined, arm);
      }
      void cap; ivy(.012, 0, .006, .0024); ivy(-.012, 0, -.004, .0022);
      // un canalito con agua
      break;
    }
    case 'belem': {
      garden(.04);
      // baluarte con almenas y garitas
      box(.04, .014, .03, P.stone, 0, 0, .004);
      for (let i = 0; i < 10; i++) for (const z of [-.011, .019]) box(.0026, .003, .0026, P.stone, -.018 + i * .004, .014, z);
      for (const [x, z] of [[-.02, .019], [.02, .019], [-.02, -.011], [.02, -.011]]) { cyl(.0026, .0026, .01, P.stone, x, .01, z, 12); dome(.0028, P.mint, x, .02, z); crystal(x, .0245, z, .0008); }
      // torre principal con balcón de arcos y cuerdas manuelinas
      box(.018, .05, .016, P.stone, 0, 0, -.008);
      for (let j = 0; j < 3; j++) torus(.0125, .0005, P.sand, 0, .018 + j * .012, -.008, Math.PI * 2).rotation.x = Math.PI / 2;
      for (let i = 0; i < 4; i++) arch(-.0066 + i * .0044, .026, .0004, .004, .008, .001, '#fffaf0');
      box(.02, .0014, .006, P.stone, 0, .026, .002); for (let i = 0; i < 6; i++) cyl(.0003, .0003, .002, gold, -.009 + i * .0036, .0274, .004, 4, goldO);
      for (const s of [-1, 1]) for (let j = 0; j < 3; j++) add(new THREE.BoxGeometry(.003, .005, .0004), P.lilac, s * .0045, .036 + j * .0001, .0002, glowO('#bfa8ff'));
      for (let i = 0; i < 5; i++) for (const z of [-.0158, -.0002]) box(.0026, .003, .0024, P.stone, -.0072 + i * .0036, .05, z);
      for (const [x, z] of [[-.009, -.0158], [.009, -.0158], [-.009, -.0002], [.009, -.0002]]) { cyl(.0016, .0016, .006, P.stone, x, .05, z, 10); dome(.0018, P.mint, x, .056, z); }
      crystal(0, .058, -.008, .0018, '#ffe7a8'); flag(0, .05, -.008, P.sky);
      // agua del Tajo delante
      ivy(-.019, 0, .005, .0022); ivy(.019, 0, -.006, .0022);
      break;
    }
    case 'mosque': {
      garden(.05, 8);
      box(.044, .016, .04, '#f2d6c4', 0, 0, 0);
      for (const [x, z] of [[.022, .02], [-.022, .02], [.022, -.02], [-.022, -.02]]) box(.006, .02, .006, '#ebcbb6', x, 0, z);
      // cúpula central con anillo de ventanas y nervios
      cyl(.0145, .0155, .006, '#f2d6c4', 0, .016, 0, 40);
      ring(32, .0148, (x, z, a) => { const w = add(new THREE.BoxGeometry(.0012, .003, .0004), P.lilac, x, .0195, z, glowO('#bfa8ff')); w.rotation.y = -a + Math.PI / 2; });
      dome(.0148, '#b7c6e6', 0, .022, 0, {roughness: .4, metalness: .15});
      for (let i = 0; i < 8; i++) { const t = add(new THREE.TorusGeometry(.0149, .00035, 4, 24, Math.PI), gold, 0, .022, 0, goldO); t.rotation.y = i / 8 * Math.PI; }
      cyl(.0006, .0009, .006, gold, 0, .036, 0, 8, goldO); crystal(0, .0445, 0, .0018, '#ffe7a8');
      // semicúpulas
      for (const z of [-.016, .016]) { const d = add(new THREE.SphereGeometry(.011, 20, 10, 0, Math.PI, 0, Math.PI / 2), '#b7c6e6', 0, .016, z, {roughness: .4}); d.rotation.y = z > 0 ? 0 : Math.PI; }
      ring(4, .02, (x, z) => dome(.005, '#b7c6e6', x, .016, z), Math.PI / 4);
      // cuatro minaretes
      for (const [x, z] of [[.03, .028], [-.03, .028], [.03, -.028], [-.03, -.028]]) {
        cyl(.0022, .0026, .058, '#fbf4ec', x, 0, z, 14);
        for (const y of [.02, .038, .05]) { cyl(.0034, .0034, .0012, P.stone, x, y, z, 14); torus(.0034, .0003, gold, x, y + .0012, z, Math.PI * 2, goldO).rotation.x = Math.PI / 2; }
        cone(.0026, .016, P.slate, x, .058, z, 14); crystal(x, .077, z, .0009);
      }
      ivy(.02, 0, .021, .0024); ivy(-.02, 0, -.021, .0024);
      break;
    }
    case 'liberty': {
      garden(.05, 8);
      // fuerte en estrella
      const sh = new THREE.Shape(); for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2, r = i % 2 ? .02 : .03; i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
      const st = add(new THREE.ExtrudeGeometry(sh, {depth: .006, bevelEnabled: false}), P.warm, 0, 0, 0); st.rotation.x = -Math.PI / 2;
      // pedestal
      box(.019, .014, .019, P.stone, 0, .006, 0); box(.016, .018, .016, '#efe6d6', 0, .02, 0);
      for (const [x, z, ry] of [[0, .0081, 0], [0, -.0081, 0], [.0081, 0, Math.PI / 2], [-.0081, 0, Math.PI / 2]]) for (const s of [-1, 1]) { const c = add(new THREE.CylinderGeometry(.0008, .0008, .01, 8), P.stone, x + (z ? s * .004 : 0), .029, z + (x ? s * .004 : 0)); void ry; void c; }
      box(.018, .002, .018, gold, 0, .038, 0, goldO);
      // estatua
      const V = '#9fd8c4';
      lathe([[.0065, 0], [.0062, .01], [.0052, .022], [.0042, .03], [.0034, .034], [0, .035]], V, 0, .04, 0, 20, {roughness: .45});
      for (let j = 0; j < 6; j++) torus(.0062 - j * .0005, .00035, '#b8e6d6', 0, .042 + j * .0045, 0, Math.PI * 2).rotation.x = Math.PI / 2;
      sph(.0032, V, 0, .0785, 0, {roughness: .45});
      ring(7, .0034, (x, z) => { const r = add(new THREE.ConeGeometry(.0006, .004, 6), gold, x, .082, z, goldO); r.lookAt(x * 3, .09, z * 3); r.rotateX(Math.PI / 2); }, -Math.PI / 2);
      const armG = add(new THREE.CapsuleGeometry(.0011, .016, 4, 8), V, .0038, .084, 0, {roughness: .45}); armG.rotation.z = -.15;
      cyl(.0012, .0008, .004, gold, .0049, .093, 0, 10, goldO);
      sph(.0022, '#ffd98a', .0049, .0985, 0, glowO('#ffcf6a'));
      const fl = add(new THREE.ConeGeometry(.0016, .006, 10), '#ffe7a8', .0049, .101, 0, glowO('#ffd98a')); void fl;
      box(.0016, .007, .004, V, -.005, .062, .002, {roughness: .45});
      ring(8, .024, (x, z) => lantern(x, z, .009));
      break;
    }
    case 'tokyotower': {
      garden(.04);
      const bands = ['#f3a7a0', '#fffaf0'];
      const prof = t => .02 * Math.pow(1 - t, 1.8) + .0016;
      for (let j = 0; j < 14; j++) {
        const t0 = j / 14, t1 = (j + 1) / 14, H = .15;
        // patas y celosía en las cuatro caras
        ring(4, 1, (cx, cz) => {
          const a = new THREE.Vector3(cx * prof(t0), t0 * H, cz * prof(t0)), b = new THREE.Vector3(cx * prof(t1), t1 * H, cz * prof(t1));
          const m = add(new THREE.CylinderGeometry(.0007, .0009, a.distanceTo(b), 6), bands[j % 2], (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); m.lookAt(b); m.rotateX(Math.PI / 2);
        }, Math.PI / 4);
        const s = prof(t1) * Math.SQRT1_2 * 2;
        for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const bar = box(dx ? .0004 : s, .0005, dz ? .0004 : s, bands[j % 2], dx * s / 2, t1 * H, dz * s / 2); void bar; }
      }
      for (const [y, r] of [[.045, .011], [.084, .0062]]) { cyl(r, r * .9, .006, '#fffaf0', 0, y, 0, 24); ring(16, r * .98, (x, z, a) => { const w = add(new THREE.BoxGeometry(.0018, .003, .0004), P.lilac, x, y + .003, z, glowO('#bfa8ff')); w.rotation.y = -a + Math.PI / 2; }); }
      cyl(.0006, .0012, .03, '#fffaf0', 0, .15, 0, 8); crystal(0, .185, 0, .0024, '#ffe7a8');
      ring(4, .019, (x, z) => arch(x, 0, z, .012, .012, .0016, '#f3a7a0', Math.atan2(x, z) + Math.PI / 2), Math.PI / 4);
      for (const [x, z] of [[.02, .02], [-.02, -.02]]) ivy(x, 0, z, .0024);
      break;
    }

    // ---------- alternativas para elegir ----------
    case 'empire': {
      // escalonado art déco con ventanas que brillan, coronado por una aguja de cristal
      const tiers = [[.034, .026, .03], [.026, .05, .024], [.02, .02, .019], [.015, .012, .014], [.011, .008, .01]];
      let y = 0;
      for (const [w, h, d] of tiers) {
        box(w, h, d, P.stone, 0, y, 0);
        const rows = Math.round(h / .0045);
        for (let r = 0; r < rows; r++) for (const s of [-1, 1]) {
          add(new THREE.BoxGeometry(w * .82, .0026, .0004), P.lilac, 0, y + .0025 + r * .0045, s * (d / 2 + .0002), glowO('#bfa8ff'));
          add(new THREE.BoxGeometry(.0004, .0026, d * .82), P.lilac, s * (w / 2 + .0002), y + .0025 + r * .0045, 0, glowO('#bfa8ff'));
        }
        for (let i = -2; i <= 2; i++) { box(.0009, h, .0009, P.sand, i * w / 5, y, d / 2 + .0004); box(.0009, h, .0009, P.sand, i * w / 5, y, -d / 2 - .0004); }
        box(w + .002, .0012, d + .002, gold, 0, y + h, 0, goldO);
        y += h + .0012;
      }
      lathe([[.0048, 0], [.0044, .008], [.0032, .016], [.0022, .022], [.0012, .03], [0, .034]], P.stone, 0, y, 0, 8);
      for (let j = 0; j < 4; j++) torus(.0045 - j * .0008, .0004, gold, 0, y + .004 + j * .006, 0, Math.PI * 2, goldO).rotation.x = Math.PI / 2;
      ring(8, .0044, (x, z, a) => { const f = add(new THREE.BoxGeometry(.0006, .012, .0016), P.sky, x, y + .006, z, glowO('#cfe8ff')); f.rotation.y = -a; });
      cyl(.0004, .0007, .016, gold, 0, y + .034, 0, 8, goldO); crystal(0, y + .053, 0, .0022, '#ffe7a8');
      ivy(.017, 0, .015, .0024); ivy(-.017, 0, -.015, .0022);
      break;
    }
    case 'brooklyn': {
      // puente colgante con torres góticas y cables de luz
      const L = .1;
      add(new THREE.BoxGeometry(L, .0018, .008), '#b48d69', 0, .012, 0);
      for (const z of [-.0042, .0042]) box(L, .0016, .0005, gold, 0, .0138, z, goldO);
      for (const x of [-.026, .026]) {
        box(.008, .044, .011, P.stone, x, 0, 0);
        for (const z of [-.0028, .0028]) arch(x, .018, z, .0028, .016, .009, P.lilac, Math.PI / 2);
        for (const [dx, dz] of [[-.0035, -.005], [.0035, -.005], [-.0035, .005], [.0035, .005]]) cone(.0014, .007, P.slate, x + dx, .044, dz, 8);
        crystal(x, .055, 0, .0014);
      }
      for (const z of [-.0045, .0045]) {
        const pts = []; for (let i = 0; i <= 24; i++) { const x = -L / 2 + i / 24 * L; const t = Math.abs(x) <= .026 ? (Math.abs(x) / .026) : 1 - (Math.abs(x) - .026) / (L / 2 - .026); const y = Math.abs(x) <= .026 ? .016 + .026 * Math.pow(Math.abs(x) / .026, 2) : .014 + .028 * Math.max(0, 1 - (Math.abs(x) - .026) / (L / 2 - .026)); void t; pts.push(new THREE.Vector3(x, y, z)); }
        add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, .0004, 4), gold, 0, 0, 0, goldO);
        for (let i = 1; i < 24; i += 2) { const p = pts[i]; cyl(.00015, .00015, p.y - .0138, '#fff1c4', p.x, .0138, z, 4, glowO('#ffe7a8')); }
      }
      break;
    }
    case 'towerbridge': {
      box(.024, .002, .007, '#b48d69', -.04, .012, 0); box(.024, .002, .007, '#b48d69', .04, .012, 0);
      for (const x of [-.016, .016]) {
        box(.012, .05, .012, P.stone, x, 0, 0);
        for (let j = 0; j < 4; j++) for (const s of [-1, 1]) add(new THREE.BoxGeometry(.003, .006, .0004), P.lilac, x, .012 + j * .009, s * .0062, glowO('#bfa8ff'));
        for (const [dx, dz] of [[-.0055, -.0055], [.0055, -.0055], [-.0055, .0055], [.0055, .0055]]) { cyl(.0016, .0016, .054, P.warm, x + dx, 0, dz, 10); cone(.0022, .012, P.slate, x + dx, .054, dz, 10); crystal(x + dx, .069, dz, .0008); }
        cone(.0075, .018, P.slate, x, .05, 0, 4).rotation.y = Math.PI / 4; crystal(x, .071, 0, .0014, '#ffe7a8');
      }
      box(.02, .0024, .006, '#b48d69', 0, .012, 0); box(.02, .003, .006, P.sky, 0, .043, 0);
      for (const z of [-.003, .003]) { const pts = [new THREE.Vector3(-.04, .02, z), new THREE.Vector3(-.026, .032, z), new THREE.Vector3(-.022, .04, z)]; add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, .0005, 4), '#8fb3e6'); const q = pts.map(v => new THREE.Vector3(-v.x, v.y, v.z)); add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q), 12, .0005, 4), '#8fb3e6'); }
      flag(-.016, .068, 0, P.rose); flag(.016, .068, 0, P.lilac);
      break;
    }
    case 'eye': {
      const w = new THREE.Group(); w.position.y = .05; w.userData.spin = .15; g.add(w);
      torus(.044, .0012, '#fdfbff', 0, 0, 0, Math.PI * 2, {metalness: .3, roughness: .3}, w); torus(.04, .0006, gold, 0, 0, 0, Math.PI * 2, goldO, w);
      for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2; const sp = add(new THREE.CylinderGeometry(.00025, .00025, .044, 4), '#fdfbff', Math.cos(a) * .022, Math.sin(a) * .022, 0, undefined, w); sp.rotation.z = a + Math.PI / 2; const c = add(new THREE.CapsuleGeometry(.0016, .002, 4, 8), i % 2 ? P.sky : P.rose, Math.cos(a) * .045, Math.sin(a) * .045, 0, glowO(i % 2 ? '#cfe8ff' : '#ffd0de'), w); c.rotation.z = Math.PI / 2; }
      sph(.003, gold, 0, 0, 0, goldO, w); halo(THREE, w, 0, 0, 0, .02, '#ffe9b8', .5);
      for (const s of [-1, 1]) { const leg = add(new THREE.CylinderGeometry(.0008, .0014, .056, 8), '#fdfbff', s * .012, .025, -.004); leg.rotation.z = s * .4; }
      break;
    }
    case 'arc': {
      for (const x of [-.012, .012]) { box(.012, .046, .016, P.stone, x, 0, 0); for (const z of [-.0082, .0082]) { box(.008, .016, .0008, P.warm, x, .006, z); add(new THREE.BoxGeometry(.006, .012, .0004), P.lilac, x, .028, z * 1.01, glowO('#bfa8ff')); } }
      arch(0, 0, 0, .014, .036, .016, P.stone);
      arch(0, 0, 0, .009, .022, .036, P.warm, Math.PI / 2);
      box(.038, .012, .017, P.stone, 0, .046, 0); box(.04, .0016, .018, gold, 0, .058, 0, goldO);
      for (let i = 0; i < 12; i++) box(.0018, .0028, .0004, P.sand, -.0165 + i * .003, .05, .0087);
      for (let i = 0; i < 9; i++) sph(.0014, gold, -.016 + i * .004, .0605, 0, goldO);
      const fl = add(new THREE.CylinderGeometry(.002, .0024, .0016, 12), '#ffd98a', 0, .0008, 0, glowO('#ffcf6a')); void fl; halo(THREE, g, 0, .003, 0, .012, '#ffcf6a', .7);
      ring(12, .03, (x, z, a, i) => { if (i % 2) lantern(x, z, .01); else ivy(x, 0, z, .0018, 3); });
      break;
    }
    case 'notredame': {
      box(.05, .024, .02, P.stone, -.012, 0, 0);
      for (let i = 0; i < 6; i++) for (const z of [-.0105, .0105]) { const x = -.034 + i * .0085; box(.002, .03, .003, P.sand, x, 0, z * 1.15); const fb = add(new THREE.CylinderGeometry(.0004, .0004, .012, 4), P.sand, x, .028, z * .7); fb.rotation.x = z > 0 ? -.8 : .8; add(new THREE.BoxGeometry(.004, .012, .0004), P.lilac, x + .004, .012, z, glowO('#bfa8ff')); }
      const r = add(new THREE.CylinderGeometry(.013, .013, .03, 3), P.slate, -.012, .03, 0); r.rotation.z = Math.PI / 2; r.rotation.x = Math.PI / 6; r.scale.set(1, 1.6, .5);
      box(.024, .05, .022, P.stone, .022, 0, 0);
      for (const z of [-.0065, .0065]) { box(.009, .016, .009, P.stone, .022, .05, z); for (const dz of [-.003, .003]) add(new THREE.BoxGeometry(.0004, .012, .0018), P.lilac, .0265, .052, z + dz, glowO('#bfa8ff')); box(.0095, .0012, .0095, gold, .022, .066, z, goldO); }
      for (let j = 0; j < 3; j++) arch(.0342, .004, (j - 1) * .007, .0055, .014, .0012, P.warm, Math.PI / 2);
      const rose = add(new THREE.CylinderGeometry(.0055, .0055, .0006, 24), '#c9b6ef', .0343, .033, 0, glowO('#d6c6ff')); rose.rotation.z = Math.PI / 2; halo(THREE, g, .036, .033, 0, .016, '#d6c6ff', .5);
      for (let i = 0; i < 10; i++) sph(.0012, '#fffaf0', .0345, .045, -.009 + i * .002);
      cyl(.0012, .002, .026, P.slate, -.006, .036, 0, 8); crystal(-.006, .065, 0, .0012, '#ffe7a8');
      ivy(-.036, 0, .011, .0022); ivy(.034, 0, -.011, .0022);
      break;
    }
    case 'batllo': {
      box(.03, .05, .016, '#d6f0ea', 0, 0, 0);
      const tiles = ['#7fc0d8', '#9fd6a8', '#c9b6ef', '#f5c6d4', '#f6dd9b', '#8fb3e6'];
      for (let i = 0; i < 60; i++) { const x = -.013 + (i % 10) * .0029, y = .016 + Math.floor(i / 10) * .0055; sph(.0009, tiles[i % 6], x + (Math.floor(i / 10) % 2) * .0012, y, .0083, {roughness: .3, metalness: .2}); }
      for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { const b = add(new THREE.TorusGeometry(.0022, .0005, 6, 12, Math.PI), '#fdfbff', -.008 + i * .008, .02 + j * .008, .009); void b; add(new THREE.BoxGeometry(.003, .004, .0004), P.lilac, -.008 + i * .008, .018 + j * .008, .0084, glowO('#bfa8ff')); }
      for (let i = 0; i < 5; i++) { const x = -.01 + i * .005; cyl(.0012, .0018, .012, '#fdfbff', x, 0, .0085, 8); }
      const roof = add(new THREE.CapsuleGeometry(.006, .026, 6, 16), '#5fb8a8', 0, .053, 0, {roughness: .25, metalness: .3}); roof.rotation.z = Math.PI / 2; roof.scale.set(1, 1, .8);
      for (let i = 0; i < 9; i++) sph(.0013, i % 2 ? P.rose : P.bloom2, -.016 + i * .004, .058, 0, {roughness: .3});
      cyl(.0018, .0018, .014, '#f6eedf', .012, .05, .004, 12); sph(.0026, P.bloom2, .012, .0665, .004); add(new THREE.BoxGeometry(.0009, .006, .0009), gold, .012, .072, .004, goldO); add(new THREE.BoxGeometry(.004, .0009, .0009), gold, .012, .072, .004, goldO);
      crystal(.012, .079, .004, .0012, '#ffe7a8');
      break;
    }
    case 'parkguell': {
      // casita de cuento con tejado de merengue, banco ondulado de trencadís y el dragón
      box(.016, .014, .014, '#f0d6b4', -.012, 0, 0);
      lathe([[.011, 0], [.009, .004], [.0055, .008], [.003, .011], [.0012, .014], [0, .015]], '#fdfbff', -.012, .014, 0, 20, {roughness: .4});
      for (let i = 0; i < 6; i++) sph(.001, ['#d9534f', '#e6c068', '#7fc0d8'][i % 3], -.012 + Math.cos(i) * .006, .016 + i * .0015, Math.sin(i) * .006);
      cyl(.0016, .0022, .026, '#f0d6b4', .002, 0, -.004, 12); for (let j = 0; j < 6; j++) torus(.0021, .0004, j % 2 ? P.sky : '#fdfbff', .002, .004 + j * .0035, -.004, Math.PI * 2).rotation.x = Math.PI / 2;
      add(new THREE.SphereGeometry(.003, 14, 10), '#fdfbff', .002, .028, -.004); add(new THREE.BoxGeometry(.0008, .006, .0008), gold, .002, .032, -.004, goldO); add(new THREE.BoxGeometry(.004, .0008, .0008), gold, .002, .033, -.004, goldO);
      const pts = []; for (let i = 0; i <= 30; i++) { const t = i / 30; pts.push(new THREE.Vector3(-.03 + t * .06, .004, .015 + Math.sin(t * Math.PI * 4) * .004)); }
      add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, .0024, 8), '#9fd6c4', 0, 0, 0, {roughness: .3, metalness: .15});
      for (let i = 0; i < 30; i += 2) sph(.0009, ['#f5c6d4', '#f6dd9b', '#8fb3e6', '#c9b6ef'][i % 4], pts[i].x, pts[i].y + .0024, pts[i].z);
      const dr = add(new THREE.CapsuleGeometry(.0025, .008, 6, 10), '#6fc2a0', .02, .004, .002, {roughness: .3, metalness: .2}); dr.rotation.z = 1.1;
      for (let i = 0; i < 5; i++) sph(.001, ['#f6dd9b', '#d9534f', '#8fb3e6'][i % 3], .016 + i * .0018, .003 + i * .0014, .0045);
      ivy(-.022, 0, -.008, .0024); crystal(-.012, .033, 0, .0014, '#ffe7a8');
      break;
    }
    case 'palacio': {
      box(.07, .024, .036, P.stone, 0, 0, 0);
      for (let i = 0; i < 13; i++) { const x = -.033 + i * .0055; cyl(.0009, .001, .016, '#fffaf0', x, .006, .0185, 8); add(new THREE.BoxGeometry(.0026, .006, .0004), P.lilac, x + .0027, .012, .0182, glowO('#bfa8ff')); add(new THREE.BoxGeometry(.0024, .0034, .0004), P.lilac, x + .0027, .0035, .0182, glowO('#bfa8ff')); }
      box(.072, .002, .038, gold, 0, .024, 0, goldO);
      for (let i = 0; i < 16; i++) { const x = -.034 + i * .0045; cyl(.0007, .0009, .0035, P.sand, x, .026, .0175, 8); }
      for (let i = 0; i < 8; i++) sph(.0016, '#fffaf0', -.031 + i * .0088, .032, .0175);
      box(.018, .01, .03, P.stone, 0, .024, 0); dome(.0065, '#a8b8d6', 0, .034, 0); crystal(0, .045, 0, .0018, '#ffe7a8');
      flag(-.034, .026, -.016, P.rose); flag(.034, .026, -.016, P.lilac);
      for (const x of [-.02, .02]) ivy(x, 0, .02, .002, 4);
      break;
    }
    case 'cibeles': {
      // fuente con la diosa en su carro de leones y el palacio detrás
      cyl(.026, .028, .003, P.stone, 0, 0, 0, 40); cyl(.024, .024, .0016, '#8fd0e6', 0, .003, 0, 40, {roughness: .1, metalness: .1});
      ring(10, .016, (x, z) => { cyl(.0002, .0006, .008, '#cfeaff', x, .004, z, 6, glowO('#dff4ff')); });
      box(.014, .006, .008, P.stone, 0, .004, 0);
      for (const x of [-.0035, .0035]) { const l = add(new THREE.CapsuleGeometry(.0018, .004, 4, 8), gold, x, .013, .005, goldO); l.rotation.x = Math.PI / 2; sph(.0016, gold, x, .0155, .009, goldO); }
      box(.007, .004, .006, gold, 0, .011, -.001, goldO);
      lathe([[.003, 0], [.0022, .006], [.0016, .01], [0, .0115]], '#fffaf0', 0, .015, -.002, 14); sph(.0014, '#fffaf0', 0, .028, -.002); crystal(0, .033, -.002, .001, '#ffe7a8');
      box(.05, .036, .012, P.stone, 0, 0, -.036); cyl(.004, .004, .056, P.stone, 0, 0, -.036, 12); cone(.0045, .012, P.slate, 0, .056, -.036, 12); crystal(0, .071, -.036, .0012);
      for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) add(new THREE.BoxGeometry(.003, .004, .0004), P.lilac, -.019 + i * .0076, .006 + j * .0075, -.0298, glowO('#bfa8ff'));
      halo(THREE, g, 0, .01, 0, .03, '#cfeaff', .35);
      break;
    }
    case 'plazaespana': {
      const R = .042;
      for (let i = 0; i <= 18; i++) { const a = Math.PI + i / 18 * Math.PI; const x = Math.cos(a) * R, z = Math.sin(a) * R; const b = box(.008, .014, .007, P.rose, x, 0, z); b.rotation.y = -a + Math.PI / 2; if (i % 2) arch(x * .92, 0, z * .92, .0056, .01, .0012, '#fdfbff', -a + Math.PI / 2); }
      for (const s of [-1, 1]) { cyl(.003, .003, .05, P.rose, s * R, 0, 0, 10); cone(.0036, .012, P.slate, s * R, .05, 0, 10); crystal(s * R, .066, 0, .0011, '#ffe7a8'); }
      const can = add(new THREE.TorusGeometry(R * .78, .0028, 6, 40, Math.PI), '#8fd0e6', 0, .0012, 0, {roughness: .1}); can.rotation.x = Math.PI / 2; can.rotation.z = Math.PI;
      for (let i = 1; i < 4; i++) { const a = Math.PI + i / 4 * Math.PI; const br = add(new THREE.TorusGeometry(.004, .0011, 6, 12, Math.PI), '#fdfbff', Math.cos(a) * R * .78, .001, Math.sin(a) * R * .78); br.rotation.y = -a; }
      cyl(.006, .007, .002, P.stone, 0, 0, -.006, 20); cyl(.0004, .0008, .01, '#cfeaff', 0, .002, -.006, 6, glowO('#dff4ff'));
      break;
    }
    case 'torreoro': {
      cyl(.012, .012, .03, '#f0c27a', 0, 0, 0, 12); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; box(.003, .004, .003, '#f0c27a', Math.cos(a) * .011, .03, Math.sin(a) * .011); add(new THREE.BoxGeometry(.0024, .006, .0004), P.lilac, Math.cos(a) * .0122, .016, Math.sin(a) * .0122, glowO('#bfa8ff')).rotation.y = -a + Math.PI / 2; }
      cyl(.0075, .0075, .016, '#f3cf8f', 0, .034, 0, 12); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; box(.002, .003, .002, '#f3cf8f', Math.cos(a) * .007, .05, Math.sin(a) * .007); }
      cyl(.004, .004, .008, '#f6dda8', 0, .053, 0, 12); dome(.0042, gold, 0, .061, 0, goldO); crystal(0, .069, 0, .0014, '#ffe7a8'); ivy(.012, 0, .004, .0024);
      break;
    }
    case 'stpeters': {
      box(.06, .026, .016, P.stone, 0, 0, .02);
      for (let i = 0; i < 8; i++) { const x = -.021 + i * .006; cyl(.0012, .0014, .022, '#fffaf0', x, .002, .0285, 10); }
      for (let i = 0; i < 13; i++) sph(.0014, '#fffaf0', -.027 + i * .0045, .0285, .0275);
      cyl(.016, .017, .02, P.stone, 0, 0, -.008, 32); ring(16, .0168, (x, z, a) => { cyl(.0008, .0008, .012, '#fffaf0', x, .022, z - .008, 6); }, 0);
      cyl(.0155, .016, .014, P.stone, 0, .02, -.008, 32);
      lathe([[.0158, 0], [.0155, .006], [.014, .012], [.011, .018], [.0065, .022], [0, .024]], '#a8b8d6', 0, .034, -.008, 32, {roughness: .35, metalness: .15});
      for (let i = 0; i < 16; i++) { const t = add(new THREE.TorusGeometry(.0158, .0003, 4, 20, Math.PI / 2), gold, 0, .034, -.008, goldO); t.rotation.y = i / 16 * Math.PI * 2; t.scale.y = 1.5; }
      cyl(.003, .003, .008, P.stone, 0, .058, -.008, 12); cone(.0032, .006, gold, 0, .066, -.008, 12, goldO); crystal(0, .076, -.008, .0016, '#ffe7a8');
      ring(2, .03, (x) => { cyl(.002, .002, .03, P.stone, x, 0, .02, 10); dome(.0025, '#a8b8d6', x, .03, .02); });
      break;
    }
    case 'pantheon': {
      cyl(.02, .02, .024, P.sand, 0, 0, -.006, 40);
      for (let j = 0; j < 3; j++) torus(.0201, .0004, P.stone, 0, .008 + j * .007, -.006, Math.PI * 2).rotation.x = Math.PI / 2;
      lathe([[.0205, 0], [.019, .006], [.015, .012], [.0085, .017], [.004, .0185], [.004, .019]], '#e2d4b6', 0, .024, -.006, 40);
      for (let j = 0; j < 4; j++) torus(.0185 - j * .0035, .0004, P.stone, 0, .027 + j * .0035, -.006, Math.PI * 2).rotation.x = Math.PI / 2;
      halo(THREE, g, 0, .045, -.006, .02, '#fff3d0', .6); cyl(.004, .004, .0008, '#fff1c4', 0, .043, -.006, 16, glowO('#ffe7a8'));
      box(.032, .026, .014, P.stone, 0, 0, .019);
      for (let i = 0; i < 8; i++) cyl(.0012, .0014, .02, '#fffaf0', -.0133 + i * .0038, .002, .0255, 10);
      ped(.034, .01, .014, P.stone, 0, .0272, .019);
      box(.034, .0012, .015, gold, 0, .026, .019, goldO); cyl(.003, .004, .002, '#8fd0e6', 0, 0, .04, 16); ivy(.015, 0, .026, .002);
      break;
    }
    case 'fernsehturm': {
      lathe([[.006, 0], [.0045, .02], [.0036, .06], [.0034, .08]], '#f4f6fa', 0, 0, 0, 20);
      for (let j = 0; j < 6; j++) torus(.0045 - j * .0002, .0003, P.lilac, 0, .012 + j * .011, 0, Math.PI * 2, glowO('#bfa8ff')).rotation.x = Math.PI / 2;
      const ball = add(new THREE.SphereGeometry(.011, 32, 20), '#c9d6ee', 0, .09, 0, {metalness: .6, roughness: .15});
      for (let j = 0; j < 4; j++) { const t = torus(.011 * Math.cos((j - 1.5) * .3), .0003, gold, 0, .09 + Math.sin((j - 1.5) * .3) * .011, 0, Math.PI * 2, goldO); t.rotation.x = Math.PI / 2; }
      ring(18, .0108, (x, z, a) => { const w = add(new THREE.BoxGeometry(.0015, .002, .0004), '#fff1c4', x, .09, z, glowO('#ffe7a8')); w.rotation.y = -a + Math.PI / 2; });
      halo(THREE, g, 0, .09, 0, .035, '#efe3ff', .35);
      cyl(.0022, .0028, .01, '#f4f6fa', 0, .1, 0, 12); cyl(.0006, .0016, .03, '#f4f6fa', 0, .11, 0, 8); for (let j = 0; j < 4; j++) cyl(.0018, .0018, .0012, j % 2 ? P.rose : '#fffaf0', 0, .113 + j * .006, 0, 8); crystal(0, .145, 0, .0016, '#ffe7a8');
      ring(3, .008, (x, z) => { const l = add(new THREE.CylinderGeometry(.0008, .0016, .02, 6), '#f4f6fa', x, .009, z); l.lookAt(0, .02, 0); l.rotateX(Math.PI / 2); });
      break;
    }
    case 'reichstag': {
      box(.06, .022, .036, P.stone, 0, 0, 0);
      for (const [x, z] of [[-.028, -.016], [.028, -.016], [-.028, .016], [.028, .016]]) { box(.01, .03, .01, P.stone, x, 0, z); box(.011, .0012, .011, gold, x, .03, z, goldO); flag(x, .031, z, P.rose); }
      for (let i = 0; i < 6; i++) cyl(.0013, .0015, .018, '#fffaf0', -.0125 + i * .005, .002, .0185, 10);
      ped(.032, .009, .008, P.stone, 0, .022, .016);
      for (let i = 0; i < 9; i++) for (const z of [-.0182, .0182]) add(new THREE.BoxGeometry(.003, .005, .0004), P.lilac, -.024 + i * .006, .01, z, glowO('#bfa8ff'));
      const dm = add(new THREE.SphereGeometry(.013, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), '#cfe6f2', 0, .022, 0, {metalness: .3, roughness: .05, transparent: true, opacity: .55}); void dm;
      for (let i = 0; i < 16; i++) { const t = add(new THREE.TorusGeometry(.013, .00035, 4, 20, Math.PI / 2), gold, 0, .022, 0, goldO); t.rotation.y = i / 16 * Math.PI * 2; }
      for (let j = 1; j < 5; j++) torus(.013 * Math.cos(j * .3), .0003, gold, 0, .022 + .013 * Math.sin(j * .3), 0, Math.PI * 2, goldO).rotation.x = Math.PI / 2;
      const cone2 = add(new THREE.ConeGeometry(.005, .012, 16, 1, true), '#fff3d0', 0, .028, 0, glowO('#ffe7a8')); cone2.rotation.x = Math.PI; halo(THREE, g, 0, .03, 0, .02, '#fff3d0', .45);
      break;
    }
    case 'canal': {
      add(new THREE.BoxGeometry(.1, .0016, .016), '#8fd0e6', 0, .0008, 0, {roughness: .15});
      const cols = ['#f6ece0', '#ede0ea', '#e6eef6', '#f3e2cc', '#e8f0e4', '#f1e2d4'];
      for (const z of [-.014, .014]) for (let i = 0; i < 10; i++) {
        const x = -.045 + i * .01, h = .03 + ((i * 7 + (z > 0 ? 3 : 0)) % 5) * .005, c = cols[(i + (z > 0 ? 2 : 0)) % 6];
        box(.0092, h, .01, c, x, 0, z);
        for (let f = 0; f < Math.floor(h / .0055); f++) for (const dx of [-.002, .002]) add(new THREE.BoxGeometry(.0024, .0034, .0004), P.lilac, x + dx, .004 + f * .0055, z - Math.sign(z) * .0052, glowO('#bfa8ff'));
        const gb = new THREE.Shape(); gb.moveTo(-.0046, 0); gb.lineTo(-.0046, .003); gb.lineTo(-.0024, .003); gb.lineTo(-.0024, .006); gb.lineTo(0, .009); gb.lineTo(.0024, .006); gb.lineTo(.0024, .003); gb.lineTo(.0046, .003); gb.lineTo(.0046, 0);
        const ge = add(new THREE.ExtrudeGeometry(gb, {depth: .01, bevelEnabled: false}), c, x, h, z - .005); void ge;
        box(.0012, .0012, .0012, gold, x, h + .009, z, goldO);
      }
      for (const x of [-.02, .02]) { const b = add(new THREE.TorusGeometry(.006, .0016, 6, 16, Math.PI), P.stone, x, .0008, 0); b.rotation.y = Math.PI / 2; for (const z of [-.006, .006]) lantern(x, z, .008); }
      const boat = add(new THREE.CapsuleGeometry(.0018, .01, 4, 8), '#b48d69', .008, .0018, .002); boat.rotation.z = Math.PI / 2; boat.scale.set(1, .5, 1);
      for (let i = 0; i < 8; i++) sph(.0011, i % 2 ? P.bloom : P.bloom2, -.04 + i * .011, .004, -.0085);
      break;
    }
    case 'rijks': {
      box(.06, .024, .022, '#e8b5a0', 0, 0, 0);
      for (let i = 0; i < 10; i++) for (let j = 0; j < 2; j++) { add(new THREE.BoxGeometry(.003, .006, .0004), P.lilac, -.027 + i * .006, .006 + j * .01, .0112, glowO('#bfa8ff')); }
      for (const x of [-.016, .016]) { box(.012, .044, .012, '#e8b5a0', x, 0, .004); lathe([[.0085, 0], [.007, .006], [.004, .014], [.0012, .02], [0, .021]], P.slate, x, .044, .004, 8); crystal(x, .069, .004, .0012); for (let j = 0; j < 3; j++) add(new THREE.BoxGeometry(.0032, .006, .0004), P.lilac, x, .026 + j * .0055, .0102, glowO('#bfa8ff')); }
      const ro = add(new THREE.CylinderGeometry(.011, .011, .06, 3), '#a7b6d6', 0, .03, -.001); ro.rotation.z = Math.PI / 2; ro.scale.set(1, 1, .5);
      for (let i = 0; i < 3; i++) arch(-.006 + i * .006, 0, .0112, .005, .009, .002, P.stone);
      for (const x of [-.03, -.02, .02, .03]) ivy(x, 0, .013, .0018, 3);
      break;
    }
    case 'cristorei': {
      box(.02, .006, .016, P.stone, 0, 0, 0);
      for (const x of [-.0055, .0055]) { box(.006, .052, .008, P.stone, x, .006, 0); for (let j = 0; j < 5; j++) add(new THREE.BoxGeometry(.003, .006, .0004), P.lilac, x, .012 + j * .009, .0042, glowO('#bfa8ff')); }
      arch(0, .006, 0, .005, .04, .008, P.warm);
      box(.018, .004, .01, P.stone, 0, .058, 0); box(.019, .0012, .011, gold, 0, .062, 0, goldO);
      lathe([[.003, 0], [.0028, .01], [.0022, .018], [.0016, .022], [0, .0225]], '#fffaf0', 0, .0632, 0, 16);
      box(.02, .0024, .0024, '#fffaf0', 0, .081, 0); sph(.0019, '#fffaf0', 0, .088, 0); halo(THREE, g, 0, .086, 0, .03, '#fff3d0', .5); crystal(0, .094, 0, .0012, '#ffe7a8');
      break;
    }
    case 'elevador': {
      box(.012, .05, .012, '#b7b0d0', 0, 0, 0);
      for (let j = 0; j < 7; j++) { box(.0125, .001, .0125, gold, 0, .004 + j * .0068, 0, goldO); for (const s of [-1, 1]) { const t = add(new THREE.TorusGeometry(.0024, .0004, 6, 14, Math.PI), '#fdfbff', s * .0034, .0068 + j * .0068, .0062); void t; add(new THREE.BoxGeometry(.0034, .0036, .0004), P.lilac, s * .0034, .0062 + j * .0068, .0061, glowO('#bfa8ff')); } }
      box(.014, .006, .014, '#b7b0d0', 0, .05, 0); for (const [x, z] of [[-.006, -.006], [.006, -.006], [-.006, .006], [.006, .006]]) { cyl(.0008, .0008, .008, gold, x, .056, z, 6, goldO); sph(.0012, '#fff1c4', x, .065, z, glowO('#ffd98a')); }
      box(.03, .0016, .004, '#b7b0d0', -.021, .046, 0); crystal(0, .064, 0, .0014, '#ffe7a8');
      break;
    }
    case 'galata': {
      cyl(.011, .012, .056, P.stone, 0, 0, 0, 24);
      for (let j = 0; j < 4; j++) ring(10, .0115, (x, z, a) => { const w = add(new THREE.BoxGeometry(.0018, .004, .0004), P.lilac, x, .012 + j * .011, z, glowO('#bfa8ff')); w.rotation.y = -a + Math.PI / 2; });
      cyl(.0128, .0128, .002, gold, 0, .052, 0, 24, goldO); ring(16, .0122, (x, z, a) => arch(x, .054, z, .0035, .008, .001, '#fdfbff', -a + Math.PI / 2));
      cyl(.0118, .0118, .008, '#fdfbff', 0, .054, 0, 24, {transparent: true, opacity: .3});
      lathe([[.0128, 0], [.011, .006], [.007, .014], [.003, .021], [0, .024]], P.slate, 0, .062, 0, 24);
      cyl(.0004, .0004, .006, gold, 0, .086, 0, 6, goldO); crystal(0, .095, 0, .0016, '#ffe7a8'); ivy(.011, 0, .004, .0024, 6);
      break;
    }
    case 'bluemosque': {
      box(.05, .014, .04, '#f2d6c4', 0, 0, 0);
      dome(.014, '#9fb3e6', 0, .014, 0, {roughness: .35}); for (let i = 0; i < 8; i++) { const t = add(new THREE.TorusGeometry(.0141, .0003, 4, 20, Math.PI), gold, 0, .014, 0, goldO); t.rotation.y = i / 8 * Math.PI; }
      ring(4, .016, (x, z) => dome(.007, '#9fb3e6', x, .014, z)); ring(4, .022, (x, z) => dome(.0045, '#9fb3e6', x, .014, z), Math.PI / 4);
      crystal(0, .033, 0, .0016, '#ffe7a8');
      for (const [x, z] of [[.03, .026], [-.03, .026], [.03, -.026], [-.03, -.026], [.038, 0], [-.038, 0]]) { cyl(.0018, .0022, .056, '#fbf4ec', x, 0, z, 12); for (const y of [.024, .038, .048]) torus(.0028, .0005, gold, x, y, z, Math.PI * 2, goldO).rotation.x = Math.PI / 2; cone(.0022, .014, P.slate, x, .056, z, 12); crystal(x, .073, z, .0008); }
      break;
    }
    case 'skytree': {
      lathe([[.014, 0], [.009, .03], [.0055, .08], [.004, .12], [.003, .15]], '#eef2fa', 0, 0, 0, 3, {transparent: true, opacity: .25});
      for (let j = 0; j < 20; j++) { const t = j / 20, r = .014 * Math.pow(1 - t, 1.2) + .003; ring(3, r, (x, z) => { const a = new THREE.Vector3(x, t * .15, z); const tt = (j + 1) / 20, rr = .014 * Math.pow(1 - tt, 1.2) + .003; const b = new THREE.Vector3(x * rr / r, tt * .15, z * rr / r); const m = add(new THREE.CylinderGeometry(.0006, .0007, a.distanceTo(b), 6), '#eef2fa', (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); m.lookAt(b); m.rotateX(Math.PI / 2); }, j * .3); torus(r, .00035, j % 3 ? '#cfd8ee' : P.sky, 0, t * .15, 0, Math.PI * 2, j % 3 ? undefined : glowO('#cfe8ff')).rotation.x = Math.PI / 2; }
      for (const [y, r] of [[.09, .0085], [.122, .0065]]) { cyl(r, r * .85, .007, '#fdfbff', 0, y, 0, 24); torus(r, .0006, P.lilac, 0, y + .0035, 0, Math.PI * 2, glowO('#bfa8ff')).rotation.x = Math.PI / 2; }
      cyl(.0008, .0016, .03, '#eef2fa', 0, .15, 0, 8); crystal(0, .186, 0, .002, '#ffe7a8');
      break;
    }
    case 'pagoda': {
      box(.02, .004, .02, P.stone, 0, 0, 0);
      let y = .004;
      for (let f = 0; f < 5; f++) {
        const w = .015 - f * .0018;
        box(w, .008, w, '#f3a7a0', 0, y, 0); for (const s of [-1, 1]) { add(new THREE.BoxGeometry(w * .5, .004, .0004), '#fff1c4', 0, y + .004, s * (w / 2 + .0002), glowO('#ffe7a8')); }
        const rf = add(new THREE.CylinderGeometry(w * .35, w * .95, .004, 4, 1), '#6f6892', 0, y + .01, 0); rf.rotation.y = Math.PI / 4;
        ring(4, w * .66, (x, z) => { const c = add(new THREE.ConeGeometry(.0008, .003, 6), gold, x, y + .009, z, goldO); c.rotation.z = Math.PI; halo(THREE, g, x, y + .007, z, .006, '#ffcf6a', .5); }, Math.PI / 4);
        y += .012;
      }
      cyl(.0005, .0008, .02, gold, 0, y, 0, 8, goldO); for (let j = 0; j < 7; j++) torus(.0016, .0003, gold, 0, y + .002 + j * .0022, 0, Math.PI * 2, goldO).rotation.x = Math.PI / 2; crystal(0, y + .024, 0, .0013, '#ffe7a8');
      for (const x of [-.014, .014]) { cyl(.0012, .0014, .016, '#e8533e', x, 0, .018, 8); } box(.034, .002, .003, '#2b2546', 0, .016, .018); box(.03, .0014, .0024, '#e8533e', 0, .013, .018);
      ivy(-.012, 0, -.012, .0022); ivy(.012, 0, -.012, .0022);
      break;
    }
    // ---------- Girona ----------
    case 'gironacat': {
      for (let i = 0; i < 8; i++) box(.04 - i * .002, .003, .006, P.warm, 0, i * .003, .02 - i * .006 + .03 - .03);
      box(.03, .04, .024, P.stone, 0, .024, -.018);
      for (let j = 0; j < 3; j++) { box(.032 - j * .006, .0012, .026, gold, 0, .03 + j * .012, -.018, goldO); for (let i = -2; i <= 2; i++) cyl(.0008, .001, .01, '#fffaf0', i * .005 * (1 - j * .2), .031 + j * .012, -.0055, 8); }
      const ro = add(new THREE.CylinderGeometry(.005, .005, .0006, 24), '#c9b6ef', 0, .056, -.0058, glowO('#d6c6ff')); ro.rotation.x = Math.PI / 2; halo(THREE, g, 0, .056, -.005, .014, '#d6c6ff', .5);
      box(.012, .018, .012, P.stone, 0, .064, -.018); dome(.006, '#a8b8d6', 0, .082, -.018); crystal(0, .092, -.018, .0016, '#ffe7a8');
      for (const x of [-.022, .022]) ivy(x, .02, -.004, .002, 4);
      break;
    }
    case 'onyar': {
      const cols = ['#f2b48c', '#f6dd9b', '#e98f7a', '#f5c6d4', '#c9e2a0', '#f0c27a', '#e6d3b8', '#b9d4ec'];
      add(new THREE.BoxGeometry(.1, .0016, .018), '#8fd0e6', 0, .0008, .016, {roughness: .12, metalness: .1});
      for (let i = 0; i < 12; i++) { const x = -.05 + i * .009, h = .026 + ((i * 5) % 4) * .006, c = cols[i % 8]; box(.0086, h, .014, c, x, 0, 0);
        for (let f = 0; f < Math.floor(h / .006); f++) { add(new THREE.BoxGeometry(.0028, .0036, .0004), P.lilac, x - .002, .004 + f * .006, .0072, glowO('#bfa8ff')); add(new THREE.BoxGeometry(.0028, .0036, .0004), P.lilac, x + .002, .004 + f * .006, .0072, glowO('#bfa8ff')); box(.0072, .0006, .0018, '#fffaf0', x, .002 + f * .006, .0078); }
        box(.0092, .0012, .015, gold, x, h, 0, goldO); }
      const b = add(new THREE.TorusGeometry(.007, .0012, 6, 16, Math.PI), '#e8533e', -.01, .0008, .016); b.rotation.y = Math.PI / 2;
      for (let i = 0; i < 6; i++) lantern(-.045 + i * .018, .025, .006);
      break;
    }
    case 'peixateries': {
      // puente de hierro rojo de Eiffel, convertido en un puente élfico de celosía
      add(new THREE.BoxGeometry(.11, .0016, .03), '#8fd0e6', 0, .0008, 0, {roughness: .12});
      box(.09, .0018, .008, '#b48d69', 0, .01, 0);
      for (const z of [-.0045, .0045]) { box(.09, .0016, .0008, '#e8533e', 0, .02, z); box(.09, .0016, .0008, '#e8533e', 0, .011, z); for (let i = 0; i < 18; i++) { const x = -.042 + i * .005; const d = add(new THREE.BoxGeometry(.0006, .011, .0006), '#e8533e', x, .0155, z); d.rotation.z = i % 2 ? .45 : -.45; } }
      for (const x of [-.045, .045]) { box(.006, .01, .012, P.stone, x, 0, 0); lantern(x, .007, .012); lantern(x, -.007, .012); }
      for (let i = 0; i < 5; i++) sph(.0012, '#fff1c4', -.036 + i * .018, .022, 0, glowO('#ffd98a'));
      break;
    }
    // ---------- Múnich ----------
    case 'frauenkirche': {
      box(.03, .026, .05, '#e8b5a0', 0, 0, .012);
      const r = add(new THREE.CylinderGeometry(.015, .015, .05, 3), P.slate, 0, .026, .012); r.rotation.x = Math.PI / 2; r.scale.set(1.15, .55, 1); r.rotation.y = 0;
      for (let i = 0; i < 6; i++) for (const s of [-1, 1]) add(new THREE.BoxGeometry(.0004, .014, .004), P.lilac, s * .0152, .008, -.008 + i * .008, glowO('#bfa8ff'));
      for (const x of [-.008, .008]) {
        box(.012, .07, .012, '#e8b5a0', x, 0, -.018);
        for (let j = 0; j < 5; j++) for (const s of [-1, 1]) add(new THREE.BoxGeometry(.003, .007, .0004), P.lilac, x, .015 + j * .011, -.018 + s * .0062, glowO('#bfa8ff'));
        box(.0125, .0012, .0125, gold, x, .07, -.018, goldO);
        lathe([[.0068, 0], [.0074, .004], [.007, .009], [.004, .014], [.0016, .017], [.0018, .019], [0, .022]], '#6fae8a', x, .071, -.018, 20, {roughness: .3, metalness: .2});
        cyl(.0003, .0003, .006, gold, x, .093, -.018, 6, goldO); crystal(x, .1, -.018, .0011, '#ffe7a8');
      }
      ivy(.016, 0, .03, .0022);
      break;
    }
    case 'rathaus': {
      box(.06, .03, .016, '#efe6d6', 0, 0, 0);
      for (let i = 0; i < 12; i++) { const x = -.0275 + i * .005; for (let j = 0; j < 3; j++) add(new THREE.BoxGeometry(.0026, .006, .0004), P.lilac, x, .005 + j * .0085, .0082, glowO('#bfa8ff')); cone(.0012, .006, P.slate, x, .03, .0075, 6); }
      ped(.06, .012, .014, P.slate, 0, .03, 0);
      box(.012, .07, .012, '#efe6d6', 0, 0, .002);
      const gl = add(new THREE.BoxGeometry(.0108, .008, .0004), '#f6dd9b', 0, .052, .0082, glowO('#ffe7a8')); void gl;
      for (let i = 0; i < 4; i++) sph(.0011, ['#e98f7a', '#8fb3e6', '#9fd6a8', '#f5c6d4'][i], -.0035 + i * .0023, .05, .009);
      const cl = add(new THREE.CylinderGeometry(.0042, .0042, .001, 24), '#fffaf0', 0, .062, .0082, glowO('#fff3d0')); cl.rotation.x = Math.PI / 2;
      ring(4, .0055, (x, z) => { cyl(.001, .0012, .014, '#efe6d6', x, .07, z + .002, 6); cone(.0014, .008, P.slate, x, .084, z + .002, 6); });
      cone(.006, .03, P.slate, 0, .07, .002, 8); crystal(0, .104, .002, .0014, '#ffe7a8');
      break;
    }
    case 'allianz': {
      // estadio como una nube de luz élfica
      const st = lathe([[.034, 0], [.038, .008], [.039, .016], [.036, .022], [.03, .025], [.026, .024]], '#f4f6fa', 0, 0, 0, 48, {roughness: .25, transparent: true, opacity: .92}); void st;
      for (let j = 0; j < 6; j++) torus(.038 - Math.abs(j - 2.5) * .0012, .0009, j % 2 ? '#e3d6ff' : '#cfe8ff', 0, .003 + j * .0038, 0, Math.PI * 2, glowO(j % 2 ? '#d6c6ff' : '#cfe8ff')).rotation.x = Math.PI / 2;
      const pitch = add(new THREE.CylinderGeometry(.024, .024, .001, 40), '#8fd08f', 0, .006, 0); pitch.scale.z = .7;
      halo(THREE, g, 0, .012, 0, .09, '#d6c6ff', .3); crystal(0, .035, 0, .0018, '#ffe7a8');
      break;
    }
    // ---------- Cracovia ----------
    case 'sukiennice': {
      box(.07, .016, .022, '#f3e2c4', 0, 0, 0);
      for (let i = 0; i < 9; i++) arch(-.032 + i * .008, 0, .0115, .006, .012, .0015, '#fffaf0');
      box(.072, .006, .023, '#f6e8d0', 0, .016, 0);
      for (let i = 0; i < 18; i++) { const x = -.034 + i * .004; const m = add(new THREE.SphereGeometry(.0014, 10, 6), '#fffaf0', x, .0225, .0115); m.scale.set(.6, 1.6, .4); }
      for (let i = 0; i < 14; i++) sph(.0011, i % 2 ? '#e98f7a' : '#fffaf0', -.032 + i * .005, .025, -.0115);
      const rf = add(new THREE.CylinderGeometry(.011, .011, .068, 3), '#e59b7a', 0, .028, 0); rf.rotation.z = Math.PI / 2; rf.scale.set(1, .7, 1);
      for (const x of [-.036, .036]) { cyl(.0026, .0026, .03, '#f3e2c4', x, 0, .011, 10); cone(.003, .01, '#6fae8a', x, .03, .011, 10); crystal(x, .043, .011, .0009); }
      ring(8, .045, (x, z) => lantern(x, z * .5, .009));
      break;
    }
    case 'mariacki': {
      box(.026, .03, .05, '#d98a6e', 0, 0, .012);
      ped(.026, .012, .05, '#a7b6d6', 0, .03, .012);
      for (let i = 0; i < 5; i++) for (const s of [-1, 1]) add(new THREE.BoxGeometry(.0004, .016, .004), P.lilac, s * .0132, .01, -.006 + i * .008, glowO('#bfa8ff'));
      box(.011, .072, .011, '#d98a6e', -.008, 0, -.018); box(.011, .058, .011, '#d98a6e', .008, 0, -.018);
      for (const [x, h] of [[-.008, .072], [.008, .058]]) for (let j = 0; j < 4; j++) add(new THREE.BoxGeometry(.003, .008, .0004), P.lilac, x, .016 + j * (h - .02) / 4, -.0124, glowO('#bfa8ff'));
      cone(.006, .016, '#6fae8a', -.008, .072, -.018, 8); ring(8, .0062, (x, z) => cone(.0012, .007, '#6fae8a', -.008 + x, .072, -.018 + z, 6));
      const cr = add(new THREE.TorusGeometry(.002, .0004, 6, 12), gold, -.008, .076, -.012, goldO); void cr; crystal(-.008, .093, -.018, .0012, '#ffe7a8');
      lathe([[.0058, 0], [.006, .004], [.0035, .008], [.0012, .012], [0, .014]], '#6fae8a', .008, .058, -.018, 16); crystal(.008, .076, -.018, .001);
      break;
    }
    case 'wawel': {
      cone(.05, .012, '#9fd6a3', 0, 0, 0, 24);
      box(.05, .018, .04, '#f3e2c4', 0, .01, 0);
      for (let i = 0; i < 8; i++) for (const z of [-.0202, .0202]) add(new THREE.BoxGeometry(.003, .005, .0004), P.lilac, -.021 + i * .006, .017, z, glowO('#bfa8ff'));
      ped(.05, .012, .04, '#e59b7a', 0, .028, 0);
      dome(.0055, gold, .014, .03, .016, goldO); cyl(.0012, .0016, .006, gold, .014, .035, .016, 8, goldO); crystal(.014, .045, .016, .0012, '#ffe7a8');
      for (const [x, z, h] of [[-.024, -.018, .04], [.024, -.018, .034], [-.024, .018, .03]]) { cyl(.004, .0045, h, '#f3e2c4', x, .01, z, 14); cone(.005, .012, '#6fae8a', x, .01 + h, z, 14); crystal(x, .024 + h, z, .0009); }
      flag(0, .044, -.01, P.rose);
      break;
    }
    // ---------- Varsovia ----------
    case 'pkin': {
      const tiers = [[.04, .018, .03], [.03, .024, .024], [.022, .022, .018], [.016, .018, .014], [.012, .012, .01]];
      let y = 0;
      for (const [w, h, d] of tiers) { box(w, h, d, '#efe6da', 0, y, 0); for (let r = 0; r < Math.round(h / .0045); r++) for (const s of [-1, 1]) { add(new THREE.BoxGeometry(w * .8, .0024, .0004), P.lilac, 0, y + .002 + r * .0045, s * (d / 2 + .0002), glowO('#bfa8ff')); add(new THREE.BoxGeometry(.0004, .0024, d * .8), P.lilac, s * (w / 2 + .0002), y + .002 + r * .0045, 0, glowO('#bfa8ff')); }
        ring(4, w * .62, (x, z) => cone(.0012, .006, gold, x, y + h, z, 6, goldO), Math.PI / 4); box(w + .0016, .0012, d + .0016, gold, 0, y + h, 0, goldO); y += h + .0012; }
      lathe([[.0055, 0], [.005, .008], [.003, .02], [.0012, .032], [0, .036]], '#efe6da', 0, y, 0, 8);
      cyl(.0003, .0005, .016, gold, 0, y + .036, 0, 6, goldO); crystal(0, y + .055, 0, .002, '#ffe7a8');
      break;
    }
    case 'zamek': {
      box(.06, .024, .03, '#e98f7a', 0, 0, 0);
      for (let i = 0; i < 11; i++) for (let j = 0; j < 2; j++) add(new THREE.BoxGeometry(.003, .006, .0004), P.lilac, -.027 + i * .0054, .006 + j * .009, .0152, glowO('#bfa8ff'));
      const rf = add(new THREE.CylinderGeometry(.013, .013, .06, 3), '#8f7f9a', 0, .03, 0); rf.rotation.z = Math.PI / 2; rf.scale.set(1, .5, 1);
      box(.012, .05, .012, '#e98f7a', 0, 0, .012);
      const cl = add(new THREE.CylinderGeometry(.0045, .0045, .001, 24), gold, 0, .04, .0185, goldO); cl.rotation.x = Math.PI / 2;
      lathe([[.0068, 0], [.0072, .004], [.005, .008], [.0024, .011], [.003, .013], [.0012, .017], [0, .02]], '#6fae8a', 0, .05, .012, 16, {roughness: .3});
      crystal(0, .074, .012, .0014, '#ffe7a8'); flag(.028, .03, 0, P.rose);
      break;
    }
    case 'zygmunt': {
      for (let i = 0; i < 4; i++) box(.024 - i * .004, .0025, .024 - i * .004, P.warm, 0, i * .0025, 0);
      box(.008, .01, .008, P.stone, 0, .01, 0);
      cyl(.0024, .0028, .05, '#ead6c2', 0, .02, 0, 16); for (let j = 0; j < 6; j++) torus(.0028, .0004, gold, 0, .025 + j * .008, 0, Math.PI * 2, goldO).rotation.x = Math.PI / 2;
      box(.006, .002, .006, gold, 0, .07, 0, goldO);
      lathe([[.002, 0], [.0016, .006], [.0018, .01], [0, .012]], gold, 0, .072, 0, 12, goldO); sph(.0012, gold, 0, .085, 0, goldO);
      const sw = add(new THREE.BoxGeometry(.0005, .014, .0005), gold, .003, .084, 0, goldO); sw.rotation.z = -.6;
      const cr = add(new THREE.BoxGeometry(.0008, .006, .0008), gold, -.003, .086, 0, goldO); void cr; crystal(-.003, .092, 0, .0012, '#ffe7a8');
      ring(6, .016, (x, z) => lantern(x, z, .01));
      break;
    }
    // ---------- Oslo ----------
    case 'oslopera': {
      const sh = new THREE.Shape(); sh.moveTo(-.04, -.03); sh.lineTo(.04, -.03); sh.lineTo(.04, .03); sh.lineTo(-.04, .03); sh.closePath();
      const pl = add(new THREE.ExtrudeGeometry(sh, {depth: .004, bevelEnabled: false}), '#fbfbff', 0, 0, 0, {roughness: .3}); pl.rotation.x = -Math.PI / 2;
      const ramp = add(new THREE.BoxGeometry(.05, .002, .03), '#fbfbff', -.012, .01, .004, {roughness: .3}); ramp.rotation.z = .35;
      const ramp2 = add(new THREE.BoxGeometry(.03, .002, .024), '#f4f6fa', .016, .014, -.004, {roughness: .3}); ramp2.rotation.x = -.4;
      const fly = box(.016, .034, .016, '#e2e6ee', .012, .004, -.006); fly.rotation.y = .3;
      for (let i = 0; i < 6; i++) add(new THREE.BoxGeometry(.004, .012, .0004), '#cfe8ff', .002 + i * .0045, .01, .0152, glowO('#cfe8ff'));
      add(new THREE.BoxGeometry(.1, .0012, .03), '#8fd0e6', 0, .0006, .03, {roughness: .1});
      halo(THREE, g, .01, .02, .01, .04, '#cfe8ff', .3); crystal(.012, .046, -.006, .0014, '#ffe7a8');
      break;
    }
    case 'oslohall': {
      box(.04, .022, .026, '#d98a6e', 0, 0, 0);
      for (const x of [-.014, .014]) { box(.014, .06, .016, '#d98a6e', x, 0, -.002); for (let j = 0; j < 7; j++) for (const s of [-1, 1]) add(new THREE.BoxGeometry(.0022, .005, .0004), P.lilac, x + s * .003, .008 + j * .0072, .0062, glowO('#bfa8ff')); box(.0145, .0014, .0165, gold, x, .06, -.002, goldO); cone(.0036, .008, '#6fae8a', x, .0614, -.002, 4).rotation.y = Math.PI / 4; }
      const cl = add(new THREE.CylinderGeometry(.0034, .0034, .0008, 20), gold, .014, .052, .0062, goldO); cl.rotation.x = Math.PI / 2;
      for (let i = 0; i < 5; i++) arch(-.008 + i * .004, 0, .0132, .0034, .009, .001, '#fffaf0');
      crystal(-.014, .076, -.002, .0012, '#ffe7a8');
      break;
    }
    case 'holmenkollen': {
      cone(.04, .03, '#e9f2f8', 0, 0, 0, 24);
      const ramp = add(new THREE.BoxGeometry(.008, .002, .09), '#fbfbff', 0, .05, -.01, {roughness: .3}); ramp.rotation.x = .55;
      const t = add(new THREE.BoxGeometry(.006, .03, .006), '#dfe6f0', 0, .074, -.04); void t; crystal(0, .095, -.04, .0016, '#ffe7a8');
      for (let i = 0; i < 6; i++) { const l = add(new THREE.CylinderGeometry(.0006, .0006, .05 - i * .006, 6), '#c9d6ee', -.003, .025 - i * .003, -.036 + i * .009); void l; }
      ring(10, .03, (x, z, a, i) => sph(.0045 + (i % 3) * .001, '#2f6b4f', x, .01, z));
      break;
    }
    // ---------- Manchester ----------
    case 'mantownhall': {
      box(.06, .026, .03, '#e9dccb', 0, 0, 0);
      for (let i = 0; i < 10; i++) { const x = -.027 + i * .006; add(new THREE.BoxGeometry(.003, .012, .0004), P.lilac, x, .008, .0152, glowO('#bfa8ff')); cone(.0013, .006, P.slate, x, .026, .014, 6); }
      ped(.06, .01, .028, P.slate, 0, .026, 0);
      box(.012, .07, .012, '#e9dccb', 0, 0, .012);
      for (let j = 0; j < 5; j++) add(new THREE.BoxGeometry(.0026, .007, .0004), P.lilac, 0, .02 + j * .009, .0182, glowO('#bfa8ff'));
      const cl = add(new THREE.CylinderGeometry(.0042, .0042, .001, 24), '#fffaf0', 0, .066, .0182, glowO('#fff3d0')); cl.rotation.x = Math.PI / 2;
      ring(4, .0062, (x, z) => { cyl(.0012, .0014, .012, '#e9dccb', x, .07, z + .012, 6); cone(.0016, .008, P.slate, x, .082, z + .012, 6); });
      cone(.0062, .03, P.slate, 0, .07, .012, 8); crystal(0, .104, .012, .0014, '#ffe7a8');
      break;
    }
    case 'beetham': {
      box(.018, .12, .01, '#cfe0f0', 0, 0, 0, {metalness: .35, roughness: .12});
      box(.022, .05, .013, '#cfe0f0', 0, .064, 0, {metalness: .35, roughness: .12});
      for (let j = 0; j < 26; j++) { add(new THREE.BoxGeometry(j > 13 ? .022 : .018, .0005, .0004), '#fff1c4', 0, .004 + j * .0045, j > 13 ? .0067 : .0052, glowO('#ffe7a8')); }
      const fin = add(new THREE.BoxGeometry(.002, .03, .014), '#efe3ff', .0115, .12, 0, glowO('#d6c6ff')); void fin;
      crystal(0, .13, 0, .0018, '#ffe7a8'); halo(THREE, g, 0, .12, 0, .03, '#cfe8ff', .3);
      break;
    }
    case 'mancentral': {
      cyl(.022, .022, .03, '#f3ead8', 0, 0, 0, 40);
      ring(20, .0225, (x, z) => cyl(.001, .0012, .022, '#fffaf0', x, .004, z, 8));
      for (let i = 0; i < 20; i++) { const a = (i + .5) / 20 * Math.PI * 2; add(new THREE.BoxGeometry(.0026, .012, .0004), P.lilac, Math.cos(a) * .0212, .014, Math.sin(a) * .0212, glowO('#bfa8ff')).rotation.y = -a + Math.PI / 2; }
      cyl(.023, .023, .002, gold, 0, .03, 0, 40, goldO);
      lathe([[.021, 0], [.018, .006], [.012, .011], [.005, .014], [0, .0145]], '#a8b8d6', 0, .032, 0, 40);
      box(.026, .02, .01, '#f3ead8', 0, 0, .022); for (let i = 0; i < 4; i++) cyl(.0012, .0014, .018, '#fffaf0', -.009 + i * .006, .001, .0275, 10); ped(.028, .006, .01, '#f3ead8', 0, .02, .022);
      crystal(0, .05, 0, .0016, '#ffe7a8');
      break;
    }
    // ---------- Liverpool ----------
    case 'liver': {
      box(.05, .05, .026, '#ece6dc', 0, 0, 0);
      for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) add(new THREE.BoxGeometry(.0034, .005, .0004), P.lilac, -.021 + i * .006, .005 + j * .0075, .0132, glowO('#bfa8ff'));
      for (const x of [-.016, .016]) {
        box(.012, .024, .012, '#ece6dc', x, .05, 0);
        for (const [dx, dz, rx, rz] of [[0, .0062, Math.PI / 2, 0], [.0062, 0, 0, Math.PI / 2], [-.0062, 0, 0, Math.PI / 2]]) { const c = add(new THREE.CylinderGeometry(.0045, .0045, .001, 24), '#fffaf0', x + dx, .064, dz, glowO('#fff3d0')); c.rotation.set(rx, 0, rz); }
        ring(8, .0052, (cx, cz) => cyl(.0007, .0007, .008, '#ece6dc', x + cx, .074, cz, 6));
        dome(.0058, '#9fd6c4', x, .082, 0, {roughness: .3}); cyl(.0008, .001, .006, '#9fd6c4', x, .087, 0, 8);
        const bird = add(new THREE.SphereGeometry(.0024, 12, 8), gold, x, .096, 0, goldO); bird.scale.set(1, 1.3, .8);
        for (const s of [-1, 1]) { const w = add(new THREE.BoxGeometry(.006, .0006, .002), gold, x + s * .0035, .098, 0, goldO); w.rotation.z = s * .5; }
      }
      crystal(0, .062, 0, .0014, '#ffe7a8');
      break;
    }
    case 'livcat': {
      box(.03, .03, .06, '#e6b8a0', 0, 0, 0);
      ped(.03, .012, .06, '#d6a28a', 0, .03, 0);
      for (let i = 0; i < 6; i++) for (const s of [-1, 1]) add(new THREE.BoxGeometry(.0004, .018, .005), P.lilac, s * .0152, .006, -.025 + i * .01, glowO('#bfa8ff'));
      box(.024, .08, .024, '#e6b8a0', 0, 0, 0);
      for (const s of [-1, 1]) { add(new THREE.BoxGeometry(.008, .03, .0004), P.lilac, 0, .04, s * .0122, glowO('#bfa8ff')); add(new THREE.BoxGeometry(.0004, .03, .008), P.lilac, s * .0122, .04, 0, glowO('#bfa8ff')); }
      for (const [x, z] of [[.011, .011], [-.011, .011], [.011, -.011], [-.011, -.011]]) { box(.003, .088, .003, '#d6a28a', x, 0, z); cone(.0022, .01, '#d6a28a', x, .088, z, 6); crystal(x, .1, z, .0008); }
      box(.025, .0014, .025, gold, 0, .08, 0, goldO);
      break;
    }
    case 'albertdock': {
      add(new THREE.BoxGeometry(.1, .0014, .04), '#8fd0e6', 0, .0007, .012, {roughness: .1});
      for (const [x, z, w, d] of [[0, -.01, .08, .016], [-.034, .016, .014, .03], [.034, .016, .014, .03]]) {
        box(w, .022, d, '#d98a6e', x, 0, z);
        const n = Math.round(Math.max(w, d) / .006);
        for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) { const t = -Math.max(w, d) / 2 + (i + .5) * Math.max(w, d) / n; if (w > d) add(new THREE.BoxGeometry(.0026, .004, .0004), P.lilac, x + t, .006 + j * .006, z + d / 2 + .0002, glowO('#bfa8ff')); else add(new THREE.BoxGeometry(.0004, .004, .0026), P.lilac, x + (x > 0 ? -1 : 1) * (w / 2 + .0002), .006 + j * .006, z + t, glowO('#bfa8ff')); }
        box(w + .001, .0014, d + .001, '#8f7f9a', x, .022, z);
      }
      for (let i = 0; i < 10; i++) cyl(.0012, .0012, .006, '#fdfbff', -.036 + i * .008, 0, -.0005, 8);
      const boat = add(new THREE.CapsuleGeometry(.002, .012, 4, 8), '#b48d69', 0, .002, .016); boat.rotation.z = Math.PI / 2; boat.scale.set(1, .5, 1); cyl(.0003, .0003, .012, '#b48d69', 0, .003, .016, 4); const sl = add(new THREE.BoxGeometry(.006, .009, .0002), '#fffaf0', .003, .008, .016, {side: THREE.DoubleSide}); void sl;
      for (let i = 0; i < 6; i++) lantern(-.04 + i * .016, .03, .006);
      break;
    }
    // ---------- Oxford ----------
    case 'radcliffe': {
      for (let i = 0; i < 3; i++) cyl(.026 - i * .001, .026 - i * .001, .002, P.warm, 0, i * .002, 0, 16);
      cyl(.022, .022, .016, '#ecd9b4', 0, .006, 0, 16);
      ring(16, .0225, (x, z, a) => { cyl(.0012, .0014, .022, '#fffaf0', x, .022, z, 8); add(new THREE.BoxGeometry(.003, .01, .0004), P.lilac, x * .92, .032, z * .92, glowO('#bfa8ff')).rotation.y = -a + Math.PI / 2; }, Math.PI / 16);
      cyl(.021, .021, .022, '#ecd9b4', 0, .022, 0, 32);
      cyl(.0235, .0235, .0016, gold, 0, .044, 0, 32, goldO); ring(24, .0225, (x, z) => sph(.0008, '#fffaf0', x, .047, z));
      cyl(.016, .017, .006, '#ecd9b4', 0, .046, 0, 32);
      lathe([[.0165, 0], [.0155, .006], [.012, .012], [.007, .016], [.003, .018], [0, .0182]], '#a8b8d6', 0, .052, 0, 32);
      for (let i = 0; i < 16; i++) { const t = add(new THREE.TorusGeometry(.016, .0003, 4, 16, Math.PI / 2), gold, 0, .052, 0, goldO); t.rotation.y = i / 16 * Math.PI * 2; t.scale.y = 1.1; }
      cyl(.0026, .003, .008, '#ecd9b4', 0, .07, 0, 12); dome(.003, gold, 0, .078, 0, goldO); crystal(0, .086, 0, .0013, '#ffe7a8');
      break;
    }
    case 'tomtower': {
      box(.06, .02, .014, '#ecd9b4', 0, 0, 0);
      for (let i = 0; i < 10; i++) { const x = -.027 + i * .006; add(new THREE.BoxGeometry(.003, .008, .0004), P.lilac, x, .008, .0072, glowO('#bfa8ff')); box(.0024, .003, .002, '#ecd9b4', x, .02, .006); }
      for (const x of [-.008, .008]) { box(.007, .04, .008, '#ecd9b4', x, 0, .002); cone(.0035, .014, '#ecd9b4', x, .04, .002, 8); crystal(x, .056, .002, .0008); }
      arch(0, 0, .007, .009, .016, .002, '#fffaf0');
      box(.012, .016, .012, '#ecd9b4', 0, .02, .001);
      cyl(.0058, .0062, .008, '#ecd9b4', 0, .036, .001, 8);
      ring(8, .0062, (x, z) => { const w = add(new THREE.BoxGeometry(.0016, .005, .0004), P.lilac, x, .04, z + .001, glowO('#bfa8ff')); w.lookAt(0, .04, .001); }, Math.PI / 8);
      lathe([[.0062, 0], [.0058, .004], [.004, .009], [.0018, .013], [0, .015]], '#ecd9b4', 0, .044, .001, 8);
      cyl(.0004, .0004, .006, gold, 0, .059, .001, 6, goldO); crystal(0, .067, .001, .0013, '#ffe7a8');
      break;
    }
    case 'sighs': {
      for (const x of [-.022, .022]) { box(.03, .034, .02, '#ecd9b4', x, 0, 0); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) add(new THREE.BoxGeometry(.0034, .005, .0004), P.lilac, x - .01 + i * .0068, .006 + j * .009, .0102, glowO('#bfa8ff')); ped(.03, .008, .02, '#ecd9b4', x, .034, 0); }
      const br = add(new THREE.TorusGeometry(.012, .0042, 8, 24, Math.PI), '#f3e4c8', 0, .016, 0); br.scale.set(1, .45, 1.6); void br;
      box(.016, .008, .009, '#f3e4c8', 0, .016, 0);
      for (let i = 0; i < 4; i++) { const w = add(new THREE.BoxGeometry(.0024, .004, .0004), '#fff1c4', -.0045 + i * .003, .0205, .0047, glowO('#ffe7a8')); void w; }
      for (let i = 0; i < 6; i++) sph(.0007, gold, -.0075 + i * .003, .0245, 0, goldO);
      ivy(-.035, 0, .01, .0024); ivy(.035, 0, .01, .0024);
      break;
    }
    // ---------- Birmingham ----------
    case 'bhamlib': {
      const lv = [[.05, .016, .036, '#f6dd9b'], [.044, .016, .032, '#cfe0f0'], [.038, .014, .028, '#cfe0f0'], [.03, .012, .024, '#f3e4c8']];
      let y = 0;
      for (const [w, h, d, c] of lv) {
        box(w, h, d, c, (lv.indexOf(lv.find(l => l[0] === w)) % 2 ? .003 : -.002), y, 0, {metalness: .2, roughness: .3});
        for (const s of [-1, 1]) for (let i = 0; i < Math.round(w / .004); i++) { const t = add(new THREE.TorusGeometry(.0016, .00025, 4, 10), gold, -w / 2 + .002 + i * .004, y + h / 2, s * (d / 2 + .0003), goldO); t.scale.y = 1.3; }
        y += h;
      }
      cyl(.006, .006, .008, gold, 0, y, 0, 20, goldO); halo(THREE, g, 0, y + .006, 0, .02, '#ffe9b8', .5); crystal(0, y + .014, 0, .0014, '#ffe7a8');
      break;
    }
    case 'selfridges': {
      const b = add(new THREE.SphereGeometry(.03, 40, 24), '#a8c6e6', 0, .02, 0, {roughness: .3, metalness: .3}); b.scale.set(1.4, .75, .9);
      for (let i = 0; i < 160; i++) { const u = Math.random() * Math.PI * 2, v = Math.random() * Math.PI * .45 + .2; const x = Math.cos(u) * Math.sin(v) * .03 * 1.4, y = Math.cos(v) * .03 * .75 + .02, z = Math.sin(u) * Math.sin(v) * .03 * .9; const d = add(new THREE.CylinderGeometry(.0016, .0016, .0005, 12), '#f4f6fa', x * 1.02, y, z * 1.02, {metalness: .6, roughness: .2}); d.lookAt(x * 3, (y - .02) * 3 + .02, z * 3); d.rotateX(Math.PI / 2); }
      halo(THREE, g, 0, .03, 0, .05, '#cfe8ff', .25); crystal(0, .046, 0, .0014, '#ffe7a8');
      break;
    }
    case 'oldjoe': {
      box(.012, .07, .012, '#d98a6e', 0, 0, 0);
      for (let j = 0; j < 6; j++) for (const [x, z, ry] of [[0, .0062, 0], [0, -.0062, 0], [.0062, 0, Math.PI / 2], [-.0062, 0, Math.PI / 2]]) add(new THREE.BoxGeometry(.003, .006, .0004), P.lilac, x, .008 + j * .009, z, glowO('#bfa8ff')).rotation.y = ry;
      for (const [x, z] of [[.0062, .0062], [-.0062, .0062], [.0062, -.0062], [-.0062, -.0062]]) box(.002, .074, .002, '#e6b8a0', x, 0, z);
      for (const [x, z, rx, rz] of [[0, .0066, Math.PI / 2, 0], [0, -.0066, Math.PI / 2, 0], [.0066, 0, 0, Math.PI / 2], [-.0066, 0, 0, Math.PI / 2]]) { const c = add(new THREE.CylinderGeometry(.0042, .0042, .001, 24), '#fffaf0', x, .066, z, glowO('#fff3d0')); c.rotation.set(rx, 0, rz); }
      box(.013, .0014, .013, gold, 0, .074, 0, goldO);
      lathe([[.0072, 0], [.0055, .008], [.0035, .016], [.0015, .022], [0, .024]], P.slate, 0, .075, 0, 4).rotation.y = Math.PI / 4;
      crystal(0, .104, 0, .0013, '#ffe7a8'); ivy(.007, 0, .007, .0022);
      break;
    }
    // ---------- Lyon ----------
    case 'fourviere': {
      box(.04, .026, .024, '#fbf6ee', 0, 0, 0);
      for (const [x, z] of [[-.019, -.011], [.019, -.011], [-.019, .011], [.019, .011]]) { const o = z > 0 ? 0 : 0; void o; box(.009, .04, .009, '#fbf6ee', x, 0, z); for (let j = 0; j < 4; j++) add(new THREE.BoxGeometry(.003, .005, .0004), P.lilac, x, .008 + j * .008, z + Math.sign(z) * .0047, glowO('#bfa8ff')); ring(8, .005, (cx, cz) => sph(.0009, '#fffaf0', x + cx, .042, z + cz)); box(.01, .002, .01, gold, x, .04, z, goldO); }
      for (let i = 0; i < 5; i++) arch(-.012 + i * .006, 0, .0122, .005, .014, .0012, '#fffaf0');
      ped(.04, .01, .024, '#a8b8d6', 0, .026, 0);
      const st = lathe([[.0024, 0], [.0018, .006], [.0022, .009], [0, .011]], gold, .019, .041, .011, 12, goldO); void st;
      crystal(0, .04, 0, .0016, '#ffe7a8'); ivy(-.02, 0, .012, .002);
      break;
    }
    case 'saintjean': {
      box(.04, .03, .02, '#ead6c2', 0, 0, 0);
      for (const x of [-.014, .014]) { box(.01, .044, .02, '#ead6c2', x, 0, 0); for (let j = 0; j < 3; j++) add(new THREE.BoxGeometry(.0034, .008, .0004), P.lilac, x, .01 + j * .011, .0102, glowO('#bfa8ff')); box(.011, .002, .021, gold, x, .044, 0, goldO); }
      for (let i = 0; i < 3; i++) arch(-.008 + i * .008, 0, .0105, .0065, .016, .0014, '#fffaf0');
      const ro = add(new THREE.CylinderGeometry(.0058, .0058, .0006, 24), '#c9b6ef', 0, .024, .0103, glowO('#d6c6ff')); ro.rotation.x = Math.PI / 2; halo(THREE, g, 0, .024, .011, .016, '#d6c6ff', .5);
      ped(.028, .01, .018, '#ead6c2', 0, .03, 0);
      for (let i = 0; i < 9; i++) cone(.0008, .004, '#ead6c2', -.018 + i * .0045, .03, .0102, 6);
      crystal(0, .046, 0, .0013, '#ffe7a8');
      break;
    }
    case 'crayon': {
      cyl(.008, .009, .11, '#e8b5a0', 0, 0, 0, 24);
      for (let j = 0; j < 22; j++) torus(.0088, .00035, j % 4 === 0 ? gold : '#f6dd9b', 0, .004 + j * .005, 0, Math.PI * 2, j % 4 === 0 ? goldO : glowO('#ffe7a8')).rotation.x = Math.PI / 2;
      lathe([[.008, 0], [.006, .008], [.0035, .016], [.0012, .022], [0, .024]], '#e98f7a', 0, .11, 0, 24, {roughness: .3});
      crystal(0, .14, 0, .0018, '#ffe7a8'); halo(THREE, g, 0, .12, 0, .03, '#ffd0de', .3);
      break;
    }
    // ---------- Praga ----------
    case 'tyn': {
      box(.03, .03, .05, '#ead6c2', 0, 0, .012);
      ped(.03, .016, .05, '#e59b7a', 0, .03, .012);
      for (const x of [-.009, .009]) {
        box(.012, .06, .012, '#ead6c2', x, 0, -.018);
        for (let j = 0; j < 4; j++) add(new THREE.BoxGeometry(.003, .007, .0004), P.lilac, x, .012 + j * .011, -.0118, glowO('#bfa8ff'));
        cone(.009, .036, '#4f5d77', x, .06, -.018, 8);
        for (const [dx, dz] of [[.006, .006], [-.006, .006], [.006, -.006], [-.006, -.006]]) { cone(.0024, .014, '#4f5d77', x + dx, .062, -.018 + dz, 8); sph(.001, gold, x + dx, .0775, -.018 + dz, goldO); }
        ring(4, .0068, (cx, cz) => cone(.0016, .008, '#4f5d77', x + cx, .07, -.018 + cz, 6));
        crystal(x, .1, -.018, .0013, '#ffe7a8');
      }
      break;
    }
    case 'charles': {
      add(new THREE.BoxGeometry(.11, .0014, .03), '#8fd0e6', 0, .0007, 0, {roughness: .1});
      box(.084, .003, .008, '#d8cdb8', 0, .011, 0);
      for (let i = 0; i < 5; i++) { const x = -.032 + i * .016; const a = add(new THREE.TorusGeometry(.0055, .0022, 6, 16, Math.PI), '#d8cdb8', x, .005, 0); a.scale.z = 2; box(.003, .006, .009, '#d8cdb8', x - .008, 0, 0); }
      for (let i = 0; i < 8; i++) for (const z of [-.0042, .0042]) { cyl(.0006, .0008, .005, '#4f4a5e', -.03 + i * .0086, .014, z, 6); sph(.001, '#4f4a5e', -.03 + i * .0086, .0198, z); }
      for (const x of [-.048, .048]) { box(.012, .04, .012, '#d8cdb8', x, 0, 0); arch(x, 0, 0, .006, .02, .013, '#cbbfa8', Math.PI / 2); cone(.008, .02, '#4f5d77', x, .04, 0, 4).rotation.y = Math.PI / 4; for (const [dx, dz] of [[.005, .005], [-.005, .005], [.005, -.005], [-.005, -.005]]) cone(.0014, .008, '#4f5d77', x + dx, .04, dz, 6); crystal(x, .064, 0, .0011, '#ffe7a8'); }
      for (let i = 0; i < 6; i++) sph(.0012, '#fff1c4', -.04 + i * .016, .017, .005, glowO('#ffd98a'));
      break;
    }
    case 'orloj': {
      box(.014, .07, .014, '#ead6c2', 0, 0, 0);
      const dial = add(new THREE.CylinderGeometry(.0058, .0058, .001, 32), '#4a6fb0', 0, .036, .0075, {roughness: .3}); dial.rotation.x = Math.PI / 2;
      const ring1 = torus(.0058, .0006, gold, 0, .036, .0082, Math.PI * 2, goldO); void ring1; torus(.0035, .0004, gold, 0, .036, .0083, Math.PI * 2, goldO);
      for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; sph(.00045, gold, Math.cos(a) * .0052, .036 + Math.sin(a) * .0052, .0084, goldO); }
      const cal = add(new THREE.CylinderGeometry(.0045, .0045, .001, 32), '#f6dd9b', 0, .022, .0075, glowO('#ffe7a8')); cal.rotation.x = Math.PI / 2;
      for (const s of [-1, 1]) sph(.0012, '#fffaf0', s * .0058, .044, .0078);
      box(.015, .0014, .015, gold, 0, .07, 0, goldO);
      cone(.011, .022, '#4f5d77', 0, .071, 0, 4).rotation.y = Math.PI / 4;
      for (const [dx, dz] of [[.0068, .0068], [-.0068, .0068], [.0068, -.0068], [-.0068, -.0068]]) { cyl(.0012, .0012, .006, '#ead6c2', dx, .07, dz, 8); cone(.0016, .008, '#4f5d77', dx, .076, dz, 8); }
      crystal(0, .1, 0, .0014, '#ffe7a8');
      break;
    }
    // ---------- Valencia ----------
    case 'hemisferic': {
      add(new THREE.BoxGeometry(.1, .0012, .05), '#8fd0e6', 0, .0006, 0, {roughness: .08, metalness: .1});
      const eye = add(new THREE.SphereGeometry(.02, 40, 20), '#fbfbff', 0, .004, 0, {roughness: .25}); eye.scale.set(1.6, .45, .8);
      for (let i = 0; i < 18; i++) { const r = add(new THREE.TorusGeometry(.02, .0004, 4, 24, Math.PI), '#e3edf6', 0, .004, 0); r.rotation.y = Math.PI / 2; r.position.x = -.03 + i * .0035; r.scale.set(1, .45, .8); void r; }
      const iris = add(new THREE.SphereGeometry(.007, 24, 16), '#bfe2f2', 0, .006, .012, glowO('#cfe8ff')); iris.scale.set(1, .6, .5);
      const ms = add(new THREE.CapsuleGeometry(.008, .05, 8, 24), '#fbfbff', .045, .012, -.012, {roughness: .25}); ms.rotation.z = Math.PI / 2; ms.scale.set(1, 1, .7);
      for (let i = 0; i < 10; i++) { const r = add(new THREE.TorusGeometry(.011, .0008, 6, 18, Math.PI), '#fbfbff', .028 + i * .0035, .004, -.012); r.rotation.y = Math.PI / 2; }
      halo(THREE, g, 0, .008, .01, .03, '#cfe8ff', .35);
      break;
    }
    case 'serranos': {
      for (const x of [-.014, .014]) { const t = add(new THREE.CylinderGeometry(.011, .011, .046, 5), '#ead6b8', x, .023, 0); t.rotation.y = Math.PI / 10; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; box(.0028, .004, .0028, '#ead6b8', x + Math.cos(a) * .0095, .046, Math.sin(a) * .0095); } for (let j = 0; j < 2; j++) add(new THREE.BoxGeometry(.004, .008, .0004), P.lilac, x, .018 + j * .014, .0105, glowO('#bfa8ff')); flag(x, .05, 0, '#e98f7a'); }
      box(.02, .04, .014, '#ead6b8', 0, 0, 0); arch(0, 0, .0072, .012, .026, .002, '#fffaf0');
      for (let i = 0; i < 5; i++) { const t = add(new THREE.BoxGeometry(.0012, .012, .0006), '#fffaf0', -.008 + i * .004, .032, .0074); void t; }
      box(.022, .002, .016, gold, 0, .04, 0, goldO); for (let i = 0; i < 6; i++) box(.0026, .004, .0026, '#ead6b8', -.009 + i * .0036, .042, .006);
      crystal(0, .05, 0, .0014, '#ffe7a8');
      break;
    }
    case 'micalet': {
      const t = add(new THREE.CylinderGeometry(.009, .009, .07, 8), '#ead6b8', 0, .035, 0); t.rotation.y = Math.PI / 8;
      for (let j = 0; j < 4; j++) ring(8, .0088, (x, z, a) => add(new THREE.BoxGeometry(.0024, .006, .0004), P.lilac, x, .012 + j * .013, z, glowO('#bfa8ff')).rotation.y = -a + Math.PI / 2);
      cyl(.0095, .0095, .002, gold, 0, .07, 0, 8, goldO);
      ring(8, .0076, (x, z, a) => arch(x, .072, z, .004, .012, .001, '#fffaf0', -a + Math.PI / 2), Math.PI / 8);
      lathe([[.0001, 0], [.003, .0006], [.0032, .005], [.0012, .007], [0, .0072]], gold, 0, .076, 0, 14, goldO);
      cyl(.008, .008, .002, '#ead6b8', 0, .084, 0, 8);
      const cp = add(new THREE.CylinderGeometry(.0035, .004, .01, 8), '#fbfbff', 0, .091, 0, {transparent: true, opacity: .6}); void cp; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; cyl(.0004, .0004, .01, '#ead6b8', Math.cos(a) * .0036, .086, Math.sin(a) * .0036, 4); }
      cone(.0045, .006, '#e59b7a', 0, .096, 0, 8); crystal(0, .107, 0, .0013, '#ffe7a8');
      break;
    }
    // ---------- Palma ----------
    case 'seupalma': {
      box(.07, .036, .024, '#f0dcb8', 0, 0, 0);
      for (let i = 0; i < 8; i++) { const x = -.031 + i * .0088; box(.003, .05, .004, '#f0dcb8', x, 0, .013); cone(.0022, .012, '#f0dcb8', x, .05, .013, 8); crystal(x, .065, .013, .0007); box(.003, .05, .004, '#f0dcb8', x, 0, -.013); cone(.0022, .012, '#f0dcb8', x, .05, -.013, 8); add(new THREE.BoxGeometry(.004, .02, .0004), P.lilac, x + .0044, .012, .0122, glowO('#bfa8ff')); }
      const ro = add(new THREE.CylinderGeometry(.008, .008, .0006, 32), '#c9b6ef', .0352, .026, 0, glowO('#d6c6ff')); ro.rotation.z = Math.PI / 2; halo(THREE, g, .037, .026, 0, .022, '#d6c6ff', .45);
      ped(.07, .012, .024, '#e6d0a8', 0, .036, 0);
      box(.012, .052, .012, '#f0dcb8', -.03, 0, -.016); cone(.0062, .01, '#f0dcb8', -.03, .052, -.016, 4).rotation.y = Math.PI / 4;
      break;
    }
    case 'bellver': {
      cone(.05, .014, '#9fd6a3', 0, 0, 0, 24);
      cyl(.022, .024, .02, '#ead6b8', 0, .012, 0, 40);
      for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; box(.0028, .004, .0028, '#ead6b8', Math.cos(a) * .022, .032, Math.sin(a) * .022); }
      ring(16, .0222, (x, z, a) => add(new THREE.BoxGeometry(.003, .006, .0004), P.lilac, x, .022, z, glowO('#bfa8ff')).rotation.y = -a + Math.PI / 2);
      for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + .5; cyl(.0055, .0055, .026, '#ead6b8', Math.cos(a) * .023, .012, Math.sin(a) * .023, 16); ring(8, .0052, (x, z) => box(.0018, .003, .0018, '#ead6b8', Math.cos(a) * .023 + x, .039, Math.sin(a) * .023 + z)); }
      cyl(.006, .006, .04, '#ead6b8', 0, .012, -.032, 16); const br = add(new THREE.BoxGeometry(.003, .002, .012), '#ead6b8', 0, .045, -.025); void br;
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; box(.0018, .003, .0018, '#ead6b8', Math.cos(a) * .0058, .053, -.032 + Math.sin(a) * .0058); }
      crystal(0, .062, -.032, .0013, '#ffe7a8'); ring(6, .036, (x, z, a, i) => sph(.004, i % 2 ? '#5fa77a' : '#7cc48f', x, .008, z));
      break;
    }
    case 'jonquet': {
      for (let k = 0; k < 3; k++) {
        const x = -.024 + k * .024;
        cyl(.0075, .0095, .03, '#f3e2c4', x, 0, 0, 16); dome(.0078, '#e59b7a', x, .03, 0);
        for (let j = 0; j < 2; j++) add(new THREE.BoxGeometry(.0026, .004, .0004), P.lilac, x, .01 + j * .01, .0088, glowO('#bfa8ff'));
        const hub = new THREE.Group(); hub.position.set(x, .032, .009); g.add(hub); hub.userData.spin = .4 + k * .1;
        sph(.0012, gold, 0, 0, 0, goldO, hub);
        for (let i = 0; i < 6; i++) { const arm = new THREE.Group(); arm.rotation.z = i * Math.PI / 3; hub.add(arm); box(.0005, .016, .0005, '#b48d69', 0, 0, 0, undefined, arm); const sl = add(new THREE.BoxGeometry(.004, .012, .0002), '#fffaf0', .002, .006, 0, {transparent: true, opacity: .9, side: THREE.DoubleSide}, arm); void sl; }
      }
      for (let i = 0; i < 8; i++) sph(.0016, i % 2 ? P.bloom : '#9fd6a8', -.03 + i * .0086, .0016, .014);
      break;
    }
    // ---------- Cádiz ----------
    case 'cadizcat': {
      box(.05, .028, .03, '#f3e2c4', 0, 0, 0);
      for (let i = 0; i < 6; i++) { cyl(.0012, .0014, .024, '#fffaf0', -.02 + i * .008, .002, .0155, 10); add(new THREE.BoxGeometry(.003, .008, .0004), P.lilac, -.016 + i * .008, .012, .0152, glowO('#bfa8ff')); }
      cyl(.012, .012, .008, '#f3e2c4', 0, .028, -.004, 24);
      lathe([[.0125, 0], [.012, .005], [.0095, .01], [.0055, .014], [.002, .016], [0, .0162]], gold, 0, .036, -.004, 32, goldO);
      for (let i = 0; i < 12; i++) { const t = add(new THREE.TorusGeometry(.0124, .00035, 4, 16, Math.PI / 2), '#fff1c4', 0, .036, -.004, glowO('#ffe7a8')); t.rotation.y = i / 12 * Math.PI * 2; t.scale.y = 1.3; }
      cyl(.0024, .0026, .006, '#f3e2c4', 0, .052, -.004, 10); dome(.0026, gold, 0, .058, -.004, goldO); crystal(0, .064, -.004, .0012, '#ffe7a8');
      for (const x of [-.026, .026]) { box(.01, .044, .01, '#f3e2c4', x, 0, .01); ring(4, .004, (cx, cz) => arch(x + cx, .044, .01 + cz, .003, .008, .0008, '#fffaf0', Math.atan2(cx, cz) + Math.PI / 2)); dome(.0045, gold, x, .052, .01, goldO); crystal(x, .059, .01, .0009); }
      break;
    }
    case 'tavira': {
      box(.03, .024, .03, '#fbf8f2', 0, 0, 0);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { add(new THREE.BoxGeometry(.004, .006, .0004), P.lilac, -.009 + i * .006, .006 + j * .009, .0152, glowO('#bfa8ff')); box(.006, .0006, .002, '#e6c068', -.009 + i * .006, .003 + j * .009, .016, goldO); }
      box(.012, .03, .012, '#fbf8f2', .006, .024, .006);
      for (let j = 0; j < 3; j++) add(new THREE.BoxGeometry(.0034, .006, .0004), P.lilac, .006, .03 + j * .008, .0122, glowO('#bfa8ff'));
      box(.0136, .0016, .0136, '#e9b896', .006, .054, .006); for (const [dx, dz] of [[.006, .006], [-.006, .006], [.006, -.006], [-.006, -.006]]) { cyl(.0006, .0006, .006, '#e9b896', .006 + dx, .055, .006 + dz, 6); sph(.001, '#e9b896', .006 + dx, .062, .006 + dz); }
      const lens = add(new THREE.SphereGeometry(.0028, 16, 12), '#cfe8ff', .006, .06, .006, glowO('#cfe8ff')); void lens; halo(THREE, g, .006, .06, .006, .018, '#cfe8ff', .5);
      ivy(-.015, 0, .015, .002);
      break;
    }
    case 'sansebastian': {
      add(new THREE.BoxGeometry(.11, .0012, .04), '#8fd0e6', 0, .0006, 0, {roughness: .1});
      box(.07, .004, .006, '#ead6b8', -.02, 0, 0);
      cyl(.016, .018, .012, '#ead6b8', .022, 0, 0, 24); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; box(.003, .004, .003, '#ead6b8', .022 + Math.cos(a) * .016, .012, Math.sin(a) * .016); }
      cyl(.004, .0055, .05, '#fbfbff', .022, .012, 0, 16); for (let j = 0; j < 4; j++) torus(.005 - j * .0003, .0005, '#e98f7a', .022, .02 + j * .01, 0, Math.PI * 2).rotation.x = Math.PI / 2;
      cyl(.0058, .0058, .0014, gold, .022, .062, 0, 16, goldO); cyl(.003, .003, .006, '#cfe8ff', .022, .0634, 0, 12, glowO('#cfe8ff')); dome(.0032, '#e98f7a', .022, .0694, 0);
      halo(THREE, g, .022, .066, 0, .03, '#fff3d0', .55); crystal(.022, .076, 0, .0011, '#ffe7a8');
      for (let i = 0; i < 5; i++) lantern(-.05 + i * .012, .004, .008);
      break;
    }
    // ---------- Granada ----------
    case 'alhambra': {
      cone(.055, .012, '#9fd6a3', 0, 0, 0, 28);
      const W = '#e9b896';
      box(.07, .014, .024, W, 0, .01, 0);
      for (let i = 0; i < 16; i++) box(.0026, .003, .0026, W, -.033 + i * .0044, .024, .012);
      for (const [x, h] of [[-.034, .03], [-.012, .036], [.02, .028], [.036, .024]]) { box(.011, h, .011, W, x, .01, 0); for (let i = 0; i < 4; i++) box(.0024, .003, .0024, W, x - .0042 + (i % 2) * .0084, .01 + h, (i < 2 ? -.0042 : .0042)); add(new THREE.BoxGeometry(.0028, .006, .0004), P.lilac, x, .01 + h * .6, .0057, glowO('#bfa8ff')); }
      box(.03, .01, .016, '#f6e6cc', .008, .01, -.02);
      for (let i = 0; i < 7; i++) { const x = -.004 + i * .004; cyl(.0005, .0005, .007, '#fffaf0', x, .01, -.0115, 8); const a = add(new THREE.TorusGeometry(.0016, .0004, 4, 10, Math.PI), '#fffaf0', x + .002, .017, -.0115); void a; }
      const pool = add(new THREE.BoxGeometry(.026, .0008, .006), '#8fd0e6', .008, .0104, -.024, {roughness: .08, metalness: .1}); void pool;
      for (let i = 0; i < 6; i++) { const c = cyl(.0012, .0016, .009, '#2f6b4f', -.003 + i * .0044, .0104, -.0285, 8); void c; }
      crystal(-.012, .056, 0, .0016, '#ffe7a8'); flag(-.034, .04, 0, P.rose);
      ring(10, .05, (x, z, a, i) => sph(.003, i % 2 ? '#5fa77a' : '#7cc48f', x, .004, z));
      break;
    }
    case 'granadacat': {
      box(.05, .036, .03, '#f3e4c8', 0, 0, 0);
      for (let i = 0; i < 3; i++) arch(-.014 + i * .014, 0, .0155, .011, .03, .002, '#fffaf0');
      for (let i = 0; i < 4; i++) cyl(.0013, .0015, .034, '#fffaf0', -.021 + i * .014, 0, .0165, 10);
      const ro = add(new THREE.CylinderGeometry(.0045, .0045, .0006, 24), '#c9b6ef', 0, .03, .0158, glowO('#d6c6ff')); ro.rotation.x = Math.PI / 2;
      box(.052, .002, .032, gold, 0, .036, 0, goldO);
      cyl(.012, .013, .008, '#f3e4c8', 0, .038, -.006, 16); dome(.012, '#a8b8d6', 0, .046, -.006); crystal(0, .062, -.006, .0014, '#ffe7a8');
      box(.012, .05, .012, '#f3e4c8', -.03, 0, -.006); ring(4, .005, (x, z, a) => arch(-.03 + x, .05, -.006 + z, .004, .01, .001, '#fffaf0', -a + Math.PI / 2), Math.PI / 4); cone(.006, .01, P.slate, -.03, .06, -.006, 8);
      ivy(.024, 0, .016, .002);
      break;
    }
    case 'generalife': {
      // patio de la Acequia: canal largo con surtidores, arcos y jardín
      box(.07, .0016, .03, '#efe2c8', 0, 0, 0);
      add(new THREE.BoxGeometry(.06, .0012, .005), '#8fd0e6', 0, .0016, 0, {roughness: .08, metalness: .1});
      for (let i = 0; i < 14; i++) for (const z of [-.002, .002]) { const j = add(new THREE.CylinderGeometry(.00015, .0004, .006, 6), '#dff4ff', -.028 + i * .0043, .0046, z, glowO('#dff4ff')); j.rotation.x = z > 0 ? -.5 : .5; }
      for (const z of [-.008, .008]) for (let i = 0; i < 12; i++) sph(.0022, i % 3 === 0 ? '#ffbfd3' : (i % 2 ? '#5fa77a' : '#7cc48f'), -.03 + i * .0055, .003, z);
      for (const x of [-.034, .034]) { box(.008, .022, .03, '#f6e6cc', x, 0, 0); for (let i = 0; i < 5; i++) arch(x - Math.sign(x) * .0042, 0, -.012 + i * .006, .0045, .014, .0008, '#fffaf0', Math.PI / 2); ped(.008, .006, .03, '#e9b896', x, .022, 0); }
      box(.009, .03, .009, '#f6e6cc', .034, .022, -.008); cone(.0055, .008, '#e9b896', .034, .052, -.008, 4).rotation.y = Math.PI / 4; crystal(.034, .064, -.008, .0012, '#ffe7a8');
      for (let i = 0; i < 4; i++) cyl(.0016, .0024, .02, '#2f6b4f', -.02 + i * .013, 0, -.014, 8);
      break;
    }
    // ---------- Córdoba ----------
    case 'mezquita': {
      box(.07, .016, .05, '#efd9b4', 0, 0, 0);
      for (let i = 0; i < 9; i++) for (const z of [-.0252, .0252]) { const a = add(new THREE.TorusGeometry(.0028, .0011, 6, 14, Math.PI), i % 2 ? '#d9534f' : '#fbf4e8', -.032 + i * .008, .008, z); void a; box(.0012, .008, .0012, '#efd9b4', -.032 + i * .008 - .004, 0, z); }
      for (let i = 0; i < 7; i++) add(new THREE.BoxGeometry(.004, .006, .0004), P.lilac, -.024 + i * .008, .012, .0254, glowO('#bfa8ff'));
      for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) cone(.004, .004, '#e9b896', -.025 + c * .01, .016, -.018 + r * .012, 4).rotation.y = Math.PI / 4;
      box(.022, .016, .028, '#f3e4c8', .008, .016, 0); ped(.022, .008, .028, '#e9b896', .008, .032, 0); dome(.006, '#a8b8d6', .008, .04, 0); crystal(.008, .05, 0, .0012);
      box(.012, .05, .012, '#efd9b4', -.03, 0, .03); for (let j = 0; j < 4; j++) add(new THREE.BoxGeometry(.003, .006, .0004), P.lilac, -.03, .01 + j * .01, .0362, glowO('#bfa8ff'));
      box(.0094, .012, .0094, '#f3e4c8', -.03, .05, .03); dome(.004, gold, -.03, .062, .03, goldO); crystal(-.03, .07, .03, .0013, '#ffe7a8');
      for (let i = 0; i < 6; i++) { const x = -.024 + i * .009; cyl(.0005, .0007, .005, '#8a6a4a', x, 0, .036, 6); sph(.0032, '#4f9f6a', x, .008, .036); for (let k = 0; k < 4; k++) sph(.0007, '#f5a83a', x + Math.cos(k * 1.6) * .0028, .008 + Math.sin(k * 2.1) * .002, .036 + Math.sin(k * 1.6) * .0028); }
      break;
    }
    case 'puenteromano': {
      add(new THREE.BoxGeometry(.11, .0012, .036), '#8fd0e6', 0, .0006, 0, {roughness: .08});
      box(.09, .003, .008, '#e6d0a8', 0, .012, 0);
      for (let i = 0; i < 8; i++) { const x = -.0385 + i * .011; const a = add(new THREE.TorusGeometry(.0042, .0018, 6, 16, Math.PI), '#e6d0a8', x, .004, 0); a.scale.z = 2.2; box(.0035, .006, .009, '#e6d0a8', x + .0055, 0, 0); cone(.0026, .004, '#e6d0a8', x + .0055, 0, .0055, 4); }
      for (let i = 0; i < 6; i++) lantern(-.035 + i * .014, .0038, .007);
      for (const z of [-.0038, .0038]) box(.09, .0016, .0006, '#e6d0a8', 0, .015, z);
      box(.014, .03, .014, '#e6d0a8', .052, 0, 0); for (const z of [-.006, .006]) cyl(.0045, .0045, .028, '#e6d0a8', .052, 0, z, 12); for (let i = 0; i < 6; i++) box(.0024, .003, .0024, '#e6d0a8', .046 + (i % 3) * .006, .03, i < 3 ? -.006 : .006); flag(.052, .031, 0, P.rose);
      box(.01, .02, .01, '#e6d0a8', -.05, 0, 0); arch(-.05, 0, 0, .006, .016, .011, '#fffaf0', Math.PI / 2); crystal(-.05, .028, 0, .0012, '#ffe7a8');
      break;
    }
    case 'alcazarcor': {
      box(.06, .02, .05, '#e9c89a', 0, 0, 0);
      for (let i = 0; i < 14; i++) for (const z of [-.025, .025]) box(.0026, .003, .0026, '#e9c89a', -.028 + i * .0043, .02, z);
      for (const [x, z, h, round] of [[-.03, -.025, .03, 0], [.03, -.025, .034, 1], [-.03, .025, .028, 1], [.03, .025, .03, 0]]) { if (round) cyl(.0065, .0065, h, '#e9c89a', x, 0, z, 14); else box(.012, h, .012, '#e9c89a', x, 0, z); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; box(.0022, .003, .0022, '#e9c89a', x + Math.cos(a) * .005, h, z + Math.sin(a) * .005); } flag(x, h, z, P.rose); }
      add(new THREE.BoxGeometry(.04, .0008, .006), '#8fd0e6', 0, .0004, .034, {roughness: .08}); for (let i = 0; i < 8; i++) cyl(.0012, .0018, .012, '#2f6b4f', -.028 + i * .008, 0, .042, 8);
      crystal(.03, .046, -.025, .0012, '#ffe7a8');
      break;
    }
  }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  g.scale.setScalar(.56);
  return g;
}

// Para los monumentos sencillos: jardín élfico con faroles y luz alrededor de la base.
const NO_BASE = new Set(['goldengate', 'brooklyn', 'ponte25', 'bosphorus', 'fuji', 'tablemt', 'pyramids', 'canal', 'wall', 'teotihuacan', 'machu', 'marina', 'opera']);
export function elvenBase(k, g, THREE) {
  if (NO_BASE.has(k)) return g;
  const box = new THREE.Box3().setFromObject(g), size = new THREE.Vector3(); box.getSize(size);
  const root = new THREE.Group(); root.add(g);
  halo(THREE, root, 0, size.y * .98, 0, Math.max(.02, Math.max(size.x, size.z) * .35), '#efe3ff', .35);
  root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return root;
}
