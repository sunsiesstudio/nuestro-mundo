// Regenera data/places.tsv y src/land.js.
// Uso: npm install && npm run build-data
import fs from 'fs';
import {geoContains, geoBounds} from 'd3-geo';
import {feature} from 'topojson-client';

const nm = p => new URL('../node_modules/' + p, import.meta.url);
const out = p => new URL('../' + p, import.meta.url);

// 1. Lugares (GeoNames vía el paquete cities.json): nombre, lat, lon, país, región
const cities = JSON.parse(fs.readFileSync(nm('cities.json/cities.json')));
const admin1 = new Map(JSON.parse(fs.readFileSync(nm('cities.json/admin1.json'))).map(a => [a.code, a.name]));
const regions = [], regionIdx = new Map();
const rows = cities.map(c => {
  const name = admin1.get(c.country + '.' + c.admin1) || '';
  if (!regionIdx.has(name)) { regionIdx.set(name, regions.length); regions.push(name); }
  return [c.name.replace(/[\t\n]/g, ' '), +(+c.lat).toFixed(3), +(+c.lng).toFixed(3), c.country, regionIdx.get(name)].join('\t');
});
fs.writeFileSync(out('data/places.tsv'), regions.join('|') + '\n' + rows.join('\n'));
console.log(`data/places.tsv: ${rows.length} lugares`);

// 2. Máscara de tierra 360x180, 1 bit por celda de 1 grado (Natural Earth 1:50m vía world-atlas)
const topo = JSON.parse(fs.readFileSync(nm('world-atlas/land-50m.json')));
const land = feature(topo, topo.objects.land);
const parts = [];
for (const f of land.features || [land]) {
  const g = f.geometry || f;
  for (const c of g.type === 'MultiPolygon' ? g.coordinates : [g.coordinates]) {
    const pf = {type: 'Feature', geometry: {type: 'Polygon', coordinates: c}};
    parts.push({pf, bb: geoBounds(pf)});
  }
}
const W = 360, H = 180, bits = Buffer.alloc(W * H / 8);
for (let y = 0; y < H; y++) {
  const lat = 89.5 - y;
  for (let x = 0; x < W; x++) {
    const lon = -179.5 + x;
    let inside = lat < -71;
    if (!inside) for (const {pf, bb: [[x0, y0], [x1, y1]]} of parts) {
      if (lat < y0 || lat > y1 || (x0 <= x1 && (lon < x0 || lon > x1))) continue;
      if (geoContains(pf, [lon, lat])) { inside = true; break; }
    }
    if (inside) { const i = y * W + x; bits[i >> 3] |= 1 << (i & 7); }
  }
}
fs.writeFileSync(out('src/land.js'),
  "// Máscara de tierra 360x180 (1 bit por grado), generada con scripts/build-data.mjs a partir de Natural Earth 1:50m.\n" +
  `export const LAND='${bits.toString('base64')}';\n`);
console.log('src/land.js: máscara de tierra lista');
