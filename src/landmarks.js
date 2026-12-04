// Monumentos característicos de ciudades de más de un millón de habitantes (área metropolitana), hechos con formas simples. Cada uno se construye
// con el eje Y hacia arriba y la base en y = 0. Aparecen cuando marcáis un lugar
// a menos de 5 km (0,00079 rad) del centro.

export const LANDMARKS = [
  {k: 'parthenon', name: 'Partenón', lat: 37.9715, lon: 23.7267, cLat: 37.984, cLon: 23.728},
  {k: 'stbasil', name: 'San Basilio', lat: 55.7525, lon: 37.6231, cLat: 55.752, cLon: 37.618},
  {k: 'koutoubia', name: 'Koutoubia', lat: 31.6237, lon: -7.9938, cLat: 31.634, cLon: -8.0},
  {k: 'pyramids', name: 'Pirámides', lat: 29.9792, lon: 31.1342, cLat: 30.063, cLon: 31.25, r: .009},
  {k: 'tablemt', name: 'Montaña de la Mesa', lat: -33.9628, lon: 18.4098, cLat: -33.926, cLon: 18.423},
  {k: 'burj', name: 'Burj Khalifa', lat: 25.1972, lon: 55.2744, cLat: 25.077, cLon: 55.309},
  {k: 'taj', name: 'Taj Mahal', lat: 27.1751, lon: 78.0421, cLat: 27.183, cLon: 78.017, r: .008},
  {k: 'chedi', name: 'Templo dorado', lat: 13.7516, lon: 100.4927, cLat: 13.754, cLon: 100.501},
  {k: 'petronas', name: 'Torres Petronas', lat: 3.1579, lon: 101.7116, cLat: 3.141, cLon: 101.687},
  {k: 'marina', name: 'Marina Bay', lat: 1.2834, lon: 103.8607, cLat: 1.29, cLon: 103.85},
  {k: 'pearl', name: 'Perla de Oriente', lat: 31.2397, lon: 121.4998, cLat: 31.222, cLon: 121.458},
  {k: 'heaven', name: 'Templo del Cielo', lat: 39.8822, lon: 116.4066, cLat: 39.907, cLon: 116.397},
  {k: 'opera', name: 'Ópera de Sídney', lat: -33.8568, lon: 151.2153, cLat: -33.868, cLon: 151.207},
  {k: 'capitol', name: 'Capitolio', lat: 38.8899, lon: -77.0091, cLat: 38.895, cLon: -77.036},
  {k: 'cntower', name: 'CN Tower', lat: 43.6426, lon: -79.3871, cLat: 43.653, cLon: -79.384},
  {k: 'needle', name: 'Space Needle', lat: 47.6205, lon: -122.3493, cLat: 47.606, cLon: -122.332},
  {k: 'goldengate', name: 'Golden Gate', lat: 37.8199, lon: -122.4783, cLat: 37.775, cLon: -122.419},
  {k: 'cristo', name: 'Cristo Redentor', lat: -22.9519, lon: -43.2105, cLat: -22.906, cLon: -43.182},
  {k: 'obelisco', name: 'Obelisco', lat: -34.6037, lon: -58.3816, cLat: -34.613, cLon: -58.377},
  {k: 'hemisferic', name: 'Ciudad de las Artes', lat: 39.4555, lon: -0.3511},
  {k: 'guggenheim', name: 'Guggenheim', lat: 43.2687, lon: -2.9340, cLat: 43.263, cLon: -2.925},
  {k: 'duomo', name: 'Duomo', lat: 45.4642, lon: 9.1916, cLat: 45.464, cLon: 9.19},
  {k: 'frauenkirche', name: 'Frauenkirche', lat: 48.1386, lon: 11.5736},
  {k: 'elbphil', name: 'Elbphilharmonie', lat: 53.5413, lon: 9.9841, cLat: 53.551, cLon: 9.993},
  {k: 'riesenrad', name: 'Noria del Prater', lat: 48.2166, lon: 16.3958, cLat: 48.208, cLon: 16.372},
  {k: 'tyn', name: 'Iglesia de Týn', lat: 50.0875, lon: 14.4213},
  {k: 'parlamento', name: 'Parlamento', lat: 47.5071, lon: 19.0457, cLat: 47.498, cLon: 19.04},
  {k: 'pkin', name: 'Palacio de la Cultura', lat: 52.2318, lon: 21.0060},
  {k: 'atomium', name: 'Atomium', lat: 50.8949, lon: 4.3415, cLat: 50.85, cLon: 4.349},
  {k: 'nyhavn', name: 'Nyhavn', lat: 55.6798, lon: 12.5904, cLat: 55.676, cLon: 12.566},
  {k: 'stadshuset', name: 'Ayuntamiento', lat: 59.3275, lon: 18.0543, cLat: 59.329, cLon: 18.069},
  {k: 'lavra', name: 'Lavra', lat: 50.4347, lon: 30.5572, cLat: 50.455, cLon: 30.524},
  {k: 'spb', name: 'Pedro y Pablo', lat: 59.9500, lon: 30.3167, cLat: 59.939, cLon: 30.314},
  {k: 'domerock', name: 'Cúpula de la Roca', lat: 31.7780, lon: 35.2354, cLat: 31.769, cLon: 35.216},
  {k: 'azadi', name: 'Torre Azadi', lat: 35.6997, lon: 51.3380, cLat: 35.694, cLon: 51.422},
  {k: 'kingdom', name: 'Kingdom Centre', lat: 24.7114, lon: 46.6744, cLat: 24.688, cLon: 46.722},
  {k: 'hassan', name: 'Mezquita Hassan II', lat: 33.6083, lon: -7.6325, cLat: 33.588, cLon: -7.611},
  {k: 'kicc', name: 'KICC', lat: -1.2884, lon: 36.8233, cLat: -1.283, cLon: 36.817},
  {k: 'gateway', name: 'Puerta de la India', lat: 18.9220, lon: 72.8347, cLat: 19.073, cLon: 72.883},
  {k: 'indiagate', name: 'India Gate', lat: 28.6129, lon: 77.2295, cLat: 28.621, cLon: 77.215},
  {k: 'monas', name: 'Monas', lat: -6.1754, lon: 106.8272, cLat: -6.215, cLon: 106.845},
  {k: 'boc', name: 'Bank of China', lat: 22.2793, lon: 114.1617, cLat: 22.278, cLon: 114.175},
  {k: 'taipei', name: 'Taipei 101', lat: 25.0340, lon: 121.5645, cLat: 25.053, cLon: 121.526},
  {k: 'namsan', name: 'Torre de Namsan', lat: 37.5512, lon: 126.9882, cLat: 37.566, cLon: 126.978},
  {k: 'osakajo', name: 'Castillo de Osaka', lat: 34.6873, lon: 135.5262, cLat: 34.694, cLon: 135.501},
  {k: 'willis', name: 'Willis Tower', lat: 41.8789, lon: -87.6359, cLat: 41.85, cLon: -87.65},
  {k: 'griffith', name: 'Observatorio Griffith', lat: 34.1184, lon: -118.3004, cLat: 34.052, cLon: -118.244},
  {k: 'montreal', name: 'Torre Olímpica', lat: 45.5597, lon: -73.5515, cLat: 45.509, cLon: -73.588},
  {k: 'angel', name: 'Ángel de la Independencia', lat: 19.4270, lon: -99.1677, cLat: 19.428, cLon: -99.128},
  {k: 'costanera', name: 'Gran Torre Santiago', lat: -33.4172, lon: -70.6064, cLat: -33.457, cLon: -70.648},
  {k: 'lima', name: 'Catedral de Lima', lat: -12.0464, lon: -77.0300, cLat: -12.043, cLon: -77.028},
  {k: 'bogota', name: 'Monserrate', lat: 4.6058, lon: -74.0559, cLat: 4.61, cLon: -74.082},
  {k: 'masp', name: 'MASP', lat: -23.5614, lon: -46.6559, cLat: -23.547, cLon: -46.636},
  {k: 'havana', name: 'Capitolio de La Habana', lat: 23.1352, lon: -82.3597, cLat: 23.133, cLon: -82.383},
  {k: 'melbourne', name: 'Flinders Street', lat: -37.8183, lon: 144.9671, cLat: -37.814, cLon: 144.963},
  {k: 'auckland', name: 'Sky Tower', lat: -36.8485, lon: 174.7622, cLat: -36.849, cLon: 174.763},
];

// Ciudades con varios monumentos: aparecen todos alrededor del centro de la ciudad.
export const CITY_SETS = [
  {city: 'Barcelona', lat: 41.39, lon: 2.165, items: [['sagrada', 'Sagrada Família'], ['batllo', 'Casa Batlló'], ['parkguell', 'Park Güell']]},
  {city: 'Madrid', lat: 40.418, lon: -3.698, items: [['alcala', 'Puerta de Alcalá'], ['palacio', 'Palacio Real'], ['cibeles', 'Cibeles']]},
  {city: 'Sevilla', lat: 37.385, lon: -5.99, items: [['giralda', 'Giralda'], ['plazaespana', 'Plaza de España'], ['torreoro', 'Torre del Oro']]},
  {city: 'Londres', lat: 51.507, lon: -0.12, items: [['bigben', 'Big Ben'], ['towerbridge', 'Tower Bridge'], ['eye', 'London Eye']]},
  {city: 'París', lat: 48.857, lon: 2.335, items: [['eiffel', 'Torre Eiffel'], ['arc', 'Arco del Triunfo'], ['notredame', 'Notre-Dame']]},
  {city: 'Roma', lat: 41.895, lon: 12.48, items: [['colosseo', 'Coliseo'], ['stpeters', 'San Pedro'], ['pantheon', 'Panteón']]},
  {city: 'Berlín', lat: 52.517, lon: 13.39, items: [['brandenburg', 'Puerta de Brandeburgo'], ['fernsehturm', 'Torre de televisión'], ['reichstag', 'Reichstag']]},
  {city: 'Ámsterdam', lat: 52.37, lon: 4.895, items: [['windmill', 'Molino'], ['canal', 'Casas del canal'], ['rijks', 'Rijksmuseum']]},
  {city: 'Lisboa', lat: 38.715, lon: -9.17, items: [['belem', 'Torre de Belém'], ['elevador', 'Elevador de Santa Justa'], ['cristorei', 'Cristo Rei']]},
  {city: 'Estambul', lat: 41.02, lon: 28.98, items: [['mosque', 'Santa Sofía'], ['bluemosque', 'Mezquita Azul'], ['galata', 'Torre de Gálata']]},
  {city: 'Nueva York', lat: 40.73, lon: -73.99, items: [['liberty', 'Estatua de la Libertad'], ['empire', 'Empire State'], ['brooklyn', 'Puente de Brooklyn']]},
  {city: 'Tokio', lat: 35.69, lon: 139.692, items: [['tokyotower', 'Torre de Tokio'], ['skytree', 'Skytree'], ['pagoda', 'Pagoda de Sensō-ji']]},
  {city: 'Girona', lat: 41.983, lon: 2.824, items: [['gironacat', 'Catedral de Girona'], ['onyar', "Cases de l'Onyar"], ['peixateries', 'Pont de les Peixateries']]},
  {city: 'Múnich', lat: 48.137, lon: 11.575, items: [['frauenkirche', 'Frauenkirche'], ['rathaus', 'Nuevo Ayuntamiento'], ['allianz', 'Allianz Arena']]},
  {city: 'Cracovia', lat: 50.061, lon: 19.937, items: [['sukiennice', 'Sukiennice'], ['mariacki', 'Basílica de Santa María'], ['wawel', 'Castillo de Wawel']]},
  {city: 'Varsovia', lat: 52.23, lon: 21.01, items: [['pkin', 'Palacio de la Cultura'], ['zamek', 'Castillo Real'], ['zygmunt', 'Columna de Segismundo']]},
  {city: 'Oslo', lat: 59.913, lon: 10.75, items: [['oslopera', 'Ópera de Oslo'], ['oslohall', 'Ayuntamiento'], ['holmenkollen', 'Holmenkollen']]},
  {city: 'Manchester', lat: 53.48, lon: -2.243, items: [['mantownhall', 'Ayuntamiento'], ['beetham', 'Beetham Tower'], ['mancentral', 'Biblioteca Central']]},
  {city: 'Liverpool', lat: 53.405, lon: -2.99, items: [['liver', 'Royal Liver Building'], ['livcat', 'Catedral'], ['albertdock', 'Albert Dock']]},
  {city: 'Oxford', lat: 51.752, lon: -1.258, items: [['radcliffe', 'Radcliffe Camera'], ['tomtower', 'Tom Tower'], ['sighs', 'Puente de los Suspiros']]},
  {city: 'Birmingham', lat: 52.48, lon: -1.902, items: [['bhamlib', 'Biblioteca'], ['selfridges', 'Selfridges'], ['oldjoe', 'Old Joe']]},
  {city: 'Lyon', lat: 45.76, lon: 4.835, items: [['fourviere', 'Basílica de Fourvière'], ['saintjean', 'Catedral de San Juan'], ['crayon', 'Tour Incity']]},
  {city: 'Praga', lat: 50.087, lon: 14.42, items: [['tyn', 'Iglesia de Týn'], ['charles', 'Puente de Carlos'], ['orloj', 'Reloj astronómico']]},
  {city: 'Valencia', lat: 39.47, lon: -0.376, items: [['hemisferic', 'Ciudad de las Artes'], ['serranos', 'Torres de Serranos'], ['micalet', 'Micalet']]},
  {city: 'Palma', lat: 39.57, lon: 2.65, items: [['seupalma', 'Catedral de Mallorca'], ['bellver', 'Castillo de Bellver'], ['jonquet', 'Molinos del Jonquet']]},
  {city: 'Granada', lat: 37.188, lon: -3.606, items: [['alhambra', 'Alhambra'], ['granadacat', 'Catedral de Granada'], ['generalife', 'Generalife']]},
  {city: 'Córdoba', lat: 37.891, lon: -4.779, items: [['mezquita', 'Mezquita-Catedral'], ['puenteromano', 'Puente Romano'], ['alcazarcor', 'Alcázar de los Reyes Cristianos']]},
  {city: 'Cádiz', lat: 36.53, lon: -6.29, items: [['cadizcat', 'Catedral de Cádiz'], ['tavira', 'Torre Tavira'], ['sansebastian', 'Castillo de San Sebastián']]},
];
// Tres monumentos para elegir por ciudad; el primero sale por defecto.
// Cada monumento suelto de LANDMARKS cuenta como una ciudad con un solo monumento.
export function citySets() {
  const near = (a, b) => Math.hypot(a.lat - b.lat, (a.lon - b.lon) * Math.cos(a.lat * Math.PI / 180)) < 1.2;
  return [...CITY_SETS.map(c => ({...c, r: .00079})), ...LANDMARKS.filter(L => !CITY_SETS.some(c => near(c, L))).map(L => ({city: L.name, lat: L.cLat ?? L.lat, lon: L.cLon ?? L.lon, r: .00079, items: [[L.k, L.name]]}))];
}

export function buildLandmark(k, THREE) {
  const g = new THREE.Group();
  const mats = new Map();
  const M = (c, o = {}) => {
    const key = c + JSON.stringify(o);
    if (!mats.has(key)) mats.set(key, new THREE.MeshStandardMaterial({color: c, roughness: .75, ...o}));
    return mats.get(key);
  };
  const add = (geo, c, x = 0, y = 0, z = 0, o) => { const m = new THREE.Mesh(geo, M(c, o)); m.position.set(x, y, z); g.add(m); return m; };
  const box = (w, h, d, c, x = 0, y = 0, z = 0, o) => add(new THREE.BoxGeometry(w, h, d), c, x, y + h / 2, z, o);
  const cyl = (rt, rb, h, c, x = 0, y = 0, z = 0, seg = 12, o) => add(new THREE.CylinderGeometry(rt, rb, h, seg), c, x, y + h / 2, z, o);
  const cone = (r, h, c, x = 0, y = 0, z = 0, seg = 12, o) => add(new THREE.ConeGeometry(r, h, seg), c, x, y + h / 2, z, o);
  const sph = (r, c, x = 0, y = 0, z = 0, o) => add(new THREE.SphereGeometry(r, 16, 12), c, x, y, z, o);
  const dome = (r, c, x = 0, y = 0, z = 0, o) => add(new THREE.SphereGeometry(r, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), c, x, y, z, o);
  const lathe = (pts, c, x = 0, y = 0, z = 0, seg = 16, o) => add(new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), seg), c, x, y, z, o);
  const onion = (r, c, x, y, z) => lathe([[0, 0], [r * .9, r * .2], [r, r * .7], [r * .6, r * 1.4], [r * .15, r * 2], [0, r * 2.6]], c, x, y, z, 14);
  const gold = '#e6c068', goldO = {metalness: .45, roughness: .35, emissive: '#5a3c0c', emissiveIntensity: .25};
  const ring = (n, rad, fn) => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; fn(Math.cos(a) * rad, Math.sin(a) * rad, a); } };

  switch (k) {
    case 'sagrada': {
      box(.034, .014, .02, '#e2cda8');
      ring(8, .013, (x, z, a) => { const h = .06 + (Math.sin(a * 3) + 1) * .007; cyl(.0022, .0036, h, '#e7d3b0', x, .012, z, 8); cone(.0036, .016, '#e7d3b0', x, .012 + h, z, 8); sph(.0024, ['#d9534f', '#e6c068', '#6fae6a', '#f2f0ea'][Math.round(a * 4 / Math.PI) % 4], x, .03 + h, z); });
      cyl(.003, .0055, .085, '#ecdcbc', 0, .012, 0, 10); cone(.0055, .022, '#ecdcbc', 0, .097, 0, 10); add(new THREE.OctahedronGeometry(.004), gold, 0, .124, 0, goldO);
      break;
    }
    case 'seu': {
      box(.036, .02, .014, '#cdb58f'); cone(.014, .01, '#a8896a', 0, .02, 0, 4).rotation.y = Math.PI / 4;
      box(.009, .045, .009, '#d6bf98', .02, 0, 0); cone(.0075, .012, '#a8896a', .02, .045, 0, 4).rotation.y = Math.PI / 4;
      cone(.03, .012, '#9fc59b', 0, -.012, 0, 9);
      break;
    }
    case 'bigben': {
      box(.05, .02, .012, '#d8bf8a', -.025, 0, 0);
      box(.012, .07, .012, '#dcc18a');
      for (const [x, z] of [[0, .0062], [0, -.0062], [.0062, 0], [-.0062, 0]]) {
        const f = add(new THREE.CylinderGeometry(.0042, .0042, .0012, 20), '#fbf7ec', x, .06, z);
        if (z) f.rotation.x = Math.PI / 2; else f.rotation.z = Math.PI / 2;
      }
      box(.0135, .006, .0135, gold, 0, .07, 0, goldO);
      cone(.0098, .03, '#4f5d77', 0, .076, 0, 4).rotation.y = Math.PI / 4;
      break;
    }
    case 'eiffel': {
      lathe([[.024, 0], [.017, .012], [.011, .028], [.006, .055], [.003, .085], [.0012, .108], [0, .114]], '#9b7b5b', 0, 0, 0, 4).rotation.y = Math.PI / 4;
      box(.032, .0025, .032, '#8a6a4b', 0, .013, 0); box(.019, .0022, .019, '#8a6a4b', 0, .03, 0); box(.009, .002, .009, '#8a6a4b', 0, .07, 0);
      sph(.002, gold, 0, .116, 0, goldO);
      break;
    }
    case 'colosseo': {
      ring(30, .026, (x, z, a) => { const h = a < Math.PI * 1.3 ? .026 : .018; box(.0045, h, .004, '#dcc099', x, 0, z).rotation.y = -a; });
      for (const y of [.009, .018]) { const t = add(new THREE.TorusGeometry(.026, .0018, 6, 40), '#cfb08a', 0, y, 0); t.rotation.x = Math.PI / 2; }
      add(new THREE.CylinderGeometry(.018, .018, .002, 28), '#e8d6b8', 0, .001, 0);
      break;
    }
    case 'pisa': {
      const t = new THREE.Group(); t.rotation.z = .09; g.add(t);
      for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.0078, .0082, .0095, 18), M('#f7f2e8')); m.position.y = .005 + i * .0098; t.add(m);
        const r = new THREE.Mesh(new THREE.TorusGeometry(.0084, .0009, 5, 20), M('#e2d6c0')); r.rotation.x = Math.PI / 2; r.position.y = .0098 * (i + 1); t.add(r); }
      const top = new THREE.Mesh(new THREE.CylinderGeometry(.0055, .0065, .008, 16), M('#f7f2e8')); top.position.y = .073; t.add(top);
      break;
    }
    case 'campanile': {
      box(.012, .07, .012, '#c8735a'); box(.014, .012, .014, '#f2e9da', 0, .07, 0); cone(.009, .022, '#6fae8f', 0, .082, 0, 4).rotation.y = Math.PI / 4; sph(.0022, gold, 0, .106, 0, goldO);
      break;
    }
    case 'brandenburg': {
      box(.05, .004, .012, '#e8dcc4');
      for (let i = 0; i < 6; i++) cyl(.0018, .002, .028, '#efe5d1', -.0225 + i * .009, .004, 0, 8);
      box(.054, .007, .014, '#e8dcc4', 0, .032, 0); box(.02, .006, .01, '#e8dcc4', 0, .039, 0); box(.008, .007, .006, '#5f9d84', 0, .045, 0);
      break;
    }
    case 'windmill': {
      cyl(.0075, .012, .035, '#9c6b4a', 0, 0, 0, 8); cone(.009, .012, '#5b4a6a', 0, .035, 0, 8);
      const bl = new THREE.Group(); bl.position.set(0, .036, .011); bl.userData.spin = 1.2; g.add(bl);
      for (let i = 0; i < 4; i++) { const p = new THREE.Group(); p.rotation.z = i * Math.PI / 2; bl.add(p); const s = new THREE.Mesh(new THREE.BoxGeometry(.006, .03, .0008), M('#f7f2e8')); s.position.y = .016; p.add(s); }
      break;
    }
    case 'belem': {
      box(.03, .012, .026, '#e9dcc0'); box(.014, .045, .014, '#efe4cc', -.004, .012, 0);
      ring(8, .0095, (x, z) => box(.0028, .004, .0028, '#efe4cc', -.004 + x, .057, z));
      cone(.004, .008, '#e9dcc0', -.004, .057, 0, 8);
      break;
    }
    case 'parthenon': {
      cyl(.04, .05, .012, '#b8c79a', 0, -.01, 0, 9); box(.046, .004, .026, '#efe6d2');
      for (let i = 0; i < 8; i++) for (const z of [-.0105, .0105]) cyl(.0016, .0018, .018, '#f6efe0', -.0189 + i * .0054, .004, z, 8);
      box(.046, .004, .026, '#efe6d2', 0, .022, 0);
      const p = add(new THREE.CylinderGeometry(.015, .015, .044, 3), '#efe6d2', 0, .029, 0); p.rotation.z = Math.PI / 2; p.scale.set(.45, 1, 1);
      break;
    }
    case 'stbasil': {
      box(.034, .014, .024, '#c45b4a');
      const cols = ['#4aa36c', '#d9534f', '#4a7bd0', '#e6c068', '#46b3a6', '#e98fb0', '#8f6bd1', '#f0a35c'];
      ring(8, .012, (x, z, a) => { const h = .022 + (a % 1.5) * .006; cyl(.0036, .0042, h, '#d4846a', x, .012, z, 8); onion(.005, cols[Math.round(a * 8 / (Math.PI * 2)) % 8], x, .012 + h, z); });
      cyl(.0042, .006, .05, '#d4846a', 0, .012, 0, 8); cone(.0058, .02, '#4aa36c', 0, .062, 0, 8); sph(.002, gold, 0, .084, 0, goldO);
      break;
    }
    case 'mosque': {
      box(.032, .016, .032, '#d8dcea'); dome(.016, '#b9c3dc', 0, .016, 0);
      for (const [x, z] of [[.016, 0], [-.016, 0]]) dome(.008, '#b9c3dc', x, .014, z);
      for (const [x, z] of [[.022, .022], [-.022, .022], [.022, -.022], [-.022, -.022]]) { cyl(.0016, .002, .055, '#eef0f6', x, 0, z, 8); cone(.0024, .012, '#9aa7c7', x, .055, z, 8); }
      sph(.0018, gold, 0, .034, 0, goldO);
      break;
    }
    case 'hallgrim': {
      for (let i = 0; i < 6; i++) { const h = .012 + i * .01; for (const s of [-1, 1]) box(.005, h, .016, '#e9ecef', s * (.03 - i * .005), 0, 0); }
      box(.01, .075, .016, '#f1f3f5'); cone(.007, .02, '#cfd6dd', 0, .075, 0, 4);
      box(.016, .02, .03, '#e9ecef', 0, 0, .018);
      break;
    }
    case 'koutoubia': {
      box(.013, .06, .013, '#d9a28a'); box(.015, .004, .015, '#e9bba3', 0, .06, 0); box(.007, .012, .007, '#d9a28a', 0, .064, 0); dome(.004, '#5fae8f', 0, .076, 0);
      for (let i = 0; i < 3; i++) sph(.0016, gold, 0, .082 + i * .0035, 0, goldO);
      break;
    }
    case 'pyramids': {
      cone(.03, .045, '#ecd093', 0, 0, 0, 4).rotation.y = Math.PI / 4;
      cone(.026, .04, '#e5c684', .04, 0, -.022, 4).rotation.y = Math.PI / 4;
      cone(.016, .025, '#e9cc8d', .068, 0, -.04, 4).rotation.y = Math.PI / 4;
      break;
    }
    case 'tablemt': {
      lathe([[.06, 0], [.05, .012], [.04, .03], [.036, .032], [0, .032]], '#9aa98f', 0, 0, 0, 9);
      add(new THREE.CylinderGeometry(.037, .037, .002, 9), '#f3f0f6', 0, .033, 0, {transparent: true, opacity: .85});
      break;
    }
    case 'burj': {
      let y = 0; const rs = [.009, .0078, .0066, .0055, .0045, .0036, .0028, .002, .0014];
      rs.forEach((r, i) => { const h = .022 - i * .0012; cyl(r * .92, r, h, '#d7dfea', 0, y, 0, 10, {metalness: .35, roughness: .3}); y += h; });
      cyl(.0004, .0012, .03, '#eef2f7', 0, y, 0, 6);
      break;
    }
    case 'taj': {
      box(.06, .004, .06, '#efe6da');
      box(.03, .024, .03, '#f8f4ee', 0, .004, 0); onion(.012, '#fbf8f3', 0, .028, 0);
      for (const [x, z] of [[.009, .009], [-.009, .009], [.009, -.009], [-.009, -.009]]) onion(.004, '#fbf8f3', x, .028, z);
      for (const [x, z] of [[.026, .026], [-.026, .026], [.026, -.026], [-.026, -.026]]) { cyl(.0018, .0024, .045, '#f6f1ea', x, .004, z, 8); onion(.0026, '#fbf8f3', x, .049, z); }
      sph(.0018, gold, 0, .06, 0, goldO);
      break;
    }
    case 'chedi': {
      cyl(.02, .024, .006, '#f2dca0'); lathe([[.018, 0], [.016, .01], [.011, .022], [.006, .03], [.003, .045], [.0012, .065], [0, .075]], '#e6c068', 0, .006, 0, 16, goldO);
      break;
    }
    case 'petronas': {
      for (const x of [-.011, .011]) { let y = 0; [.0072, .0064, .0056, .0046, .0036].forEach((r, i) => { const h = .022 - i * .002; cyl(r * .94, r, h, '#d4dce6', x, y, 0, 8, {metalness: .4, roughness: .3}); y += h; }); cyl(.0004, .0016, .025, '#eef2f7', x, y, 0, 6); }
      box(.016, .003, .004, '#c5ced9', 0, .04, 0);
      break;
    }
    case 'marina': {
      for (const x of [-.018, 0, .018]) { const t = box(.008, .06, .015, '#e3e7ee', x, 0, 0); t.rotation.z = x * .9; }
      const deck = box(.062, .004, .014, '#d4dbe4', 0, .06, 0); deck.scale.z = 1;
      break;
    }
    case 'pearl': {
      for (const x of [-.008, .008]) cyl(.0016, .0022, .05, '#dfe3ea', x, 0, 0, 8);
      cyl(.0022, .0026, .1, '#dfe3ea', 0, 0, 0, 8);
      sph(.0115, '#e98fb0', 0, .03, 0, {roughness: .3}); sph(.0085, '#e98fb0', 0, .075, 0, {roughness: .3}); sph(.004, '#e98fb0', 0, .098, 0); cyl(.0004, .001, .02, '#eef2f7', 0, .1, 0, 6);
      break;
    }
    case 'heaven': {
      [.024, .02, .016].forEach((r, i) => cyl(r, r, .004, '#f4f1ea', 0, i * .004, 0, 28));
      cyl(.01, .01, .018, '#c8553d', 0, .012, 0, 20);
      [[.016, .03], [.013, .04], [.0095, .05]].forEach(([r, y]) => cone(r, .009, '#3f6fb5', 0, y, 0, 20));
      sph(.003, gold, 0, .062, 0, goldO);
      break;
    }
    case 'tokyotower': {
      lathe([[.02, 0], [.013, .014], [.007, .038], [.0035, .07], [.0015, .1], [0, .112]], '#e25b45', 0, 0, 0, 4).rotation.y = Math.PI / 4;
      box(.016, .005, .016, '#f8f4ec', 0, .04, 0); box(.009, .004, .009, '#f8f4ec', 0, .072, 0);
      break;
    }
    case 'pagoda': {
      let y = 0;
      for (let i = 0; i < 5; i++) { const s = 1 - i * .14; box(.016 * s, .009, .016 * s, '#c8553d', 0, y, 0); const r = cone(.017 * s, .006, '#4d3f5c', 0, y + .008, 0, 4); r.rotation.y = Math.PI / 4; y += .013; }
      cyl(.0006, .0012, .022, gold, 0, y, 0, 6, goldO);
      break;
    }
    case 'opera': {
      box(.06, .006, .03, '#e7dcc6');
      [[-.018, 1.5], [-.006, 1.8], [.007, 1.6], [.02, 1.2]].forEach(([x, s]) => {
        for (const side of [1, -1]) { const m = add(new THREE.SphereGeometry(.011, 16, 8, 0, Math.PI, 0, Math.PI / 2), '#fbfaf6', x, .006, side * .0045, {side: THREE.DoubleSide}); m.scale.set(.9, s, .55); m.rotation.y = side > 0 ? 0 : Math.PI; }
      });
      break;
    }
    case 'empire': {
      [[.024, .04], [.018, .03], [.012, .02], [.007, .014]].reduce((y, [w, h]) => { box(w, h, w, '#d9d3c8', 0, y, 0); return y + h; }, 0);
      cyl(.0025, .0035, .012, '#e6e1d8', 0, .104, 0, 8); cyl(.0004, .001, .02, '#eef2f7', 0, .116, 0, 6);
      break;
    }
    case 'capitol': {
      box(.06, .014, .018, '#f6f3ee'); cyl(.01, .011, .012, '#f6f3ee', 0, .014, 0, 20); dome(.0105, '#ffffff', 0, .026, 0); cyl(.0018, .0022, .008, '#ffffff', 0, .036, 0, 8);
      break;
    }
    case 'cntower': {
      cyl(.0018, .0075, .085, '#e3e6ea', 0, 0, 0, 3); cyl(.0075, .0055, .007, '#cfd5dc', 0, .066, 0, 18);
      add(new THREE.TorusGeometry(.0072, .0018, 8, 20), '#bfc7d1', 0, .068, 0).rotation.x = Math.PI / 2;
      cyl(.0006, .0016, .04, '#eef2f7', 0, .085, 0, 6);
      break;
    }
    case 'needle': {
      for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; const l = cyl(.0012, .0016, .06, '#f3f1ec', Math.cos(a) * .006, 0, Math.sin(a) * .006, 6); l.rotation.set(Math.sin(a) * .1, 0, -Math.cos(a) * .1); }
      cyl(.013, .005, .007, '#f3f1ec', 0, .058, 0, 24); cyl(.011, .011, .003, '#e6a640', 0, .065, 0, 24); cyl(.0004, .001, .022, '#eef2f7', 0, .068, 0, 6);
      break;
    }
    case 'goldengate': {
      box(.11, .0025, .007, '#d0553f', 0, .012, 0);
      for (const x of [-.032, .032]) for (const z of [-.003, .003]) box(.003, .05, .0026, '#d0553f', x, 0, z);
      for (const x of [-.032, .032]) box(.003, .002, .0086, '#d0553f', x, .046, 0);
      for (const z of [-.003, .003]) {
        const c = new THREE.CatmullRomCurve3([[-.055, .016], [-.032, .049], [0, .018], [.032, .049], [.055, .016]].map(([x, y]) => new THREE.Vector3(x, y, z)));
        add(new THREE.TubeGeometry(c, 40, .0007, 5), '#d0553f');
      }
      break;
    }
    case 'teotihuacan':
    case 'chichen': {
      const big = k === 'teotihuacan';
      let y = 0; for (let i = 0; i < 5; i++) { const w = (big ? .05 : .04) * (1 - i * .17); box(w, .007, w, big ? '#c9a97e' : '#d9cfb4', 0, y, 0); y += .007; }
      if (!big) box(.01, .008, .01, '#d9cfb4', 0, y, 0);
      box(.006, y, .008, big ? '#bb9a70' : '#cbbf9f', 0, 0, .021 * (big ? 1.2 : 1) - .004);
      break;
    }
    case 'machu': {
      lathe([[.04, 0], [.026, .02], [.012, .05], [.004, .068], [0, .07]], '#7fb58a', .018, 0, -.012, 9);
      for (let i = 0; i < 4; i++) box(.036 - i * .006, .004, .012, '#c2b49a', -.01, i * .004, .01);
      for (let i = 0; i < 5; i++) box(.005, .005, .005, '#d6c9ad', -.022 + i * .006, .016, .008);
      break;
    }
    case 'cristo': {
      lathe([[.04, 0], [.03, .015], [.014, .045], [.005, .058], [0, .06]], '#7fb58a', 0, 0, 0, 8);
      cyl(.0026, .0034, .022, '#f6f3ee', 0, .058, 0, 8); box(.026, .0032, .0032, '#f6f3ee', 0, .074, 0); sph(.0028, '#f6f3ee', 0, .083, 0);
      break;
    }
    case 'obelisco': {
      lathe([[.0055, 0], [.0035, .085], [0, .095]], '#f6f3ee', 0, 0, 0, 4).rotation.y = Math.PI / 4;
      box(.024, .002, .024, '#d9d4c9');
      break;
    }
    case 'alcala': {
      box(.06, .03, .01, '#e9dcc4');
      for (const x of [-.02, 0, .02]) box(.008, .016, .012, '#5d5470', x, 0, 0).scale.y = 1;
      box(.064, .004, .012, '#ddcdb0', 0, .03, 0); box(.02, .01, .01, '#e9dcc4', 0, .034, 0);
      break;
    }
    case 'giralda': {
      box(.016, .06, .016, '#e2b28c'); box(.012, .018, .012, '#f1e4cf', 0, .06, 0); box(.008, .01, .008, '#e9c9a8', 0, .078, 0); dome(.005, gold, 0, .088, 0, goldO); cyl(.0005, .0008, .012, gold, 0, .092, 0, 5, goldO);
      break;
    }
    case 'hemisferic': {
      add(new THREE.CylinderGeometry(.05, .05, .002, 32), '#8fd3d6', 0, .001, 0, {roughness: .2});
      const e = add(new THREE.SphereGeometry(.02, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), '#f7f8fb', 0, .002, 0); e.scale.set(1.6, .8, .9);
      for (let i = 0; i < 9; i++) box(.002, .006 + Math.sin(i / 8 * Math.PI) * .01, .03, '#e9eef5', -.04 + i * .01, .002, -.032);
      break;
    }
    case 'guggenheim': {
      for (let i = 0; i < 6; i++) { const m = add(new THREE.SphereGeometry(.012 + i * .001, 14, 10), '#d5dde6', -.02 + i * .008, .008 + (i % 3) * .005, (i % 2) * .008, {metalness: .7, roughness: .25}); m.scale.set(1.4, .8, .9); m.rotation.z = i * .7; }
      break;
    }
    case 'duomo': {
      box(.05, .022, .03, '#f6f1ea');
      ring(1, 0, () => {});
      for (let i = 0; i < 11; i++) for (const z of [-.014, .014]) { const x = -.024 + i * .0048; cyl(.0008, .0014, .012 + (i % 3) * .004, '#fbf8f3', x, .022, z, 6); }
      cyl(.0018, .003, .04, '#fbf8f3', 0, .022, 0, 8); add(new THREE.OctahedronGeometry(.0025), gold, 0, .066, 0, goldO);
      break;
    }
    case 'frauenkirche': {
      box(.04, .02, .018, '#c8735a'); cone(.02, .012, '#a8573f', 0, .02, 0, 4).rotation.y = Math.PI / 4;
      for (const x of [-.012, .012]) { box(.011, .06, .011, '#c8735a', x, 0, .012); onion(.006, '#4aa36c', x, .06, .012); }
      break;
    }
    case 'elbphil': {
      box(.05, .022, .026, '#b5654a'); const w = add(new THREE.BoxGeometry(.05, .018, .026), '#cfe6f2', 0, .031, 0, {metalness: .3, roughness: .15, transparent: true, opacity: .92});
      for (let i = 0; i < 5; i++) { const c = add(new THREE.CylinderGeometry(.008, .008, .026, 14, 1, false, 0, Math.PI), '#e8f3f8', -.02 + i * .01, .04, 0); c.rotation.x = Math.PI / 2; c.scale.set(1, 1, .6 + (i % 2) * .4); }
      break;
    }
    case 'riesenrad': {
      const wheel = new THREE.Group(); wheel.position.y = .042; wheel.userData.spin = .25; g.add(wheel);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(.036, .0012, 6, 48), M('#c8553d')); wheel.add(rim);
      for (let i = 0; i < 15; i++) { const a = i / 15 * Math.PI * 2; const sp = new THREE.Mesh(new THREE.BoxGeometry(.0006, .036, .0006), M('#c8553d')); sp.position.set(Math.cos(a) * .018, Math.sin(a) * .018, 0); sp.rotation.z = a - Math.PI / 2; wheel.add(sp);
        const cab = new THREE.Mesh(new THREE.BoxGeometry(.004, .003, .003), M('#f4e2a0')); cab.position.set(Math.cos(a) * .036, Math.sin(a) * .036, .002); wheel.add(cab); }
      for (const x of [-.012, .012]) { const l = box(.0016, .045, .0016, '#9b4433', x, 0, 0); l.rotation.z = x > 0 ? .25 : -.25; }
      break;
    }
    case 'tyn': {
      box(.03, .025, .02, '#e8dcc4');
      for (const x of [-.008, .008]) { box(.008, .03, .008, '#e8dcc4', x, .025, 0); cone(.006, .028, '#3d3a52', x, .055, 0, 8); for (const dx of [-.004, .004]) cone(.0018, .01, '#3d3a52', x + dx, .055, .003, 6); sph(.0014, gold, x, .084, 0, goldO); }
      break;
    }
    case 'parlamento': {
      box(.08, .016, .016, '#f2ece0'); dome(.011, '#c8553d', 0, .016, 0); cyl(.0012, .002, .018, '#f2ece0', 0, .026, 0, 8);
      for (let i = 0; i < 8; i++) { const x = -.036 + i * .0103; if (Math.abs(x) < .012) continue; cyl(.0009, .0014, .01, '#f2ece0', x, .016, .007, 6); cone(.0015, .006, '#c8553d', x, .026, .007, 6); }
      break;
    }
    case 'pkin': {
      [[.04, .014], [.026, .016], [.018, .02], [.012, .014], [.008, .01]].reduce((y, [w, h]) => { box(w, h, w, '#e6dfd2', 0, y, 0); return y + h; }, 0);
      cyl(.0006, .0018, .03, '#e6dfd2', 0, .074, 0, 6);
      break;
    }
    case 'atomium': {
      const pts = [[0, .05, 0], [-.016, .034, -.016], [.016, .034, -.016], [-.016, .034, .016], [.016, .034, .016], [-.016, .066, -.016], [.016, .066, -.016], [-.016, .066, .016], [.016, .066, .016]];
      pts.forEach(([x, y, z]) => sph(.0065, '#dde4ec', x, y, z, {metalness: .75, roughness: .2}));
      for (let i = 1; i < pts.length; i++) { const a = new THREE.Vector3(...pts[0]), b = new THREE.Vector3(...pts[i]); const c = add(new THREE.CylinderGeometry(.0014, .0014, a.distanceTo(b), 6), '#cfd6de', (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2, {metalness: .6}); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); }
      cyl(.0016, .002, .03, '#cfd6de', .016, 0, .016, 6);
      break;
    }
    case 'nyhavn': {
      add(new THREE.BoxGeometry(.08, .002, .014), '#5fa7c9', 0, .001, 0, {roughness: .2});
      ['#e9a23b', '#d9534f', '#4a7bd0', '#f2d58a', '#6fae6a', '#e98fb0', '#f0e6d2'].forEach((c, i) => { for (const z of [-.013, .013]) { const h = .014 + ((i * 7 + (z > 0 ? 3 : 0)) % 5) * .002; box(.01, h, .01, c, -.036 + i * .012, 0, z); cone(.0075, .006, '#8a4a3a', -.036 + i * .012, h, z, 4).rotation.y = Math.PI / 4; } });
      break;
    }
    case 'stadshuset': {
      box(.05, .018, .03, '#b5654a'); box(.012, .06, .012, '#b5654a', .018, 0, 0); box(.014, .004, .014, gold, .018, .06, 0, goldO); cone(.004, .012, gold, .018, .064, 0, 8, goldO);
      break;
    }
    case 'lavra': {
      box(.03, .016, .03, '#f6f1ea'); onion(.009, gold, 0, .016, 0);
      for (const [x, z] of [[.011, .011], [-.011, .011], [.011, -.011], [-.011, -.011]]) onion(.0045, gold, x, .016, z);
      box(.008, .05, .008, '#f6f1ea', .03, 0, 0); onion(.004, '#4aa36c', .03, .05, 0);
      break;
    }
    case 'spb': {
      box(.03, .016, .016, '#f2d58a'); box(.008, .03, .008, '#f2d58a', 0, .016, 0); cyl(.0005, .003, .06, gold, 0, .046, 0, 8, goldO);
      break;
    }
    case 'domerock': {
      cyl(.022, .022, .014, '#5d8fd1', 0, 0, 0, 8); cyl(.011, .012, .008, '#e8eef6', 0, .014, 0, 16); dome(.011, gold, 0, .022, 0, goldO);
      break;
    }
    case 'azadi': {
      for (const s of [-1, 1]) { const l = box(.008, .04, .012, '#f1ede4', s * .012, 0, 0); l.rotation.z = -s * .22; }
      box(.016, .014, .012, '#f1ede4', 0, .036, 0); cone(.009, .012, '#f1ede4', 0, .05, 0, 4).rotation.y = Math.PI / 4;
      break;
    }
    case 'kingdom': {
      for (const s of [-1, 1]) { const m = box(.008, .09, .014, '#c9d4e0', s * .007, 0, 0, {metalness: .4, roughness: .25}); m.scale.x = 1; }
      add(new THREE.TorusGeometry(.012, .0016, 6, 24, Math.PI), '#c9d4e0', 0, .078, 0, {metalness: .4});
      box(.03, .002, .014, '#c9d4e0', 0, .062, 0);
      break;
    }
    case 'hassan': {
      box(.05, .012, .03, '#f2ece0'); box(.012, .075, .012, '#e4d7bf', .026, 0, 0); box(.014, .004, .014, '#4aa36c', .026, .075, 0); box(.006, .01, .006, '#e4d7bf', .026, .079, 0); dome(.003, '#4aa36c', .026, .089, 0);
      break;
    }
    case 'kicc': {
      cyl(.009, .009, .06, '#d9a28a', 0, 0, 0, 18); cyl(.012, .006, .006, '#c88b70', 0, .06, 0, 18); cone(.004, .008, '#c88b70', 0, .066, 0, 12);
      box(.04, .008, .014, '#d9a28a', -.02, 0, .01);
      break;
    }
    case 'gateway': {
      box(.04, .03, .012, '#e2c49a'); box(.014, .02, .014, '#6a5a4a', 0, 0, 0);
      for (const x of [-.017, .017]) { box(.006, .012, .006, '#e2c49a', x, .03, 0); dome(.003, '#e2c49a', x, .042, 0); }
      for (const x of [-.007, .007]) box(.004, .008, .006, '#e2c49a', x, .03, 0);
      break;
    }
    case 'indiagate': {
      for (const x of [-.011, .011]) box(.008, .045, .01, '#d8b58e', x, 0, 0);
      box(.03, .012, .01, '#d8b58e', 0, .045, 0); box(.02, .006, .008, '#cfa77e', 0, .057, 0); cyl(.004, .005, .006, '#cfa77e', 0, .063, 0, 12);
      break;
    }
    case 'monas': {
      box(.04, .008, .04, '#f2ece0'); lathe([[.005, 0], [.004, .06], [.007, .065], [.004, .07]], '#f6f1ea', 0, .008, 0, 4).rotation.y = Math.PI / 4;
      cone(.004, .012, gold, 0, .078, 0, 8, goldO);
      break;
    }
    case 'boc': {
      const t = cone(.014, .1, '#a9c3dd', 0, 0, 0, 3, {metalness: .55, roughness: .2}); t.rotation.y = .3; cyl(.0005, .0012, .025, '#eef2f7', 0, .095, 0, 6);
      box(.012, .05, .012, '#c5d3e3', .022, 0, .01, {metalness: .4});
      break;
    }
    case 'taipei': {
      let y = .016; box(.016, .016, .016, '#9fc5c0', 0, 0, 0, {metalness: .3});
      for (let i = 0; i < 8; i++) { const m = cone(.0115, .011, '#9fc5c0', 0, y, 0, 4, {metalness: .3, roughness: .3}); m.rotation.x = Math.PI; m.rotation.y = Math.PI / 4; m.position.y = y + .0055; y += .0095; }
      cyl(.0006, .0016, .025, '#eef2f7', 0, y, 0, 6);
      break;
    }
    case 'namsan': {
      lathe([[.04, 0], [.028, .012], [.014, .026], [0, .03]], '#7fb58a', 0, 0, 0, 9);
      cyl(.0018, .0028, .045, '#f3f1ec', 0, .028, 0, 8); cyl(.006, .006, .008, '#e6e1d8', 0, .064, 0, 16); cyl(.0004, .001, .016, '#eef2f7', 0, .072, 0, 6);
      break;
    }
    case 'osakajo': {
      box(.04, .012, .04, '#a6a09a');
      let y = .012; for (let i = 0; i < 4; i++) { const s = 1 - i * .18; box(.026 * s, .01, .02 * s, '#f6f3ee', 0, y, 0); const r = cone(.021 * s, .007, '#5fae8f', 0, y + .008, 0, 4); r.rotation.y = Math.PI / 4; r.scale.z = .8; y += .0125; }
      add(new THREE.OctahedronGeometry(.0025), gold, 0, y + .004, 0, goldO);
      break;
    }
    case 'willis': {
      [[0, 0, .1], [.008, 0, .08], [-.008, 0, .09], [0, .008, .07], [0, -.008, .06], [.008, .008, .045], [-.008, -.008, .045], [.008, -.008, .055], [-.008, .008, .05]].forEach(([x, z, h]) => box(.0078, h, .0078, '#4b4f5c', x, 0, z, {metalness: .3, roughness: .4}));
      for (const x of [-.002, .002]) cyl(.0004, .0006, .02, '#eef2f7', x, .1, 0, 5);
      break;
    }
    case 'griffith': {
      lathe([[.04, 0], [.026, .01], [.012, .016], [0, .017]], '#9fbf8a', 0, 0, 0, 9);
      box(.03, .01, .01, '#f3f1ec', 0, .016, 0); dome(.007, '#5e6e7f', 0, .026, 0); for (const x of [-.013, .013]) dome(.004, '#5e6e7f', x, .026, 0);
      break;
    }
    case 'montreal': {
      const t = box(.008, .07, .012, '#ebe8e2'); t.rotation.z = -.5; t.position.x = .015;
      const st = add(new THREE.TorusGeometry(.022, .006, 8, 30), '#e6e2da', -.01, .006, 0); st.rotation.x = Math.PI / 2; st.scale.z = .6;
      break;
    }
    case 'angel': {
      cyl(.012, .014, .008, '#e9e2d6', 0, 0, 0, 12); cyl(.0026, .0032, .06, '#f1ece3', 0, .008, 0, 12); add(new THREE.OctahedronGeometry(.004), gold, 0, .072, 0, goldO);
      for (const s of [-1, 1]) { const w = box(.008, .001, .003, gold, s * .004, .072, 0, goldO); w.rotation.z = s * .4; }
      break;
    }
    case 'costanera': {
      lathe([[.009, 0], [.008, .08], [.006, .1], [0, .101]], '#b9cfe2', 0, 0, 0, 12, {metalness: .5, roughness: .2});
      break;
    }
    case 'lima': {
      box(.04, .022, .02, '#f2dca8');
      for (const x of [-.018, .018]) { box(.009, .04, .009, '#f2dca8', x, 0, .006); dome(.0045, '#e6c068', x, .04, .006); }
      break;
    }
    case 'bogota': {
      lathe([[.045, 0], [.03, .02], [.014, .052], [.006, .062], [0, .064]], '#7fb58a', 0, 0, 0, 9);
      box(.012, .01, .008, '#f6f1ea', 0, .062, 0); box(.004, .012, .004, '#f6f1ea', 0, .072, 0);
      break;
    }
    case 'masp': {
      for (const x of [-.026, .026]) box(.006, .028, .01, '#d9534f', x, 0, 0);
      box(.058, .004, .012, '#d9534f', 0, .028, 0); box(.05, .012, .014, '#b8c4cf', 0, .014, 0, {metalness: .4, roughness: .2});
      break;
    }
    case 'havana': {
      box(.06, .016, .018, '#efe9dc'); cyl(.009, .01, .014, '#efe9dc', 0, .016, 0, 16); dome(.0095, '#e6dccb', 0, .03, 0); cyl(.0015, .002, .008, '#efe9dc', 0, .039, 0, 8);
      break;
    }
    case 'melbourne': {
      box(.06, .016, .014, '#e9b552'); for (const x of [-.02, 0, .02]) dome(.006, '#6fae6a', x, .016, 0);
      box(.01, .03, .01, '#e9b552', .026, 0, 0); dome(.005, '#6fae6a', .026, .03, 0);
      break;
    }
    case 'auckland': {
      cyl(.002, .0045, .07, '#e9ecef', 0, 0, 0, 10); cyl(.007, .005, .008, '#d3d9df', 0, .06, 0, 16); cyl(.0004, .0012, .03, '#eef2f7', 0, .068, 0, 6);
      break;
    }
    case 'glories': { lathe([[.009, 0], [.0098, .035], [.0085, .058], [.005, .07], [0, .075]], '#4f74c4', 0, 0, 0, 18, {metalness: .4, roughness: .3}); for (let i = 0; i < 6; i++) add(new THREE.TorusGeometry(.0094 - i * .0004, .0006, 4, 18), ['#d9534f', '#e98fb0', '#e6c068', '#6fae6a', '#4aa3c4', '#8f6bd1'][i], 0, .01 + i * .009, 0).rotation.x = Math.PI / 2; break; }
    case 'batllo': { box(.022, .03, .012, '#bfe3e0'); ['#4aa3c4', '#6fae6a', '#e98fb0', '#e6c068', '#8f6bd1'].forEach((c, i) => sph(.0038, c, -.009 + i * .0045, .031 + Math.sin(i) * .002, 0)); for (let i = 0; i < 3; i++) box(.004, .004, .002, '#f6f1ea', -.006 + i * .006, .018, .006); break; }
    case 'parkguell': { box(.012, .012, .01, '#e9c9a0', -.01, 0, 0); cone(.008, .012, '#f4ede2', -.01, .012, 0, 10); sph(.002, '#d9534f', -.01, .025, 0); box(.01, .01, .009, '#e9c9a0', .01, 0, 0); cone(.007, .01, '#d1e9e0', .01, .01, 0, 10); const b = add(new THREE.TorusGeometry(.016, .0018, 6, 30, Math.PI), '#e98fb0', 0, .002, .008); b.rotation.x = Math.PI / 2; break; }
    case 'colon': { box(.014, .01, .014, '#d8cdb8'); cyl(.0022, .0028, .05, '#ece4d4', 0, .01, 0, 10); sph(.003, '#5f6b7a', 0, .062, 0); box(.0012, .006, .0012, '#5f6b7a', .002, .062, 0).rotation.z = -.6; break; }
    case 'palacio': { box(.06, .018, .03, '#f3eee4'); box(.02, .008, .03, '#f3eee4', 0, .018, 0); dome(.005, '#5f7a8f', 0, .026, 0); for (const x of [-.026, .026]) box(.008, .024, .03, '#efe8dc', x, 0, 0); break; }
    case 'kio': { for (const s of [-1, 1]) { const t = box(.012, .06, .012, '#b9c6d3', s * .012, 0, 0, {metalness: .4, roughness: .3}); t.rotation.z = -s * .26; } break; }
    case 'cibeles': { cyl(.016, .018, .004, '#7fc8d6', 0, 0, 0, 20, {roughness: .2}); cyl(.006, .007, .008, '#ece4d4', 0, .004, 0, 12); box(.008, .006, .004, '#ece4d4', 0, .012, 0); sph(.0028, '#ece4d4', 0, .021, 0); for (const x of [-.004, .004]) box(.0025, .005, .006, '#d8cdb8', x, .006, .006); break; }
    case 'cuatrotorres': { [[.1, '#c5d3e3'], [.09, '#a9b9cb'], [.086, '#d8dfe8'], [.08, '#b7c6d6']].forEach(([h, c], i) => box(.009, h, .009, c, -.018 + i * .012, 0, (i % 2) * .006, {metalness: .4, roughness: .3})); break; }
    case 'plazaespana': { for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12; box(.006, .012, .004, '#d98a5f', Math.cos(a) * .03, 0, -Math.sin(a) * .03).rotation.y = a + Math.PI / 2; } for (const x of [-.032, .032]) { box(.007, .04, .007, '#d98a5f', x, 0, .002); cone(.005, .01, '#e9c9a0', x, .04, .002, 4); } add(new THREE.TorusGeometry(.026, .002, 4, 30, Math.PI), '#7fc8d6', 0, .002, 0).rotation.x = Math.PI / 2; break; }
    case 'torreoro': { cyl(.011, .011, .022, '#e2b46a', 0, 0, 0, 12); cyl(.007, .007, .012, '#e2b46a', 0, .022, 0, 12); cyl(.004, .004, .008, '#e9c9a0', 0, .034, 0, 12); dome(.004, '#e6c068', 0, .042, 0); break; }
    case 'setas': { for (const [x, z, h] of [[-.016, 0, .02], [0, .004, .024], [.016, -.002, .02], [.006, -.012, .018]]) { cyl(.003, .004, h, '#e9dcc4', x, 0, z, 8); const c = cyl(.012, .009, .004, '#efe4cc', x, h, z, 14); c.scale.z = .8; } break; }
    case 'eye': { const w = new THREE.Group(); w.position.y = .048; w.userData.spin = .2; g.add(w); w.add(new THREE.Mesh(new THREE.TorusGeometry(.042, .0012, 6, 48), M('#f3f5f8'))); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; const sp = new THREE.Mesh(new THREE.BoxGeometry(.0005, .042, .0005), M('#dfe4ea')); sp.position.set(Math.cos(a) * .021, Math.sin(a) * .021, 0); sp.rotation.z = a - Math.PI / 2; w.add(sp); const cab = new THREE.Mesh(new THREE.SphereGeometry(.0022, 8, 6), M('#cfe6f2')); cab.position.set(Math.cos(a) * .042, Math.sin(a) * .042, .002); w.add(cab); } const l = box(.002, .05, .002, '#dfe4ea', .01, 0, -.006); l.rotation.z = .2; break; }
    case 'towerbridge': { for (const x of [-.018, .018]) { box(.011, .045, .011, '#d8c9a8', x, 0, 0); for (const [dx, dz] of [[-.004, -.004], [.004, -.004], [-.004, .004], [.004, .004]]) cone(.0022, .008, '#5d6b7a', x + dx, .045, dz, 4); cone(.004, .012, '#5d6b7a', x, .045, 0, 4); } box(.025, .003, .006, '#7fa7c9', 0, .036, 0); box(.025, .003, .008, '#7fa7c9', 0, .012, 0); for (const x of [-.04, .04]) box(.022, .003, .008, '#7fa7c9', x, .012, 0); break; }
    case 'shard': { cone(.014, .11, '#c8d8e8', 0, 0, 0, 4, {metalness: .55, roughness: .15}).rotation.y = .4; break; }
    case 'stpauls': { box(.04, .018, .024, '#e8e2d6'); cyl(.01, .011, .012, '#e8e2d6', 0, .018, 0, 16); dome(.0105, '#9aa6b2', 0, .03, 0); cyl(.0018, .0024, .008, '#e8e2d6', 0, .04, 0, 8); sph(.0018, gold, 0, .05, 0, goldO); for (const x of [-.014, .014]) { box(.006, .03, .006, '#e8e2d6', x, 0, .011); cone(.003, .006, '#e8e2d6', x, .03, .011, 8); } break; }
    case 'arc': { for (const x of [-.011, .011]) box(.01, .036, .014, '#efe6d2', x, 0, 0); box(.032, .012, .014, '#efe6d2', 0, .036, 0); box(.034, .002, .016, '#e2d6bd', 0, .048, 0); break; }
    case 'notredame': { box(.03, .03, .016, '#e2d8c4'); for (const x of [-.01, .01]) box(.01, .022, .012, '#e2d8c4', x, .03, 0); add(new THREE.CylinderGeometry(.004, .004, .001, 16), '#7a64b4', 0, .022, .0085).rotation.x = Math.PI / 2; box(.014, .016, .03, '#d8cdb8', 0, 0, -.02); cyl(.0004, .0016, .03, '#8a7f6a', 0, .016, -.024, 6); break; }
    case 'louvre': { cone(.016, .022, '#cfe6f2', 0, 0, 0, 4, {metalness: .3, roughness: .1, transparent: true, opacity: .85}).rotation.y = Math.PI / 4; for (const [x, z, w, d] of [[0, -.03, .07, .012], [-.03, 0, .012, .05], [.03, 0, .012, .05]]) box(w, .014, d, '#e8dcc4', x, 0, z); break; }
    case 'sacrecoeur': { lathe([[.04, 0], [.028, .012], [.014, .02], [0, .021]], '#9fbf8a', 0, 0, 0, 9); box(.022, .014, .016, '#f8f6f1', 0, .02, 0); onion(.007, '#fbfaf6', 0, .034, 0); for (const x of [-.009, .009]) onion(.0035, '#fbfaf6', x, .034, .005); box(.005, .02, .005, '#f8f6f1', 0, .02, -.01); dome(.003, '#fbfaf6', 0, .04, -.01); break; }
    case 'stpeters': { box(.05, .02, .014, '#efe6d2', 0, 0, .014); cyl(.014, .015, .016, '#efe6d2', 0, 0, -.008, 20); cyl(.012, .013, .01, '#efe6d2', 0, .016, -.008, 20); dome(.012, '#a8b8c4', 0, .026, -.008); cyl(.002, .003, .008, '#efe6d2', 0, .037, -.008, 8); for (let i = 0; i < 9; i++) cyl(.0012, .0012, .014, '#f6efe0', -.022 + i * .0055, 0, .022, 6); break; }
    case 'pantheon': { cyl(.016, .016, .018, '#d9c9a8', 0, 0, -.004, 24); dome(.016, '#cdbd9c', 0, .018, -.004); box(.026, .02, .012, '#e2d4b6', 0, 0, .016); for (let i = 0; i < 6; i++) cyl(.0014, .0016, .016, '#efe6d2', -.01 + i * .004, 0, .022, 6); const pd = add(new THREE.CylinderGeometry(.008, .008, .026, 3), '#e2d4b6', 0, .022, .016); pd.rotation.z = Math.PI / 2; pd.scale.set(.5, 1, 1); break; }
    case 'trajan': { box(.014, .008, .014, '#e2d8c4'); cyl(.003, .0034, .06, '#ece4d4', 0, .008, 0, 12); for (let i = 0; i < 10; i++) add(new THREE.TorusGeometry(.0034, .0005, 4, 14), '#d8cdb8', 0, .012 + i * .0055, 0).rotation.x = Math.PI / 2 + .3; sph(.0025, '#7a8a6a', 0, .07, 0); break; }
    case 'liberty': { box(.016, .022, .016, '#d8cdb8'); box(.011, .01, .011, '#e2d8c4', 0, .022, 0); cyl(.0035, .005, .026, '#7fc2a8', 0, .032, 0, 10); sph(.0028, '#7fc2a8', 0, .061, 0); box(.0018, .014, .0018, '#7fc2a8', .004, .058, 0).rotation.z = -.2; cone(.0018, .004, gold, .0055, .066, 0, 8, goldO); for (let i = 0; i < 5; i++) { const sp = box(.0005, .004, .0005, '#7fc2a8', Math.cos(i) * .002, .063, Math.sin(i) * .002); sp.rotation.z = (i - 2) * .4; } break; }
    case 'chrysler': { [[.016, .05], [.012, .02], [.009, .012]].reduce((y, [w, h]) => { box(w, h, w, '#d6d2ca', 0, y, 0); return y + h; }, 0); lathe([[.0055, 0], [.0045, .006], [.0034, .012], [.002, .018], [.0004, .03], [0, .032]], '#dfe6ee', 0, .082, 0, 12, {metalness: .7, roughness: .2}); break; }
    case 'brooklyn': { for (const x of [-.026, .026]) { box(.007, .04, .009, '#cdb995', x, 0, 0); box(.003, .012, .01, '#5d5470', x, .02, 0); } box(.09, .003, .007, '#9b8a6a', 0, .012, 0); for (const z of [-.004, .004]) { const c = new THREE.CatmullRomCurve3([[-.045, .014], [-.026, .04], [0, .018], [.026, .04], [.045, .014]].map(([x, y]) => new THREE.Vector3(x, y, z))); add(new THREE.TubeGeometry(c, 30, .0006, 4), '#8a8a8a'); } break; }
    case 'flatiron': { const f = add(new THREE.CylinderGeometry(.016, .016, .05, 3), '#e2d2b4', 0, .025, 0); f.scale.z = .55; break; }
    case 'skytree': { lathe([[.012, 0], [.007, .03], [.0045, .08], [.003, .12], [.001, .14], [0, .142]], '#e8edf3', 0, 0, 0, 12); for (const y of [.075, .105]) cyl(.007, .006, .006, '#cfd8e3', 0, y, 0, 16); break; }
    case 'torii': { for (const x of [-.012, .012]) cyl(.0022, .0026, .034, '#d9533e', x, 0, 0, 10); box(.036, .003, .004, '#2b2546', 0, .034, 0); box(.03, .002, .003, '#d9533e', 0, .028, 0); break; }
    case 'fuji': { lathe([[.055, 0], [.04, .012], [.02, .036], [.01, .05], [0, .052]], '#7f8fb8', 0, 0, 0, 14); lathe([[.0175, .036], [.01, .05], [0, .053]], '#fbfbff', 0, 0, 0, 14); break; }
    case 'ponte25': case 'bosphorus': { const c = k === 'ponte25' ? '#d0553f' : '#eef1f5'; box(.11, .0025, .007, c, 0, .012, 0); for (const x of [-.032, .032]) for (const z of [-.003, .003]) box(.003, .05, .0026, c, x, 0, z); for (const z of [-.003, .003]) { const cv = new THREE.CatmullRomCurve3([[-.055, .016], [-.032, .049], [0, .018], [.032, .049], [.055, .016]].map(([x, y]) => new THREE.Vector3(x, y, z))); add(new THREE.TubeGeometry(cv, 40, .0007, 5), c); } break; }
    case 'cristorei': { box(.016, .05, .012, '#e8e2d6'); cyl(.003, .004, .018, '#f3efe6', 0, .05, 0, 8); box(.016, .003, .003, '#f3efe6', 0, .064, 0); sph(.0025, '#f3efe6', 0, .071, 0); break; }
    case 'elevador': { box(.01, .045, .01, '#5d5a6a'); for (let i = 0; i < 5; i++) box(.011, .001, .011, '#8a8796', 0, .008 * i + .004, 0); box(.012, .006, .012, '#5d5a6a', 0, .045, 0); box(.002, .002, .03, '#5d5a6a', 0, .046, .02); break; }
    case 'fernsehturm': { cyl(.0035, .006, .06, '#eef0f3', 0, 0, 0, 12); sph(.009, '#c9ced6', 0, .066, 0, {metalness: .6, roughness: .25}); cyl(.0016, .0022, .016, '#eef0f3', 0, .074, 0, 8); cyl(.0006, .0012, .02, '#d9533e', 0, .09, 0, 6); break; }
    case 'reichstag': { box(.05, .018, .03, '#d8cdb8'); for (const [x, z] of [[-.023, -.013], [.023, -.013], [-.023, .013], [.023, .013]]) box(.007, .024, .007, '#d8cdb8', x, 0, z); dome(.011, '#cfe6f2', 0, .018, 0, {metalness: .4, roughness: .1, transparent: true, opacity: .85}); break; }
    case 'wall': { for (let i = 0; i < 6; i++) box(.008, .014, .003, ['#e98fb0', '#4aa3c4', '#e6c068', '#6fae6a', '#d9534f', '#8f6bd1'][i], -.022 + i * .0088, 0, 0); break; }
    case 'canal': { add(new THREE.BoxGeometry(.07, .002, .012), '#5fa7c9', 0, .001, 0, {roughness: .2}); ['#8a4a3a', '#2f3a4a', '#a85f3a', '#5a4a3a', '#7a5a4a', '#3a4a5a'].forEach((c, i) => { const h = .018 + (i % 3) * .004; for (const z of [-.012, .012]) { box(.009, h, .008, c, -.028 + i * .011, 0, z); cone(.0064, .007, c, -.028 + i * .011, h, z, 4).rotation.y = Math.PI / 4; } }); break; }
    case 'rijks': { box(.056, .02, .02, '#b5654a'); for (const x of [-.014, .014]) { box(.01, .034, .01, '#b5654a', x, 0, .004); cone(.007, .012, '#4d5a6a', x, .034, .004, 4).rotation.y = Math.PI / 4; } cone(.022, .01, '#4d5a6a', 0, .02, 0, 4).rotation.y = Math.PI / 4; break; }
    case 'galata': { cyl(.009, .01, .045, '#d9c9a8', 0, 0, 0, 16); cyl(.0105, .0105, .004, '#cdbd9c', 0, .04, 0, 16); cone(.0105, .02, '#5d6b7a', 0, .045, 0, 16); break; }
    default: cyl(.004, .006, .05, '#f8f4ec');
  }
  g.scale.setScalar(1.25);
  return g;
}
