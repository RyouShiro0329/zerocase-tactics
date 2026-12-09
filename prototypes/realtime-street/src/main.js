import * as THREE from 'three';
import { ITEMS, WPN, MELEE, INV, add as invAdd, take as invTake, count as invCount, initAudio, play, groan, rain as rainLoop, setListener, bindBag, openBag, closeBag, bagOpen, renderBag } from './gear.js';
import { F, W, H, I, inb, U, hash, SOLID, OPQ, DOORS, applyDoors, solidAt, opaqueAt, los, BLD, COMP, BH, CH, bakeChunk, buildObjects, LIGHTS, EMIT, FLAMES, SPOTMARK, animateDoors, LIT, computeLit, M, box, extraDecals } from './world.js';

const $ = id => document.getElementById(id);
const rnd = (a, b) => a + Math.random() * (b - a), rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* =============== 畫面方向 =============== */
const root = $('root');
let rotated = false;
function orient() {
  const portrait = innerHeight > innerWidth;
  $('rotq').style.display = portrait && !rotated ? 'flex' : 'none';
  if (!portrait && rotated) { rotated = false; root.classList.remove('rot'); }
  resize();
}
$('rotGo').onclick = () => { rotated = true; root.classList.add('rot'); orient(); };
const vw = () => rotated ? innerHeight : innerWidth, vh = () => rotated ? innerWidth : innerHeight;
function local(e) { return rotated ? [e.clientY, innerWidth - e.clientX] : [e.clientX, e.clientY]; }

/* =============== 渲染器 =============== */
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x000000);
const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 200);
const CAMDIR = new THREE.Vector3(1, 1.25, 1).normalize();
let viewH = 7.5;
const camT = new THREE.Vector3();
let rt = null, dpr = 1;
const post = new THREE.ShaderMaterial({
  uniforms: { tC: { value: null }, tD: { value: null }, tFog: { value: null }, uInv: { value: new THREE.Matrix4() }, uMap: { value: new THREE.Vector2(W, H) }, uT: { value: 0 }, uRain: { value: 1 }, uExp: { value: 1.35 }, uRes: { value: new THREE.Vector2(1, 1) }, uHurt: { value: 0 } },
  vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader: `precision highp float;varying vec2 vUv;
uniform sampler2D tC,tD,tFog;uniform mat4 uInv;uniform vec2 uMap,uRes;uniform float uT,uRain,uExp,uHurt;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){
 vec3 c=texture2D(tC,vUv).rgb;float d=texture2D(tD,vUv).x;
 vec4 wp=uInv*vec4(vUv*2.-1.,d*2.-1.,1.);wp/=wp.w;
 vec2 fg=texture2D(tFog,wp.xz/uMap).rg;float f=wp.y>.75?fg.g:fg.r;if(d>=.9999)f=0.;
 vec3 col=aces(c*uExp);
 float vis=smoothstep(.45,.95,f),seen=smoothstep(.04,.3,f);
 float l=dot(col,vec3(.3,.59,.11));vec3 mem=mix(vec3(l),col,.2)*.38*vec3(.82,.9,1.05);
 col=mix(mem*seen,col,vis);
 vec2 px=vUv*uRes;
 if(uRain>.5){vec3 r=vec3(0.);for(int k=0;k<3;k++){float s=1.+float(k)*.7;vec2 g=vec2(px.x,uRes.y-px.y)/vec2(8.*s,60.*s);g.y-=uT*(6.+float(k)*1.7);g.x+=g.y*.25;vec2 cl=floor(g),fr=fract(g);float hh=.15+.7*h(cl+float(k)*17.);float on=step(.55,h(cl+3.1));
  float ln=smoothstep(.05,0.,abs(fr.x-hh))*smoothstep(0.,.35,fr.y)*smoothstep(1.,.55,fr.y);r+=vec3(.6,.66,.75)*ln*on*(.075-float(k)*.02);}col+=r;}
 vec2 q=vUv-.5;col*=1.-dot(q,q)*.9;
 col=mix(col,col*vec3(1.,.35,.3)+vec3(.25,0.,0.)*length(q),uHurt*smoothstep(.2,.7,length(q)));
 col=pow(col,vec3(1./2.2));col+=(h(px+fract(uT))-.5)*.025;
 gl_FragColor=vec4(col,1.);}`
});
const postScene = new THREE.Scene(), postCam = new THREE.Camera();
postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post));
let HQ = true;
function resize() {
  const w = vw(), h = vh(); dpr = Math.min(devicePixelRatio || 1, HQ ? 1.75 : 1.1);
  renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
  canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
  const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
  if (rt) { rt.depthTexture.dispose(); rt.dispose(); }
  rt = new THREE.WebGLRenderTarget(pw, ph, { type: THREE.HalfFloatType, samples: HQ ? 4 : 0 });
  rt.depthTexture = new THREE.DepthTexture(pw, ph); rt.depthTexture.type = THREE.UnsignedIntType;
  post.uniforms.tC.value = rt.texture; post.uniforms.tD.value = rt.depthTexture; post.uniforms.uRes.value.set(pw, ph);
  updateCam();
}
function updateCam() {
  const a = vw() / vh(); cam.left = -viewH * a / 2; cam.right = viewH * a / 2; cam.top = viewH / 2; cam.bottom = -viewH / 2; cam.updateProjectionMatrix();
  cam.position.copy(camT).addScaledVector(CAMDIR, 60); cam.lookAt(camT); cam.updateMatrixWorld();
}

/* =============== 燈光 =============== */
const hemi = new THREE.HemisphereLight(0x6a7aa0, 0x1a1814, .95); scene.add(hemi);
const moon = new THREE.DirectionalLight(0x9ab0e0, .8); moon.castShadow = true; moon.shadow.mapSize.set(1536, 1536);
Object.assign(moon.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 80 }); moon.shadow.bias = -.0015; moon.shadow.normalBias = .03;
scene.add(moon, moon.target);
const flash = new THREE.SpotLight(0xfff1dc, 9, 13, .42, .55, 1); flash.castShadow = true; flash.shadow.mapSize.set(512, 512); flash.shadow.bias = -.002; flash.shadow.camera.near = .2;
scene.add(flash, flash.target);
const muzzle = new THREE.PointLight(0xffd08a, 0, 7, 2); scene.add(muzzle);
const POOL = []; for (let i = 0; i < 8; i++) { const p = new THREE.PointLight(0xffffff, 0, 6, 2); scene.add(p); POOL.push(p); }

/* =============== 世界 =============== */
for (const b of BLD) { scene.add(b.mesh); if (b.roof) scene.add(b.roof); }
scene.add(buildObjects());
computeLit();
const CHUNKS = new Map(); let gpuGround = 0;
function chunksFor(now) {
  const R = .5 * Math.hypot(viewH * vw() / vh(), viewH * 1.5) + 6, need = [];
  for (let cy = 0; cy < Math.ceil(H / CH); cy++) for (let cx = 0; cx < Math.ceil(W / CH); cx++) {
    const d = Math.hypot(cx * CH + CH / 2 - camT.x, cy * CH + CH / 2 - camT.z); if (d > R) continue;
    const k = cx + ',' + cy; let c = CHUNKS.get(k); if (c) c.last = now; else need.push([d, cx, cy, k]);
  }
  need.sort((a, b) => a[0] - b[0]);
  for (const [, cx, cy, k] of need.slice(0, 1)) { const m = bakeChunk(cx, cy); scene.add(m); CHUNKS.set(k, { m, last: now }); gpuGround += m.userData.bytes; }
  if (CHUNKS.size > 18) { const arr = [...CHUNKS.entries()].sort((a, b) => a[1].last - b[1].last); while (CHUNKS.size > 18) { const [k, c] = arr.shift(); if (c.last === now) break; scene.remove(c.m); c.m.material.map.dispose(); c.m.material.roughnessMap.dispose(); c.m.material.dispose(); c.m.geometry.dispose(); gpuGround -= c.m.userData.bytes; CHUNKS.delete(k); } }
  return need.length;
}
function rebakeAround(x, z) { const k = Math.floor(x / CH) + ',' + Math.floor(z / CH), c = CHUNKS.get(k); if (!c) return; scene.remove(c.m); c.m.material.map.dispose(); c.m.material.roughnessMap.dispose(); gpuGround -= c.m.userData.bytes; CHUNKS.delete(k); }

/* =============== 角色模型 =============== */
const S = 1.9 * U * .5;  // 人高約 0.95 單位（1.8 公尺）
function makeHuman(o) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body); body.scale.setScalar(.5);
  const mk = (w, h, d, c, x, y, z, par) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c, { roughness: .85 })); m.position.set(x, y, z); m.castShadow = true; par.add(m); return m; };
  const limb = (w, h, d, c, x, y, z) => { const p = new THREE.Group(); p.position.set(x, y, z); body.add(p); const m = mk(w, h, d, c, 0, -h / 2, 0, p); return p; };
  const legL = limb(.15, .86, .17, o.pants, -.1, .86, 0), legR = limb(.15, .86, .17, o.pants, .1, .86, 0);
  const torso = mk(.42, .62, .24, o.shirt, 0, 1.17, 0, body);
  const head = mk(.21, .25, .23, o.skin, 0, 1.62, .01, body); mk(.23, .09, .25, o.hair, 0, 1.73, -.01, body);
  if (o.longHair) mk(.22, .3, .06, o.hair, 0, 1.52, -.12, body);
  const armL = limb(.11, .62, .12, o.shirt, -.27, 1.45, 0), armR = limb(.11, .62, .12, o.shirt, .27, 1.45, 0);
  mk(.1, .1, .1, o.skin, 0, -.66, 0, armL); mk(.1, .1, .1, o.skin, 0, -.66, 0, armR);
  let gun = null;
  if (o.gun) { gun = new THREE.Group(); gun.position.set(.12, 1.32, .12); body.add(gun); mk(.06, .08, 1.05, 0x1a1816, 0, 0, .35, gun); mk(.07, .12, .35, 0x4a3020, 0, -.03, -.08, gun); }
  if (o.knife) mk(.03, .03, .3, 0xb8b8c0, 0, -.72, .12, armR);
  if (o.blood) { mk(.3, .2, .02, 0x4a0606, .05, 1.1, .125, body); }
  g.userData = { body, legL, legR, armL, armR, gun, head, torso, phase: 0 };
  return g;
}
function setGunLook() { const g = P.mesh?.userData.gun; if (!g) return; const len = { win_model70: 1.05, remington870: .95, fal: 1, mp5: .6, pistol: .25, sw_model500: .35 }[INV.firearm] || 1; g.scale.set(1, 1, len); }
function animHuman(u, dt) {
  const d = u.mesh.userData; const sp = u.moveSpeed || 0;
  d.phase += sp * dt * 9;
  const a = Math.min(1, sp * 1.4), sw = Math.sin(d.phase) * .7 * a;
  d.legL.rotation.x = sw; d.legR.rotation.x = -sw;
  if (u.isZ) { const reach = u.state === 'chase' || u.state === 'attack' ? -1.35 : -.25; d.armL.rotation.x = reach + Math.sin(d.phase * .5) * .15; d.armR.rotation.x = reach - Math.sin(d.phase * .5 + 1) * .15; d.body.rotation.z = Math.sin(d.phase * .5) * .06; d.body.rotation.x = u.state === 'attack' && u.windup > 0 ? .35 : .08; }
  else if (u === P) {
    const aiming = aim.on; d.armL.rotation.x = aiming ? -1.35 : -sw * .6 - .25; d.armR.rotation.x = aiming ? -1.25 : sw * .6 - .25; d.armL.rotation.y = aiming ? .5 : 0;
    d.gun.rotation.x = aiming ? 0 : .9; d.gun.position.set(aiming ? .05 : .2, aiming ? 1.36 : 1.2, aiming ? .2 : .05);
    if (P.relT > 0) { d.armL.rotation.x = -.9 + Math.sin(performance.now() / 120) * .15; d.gun.rotation.x = .5; }
    if (P.healT > 0) { d.armL.rotation.x = d.armR.rotation.x = -.7; }
    if (P.punchT > 0) d.armR.rotation.x = -1.6 * Math.sin((1 - P.punchT / .3) * Math.PI);
  } else { d.armL.rotation.x = -sw * .5; d.armR.rotation.x = u.aimT > 0 ? -1.4 : sw * .5; if (d.gun) d.gun.rotation.x = u.aimT > 0 ? 0 : .9; }
}

/* =============== 玩家與敵人 =============== */
const SPAWN = F.objects.find(o => o.kind === 'spawn'), EXIT = F.objects.find(o => o.kind === 'exit');
const P = { x: SPAWN.x - .5, z: SPAWN.y - .5, fx: 1, fz: 0, hp: 200, mhp: 200, st: 100, mag: 5, res: 25, band: 1, med: 0, cyc: 0, burst: 0, burstT: 0, kick: 0, swapT: 0, bleed: 0, bleedT: 0, painT: 0, infect: 0, hurtLimb: 0, healMax: 3, healId: null, bolt: 0, punchT: 0, punchCd: 0, sneak: false, relT: 0, healT: 0, r: .22, moveSpeed: 0, hurtT: 0, dead: false };
P.mesh = makeHuman({ pants: 0x2a3348, shirt: 0x5a4632, skin: 0xe8c4a8, hair: 0xd8b060, longHair: true, gun: true }); scene.add(P.mesh); setTimeout(setGunLook);
const ZTYPES = {
  infected: { name: '感染者', hp: 90, sp: .5, chase: .78, dmg: [12, 20], rng: 0 },
  knife: { name: '割喉者', hp: 100, sp: .9, chase: 1.45, dmg: [20, 30], rng: 0, human: true },
  shotgun: { name: '索命客', hp: 120, sp: .7, chase: .9, dmg: [30, 50], rng: 6.5, human: true },
};
const ZC = [[0x4a4a3e, 0x2a2a30], [0x6a2a24, 0x30302c], [0x3a4a5a, 0x222428], [0x8a8070, 0x3a3428], [0x2a3a2a, 0x2a2622], [0x7a7a80, 0x1a1a22]];
const Z = F.objects.filter(o => o.kind === 'enemy').map((o, i) => {
  const t = ZTYPES[o.enemyId] || ZTYPES.infected, c = ZC[i % ZC.length];
  const z = { t, name: t.name, x: o.x - .5, z: o.y - .5, hp: t.hp, mhp: t.hp, fx: Math.cos(i * 2.3), fz: Math.sin(i * 2.3), state: t.human ? 'idle' : (i % 3 === 0 ? 'wander' : 'idle'), r: .22, isZ: !t.human, cd: 0, windup: 0, stag: 0, path: null, pathT: 0, think: Math.random() * .3, tgt: null, lostT: 0, aimT: 0, wanderT: 0, groanT: rnd(2, 8), dead: false, deadT: 0 };
  z.mesh = makeHuman(t.human ? { pants: 0x1c1c20, shirt: o.enemyId === 'shotgun' ? 0x2a241e : 0x1e2226, skin: 0xd8b49a, hair: 0x1a1410, gun: o.enemyId === 'shotgun', knife: o.enemyId === 'knife' } : { pants: c[1], shirt: c[0], skin: 0x9aa08a, hair: 0x2a2620, blood: true });
  scene.add(z.mesh); return z;
});
const SPOTS = SPOTMARK.map(s => ({ ...s, done: false, name: s.o.name, text: s.o.interaction?.text || '', rewards: s.o.interaction?.rewards || [] }));
const STAIRS = F.objects.filter(o => o.kind === 'stairs').map(o => ({ x: o.x - .5, z: o.y - .5, ax: o.arrivalX - .5, az: o.arrivalY - .5, v: o.variant, name: o.name }));
const RWID = { ammo9: 'ammo9', med: 'med' };
const RW = { cloth: '布料', med: '急救藥', chemicals: '化學品', bandage: '繃帶', fuel: '燃料', painkiller: '止痛藥', splint: '夾板', electronics: '電子零件', metal_parts: '金屬零件', gunpowder: '火藥', antibiotic: '抗生素', ammo9: '9mm 子彈' };

/* =============== 碰撞 =============== */
function collide(u) {
  const x0 = Math.floor(u.x) - 1, z0 = Math.floor(u.z) - 1;
  for (let y = z0; y <= z0 + 2; y++) for (let x = x0; x <= x0 + 2; x++) {
    if (!solidAt(x, y)) continue;
    const nx = clamp(u.x, x, x + 1), nz = clamp(u.z, y, y + 1), dx = u.x - nx, dz = u.z - nz, d = Math.hypot(dx, dz);
    if (d < u.r) { if (d > 1e-5) { u.x = nx + dx / d * u.r; u.z = nz + dz / d * u.r; } else { u.x += (u.x - x - .5) > 0 ? .01 : -.01; } }
  }
}
function moveUnit(u, dx, dz) { const steps = Math.ceil(Math.hypot(dx, dz) / .1) || 1; for (let i = 0; i < steps; i++) { u.x += dx / steps; u.z += dz / steps; collide(u); } }

/* =============== 視野與迷霧 =============== */
const FV = 4, FW = W * FV, FHh = H * FV;
const vis = new Uint8Array(FW * FHh), seen = new Uint8Array(FW * FHh), fogT = new Uint8Array(FW * FHh * 2), fogC = new Float32Array(FW * FHh * 2), fogD = new Uint8Array(FW * FHh * 2);
const fogTex = new THREE.DataTexture(fogD, FW, FHh, THREE.RGFormat, THREE.UnsignedByteType); fogTex.magFilter = fogTex.minFilter = THREE.LinearFilter; fogTex.needsUpdate = true;
post.uniforms.tFog.value = fogTex;
const markCell = (x, z) => { for (let j = 0; j < FV; j++) for (let i = 0; i < FV; i++) vis[(z * FV + j) * FW + x * FV + i] = 1; };
function vision() {
  vis.fill(0); for (const b of BLD) b.vis = 0;
  const fa = Math.atan2(P.fz, P.fx);
  const ray = (ang, R) => {
    const cx = Math.cos(ang), cz = Math.sin(ang);
    for (let t = 0; t < R; t += .12) { const x = P.x + cx * t, z = P.z + cz * t; if (!inb(x | 0, z | 0)) return; const fx = Math.floor(x * FV), fz = Math.floor(z * FV); vis[fz * FW + fx] = 1;
      const gx = Math.floor(x), gz = Math.floor(z); if (opaqueAt(gx, gz) && t > .25) { markCell(gx, gz); const c = COMP[I(gx, gz)]; if (c >= 0) BLD[c].vis = 1; return; } }
  };
  const cone = 1.2, R = 21;
  for (let i = 0; i <= 700; i++) ray(fa - cone + 2 * cone * i / 700, R);
  for (let i = 0; i < 200; i++) ray(i / 200 * 6.283, 2.6);
  for (const b of BLD) { if (b.vis) b.seen = 1; }
  for (let i = 0; i < FW * FHh; i++) { if (vis[i]) seen[i] = 1; const v = vis[i] ? 255 : seen[i] ? 92 : 0; fogT[i * 2] = v; fogT[i * 2 + 1] = v; }
  for (const b of BLD) { const v = b.vis ? 255 : b.seen ? 105 : 0; if (!v) continue; for (const j of b.walls.concat(b.ins)) { const x = j % W, y = (j / W) | 0; for (let q = 0; q < FV; q++) for (let p = 0; p < FV; p++) { const k = ((y * FV + q) * FW + x * FV + p) * 2 + 1; if (fogT[k] < v) fogT[k] = v; } } }
}
function fogStep(dt) { const k = Math.min(1, dt * 7); for (let i = 0; i < fogC.length; i++) { fogC[i] += (fogT[i] - fogC[i]) * k; fogD[i] = fogC[i]; } fogTex.needsUpdate = true; }
const visibleAt = (x, z) => { const fx = Math.floor(x * FV), fz = Math.floor(z * FV); return fx >= 0 && fz >= 0 && fx < FW && fz < FHh && vis[fz * FW + fx] === 1; };

/* =============== 聲音：舊版音效檔 =============== */
function audio() { initAudio(); if (rainOn) rainLoop(true); }
const SNDMAP = { hit: 'flesh', step: 'step', click: 'click' };
function snd(kind, vol = 1, x, z) { if (kind === 'groan') return groan(vol, x, z); play(SNDMAP[kind] || kind, vol, x, z); }
const rainSound = on => rainLoop(on);

/* =============== 訊息與介面 =============== */
const msgs = [];
function log(t, c = '#e6e0d4') { msgs.push({ t, c, at: performance.now() }); if (msgs.length > 3) msgs.shift(); renderMsg(); }
function renderMsg() { const now = performance.now(); $('msg').innerHTML = msgs.map(m => `<div style="color:${m.c};opacity:${clamp(1 - (now - m.at - 4000) / 1500, 0, 1)}">${m.t}</div>`).join(''); }
const esc = s => s.replace(/[<>&]/g, m => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[m]));
let paused = false;
function card(title, body, btn = '繼續') { paused = true; return new Promise(r => { $('ch').textContent = title; $('cb').innerHTML = body.split(/\n\s*\n/).map(p => `<p>${esc(p)}</p>`).join(''); $('cx').textContent = btn; $('card').hidden = false; $('cx').onclick = () => { $('card').hidden = true; paused = false; last = performance.now(); r(); }; }); }
$('face').src = window.__FACE;

/* =============== 噪音 =============== */
const noiseRings = [];
function makeNoise(x, z, r, src) {
  for (const e of Z) { if (e.dead || e === src) continue; const d = Math.hypot(e.x - x, e.z - z); if (d > r) continue; if (e.state !== 'chase') { e.state = 'investigate'; e.tgt = [x + rnd(-1, 1), z + rnd(-1, 1)]; e.path = null; } }
  if (r > 3) noiseRings.push({ x, z, r, t: 0 });
}

/* =============== 尋路（A*，8 方向，不切牆角） =============== */
function astar(sx, sz, tx, tz) {
  sx |= 0; sz |= 0; tx |= 0; tz |= 0; if (!inb(tx, tz) || solidAt(tx, tz)) return null;
  const N = W * H, g = new Float32Array(N).fill(1e9), from = new Int32Array(N).fill(-1), open = [], closed = new Uint8Array(N);
  const s = I(sx, sz), t = I(tx, tz); g[s] = 0; open.push([Math.hypot(tx - sx, tz - sz), s]); let it = 0;
  while (open.length && it++ < 3000) {
    let bi = 0; for (let i = 1; i < open.length; i++) if (open[i][0] < open[bi][0]) bi = i; const [, c] = open.splice(bi, 1)[0];
    if (c === t) break; if (closed[c]) continue; closed[c] = 1; const cx = c % W, cz = (c / W) | 0;
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dz) continue; const nx = cx + dx, nz = cz + dz; if (solidAt(nx, nz)) continue; if (dx && dz && (solidAt(cx + dx, cz) || solidAt(cx, cz + dz))) continue;
      const n = I(nx, nz), ng = g[c] + (dx && dz ? 1.414 : 1); if (ng < g[n]) { g[n] = ng; from[n] = c; open.push([ng + Math.hypot(tx - nx, tz - nz), n]); } }
  }
  if (from[t] < 0) return null; const p = []; let c = t; while (c !== s && c >= 0) { p.unshift([c % W + .5, ((c / W) | 0) + .5]); c = from[c]; } return p;
}

/* =============== 射擊 =============== */
const aim = { on: false, t: 0, dx: 1, dz: 0 };
const fx3 = [];   // 彈道線、血花
const lineMat = new THREE.LineBasicMaterial({ color: 0xffd890, transparent: true });
function tracer(ax, az, bx, bz, col = 0xffd890) { const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(ax, .7, az), new THREE.Vector3(bx, .7, bz)]); const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: col, transparent: true })); scene.add(l); fx3.push({ o: l, t: 0, d: .12 }); }
function raycast(ax, az, dx, dz, R, ignore) {
  for (let t = .3; t < R; t += .05) { const x = ax + dx * t, z = az + dz * t; if (opaqueAt(Math.floor(x), Math.floor(z))) return { x, z, t, wall: true };
    for (const e of Z.concat([P])) { if (e.dead || (ignore && (ignore.has ? ignore.has(e) : e === ignore))) continue; if (Math.hypot(e.x - x, e.z - z) < e.r + .03) return { x, z, t, unit: e }; } }
  return { x: ax + dx * R, z: az + dz * R, t: R };
}
const W0 = () => WPN[INV.firearm];
const spread = () => { const w = W0(), mv = P.moveSpeed > .05 ? .08 : 0, k = clamp(aim.t / w.aimTime, 0, 1); return w.spread[0] + (w.spread[1] - w.spread[0]) * k + mv + P.kick; };
const magOf = () => INV.mags[INV.firearm] || 0;
function fire() {
  const w = W0(); if (!w || P.cyc > 0 || P.swapT > 0 || P.healT > 0 || P.burst > 0) return;
  if (P.relT > 0) { if (w.reload === 'single' && magOf() > 0) { P.relT = 0; } else return; }
  if (magOf() <= 0) { log(invCount(w.ammo) ? '沒子彈了，先裝填。' : '沒子彈了，背包裡也沒有這種彈藥。', '#e0a46a'); play('dryfire', .8); return; }
  P.burst = w.mode === 'burst' ? w.burst : 1; P.burstT = 0;
}
function shoot() {
  const w = W0(); if (magOf() <= 0) { P.burst = 0; play('dryfire', .7); return; }
  INV.mags[INV.firearm]--; P.burst--;
  const a0 = Math.atan2(aim.dz, aim.dx) + (Math.random() - .5) * 2 * spread();
  play(w.fire, 1, undefined, undefined, { jit: .05 }); muzzle.position.set(P.x + Math.cos(a0) * .5, .8, P.z + Math.sin(a0) * .5); muzzle.intensity = 34;
  if (w.shell) play(w.shell, .35, undefined, undefined, { delay: .25 + Math.random() * .2 });
  const hits = new Map();
  for (let k = 0; k < w.pel; k++) {
    const a = a0 + (w.pel > 1 ? (Math.random() - .5) * 2 * w.pelSpread : 0), dx = Math.cos(a), dz = Math.sin(a);
    let ign = new Set([P]), pen = w.pen || 1, endx = 0, endz = 0, sx = P.x, sz = P.z;
    while (pen-- > 0) { const h = raycast(sx, sz, dx, dz, w.range * 1.3, ign); endx = h.x; endz = h.z; if (!h.unit) break; const far = Math.hypot(h.x - P.x, h.z - P.z) > w.range ? .55 : 1; hits.set(h.unit, (hits.get(h.unit) || 0) + rint(...w.dmg) * far); ign.add(h.unit); sx = h.x; sz = h.z; }
    tracer(P.x + dx * .4, P.z + dz * .4, endx, endz);
  }
  for (const [u, dm0] of hits) { const head = w.pel === 1 && Math.random() < .15, dm = Math.round(dm0 * (head ? 2 : 1)); const dx = u.x - P.x, dz = u.z - P.z, l = Math.hypot(dx, dz) || 1; damage(u, dm, dx / l, dz / l, head); log(head ? `爆頭。${u.name}${u.dead ? '直接倒下' : '晃了一下'}。（-${dm}）` : `命中${u.name}。（-${dm}）`, '#ffd0a0'); }
  makeNoise(P.x, P.z, w.noise); P.kick = Math.min(.25, P.kick + w.kick * .3); aim.t *= .35;
  if (P.burst <= 0) { P.cyc = w.cycle; if (w.cyc) play(w.cyc, .8, undefined, undefined, { delay: w.cycDelay || 0 }); }
  else P.burstT = w.bi;
}
function damage(e, dm, dx, dz, head) {
  e.hp -= dm; e.stag = .45; moveUnit(e, dx * .25, dz * .25); play(head ? 'headshot' : 'flesh', head ? .9 : .7, e.x, e.z);
  if (Math.random() < .6) { extraDecals.push({ k: 'blood', x: e.x + dx * .3, y: e.z + dz * .3, s: Math.random() * 1e9 }); rebakeAround(e.x, e.z); }
  if (e.hp <= 0 && !e.dead) { e.dead = true; e.deadT = 0; e.moveSpeed = 0; } else if (e.state !== 'chase') { e.state = 'chase'; e.tgt = [P.x, P.z]; }
}
function punch() {
  const m = MELEE[INV.melee]; if (!m || P.punchCd > 0 || P.st < m.st || P.healT > 0 || P.swapT > 0) return; P.punchCd = m.cd; P.punchT = .3; P.st -= m.st;
  let best = null, bd = 1e9; for (const e of Z) { if (e.dead) continue; const dx = e.x - P.x, dz = e.z - P.z, d = Math.hypot(dx, dz); if (d > m.reach) continue; if ((dx * P.fx + dz * P.fz) / d < .45) continue; if (d < bd) { bd = d; best = e; } }
  play(m.snd, best ? 1 : .45, undefined, undefined, { rate: best ? 1 : 1.25 });
  if (best) { const dm = rint(...m.dmg); damage(best, dm, P.fx, P.fz); best.stag = m.stag; moveUnit(best, P.fx * .4, P.fz * .4); log(`${m.verb}${best.name}身上。（-${dm}）`, '#ffd0a0'); }
  makeNoise(P.x, P.z, 3.5);
}
function reload() {
  const w = W0(); if (P.relT > 0 || P.swapT > 0 || P.healT > 0 || magOf() >= w.cap) return;
  if (!invCount(w.ammo)) return log(`背包裡沒有${ITEMS[w.ammo].name}。`, '#e0a46a');
  P.relT = .001; P.burst = 0; if (w.reload === 'mag') { play(w.rl, .9); log('你換上新的彈匣。'); } else log(w.mode === 'pump' ? '你一發一發把霰彈塞進管狀彈倉。' : '你一顆一顆把子彈壓進彈倉。');
}
function equip(id) {
  if (WPN[id]) { if (INV.firearm === id) return; INV.firearm = id; P.relT = 0; P.burst = 0; P.cyc = 0; aim.t = 0; }
  else if (MELEE[id]) INV.melee = id; else return;
  P.swapT = .6; play('equip', .8); log(`你換上${ITEMS[id].name}。`); setGunLook();
}
// 治療：在背包按「使用」後關上背包，開始倒數（期間不能動）
const HEAL = {
  med: { t: 3, lbl: '使用', run() { P.hp = Math.min(P.mhp, P.hp + 45); return '你用急救敷料包處理好傷口。（+45）'; }, snd: 'heal' },
  bandage: { t: 2, lbl: '包紮', run() { const b = P.bleed; P.bleed = 0; P.hp = Math.min(P.mhp, P.hp + 5); return b ? '你用繃帶壓住傷口，止住了血。' : '你把繃帶纏緊。'; }, snd: 'heal' },
  painkiller: { t: 1, lbl: '服用', run() { P.painT = 90; return '你乾吞了一顆止痛藥。疼痛慢慢退下去。（90 秒內體力恢復較快）'; }, snd: 'pill' },
  splint: { t: 3, lbl: '使用', need: () => P.hurtLimb, run() { P.hurtLimb = 0; return '你用夾板固定受傷的地方。'; }, snd: 'heal', no: '目前沒有需要固定的傷。' },
  antibiotic: { t: 1, lbl: '服用', need: () => P.infect > 0, run() { P.infect = Math.max(0, P.infect - 30); return '你吞下抗生素。'; }, snd: 'pill', no: '目前沒有感染。' },
};
function useItem(id) {
  const h = HEAL[id]; if (!h || !invCount(id)) return;
  if (h.need && !h.need()) { log(h.no, '#e0a46a'); return; }
  if (id === 'med' && P.hp >= P.mhp) { log('你沒有受傷。', '#e0a46a'); return; }
  closeBag(); P.healT = h.t; P.healMax = h.t; P.healId = id; play(h.snd, .8); log(`你停下來處理傷勢……（${h.t} 秒，不能移動）`);
}
bindBag({
  onOpen() { paused = true; stick.L = stick.R = null; aim.on = false; document.querySelectorAll('.stick').forEach(e => e.style.display = 'none'); },
  onClose() { paused = false; last = performance.now(); hud(); },
  equip, use: useItem,
  useLabel: id => HEAL[id]?.lbl,
  statusHtml: () => `<div class="st2">生命 ${P.hp}/${P.mhp}${P.bleed ? '　<b style="color:#e06a5a">流血中</b>' : ''}${P.infect ? `　感染 ${P.infect}%` : ''}${P.painT > 0 ? '　止痛中' : ''}<br>槍械：${ITEMS[INV.firearm].name}<br>近戰：${ITEMS[INV.melee].name}</div>`,
});
// 起始裝備（測試用：舊版的全部武器都先放進背包，方便比較手感）
for (const [id, n] of [['win_model70', 1], ['remington870', 1], ['fal', 1], ['mp5', 1], ['pistol', 1], ['sw_model500', 1], ['championKnuckles', 1], ['fieldKnife', 1], ['ammo308', 20], ['shell', 16], ['ammo762', 40], ['ammo9', 60], ['ammo500', 10], ['med', 2], ['bandage', 3], ['painkiller', 1]]) invAdd(id, n);
for (const k in WPN) INV.mags[k] = WPN[k].cap;

/* =============== 輸入：雙搖桿 =============== */
const stick = { L: null, R: null };
function bindZone(zone, side) {
  const el = $(side === 'L' ? 'stickL' : 'stickR');
  zone.addEventListener('pointerdown', e => { audio(); if (paused) return; zone.setPointerCapture(e.pointerId); const [x, y] = local(e); stick[side] = { id: e.pointerId, ox: x, oy: y, x: 0, y: 0 }; el.style.display = 'block'; el.style.left = x + 'px'; el.style.top = y + 'px'; el.firstChild.style.transform = ''; $('hl').style.display = $('hr').style.display = 'none'; if (side === 'R') { aim.on = true; aim.t = 0; } });
  zone.addEventListener('pointermove', e => { const s = stick[side]; if (!s || s.id !== e.pointerId) return; const [x, y] = local(e); let dx = x - s.ox, dy = y - s.oy; const d = Math.hypot(dx, dy), m = 55; if (d > m) { dx *= m / d; dy *= m / d; } s.x = dx / m; s.y = dy / m; el.firstChild.style.transform = `translate(${dx}px,${dy}px)`; });
  const up = e => { const s = stick[side]; if (!s || s.id !== e.pointerId) return; if (side === 'R') { if (Math.hypot(s.x, s.y) > .35 && !paused) fire(); aim.on = false; aim.t = 0; } stick[side] = null; el.style.display = 'none'; };
  zone.addEventListener('pointerup', up); zone.addEventListener('pointercancel', up);
}
bindZone($('lz'), 'L'); bindZone($('rz'), 'R');
const keys = {}; addEventListener('keydown', e => { keys[e.key.toLowerCase()] = 1; audio(); if (e.key === 'f') toggleFlash(); if (e.key === 'e') $('bAct').click(); if (e.key === 'q') punch(); if (e.key === 'r') $('bRel').click(); if (e.key === 'i' || e.key === 'tab') { e.preventDefault(); bagOpen() ? closeBag() : $('bBag').click(); } });
addEventListener('keyup', e => keys[e.key.toLowerCase()] = 0);
canvas.addEventListener('wheel', e => { e.preventDefault(); viewH = clamp(viewH * (e.deltaY > 0 ? 1.1 : 1 / 1.1), 6, 28); updateCam(); }, { passive: false });
// 螢幕方向 → 世界方向（鏡頭從東南方往西北看）
const scr2w = (sx, sy) => [.7071 * (sx + sy), .7071 * (sy - sx)];

let flOn = true, rainOn = true;
function toggleFlash() { flOn = !flOn; $('mFl').classList.toggle('on', flOn); snd('click', .3); }
$('mFl').onclick = toggleFlash;
function setQ(hq) { HQ = hq; moon.castShadow = hq; $('mQ').textContent = hq ? '畫質高' : '畫質低'; resize(); scene.traverse(o => { if (o.material) [].concat(o.material).forEach(m => m.needsUpdate = true); }); }
$('mQ').onclick = () => setQ(!HQ);
$('mRain').onclick = () => { rainOn = !rainOn; $('mRain').classList.toggle('on', rainOn); rainSound(rainOn); };
$('zIn').onclick = () => { viewH = clamp(viewH / 1.2, 6, 28); updateCam(); };
$('zOut').onclick = () => { viewH = clamp(viewH * 1.2, 6, 28); updateCam(); };
$('bMelee').onclick = () => { audio(); punch(); };
$('bSneak').onclick = () => { P.sneak = !P.sneak; $('bSneak').classList.toggle('on', P.sneak); log(P.sneak ? '你壓低身體，放輕腳步。' : '你站直身體。'); };
$('bRel').onclick = () => { audio(); reload(); };
$('bBag').onclick = () => { audio(); if (P.dead || !$('card').hidden) return; openBag(); };
let actTarget = null;
$('bAct').onclick = async () => {
  audio(); const a = actTarget; if (!a || paused) return;
  if (a.k === 'door') { const d = a.d; if (d.open && Math.hypot(P.x - d.x - .5, P.z - d.y - .5) < .45) return; d.open = !d.open; applyDoors(); play(d.open ? 'door_open' : 'door_close', .9); log(d.open ? `你推開了${d.o.name || '門'}。` : `你把${d.o.name || '門'}關上。`); makeNoise(P.x, P.z, 2.5); }
  else if (a.k === 'spot') { const s = a.s; s.done = true; s.m.visible = false; play('rummage', .8); let t = s.text; if (s.rewards.length) { t += '\n\n你找到：' + s.rewards.map(r => (RW[r.kind] || r.kind) + (r.quantity > 1 ? ' ×' + r.quantity : '')).join('、') + '。'; const lost = []; for (const r of s.rewards) { const id = RWID[r.kind] || r.kind, n = r.quantity || 1; if (!ITEMS[id]) continue; const got = invAdd(id, n); if (got < n) lost.push(ITEMS[id].name + (n - got > 1 ? ' ×' + (n - got) : '')); } if (lost.length) t += '\n\n背包放不下：' + lost.join('、') + '。'; play('pickup', .8); } makeNoise(P.x, P.z, 2); await card(s.name, t); }
  else if (a.k === 'stairs') { const s = a.s; play('stairs', .8); await card(s.v === 'ladder' ? '防火梯 → 屋頂' : '地鐵站', s.v === 'ladder' ? '你爬上屋頂，在雨裡穿過兩棟樓，從另一頭的防火梯爬下來，落在第七街。' : '你走下樓梯，摸黑穿過月台，從 4 號出口爬回地面。'); P.x = s.ax; P.z = s.az; for (const c of fogC.keys()) fogC[c] = 0; }
};

/* =============== 遊戲迴圈 =============== */
let qChecked = false, qN = 0, last = performance.now(), visT = 0, uiT = 0, stepT = 0, won = false, frames = 0, fpsT = 0, fps = 0, started = false;
const PITCH_TAN = 1.25 / Math.SQRT2;
function update(dt, now) {
  // —— 玩家 ——
  let mx = 0, mz = 0, mag = 0;
  if (stick.L) { [mx, mz] = scr2w(stick.L.x, stick.L.y); mag = Math.hypot(stick.L.x, stick.L.y); }
  const kx = (keys.d ? 1 : 0) - (keys.a ? 1 : 0), ky = (keys.s ? 1 : 0) - (keys.w ? 1 : 0); if (kx || ky) { [mx, mz] = scr2w(kx, ky); const l = Math.hypot(mx, mz); mx /= l; mz /= l; mag = keys.shift ? 1 : .8; }
  if (stick.R) { const [ax, az] = scr2w(stick.R.x, stick.R.y), l = Math.hypot(ax, az); if (l > .15) { aim.dx = ax / l; aim.dz = az / l; } }
  const busy = P.healT > 0 || P.dead;
  let sp = 0;
  if (mag > .12 && !busy) {
    const run = mag > .92 && !aim.on && !P.sneak && P.st > 5;
    sp = P.sneak ? .55 : aim.on ? .5 : run ? 1.75 : .95 * Math.min(1, mag / .8);
    if (run) P.st = Math.max(0, P.st - 14 * dt);
    const l = Math.hypot(mx, mz); moveUnit(P, mx / l * sp * dt, mz / l * sp * dt);
    if (!aim.on) { P.fx += (mx / l - P.fx) * Math.min(1, dt * 12); P.fz += (mz / l - P.fz) * Math.min(1, dt * 12); }
    stepT -= dt * sp; if (stepT <= 0) { stepT = .55; play('step', run ? .55 : P.sneak ? .12 : .3); makeNoise(P.x, P.z, run ? 5 : P.sneak ? .9 : 2.2); }
  }
  if (sp < 1.2) P.st = Math.min(100, P.st + (P.painT > 0 ? 15 : 9) * dt);
  if (aim.on) { P.fx += (aim.dx - P.fx) * Math.min(1, dt * 16); P.fz += (aim.dz - P.fz) * Math.min(1, dt * 16); aim.t += dt; }
  const fl = Math.hypot(P.fx, P.fz) || 1; P.fx /= fl; P.fz /= fl;
  P.moveSpeed = sp; P.bolt = Math.max(0, P.bolt - dt); P.punchCd = Math.max(0, P.punchCd - dt); P.punchT = Math.max(0, P.punchT - dt); P.hurtT = Math.max(0, P.hurtT - dt);
  // 武器：連發、拉槍機／泵動、換槍、後座回穩、裝填
  { const w = W0();
    P.cyc = Math.max(0, P.cyc - dt); P.swapT = Math.max(0, P.swapT - dt); P.kick = Math.max(0, P.kick - dt * .6); P.painT = Math.max(0, P.painT - dt);
    if (P.burst > 0) { P.burstT -= dt; if (P.burstT <= 0) shoot(); }
    if (P.relT > 0) { P.relT += dt;
      if (w.reload === 'mag') { if (P.relT >= w.rt) { const n = invTake(w.ammo, Math.min(w.cap - magOf(), invCount(w.ammo))); INV.mags[INV.firearm] += n; P.relT = 0; } }
      else if (P.relT >= w.rt) { P.relT = .001; if (magOf() < w.cap && invCount(w.ammo)) { invTake(w.ammo, 1); INV.mags[INV.firearm]++; play(w.rlEach, .55); } if (magOf() >= w.cap || !invCount(w.ammo)) { P.relT = 0; if (w.rlEnd) play(w.rlEnd, .7); else if (w.cyc) play(w.cyc, .7); } } } }
  if (P.bleed) { P.bleedT -= dt; if (P.bleedT <= 0) { P.bleedT = 1.5; P.hp = Math.max(1, P.hp - 1); if (Math.random() < .25) { extraDecals.push({ k: 'blood', x: P.x, y: P.z, s: Math.random() * 1e9 }); rebakeAround(P.x, P.z); } } }
  if (P.healT > 0) { P.healT -= dt; $('prog').style.display = 'block'; $('prog').firstChild.style.width = (1 - P.healT / P.healMax) * 100 + '%'; if (P.healT <= 0) { const id = P.healId; if (invTake(id, 1)) log(HEAL[id].run(), '#9fc79a'); $('prog').style.display = 'none'; } } else $('prog').style.display = 'none';
  // —— 敵人 ——
  const pLit = LIT[I(P.x | 0, P.z | 0)] > .3;
  for (const e of Z) {
    if (e.dead) { e.deadT += dt; continue; }
    e.cd = Math.max(0, e.cd - dt); e.stag = Math.max(0, e.stag - dt);
    const dx = P.x - e.x, dz = P.z - e.z, d = Math.hypot(dx, dz);
    e.think -= dt;
    if (e.think <= 0 && !P.dead) {
      e.think = .25;
      let R = e.state === 'idle' ? 4 : 5.5; if (pLit) R *= 1.8; if (flOn && (-dx * P.fx - dz * P.fz) / (d || 1) > .7) R = Math.max(R, 13); if (P.sneak) R *= .6;
      const inCone = (dx * e.fx + dz * e.fz) / (d || 1) > -.2 || d < 1.2;
      if (d < R && inCone && los(e.x, e.z, P.x, P.z)) { if (e.state !== 'chase') { if (visibleAt(e.x, e.z)) log(`${e.name}發現你了。`, '#e06a5a'); if (e.isZ) snd('groan', 1, e.x, e.z); } e.state = 'chase'; e.tgt = [P.x, P.z]; e.lostT = 0; e.sees = true; }
      else { e.sees = false; if (e.state === 'chase') { e.lostT += .25; if (e.lostT > 5) { e.state = 'investigate'; } } }
      if ((e.state === 'chase' || e.state === 'investigate') && e.tgt) {
        const tx = e.state === 'chase' && e.sees ? P.x : e.tgt[0], tz = e.state === 'chase' && e.sees ? P.z : e.tgt[1];
        if (e.state === 'chase' && e.sees) e.tgt = [P.x, P.z];
        if (los(e.x, e.z, tx, tz)) e.path = [[tx, tz]]; else if ((e.pathT -= .25) <= 0) { e.path = astar(e.x, e.z, tx, tz); e.pathT = .75; }
      }
    }
    let spd = 0;
    if (e.stag > 0) { }
    else if (e.state === 'chase' || e.state === 'investigate') {
      if (!e.t.human && d < .6 && e.state === 'chase') { if (e.windup <= 0 && e.cd <= 0) { e.windup = .45; play('claw', .7, e.x, e.z); } }
      else if (e.t.rng && e.state === 'chase' && e.sees && d < e.t.rng) { if (e.aimT <= 0 && e.cd <= 0) { e.aimT = .9; log(`${e.name}舉起了霰彈槍——`, '#e06a5a'); } }
      if (e.windup > 0) { e.windup -= dt; e.fx = dx / d; e.fz = dz / d; if (e.windup <= 0) { e.cd = 1.3; if (d < .78) { const dm = rint(...e.t.dmg); play('bite', 1, e.x, e.z); hurt(dm, `${e.name}撲上來咬住你。`); if (Math.random() < .4 && !P.bleed) { P.bleed = 1; P.bleedT = 1.5; log('傷口在流血。打開背包用繃帶包紮。', '#e06a5a'); } P.infect = Math.min(100, P.infect + 5); } } }
      else if (e.aimT > 0) { e.aimT -= dt; e.fx = dx / d; e.fz = dz / d; if (e.aimT <= 0) { e.cd = 2.6; const ok = los(e.x, e.z, P.x, P.z); tracer(e.x, e.z, P.x + rnd(-.3, .3), P.z + rnd(-.3, .3), 0xffa070); play('sg_fire', 1, e.x, e.z, { range: 30 }); makeNoise(e.x, e.z, 18, e); if (ok && Math.random() < clamp(.85 - d * .06, .25, .8)) hurt(Math.round(rint(...e.t.dmg) * clamp(1.2 - d / 8, .4, 1)), `${e.name}開槍打中了你。`); else log('霰彈打在你身邊的牆上。'); } }
      else if (e.t.rng && e.sees && d < 3.5) { spd = -e.t.sp * .6; }
      else if (e.t.human && e.t.dmg && !e.t.rng && d < .7 && e.state === 'chase') { if (e.cd <= 0) { e.cd = 1; const dm = rint(...e.t.dmg); play('knife', 1, e.x, e.z); hurt(dm, `${e.name}一刀劃過你的手臂。`); if (!P.bleed) { P.bleed = 1; P.bleedT = 1.5; log('傷口在流血。', '#e06a5a'); } } }
      else if (e.path && e.path.length) {
        const [tx, tz] = e.path[0], ddx = tx - e.x, ddz = tz - e.z, dd = Math.hypot(ddx, ddz);
        if (dd < .2) { e.path.shift(); if (!e.path.length && e.state === 'investigate') { e.state = 'wander'; e.wanderT = 3; } }
        else { spd = e.state === 'chase' ? e.t.chase : e.t.sp; e.fx += (ddx / dd - e.fx) * Math.min(1, dt * 6); e.fz += (ddz / dd - e.fz) * Math.min(1, dt * 6); }
      }
    } else if (e.state === 'wander') { e.wanderT -= dt; if (e.wanderT <= 0) { e.wanderT = rnd(2, 5); const a = Math.random() * 6.28; e.fx = Math.cos(a); e.fz = Math.sin(a); e.wstop = Math.random() < .35; } if (!e.wstop) spd = e.t.sp * .5; }
    const fl2 = Math.hypot(e.fx, e.fz) || 1; e.fx /= fl2; e.fz /= fl2;
    if (spd) { const sx = e.x, sz = e.z; if (spd < 0) moveUnit(e, -dx / d * -spd * dt, -dz / d * -spd * dt); else moveUnit(e, e.fx * spd * dt, e.fz * spd * dt); if (e.state === 'wander' && Math.hypot(e.x - sx, e.z - sz) < spd * dt * .3) e.wanderT = 0; }
    e.moveSpeed = Math.abs(spd); if (spd > .3 && (e.stepT = (e.stepT || 0) - dt * spd) <= 0) { e.stepT = .45; if (visibleAt(e.x, e.z) || Math.hypot(dx, dz) < 6) play('zstep', .35, e.x, e.z, { range: 9 }); }
    for (const o of Z) { if (o === e || o.dead) continue; const ox = e.x - o.x, oz = e.z - o.z, od = Math.hypot(ox, oz); if (od < .42 && od > 1e-4) { const p = (.42 - od) / 2; e.x += ox / od * p; e.z += oz / od * p; } }
    if (d < .4 && d > 1e-4) { e.x -= dx / d * (.4 - d); e.z -= dz / d * (.4 - d); }
    collide(e);
    if (e.isZ && e.state === 'chase' && (e.groanT -= dt) <= 0) { e.groanT = rnd(3, 7); snd('groan', .7, e.x, e.z); }
  }
  // —— 互動對象 ——
  actTarget = null; let best = 1.1;
  for (const d of DOORS) { const dd = Math.hypot(P.x - d.x - .5, P.z - d.y - .5); if (dd < best) { best = dd; actTarget = { k: 'door', d, label: d.open ? `關上${d.o.name}` : `打開${d.o.name}` }; } }
  for (const s of SPOTS) { if (s.done) continue; const dd = Math.hypot(P.x - s.x - .5, P.z - s.y - .5); if (dd < best) { best = dd; actTarget = { k: 'spot', s, label: `搜索：${s.name}` }; } }
  for (const s of STAIRS) { const dd = Math.hypot(P.x - s.x, P.z - s.z); if (dd < Math.min(best, .8)) { best = dd; actTarget = { k: 'stairs', s, label: s.v === 'ladder' ? '爬防火梯' : '下地鐵' }; } }
  // —— 勝利 ——
  if (!won && Math.hypot(P.x - (EXIT.x - .5), P.z - (EXIT.y - .5)) < 1.4) { won = true; card('抵達十字路口', '你穿過燒焦的公車，躲進對面的巷子。身後的街上，雨還在下。\n\n（即時原型到這裡結束。）', '再玩一次').then(() => location.reload()); }
}
function hurt(dm, text) { if (P.dead) return; P.hp = Math.max(0, P.hp - dm); P.hurtT = .6; P.healT = 0; log(text + `（-${dm}）`, '#e06a5a'); if (Math.random() < .5) { extraDecals.push({ k: 'blood', x: P.x, y: P.z, s: Math.random() * 1e9 }); rebakeAround(P.x, P.z); }
  if (P.hp <= 0) { P.dead = true; card('麥琪倒下了', '雨水沖淡了地上的血。\n\n街上的東西慢慢圍了過來。', '重新開始').then(() => location.reload()); } }

// 光源池：每幀挑離鏡頭最近的 8 個
function updateLights(now) {
  const s = now / 1000; const arr = [];
  for (const L of LIGHTS) { const d = Math.hypot(L.x - camT.x, L.z - camT.z); if (d < viewH * 1.3) arr.push([d, L]); }
  arr.sort((a, b) => a[0] - b[0]);
  POOL.forEach((p, i) => { const e = arr[i]; if (!e) { p.intensity = 0; return; } const L = e[1]; p.position.set(L.x, L.y, L.z); p.distance = L.range; p.color.copy(L.col); let k = 1;
    if (L.k === 'fire') k = .75 + .18 * Math.sin(s * 11 + L.ph) + .12 * Math.sin(s * 23 + L.ph * 2);
    else if (L.k === 'police') { const on = (s * 2.2 | 0) % 2; p.color.setRGB(on ? 1 : .15, on ? .1 : .3, on ? .08 : 1); }
    else if (L.k === 'neon') k = (Math.sin(s * 1.3 + L.ph) > .95 && Math.sin(s * 37) > 0) ? .1 : 1;
    p.intensity = L.int * k; });
  for (const e of EMIT) { if (e.k === 'police') { const on = (s * 2.2 | 0) % 2; e.r.emissiveIntensity = on ? 3 : .2; e.b.emissiveIntensity = on ? .2 : 3; } if (e.k === 'exit') e.m.material.opacity = .5 + .4 * Math.sin(s * 3); }
}
// 擋住玩家的建築：剖開
function updateCutaway(dt) {
  for (const b of BLD) b.cutT = 0;
  const cpi = COMP[I(P.x | 0, P.z | 0)]; if (cpi >= 0) BLD[cpi].cutT = 1;
  for (let t = .3; t < 14; t += .25) { const x = P.x + .7071 * t, z = P.z + .7071 * t, hh = .9 + t * Math.SQRT2 * PITCH_TAN * .7071; if (!inb(x | 0, z | 0)) break; const j = I(x | 0, z | 0); const c = COMP[j]; if (c >= 0 && F.tiles[j] === 'wall' && BH[j] > hh) BLD[c].cutT = 1; }
  for (const b of BLD) { b.cut += (b.cutT - b.cut) * Math.min(1, dt * 6); b.mesh.scale.y = 1 - b.cut * .86; if (b.roof) b.roof.visible = b.cut < .3; }
}
function frame(now) {
  requestAnimationFrame(frame);
  let dt = Math.min(.05, (now - last) / 1000); last = now; if (paused || !started) dt = 0;
  if (dt > 0) update(dt, now);
  visT -= dt; if (visT <= 0 || !started) { visT = .1; vision(); }
  fogStep(dt || .016);
  // 鏡頭
  const look = aim.on ? 2.2 : .8; camT.x += (P.x + P.fx * look - camT.x) * Math.min(1, (dt || .016) * 4); camT.z += (P.z + P.fz * look - camT.z) * Math.min(1, (dt || .016) * 4); camT.y = 0;
  if (!started) camT.set(P.x, 0, P.z);
  updateCam();
  const pending = chunksFor(now);
  // 角色
  P.mesh.position.set(P.x, 0, P.z); P.mesh.rotation.y = Math.atan2(P.fx, P.fz); P.mesh.userData.body.position.y = P.sneak ? -.08 : 0; P.mesh.userData.body.scale.y = P.sneak ? .44 : .5; animHuman(P, dt);
  if (P.dead) { P.mesh.rotation.x = -Math.PI / 2 * .95; P.mesh.position.y = .12; }
  for (const e of Z) { e.mesh.position.set(e.x, 0, e.z); e.mesh.rotation.y = Math.atan2(e.fx, e.fz); e.mesh.visible = visibleAt(e.x, e.z) || (e.dead && seen[Math.floor(e.z * FV) * FW + Math.floor(e.x * FV)]); if (e.dead) { const k = Math.min(1, e.deadT * 3); e.mesh.rotation.order = 'YXZ'; e.mesh.rotation.x = -Math.PI / 2 * k; e.mesh.position.y = .1 * k; } else animHuman(e, dt); }
  for (const s of SPOTS) if (!s.done) { s.m.visible = visibleAt(s.x + .5, s.y + .5); s.m.rotation.y = now / 600; s.m.position.y = .55 + Math.sin(now / 400) * .06; }
  animateDoors(dt);
  // 光
  moon.position.set(camT.x - 10, 25, camT.z + 6); moon.target.position.copy(camT);
  flash.visible = flOn && !P.dead; flash.position.set(P.x + P.fx * .2, .78, P.z + P.fz * .2); flash.target.position.set(P.x + P.fx * 4, .2, P.z + P.fz * 4);
  muzzle.intensity *= .6;
  setListener(P.x, P.z); updateLights(now); updateCutaway(dt || .016);
  for (const f of FLAMES) { f.quaternion.copy(cam.quaternion); f.material.uniforms.uT.value = now / 1000; }
  for (let i = fx3.length - 1; i >= 0; i--) { const f = fx3[i]; f.t += dt || .016; f.o.material.opacity = 1 - f.t / f.d; if (f.t > f.d) { scene.remove(f.o); f.o.geometry.dispose(); f.o.material.dispose(); fx3.splice(i, 1); } }
  aimLine();
  // 繪製
  renderer.setRenderTarget(rt); renderer.render(scene, cam);
  const calls = renderer.info.render.calls; renderer.setRenderTarget(null); window.__calls = calls;
  post.uniforms.uInv.value.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse);
  post.uniforms.uT.value = now / 1000; post.uniforms.uRain.value = rainOn ? 1 : 0; post.uniforms.uHurt.value = P.hurtT / .6 + (P.hp < 60 ? .35 + .15 * Math.sin(now / 250) : 0);

  renderer.render(postScene, postCam);
  uiT -= dt || .016; if (uiT <= 0) { uiT = .15; hud(); }
  frames++; if (now - fpsT > 1000) { fps = Math.round(frames * 1000 / (now - fpsT)); frames = 0; fpsT = now; if (started && HQ && !qChecked && (qN = (qN || 0) + 1) >= 4) { qChecked = true; if (fps < 28) { setQ(false); log('畫面有點卡，已自動降低畫質。（右上可以切回）', '#e0a46a'); } } }
  if (!started && pending === 0) { started = true; $('load').remove(); intro(); }
  else if (!started) $('load').textContent = `正在建造街區…（地面 ${CHUNKS.size} 塊）`;
}

const aimGeo = new THREE.BufferGeometry(); aimGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Array(9).fill(0), 3));
const aimMesh = new THREE.Mesh(aimGeo, new THREE.MeshBasicMaterial({ color: 0xff5040, transparent: true, opacity: .22, depthWrite: false, side: THREE.DoubleSide })); scene.add(aimMesh);
const laser = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: 0xff3020, transparent: true, opacity: .7 })); scene.add(laser);
function aimLine() {
  aimMesh.visible = laser.visible = aim.on && !P.dead; if (!aim.on) return;
  const a = Math.atan2(aim.dz, aim.dx), s = spread(), h = raycast(P.x, P.z, aim.dx, aim.dz, 26, P), L = Math.min(h.t, 9);
  const p = aimGeo.attributes.position; p.setXYZ(0, P.x, .05, P.z); p.setXYZ(1, P.x + Math.cos(a - s) * L, .05, P.z + Math.sin(a - s) * L); p.setXYZ(2, P.x + Math.cos(a + s) * L, .05, P.z + Math.sin(a + s) * L); p.needsUpdate = true; aimGeo.computeBoundingSphere();
  const lp = laser.geometry.attributes.position; lp.setXYZ(0, P.x + aim.dx * .5, .72, P.z + aim.dz * .5); lp.setXYZ(1, h.x, .72, h.z); lp.needsUpdate = true; laser.geometry.computeBoundingSphere();
  laser.material.color.set(h.unit && h.unit !== P ? 0xff2010 : 0xff8060);
}
function hud() {
  $('hpb').style.width = P.hp / P.mhp * 100 + '%'; $('stb').style.width = P.st + '%';
  const lit = LIT[I(P.x | 0, P.z | 0)] > .3;
  $('status').innerHTML = `${P.hp}/${P.mhp}　${lit ? '<span class="lit">站在亮處</span>' : '暗處'}${P.sneak ? '・潛行' : ''}${P.bleed ? '・<b style="color:#e06a5a">流血</b>' : ''}${P.painT > 0 ? '・止痛中' : ''}`;
  const w = W0(), it = ITEMS[INV.firearm];
  $('ammo').innerHTML = `${it.icon ? `<img src="${it.icon}" alt="">` : ''}<span><small>${it.name}</small><br>${magOf()}<small> / ${invCount(w.ammo)}</small>${P.swapT > 0 ? '<small>　換槍中</small>' : P.relT > 0 ? '<small>　裝填中</small>' : P.cyc > .2 && w.cyc ? `<small>　${w.mode === 'pump' ? '上膛' : '拉槍機'}</small>` : ''}</span>`;
  const ex = EXIT.x - .5 - P.x, ez = EXIT.y - .5 - P.z, dist = Math.hypot(ex, ez) * 1.9;
  const sx = .7071 * (ex - ez), sy = .7071 * (ex + ez) * .63; $('arrow').style.transform = `rotate(${Math.atan2(sx, -sy)}rad)`; $('objt').textContent = `逃到十字路口　約 ${Math.round(dist)} 公尺`;
  $('bAct').textContent = actTarget ? actTarget.label : '互動'; $('bAct').disabled = !actTarget;
  $('bRel').disabled = magOf() >= w.cap || !invCount(w.ammo); $('bMelee').textContent = INV.melee === 'fieldKnife' ? '刀' : '近戰';
  renderMsg();
}
async function intro() {
  log('左半邊拖曳移動，推到底是跑步；右半邊拖曳瞄準，放開開槍。');
  const j = SPOTS.find(s => Math.hypot(s.x + .5 - P.x, s.y + .5 - P.z) < 1.1); if (j) { j.done = true; j.m.visible = false; await card(j.name, j.text); }
}
addEventListener('resize', orient); addEventListener('orientationchange', () => setTimeout(orient, 200));
orient(); requestAnimationFrame(t => { last = t; frame(t); });
window.__G = { P, Z, aim, fire, punch, INV, equip, reload, useItem, openBag, closeBag, get paused() { return paused; }, CHUNKS, get fps() { return fps; }, get ground() { return gpuGround; }, renderer, cam, setView(v) { viewH = v; updateCam(); }, tp(x, z) { P.x = x; P.z = z; }, revealAll() { seen.fill(1); for (const b of BLD) b.seen = 1; }, stick, keys };
