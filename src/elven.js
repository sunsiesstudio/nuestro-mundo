// Monumentos "héroe": uno por ciudad, con mucho más detalle y pasados a estilo élfico
// (piedra perla, oro, cristales que brillan, faroles, hiedra y flores alrededor).
// Cada uno se construye con el eje Y hacia arriba y la base en y = 0.

export const HEROES = new Set(['sagrada', 'eiffel', 'bigben', 'colosseo', 'alcala', 'giralda', 'brandenburg', 'windmill', 'belem', 'mosque', 'liberty', 'tokyotower']);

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
  const ring = (n, rad, fn, a0 = 0) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * Math.PI * 2; fn(Math.cos(a) * rad, Math.sin(a) * rad, a, i); } };
  const crystal = (x, y, z, s, c = '#d9ccff') => { const m = add(new THREE.OctahedronGeometry(s), c, x, y, z, glowO(c)); m.scale.y = 1.8; return m; };
  const lantern = (x, z, h = .012) => { cyl(.0006, .0008, h, '#6f6892', x, 0, z, 6); sph(.0017, '#fff1c4', x, h + .0012, z, glowO('#ffd98a')); cone(.0019, .0018, gold, x, h + .0024, z, 8, goldO); };
  const flag = (x, y, z, c) => { cyl(.0004, .0004, .014, gold, x, y, z, 6, goldO); const f = box(.0001, .005, .007, c, x, y + .008, z + .0035); f.material = M(c, {side: THREE.DoubleSide}); };
  const ivy = (x, y, z, r, n = 5) => { for (let i = 0; i < n; i++) sph(r * (.6 + (i % 3) * .2), i % 4 === 0 ? P.bloom : (i % 2 ? P.leaf : P.leaf2), x + Math.sin(i * 2.1) * r, y + i * r * .55, z + Math.cos(i * 1.7) * r); };
  const arch = (x, y, z, w, h, d, c, rotY = 0, p) => { // arco: dos pilares y medio toro
    const grp = new THREE.Group(); grp.position.set(x, y, z); grp.rotation.y = rotY; (p || g).add(grp);
    box(w * .18, h - w / 2, d, c, -w / 2 + w * .09, 0, 0, undefined, grp); box(w * .18, h - w / 2, d, c, w / 2 - w * .09, 0, 0, undefined, grp);
    const t = add(new THREE.TorusGeometry(w / 2 - w * .09, w * .09, 6, 16, Math.PI), c, 0, h - w / 2, 0, undefined, grp); t.scale.z = d / (w * .18);
    return grp;
  };
  // Jardín élfico: plataforma con escalones, césped, flores y faroles.
  const garden = (R, lanterns = 6) => {
    cyl(R, R + .003, .0025, P.warm, 0, -.0025, 0, 40);
    cyl(R - .003, R, .0018, P.stone, 0, -.0002, 0, 40);
    torus(R - .0015, .0006, gold, 0, .0016, 0, Math.PI * 2, goldO).rotation.x = Math.PI / 2;
    ring(Math.round(R * 900), R - .006, (x, z, a, i) => sph(.0018 + (i % 3) * .0004, [P.leaf, P.leaf2, P.bloom, P.leaf, P.bloom2][i % 5], x, .0028, z));
    ring(lanterns, R - .0025, (x, z) => lantern(x, z), Math.PI / lanterns);
  };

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
      const fr = add(new THREE.CylinderGeometry(.016, .016, .015, 3), P.stone, 0, .043, 0); fr.rotation.z = Math.PI / 2; fr.rotation.y = Math.PI / 2; fr.scale.set(1, 1, .45);
      sph(.0035, P.rose, 0, .044, .008); crystal(0, .056, 0, .0022, '#ffe7a8');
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
      const w = add(new THREE.BoxGeometry(.06, .0012, .007), '#8fc9e2', 0, .0006, .025, {roughness: .15, metalness: .1}); void w;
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
      add(new THREE.BoxGeometry(.08, .001, .02), '#8fc9e2', 0, .0005, .032, {roughness: .15});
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
  }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  g.scale.setScalar(1.5);
  return g;
}
