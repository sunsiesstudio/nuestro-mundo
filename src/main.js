import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {mergeVertices,mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {LAND} from './land.js?v=202612051122';
import {createFog} from './fog.js?v=202612051122';
import {citySets,buildLandmark} from './landmarks.js?v=202612051122';
import {HEROES,buildHero,elvenBase} from './elven.js?v=202612051122';
const SETS=citySets();
import {initMusic} from './music.js?v=202612051122';
import {cloudConfigured,authError,onUser,signInGoogle,signInEmail,signUpEmail,resetPassword,signOut,openWorld,openGift,joinWorld,flushed,deleteAccount} from './cloud.js?v=202612051122';
import {PAPERS,paperById,paperStyle,giftBox,playGift} from './gift.js?v=202612051122';
{
const RASTER=LAND;
const $=s=>document.querySelector(s);
const D=Math.PI/180;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mulb=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const rnd=mulb(42);const pick=(a,r=rnd)=>a[Math.floor(r()*a.length)];
const ll2v=(lat,lon,r=1)=>new THREE.Vector3(r*Math.cos(lat*D)*Math.sin(lon*D),r*Math.sin(lat*D),r*Math.cos(lat*D)*Math.cos(lon*D));
const v2ll=v=>{const n=v.clone().normalize();return{lat:Math.asin(n.y)/D,lon:Math.atan2(n.x,n.z)/D}};
let dn=null;try{dn=new Intl.DisplayNames(['es'],{type:'region'})}catch(e){}
const country=cc=>{if(!cc)return'';try{return dn?dn.of(cc):cc}catch(e){return cc}};

/* ---------- land field ---------- */
// Costas de Natural Earth a 4096×2048 (unos 10 km por píxel): el canal de la Mancha, los estrechos y las islas pequeñas salen bien.
const LANDIMG=await new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src='data/land.png'});
const W=LANDIMG.naturalWidth,H=LANDIMG.naturalHeight,F=new Uint8Array(W*H);
{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(LANDIMG,0,0);const d=g.getImageData(0,0,W,H).data;for(let i=0;i<W*H;i++)F[i]=d[i*4]}
const kx=W/360,ky=H/180;
function landAt(lat,lon){const fy=Math.min(H-1.001,Math.max(0,(90-lat)*ky-.5)),fx=(((lon+180)*kx-.5)%W+W)%W;const y0=Math.floor(fy),x0=Math.floor(fx),ty=fy-y0,tx=fx-x0,x1=(x0+1)%W,y1=Math.min(H-1,y0+1);
  return((F[y0*W+x0]*(1-tx)+F[y0*W+x1]*tx)*(1-ty)+(F[y1*W+x0]*(1-tx)+F[y1*W+x1]*tx)*ty)/255}
// El mismo mapa como textura: el terreno pinta de agua lo que es mar aunque la malla sea más gruesa.
const landTex=new THREE.Texture(LANDIMG);landTex.generateMipmaps=false;landTex.minFilter=THREE.LinearFilter;landTex.magFilter=THREE.LinearFilter;landTex.wrapS=THREE.RepeatWrapping;landTex.needsUpdate=true;
const LIT={n:{value:0},d:{value:Array.from({length:32},()=>new THREE.Vector4())}};
function updLitUniforms(){const vs=[...placeVis.values()].slice(0,32);LIT.n.value=vs.length;vs.forEach((v,i)=>LIT.d.value[i].set(v.n.x,v.n.y,v.n.z,v.litR))}
function coastMat(mat){mat.onBeforeCompile=sh=>{sh.uniforms.landTex={value:landTex};sh.uniforms.litN=LIT.n;sh.uniforms.litD=LIT.d;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vDirW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvDirW=normalize(position);');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vDirW;uniform sampler2D landTex;uniform int litN;uniform vec4 litD[32];').replace('#include <color_fragment>',`#include <color_fragment>
    vec3 dd=normalize(vDirW);vec2 luv=vec2(atan(dd.x,dd.z)/6.2831853+.5,asin(clamp(dd.y,-1.,1.))/3.1415927+.5);float lm=texture2D(landTex,luv).r;
    float lit=0.;for(int i=0;i<32;i++){if(i>=litN)break;float dd2=distance(dd,litD[i].xyz);lit=max(lit,1.-smoothstep(litD[i].w*.55,litD[i].w,dd2));}
    vec3 dusk=diffuseColor.rgb*vec3(.78,.8,.92);vec3 happy=diffuseColor.rgb*vec3(.92,1.14,.9)+vec3(.02,.05,.0);diffuseColor.rgb=mix(dusk,happy,lit);
    float sea=1.-smoothstep(.35,.65,lm);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.62,.89,.85),vec3(.40,.66,.82),smoothstep(.0,1.,sea)*.35),sea);`)};mat.customProgramCacheKey=()=>'coast';return mat}
const ss=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const noise=v=>Math.sin(v.x*5.1+1.3)*Math.sin(v.y*4.7+.7)*Math.sin(v.z*5.3+2.1)*.55+Math.sin(v.x*12.3)*Math.sin(v.y*11.1+1)*Math.sin(v.z*12.7+.4)*.3;
const WATER=1.004;
// Relieve suave (mapa borroso) pero costa exacta (mapa nítido): la tierra empieza justo sobre el agua.
const BW=1024,BH=512,BF=new Float32Array(BW*BH);{const sx=W/BW,sy=H/BH;for(let y=0;y<BH;y++)for(let x=0;x<BW;x++){let a=0;for(let j=0;j<sy;j++)for(let i=0;i<sx;i++)a+=F[(y*sy+j)*W+x*sx+i];BF[y*BW+x]=a/(sx*sy*255)}
  for(let pass=0;pass<3;pass++){const t=BF.slice();for(let y=0;y<BH;y++)for(let x=0;x<BW;x++){let a=0,n=0;for(let dy=-2;dy<=2;dy++){const yy=y+dy;if(yy<0||yy>=BH)continue;for(let dx=-2;dx<=2;dx++){a+=t[yy*BW+(x+dx+BW)%BW];n++}}BF[y*BW+x]=a/n}}}
function blurAt(lat,lon){const fy=Math.min(BH-1.001,Math.max(0,(90-lat)*BH/180-.5)),fx=(((lon+180)*BW/360-.5)%BW+BW)%BW;const y0=Math.floor(fy),x0=Math.floor(fx),ty=fy-y0,tx=fx-x0,x1=(x0+1)%BW,y1=Math.min(BH-1,y0+1);
  return(BF[y0*BW+x0]*(1-tx)+BF[y0*BW+x1]*tx)*(1-ty)+(BF[y1*BW+x0]*(1-tx)+BF[y1*BW+x1]*tx)*ty}
function surf(dir){const {lat,lon}=v2ll(dir);const L=landAt(lat,lon),B=blurAt(lat,lon);const t=ss(.42,.58,L);const n=noise(dir);
  const landR=WATER+.0012+ss(.45,1,B)*(.02+.022*Math.max(0,n+.2)),seaR=WATER-.0016-(1-ss(0,.5,B))*.012;
  const e=t>.5?.58+.42*ss(.45,1,B):t*.3;return{L,e,n,lat,lon,r:seaR+(landR-seaR)*t}}

/* ---------- scene ---------- */
const wrap=$('#scene');
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=true;wrap.appendChild(renderer.domElement);
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(38,1,.05,200);camera.position.copy(ll2v(30,6,6));scene.add(camera);
scene.add(new THREE.HemisphereLight(0xf6edff,0x5d4f97,1.7));
const key=new THREE.DirectionalLight(0xffe7cc,1.9);key.position.set(-2,2.4,3);camera.add(key);
const rim=new THREE.DirectionalLight(0xc6b4ff,1.1);rim.position.set(3,-1,-2);camera.add(rim);
// Sol para ver de cerca: proyecta sombras de casas, árboles y monumentos.
const sun=new THREE.DirectionalLight(0xfff1dc,0);sun.castShadow=false;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0003;sun.shadow.normalBias=.0004;sun.shadow.radius=3;scene.add(sun,sun.target);
const controls=new OrbitControls(camera,renderer.domElement);
Object.assign(controls,{enableDamping:true,dampingFactor:.07,enablePan:false,minDistance:1.12,maxDistance:14,rotateSpeed:.55,zoomSpeed:1.6,autoRotate:!reduce,autoRotateSpeed:.3});
controls.addEventListener('start',()=>{controls.autoRotate=false});
const col=new THREE.Color();
const deserts=[[15,32,-17,35],[14,32,35,60],[-32,-19,117,145],[37,46,88,115],[27,37,-117,-104],[-28,-18,13,21]];
const C={sand:new THREE.Color('#efe1bd'),meadow:new THREE.Color('#b3dba5'),sage:new THREE.Color('#8fc59b'),hill:new THREE.Color('#cdc4e6'),snow:new THREE.Color('#f6f3fc'),dune:new THREE.Color('#f1d9a6'),floor:new THREE.Color('#4f88aa'),shallow:new THREE.Color('#9fe3da'),deep:new THREE.Color('#5f9fcf'),ice:new THREE.Color('#e3f2f8')};

// terrain
let tg=new THREE.IcosahedronGeometry(1,96);tg.deleteAttribute('normal');tg.deleteAttribute('uv');tg=mergeVertices(tg);
const tp=tg.attributes.position,tc=new Float32Array(tp.count*3),landPts=[];const v=new THREE.Vector3();
function groundCol(s,out){
  if(s.e<.15)out.copy(C.floor);else if(s.e<.55)out.copy(C.sand).lerp(C.meadow,ss(.15,.55,s.e)*.3);
  else{out.copy(C.meadow).lerp(C.sage,ss(-.3,.4,s.n));if(s.n>.45)out.lerp(C.hill,ss(.45,.8,s.n));
    if(deserts.some(b=>s.lat>=b[0]&&s.lat<=b[1]&&s.lon>=b[2]&&s.lon<=b[3]))out.lerp(C.dune,.85)}
  const pol=Math.max(ss(62,72,s.lat),ss(-58,-66,s.lat));if(s.e>.15&&pol>0)out.lerp(C.snow,pol);return out}
for(let i=0;i<tp.count;i++){v.fromBufferAttribute(tp,i).normalize();const s=surf(v);groundCol(s,col);
  tc.set([col.r,col.g,col.b],i*3);tp.setXYZ(i,v.x*s.r,v.y*s.r,v.z*s.r);
  if(s.e>.7&&(i*2654435761>>>0)%4===0)landPts.push({p:v.clone().multiplyScalar(s.r),n:v.clone(),s})}
tg.setAttribute('color',new THREE.BufferAttribute(tc,3));tg.computeVertexNormals();
const terrain=new THREE.Mesh(tg,coastMat(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95})));terrain.receiveShadow=true;
// water
const wg=new THREE.IcosahedronGeometry(WATER,64),wp=wg.attributes.position,wc=new Float32Array(wp.count*3);
for(let i=0;i<wp.count;i++){v.fromBufferAttribute(wp,i).normalize();const {lat,lon}=v2ll(v);const L=Math.max(landAt(lat,lon),blurAt(lat,lon)*1.4);col.copy(C.deep).lerp(C.shallow,ss(.05,.4,L));if(Math.abs(lat)>74)col.lerp(C.ice,.6);wc.set([col.r,col.g,col.b],i*3)}
wg.setAttribute('color',new THREE.BufferAttribute(wc,3));
const waterMat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.22,metalness:.08,transparent:true,opacity:.88});
// agua con brillo en el borde y destellos suaves que se mueven
waterMat.onBeforeCompile=sh=>{sh.uniforms.uT={value:0};waterMat.userData.sh=sh;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
  sh.uniforms.landTex={value:landTex};sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;uniform float uT;uniform sampler2D landTex;').replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n{vec3 dw=normalize(vP);vec2 wuv=vec2(atan(dw.x,dw.z)/6.2831853+.5,asin(clamp(dw.y,-1.,1.))/3.1415927+.5);if(texture2D(landTex,wuv).r>.55)discard;}').replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    float fr=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),3.);totalEmissiveRadiance+=vec3(.85,.8,1.)*fr*.35;
    float sp=sin(vP.x*180.+uT*.9)*sin(vP.y*170.-uT*.7)*sin(vP.z*190.+uT*.5);totalEmissiveRadiance+=vec3(1.,.97,.9)*smoothstep(.82,1.,sp)*.25;`)};
const water=new THREE.Mesh(wg,waterMat);
scene.add(terrain,water);const globeHits=[terrain,water];
// atmosphere
const atm=new THREE.Mesh(new THREE.SphereGeometry(1.1,48,32),new THREE.ShaderMaterial({side:THREE.BackSide,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,
  uniforms:{c:{value:new THREE.Color('#e6c9ff')}},vertexShader:'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 c;varying vec3 n;void main(){float d=-dot(n,vec3(0,0,1.));float i=pow(clamp(d/.42,0.,1.),1.3)*.9;gl_FragColor=vec4(c*i,i);}'}));
scene.add(atm);
const fog=createFog(THREE,scene);

/* ---------- glow texture ---------- */
function glowTex(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const r=g.createRadialGradient(32,32,0,32,32,32);
  r.addColorStop(0,'rgba(255,248,220,1)');r.addColorStop(.25,'rgba(255,226,150,.8)');r.addColorStop(1,'rgba(255,210,120,0)');g.fillStyle=r;g.fillRect(0,0,64,64);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
const GLOW=glowTex();
const soft=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.85,...o});
const up=new THREE.Vector3(0,1,0),m4=new THREE.Matrix4(),qt=new THREE.Quaternion(),sc=new THREE.Vector3();

/* ---------- cities, villages, trees ---------- */
const spireMat=soft('#f8f4ec',{roughness:.55}),goldMat=soft('#e6c068',{roughness:.35,metalness:.4,emissive:'#6b4a12',emissiveIntensity:.25});
const isDesert=(lat,lon)=>deserts.some(b=>lat>=b[0]&&lat<=b[1]&&lon>=b[2]&&lon<=b[3]);
// [lat, lon, tier] tier 3 = megaciudad, 2 = grande, 1 = mediana
const CITIES=[[35.7,139.7,3],[28.6,77.2,3],[31.2,121.4,3],[19.4,-99.1,3],[-23.5,-46.6,3],[19,72.9,3],[39.9,116.4,3],[30,31.2,3],[40.7,-74,3],[23.8,90.4,3],[24.9,67,3],[-34.6,-58.4,3],[41,29,3],[6.5,3.4,3],[14.6,121,3],[-6.2,106.8,3],[37.5,127,3],[34,-118.2,3],[55.75,37.6,3],[48.85,2.35,3],[51.5,-.12,3],[13.75,100.5,3],
[40.4,-3.7,2],[41.4,2.1,2],[41.9,12.5,2],[52.5,13.4,2],[35.7,51.4,2],[22.4,114.1,2],[1.35,103.8,2],[-33.9,151.1,2],[41.9,-87.6,2],[43.7,-79.4,2],[4.7,-74.1,2],[-12,-77,2],[-33.45,-70.65,2],[-22.9,-43.2,2],[-26.2,28,2],[-4.3,15.3,2],[24.7,46.7,2],[25.2,55.3,2],[45.4,9.2,2],[34.7,135.5,2],[12.97,77.6,2],[10.8,106.7,2],[21,105.8,2],[3.1,101.7,2],[-37.8,145,2],[29.8,-95.4,2],[25.8,-80.2,2],[37.8,-122.4,2],[39,-77,2],[-1.3,36.8,2],[9,38.7,2],[48.2,16.4,2],[50.45,30.5,2],[52.2,21,2],[45.5,-73.6,2],[33.6,-7.6,2],
[-33.9,18.5,1],[38.7,-9.1,1],[59.3,18,1],[38,23.7,1],[31.6,-8,1],[64.1,-21.9,1],[49.3,-123.1,1],[23.1,-82.4,1],[61.2,-149.9,1],[47.9,106.9,1],[43.2,76.9,1],[53.35,-6.26,1],[55.95,-3.19,1],[39.7,-105,1],[50.1,8.7,1],[47.4,8.5,1],[60.2,24.9,1],[44.4,26.1,1],[36.8,3.05,1],[14.7,-17.4,1],[5.6,-.2,1],[-8.8,13.2,1],[-18.9,47.5,1],[43.06,141.35,1],[-27.5,153,1],[-41.3,174.8,1],[-36.85,174.8,1],[-31.95,115.9,1],[47.6,-122.3,1],[33.4,-112,1],[32.8,-96.8,1],[42.4,-71,1],[18.5,-69.9,1],[10.5,-66.9,1],[-0.2,-78.5,1],[-16.5,-68.1,1],[-25.3,-57.6,1],[-34.9,-56.2,1],[-15.8,-47.9,1],[-3.1,-60,1],[-12.97,-38.5,1],[41.7,1.8,1],[39.5,-.4,1],[37.4,-6,1],[43.3,-2.9,1],[45.75,4.85,1],[43.3,5.4,1],[52.37,4.9,1],[50.85,4.35,1],[55.7,12.6,1],[59.9,10.75,1],[50.1,14.4,1],[47.5,19.05,1],[40.85,14.25,1],[45.44,12.33,1],[43.77,11.25,1],[53.5,-2.2,1]];
const basis=n=>{const t1=new THREE.Vector3().crossVectors(n,Math.abs(n.y)<.9?up:new THREE.Vector3(1,0,0)).normalize();return[t1,new THREE.Vector3().crossVectors(n,t1)]};
const offs=(n,dx,dy)=>{const [a,b]=basis(n);return n.clone().addScaledVector(a,dx).addScaledVector(b,dy).normalize()};
const onLand=d=>{const {lat,lon}=v2ll(d);return landAt(lat,lon)>.55};const onLandTown=d=>surf(d).r>WATER+.0008;
let B,glows,centers=[];
const roofCols=['#b9a6e6','#e9a3b8','#7fc8c4','#e6c068','#8fb3e6','#f0b9a0'].map(c=>new THREE.Color(c)),wallCols=['#fbf6ec','#f3ead9','#f6eef8','#eef4f1'].map(c=>new THREE.Color(c));
const domeCols=['#e6c068','#9fd6cf','#c9b6ef','#f0b9c8'].map(c=>new THREE.Color(c));
const TIER=[{sp:.024,g:.0062,fill:.72,t:[1,1],th:[.02,.014],d:0},{sp:.04,g:.0056,fill:.72,t:[4,6],th:[.034,.028],d:1},{sp:.054,g:.0056,fill:.78,t:[7,10],th:[.045,.04],d:2},{sp:.07,g:.0056,fill:.82,t:[12,16],th:[.058,.055],d:3}];let townAvoid=null;const avoided=d=>townAvoid&&townAvoid.some(l=>d.distanceTo(l.n)<(l.fr||.02)-.0015);
let rnd2=rnd;const ri=([a,b])=>a+Math.floor(rnd2()*(b-a+1));
function put(arr,d,s,yaw,extra){const r=Math.max(surf(d).r,WATER);const o={p:d.clone().multiplyScalar(r),n:d,s,yaw,r,...extra};arr.push(o);return o}
const C3=a=>a.map(c=>new THREE.Color(c));
const STY={
  elf:{walls:wallCols,roofs:roofCols,caps:roofCols,roof:'pyr',spires:1,tall:1.3,domes:1},
  med:{walls:C3(['#fbf4e8','#f6e8d2','#f3e0c8','#fdf9f2']),roofs:C3(['#e59b7a','#eeb08e','#d98a6e','#f0bca0']),caps:C3(['#f3e6cf','#e9b896']),roof:'pyr',spires:.5,tall:1.2,domes:1},
  north:{walls:C3(['#f6ece0','#f1e2d4','#ede0ea','#f8f2e8','#eae6f2']),roofs:C3(['#a9b3e0','#b9a6e6','#9fc2d8','#c7b3df']),caps:C3(['#b9c2e6','#d6cdea']),roof:'gable',spires:.6,tall:1.2,domes:.5},
  paris:{walls:C3(['#f6eddb','#f3e6cf','#f8f0e0','#efe2c8']),roofs:C3(['#9aa6b8','#a7b1c2','#8f9bb0']),caps:C3(['#9aa6b8']),roof:'mansard',spires:0,tall:1.2,domes:.3,noSpire:1,deco:'haussmann'},
  modern:{walls:C3(['#dfeaf5','#e8eef6','#d6e4f0','#f1f1f6','#e6e0f0']),roofs:C3(['#b9a6e6','#9fc2d8','#e9a3b8']),caps:C3(['#c9d6ea','#e6e0f0']),roof:'gable',spires:.5,tall:1.8,domes:.3},
  asia:{walls:C3(['#fbf6ee','#f3ece2','#eef2f6']),roofs:C3(['#9f8fd0','#7fc0b0','#ec9a8a','#8fb3e6']),caps:C3(['#ec9a8a','#9f8fd0']),roof:'pyr',spires:.5,tall:1.6,domes:.3},
  central:{walls:C3(['#f6e2c4','#f2d0c8','#e6ecd4','#f6ead2','#e8dcef','#f3d9b0']),roofs:C3(['#e59b7a','#e98f7a','#d98a6e']),caps:C3(['#efe2cc']),roof:'gable',spires:.4,tall:1.2,domes:.6},
  brick:{walls:C3(['#e9bfa8','#e6b49c','#efcbb6','#f2e2cc','#e2b8a6']),roofs:C3(['#9aa6c8','#a9b3d6','#8f9fc0']),caps:C3(['#c9d0e6']),roof:'gable',spires:.4,tall:1.4,domes:.3},
  oxford:{walls:C3(['#ecd9b4','#f0dfbe','#e8d2a8']),roofs:C3(['#9aa6c8','#a9b3d6']),caps:C3(['#ecd9b4']),roof:'gable',spires:1,tall:1.1,domes:.5},
  eixample:{walls:C3(['#f3e4cc','#efd9bf','#f6ead8','#ead6c2','#f2dcc8']),roofs:C3(['#e59b7a']),caps:C3(['#efe2cc','#e6d3b8']),roof:'flat',spires:0,tall:1.5,domes:0,noSpire:1,deco:'trencadis'},
  andalus:{walls:C3(['#fdfbf6','#f8f2e6','#fbf6ee']),roofs:C3(['#e59b7a']),caps:C3(['#f3ead8','#efd9a8']),roof:'flat',spires:0,tall:1.1,domes:.5,noSpire:1,deco:'terrace'},
  nyc:{walls:C3(['#f1e2d4','#e8d6c8','#efe6dc','#e2e6ee','#f4ecdf']),roofs:C3(['#b9a6e6']),caps:C3(['#e6dfd6','#d6d0e0']),roof:'flat',spires:0,tall:2.2,domes:0,noSpire:1,deco:'watertower'},
  desert:{walls:C3(['#f6e6c4','#f1dcb8','#fbf1dc','#f3e2c6']),roofs:C3(['#e6c890']),caps:C3(['#ecd8b0','#e6c068','#e9cfa4']),roof:'flat',spires:.4,tall:1.2,domes:3},
};
const SCC={ES:'med',IT:'med',PT:'med',GR:'med',HR:'med',MT:'med',CY:'med',MX:'med',AR:'med',CL:'med',CO:'med',PE:'med',BR:'med',CU:'med',UY:'med',
  GB:'brick',IE:'north',NL:'north',BE:'north',DE:'north',DK:'north',SE:'north',NO:'north',FI:'north',PL:'central',CZ:'central',AT:'north',CH:'north',IS:'north',RU:'north',UA:'north',HU:'north',EE:'north',LV:'north',LT:'north',
  FR:'paris',LU:'paris',MC:'paris',
  US:'modern',CA:'modern',AU:'modern',NZ:'modern',SG:'modern',AE:'modern',QA:'modern',
  JP:'asia',CN:'asia',KR:'asia',TW:'asia',HK:'asia',VN:'asia',TH:'asia',MY:'asia',ID:'asia',PH:'asia',
  MA:'desert',EG:'desert',SA:'desert',TR:'desert',IR:'desert',IN:'desert',TN:'desert',DZ:'desert',JO:'desert',IL:'desert',PK:'desert',OM:'desert'};
const CITY_STY={Girona:'med',Múnich:'north',Cracovia:'central',Varsovia:'central',Oslo:'north',Manchester:'brick',Liverpool:'brick',Oxford:'oxford',Birmingham:'brick',Lyon:'med',Praga:'central',Valencia:'med',Palma:'med',Cádiz:'andalus',Granada:'andalus',Córdoba:'andalus',Barcelona:'eixample',Sevilla:'andalus','Nueva York':'nyc',Londres:'brick',París:'paris',Madrid:'paris',Roma:'med',Lisboa:'med',Ámsterdam:'north',Berlín:'north',Estambul:'desert',Tokio:'asia'};
let townMonH=1,pave=null,townSty=STY.elf,townMinSp=0,townMaxSp=1;
function roofOn(d,r,h,s,yaw,st,rc,floors){const at=d.clone().multiplyScalar(r+h-.015*s);
  if(st===STY.asia){for(let f=2;f<floors;f+=2)B.cap.push({p:d.clone().multiplyScalar(r+f*.0045),n:d,s:s*2.6,yaw,c:rc});B.roof.push({p:at,n:d,s,yaw,c:rc});return}
  if(st.deco==='haussmann'){const lev=k=>d.clone().multiplyScalar(r+k*.0045);B.balc.push({p:lev(2),n:d,s:s*2.3,yaw});if(floors>4)B.balc.push({p:lev(floors-1),n:d,s:s*2.3,yaw});
    B.mansard.push({p:at,n:d,s,yaw,c:pick(st.roofs,rnd2)});const cp=d.clone().multiplyScalar(r+h-.015*s);if(rnd2()<.5)B.chim.push({p:cp,n:d,s,yaw});return}
  if(st.deco){B.cap.push({p:d.clone().multiplyScalar(r+h),n:d,s:s*2.3,yaw,c:pick(st.caps,rnd2)});const top=d.clone().multiplyScalar(r+h+.0008);
    if(st.deco==='trencadis'){const k=1+Math.floor(rnd2()*3);for(let i=0;i<k;i++){const q=offs(d,(rnd2()-.5)*.006*s,(rnd2()-.5)*.006*s).multiplyScalar(r+h+.0008);B.trenc.push({p:q,n:d,s:s*(.6+rnd2()*.5),yaw:rnd2()*6,c:pick(TILE,rnd2)})}}
    else if(st.deco==='watertower'&&rnd2()<.22)B.wt.push({p:top,n:d,s:s*(.8+rnd2()*.3),yaw:0});
    else if(st.deco==='terrace'&&rnd2()<.35)B.dome.push({p:top,n:d,s:s*.35,yaw:0,c:pick(domeCols,rnd2)});return}
  if(st===STY.desert){B.cap.push({p:d.clone().multiplyScalar(r+h),n:d,s:s*2.3,yaw,c:pick(st.caps,rnd2)});if(rnd2()<.45)B.dome.push({p:d.clone().multiplyScalar(r+h),n:d,s:s*.5,yaw:0,c:pick(domeCols,rnd2)});return}
  if(st===STY.modern){B.cap.push({p:d.clone().multiplyScalar(r+h),n:d,s:s*2.3,yaw,c:pick(st.caps,rnd2)});if(floors>6&&rnd2()<.3){B.tip.push({p:d.clone().multiplyScalar(r+h+.001),n:d,s:s*.55});glows.push(d.clone().multiplyScalar(r+h+.016*s))}return}
  (st.roof==='gable'?B.gable:st.roof==='mansard'?B.mansard:B.roof).push({p:at,n:d,s,yaw,c:rc});if(st.roof!=='mansard'&&rnd2()<.35)B.chim.push({p:at,n:d,s,yaw})}
function town(n0,tier){const T0=TIER[tier];const T={...T0,sp:Math.min(townMaxSp,Math.max(T0.sp*TOWNK,townMinSp)),g:T0.g*TOWNK};if(townMinSp>0){T.fill=1;T.g=.0062*TOWNK}const tight=townMinSp>0;const st=townSty;const roofC=pick(st.roofs,rnd2),tYaw=rnd2()*6.3,cy=Math.cos(tYaw),sy=Math.sin(tYaw);const big=tier>0||townMinSp>0;
  const N=Math.ceil(T.sp*1.35/T.g);pave=tight?null:{n0,R:T.sp*1.25,yaw:tYaw,g:T.g,big,col:PAVE[Object.keys(STY).find(k=>STY[k]===st)]||PAVE.elf};const capC=pick(st.caps,rnd2);const tierH=Math.max(tier,townMinSp>0?2:0);
  for(let gx=-N;gx<=N;gx++)for(let gy=-N;gy<=N;gy++){
    const street=!tight&&big&&(((gx+99)%3===0)||((gy+99)%3===0))&&rnd2()<.92;if(street)continue;
      if(st.deco==='haussmann'&&(gx||gy)){const a=Math.atan2(gy,gx),rr=Math.hypot(gx,gy);let blv=false;for(let k=0;k<6;k++){const da=Math.abs(Math.sin(a-k*Math.PI/6));if(da*rr<.55)blv=true}if(blv||Math.abs(rr-4)<.5)continue}
    const lx=gx*T.g+(rnd2()-.5)*T.g*(tight?.08:.25),ly=gy*T.g+(rnd2()-.5)*T.g*(tight?.08:.25);const dist=Math.hypot(lx,ly)/T.sp;if(dist>(tight?1:.95+rnd2()*.4))continue;if(!tight&&rnd2()>Math.min(.97,T.fill*1.12*(1.2-dist*.45)))continue;
    const d=offs(n0,lx*cy-ly*sy,lx*sy+ly*cy);if(!onLandTown(d)||avoided(d))continue;
    const yaw=tYaw+(rnd2()<.15?Math.PI/2:0);
    if(big&&!tight&&dist<.72){const core=1-dist/.72;const h=Math.min(tierH===3?.045:tierH===2?.032:.022,((tierH===3?.014:tierH===2?.012:.009)+core*core*(tierH*.01)*(.5+rnd2())+rnd2()*.006)*st.tall);const w=.85+rnd2()*.4;
      const o=put(B.block,d,w,yaw,{h,c:pick(st.walls,rnd2)});B.cap.push({p:d.clone().multiplyScalar(o.r+h),n:d,s:w,yaw,c:rnd2()<.6?capC:pick(st.caps,rnd2)})}
    else if(tight&&rnd2()<(st.deco==='haussmann'?.95:.5)){// edificio de la zona, en élfico: varias plantas y el tejado típico
      const s2=(.8+rnd2()*.3)*2.3,floors=Math.max(2,Math.min(Math.floor(townMonH*.5/.0045/TOWNK),st.deco==='haussmann'?5+Math.round(rnd2()):Math.round(2+rnd2()*2.5*st.tall+(1-dist)*2*st.tall))),h=floors*.0045;const o=put(B.block,d,s2,yaw,{h,c:pick(st.walls,rnd2)});
      roofOn(d,o.r,h,s2/2.3,yaw,st,rnd2()<.75?roofC:pick(st.roofs,rnd2),floors)}
    else if(rnd2()<(tight?.38:big?.2:.1)){// torre élfica redonda con tejado de aguja
      const s2=.8+rnd2()*.35,h=Math.min(townMonH*.45,(.016+rnd2()*.012+(tight?(1-dist)*.01:0))*s2);const o=put(B.rt,d,s2,rnd2()*6.3,{h,c:pick(st.walls,rnd2)});
      const top=d.clone().multiplyScalar(o.r+h);B.rb.push({p:top,n:d,s:s2});
      if(st.noSpire){B.cap.push({p:top,n:d,s:s2*2.2,yaw:0,c:pick(st.caps,rnd2)});if(st.deco==='trencadis'){if(rnd2()<.5)B.dome.push({p:top,n:d,s:s2*.28,yaw:0,c:rnd2()<.3?pick(TILE,rnd2):new THREE.Color('#f6eedf')});else B.trenc.push({p:top,n:d,s:s2,yaw:0,c:pick(TILE,rnd2)})}else if(st.deco==='watertower'&&rnd2()<.3)B.wt.push({p:top,n:d,s:s2,yaw:0})}
      else{B.rr.push({p:top,n:d,s:s2,yaw:0,c:rnd2()<.7?roofC:pick(st.roofs,rnd2)});
      if(rnd2()<.25){B.tip.push({p:top.clone().addScaledVector(d,.019*s2),n:d,s:s2*.45});glows.push(top.clone().addScaledVector(d,.03*s2))}}}
    else{const s2=.75+rnd2()*.35,rc=rnd2()<.75?roofC:pick(st.roofs,rnd2);const o=put(B.house,d,s2,yaw,{c:pick(st.walls,rnd2)});
      if(st.roof==='flat')B.cap.push({p:d.clone().multiplyScalar(o.r+.015*s2),n:d,s:s2*2.1,yaw,c:pick(st.caps,rnd2)});
      else{put(st.roof==='gable'?B.gable:st.roof==='mansard'?B.mansard:B.roof,d,s2,yaw,{c:rc});if(st.roof!=='mansard'&&rnd2()<.4)put(B.chim,d,s2,yaw)}}}
  const nt=0;
  for(let k=0;k<nt;k++){const a=rnd2()*6.283,rr=Math.pow(rnd2(),1.4)*T.sp*.5;const d=offs(n0,Math.cos(a)*rr,Math.sin(a)*rr);if(!onLandTown(d)||avoided(d))continue;
    const center=1-rr/(T.sp*.5);const h=T.th[0]*(.6+.4*center)+rnd2()*T.th[1]*(.4+.6*center);const w=.8+rnd2()*.45;
    const o=put(B.tower,d,w,0,{h});const base=d.clone().multiplyScalar(o.r);
    B.collar.push({p:base.clone().addScaledVector(d,h),n:d,s:w});
    B.band.push({p:base.clone().addScaledVector(d,h*(.45+rnd2()*.25)),n:d,s:w});
    B.tip.push({p:base.clone().addScaledVector(d,h+.003*w),n:d,s:w*(1+rnd2()*.4)});glows.push(base.clone().addScaledVector(d,h+.03*w))}
  for(let k=0;k<(tight?0:Math.round((T.d+(big?1:0))*st.domes));k++){const d=offs(n0,(rnd2()-.5)*T.sp*.6,(rnd2()-.5)*T.sp*.6);if(onLandTown(d)&&!avoided(d))put(B.dome,d,.9+rnd2()*.6,0,{c:pick(domeCols,rnd2)})}
  centers.push({n:n0,r:T.sp*1.3})}
// Suelo de la ciudad: plazas y calles claras que siguen la curva del mundo y se funden con la hierba.
const paveTexCache=new Map();
function paveTex(P){const key=P.col+(P.big?'b':'s')+(P.g*3/P.R/2).toFixed(4);if(paveTexCache.has(key))return paveTexCache.get(key);
  const S=512,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');
  const rg=g.createRadialGradient(S/2,S/2,0,S/2,S/2,S/2);rg.addColorStop(0,P.col);rg.addColorStop(.62,P.col);rg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=rg;g.fillRect(0,0,S,S);
  g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,255,255,.55)';const step=P.g*3/(P.R*2)*S,w=Math.max(2,P.g/(P.R*2)*S*.75);
  if(P.big)for(let k=-12;k<=12;k++){const x=S/2+k*step;g.fillRect(x-w/2,0,w,S);g.fillRect(0,x-w/2,S,w)}
  g.fillStyle='rgba(120,100,80,.05)';for(let i=0;i<900;i++){g.fillRect(Math.random()*S,Math.random()*S,2,2)}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;paveTexCache.set(key,t);return t}
function pavePatch(P){const N=28,pos=[],uv=[],col=[],idx=[];const cy=Math.cos(P.yaw),sy=Math.sin(P.yaw);
  for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){const u=(i/N*2-1)*P.R,v=(j/N*2-1)*P.R;const d=offs(P.n0,u*cy-v*sy,u*sy+v*cy);const s=surf(d);const r=Math.max(s.r,WATER)+.0007;
    pos.push(d.x*r,d.y*r,d.z*r);uv.push(i/N,1-j/N);const land=s.r>WATER+.0004?1:0;col.push(1,1,1,land)}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+1,c=a+N+1,d=c+1;idx.push(a,c,b,b,c,d)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(col,4));g.setIndex(idx);g.computeVertexNormals();
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:paveTex(P),vertexColors:true,transparent:true,depthWrite:false,roughness:.95,polygonOffset:true,polygonOffsetFactor:-2}));m.receiveShadow=true;m.renderOrder=1;return m}
// Las ciudades se dibujan a escala TOWNK: casas más pequeñas y juntas, que no tapen el mapa.
// Sin casas ni edificios: cada lugar es su monumento (si lo tiene) rodeado de árboles verdes.
const SHOW_TOWN=false,SHOW_SIX=false;
const TOWNK=.62,kp=new THREE.Vector3();
function inst(geo,mat,arr,fn,parent=scene){if(!arr.length)return null;const im=new THREE.InstancedMesh(geo,mat,arr.length);im.castShadow=im.receiveShadow=true;const town=parent!==scene;
  arr.forEach((o,i)=>{qt.setFromUnitVectors(up,o.n);if(o.yaw){const y=new THREE.Quaternion().setFromAxisAngle(up,o.yaw);qt.multiply(y)}fn?fn(o):sc.set(o.s,o.s,o.s);
    let P=o.p;if(town){sc.multiplyScalar(TOWNK);const r0=o.r??Math.max(surf(o.n).r,WATER);kp.copy(o.n).normalize().multiplyScalar(r0+(o.p.length()-r0)*TOWNK);P=kp}m4.compose(P,qt,sc);im.setMatrixAt(i,m4);if(o.c)im.setColorAt(i,o.c)});parent.add(im);return im}
const hb=new THREE.BoxGeometry(.011,.015,.011);hb.translate(0,.0075,0);
const rf=new THREE.ConeGeometry(.0092,.016,4);rf.rotateY(Math.PI/4);rf.translate(0,.023,0);
const gable=(()=>{const sh=new THREE.Shape();sh.moveTo(-.0062,0);sh.lineTo(.0062,0);sh.lineTo(0,.0085);sh.closePath();const g=new THREE.ExtrudeGeometry(sh,{depth:.0118,bevelEnabled:false});g.translate(0,.015,-.0059);return g})();
const mansard=new THREE.CylinderGeometry(.0046,.0072,.0075,4);mansard.rotateY(Math.PI/4);mansard.translate(0,.0187,0);
const tw=new THREE.CylinderGeometry(.0028,.0046,1,10);tw.translate(0,.5,0);
const collarG=new THREE.CylinderGeometry(.0058,.0036,.005,10);collarG.translate(0,.0005,0);
const bandG=new THREE.TorusGeometry(.0046,.0011,6,14);bandG.rotateX(Math.PI/2);
const tipG=new THREE.ConeGeometry(.0042,.026,10);tipG.translate(0,.013,0);
const blk=new THREE.BoxGeometry(.0046,1,.0046);blk.translate(0,.5,0);const capG=new THREE.BoxGeometry(.0052,.0016,.0052);
const dm=new THREE.SphereGeometry(.0095,16,10,0,Math.PI*2,0,Math.PI/2);
// Fachadas con ventanas: una para casas (ventanas y puerta) y otra que se repite por plantas en los edificios altos.
function facadeTex(kind){const c=document.createElement('canvas');const S=128;c.width=S;c.height=S;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,S,S);
  const win=(x,y,w,h)=>{g.fillStyle='#e4dccb';g.fillRect(x-3,y-3,w+6,h+6);g.fillStyle='#7d8fb8';g.fillRect(x,y,w,h);g.fillStyle='rgba(255,255,255,.55)';g.fillRect(x,y,w*.35,h);g.fillStyle='#e4dccb';g.fillRect(x+w/2-1.5,y,3,h);g.fillRect(x,y+h*.45,w,3)};
  if(kind==='house'){win(22,30,24,28);win(82,30,24,28);g.fillStyle='#b98c6a';g.beginPath();g.roundRect(50,76,28,52,[14,14,0,0]);g.fill();g.fillStyle='#e6c068';g.beginPath();g.arc(72,104,2.4,0,7);g.fill();
    g.fillStyle='rgba(0,0,0,.06)';g.fillRect(0,122,S,6)}
  else{g.fillStyle='rgba(0,0,0,.05)';g.fillRect(0,0,S,6);for(let i=0;i<3;i++)win(18+i*36+8,30,20,62);g.fillStyle='#fff';g.fillRect(0,0,10,S)}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(kind!=='house'){t.wrapS=t.wrapT=THREE.RepeatWrapping}return t}
const plainTop=(geo,u,v)=>{const uv=geo.attributes.uv;for(const f of [2,3])for(let k=0;k<4;k++)uv.setXY(f*4+k,u,v);uv.needsUpdate=true};
plainTop(hb,.04,.96);plainTop(blk,.03,.5);
const houseMat=soft('#ffffff',{map:facadeTex('house')}),roofMat=soft('#ffffff',{roughness:.7}),domeMat=soft('#ffffff',{roughness:.4,metalness:.2});
const blockMat=soft('#ffffff',{map:facadeTex('block'),roughness:.6});blockMat.customProgramCacheKey=()=>'blk';
blockMat.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n#ifdef USE_INSTANCING\n vMapUv.y *= length(instanceMatrix[1].xyz)*260.0;\n#endif')};
// torres élficas: cilindro con ventanas en arco, alero dorado y tejado de aguja curvado
const rtG=new THREE.CylinderGeometry(.0052,.0058,1,16,1,true);rtG.translate(0,.5,0);
const rtMat=soft('#ffffff',{map:facadeTex('block'),roughness:.6,side:THREE.DoubleSide});rtMat.customProgramCacheKey=()=>'rt';
rtMat.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n#ifdef USE_INSTANCING\n vMapUv.y *= length(instanceMatrix[1].xyz)*260.0; vMapUv.x*=3.0;\n#endif')};
const rrG=new THREE.LatheGeometry([[.0078,0],[.0066,.003],[.0046,.008],[.0026,.014],[.001,.019],[0,.021]].map(([a,b])=>new THREE.Vector2(a,b)),16);
const rbG=new THREE.TorusGeometry(.0059,.0007,6,20);rbG.rotateX(Math.PI/2);
const TILE=['#7fc0d8','#9fd6a8','#f5c6d4','#f6dd9b','#8fb3e6','#e98f7a'].map(c=>new THREE.Color(c));
// chimeneas de trencadís (Gaudí) y depósitos de agua de Nueva York
const trencG=(()=>{const g=new THREE.LatheGeometry([[.0012,0],[.0014,.002],[.001,.0035],[.0016,.0045],[.0006,.006],[0,.0065]].map(([a,b])=>new THREE.Vector2(a,b)),10);return g})();
const wtG=(()=>{const legs=[];for(const [x,z] of [[.0016,.0016],[-.0016,.0016],[.0016,-.0016],[-.0016,-.0016]]){const l=new THREE.CylinderGeometry(.00025,.00025,.003,4);l.translate(x,.0015,z);legs.push(l)}
  const tk=new THREE.CylinderGeometry(.0022,.0022,.004,12);tk.translate(0,.005,0);const rf=new THREE.ConeGeometry(.0024,.002,12);rf.translate(0,.008,0);
  const all=[...legs,tk,rf].map(g=>{g.deleteAttribute('uv');return g});return mergeGeometries(all)})();
const balcG=new THREE.BoxGeometry(.0053,.00045,.0053);balcG.translate(0,0,0);const balcMat=soft('#3d3a4a',{roughness:.5,metalness:.4});
const chimG=new THREE.BoxGeometry(.0018,.006,.0018);chimG.translate(.0032,.022,.002);
const chimMat=soft('#c9a58a');
const PAVE={elf:'#efe4cf',med:'#ecdcc0',north:'#d9d2c6',paris:'#e6dcc8',modern:'#d6dbe0',asia:'#e2dccf',desert:'#ead6ae'};
const tipMat=new THREE.PointsMaterial({map:GLOW,size:.026,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.8});
function tierFor(p){const n=ll2v(p.lat,p.lon).normalize();let best=0;for(const [la,lo,t] of CITIES){if(ll2v(la,lo).normalize().distanceTo(n)<.02)best=Math.max(best,t)}return best}
function setFor(p){const n=ll2v(p.lat,p.lon).normalize();let best=null,bd=1e9;for(const S of SETS){const d=ll2v(S.lat,S.lon).normalize().distanceTo(n);if(d<S.r&&d<bd){bd=d;best=S}}return best}
const lmBox=new THREE.Box3(),lmSize=new THREE.Vector3();
// Caja solo de las piezas sólidas (sin los halos de luz), para que las casas se peguen de verdad al monumento
function solidBox(g,box){box.makeEmpty();g.updateMatrixWorld(true);g.traverse(o=>{if(o.isMesh){o.geometry.computeBoundingBox();const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);box.union(b)}});return box}
// Las paredes que tocan el suelo se alargan hacia abajo: así en terreno con pendiente no se ve el hueco bajo el edificio
const _mi=new THREE.Matrix4(),_mr=new THREE.Matrix4(),_v=new THREE.Vector3(),_bb=new THREE.Box3();
function sinkBase(g){g.updateMatrixWorld(true);solidBox(g,_bb);const y0=_bb.min.y,h=_bb.max.y-y0,cut=y0+Math.max(.0008,h*.02),drop=Math.max(.02,h*.15);
  const gi=new THREE.Matrix4().copy(g.matrixWorld).invert();
  g.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;_mr.multiplyMatrices(gi,o.matrixWorld);_mi.copy(_mr).invert();
    const pa=o.geometry.attributes.position;let hit=false;for(let i=0;i<pa.count;i++){_v.fromBufferAttribute(pa,i).applyMatrix4(_mr);if(_v.y<cut){hit=true;break}}if(!hit)return;
    o.geometry=o.geometry.clone();const q=o.geometry.attributes.position;
    for(let i=0;i<q.count;i++){_v.fromBufferAttribute(q,i).applyMatrix4(_mr);if(_v.y<cut){_v.y-=drop;_v.applyMatrix4(_mi);q.setXYZ(i,_v.x,_v.y,_v.z)}}
    q.needsUpdate=true;o.geometry.computeBoundingBox();o.geometry.computeBoundingSphere()})}
function monFor(p,S){return S.items.find(it=>it[0]===p.mon)||S.items[0]}
function layoutSet(S,p){const c=ll2v(S.lat,S.lon).normalize();const r=mulb(hash(S.city));const placed=[];
  for(const [key,name] of [monFor(p,S)]){const g=HEROES.has(key)?buildHero(key,THREE):elvenBase(key,buildLandmark(key,THREE),THREE);g.scale.multiplyScalar(.72);sinkBase(g);solidBox(g,lmBox);lmBox.getSize(lmSize);const fr=Math.max(lmSize.x,lmSize.z)/2+.004;
    let pos=null;
    // el monumento principal busca tierra firme: si su planta pisa el mar, se mueve tierra adentro lo justo
    if(!placed.length){const dry=(x,y)=>{for(let k=0;k<=12;k++){const a=k/12*6.283,rr=k?fr*1.1:0;if(surf(offs(c,x+Math.cos(a)*rr,y+Math.sin(a)*rr)).L<.55)return false}return true};
      if(dry(0,0))pos={x:0,y:0};else for(let ring=1;ring<=30&&!pos;ring++){const rad=ring*.0025;for(let t=0;t<16;t++){const a=t/16*6.283;if(dry(Math.cos(a)*rad,Math.sin(a)*rad)){pos={x:Math.cos(a)*rad,y:Math.sin(a)*rad};break}}}
      if(!pos)pos={x:0,y:0}}
    else for(let ring=1;ring<40&&!pos;ring++){const rad=ring*.008;const a0=r()*6.283;for(let t=0;t<12;t++){const a=a0+t/12*6.283;const x=Math.cos(a)*rad,y=Math.sin(a)*rad;
      if(placed.every(q=>Math.hypot(q.x-x,q.y-y)>q.fr+fr)){pos={x,y};break}}}
    placed.push({key,name,g,fr,x:pos.x,y:pos.y,n:offs(c,pos.x,pos.y)})}
  return placed}
const placeVis=new Map();let revealReady=false;
// Espacio libre alrededor de un lugar: si hay otro cerca (Londres y París), la ciudad y sus monumentos se encogen para no invadirse.
function roomFor(p){const n=ll2v(p.lat,p.lon).normalize();let d=1e9;for(const q of places){if(q.id===p.id)continue;const e=ll2v(q.lat,q.lon).normalize().distanceTo(n);if(e>.004)d=Math.min(d,e)}return Math.min(.2,d*.55)}
const placeKey=p=>p.id+':'+(+p.lat).toFixed(3)+','+(+p.lon).toFixed(3)+':'+roomFor(p).toFixed(3)+':'+(p.mon||'');
function disposeTree(o){o.traverse(c=>{if(c.isInstancedMesh)c.dispose();if(c.geometry&&!c.isInstancedMesh)c.geometry.dispose()})}
function buildPlace(p){
  const n=ll2v(p.lat,p.lon).normalize(),c=n.clone().multiplyScalar(surf(n).r),q=new THREE.Quaternion().setFromUnitVectors(up,n),qi=q.clone().invert();
  const outer=new THREE.Group();outer.position.copy(c);outer.quaternion.copy(q);const inner=new THREE.Group();inner.quaternion.copy(qi);inner.position.copy(c.clone().negate().applyQuaternion(qi));outer.add(inner);
  B={balc:[],trenc:[],wt:[],rt:[],rr:[],rb:[],house:[],roof:[],gable:[],mansard:[],block:[],cap:[],tower:[],collar:[],band:[],tip:[],dome:[],chim:[]};pave=null;glows=[];const before=centers.length;const tier=tierFor(p);rnd2=mulb(hash(p.id+'town'));
  const room=roomFor(p);const S=setFor(p),lms=S?layoutSet(S,p):[];
  if(lms.length){const ext=Math.max(...lms.map(l=>Math.hypot(l.x,l.y)+l.fr));const f=Math.max(.6,Math.min(1,(room-.008)/ext));
    if(f<1){const c0=ll2v(S.lat,S.lon).normalize();for(const l of lms){l.x*=f;l.y*=f;l.fr*=f;l.g.scale.multiplyScalar(f);l.n=offs(c0,l.x,l.y)}}}
  townMaxSp=Math.max(.03,room,lms.length?Math.max(...lms.map(l=>Math.hypot(l.x,l.y)+l.fr))+.025:0);townAvoid=lms.length?lms:null;townSty=(S&&STY[CITY_STY[S.city]])||STY[SCC[p.cc]]||STY.elf;townMonH=lms.length?Math.max(...lms.map(l=>{lmBox.setFromObject(l.g);lmBox.getSize(lmSize);return lmSize.y})):1;townMinSp=lms.length?Math.max(...lms.map(l=>Math.hypot(l.x,l.y)+l.fr))+.016:0;  const stHere=townSty;town(n,tier);if(!SHOW_TOWN){for(const k in B)B[k]=[];pave=null;glows.length=0;centers.length=before;
    // seis casas y edificios de la zona alrededor del monumento, y nada más
    const ext0=lms.length?Math.max(...lms.map(l=>Math.hypot(l.x,l.y)+l.fr-.004)):0,rad=ext0*.92+.0042,rq=mulb(hash(p.id+'h')),a0=rq()*6.28,rc0=pick(stHere.roofs,rq);
    // seis piezas distintas: casas de varios tamaños, edificios de alturas distintas y una torre redonda
    const kinds=['house','block','house','tall','tower','wide'];for(let i=kinds.length-1;i>0;i--){const j=Math.floor(rq()*(i+1));[kinds[i],kinds[j]]=[kinds[j],kinds[i]]}
    const walls=[...stHere.walls].sort(()=>rq()-.5),roofs=stHere.roofs;
    for(let i=0;i<(SHOW_SIX?6:0);i++){const a=a0+i/6*Math.PI*2+(rq()-.5)*.35,rr2=rad+(rq()-.5)*.0016,d=offs(n,Math.cos(a)*rr2,Math.sin(a)*rr2);if(surf(d).r<WATER+.0012)continue;
      const yaw=-a+Math.PI/2+(rq()-.5)*.3,wc=walls[i%walls.length].clone().offsetHSL((rq()-.5)*.04,0,(rq()-.5)*.05),rc=roofs[Math.floor(rq()*roofs.length)].clone().offsetHSL(0,0,(rq()-.5)*.06),k=kinds[i];
      const roofPut=(s2,top)=>{if(stHere.roof==='flat')B.cap.push({p:d.clone().multiplyScalar(top),n:d,s:s2*2.2,yaw,c:pick(stHere.caps,rq)});else(stHere.roof==='gable'?B.gable:stHere.roof==='mansard'?B.mansard:B.roof).push({p:d.clone().multiplyScalar(top-.015*s2),n:d,s:s2,yaw,c:rc})};
      if(k==='house'){const s2=.8+rq()*.35,o=put(B.house,d,s2,yaw,{c:wc});roofPut(s2,o.r+.015*s2);if(stHere.roof!=='flat'&&rq()<.6)B.chim.push({p:d.clone().multiplyScalar(o.r),n:d,s:s2,yaw})}
      else if(k==='tower'&&!stHere.noSpire){const s2=.85+rq()*.25,h=(.022+rq()*.01)*s2;const o=put(B.rt,d,s2,rq()*6.3,{h,c:wc});const top=d.clone().multiplyScalar(o.r+h);B.rb.push({p:top,n:d,s:s2});B.rr.push({p:top,n:d,s:s2,yaw:0,c:rc})}
      else{const s2=(k==='tall'?.72:k==='wide'?1.18:.95)+rq()*.12,floors=k==='tall'?4+Math.round(rq()*2):k==='wide'?2+Math.round(rq()):3+Math.round(rq()*2),h=floors*.0045;
        const o=put(B.block,d,s2*2.3,yaw,{h,c:wc});roofOn(d,o.r,h,s2,yaw,stHere,rc,floors)}}}
  townAvoid=null;townMinSp=0;townMaxSp=1;townSty=STY.elf;const myCenters=centers.splice(before);
  inst(rtG,rtMat,B.rt,o=>sc.set(o.s,o.h,o.s),inner);inst(rrG,roofMat,B.rr,null,inner);inst(rbG,goldMat,B.rb,null,inner);
  inst(hb,houseMat,B.house,null,inner);inst(rf,roofMat,B.roof,null,inner);inst(gable,roofMat,B.gable,null,inner);inst(mansard,roofMat,B.mansard,null,inner);inst(blk,blockMat,B.block,o=>sc.set(o.s,o.h,o.s),inner);inst(chimG,chimMat,B.chim,null,inner);inst(balcG,balcMat,B.balc,null,inner);inst(trencG,soft('#ffffff',{roughness:.3,metalness:.15}),B.trenc,null,inner);inst(wtG,soft('#b48d69'),B.wt,null,inner);inst(capG,roofMat,B.cap,null,inner);inst(tw,spireMat,B.tower,o=>sc.set(o.s,o.h,o.s),inner);inst(collarG,spireMat,B.collar,null,inner);inst(bandG,goldMat,B.band,null,inner);inst(tipG,goldMat,B.tip,null,inner);inst(dm,domeMat,B.dome,null,inner);
  if(pave)inner.add(pavePatch(pave));
  if(glows.length)inner.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(glows),tipMat));
  let target=Math.min(TIER[tier].sp,room)*1.8+.05;
  for(const l of lms){const lg=l.g;lg.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}});let gr=Math.max(surf(l.n).r,WATER);for(let k=0;k<12;k++){const a=k/12*6.283;gr=Math.min(gr,Math.max(surf(offs(l.n,Math.cos(a)*l.fr*.8,Math.sin(a)*l.fr*.8)).r,WATER))}lg.position.copy(l.n.clone().multiplyScalar(gr-.0004));lg.quaternion.setFromUnitVectors(up,l.n);lg.rotateY(hash(l.key)%628/100);inner.add(lg)}
  if(lms.length){const ext=Math.max(...lms.map(l=>Math.hypot(l.x,l.y)+l.fr));target=Math.max(target,ext*1.5+.04)}
  // Lo que se desbloquea es solo la ciudad: verde y niebla abierta justo alrededor, no media Europa.
  const townR=lms.length?Math.max(...lms.map(l=>Math.hypot(l.x,l.y)+l.fr))+.004:.008;const litR=Math.min(townR+.004,.022,Math.max(.01,room*.6));target=Math.min(target,litR*1.25+.012);
  for(const l of lms)l.g.traverse(o=>{if(o.isMesh)o.userData.pid=p.id});
  myCenters.push({n,r:Math.max(.038,litR*2)});// sin árboles grandes del bosque encima del lugar
  // un bosquecillo alegre alrededor del monumento (o del lugar, si no tiene)
  if(!SHOW_TOWN){const rr=mulb(hash(p.id+'g')),gR=[],gB=[],gC=[];const r0=(lms.length?townR:.002)+.002,r1=Math.max(r0+.004,litR*1.2);const N=Math.round(14+r1*500);
    for(let i=0;i<N;i++){const a=rr()*6.283,rad=r0+Math.sqrt(rr())*(r1-r0);const d=offs(n,Math.cos(a)*rad,Math.sin(a)*rad);if(surf(d).r<WATER+.0012)continue;
      const k=rr(),s2=.6+rr()*.35;const o={p:d.clone().multiplyScalar(surf(d).r),n:d,s:s2,yaw:rr()*6.28,c:pick(crownCols,rr).clone()};(k<.6?gR:k<.85?gB:gC).push(o)}
    const silver=soft('#f1edf8',{roughness:.35,metalness:.35});inst(eTrunk,silver,gR,null,inner);inst(eCrown,leaf(),gR,null,inner);inst(eTrunk,silver,gC,null,inner);inst(eWillow,leaf(),gC,null,inner);inst(bushG,leaf(),gB,null,inner)}
  // chispas de luz que suben despacio sobre la ciudad
  const MN=26,mb=[],mpos=new Float32Array(MN*3);const rr=mulb(hash(p.id+'m'));
  for(let i=0;i<MN;i++){const a=rr()*6.283,rad=Math.sqrt(rr())*Math.min(target*.8,.07);const d=offs(n,Math.cos(a)*rad,Math.sin(a)*rad);mb.push({b:d.clone().multiplyScalar(Math.max(surf(d).r,WATER)),d,h:rr()*.06,sp:.004+rr()*.008})}
  const mg2=new THREE.BufferGeometry();mg2.setAttribute('position',new THREE.BufferAttribute(mpos,3));
  const sparks=new THREE.Points(mg2,new THREE.PointsMaterial({map:GLOW,size:.008,color:'#ffe6a8',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.9}));sparks.frustumCulled=false;inner.add(sparks);
  return{outer,n,c,litR,key:placeKey(p),centers:myCenters,hole:{dir:n,r:0,target},born:0,burst:false,set:S,lms,sparks:{pts:sparks,mb}}}
function stepSparks(dt){for(const v of placeVis.values()){if(!v.outer.visible||!v.sparks)continue;const {pts,mb}=v.sparks;const a=pts.geometry.attributes.position;
  for(let i=0;i<mb.length;i++){const m=mb[i];m.h+=m.sp*dt;if(m.h>.07)m.h=0;a.setXYZ(i,m.b.x+m.d.x*m.h,m.b.y+m.d.y*m.h,m.b.z+m.d.z*m.h)}a.needsUpdate=true}}
function syncPlaces(){const now=performance.now();
  for(const [id,v] of placeVis){const p=places.find(x=>x.id===id);if(!p||placeKey(p)!==v.key){scene.remove(v.outer);disposeTree(v.outer);placeVis.delete(id)}}
  let i=0;for(const p of places){if(placeVis.has(p.id))continue;const v=buildPlace(p);scene.add(v.outer);placeVis.set(p.id,v);
    if(revealReady&&!reduce){v.born=now+900+(i++)*350;v.outer.visible=false}else{v.born=-1;v.hole.r=v.hole.target;v.burst=true}}
  centers=[...placeVis.values()].flatMap(v=>v.centers);if(closeMode)centers.push(closeMode.clear);clearTrees();relight(revealReady)}
function replayReveal(stagger=420,delay=700){const now=performance.now();let i=0;for(const v of placeVis.values()){v.born=now+delay+(i++)*stagger;v.hole.r=0;v.burst=false;v.outer.visible=false}
  for(const [arr,im] of treeMeshes){arr.forEach((o,j)=>{o.k=0;o.anim=0;im.setColorAt(j,o.cd)});im.instanceColor.needsUpdate=true}relight(true,delay+1200)}
// burst + ring effect
const bursts=[];const ringGeo=new THREE.RingGeometry(.82,1,64);
function spawnBurst(v){const N=80,pos=new Float32Array(N*3),vel=[];for(let i=0;i<N;i++){const a=rnd()*6.283,u=rnd();const t=basis(v.n);const dir=v.n.clone().multiplyScalar(.6+u*1.2).addScaledVector(t[0],Math.cos(a)*(.4+rnd()*.6)).addScaledVector(t[1],Math.sin(a)*(.4+rnd()*.6));vel.push(dir.multiplyScalar(.09+rnd()*.12));pos.set([v.c.x,v.c.y,v.c.z],i*3)}
  const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const pts=new THREE.Points(gg,new THREE.PointsMaterial({map:GLOW,size:.04,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,color:'#ffe9b8'}));pts.renderOrder=3;
  const ring=new THREE.Mesh(ringGeo,new THREE.MeshBasicMaterial({color:'#f6dc9a',transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));
  ring.position.copy(v.n.clone().multiplyScalar(v.c.length()+.004));ring.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),v.n);ring.renderOrder=3;
  scene.add(pts,ring);bursts.push({pts,ring,vel,t0:performance.now(),n:v.n})}
function stepEffects(now,dt){
  for(const v of placeVis.values()){
    if(closeMode&&closeMode.v&&v!==closeMode.v){v.outer.visible=false;continue}
    if(v.born<0){v.outer.visible=true;v.outer.scale.set(1,1,1);continue}
    const k=(now-v.born)/1300;if(k<0){v.outer.visible=false;continue}v.outer.visible=true;
    if(!v.burst){v.burst=true;spawnBurst(v)}
    const e=Math.min(1,k),back=1+2.2*Math.pow(e-1,3)+1.2*Math.pow(e-1,2);v.outer.scale.set(.6+.4*e,Math.max(.001,back),.6+.4*e);if(k>=1)v.born=-1;
    v.hole.r+=(v.hole.target-v.hole.r)*Math.min(1,dt*1.6)}
  for(let i=bursts.length-1;i>=0;i--){const b=bursts[i],a=(now-b.t0)/1800;const P=b.pts.geometry.attributes.position;
    for(let j=0;j<b.vel.length;j++){P.setXYZ(j,P.getX(j)+b.vel[j].x*dt,P.getY(j)+b.vel[j].y*dt,P.getZ(j)+b.vel[j].z*dt);b.vel[j].multiplyScalar(1-dt*1.2)}P.needsUpdate=true;
    b.pts.material.opacity=Math.max(0,1-a);const rs=.01+a*.3;b.ring.scale.set(rs,rs,rs);b.ring.material.opacity=Math.max(0,.9*(1-a));
    if(a>=1){scene.remove(b.pts,b.ring);b.pts.geometry.dispose();b.pts.material.dispose();b.ring.material.dispose();bursts.splice(i,1)}}
  fog.setHoles([...placeVis.values()].map(v=>v.hole))}

// trees: round puffy crowns built from several spheres, shaded darker underneath

function puff(parts,hi){const gs=parts.map(([r,x,y,z])=>{const g=hi?new THREE.SphereGeometry(r,22,16):new THREE.IcosahedronGeometry(r,2);g.translate(x,y,z);return g});let g=mergeGeometries(gs);g.deleteAttribute('uv');g=mergeVertices(g);
  const p=g.attributes.position,c=new Float32Array(p.count*3);let y0=1e9,y1=-1e9;for(let i=0;i<p.count;i++){y0=Math.min(y0,p.getY(i));y1=Math.max(y1,p.getY(i))}
  for(let i=0;i<p.count;i++){const t=(p.getY(i)-y0)/(y1-y0);const k=.72+.38*t;c.set([k,k,k],i*3)}g.setAttribute('color',new THREE.BufferAttribute(c,3));g.computeVertexNormals();return g}
const trunk=new THREE.CylinderGeometry(.0022,.0038,.026,6);trunk.translate(0,.013,0);
// árbol élfico de detalle para los bosquecillos de cada lugar: tronco plateado esbelto y copa en capas, sin facetas
const eTrunk=(()=>{const g=new THREE.LatheGeometry([[.0024,0],[.0016,.006],[.0012,.018],[.0011,.03],[0,.031]].map(([a,b])=>new THREE.Vector2(a,b)),12);return g})();
const eCrown=(()=>{const g=puff([[.0085,0,.03,0],[.0074,.0062,.0265,.002],[.0072,-.0058,.0268,-.002],[.0068,.002,.027,.0062],[.0066,-.002,.0275,-.006],[.0064,0,.0375,0],[.0046,0,.0445,0]],true);g.scale(1,.9,1);return g})();
const eWillow=(()=>{const g=puff([[.0072,0,.033,0],[.005,.0062,.027,0],[.005,-.0062,.027,0],[.005,0,.027,.0062],[.005,0,.027,-.0062],[.0036,.0075,.02,.002],[.0036,-.0075,.02,-.002],[.0036,.002,.02,.0075],[.0036,-.002,.02,-.0075]],true);return g})();
const crown=puff([[.0115,0,.033,0],[.0085,.0078,.028,.002],[.0085,-.0072,.029,-.003],[.008,.001,.03,.0078],[.0078,-.002,.042,-.001]]);
const bushG=puff([[.0075,0,.006,0],[.006,.0065,.004,.002],[.0058,-.006,.0045,-.002]]);
const cyp=puff([[.0068,0,.018,0],[.006,0,.028,0],[.0048,0,.037,0],[.0032,0,.044,0]]);
const pineG=new THREE.ConeGeometry(.009,.03,7);pineG.translate(0,.017,0);
const crownCols=['#6fd68f','#5cc97e','#8ee39a','#4fbf78','#a8ec8f','#7ade9c','#94e6a8','#c4f08f','#ffbfd3','#ffe08a'].map(c=>new THREE.Color(c));
const cypCols=['#5fae7f','#6cbc8a','#4fa274','#86c99b'].map(c=>new THREE.Color(c)),pineCols=['#6fb48a','#e3edf1','#8cc7a0'].map(c=>new THREE.Color(c)),bushCols=['#8ad8a0','#a8e2a8','#f5c6d4','#f6dd9b'].map(c=>new THREE.Color(c));
const TR={round:[],bush:[],cyp:[],pine:[],mall:[]};
const mallCols=['#f6e6a8','#efe3ff','#d8f0e0','#f8d9e6','#fff4d6'].map(c=>new THREE.Color(c));
const plant=(arr,lp,cols,smin,svar)=>{const d=offs(lp.n,(rnd()-.5)*.022,(rnd()-.5)*.022);if(!onLand(d))return;arr.push({p:d.clone().multiplyScalar(surf(d).r),n:d,s:smin+rnd()*svar,yaw:rnd()*6.3,c:pick(cols)})};
for(const lp of landPts){const {lat,lon,e}=lp.s;if(e<.66)continue;const des=isDesert(lat,lon);if(des&&rnd()<.96)continue;
  const cold=lat>58||lat<-48;
  if(cold){if(rnd()<.6)plant(TR.pine,lp,pineCols,.6,.6);if(rnd()<.3)plant(TR.pine,lp,pineCols,.5,.5);continue}
  if(!des&&Math.abs(lat)<56&&rnd()<.16)plant(TR.mall,lp,mallCols,.8,.6);
  if(rnd()<.75)plant(TR.round,lp,crownCols,.7,.7);if(rnd()<.5)plant(TR.round,lp,crownCols,.55,.6);
  if(rnd()<.4)plant(TR.bush,lp,bushCols,.7,.8);if(rnd()<.14)plant(TR.cyp,lp,cypCols,.8,.6)}
const leaf=()=>new THREE.MeshStandardMaterial({color:'#ffffff',vertexColors:true,roughness:.9});
// Bosque tenebroso hasta que lo visitáis: cada árbol guarda su color vivo y uno oscuro, y florece cuando hay un lugar cerca.
const DARK=['#2f3c52','#33445a','#3b3557','#2a3d44','#40395c','#2d3a4c'].map(c=>new THREE.Color(c));
for(const arr of Object.values(TR))for(const o of arr){o.cl=o.c;o.cd=pick(DARK).clone().lerp(o.c,.12);o.c=o.cd;o.k=0}
// mallorn: árbol élfico alto de tronco plateado y copa dorada
const mTrunk=new THREE.CylinderGeometry(.0013,.0024,.05,8);mTrunk.translate(0,.025,0);
const mCrown=(()=>{const g=puff([[.012,0,.052,0],[.0095,.0085,.047,.003],[.0095,-.0085,.048,-.003],[.009,.002,.049,.009],[.0085,-.002,.05,-.009],[.0075,0,.062,0]]);g.scale(1,.72,1);g.translate(0,.012,0);return g})();
const treeSets=[[inst(trunk,soft('#efe4d2'),TR.round),TR.round],[inst(mTrunk,soft('#ece8f4',{roughness:.4,metalness:.3}),TR.mall),TR.mall],[inst(mCrown,leaf(),TR.mall),TR.mall],[inst(crown,leaf(),TR.round),TR.round],[inst(bushG,leaf(),TR.bush),TR.bush],[inst(cyp,leaf(),TR.cyp),TR.cyp],[inst(pineG,soft('#ffffff'),TR.pine),TR.pine]];
const zero=new THREE.Matrix4().makeScale(0,0,0);
{const w=new THREE.Color('#ffffff');for(const k of [0,1]){const [t,arr]=treeSets[k];if(t){for(let i=0;i<arr.length;i++)t.setColorAt(i,w);t.instanceColor.needsUpdate=true}}}
const treeMeshes=new Map();treeSets.slice(2).forEach(([im,arr])=>{if(im)treeMeshes.set(arr,im)});
let bloomAnim=[];const tc0=new THREE.Color();
function relight(animate,origin){const lights=[...placeVis.values()].map(v=>({n:v.n,r:v.litR}));updLitUniforms();const now=performance.now();bloomAnim=bloomAnim.filter(a=>false);
  for(const [arr,im] of treeMeshes){let ch=false;arr.forEach((o,i)=>{let best=1e9,lit=false;for(const L of lights){const d=L.n.distanceTo(o.n);if(d<L.r){lit=true;best=Math.min(best,d)}}
    const to=lit?1:0;if(o.k===to&&!o.anim)return;
    if(!animate||reduce){o.k=to;o.anim=0;tc0.copy(o.cd).lerp(o.cl,to);im.setColorAt(i,tc0);ch=true;return}
    o.anim=1;bloomAnim.push({o,i,im,from:o.k,to,t0:now+(origin?origin:900)+best*9000})});
    if(ch)im.instanceColor.needsUpdate=true}}
function stepBloom(now){if(!bloomAnim.length)return;const dirty=new Set();bloomAnim=bloomAnim.filter(a=>{const k=(now-a.t0)/700;if(k<0)return true;const e=Math.min(1,k);const v=a.from+(a.to-a.from)*e*e*(3-2*e);
  tc0.copy(a.o.cd).lerp(a.o.cl,v);a.im.setColorAt(a.i,tc0);dirty.add(a.im);if(e>=1){a.o.k=a.to;a.o.anim=0;return false}return true});for(const im of dirty)im.instanceColor.needsUpdate=true}
function clearTrees(){treeSets.forEach(([im,arr],si)=>{if(!im)return;const key='hid'+si;let ch=false;arr.forEach((o,i)=>{const hide=centers.some(c=>c.n.distanceTo(o.n)<c.r*.95);if(hide===!!o[key])return;o[key]=hide;ch=true;
    if(hide)im.setMatrixAt(i,zero);else{qt.setFromUnitVectors(up,o.n);if(o.yaw)qt.multiply(new THREE.Quaternion().setFromAxisAngle(up,o.yaw));sc.set(o.s,o.s,o.s);m4.compose(o.p,qt,sc);im.setMatrixAt(i,m4)}});
  if(ch)im.instanceMatrix.needsUpdate=true})}

/* ---------- sky things ---------- */
const spin=[];
const cloudMat=new THREE.MeshStandardMaterial({color:'#fbf8ff',roughness:1,transparent:true,opacity:.88});const clouds=new THREE.Group();
for(let i=0;i<9;i++){const g=new THREE.Group();const n=3+Math.floor(rnd()*3);
  for(let j=0;j<n;j++){const m=new THREE.Mesh(new THREE.SphereGeometry(.03+rnd()*.03,14,10),cloudMat);m.position.set((j-n/2)*.042,rnd()*.02,(rnd()-.5)*.03);m.scale.y=.75;g.add(m)}
  g.position.copy(ll2v(rnd()*130-65,rnd()*360,1.22+rnd()*.15));g.lookAt(0,0,0);clouds.add(g)}
scene.add(clouds);spin.push([clouds,.02]);
const moons=new THREE.Group();
const moon=new THREE.Mesh(new THREE.SphereGeometry(.14,32,24),new THREE.MeshStandardMaterial({color:'#f5f0ff',emissive:'#8f7fc2',emissiveIntensity:.35,roughness:.9}));moon.position.set(2.5,.7,-.6);
const moon2=new THREE.Mesh(new THREE.SphereGeometry(.06,24,16),new THREE.MeshStandardMaterial({color:'#f4c6d6',emissive:'#9a5a7a',emissiveIntensity:.3,roughness:.9}));moon2.position.set(-2.2,-.5,1.1);
moons.add(moon,moon2);moons.rotation.z=.2;scene.add(moons);spin.push([moons,.03]);
// motes (fireflies)
const mg=new THREE.BufferGeometry(),mp=[];for(let i=0;i<260;i++){const d=ll2v(Math.asin(rnd()*2-1)/D,rnd()*360,1.06+rnd()*.5);mp.push(d.x,d.y,d.z)}
mg.setAttribute('position',new THREE.Float32BufferAttribute(mp,3));
const motes=new THREE.Points(mg,new THREE.PointsMaterial({map:GLOW,size:.035,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.85}));scene.add(motes);spin.push([motes,-.035]);
const sg=new THREE.BufferGeometry(),sp=[];for(let i=0;i<500;i++){const d=ll2v(Math.asin(rnd()*2-1)/D,rnd()*360,40+rnd()*20);sp.push(d.x,d.y,d.z)}
sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));scene.add(new THREE.Points(sg,new THREE.PointsMaterial({color:'#f3ecff',size:1.6,sizeAttenuation:false,transparent:true,opacity:.7})));
// swan boats
const hull=new THREE.SphereGeometry(.011,12,8);hull.scale(1.9,.55,1);hull.translate(0,.002,0);const sail=new THREE.ConeGeometry(.009,.03,3);sail.translate(0,.019,0);
const neck=new THREE.TorusGeometry(.007,.0016,5,10,Math.PI*1.2);neck.translate(.018,.008,0);
const seaPts=[];for(let i=0;i<4000&&seaPts.length<8;i++){const lat=rnd()*100-50,lon=rnd()*360-180;const L=landAt(lat,lon);if(L<.05)seaPts.push(ll2v(lat,lon,1).normalize())}
for(const n of seaPts){const g=new THREE.Group();g.position.copy(n.clone().multiplyScalar(WATER));g.quaternion.setFromUnitVectors(up,n);g.rotateY(rnd()*6);
  g.add(new THREE.Mesh(hull,soft('#fbf8f2')),new THREE.Mesh(sail,soft('#efe3ff')),new THREE.Mesh(neck,goldMat));scene.add(g)}

/* ---------- frames ---------- */
const PAL=[['#f6dd9b','#b68b38'],['#d6c6f2','#7a64b4'],['#b8e6c4','#4f9a72'],['#f5c6d4','#b9637f'],['#b4ddea','#4b8db0'],['#f8f2e6','#c39a4e'],['#f2c3ae','#b06446'],['#cfe6b0','#6f8f3c']];
const SHAPES=['ogive','arch','oval','scallop','hex','rect'],PATTS=['dots','stripes','checker','sparkle','leaves','waves','runes'];
// Marcos nuevos (solo para los que se cambian a partir de ahora, así los de siempre no se mueven)
const PAL2=[...PAL,['#2c2850','#e6c068'],['#fbe3ea','#c9798f'],['#e9e4f7','#8a7cc0'],['#f7efe1','#9c7b4f'],['#cfe3f2','#5d7fa6'],['#1f1d24','#f3c9d6']];
const SHAPES2=[...SHAPES,'heart','heart','circle','stamp','pill','octagon','cloud'],PATTS2=[...PATTS,'hearts','gingham','flowers','moons','scales','plus','confetti'];
function shapePath(g,k,x,y,w,h){const cx=x+w/2,cy=y+h/2;
  if(k==='rect')g.roundRect(x,y,w,h,Math.min(w,h)*.08);
  else if(k==='arch'){g.moveTo(x,y+h);g.lineTo(x,y+w/2);g.arc(cx,y+w/2,w/2,Math.PI,0);g.lineTo(x+w,y+h);g.closePath()}
  else if(k==='ogive'){g.moveTo(x,y+h);g.lineTo(x,y+h*.38);g.bezierCurveTo(x,y+h*.12,x+w*.28,y+h*.03,cx,y);g.bezierCurveTo(x+w*.72,y+h*.03,x+w,y+h*.12,x+w,y+h*.38);g.lineTo(x+w,y+h);g.closePath()}
  else if(k==='oval')g.ellipse(cx,cy,w/2,h/2,0,0,Math.PI*2);
  else if(k==='scallop'){for(let i=0;i<=240;i++){const a=i/240*Math.PI*2,f=1+.045*Math.cos(14*a);const px=cx+Math.cos(a)*w/2*f,py=cy+Math.sin(a)*h/2*f;i?g.lineTo(px,py):g.moveTo(px,py)}g.closePath()}
  else if(k==='heart'){g.moveTo(cx,y+h*.27);g.bezierCurveTo(cx-w*.06,y+h*.02,x,y-h*.01,x,y+h*.3);g.bezierCurveTo(x,y+h*.56,cx-w*.28,y+h*.76,cx,y+h);g.bezierCurveTo(cx+w*.28,y+h*.76,x+w,y+h*.56,x+w,y+h*.3);g.bezierCurveTo(x+w,y-h*.01,cx+w*.06,y+h*.02,cx,y+h*.27);g.closePath()}
  else if(k==='circle'){const R=Math.min(w,h)/2;g.moveTo(cx+R,cy);g.arc(cx,cy,R,0,Math.PI*2);g.closePath()}
  else if(k==='pill')g.roundRect(x,y,w,h,w/2);
  else if(k==='octagon'){const c=Math.min(w,h)*.22;g.moveTo(x+c,y);g.lineTo(x+w-c,y);g.lineTo(x+w,y+c);g.lineTo(x+w,y+h-c);g.lineTo(x+w-c,y+h);g.lineTo(x+c,y+h);g.lineTo(x,y+h-c);g.lineTo(x,y+c);g.closePath()}
  else if(k==='stamp'){const n=Math.max(6,Math.round(w/26)),m=Math.max(7,Math.round(h/26)),bx=w/n,by=h/m,rr=Math.min(bx,by)*.26;g.moveTo(x,y);
    for(let i=0;i<n;i++){g.lineTo(x+i*bx+bx/2-rr,y);g.arc(x+i*bx+bx/2,y,rr,Math.PI,0,true)}g.lineTo(x+w,y);
    for(let i=0;i<m;i++){g.lineTo(x+w,y+i*by+by/2-rr);g.arc(x+w,y+i*by+by/2,rr,-Math.PI/2,Math.PI/2,true)}g.lineTo(x+w,y+h);
    for(let i=n-1;i>=0;i--){g.lineTo(x+i*bx+bx/2+rr,y+h);g.arc(x+i*bx+bx/2,y+h,rr,0,Math.PI,true)}g.lineTo(x,y+h);
    for(let i=m-1;i>=0;i--){g.lineTo(x,y+i*by+by/2+rr);g.arc(x,y+i*by+by/2,rr,Math.PI/2,-Math.PI/2,true)}g.closePath()}
  else if(k==='cloud'){for(let i=0;i<=300;i++){const a=i/300*Math.PI*2,f=1+.06*Math.abs(Math.sin(4*a));const px=cx+Math.cos(a)*w/2*f/1.06,py=cy+Math.sin(a)*h/2*f/1.06;i?g.lineTo(px,py):g.moveTo(px,py)}g.closePath()}
  else if(k==='hex'){g.moveTo(cx,y);g.lineTo(x+w,y+h*.2);g.lineTo(x+w,y+h*.8);g.lineTo(cx,y+h);g.lineTo(x,y+h*.8);g.lineTo(x,y+h*.2);g.closePath()}}
function pattern(g,k,c,r,Wd,Hd){g.fillStyle=c;g.strokeStyle=c;g.lineWidth=5;g.lineCap='round';
  if(k==='dots'){for(let y=6;y<Hd;y+=20)for(let x=(y/20%2)*10+6;x<Wd;x+=20){g.beginPath();g.arc(x,y,3.4,0,7);g.fill()}}
  else if(k==='stripes'){g.save();g.rotate(-Math.PI/4);for(let x=-Hd*2;x<Wd*2;x+=19){g.fillRect(x,-Hd*2,7,Hd*5)}g.restore()}
  else if(k==='checker'){for(let y=0;y<Hd;y+=15)for(let x=(y/15%2)*15;x<Wd;x+=30)g.fillRect(x,y,15,15)}
  else if(k==='sparkle'){for(let y=12;y<Hd;y+=30)for(let x=(y/30%2)*15+10;x<Wd;x+=30){const s=4+r()*4;g.beginPath();g.moveTo(x,y-s);g.quadraticCurveTo(x,y,x+s,y);g.quadraticCurveTo(x,y,x,y+s);g.quadraticCurveTo(x,y,x-s,y);g.quadraticCurveTo(x,y,x,y-s);g.fill()}}
  else if(k==='leaves'){for(let y=10;y<Hd;y+=24)for(let x=(y/24%2)*12+8;x<Wd;x+=24){g.beginPath();g.ellipse(x,y,7,3.2,(x+y)%48<24?.8:-.8,0,7);g.fill()}}
  else if(k==='waves'){g.lineWidth=4;for(let y=8;y<Hd+20;y+=16){g.beginPath();for(let x=0;x<=Wd;x+=6)g.lineTo(x,y+Math.sin(x/12)*4);g.stroke()}}
  else if(k==='hearts'){for(let y=12;y<Hd;y+=28)for(let x=(y/28%2)*14+10;x<Wd;x+=28){const s=5;g.beginPath();g.moveTo(x,y+s*.9);g.bezierCurveTo(x-s*1.6,y-s*.2,x-s*.7,y-s*1.4,x,y-s*.4);g.bezierCurveTo(x+s*.7,y-s*1.4,x+s*1.6,y-s*.2,x,y+s*.9);g.fill()}}
  else if(k==='gingham'){g.save();g.globalAlpha*=.55;for(let x=0;x<Wd;x+=24)g.fillRect(x,0,12,Hd);for(let y=0;y<Hd;y+=24)g.fillRect(0,y,Wd,12);g.restore()}
  else if(k==='flowers'){for(let y=12;y<Hd;y+=30)for(let x=(y/30%2)*15+10;x<Wd;x+=30){for(let a=0;a<5;a++){g.beginPath();g.arc(x+Math.cos(a*1.2566)*4,y+Math.sin(a*1.2566)*4,3.2,0,7);g.fill()}g.save();g.fillStyle='#fff8e6';g.beginPath();g.arc(x,y,2.2,0,7);g.fill();g.restore()}}
  else if(k==='moons'){for(let y=14;y<Hd;y+=32)for(let x=(y/32%2)*16+12;x<Wd;x+=32){g.beginPath();g.arc(x,y,6,0,7);g.arc(x+3,y-2,5,0,7,true);g.fill('evenodd')}}
  else if(k==='scales'){g.lineWidth=2.5;for(let y=0;y<Hd+16;y+=12)for(let x=(y/12%2)*10;x<Wd+20;x+=20){g.beginPath();g.arc(x,y,10,0,Math.PI);g.stroke()}}
  else if(k==='plus'){g.lineWidth=3;for(let y=12;y<Hd;y+=24)for(let x=(y/24%2)*12+10;x<Wd;x+=24){g.beginPath();g.moveTo(x-4,y);g.lineTo(x+4,y);g.moveTo(x,y-4);g.lineTo(x,y+4);g.stroke()}}
  else if(k==='confetti'){g.lineWidth=3.5;for(let i=0;i<Wd*Hd/260;i++){const px=r()*Wd,py=r()*Hd,a=r()*6;g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(a)*6,py+Math.sin(a)*6);g.stroke()}}
  else if(k==='runes'){g.lineWidth=3;for(let y=14;y<Hd;y+=26)for(let x=(y/26%2)*13+10;x<Wd;x+=26){const t=Math.floor(r()*4);g.beginPath();g.moveTo(x,y-8);g.lineTo(x,y+8);
    if(t===0){g.moveTo(x,y-8);g.lineTo(x+6,y-2)}else if(t===1){g.moveTo(x-6,y);g.lineTo(x+6,y)}else if(t===2){g.moveTo(x,y);g.lineTo(x+6,y+6);g.moveTo(x,y);g.lineTo(x-6,y+6)}else{g.moveTo(x-5,y-8);g.lineTo(x+5,y-8)}g.stroke()}}}
const FW=400,FH=500;
function drawFrame(p,img,into){
  const r=mulb(hash((p.id||p.name)+(p.frame?':'+p.frame:'')));const v2=/^v2/.test(p.frame||'');const [base,acc]=pick(v2?PAL2:PAL,r),shape=pick(v2?SHAPES2:SHAPES,r),pat=pick(v2?PATTS2:PATTS,r);const band=26+Math.floor(r()*18);
  const c=into||document.createElement('canvas');c.width=FW;c.height=FH;const g=c.getContext('2d');g.clearRect(0,0,FW,FH);
  const x=30,y=22,w=FW-60,h=FH-92;
  g.save();g.shadowColor='rgba(40,20,90,.38)';g.shadowBlur=22;g.shadowOffsetY=8;g.beginPath();shapePath(g,shape,x,y,w,h);g.fillStyle=base;g.fill();g.restore();
  g.save();g.beginPath();shapePath(g,shape,x,y,w,h);shapePath(g,shape,x+band,y+band,w-band*2,h-band*2);g.clip('evenodd');
  g.fillStyle=base;g.fillRect(0,0,FW,FH);g.globalAlpha=.5;pattern(g,pat,acc,r,FW,FH);g.restore();
  // inner picture
  g.save();g.beginPath();shapePath(g,shape,x+band,y+band,w-band*2,h-band*2);g.clip();
  const ix=x+band,iy=y+band,iw=w-band*2,ih=h-band*2;
  if(img){const cr=p.crop||{};const z=Math.min(4,Math.max(1,+cr.z||1));const s=Math.max(iw/img.naturalWidth,ih/img.naturalHeight)*z;const dw=img.naturalWidth*s,dh=img.naturalHeight*s;
    const mx=(dw-iw)/2/iw,my=(dh-ih)/2/ih;const ox=Math.max(-mx,Math.min(mx,+cr.x||0)),oy=Math.max(-my,Math.min(my,+cr.y||0));c._fit={mx,my,iw,ih};
    g.drawImage(img,ix+(iw-dw)/2+ox*iw,iy+(ih-dh)/2+oy*ih,dw,dh);
    const vg=g.createRadialGradient(ix+iw/2,iy+ih/2,Math.min(iw,ih)*.35,ix+iw/2,iy+ih/2,Math.max(iw,ih)*.75);vg.addColorStop(0,'rgba(40,20,80,0)');vg.addColorStop(1,'rgba(40,20,80,.3)');g.fillStyle=vg;g.fillRect(ix,iy,iw,ih)}
  else{const lg=g.createLinearGradient(0,iy,0,iy+ih);lg.addColorStop(0,'#fffdf8');lg.addColorStop(1,base);g.fillStyle=lg;g.fillRect(ix,iy,iw,ih);
    g.globalAlpha=.35;pattern(g,'sparkle',acc,mulb(3),FW,FH);g.globalAlpha=1;g.fillStyle=acc;g.textAlign='center';g.font='italic 600 30px "Cormorant Garamond", serif';g.fillText('falta la foto',ix+iw/2,iy+ih/2+10)}
  g.restore();
  // fine lines
  g.lineWidth=3;g.strokeStyle=acc;g.beginPath();shapePath(g,shape,x+band,y+band,w-band*2,h-band*2);g.stroke();
  g.lineWidth=2;g.strokeStyle='#e6c068';g.beginPath();shapePath(g,shape,x+band-7,y+band-7,w-band*2+14,h-band*2+14);g.stroke();
  g.lineWidth=2.5;g.strokeStyle=acc;g.beginPath();shapePath(g,shape,x,y,w,h);g.stroke();
  // plaque
  let name=String(esName(p.name)||'');g.font='italic 600 40px "Cormorant Garamond", serif';while(g.measureText(name).width>FW-110&&name.length>3)name=name.slice(0,-2);if(name!==String(esName(p.name)||''))name=name.trim()+'…';
  const tw=Math.min(FW-50,g.measureText(name).width+64),py=y+h-14;
  g.save();g.shadowColor='rgba(40,20,90,.3)';g.shadowBlur=12;g.shadowOffsetY=4;g.beginPath();g.roundRect(FW/2-tw/2,py,tw,62,31);g.fillStyle='#fffaf0';g.fill();g.restore();
  g.lineWidth=2.5;g.strokeStyle=acc;g.beginPath();g.roundRect(FW/2-tw/2+5,py+5,tw-10,52,26);g.stroke();
  g.fillStyle='#2b2546';g.textAlign='center';g.textBaseline='middle';g.fillText(name,FW/2,py+33);
  return c}
const imgCache=new Map();
function loadImg(src){if(!src)return Promise.resolve(null);if(imgCache.has(src))return imgCache.get(src);
  const pr=new Promise(res=>{const im=new Image();if(/^https?:/.test(src))im.crossOrigin='anonymous';im.onload=()=>res(im);im.onerror=()=>res(null);im.src=src});imgCache.set(src,pr);return pr}
const frameCache=new Map();
async function frameFor(p){const src=photoSrc(p);const k=src+'|'+p.name+'|'+p.id+'|'+(p.frame||'')+'|'+JSON.stringify(p.crop||0);const f=frameCache.get(p.id);if(f&&f.k===k)return f;
  const img=await loadImg(src);const c=drawFrame(p,img);const o={k,c,url:null,get png(){return this.url||(this.url=this.c.toDataURL('image/png'))}};frameCache.set(p.id,o);return o}

/* ---------- marks on the globe ---------- */
const marks=new Map();let frameHits=[];
async function syncMarks(){
  for(const [id,m] of marks)if(!places.find(p=>p.id===id)){scene.remove(m.g);m.tex&&m.tex.dispose();m.badge&&m.badge.remove();marks.delete(id)}
  const order=[...places].sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999')||(a.created||0)-(b.created||0)).map(p=>p.id);
  for(const p of places){let m=marks.get(p.id);const n=ll2v(p.lat,p.lon).normalize();const s=surf(n);const r0=Math.max(s.r,WATER)+.002;
    const lift=.06+(hash(p.id+'h')%100)/100*.01;
    const ground=n.clone().multiplyScalar(r0),top=n.clone().multiplyScalar(r0+lift);
    if(m){m.top.copy(top);m.line.geometry.setFromPoints([ground,top])}
    if(!m){const g=new THREE.Group();const rr=mulb(hash(p.id+'h'));
      const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints([ground,top]),new THREE.LineBasicMaterial({color:'#f3d98f',transparent:true,opacity:.8}));
      const lamp=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));lamp.scale.setScalar(.05);lamp.position.copy(ground);
      const spr=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthWrite:false,depthTest:false}));spr.center.set(.5,.02);spr.position.copy(top);spr.scale.set(.16,.16*FH/FW,1);spr.userData.id=p.id;spr.renderOrder=2;
      g.add(line,lamp,spr);scene.add(g);m={g,spr,line,top,ground,n,ph:rr()*6,k:'',off:0};marks.set(p.id,m)}
    m.ground=ground;m.ord=order.indexOf(p.id);m.cc=p.cc||'';m.rank=cityRank(p);
    frameFor(p).then(f=>{if(m.k===f.k)return;m.k=f.k;const t=new THREE.CanvasTexture(f.c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;m.tex&&m.tex.dispose();m.tex=t;m.spr.material.map=t;m.spr.material.needsUpdate=true})}
  frameHits=[...marks.values()].map(m=>m.spr)}

/* Los marcos no se pisan: si dos se tocan en pantalla, el más reciente sube por encima del más antiguo. */
const scrUp=new THREE.Vector3(),scrR=new THREE.Vector3(),pv=new THREE.Vector3();
// Tamaño de ciudad para elegir qué foto representa al país cuando se ven de lejos
function cityRank(p){const n=ll2v(p.lat,p.lon).normalize();let r=0;for(const c of CITIES)if(c[2]>r&&ll2v(c[0],c[1]).normalize().distanceTo(n)<.008)r=c[2];if(!r&&SETS.some(S=>ll2v(S.lat,S.lon).normalize().distanceTo(n)<.006))r=1.5;return r}
function badgeFor(m){if(!m.badge){const b=document.createElement('div');b.className='mbadge';wrap.append(b);m.badge=b}return m.badge}
function layoutMarks(){if(closeMode){for(const m of marks.values())if(m.badge)m.badge.style.opacity=0;return}const H=wrap.clientHeight,W=wrap.clientWidth,tanF=Math.tan(camera.fov*D/2);scrUp.set(0,1,0).applyQuaternion(camera.quaternion);
  const vis0=[...marks.values()].filter(m=>m.spr.visible);const placed=[];
  // Fotos del mismo país que se pisan: de lejos solo se ve la de la ciudad más grande con un "+N"; al acercarte se separan y salen todas
  for(const m of vis0){pv.copy(m.spr.position).project(camera);m.sx=(pv.x+1)/2*W;m.sy=(1-pv.y)/2*H;m.pw=m.spr.scale.x*H/(2*camera.position.distanceTo(m.spr.position)*tanF);m.under=null;m.more=0}
  // grupos por país "en cadena": si Cádiz pisa a Sevilla y Sevilla pisa a Barcelona, van todas juntas bajo Barcelona
  const par=new Map(vis0.map(m=>[m,m])),root=m=>{while(par.get(m)!==m){par.set(m,par.get(par.get(m)));m=par.get(m)}return m};
  for(let i=0;i<vis0.length;i++)for(let j=i+1;j<vis0.length;j++){const a=vis0[i],b=vis0[j];if(!a.cc||a.cc!==b.cc)continue;
    const lim=Math.max(a.pw,b.pw)*((a.wasUnder||b.wasUnder)?1.25:1.05);if(Math.hypot(a.sx-b.sx,a.sy-b.sy)<lim)par.set(root(a),root(b))}
  // solo se agrupan vistas de lejos; al acercar, cada ciudad va por su cuenta
  const cd=camera.position.length();farView=cd>(farView?2.05:2.25);
  const groups=new Map();for(const m of vis0){const r=farView?root(m):m;if(!groups.has(r))groups.set(r,[]);groups.get(r).push(m)}
  const reps=[];for(const g of groups.values()){g.sort((a,b)=>(b.rank-a.rank)||(a.ord-b.ord));const r=g[0];r.grp=g;reps.push(r);for(const m of g.slice(1)){m.under=r;m.grp=null}}
  for(const m of vis0){m.wasUnder=!!m.under;if(m.badge)m.badge.style.opacity=0;if(!m.under){m.spr.material.rotation=0;m.spr.renderOrder=2}}
  // la única foto de un país nunca se encoge: se coloca primero y a tamaño completo; las de países con varias se apañan alrededor
  const ccN={};for(const m of marks.values())if(m.cc)ccN[m.cc]=(ccN[m.cc]||0)+1;for(const m of reps)m.solo=!m.cc||ccN[m.cc]===1;
  const vis=reps.sort((a,b)=>(b.solo-a.solo)||(a.ord-b.ord));
  for(const m of vis){pv.copy(m.spr.position).project(camera);const sx=(pv.x+1)/2*W,sy=(1-pv.y)/2*H;const ppw=H/(2*camera.position.distanceTo(m.spr.position)*tanF);
    const W0=m.spr.scale.x*ppw*.84,H0=m.spr.scale.y*ppw*.9;
    // probamos sitio: en su lugar, a los lados o un piso más arriba; si no cabe, la foto se hace más pequeña antes que desaparecer
    let dx=0,off=0,ok=false,sc=1,w=W0,h=H0;
    const TR=[[0,0],[-.55,0],[.55,0],[-1.05,0],[1.05,0],[0,1],[-.55,1],[.55,1]],FS=m.solo?[1]:[1,.72,.52];
    const fits=(fi,ti,pad)=>{const f=FS[fi],ww=W0*f,hh=H0*f,x=TR[ti][0]*ww,o=TR[ti][1]*(hh+4);return !placed.some(r=>sx+x+ww/2>r.l+pad&&sx+x-ww/2<r.r-pad&&sy-o>r.t+pad&&sy-o-hh<r.b-pad)};
    // se queda donde estaba mientras siga cabiendo (con margen), así no bailan; solo busca sitio nuevo si choca de verdad
    let ch=m.ch;if(ch&&ch[0]>=FS.length)ch=null;
    if(ch){const better=ch[0]>0&&fits(0,0,8);if(better||!fits(ch[0],ch[1],-6))ch=null}
    if(!ch){outer:for(let fi=0;fi<FS.length;fi++)for(let ti=0;ti<TR.length;ti++)if(fits(fi,ti,2)){ch=[fi,ti];break outer}}
    if(ch&&ch[0]>=FS.length)ch=null;if(!ch)ch=[FS.length-1,0];m.ch=ch;sc=FS[ch[0]];w=W0*sc;h=H0*sc;dx=TR[ch[1]][0]*w;off=TR[ch[1]][1]*(h+4);ok=true;
    placed.push({l:sx+dx-w/2,r:sx+dx+w/2,t:sy-off-h,b:sy-off});
    m.sc=(m.sc??1)+(sc-(m.sc??1))*.18;m.spr.scale.multiplyScalar(m.sc);
    m.va=(m.va??1)+((ok?1:0)-(m.va??1))*.15;m.spr.material.opacity*=m.va;if(m.va<.02)m.spr.visible=false;m.line.visible=m.va>.3;
    m.off+=(off-m.off)*(m.off===0&&off===0?1:.18);m.dx=(m.dx||0)+(dx-(m.dx||0))*.18;if(m.off>.3)m.spr.position.addScaledVector(scrUp,m.off/ppw);
    if(Math.abs(m.dx)>.3){scrR.set(1,0,0).applyQuaternion(camera.quaternion);m.spr.position.addScaledVector(scrR,m.dx/ppw)}
    const a=m.line.geometry.attributes.position;a.setXYZ(1,m.spr.position.x,m.spr.position.y,m.spr.position.z);a.needsUpdate=true;
  }
  // las demás fotos del país asoman detrás, como cartas un poco giradas
  scrR.set(1,0,0).applyQuaternion(camera.quaternion);
  for(const r of vis){const g=r.grp;if(!g||g.length<2)continue;
    for(let k=1;k<g.length;k++){const m=g[k];m.line.visible=false;
      if(k>2){m.spr.visible=false;continue}const side=k===1?1:-1;
      m.spr.position.copy(r.spr.position).addScaledVector(scrR,side*r.spr.scale.x*.16).addScaledVector(scrUp,r.spr.scale.y*.03);
      m.spr.scale.copy(r.spr.scale).multiplyScalar(.9);m.spr.material.rotation=-side*.14;m.spr.renderOrder=1;
      m.spr.material.opacity=r.spr.material.opacity*.95;m.spr.visible=r.spr.visible}}}

/* ---------- loop ---------- */
let voX=0,voY=0,giftJoin='',farView=false;{const j=location.hash.match(/^#unirse=([A-Za-z0-9]+)$/);if(j)try{localStorage.setItem('nm-join',j[1])}catch(e){}}let selected=null,fly=null,fit=6,giftLift=0,giftLiftNow=0;const clock=new THREE.Clock();
function size(){const w=wrap.clientWidth,h=wrap.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
  fit=Math.max(4.4,1.3/Math.tan(Math.atan(Math.tan(19*D)*camera.aspect)));controls.maxDistance=fit*1.7;if(!size.done){camera.position.setLength(fit);size.done=1}}
new ResizeObserver(size).observe(wrap);size();
const camDir=new THREE.Vector3();
renderer.setAnimationLoop(()=>{
  const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
  if(waterMat.userData.sh)waterMat.userData.sh.uniforms.uT.value=t;
  if(!reduce){for(const [o,s] of spin)o.rotation.y+=dt*s;    tipMat.opacity=.6+Math.sin(t*2)*.2;motes.material.opacity=.7+Math.sin(t*1.5)*.15}
  if(fly){const k=Math.min(1,(performance.now()-fly.t0)/fly.ms),e=fly.zoom?1-Math.pow(1-k,3):k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;const d=fly.d0+(fly.d1-fly.d0)*e;if(fly.zoom)camera.position.setLength(d);else camera.position.copy(fly.from.clone().lerp(fly.to,e).normalize().multiplyScalar(d));if(k>=1)fly=null}
  stepEffects(performance.now(),dt);stepBloom(performance.now());if(!reduce)stepSparks(dt);fog.update(t,dt,reduce);
  if(Math.abs(sun.intensity-sunTo)>.01){sun.intensity+=(sunTo-sun.intensity)*Math.min(1,dt*3);key.intensity=1.9-.6*sun.intensity/1.35}else if(sunTo===0&&sun.castShadow){sun.intensity=0;sun.castShadow=false}
  for(const v of placeVis.values())if(v.lms&&v.lms.length)v.outer.traverse(o=>{if(o.userData.spin&&!reduce)o.rotation.z+=dt*o.userData.spin});
  if(tween){const k=Math.min(1,(performance.now()-tween.t0)/tween.ms),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
    camera.position.lerpVectors(tween.from,tween.to,e);if(tween.arc)camera.position.setLength(tween.from.length()+(tween.to.length()-tween.from.length())*e+Math.sin(e*Math.PI)*tween.arc);
    camera.up.lerpVectors(tween.upFrom,tween.upTo,e).normalize();camera.lookAt(tmpV.lerpVectors(tween.lookFrom,tween.lookTo,e));if(k>=1){const d=tween.done;tween=null;d&&d()}}
  else if(local)local.update();else controls.update();
  camDir.copy(camera.position).normalize();
  // Zoom profundo: el plano cercano y la velocidad de giro se adaptan a lo cerca que estás del suelo.
  {const alt=Math.max(.0005,camera.position.length()-1.02);const nr=Math.min(.05,Math.max(.0004,alt*.15));if(Math.abs(nr-camera.near)/camera.near>.15){camera.near=nr;camera.far=nr<.004?20:200;camera.updateProjectionMatrix()}
   if(!local&&!closeMode){const dd3=camera.position.length();const tl=ss(1.75,1.13,dd3)*.62;if(tl>.001){camera.rotateX(tl)}}
   if(!local)controls.rotateSpeed=.55*Math.min(1,Math.max(.04,(camera.position.length()-1)/1.6));controls.zoomSpeed=1.6}
  const gt=document.body.classList.contains('gifting')?giftLift:0;if(Math.abs(gt-giftLiftNow)>.0005||(giftLiftNow&&!camera.view)){giftLiftNow+=(gt-giftLiftNow)*.06;const w=wrap.clientWidth,h=wrap.clientHeight;
    if(Math.abs(giftLiftNow)<.001&&gt===0){giftLiftNow=0;camera.clearViewOffset()}else camera.setViewOffset(w,h,0,h*giftLiftNow,w,h)}
  for(const [id,m] of marks){const bob=reduce?0:Math.sin(t*1.4+m.ph)*.006;m.spr.position.copy(m.top).addScaledVector(m.n,bob);
    m.g.visible=!closeMode;const k=id===selected?1.3:1;const fade=closeMode?0:Math.min(1,Math.max(0,(m.n.dot(camDir)+.05)*4))*ss(1.27,1.42,camera.position.length());m.spr.material.opacity=fade;m.spr.visible=fade>0;
    const zf=Math.min(1,Math.max(.6,(camera.position.length()-1)/2.4));m.bs=(m.bs??m.spr.scale.x);const s=m.bs+(.16*k*zf-m.bs)*.15;m.bs=s;m.spr.scale.set(s,s*FH/FW,1)}
  layoutMarks();
  {const vs=closeMode&&$('#viewSheet').classList.contains('show');const W=wrap.clientWidth,H=wrap.clientHeight,side=W>760;
   const tx=vs&&side?W*.2:0,ty=vs&&!side?H*.24:0;voX+=(tx-voX)*.08;voY+=(ty-voY)*.08;
   if(Math.abs(voX)+Math.abs(voY)>.5)camera.setViewOffset(W,H,voX,voY,W,H);else if(camera.view&&camera.view.enabled)camera.clearViewOffset()}
  renderer.render(scene,camera)});
requestAnimationFrame(()=>{$('#boot').style.opacity=0});
/* ---------- ver de cerca ---------- */
let tween=null,local=null,closeMode=null,sunTo=0;const tmpV=new THREE.Vector3();
function enterClose(p){
  const n=ll2v(p.lat,p.lon).normalize();const v=placeVis.get(p.id);let c=(v?v.c:n.clone().multiplyScalar(surf(n).r)).clone();
  if(v&&v.set){const ln=ll2v(v.set.lat,v.set.lon).normalize();c=ln.clone().multiplyScalar(Math.max(surf(ln).r,WATER))}
  c.addScaledVector(n,.02);const t=basis(n)[1];
  const span=v&&v.lms&&v.lms.length?Math.max(.08,...v.lms.map(l=>Math.hypot(l.x,l.y)+l.fr)):.07;const to=c.clone().addScaledVector(n,span*2.6+.12).addScaledVector(t,-(span*2.4+.1));
  closeSheets();fly=null;controls.enabled=false;controls.autoRotate=false;if(local){local.dispose();local=null}
  closeMode={p,c,n,span,v,clear:{n:c.clone().normalize(),r:Math.max(.045,(v?v.litR:.02)*2.4)}};if(fine){scene.remove(fine);fine.geometry.dispose();fine=null}fine=finePatch(c.clone().normalize(),span*4+.28);scene.add(fine);
  {const [ta,tb]=basis(n);sun.position.copy(c).addScaledVector(n,.5).addScaledVector(ta,.32).addScaledVector(tb,.22);sun.target.position.copy(c);sun.target.updateMatrixWorld();
   const e=span*1.7+.05,sc2=sun.shadow.camera;sc2.left=-e;sc2.right=e;sc2.top=e;sc2.bottom=-e;sc2.near=.05;sc2.far=1.2;sc2.updateProjectionMatrix();sun.castShadow=true;sunTo=1.35}centers.push(closeMode.clear);clearTrees();$('#closeName').textContent=esName(p.name);$('#closeBar').hidden=false;document.body.classList.add('close');
  tween={from:camera.position.clone(),to,lookFrom:new THREE.Vector3(),lookTo:c,upFrom:camera.up.clone(),upTo:n,t0:performance.now(),ms:reduce?1:1800,arc:.25,
    done:()=>{camera.up.copy(n);local=new OrbitControls(camera,renderer.domElement);local.target.copy(c);
      Object.assign(local,{enableDamping:true,dampingFactor:.08,enablePan:true,screenSpacePanning:false,panSpeed:.8,minDistance:.012,maxDistance:span*6+.3,maxPolarAngle:1.45,rotateSpeed:.6,zoomSpeed:1,autoRotate:!reduce,autoRotateSpeed:.4});
      const lim=span+.04;local.addEventListener('change',()=>{const d=local.target.clone().sub(c);if(d.length()>lim){const fix=d.setLength(lim).add(c).sub(local.target);local.target.add(fix);camera.position.add(fix)}});
      local.addEventListener('start',()=>{local.autoRotate=false});local.update()}}}
// Al ver de cerca, un trozo de terreno mucho más fino para que la costa y las colinas sean suaves.
let fine=null;
function finePatch(n0,R){const N=150,pos=new Float32Array((N+1)*(N+1)*3),cl=new Float32Array((N+1)*(N+1)*3),idx=[];const c=new THREE.Color();let k=0;
  for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){const d=offs(n0,(i/N*2-1)*R,(j/N*2-1)*R);const s=surf(d);groundCol(s,c);const r=s.r+.00015;pos.set([d.x*r,d.y*r,d.z*r],k*3);cl.set([c.r,c.g,c.b],k*3);k++}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+1,cc=a+N+1,dd=cc+1;idx.push(a,cc,b,b,cc,dd)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(cl,3));g.setIndex(idx);g.computeVertexNormals();
  const m=new THREE.Mesh(g,coastMat(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})));m.receiveShadow=true;return m}
function exitClose(instant){if(!closeMode)return;if(fine){scene.remove(fine);fine.geometry.dispose();fine.material.dispose();fine=null}const n=closeMode.n,lc=closeMode.c.clone();if(local){local.dispose();local=null}
  $('#closeBar').hidden=true;document.body.classList.remove('close');sunTo=0;const cl=closeMode.clear;closeMode=null;centers=centers.filter(x=>x!==cl);clearTrees();
  const to=n.clone().multiplyScalar(Math.max(2.6,fit*.6));const done=()=>{camera.up.set(0,1,0);controls.enabled=true;controls.update()};
  if(instant){camera.position.copy(to);camera.up.set(0,1,0);camera.lookAt(0,0,0);done();return}
  tween={from:camera.position.clone(),to,lookFrom:lc,lookTo:new THREE.Vector3(),upFrom:camera.up.clone(),upTo:new THREE.Vector3(0,1,0),t0:performance.now(),ms:reduce?1:1400,done}}
function goPlace(p){selected=p.id;if(!closeMode||closeMode.p.id!==p.id)enterClose(p);openView(p)}
function flyTo(lat,lon){if(closeMode)exitClose(true);controls.autoRotate=false;const d0=camera.position.length();
  fly={from:camera.position.clone().normalize(),to:ll2v(lat-6,lon).normalize(),d0,d1:1.24,t0:performance.now(),ms:reduce?1:1200}}

/* ---------- picking ---------- */
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();let down=null,placing=false,lastTap=0;
renderer.domElement.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,t:performance.now()}});
renderer.domElement.addEventListener('pointerup',e=>{
  if(!down)return;const moved=Math.hypot(e.clientX-down.x,e.clientY-down.y),dt=performance.now()-down.t;down=null;if(moved>8||dt>600)return;
  const r=renderer.domElement.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(ndc,camera);
  if(tween)return;
  if(!placing){const mh=ray.intersectObjects([...placeVis.values()].filter(v=>v.outer.visible).flatMap(v=>v.lms.map(l=>l.g)),true).find(h=>h.object.userData.pid);
    if(mh){const p=places.find(x=>x.id===mh.object.userData.pid);if(p){goPlace(p);return}}}
  if(closeMode)return;
  if(!placing){const h=ray.intersectObjects(frameHits.filter(s=>s.visible),false)[0];if(h){const p=places.find(x=>x.id===h.object.userData.id);if(p){goPlace(p)}return}
    const now=performance.now(),dbl=now-lastTap<380;lastTap=now;if(!dbl)return;
    const g=ray.intersectObjects(globeHits,false)[0];if(!g)return;const n=g.point.clone().normalize();let best=null,bd=1e9;
    for(const [id,v] of placeVis){const a=v.n.angleTo(n);if(a<v.hole.target*.8&&a<bd){bd=a;best=id}}
    const p=best&&places.find(x=>x.id===best);if(p)enterClose(p);return}
  const g=ray.intersectObjects(globeHits,false)[0];if(!g)return;const {lat,lon}=v2ll(g.point);setPlacing(false);
  const d={lat,lon,name:'',cc:'',reg:''};openEdit(d,true);
  nearest(lat,lon).then(n=>{if(n&&editing===d&&!$('#eName').value){$('#eName').value=esName(n.name);d.cc=n.cc;d.reg=n.reg;$('#eSub').textContent=placeSub({...n,name:n.name})}})});
function setPlacing(on){placing=on;$('#placeBanner').classList.toggle('show',on);if(on){controls.autoRotate=false;closeSheets()}}
$('#cancelPlace').onclick=()=>setPlacing(false);
$('#coordToggle').onclick=()=>{const f=$('#coordForm');f.hidden=!f.hidden;if(!f.hidden)setTimeout(()=>$('#coordIn').focus(),50)};
function parseCoords(t){t=String(t||'').trim().replace(/[()]/g,'');
  const dms=[...t.matchAll(/(\d+(?:[.,]\d+)?)\s*°\s*(?:(\d+(?:[.,]\d+)?)\s*['’′]\s*)?(?:(\d+(?:[.,]\d+)?)\s*["”″]\s*)?([NSEOWnseow])/g)];
  if(dms.length===2){const v=dms.map(x=>{let d=+x[1].replace(',','.')+(+(x[2]||0).toString().replace(',','.'))/60+(+(x[3]||0).toString().replace(',','.'))/3600;if(/[SsWwOo]/.test(x[4]))d=-d;return d});return{lat:v[0],lon:v[1]}}
  const n=t.match(/-?\d+(?:\.\d+)?/g);if(!n||n.length<2){const c=t.match(/-?\d+,\d+/g);if(c&&c.length>=2)return{lat:+c[0].replace(',','.'),lon:+c[1].replace(',','.')};return null}
  return{lat:+n[0],lon:+n[1]}}
$('#coordForm').onsubmit=async e=>{e.preventDefault();const c=parseCoords($('#coordIn').value);
  if(!c||!isFinite(c.lat)||!isFinite(c.lon)||Math.abs(c.lat)>90||Math.abs(c.lon)>180){$('#coordMsg').textContent='No entiendo esas coordenadas. Prueba así: 41.3874, 2.1686';return}
  $('#coordMsg').textContent='';$('#coordIn').value='';clearSearch();const d={lat:c.lat,lon:c.lon,name:'',cc:'',reg:''};flyTo(c.lat,c.lon);openEdit(d,true);
  nearest(c.lat,c.lon).then(n=>{if(n&&editing===d&&!$('#eName').value){$('#eName').value=esName(n.name);d.cc=n.cc;d.reg=n.reg;$('#eSub').textContent=placeSub({...n,name:n.name})}})};

/* ---------- place index ---------- */
let IDX=null,idxP=null;const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
function loadIndex(){if(idxP)return idxP;
  idxP=(async()=>{const st=$('#qStatus'),pg=$('#qProg');const shown=()=>$('#addSheet').classList.contains('show')&&$('#q').value.trim().length>=2;
    const res=await fetch('data/places.tsv');if(!res.ok)throw new Error('http');const total=+res.headers.get('content-length')||0;const rd=res.body.getReader();const ch=[];let got=0;
    for(;;){const {done,value}=await rd.read();if(done)break;ch.push(value);got+=value.length;if(shown()){pg.hidden=false;pg.firstChild.style.width=(total?Math.min(100,got/total*100):Math.min(96,got/57000))+'%';st.textContent='Buscando en todos los pueblos y ciudades…'}}
    const buf=new Uint8Array(got);let o=0;for(const c of ch){buf.set(c,o);o+=c.length}
    const txt=new TextDecoder().decode(buf),nl=txt.indexOf('\n'),regs=txt.slice(0,nl).split('|'),rows=txt.slice(nl+1).split('\n'),n=rows.length;
    const I={n,name:new Array(n),key:new Array(n),lat:new Float32Array(n),lon:new Float32Array(n),cc:new Array(n),reg:new Uint16Array(n),regs};
    for(let i=0;i<n;i++){const r=rows[i].split('\t');I.name[i]=r[0];I.key[i]=norm(r[0]);I.lat[i]=+r[1];I.lon[i]=+r[2];I.cc[i]=r[3];I.reg[i]=+r[4]}
    IDX=I;pg.hidden=true;st.textContent='';return I})();
  idxP.catch(()=>{idxP=null;$('#qProg').hidden=true;$('#qStatus').textContent='No he podido cargar la lista. Puedes marcarlo tocando el mapa.'});return idxP}
async function nearest(lat,lon){let I;try{I=await loadIndex()}catch(e){return null}let bi=-1,bd=1e9;const cl=Math.cos(lat*D);
  for(let i=0;i<I.n;i++){const dy=I.lat[i]-lat;if(dy>1||dy<-1)continue;const dx=((I.lon[i]-lon+540)%360-180)*cl;const d=dx*dx+dy*dy;if(d<bd){bd=d;bi=i}}
  return bi<0||bd>.25?null:{name:I.name[bi],cc:I.cc[bi],reg:I.regs[I.reg[bi]]}}
const homeCC=(navigator.language.split('-')[1]||'').toUpperCase();
const ES={london:'Londres','new york':'Nueva York','new york city':'Nueva York',paris:'París',rome:'Roma',milan:'Milán',naples:'Nápoles',turin:'Turín',florence:'Florencia',venice:'Venecia',genoa:'Génova',bologna:'Bolonia',munich:'Múnich',cologne:'Colonia',koln:'Colonia',berlin:'Berlín',hamburg:'Hamburgo','frankfurt am main':'Fráncfort',vienna:'Viena',prague:'Praga',warsaw:'Varsovia',krakow:'Cracovia',budapest:'Budapest',bucharest:'Bucarest',belgrade:'Belgrado',athens:'Atenas',brussels:'Bruselas',bruges:'Brujas',antwerpen:'Amberes',antwerp:'Amberes',gent:'Gante',amsterdam:'Ámsterdam','the hague':'La Haya',copenhagen:'Copenhague',stockholm:'Estocolmo',oslo:'Oslo',helsinki:'Helsinki',reykjavik:'Reikiavik',dublin:'Dublín',edinburgh:'Edimburgo',lisbon:'Lisboa',lisboa:'Lisboa',porto:'Oporto',geneva:'Ginebra',zurich:'Zúrich',basel:'Basilea',bern:'Berna',lucerne:'Lucerna',strasbourg:'Estrasburgo',marseille:'Marsella',bordeaux:'Burdeos',nice:'Niza',lyon:'Lyon',moscow:'Moscú','saint petersburg':'San Petersburgo',kyiv:'Kiev',istanbul:'Estambul',cairo:'El Cairo',marrakesh:'Marrakech',tunis:'Túnez',algiers:'Argel','cape town':'Ciudad del Cabo',jerusalem:'Jerusalén',damascus:'Damasco',tehran:'Teherán',baghdad:'Bagdad',mumbai:'Bombay','new delhi':'Nueva Delhi',beijing:'Pekín',shanghai:'Shanghái',guangzhou:'Cantón',tokyo:'Tokio',kyoto:'Kioto',seoul:'Seúl',singapore:'Singapur',sydney:'Sídney',hanoi:'Hanói','mexico city':'Ciudad de México','new orleans':'Nueva Orleans',philadelphia:'Filadelfia',havana:'La Habana',seville:'Sevilla',sevilla:'Sevilla',saragossa:'Zaragoza',corunna:'A Coruña'};
const esName=n=>{const k=norm(String(n||'').trim());return ES[k]||n};
const ALIAS={kioto:'kyoto',tokio:'tokyo',londres:'london','nueva york':'new york','nueva delhi':'new delhi',pekin:'beijing',moscu:'moscow',munich:'munich',colonia:'cologne',florencia:'florence',venecia:'venice',milan:'milan',napoles:'naples',turin:'turin',bolonia:'bologna',genova:'genoa',ginebra:'geneva',zurich:'zurich',bruselas:'brussels',brujas:'bruges',amberes:'antwerpen',gante:'gent',amsterdam:'amsterdam','la haya':'the hague',estocolmo:'stockholm',copenhague:'copenhagen',atenas:'athens',praga:'prague',varsovia:'warsaw',cracovia:'krakow',viena:'vienna',oporto:'porto','el cairo':'cairo',estambul:'istanbul',seul:'seoul',bombay:'mumbai',sidney:'sydney','ciudad del cabo':'cape town',marrakech:'marrakesh',tunez:'tunis',argel:'algiers',edimburgo:'edinburgh',dublin:'dublin',berlin:'berlin',burdeos:'bordeaux',marsella:'marseille',niza:'nice','ciudad de mexico':'mexico city','nueva orleans':'new orleans',filadelfia:'philadelphia',fraufort:'frankfurt am main',francfort:'frankfurt am main',hamburgo:'hamburg',singapur:'singapore',shanghai:'shanghai',canton:'guangzhou',hanoi:'hanoi','la habana':'havana',jerusalen:'jerusalem',damasco:'damascus',teheran:'tehran',bagdad:'baghdad',kiev:'kyiv','san petersburgo':'saint petersburg',belgrado:'belgrade',bucarest:'bucharest',luxemburgo:'luxembourg',reikiavik:'reykjavik',helsinki:'helsinki',lisboa:'lisbon',roma:'rome',paris:'paris',sevilla:'sevilla',estrasburgo:'strasbourg',lion:'lyon',salzburgo:'salzburg',dresde:'dresden',basilea:'basel',berna:'bern',lucerna:'lucerne',pisa:'pisa',siena:'siena',verona:'verona',palermo:'palermo',malta:'valletta',el:'el',bangkok:'bangkok','hong kong':'hong kong',pequin:'beijing',kuala:'kuala lumpur',yakarta:'jakarta',manila:'manila',dubai:'dubai',estocolm:'stockholm',londre:'london'};
const ALIAS_ALL=(()=>{const m={...ALIAS};for(const k in ES){const es=norm(ES[k]);if(es!==k&&!m[es])m[es]=k}return m})();
const bigN=SETS.map(S=>ll2v(S.lat,S.lon).normalize()),bigC=CITIES.filter(c=>c[2]>=2).map(c=>ll2v(c[0],c[1]).normalize());
const isBig=(lat,lon)=>{const n=ll2v(lat,lon).normalize();return bigN.some(b=>b.distanceTo(n)<.006)||bigC.some(b=>b.distanceTo(n)<.008)};
// Busca en castellano y en el idioma local: "nueva york" encuentra New York City, "londres" encuentra London.
function search(q){const I=IDX;if(!I)return[];q=norm(q.trim());if(q.length<2)return[];const out=[];const al=new Set();
  for(const k in ALIAS_ALL)if(k===q||(q.length>=3&&k.startsWith(q)))al.add(ALIAS_ALL[k]);
  for(let i=0;i<I.n;i++){const s=I.key[i];let sc;
    if(al.has(s))sc=-1;else if([...al].some(a=>s.startsWith(a+' ')))sc=-.8;else if(s===q)sc=0;else if(s.startsWith(q))sc=1;else if(s.includes(' '+q)||s.includes('-'+q))sc=2;else continue;
    if(isBig(I.lat[i],I.lon[i]))sc-=1.2;else if(I.cc[i]===homeCC)sc-=.4;out.push([sc,s.length,i]);if(out.length>4000)break}
  out.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const seen=new Set(),res=[];
  for(const x of out){const i=x[2],k=esName(I.name[i])+'|'+I.cc[i]+'|'+Math.round(I.lat[i])+'|'+Math.round(I.lon[i]);if(seen.has(k))continue;seen.add(k);res.push(i);if(res.length>=12)break}
  return res}
const pinIcon='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7a64b4" stroke-width="2"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
let qT=0;$('#q').addEventListener('input',()=>{clearTimeout(qT);qT=setTimeout(runSearch,140)});
function clearSearch(){$('#q').value='';$('#results').replaceChildren();$('#qStatus').textContent='';$('#qProg').hidden=true}
async function runSearch(){const v=$('#q').value,ul=$('#results');if(!IDX){try{await loadIndex()}catch(e){return}}
  const res=search(v);ul.replaceChildren();$('#qStatus').textContent=v.trim().length>=2&&!res.length?'No lo encuentro. Prueba otra forma de escribirlo o márcalo en el mapa.':'';
  for(const i of res){const li=document.createElement('li'),b=document.createElement('button'),d=document.createElement('span'),tx=document.createElement('span'),bb=document.createElement('b'),sm=document.createElement('small');
    d.className='dot';d.innerHTML=pinIcon;bb.textContent=esName(IDX.name[i]);sm.textContent=placeSub({name:IDX.name[i],reg:IDX.regs[IDX.reg[i]],cc:IDX.cc[i]});tx.append(bb,sm);b.append(d,tx);li.append(b);ul.append(li);
    b.onclick=()=>{const lat=IDX.lat[i],lon=IDX.lon[i];clearSearch();const ex=places.find(p=>p.name===IDX.name[i]&&Math.abs(p.lat-lat)<.05&&Math.abs(p.lon-lon)<.05);flyTo(lat,lon);
      if(ex){selected=ex.id;openView(ex)}else openEdit({lat,lon,name:esName(IDX.name[i]),cc:IDX.cc[i],reg:IDX.regs[IDX.reg[i]]},true)}}}

/* ---------- storage ---------- */
let places=[],coll=null,metaRef=null,assets=null,uid=null,userNs=null,canWrite=true,cloud=null,cloudUser=null;const LS='nuestros-sitios-v1';
const photoSrc=p=>p.photoUrl?p.photoUrl:p.photoId?'/_blob/'+encodeURIComponent(p.photoId):(typeof p.photoData==='string'&&p.photoData.startsWith('data:image/')?p.photoData:'');
const idb=(()=>{let dbp=null;const open=()=>dbp||(dbp=new Promise((res,rej)=>{const r=indexedDB.open('nuestros-sitios',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
  const tx=(mode,fn)=>open().then(db=>new Promise((res,rej)=>{const t=db.transaction('kv',mode);const q=fn(t.objectStore('kv'));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)}));
  return{get:k=>tx('readonly',s=>s.get(k)),set:(k,v)=>tx('readwrite',s=>s.put(v,k))}})();
function legacyRead(){try{const a=JSON.parse(localStorage.getItem(LS)||'null');if(Array.isArray(a))return a;return JSON.parse(localStorage.getItem('mundo-lowpoly-v1')||'[]')}catch(e){return[]}}
async function localRead(){try{const a=await idb.get('places');if(Array.isArray(a))return a}catch(e){}return legacyRead()}
function localWrite(){idb.set('places',places).catch(()=>{try{localStorage.setItem(LS,JSON.stringify(places))}catch(e){$('#eStatus').textContent='Este navegador no tiene espacio para más fotos.'}})}
// Regiones en castellano para el subtítulo ("Cataluña, España")
const REG_ES={'Andalusia':'Andalucía','Aragon':'Aragón','Balearic Islands':'Islas Baleares','Basque Country':'País Vasco','Canary Islands':'Canarias','Castille and León':'Castilla y León','Castille-La Mancha':'Castilla-La Mancha','Catalonia':'Cataluña','Navarre':'Navarra','Valencia':'Comunidad Valenciana','Madrid':'Comunidad de Madrid','Murcia':'Región de Murcia',
  'England':'Inglaterra','Scotland':'Escocia','Wales':'Gales','Northern Ireland':'Irlanda del Norte','Brittany':'Bretaña','Normandy':'Normandía','Corsica':'Córcega','New Aquitaine':'Nueva Aquitania','Île-de-France':'Isla de Francia','Provence-Alpes-Côte d\'Azur':'Provenza-Alpes-Costa Azul',
  'Bavaria':'Baviera','Saxony':'Sajonia','Lower Saxony':'Baja Sajonia','Saxony-Anhalt':'Sajonia-Anhalt','Thuringia':'Turingia','Hesse':'Hesse','North Rhine-Westphalia':'Renania del Norte-Westfalia','Rheinland-Pfalz':'Renania-Palatinado','State of Berlin':'Berlín','Baden-Wurttemberg':'Baden-Wurtemberg',
  'Lombardy':'Lombardía','Tuscany':'Toscana','Piedmont':'Piamonte','Sicily':'Sicilia','Sardinia':'Cerdeña','Apulia':'Apulia','The Marches':'Marcas','Aosta Valley':'Valle de Aosta','Lazio':'Lacio','Campania':'Campania','Lisbon':'Lisboa','Azores':'Azores'};
function placeSub(p){const name=norm(esName(p.name||'')),r=p.reg?(REG_ES[p.reg]||p.reg):'';const parts=[];if(r&&norm(r)!==name&&!/^\d+$/.test(r))parts.push(r);const c=country(p.cc);if(c&&norm(c)!==name)parts.push(c);return parts.join(', ')}
// Notas por persona: cada cuenta escribe y edita solo la suya. La nota antigua (p.note) es de quien creó el lugar.
const meKey=()=>cloudUser?cloudUser.uid:(uid||'local');
function cleanNotes(n){const o={};if(n&&typeof n==='object')for(const [k,v] of Object.entries(n))if(v&&typeof v.t==='string'&&v.t.trim())o[String(k).slice(0,80)]={t:v.t.slice(0,4000),n:String(v.n||'').slice(0,80),ts:+v.ts||0};return o}
function notesOf(p){const n=cleanNotes(p.notes);if(p.note&&String(p.note).trim()){const k=p.by||(cloud?'_':meKey());if(!n[k])n[k]={t:String(p.note),n:p.byName||'',ts:+p.created||0}}return n}
const noteList=p=>Object.entries(notesOf(p)).map(([k,v])=>({k,...v})).sort((a,b)=>a.ts-b.ts);
const clean=p=>{const o={kind:'place',name:String(p.name||'').slice(0,120),lat:+p.lat,lon:+p.lon,cc:String(p.cc||''),reg:String(p.reg||''),date:String(p.date||''),note:String(p.note||'').slice(0,4000),notes:cleanNotes(p.notes),created:+p.created||Date.now()};
  if(p.by)o.by=String(p.by);if(p.photoId)o.photoId=String(p.photoId);else if(p.photoData)o.photoData=p.photoData;if(p.byName)o.byName=String(p.byName).slice(0,60);if(p.frame)o.frame=String(p.frame).slice(0,12);if(p.mon)o.mon=String(p.mon).slice(0,20);if(p.crop&&typeof p.crop==='object')o.crop={x:+(+p.crop.x||0).toFixed(4),y:+(+p.crop.y||0).toFixed(4),z:+(+p.crop.z||1).toFixed(3)};return o};
const setSync=t=>{const s=$('#sync');s.textContent=t;s.hidden=!t};

async function initStore(){
  const local=async()=>{places=(await localRead()).filter(p=>p&&typeof p.lat==='number');setSync('Guardado en este navegador');
    let m=null;try{m=await idb.get('meta')}catch(e){}if(!m){try{const t=localStorage.getItem(LS+'-title');if(t)m={title:t}}catch(e){}}if(m)applyMeta(m,false);refresh();markReady()};
  if(giftView){places=giftView.places;applyMeta({title:giftView.title,music:giftView.music},false);setSync('');canWrite=demoMode;applyRole();refresh();revealReady=true;return}
  if(!window.claude||!window.claude.use){if(cloudConfigured){await startCloud(local);return}await local();return}
  let db=null;try{[db,userNs]=await Promise.all([claude.use('db'),claude.use('user')])}catch(e){}
  if(!db){await local();return}
  try{uid=userNs?await userNs.id():null}catch(e){}
  try{assets=await claude.use('assets')}catch(e){}
  try{if(userNs&&await userNs.can('data.write')===false){canWrite=false;applyRole()}}catch(e){}
  coll=db.collection('places');metaRef=db.doc('meta/world');setSync('Conectando…');
  const timer=setTimeout(()=>setSync('Aún no llego a los lugares guardados'),10000);let migrated=false;
  coll.onSnapshot(s=>{places=s.docs.map(d=>({...d.data(),id:d.id})).filter(p=>p.kind==='place'&&typeof p.lat==='number'&&typeof p.lon==='number');
    if(!s.metadata.fromCache){clearTimeout(timer);setSync('');if(!migrated){migrated=true;migrate(db)}}refresh();if(!s.metadata.fromCache)markReady()},
    e=>{clearTimeout(timer);setSync('No se puede sincronizar ahora')});
  let metaFirst=true;metaRef.onSnapshot(s=>{const d=s.exists?s.data():null;if(d)applyMeta(d,true);else if(metaFirst)maybeOpenGift();metaFirst=false},()=>{});
}
async function migrate(db){if(!canWrite)return;
  try{if(uid){const pc=db.collection('data/users/'+uid);const s=await pc.get();
    for(const d of s.docs){const x=d.data();if(!x||x.kind!=='place')continue;if(!places.find(p=>p.id===d.id))await coll.doc(d.id).set(clean({...x,by:x.by||uid}));await pc.doc(d.id).delete()}}}catch(e){}
  try{const loc=await localRead();for(const p of loc){if(p&&p.id&&typeof p.lat==='number'&&!places.find(x=>x.id===p.id))await coll.doc(p.id).set(clean({...p,by:p.by||uid}))}
    if(loc.length){localStorage.removeItem(LS);localStorage.removeItem('mundo-lowpoly-v1');idb.set('places',[]).catch(()=>{})}}catch(e){}}
/* aviso de guardado */
let toastT=0;function toast(t,kind='ok',ms=2600){const el=$('#toast');clearTimeout(toastT);el.textContent=t;el.dataset.kind=kind;el.classList.add('show');if(ms)toastT=setTimeout(()=>el.classList.remove('show'),ms)}
$('#toast').onclick=()=>$('#toast').classList.remove('show');
let pendingSaves=0;addEventListener('beforeunload',e=>{if(pendingSaves>0){e.preventDefault();e.returnValue=''}});
const saveErr=e=>authError(e);
// Guarda y avisa. En la nube, Firestore lo deja primero en este dispositivo y luego lo sube; avisamos de las dos cosas.
async function persist(fn){pendingSaves++;toast('Guardando…','busy',0);let up=false;
  try{const pr=fn();const quick=await Promise.race([pr.then(()=>true),new Promise(r=>setTimeout(()=>r(false),2500))]);
    if(quick){toast('Cambios guardados');return}
    toast('Guardado en este dispositivo. Subiendo…','busy',0);up=true;
    pr.then(()=>toast('Cambios guardados'),e=>toast(saveErr(e),'err',0)).finally(()=>pendingSaves--);return}
  catch(e){toast(saveErr(e),'err',0);throw e}
  finally{if(!up)pendingSaves--}}
const noWorld=()=>{const e=new Error('no-world');e.code='no-world';return e};
async function savePlace(p,newPhoto){if(demoMode){const loc={...clean(p),id:p.id,photoData:newPhoto||p.photoData||'',photoUrl:newPhoto?'':(p.photoUrl||'')};const i=places.findIndex(x=>x.id===p.id);if(i<0)places.push(loc);else places[i]=loc;refresh();toast('Cambios guardados en la demo');return}if(cloudUser&&!cloud)throw noWorld();
  if(cloud){const c=cloud,data={...clean(p),id:p.id,byName:p.byName||''};const i=places.findIndex(x=>x.id===p.id);const loc={...data,photoData:newPhoto||p.photoData||''};if(i<0)places.push(loc);else places[i]=loc;refresh();
    return persist(()=>c.savePlace(data,newPhoto))}if(coll){await coll.doc(p.id).set(clean(p))}else{const i=places.findIndex(x=>x.id===p.id);const c={...clean(p),id:p.id};if(i<0)places.push(c);else places[i]=c;localWrite();refresh()}}
async function deletePlace(p){if(demoMode){places=places.filter(x=>x.id!==p.id);if(giftView)giftView.places=places;refresh();return}if(cloudUser&&!cloud)throw noWorld();if(cloud){const c=cloud;return persist(()=>c.deletePlace(p))}if(coll){await coll.doc(p.id).delete();if(p.photoId&&assets){try{await assets.delete(p.photoId)}catch(e){}}}else{places=places.filter(x=>x.id!==p.id);localWrite();refresh()}}
function setTitle(t){$('#titleTx').textContent=t;document.title=t;const w=$('#aWorldName');if(w)w.textContent=t}
let worldMeta={};
async function saveMeta(patch){Object.assign(worldMeta,patch);if(giftView)return;if(cloud){const c=cloud;try{await persist(()=>c.saveMeta(patch))}catch(e){}return}if(metaRef){try{await metaRef.set({...worldMeta})}catch(e){}}else{try{await idb.set('meta',{...worldMeta})}catch(e){}}}
function applyMeta(d,fromServer){if(!d)return;const prevMusic=worldMeta.music;worldMeta={...d};if(typeof d.title==='string'&&d.title.trim())setTitle(d.title);
  if(music&&d.music&&typeof d.music==='object')music.setChoice(d.music);if(fromServer)maybeOpenGift()}
function applyRole(){$('#addBtn').hidden=!canWrite;$('#vDel').hidden=!canWrite;$('#vAdjust').hidden=!canWrite;$('#vReroll').hidden=!canWrite;$('#giftBtn').hidden=!canWrite;$('#vEdit').hidden=!canWrite;$('#vDel').hidden=!canWrite;$('#title').disabled=!canWrite}

/* ---------- sheets ---------- */
const veil=$('#veil');
function openSheet(id){document.querySelectorAll('.sheet.show').forEach(s=>s.classList.remove('show'));$(id).classList.add('show');$(id).scrollTop=0;veil.classList.add('show')}
// Bajar la hoja con el dedo para cerrarla: sigue al dedo 1:1 y decide con la inercia del gesto, no solo con la distancia.
function dragToClose(sh){let y0=0,dy=0,on=false,live=false,hist=[];
  const project=v=>(v/1000)*.998/(1-.998);
  sh.addEventListener('touchstart',e=>{const sc=e.target.closest('.vscroll');if(e.touches.length!==1||sh.scrollTop>0||(sc&&sc.scrollTop>0)||e.target.closest('input,textarea,select,canvas,.adjwrap,.results'))return;
    on=true;live=false;dy=0;y0=e.touches[0].clientY;hist=[[y0,e.timeStamp]]},{passive:true});
  sh.addEventListener('touchmove',e=>{if(!on)return;const y=e.touches[0].clientY,d=y-y0;
    if(!live){const sc=e.target.closest&&e.target.closest('.vscroll');if(d>8&&sh.scrollTop<=0&&!(sc&&sc.scrollTop>0)){live=true;sh.classList.add('dragging');y0=y}else if(d<-4){on=false;return}else return}
    dy=Math.max(0,y-y0);hist.push([y,e.timeStamp]);if(hist.length>6)hist.shift();sh.style.translate='0 '+dy+'px';e.preventDefault()},{passive:false});
  const end=()=>{if(!on)return;on=false;if(!live)return;live=false;sh.classList.remove('dragging');
    const a=hist[0],b=hist[hist.length-1];const v=b&&a&&b[1]>a[1]?(b[0]-a[0])/(b[1]-a[1])*1000:0;
    if(dy+project(v)>sh.offsetHeight*.28){sh.style.transition='translate .28s cubic-bezier(.2,.8,.3,1)';sh.style.translate='0 '+(sh.offsetHeight+40)+'px';
      setTimeout(()=>{const x=sh.querySelector('[data-close]');x?x.click():closeSheets();setTimeout(()=>{sh.style.transition='';sh.style.translate=''},400)},200)}
    else{sh.style.transition='translate .35s cubic-bezier(.2,.9,.3,1)';sh.style.translate='0 0';setTimeout(()=>{sh.style.transition='';sh.style.translate=''},360)}};
  sh.addEventListener('touchend',end);sh.addEventListener('touchcancel',end)}
document.querySelectorAll('.sheet').forEach(dragToClose);
function closeSheets(){if(monFromEdit&&$('#monSheet').classList.contains('show')){backToEdit();return}document.querySelectorAll('.sheet.show').forEach(s=>s.classList.remove('show'));veil.classList.remove('show');editing=null}
veil.onclick=closeSheets;document.querySelectorAll('[data-close]').forEach(b=>b.onclick=closeSheets);
addEventListener('keydown',e=>{if(e.key==='Escape'){closeSheets();setPlacing(false);exitClose()}});
$('#addBtn').onclick=()=>{setPlacing(false);openSheet('#addSheet');setTimeout(()=>$('#q').focus(),300);loadIndex().then(()=>{if($('#q').value)runSearch()}).catch(()=>{})};
$('#listBtn').onclick=()=>{setPlacing(false);renderGrid();openSheet('#listSheet')};
const openRename=()=>{if(!canWrite)return;$('#nName').value=$('#titleTx').textContent;openSheet('#nameSheet');setTimeout(()=>$('#nName').focus(),300)};
$('#aRename').onclick=openRename;
$('#nSave').onclick=async()=>{const t=$('#nName').value.trim().slice(0,60);if(!t)return;setTitle(t);closeSheets();saveMeta({title:t})};

let editing=null,pending=null,viewing=null,editCrop=null,editFrame=null,monFromEdit=null;
const camIcon='<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
function setPick(src){const b=$('#pick');b.classList.toggle('has',!!src);b.innerHTML=src?'':camIcon+'Añadir la foto del recuerdo';
  if(src){const im=document.createElement('img');im.src=src;im.alt='';const c=document.createElement('span');c.className='chg';c.textContent='Cambiar foto';b.append(im,c)}}
function openEdit(p,isNew){editing=p;pending=null;editCrop=null;editFrame=null;$('#eFramePick').hidden=true;$('#eFrame').classList.remove('on');if(!p.id&&!p.tmpId)p.tmpId='p-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  $('#eTitle').textContent=isNew?'Nuevo lugar':'Editar lugar';$('#eSub').textContent=placeSub(p)||(isNew?'Ponle nombre a este rincón':'');
  $('#eName').value=p.name||'';$('#eDate').value=p.date||'';{const me=meKey(),ns=notesOf(p);$('#eNote').value=(ns[me]&&ns[me].t)||'';const others=noteList(p).filter(x=>x.k!==me);const box=$('#eOthers');box.replaceChildren();box.hidden=!others.length;
    for(const o of others){const d=document.createElement('div');d.className='eother';const t=document.createElement('p');t.textContent=o.t;const b=document.createElement('span');b.textContent='Nota de '+(o.n||'otra persona');d.append(b,t);box.append(d)}
    $('#eNoteLab').textContent=others.length?'Tu nota':'Nota'}$('#eStatus').textContent='';
  $('#eSave').disabled=false;$('#eSave').textContent='Guardar';{const S=setFor(p);$('#eMon').hidden=isNew||!S||S.items.length<2;}$('#eDel').hidden=isNew||!canWrite;$('#eDel').textContent='Quitar este lugar';$('#eDel').dataset.armed='';renderEditPhoto();openSheet('#editSheet')}
// En Editar se ve la foto ya dentro de su marco, y debajo: cambiar marco, cambiar foto, ajustar foto
let editPrev=0;
async function renderEditPhoto(){const e=editing;if(!e)return;const tok=++editPrev;const src=pending?pending.toDataURL('image/jpeg',.85):photoSrc(e);const b=$('#pick');
  $('#eTools').hidden=!src&&!e.id;$('#eAdjust').hidden=!src;if(!src&&!e.id){b.classList.remove('framed');setPick('');return}
  const q={...e,id:e.id||e.tmpId,name:$('#eName').value.trim()||e.name||'',photoUrl:pending?'':e.photoUrl,photoId:pending?'':e.photoId,photoData:pending?src:e.photoData,crop:editCrop||(pending?undefined:e.crop),frame:editFrame||e.frame};
  {const v=[...$('#eTools').children].filter(x=>!x.hidden);v.forEach((x,i)=>x.classList.toggle('spanlast',v.length%2===1&&i===v.length-1))}
  try{const f=await frameFor(q);if(tok!==editPrev)return;b.classList.add('framed','has');b.innerHTML='';const im=document.createElement('img');im.alt='';im.src=f.png;b.append(im)}catch(err){setPick(src)}}
$('#pick').onclick=()=>{if(!$('#pick').classList.contains('framed')||!(pending||photoSrc(editing||{})))$('#file').click()};
$('#ePhoto').onclick=()=>$('#file').click();
// Cambiar marco: se abre una tira con el marco que tienes ahora (primero) y otros para elegir
let fpOpts=[];
async function renderFramePick(fresh){const e=editing;if(!e)return;const box=$('#eFramePick');const cur=editFrame??(e.frame||'');
  if(fresh||!fpOpts.length)fpOpts=[cur,...Array.from({length:7},()=>'v2'+Math.random().toString(36).slice(2,8))];
  const src=pending?pending.toDataURL('image/jpeg',.7):photoSrc(e);const img=src?await loadImg(src):null;
  box.replaceChildren();const base={...e,id:e.id||e.tmpId,name:$('#eName').value.trim()||e.name||'',crop:editCrop||(pending?undefined:e.crop)};
  for(const k of fpOpts){const b=document.createElement('button');b.type='button';b.className='fopt';b.setAttribute('aria-pressed',k===cur);if(k===fpOpts[0])b.title='El de ahora';
    const c=drawFrame({...base,frame:k},img);const t=document.createElement('canvas');t.width=120;t.height=Math.round(120*c.height/c.width);t.getContext('2d').drawImage(c,0,0,t.width,t.height);b.append(t);
    b.onclick=()=>{editFrame=k;box.querySelectorAll('.fopt').forEach(x=>x.setAttribute('aria-pressed',x===b));renderEditPhoto()};box.append(b)}
  const more=document.createElement('button');more.type='button';more.className='fopt more';more.textContent='Otros';more.onclick=()=>{fpOpts=[fpOpts[0],...Array.from({length:7},()=>'v2'+Math.random().toString(36).slice(2,8))];renderFramePick()};box.append(more)}
$('#eFrame').onclick=()=>{const box=$('#eFramePick');box.hidden=!box.hidden;$('#eFrame').classList.toggle('on',!box.hidden);if(!box.hidden){fpOpts=[];renderFramePick(true)}};
$('#file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  try{const url=URL.createObjectURL(f);const im=new Image();im.src=url;await im.decode();const s=Math.min(1,1400/Math.max(im.naturalWidth,im.naturalHeight));
    const c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*s);c.height=Math.round(im.naturalHeight*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(url);
    pending=c;editCrop=null;renderEditPhoto()}catch(err){$('#eStatus').textContent='No he podido leer esa imagen. Prueba con otra.'}};
$('#eSave').onclick=async()=>{const p=editing;if(!p)return;const name=$('#eName').value.trim();if(!name){$('#eStatus').textContent='Ponle un nombre al lugar.';$('#eName').focus();return}
  const b=$('#eSave');b.disabled=true;b.textContent='Guardando…';$('#eStatus').textContent='';
  const out={...p,id:p.id||p.tmpId||('p-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)),name,date:$('#eDate').value,by:p.by||uid||'',byName:p.byName||myName()};
  {const me=meKey(),t=$('#eNote').value.trim(),ns=cleanNotes(p.notes);const mineLegacy=p.note&&(p.by===me||(!p.by&&!cloud));const prev=ns[me]||(mineLegacy?{ts:+p.created||0}:null);
    // solo toco mi nota; la antigua solo se pasa al nuevo formato si es mía
    if(t)ns[me]={t,n:myName()||(prev&&prev.n)||'',ts:(prev&&prev.ts)||Date.now()};else delete ns[me];out.notes=ns;if(mineLegacy||!p.note)out.note='';else out.note=p.note}
  let newPhoto;
  try{if(pending&&cloud){newPhoto=compress(pending,1280,900000);out.photoData=newPhoto}
    else if(pending){
      let done=false;if(coll&&assets){try{const blob=await new Promise(r=>pending.toBlob(r,'image/jpeg',.86));const a=await assets.upload(blob);if(out.photoId&&out.photoId!==a.id){try{await assets.delete(out.photoId)}catch(e){}}out.photoId=a.id;delete out.photoData;done=true}catch(e){}}
      if(!done){let c=pending;const s=Math.min(1,(coll?720:1200)/Math.max(c.width,c.height));if(s<1){const n=document.createElement('canvas');n.width=Math.round(c.width*s);n.height=Math.round(c.height*s);n.getContext('2d').drawImage(c,0,0,n.width,n.height);c=n}
        out.photoData=c.toDataURL('image/jpeg',.72);delete out.photoId}}
    if(pending)delete out.crop;if(editCrop)out.crop={...editCrop};if(editFrame)out.frame=editFrame;delete out.tmpId;
    await savePlace(out,newPhoto);selected=out.id;closeSheets();flyTo(out.lat,out.lon)}
  catch(e){b.disabled=false;b.textContent='Guardar';$('#eStatus').textContent=e&&e.code==='quota_exceeded'?'Se ha llenado el espacio de guardado.':e&&e.code==='no-world'?'No se ha podido abrir tu mundo. Recarga la página y vuelve a probar.':saveErr(e)}};
function compress(c,max,limit){let q=.82,m=max,url='';for(let i=0;i<8;i++){const s=Math.min(1,m/Math.max(c.width,c.height));const n=document.createElement('canvas');n.width=Math.round(c.width*s);n.height=Math.round(c.height*s);n.getContext('2d').drawImage(c,0,0,n.width,n.height);url=n.toDataURL('image/jpeg',q);if(url.length<limit)break;q=Math.max(.5,q-.08);m=Math.round(m*.85)}return url}
const myName=()=>cloudUser?(cloudUser.displayName||(cloudUser.email||'').split('@')[0]):'';
function fmtDate(d){if(!d)return'';const [y,m,dd]=d.split('-').map(Number);try{return new Date(y,m-1,dd).toLocaleDateString('es',{day:'numeric',month:'long',year:'numeric'})}catch(e){return d}}
async function openView(p){viewing=p;$('#vName').textContent=esName(p.name);$('#vHeadName').textContent=esName(p.name);$('#viewSheet').scrollTop=0;$('#vSub').textContent=country(p.cc)||'';
  {const box=$('#vNote');box.replaceChildren();const me=meKey();for(const o of noteList(p)){const w=document.createElement('div');w.className='vnote';const t=document.createElement('p');t.className='vtext';t.textContent=o.t;w.append(t);
    const nm=o.k===me?(myName()||o.n):o.n;if(nm){const b=document.createElement('p');b.className='vby';b.textContent='por '+nm;w.append(b)}box.append(w)}}
  const mt=$('#vMeta');mt.replaceChildren();
  const add=t=>{const s=document.createElement('span');s.textContent=t;mt.append(s)};if(p.date)add(fmtDate(p.date));
  $('#vAdjust').hidden=!canWrite||!photoSrc(p);{const S=setFor(p);$('#vMonBtn').hidden=!canWrite||!S||S.items.length<2}
  $('#vDel').textContent='Quitar este lugar';$('#vDel').dataset.armed='';$('#vFrame').removeAttribute('src');openSheet('#viewSheet');
  const f=await frameFor(p);if(viewing===p)$('#vFrame').src=f.png;
  $('#vBy').hidden=true}
$('#vEdit').onclick=()=>{if(viewing)openEdit(viewing,false)};
// Elegir cuál de los tres monumentos de la ciudad sale
function openMonPicker(p){const S=setFor(p);if(!S||S.items.length<2||!canWrite)return false;$('#monCity').textContent=esName(p.name);renderMon(p);openSheet('#monSheet');return true}
// Miniaturas de los monumentos (se dibujan una vez y se guardan)
let thumbR=null;const thumbs=new Map();
function heroThumb(k){if(thumbs.has(k))return thumbs.get(k);try{if(!thumbR){thumbR=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});thumbR.setSize(220,220);thumbR.setPixelRatio(1)}
  const sc2=new THREE.Scene();sc2.add(new THREE.HemisphereLight(0xf6edff,0x6d5fa0,1.8));const dl=new THREE.DirectionalLight(0xffe7cc,2.2);dl.position.set(-1,2,2);sc2.add(dl);
  const g=buildHero(k,THREE);sc2.add(g);const bb=new THREE.Box3().setFromObject(g),c=new THREE.Vector3(),sz=new THREE.Vector3();bb.getCenter(c);bb.getSize(sz);const m=Math.max(sz.x,sz.y,sz.z);
  const cam=new THREE.PerspectiveCamera(30,1,m*.01,m*20);cam.position.set(c.x+m*1.25,c.y+m*.75,c.z+m*1.85);cam.lookAt(c);thumbR.render(sc2,cam);const url=thumbR.domElement.toDataURL('image/png');
  g.traverse(o=>{if(o.geometry)o.geometry.dispose()});thumbs.set(k,url);return url}catch(e){return ''}}
const treeIcon='<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="24" cy="30" r="13" fill="#7fd39a"/><circle cx="40" cy="26" r="15" fill="#5cc97e"/><circle cx="34" cy="38" r="12" fill="#8ee39a"/><rect x="31" y="42" width="4" height="14" rx="2" fill="#c9a98a"/><circle cx="22" cy="26" r="2.4" fill="#ffbfd3"/><circle cx="44" cy="22" r="2.4" fill="#ffe08a"/></svg>';
function renderMon(p){const S=setFor(p),box=$('#vMon'),ch=$('#vMonChips');ch.replaceChildren();if(!S||S.items.length<2){box.hidden=true;return}box.hidden=false;
  const cur=monFor(p,S)[0];
  for(const [k,name] of S.items.slice(0,3)){const b=document.createElement('button');b.className='moncard';b.setAttribute('aria-pressed',k===cur);b.disabled=!canWrite;
    if(k==='none'){const ic=document.createElement('span');ic.className='ic';ic.innerHTML=treeIcon;b.append(ic)}else{const im=document.createElement('img');im.alt='';im.src=heroThumb(k);b.append(im)}
    b.append(document.createTextNode(name));
    b.onclick=async()=>{if(k===cur)return;p.mon=k;const pl=places.find(x=>x.id===p.id);if(pl&&pl!==p)pl.mon=k;renderMon(p);refresh();if(monFromEdit){monFromEdit.e.mon=k;setTimeout(backToEdit,420)}try{await savePlace(p)}catch(e){toast(saveErr(e),'err',0)}};ch.append(b)}}
/* ---------- ajustar foto ---------- */
let adj=null;
async function openAdjust(p,inEdit){const img=await loadImg(photoSrc(p));if(!img)return;adj={p,img,inEdit,crop:{x:0,y:0,z:1,...(p.crop||{})},ptrs:new Map()};
  $('#adjZoom').value=adj.crop.z;drawAdj();openSheet('#adjSheet')}
function drawAdj(){if(!adj)return;const cv=$('#adjCv');drawFrame({...adj.p,crop:adj.crop},adj.img,cv);const f=cv._fit;if(f){adj.crop.x=Math.max(-f.mx,Math.min(f.mx,adj.crop.x));adj.crop.y=Math.max(-f.my,Math.min(f.my,adj.crop.y))}}
{const cv=$('#adjCv');let last=null,dist0=0,z0=1;
  cv.addEventListener('pointerdown',e=>{if(!adj)return;cv.setPointerCapture(e.pointerId);adj.ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(adj.ptrs.size===2){const [a,b]=[...adj.ptrs.values()];dist0=Math.hypot(a.x-b.x,a.y-b.y);z0=adj.crop.z}last={x:e.clientX,y:e.clientY}});
  cv.addEventListener('pointermove',e=>{if(!adj||!adj.ptrs.has(e.pointerId))return;adj.ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});const k=FW/cv.clientWidth,f=cv._fit||{iw:270,ih:330};
    if(adj.ptrs.size>=2){const [a,b]=[...adj.ptrs.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);if(dist0>0){adj.crop.z=Math.min(4,Math.max(1,z0*d/dist0));$('#adjZoom').value=adj.crop.z}}
    else if(last){adj.crop.x+=(e.clientX-last.x)*k/f.iw;adj.crop.y+=(e.clientY-last.y)*k/f.ih}
    last={x:e.clientX,y:e.clientY};drawAdj()});
  const up=e=>{if(!adj)return;adj.ptrs.delete(e.pointerId);last=adj.ptrs.size?[...adj.ptrs.values()][0]:null;dist0=0};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{if(!adj)return;e.preventDefault();adj.crop.z=Math.min(4,Math.max(1,adj.crop.z*(e.deltaY<0?1.06:1/1.06)));$('#adjZoom').value=adj.crop.z;drawAdj()},{passive:false})}
$('#adjZoom').oninput=e=>{if(!adj)return;adj.crop.z=+e.target.value;drawAdj()};
$('#adjReset').onclick=()=>{if(!adj)return;adj.crop={x:0,y:0,z:1};$('#adjZoom').value=1;drawAdj()};
$('#adjSave').onclick=async()=>{if(!adj)return;if(adj.inEdit){editCrop={...adj.crop};adj=null;openSheet('#editSheet');renderEditPhoto();return}const p=adj.p;p.crop={...adj.crop};const pl=places.find(x=>x.id===p.id);if(pl)pl.crop=p.crop;
  const b=$('#adjSave');b.disabled=true;try{await savePlace(p)}catch(e){toast(saveErr(e),'err',0)}b.disabled=false;adj=null;syncMarks();openView(p)};
$('#vAdjust').onclick=()=>{if(viewing)openAdjust(viewing)};
// Ajustar la foto se hace desde Editar
$('#eAdjust').onclick=()=>{const e=editing;if(!e)return;const src=pending?pending.toDataURL('image/jpeg',.85):'';const same={id:e.id||e.tmpId,frame:editFrame||e.frame,name:$('#eName').value.trim()||e.name||''};openAdjust(pending?{...e,...same,photoUrl:'',photoId:'',photoData:src,crop:editCrop||undefined}:{...e,...same,crop:editCrop||e.crop},true)};
$('#vReroll').onclick=async()=>{const p=viewing;if(!p||!canWrite)return;p.frame=Math.random().toString(36).slice(2,8);
  const f=await frameFor(p);if(viewing===p)$('#vFrame').src=f.png;const pl=places.find(x=>x.id===p.id);if(pl)pl.frame=p.frame;syncMarks();
  try{await savePlace(p)}catch(e){toast(saveErr(e),'err',0)}};
$('#vClose').onclick=()=>{if(viewing)enterClose(viewing)};
$('#closeBack').onclick=()=>exitClose();
$('#vDel').onclick=async()=>{const b=$('#vDel');if(!b.dataset.armed){b.dataset.armed='1';b.textContent='Toca otra vez para quitarlo';return}
  const p=viewing;if(!p)return;try{await deletePlace(p);if(selected===p.id)selected=null;closeSheets()}catch(e){b.textContent='No se ha podido quitar'}};
async function renderGrid(){const gd=$('#grid');gd.replaceChildren();$('#lSub').textContent=statsText();
  const dk=p=>{const d=String(p.date||'').trim();let m=d.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);if(m)return +m[1]*1e4+ +m[2]*100+ +m[3];m=d.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})/);if(m){let y=+m[3];if(y<100)y+=2000;return y*1e4+ +m[2]*100+ +m[1]}return 0};
  const ts=p=>{const c=p.created;return typeof c==='number'?c:c&&c.seconds?c.seconds*1e3:c&&c.toMillis?c.toMillis():0};
  // de más reciente a más antiguo; los que no tienen fecha, al final
  const sorted=[...places].sort((a,b)=>(dk(b)-dk(a))||(ts(b)-ts(a)));
  if(!sorted.length){const d=document.createElement('p');d.className='none';d.textContent='Todavía no hay recuerdos. Añade tu primer lugar y aparecerá aquí con su marco.';gd.append(d);return}
  for(const p of sorted){const b=document.createElement('button'),im=document.createElement('img'),bb=document.createElement('b'),sm=document.createElement('small');
    im.alt='';b.setAttribute('aria-label',esName(p.name));sm.textContent=fmtDate(p.date)||country(p.cc);b.append(im,sm);gd.append(b);
    b.onclick=()=>goPlace(p);frameFor(p).then(f=>{im.src=f.png})}}
function statsText(){const n=places.length,c=new Set(places.map(p=>p.cc).filter(Boolean)).size;return`${n} ${n===1?'lugar':'lugares'} · ${c} ${c===1?'país':'países'}`}
// Aviso del mundo vacío: solo cuando de verdad no hay lugares (no mientras cargan) y nunca al abrir un regalo.
let emptyT=0,emptyClosed=false;function updEmpty(){clearTimeout(emptyT);const el=$('#empty');if(places.length>0||!canWrite||giftView||emptyClosed){el.hidden=true;return}emptyT=setTimeout(()=>{el.hidden=!(revealReady&&places.length===0&&canWrite&&!giftView&&!emptyClosed)},1800)}
$('#viewSheet').addEventListener('scroll',e=>{$('#vHeadName').style.opacity=e.target.scrollTop>220?1:0},{passive:true});
$('#vMonBtn').onclick=()=>{if(viewing)openMonPicker(viewing)};
$('#eMon').onclick=()=>{const e=editing;if(!e)return;const pl=places.find(x=>x.id===e.id)||e;monFromEdit={e,pending,editCrop,editFrame};openMonPicker(pl)};
function backToEdit(){const m=monFromEdit;monFromEdit=null;if(!m)return;editing=m.e;pending=m.pending;editCrop=m.editCrop;editFrame=m.editFrame;openSheet('#editSheet');renderEditPhoto()}
$('#eDel').onclick=async()=>{const b=$('#eDel');if(!b.dataset.armed){b.dataset.armed='1';b.textContent='Toca otra vez para quitarlo';return}
  const p=editing&&places.find(x=>x.id===editing.id);if(!p)return;try{await deletePlace(p);if(selected===p.id)selected=null;closeSheets()}catch(e){b.textContent='No se ha podido quitar'}};
$('#emptyX').onclick=()=>{emptyClosed=true;$('#empty').hidden=true};
function refresh(){syncPlaces();$('#stats').textContent=statsText();$('#count').textContent=places.length;updEmpty();syncMarks();
  if(selected&&!places.find(x=>x.id===selected))selected=null;if($('#listSheet').classList.contains('show'))renderGrid()}
function markReady(){revealReady=true}

/* ---------- música ---------- */
const inArtifact=!!(window.claude&&window.claude.use);
let music=null;
music=initMusic({openSheet:id=>openSheet(id),
  loadSong:async()=>{if(coll||giftView)return null;try{return await idb.get('song')}catch(e){return null}},
  saveSong:async(blob,name)=>{if(coll)return false;try{await idb.set('song',{blob,name});return true}catch(e){return false}},
  saveChoice:c=>{if(canWrite&&!giftView)saveMeta({music:c})}});

/* ---------- regalo ---------- */
const demoMode=location.hash==='#demo';let giftView=null,giftPaper=PAPERS[0].id,giftPlayed=false;
const b64u={enc:u8=>{let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},
  dec:t=>{t=t.replace(/-/g,'+').replace(/_/g,'/');const b=atob(t);const u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}};
async function pack(obj){const data=new TextEncoder().encode(JSON.stringify(obj));if(!window.CompressionStream)return'j'+b64u.enc(data);
  const cs=new Blob([data]).stream().pipeThrough(new CompressionStream('deflate-raw'));return'z'+b64u.enc(new Uint8Array(await new Response(cs).arrayBuffer()))}
async function unpack(t){const kind=t[0],u=b64u.dec(t.slice(1));let txt;if(kind==='z'){const ds=new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'));txt=await new Response(ds).text()}else txt=new TextDecoder().decode(u);return JSON.parse(txt)}
async function thumb(src){const im=await loadImg(src);if(!im)return'';const s=Math.min(1,180/Math.max(im.naturalWidth,im.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*s);c.height=Math.round(im.naturalHeight*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.6)}
function renderPapers(){const box=$('#papers');box.replaceChildren();for(const p of PAPERS){const b=document.createElement('button'),sw=document.createElement('span'),t=document.createElement('span');
  sw.className='sw';sw.setAttribute('style',paperStyle(p));b.title=p.name;b.setAttribute('aria-label',p.name);sw.style.setProperty('--rib',p.ribbon);t.textContent=p.name;b.append(sw,t);b.setAttribute('aria-pressed',p.id===giftPaper);b.onclick=()=>{giftPaper=p.id;renderPapers()};box.append(b)}
  const pv=$('#gPreview');pv.replaceChildren();giftBox(paperById(giftPaper),pv)}
$('#giftBtn').onclick=()=>{$('#gActions').hidden=false;let dr=null;try{dr=JSON.parse(localStorage.getItem('nm-gift-draft')||'null')}catch(e){}const g=dr||worldMeta.gift||{};giftPaper=g.paper||giftPaper;$('#gTo').value=g.to||'';$('#gFrom').value=g.from||'';$('#gMsg').value=g.msg||'';$('#gStatus').textContent='';$('#gResult').replaceChildren();renderPapers();openSheet('#giftSheet')};
const giftData=()=>({paper:giftPaper,to:$('#gTo').value.trim().slice(0,60),from:$('#gFrom').value.trim().slice(0,60),msg:$('#gMsg').value.trim().slice(0,600)});
// el regalo se guarda como borrador mientras lo preparas, así no se pierde si cierras
const saveGiftDraft=()=>{try{localStorage.setItem('nm-gift-draft',JSON.stringify(giftData()))}catch(e){}};
for(const id of ['#gTo','#gFrom','#gMsg'])$(id).addEventListener('input',saveGiftDraft);$('#papers').addEventListener('click',()=>setTimeout(saveGiftDraft,0));
// vista previa: la X vuelve a editar; al final, guardar como borrador o mandarlo ya
$('#gDraft').onclick=()=>{saveGiftDraft();closeSheets();toast('Borrador guardado')};
$('#gTry').onclick=async()=>{saveGiftDraft();document.querySelectorAll('.sheet.show').forEach(x=>x.classList.remove('show'));$('#veil')&&$('#veil').classList.remove('show');
  const act=await playGift(giftData(),{preview:true});
  if(act==='draft'){saveGiftDraft();toast('Borrador guardado');return}
  openSheet('#giftSheet');if(act==='send')$('#gMake').click()};
$('#gMake').onclick=async()=>{const g=giftData();const btn=$('#gMake');btn.disabled=true;const res=$('#gResult');res.replaceChildren();
  try{
    if(cloud){$('#gStatus').textContent='Envolviendo…';const id=await cloud.makeGift(g);let inv='';try{inv=await cloud.invite()}catch(e){}worldMeta.gift=g;try{localStorage.removeItem('nm-gift-draft')}catch(e){}$('#gStatus').textContent='';showLink(res,location.origin+location.pathname+'#regalo='+id+(inv?'.'+inv:''),'Te he hecho un regalo')}
    else if(coll){await saveMeta({gift:g});try{history.replaceState(null,'','#regalo')}catch(e){location.hash='regalo'}
      const p=document.createElement('p');p.className='linkbox';p.textContent='Listo. Ahora comparte esta página desde el botón Compartir de Claude. Quien la abra con ese enlace verá primero el regalo envuelto. Dale acceso como Editor si quieres que también pueda añadir lugares.';res.append(p)}
    else{$('#gStatus').textContent='Envolviendo…';const ps=[];let photos=0;
      for(const pl of places){const o={n:pl.name,a:+(+pl.lat).toFixed(3),o:+(+pl.lon).toFixed(3),c:pl.cc||'',r:pl.reg||'',d:pl.date||'',t:noteList(pl).map(x=>x.t).join('\n\n'),i:pl.id};const src=photoSrc(pl);if(src&&photos<16){o.f=await thumb(src);if(o.f)photos++}ps.push(o)}
      const code=await pack({v:1,g,title:$('#titleTx').textContent,music:worldMeta.music||'',p:ps});
      const url=location.origin+location.pathname+'#regalo='+code;await saveMeta({gift:g});$('#gStatus').textContent='';
      showLink(res,url,'Te he hecho un regalo');if(photos<places.filter(x=>photoSrc(x)).length){const n=document.createElement('p');n.className='status';n.textContent='Sin cuenta, el enlace solo puede llevar 16 fotos en pequeñito. Con la cuenta activada van todas.';res.append(n)}}
  }catch(e){$('#gStatus').textContent='No se ha podido preparar el regalo.'}btn.disabled=false;if($('#gResult').querySelector('.send'))$('#gActions').hidden=true};
function showLink(res,url,text,label='Enviar regalo'){const b=document.createElement('button');b.className='primary wide send';b.textContent=label;
  const note=document.createElement('p');note.className='status';
  b.onclick=async()=>{if(navigator.share){try{await navigator.share({title:$('#titleTx').textContent,text,url});return}catch(e){if(e&&e.name==='AbortError')return}}
    try{await navigator.clipboard.writeText(url);note.textContent='Enlace copiado. Pégalo donde quieras mandarlo.'}catch(e){note.textContent='No se ha podido compartir desde este navegador.'}};
  res.append(b,note)}
function introReveal(){giftLift=.2;if(music&&music.hasChoice)music.play();if(closeMode)exitClose(true);const d0=fit*7;camera.position.setLength(d0);controls.autoRotate=!reduce;controls.autoRotateSpeed=6;
  const t0=performance.now();const slow=()=>{const k=Math.min(1,(performance.now()-t0)/3500);controls.autoRotateSpeed=6-5.6*k;if(k<1)requestAnimationFrame(slow)};if(!reduce)slow();else controls.autoRotateSpeed=.3;
  const dir=camera.position.clone().normalize();fly={from:dir,to:dir,d0,d1:fit*1.05,t0,ms:reduce?1:3200,zoom:true};replayReveal(450,1400)}
function maybeOpenGift(){if(giftPlayed||location.hash!=='#regalo'||!worldMeta.gift)return;giftPlayed=true;playGift(worldMeta.gift,{onOpen:introReveal})}
$('#gBannerOwn').onclick=()=>{history.replaceState(null,'',location.pathname);location.reload()};

/* ---------- cuenta (Firebase) ---------- */
let signUp=false;
function loginMode(up){signUp=up;$('#lTitle').textContent=up?'Crear cuenta':'Entrar';$('#lName').parentElement.hidden=!up;$('#lGo').textContent=up?'Crear cuenta':'Entrar';
  $('#lSwitch').textContent=up?'Ya tengo cuenta':'Crear una cuenta nueva';$('#lForgot').hidden=up;$('#lPass').autocomplete=up?'new-password':'current-password';$('#lMsg').textContent=''}
$('#lSwitch').onclick=()=>loginMode(!signUp);
$('#lGoogle').onclick=async()=>{$('#lMsg').textContent='';try{await signInGoogle()}catch(e){$('#lMsg').textContent=authError(e)}};
$('#lForm').onsubmit=async e=>{e.preventDefault();const em=$('#lEmail').value.trim(),pw=$('#lPass').value;$('#lMsg').textContent='';$('#lGo').disabled=true;
  try{if(signUp)await signUpEmail(em,pw,$('#lName').value.trim());else await signInEmail(em,pw)}catch(err){$('#lMsg').textContent=authError(err)}$('#lGo').disabled=false};
$('#lForgot').onclick=async()=>{const em=$('#lEmail').value.trim();if(!em){$('#lMsg').textContent='Escribe tu email y vuelve a tocar aquí.';return}
  try{await resetPassword(em);$('#lMsg').textContent='Te he enviado un email para cambiar la contraseña.'}catch(e){$('#lMsg').textContent=authError(e)}};

let localStart=null;
async function startCloud(local){localStart=local;setSync('Conectando…');loginMode(false);
  await new Promise(res=>{let first=true;onUser(async u=>{
    if(cloud){cloud.stop();cloud=null}
    cloudUser=u;$('#acct').hidden=!u;if(u){const av=$('#acctAv');av.replaceChildren();if(u.photoURL){const im=document.createElement('img');im.src=u.photoURL;im.alt='';im.referrerPolicy='no-referrer';av.append(im)}else av.textContent=((u.displayName||u.email||'?').trim()[0]||'?').toUpperCase()}
    if(!u){places=[];refresh();$('#login').hidden=false;setSync('');if(first){first=false;res()}return}
    $('#login').hidden=true;setSync('Abriendo tu mundo…');
    try{const m=location.hash.match(/^#unirse=([A-Za-z0-9]+)$/);let code=m&&m[1];try{code=code||localStorage.getItem('nm-join')}catch(e){}if(code){await joinWorld(u,code);try{localStorage.removeItem('nm-join')}catch(e){}history.replaceState(null,'',location.pathname);setSync('Ya formas parte de este mundo')}}catch(e){setSync('Ese enlace de invitación no funciona')}
    let firstPlaces=true;
    try{cloud=await openWorld(u,{onPlaces:ps=>{places=ps;refresh();if(firstPlaces){firstPlaces=false;setSync('');markReady();migrateLocal()}},onMeta:d=>applyMeta(d,true),onError:e=>toast('No se puede sincronizar: '+saveErr(e),'err',0)})}
    catch(e){toast('No se ha podido abrir tu mundo. '+saveErr(e),'err',0);markReady()}
    if(first){first=false;res()}})}).catch(()=>{})}
async function migrateLocal(){try{const loc=await localRead();if(!loc.length||places.length)return;setSync('Subiendo los lugares de este navegador…');
  for(const p of loc){if(p&&p.id&&typeof p.lat==='number')await savePlace({...p,by:cloudUser.uid,byName:myName()},p.photoData||undefined)}
  await idb.set('places',[]);setSync('')}catch(e){setSync('')}}
$('#acct').onclick=()=>{$('#aWho').textContent=cloudUser?(cloudUser.displayName?cloudUser.displayName+' · ':'')+(cloudUser.email||''):'';$('#aResult').replaceChildren();$('#aWorldName').textContent=$('#titleTx').textContent;openSheet('#acctSheet')};
$('#aInvite').onclick=async()=>{if(!cloud)return;const res=$('#aResult');res.replaceChildren();try{const code=await cloud.invite();showLink(res,location.origin+location.pathname+'#unirse='+code,'Únete a nuestro mundo','Enviar invitación')}catch(e){const p=document.createElement('p');p.className='status';p.textContent='No se ha podido crear la invitación.';res.append(p)}};
$('#aOut').onclick=async()=>{if(pendingSaves>0){toast('Espera un momento, aún estoy guardando.','busy');return}closeSheets();await signOut();toast('Sesión cerrada')};
const emailUser=()=>cloudUser&&!cloudUser.providerData.some(p=>p.providerId==='google.com');
$('#aDel').onclick=()=>{$('#aDelBox').hidden=false;$('#aPassF').hidden=!emailUser();$('#aPass').value='';$('#aDelMsg').textContent='';$('#aDelBox').scrollIntoView({block:'nearest',behavior:'smooth'})};
$('#aDelNo').onclick=()=>{$('#aDelBox').hidden=true};
$('#aDelYes').onclick=async()=>{if(!cloudUser)return;const b=$('#aDelYes'),msg=$('#aDelMsg');const pw=$('#aPass').value;
  if(emailUser()&&!pw){msg.textContent='Escribe tu contraseña para confirmar.';$('#aPass').focus();return}
  b.disabled=true;msg.textContent='Borrando…';
  try{if(cloud){cloud.stop();cloud=null}await deleteAccount(cloudUser,pw||null);
    try{await idb.set('places',[]);await idb.set('meta',null);localStorage.removeItem(LS)}catch(e){}
    msg.textContent='';closeSheets();toast('Cuenta borrada');setTimeout(()=>location.reload(),1200)}
  catch(e){msg.textContent=authError(e);b.disabled=false}};
// Teclado del móvil: mide el hueco que queda y sube la hoja para que no tape lo que escribes.
if(window.visualViewport){const vv=visualViewport,root=document.documentElement;
  const fit=()=>{root.style.setProperty('--kb','0px');root.style.setProperty('--vvh',vv.height+'px')};
  vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);fit()}
// Con el teclado del móvil la hoja ocupa justo la parte visible de la pantalla, pegada arriba.
// Solo usamos visualViewport (lo único fiable en iOS) y no movemos la página.
const coarse=matchMedia('(pointer:coarse)').matches;
const kbSync=()=>{if(!window.visualViewport)return;const r=document.documentElement;r.style.setProperty('--vvt',visualViewport.offsetTop+'px');r.style.setProperty('--vvh',visualViewport.height+'px')};
if(window.visualViewport){visualViewport.addEventListener('resize',kbSync);visualViewport.addEventListener('scroll',kbSync)}
document.addEventListener('focusin',e=>{const el=e.target;if(!coarse||!el.matches||!el.matches('.sheet input:not([type=file]),.sheet textarea'))return;const sh=el.closest('.sheet');kbSync();sh.classList.add('kbd');
  setTimeout(()=>{kbSync();const sc=el.closest('.vscroll')||sh;const a=el.getBoundingClientRect(),b=sc.getBoundingClientRect();if(a.bottom>b.bottom-20||a.top<b.top)sc.scrollBy({top:a.top-b.top-90})},350)});
document.addEventListener('focusout',e=>{const sh=e.target.closest&&e.target.closest('.sheet');if(!sh)return;setTimeout(()=>{const f=document.activeElement;if(!(f&&sh.contains(f)&&f.matches('input,textarea')))sh.classList.remove('kbd');kbSync()},120)});

(async()=>{
  const h=location.hash;
  // Si vienes de un enlace de regalo, lo primero que ves es el regalo: una pantalla de espera mientras llega, nunca el mundo vacío
  let gLoad=null;
  if(h.startsWith('#regalo=')){gLoad=document.createElement('div');gLoad.className='gift-ov gift-wait';gLoad.innerHTML='<div class="gift-stage"><p class="gift-kicker">Tienes un regalo</p><div class="gw-dots"><i></i><i></i><i></i></div><p class="gift-hint">Abriendo tu regalo…</p></div>';document.body.append(gLoad);document.body.classList.add('gifting')}
  const giftFail=()=>{if(!gLoad)return;gLoad.querySelector('.gift-stage').innerHTML='<p class="gift-kicker">Tienes un regalo</p><p class="gift-hint">No he podido abrirlo. Revisa la conexión y vuelve a intentarlo.</p><button class="gift-go in" id="gRetry">Volver a intentarlo</button>';gLoad.querySelector('#gRetry').onclick=()=>location.reload()};
  const tryGift=async(fn)=>{let last;for(let i=0;i<4;i++){try{return await Promise.race([fn(),new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),25000))])}catch(e){last=e;await new Promise(r=>setTimeout(r,800*(i+1)))}}throw last};
  if(h.startsWith('#regalo=')&&h.includes('.')&&cloudConfigured){try{const [wid,gid,inv]=h.slice(8).split('.');const d=await tryGift(()=>openGift(wid,gid));giftJoin=inv||'';
    giftView={title:d.title||'Nuestro mundo',music:d.music,gift:d.gift||{},places:d.places.filter(p=>typeof p.lat==='number')};$('#giftBanner').hidden=false;if(giftJoin){$('#gBannerOwn').textContent='Crear cuenta y editar juntos';$('#gBannerOwn').onclick=()=>{try{localStorage.setItem('nm-join',giftJoin)}catch(e){}location.hash='#unirse='+giftJoin;location.reload()}}}catch(e){giftView=null;giftFail();return}}
  else if(h.startsWith('#regalo=')){try{const d=await unpack(h.slice(8));
    giftView={title:d.title||'Nuestro mundo',music:d.music||'',gift:d.g||{},places:(d.p||[]).map(o=>({id:o.i||('g'+hash(o.n+o.a+o.o)),kind:'place',name:o.n,lat:o.a,lon:o.o,cc:o.c,reg:o.r,date:o.d,note:o.t,photoData:o.f||''}))};
    $('#giftBanner').hidden=false}catch(e){giftView=null;giftFail();return}}
  // Mundo de ejemplo: #demo enseña 16 ciudades desbloqueadas con fotos al azar (no toca tus datos)
  if(h==='#demo'){const pick16=['Barcelona','París','Londres','Roma','Nueva York','Tokio','Lisboa','Ámsterdam','Praga','Sevilla','Oslo','Estambul','Granada','Berlín','Cracovia','Valencia'];
    const notes=['El mejor café de nuestra vida.','Nos perdimos y fue lo mejor del viaje.','Llovió todo el rato y nos dio igual.','Atardecer desde el mirador.','Cenamos en la calle y bailamos.','La foto que no salió movida.','Volveríamos mañana.',''];
    const rr=mulb(Date.now()%100000);giftView={title:'Mundo de ejemplo',music:'',gift:{},places:pick16.map((c,i)=>{const S=SETS.find(x=>x.city===c);const y=2015+Math.floor(rr()*11),m=1+Math.floor(rr()*12),d=1+Math.floor(rr()*28);
      const CC={Barcelona:'ES',Sevilla:'ES',Granada:'ES',Valencia:'ES','París':'FR',Londres:'GB',Roma:'IT','Nueva York':'US',Tokio:'JP',Lisboa:'PT','Ámsterdam':'NL',Praga:'CZ',Oslo:'NO',Estambul:'TR','Berlín':'DE',Cracovia:'PL'};
      return{id:'demo'+i,kind:'place',name:c,lat:S.lat,lon:S.lon,cc:CC[c]||'',date:`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`,note:notes[Math.floor(rr()*notes.length)],
        photoUrl:`https://picsum.photos/seed/${encodeURIComponent(c+Math.floor(rr()*999))}/600/750`,frame:String(Math.floor(rr()*1e6)),mon:S.items[Math.floor(rr()*S.items.length)][0]}})}}
  refresh();await initStore();
  if(giftView&&h==='#demo'){giftPlayed=true;introReveal()}else if(giftView){giftPlayed=true;const pg=playGift(giftView.gift,{onOpen:introReveal});if(gLoad){const g=gLoad;setTimeout(()=>g.remove(),60)}await pg}else if(h==='#regalo'&&!coll&&worldMeta.gift){maybeOpenGift()}
})();
document.fonts&&document.fonts.load('italic 600 40px "Cormorant Garamond"').then(()=>{frameCache.clear();for(const m of marks.values())m.k='';syncMarks()}).catch(()=>{});
}

// La lista de lugares se baja en segundo plano al poco de abrir, para que al buscar ya esté lista
setTimeout(()=>{(window.requestIdleCallback||setTimeout)(()=>loadIndex().catch(()=>{}))},3500);
