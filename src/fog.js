// Niebla misteriosa: dos capas de bruma alrededor del planeta con huecos
// donde habéis estado. Cada hueco es {dir: Vector3 unitario, r: radio en radianes}.
const MAX = 96;

const vert = `
varying vec3 vW; varying vec3 vL;
void main(){
  vL = position;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const frag = `
uniform float uTime; uniform vec4 uHoles[${MAX}]; uniform int uCount;
uniform vec3 uCol; uniform float uAlpha; uniform float uSeed; uniform float uSharp;
varying vec3 vW; varying vec3 vL;
float h(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x){
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++){ s += a * n3(p); p *= 2.07; a *= 0.5; } return s; }
void main(){
  vec3 d = normalize(vW);
  float m = 1.0, edge = 0.0;
  for (int i = 0; i < ${MAX}; i++){
    if (i >= uCount) break;
    vec4 H = uHoles[i];
    if (H.w <= 0.0001) continue;
    float ang = acos(clamp(dot(d, H.xyz), -1.0, 1.0));
    m = min(m, smoothstep(H.w * 0.7, H.w * 1.2, ang));
    edge = max(edge, 1.0 - clamp(abs(ang - H.w * 1.05) / (H.w * 0.3), 0.0, 1.0));
  }
  float f = fbm(vL * 3.4 + vec3(uTime * 0.025, uTime * 0.018, uSeed));
  float g = fbm(vL * 9.0 - vec3(uTime * 0.04, 0.0, uSeed));
  float body = mix(smoothstep(0.25, 0.75, f) * 0.9 + 0.25 * g, smoothstep(0.48, 0.82, f + 0.18 * g), uSharp);
  float a = uAlpha * body * m;
  vec3 c = mix(uCol * 0.72, uCol * 1.12, f + 0.2 * g) + vec3(0.5, 0.4, 0.2) * edge * m * 0.35;
  gl_FragColor = vec4(c, clamp(a, 0.0, 1.0));
}`;

export function createFog(THREE, scene) {
  const holes = Array.from({length: MAX}, () => new THREE.Vector4(0, 1, 0, 0));
  const shared = {uTime: {value: 0}, uHoles: {value: holes}, uCount: {value: 0}};
  const layers = [];
  for (const [r, a, col, seed, spin, sharp] of [[1.052, 0.5, '#e6ebf3', 1.7, 0.006, 0], [1.08, 0.42, '#f1eef8', 8.3, -0.012, 1], [1.11, 0.28, '#ffffff', 4.1, 0.016, 1]]) {
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, vertexShader: vert, fragmentShader: frag,
      uniforms: {...shared, uCol: {value: new THREE.Color(col)}, uAlpha: {value: a}, uSeed: {value: seed}, uSharp: {value: sharp}},
    });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 96, 64), mat);
    mesh.renderOrder = 1; mesh.userData.spin = spin;
    scene.add(mesh); layers.push(mesh);
  }
  return {
    MAX,
    setHoles(list) {
      const n = Math.min(MAX, list.length);
      for (let i = 0; i < n; i++) holes[i].set(list[i].dir.x, list[i].dir.y, list[i].dir.z, list[i].r);
      shared.uCount.value = n;
    },
    update(t, dt, still) {
      shared.uTime.value = still ? 0 : t;
      if (!still) for (const l of layers) l.rotation.y += dt * l.userData.spin;
    },
  };
}
