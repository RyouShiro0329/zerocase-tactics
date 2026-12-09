// 敵人：11 種，名稱、血量、傷害、特性沿用舊版 enemy-registry；
// 即時行為是把回合制規則換算成秒（「每回合行動 2 次」→ 攻擊間隔減半，「裝填一回合」→ 停頓約 2.5 秒）。
import * as THREE from 'three';
import DATA from './gamedata.json';
export const EDEF = DATA.enemies;
const rnd = (a, b) => a + Math.random() * (b - a), rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

// 命中率：舊版 weapon-registry 的 enemyHitChance（以格計距離）；d 為超出表格時的值
const HIT = {
  rev: { 1: .8, 2: .75, 3: .7, 4: .65, 5: .55, d: .45 },
  topper: { 1: .85, 2: .7, 3: .65, 4: .6, d: .4 },
  m70: { 1: .5, 2: .55, 3: .6, 4: .65, 5: .7, 6: .75, 7: .8, d: .8 },
  b92: { 1: .8, 2: .75, 3: .7, 4: .65, 5: .6, d: .5 },
};
// walk／run：每秒格數（玩家走 0.95、跑 1.75）；sight：視野格數；hear：聽覺倍率
export const RT = {
  infected: { walk: .5, run: .85, sight: 4, hear: 1.35, bite: .4, infect: 5, melee: { reach: .75, wind: .45, cd: 1.3, snd: 'claw', hit: 'bite' } },
  feral: { walk: .9, run: 2.3, sight: 6, hear: 1.5, bite: .5, infect: 8, vault: true, melee: { reach: .8, wind: .25, cd: .7, snd: 'claw', hit: 'bite' } },
  experiment: { walk: .4, run: .62, sight: 4, hear: 1.2, armor: 3, r: .36, melee: { reach: 1.7, wind: 1, cd: 2.2, snd: 'exp_atk', hit: 'flesh', daze: 2 } },
  harvester: { walk: .55, run: .95, sight: 6, hear: 1.4, frenzy: true, melee: { reach: 2.6, wind: .7, cd: 1.8, snd: 'acid', hit: 'flesh', injure: true } },
  incubator: { walk: .4, run: .55, sight: 7, hear: 1.5, keep: [3.5, 5.5], lob: { range: 5.5, lock: 1.4, cd: 6 }, melee: { reach: .7, wind: .6, cd: 1.5, snd: 'claw', hit: 'flesh' } },
  knife: { human: true, ambush: true, walk: .85, run: 1.55, sight: 6, hear: 1, melee: { reach: .75, wind: .25, cd: 1, snd: 'knife', hit: 'flesh', bleed: true, dbl: true } },
  pistol: { human: true, walk: .8, run: 1.3, sight: 8, hear: 1, keep: [4, 5.5], gun: { cap: 6, aim: .55, cd: .5, rl: 2.6, rlSnd: 'rev_cock', snd: 'rev_fire', hit: HIT.rev, double: 3, noise: 13, range: 6.5 } },
  shotgun: { human: true, walk: .7, run: 1.15, sight: 7, hear: 1, keep: [2, 4], gun: { cap: 1, aim: .8, cd: .4, rl: 2.4, rlSnd: 'sg_shell', snd: 'sg_fire', hit: HIT.topper, pel: 8, injure: .25, noise: 17, range: 5 } },
  owlchief: { human: true, walk: .75, run: 1.25, sight: 6, hear: 1, keep: [3, 5], radio: true, reinf: 3, gun: { cap: 15, aim: .6, cd: .9, rl: 2, rlSnd: 'beretta_rl', snd: 'pistol_fire', hit: HIT.b92, shots: 2, noise: 14, range: 6.5 } },
  arsonist: { human: true, walk: .75, run: 1.2, sight: 7, hear: 1, keep: [3, 5], lob: { range: 5.5, lock: 1.2, cd: 7, fire: true }, melee: { reach: .75, wind: .3, cd: 1.2, snd: 'knife', hit: 'flesh' } },
  oldhunter: { human: true, walk: .7, run: 1.1, sight: 10, confirm: 7, hear: 1.1, keep: [5, 7], gun: { cap: 5, aim: 1.5, cd: 1.5, fast: .35, rl: 3.2, rlSnd: 'hunt_bolt', cyc: 'hunt_bolt', snd: 'hunt_fire', hit: HIT.m70, noise: 20, range: 11, laser: true } },
};
const HITMSG = {
  infected: '感染者撲上來咬住你。', feral: '獵食者從側面撲倒你，一口咬下。', experiment: '巨噬者的異變手臂橫掃過來。',
  harvester: '收割者延伸的肢體撕開了你的皮肉。', incubator: '孵化者腫脹的手臂抓傷了你。', knife: '割喉者一刀劃過你的手臂。', arsonist: '縱火客抽出小刀朝你劃來。',
};
// 即時版特性說明（舊版是回合制寫法）
const RT_TRAIT = {
  infected: '沒有特殊能力。聽覺靈敏，咬傷可能造成流血與感染。',
  feral: '速度比你跑步還快，攻擊間隔極短；能直接翻過車輛、圍欄等矮障礙。',
  experiment: '動作遲緩但手臂能打到兩格遠；重擊會讓你暈眩減速。硬化組織使前 3 次受到的傷害降低 30%。',
  harvester: '肢體能在 3 格內撕裂目標，命中必定造成重傷；你身上帶有任何負面狀態時，它會變得更快、更兇。',
  incubator: '先鎖定你的位置並顯示綠圈，約 1.4 秒後投出腐殖囊：落點會留下黏液，減速並增加感染。',
  knife: '埋伏不動，貼身時才出手。每刀必定流血；你已有負面狀態時傷害加倍。',
  pistol: '6 發左輪，保持 4～5 格距離；3 格內會連開兩槍。打空後要花約 2.6 秒裝填。',
  shotgun: '單管霰彈槍 8 顆彈丸，近距離極致命；每開一槍都要重新裝填，可能打傷手腳。',
  owlchief: '發現你後用對講機通報全區劫匪，並召來 3 名增援。每次射擊連開兩槍。',
  arsonist: '鎖定你腳下的位置（紅圈），約 1.2 秒後丟出燃燒瓶。火焰 3 秒後蔓延成十字，再燒 3 秒熄滅，也會燒到其他敵人。',
  oldhunter: '視野 10 格，遠距離更準。瞄準時會出現紅色雷射，約 1.5 秒後開槍——躲到牆後就能避開。',
};
for (const k in RT_TRAIT) if (EDEF[k]) EDEF[k].rt = RT_TRAIT[k];
const LIMB = { arm: '手臂', leg: '腿', torso: '軀幹' };

let G = null, fireTex = null;
const HAZ = [], LOBS = [], MARKS = [];
export function initEnemies(g) {
  G = g; fireTex = new THREE.TextureLoader().load('assets/fire.webp'); fireTex.colorSpace = THREE.SRGBColorSpace; fireTex.repeat.set(.25, .5);
}
const blkVault = (x, z) => !G.inb(x, z) || (G.SOLID[G.I(x, z)] === 1 && G.OPQ[G.I(x, z)] === 1);   // 獵食者：只有牆和關著的門擋得住
export const negStatus = () => { const P = G.P; return !!(P.bleed || P.hurtLimb || P.dazeT > 0 || P.infect >= 25 || P.burnT > 0); };

/* ---------------- 生成與模型 ---------------- */
const ZC = [[0x4a4a3e, 0x2a2a30], [0x6a2a24, 0x30302c], [0x3a4a5a, 0x222428], [0x8a8070, 0x3a3428], [0x2a3a2a, 0x2a2622], [0x7a7a80, 0x1a1a22]];
export function spawnEnemy(type, x, z, opt = {}) {
  const def = EDEF[type] || EDEF.infected, t = RT[type] || RT.infected, a = Math.random() * 6.283;
  const e = { type, t, def, name: def.name, x, z, hp: def.hp, mhp: def.hp, fx: Math.cos(a), fz: Math.sin(a), r: t.r || .22, isZ: !t.human,
    state: opt.state || (t.human || t.ambush || t.lob ? 'idle' : Math.random() < .35 ? 'wander' : 'idle'),
    cd: 0, windup: 0, stag: 0, path: null, pathT: 0, think: Math.random() * .3, tgt: null, lostT: 0, aimT: 0, wanderT: 0, groanT: rnd(2, 8),
    dead: false, deadT: 0, alert: 0, mag: t.gun ? t.gun.cap : 0, relT: 0, shotQ: 0, shotT: 0, shotN: 0, armor: t.armor || 0, lockT: 0,
    strafe: 1, strafeT: 0, blk: t.vault ? blkVault : null, variant: def.img.length > 1 ? (Math.random() * def.img.length | 0) : 0, moveSpeed: 0 };
  e.mesh = buildModel(e); G.scene.add(e.mesh); e.bar = makeBar(e);
  G.Z.push(e); return e;
}
function buildModel(e) {
  const T = e.type, c = ZC[Math.random() * ZC.length | 0];
  const o = {
    infected: { pants: c[1], shirt: c[0], skin: 0x9aa08a, hair: 0x2a2620, blood: true, longHair: e.variant === 1 },
    feral: { pants: 0x6a4038, shirt: 0x7a4a44, skin: 0x9a6a60, hair: 0x5a3030, blood: true },
    experiment: { pants: 0x3a3a2e, shirt: 0x7a4a44, skin: 0x8a5a50, hair: 0x5a3030, blood: true },
    harvester: { pants: 0x3a3a34, shirt: 0x4a4a48, skin: 0xa09a98, hair: 0x3a3a3a, blood: true },
    incubator: { pants: 0x5a3a34, shirt: 0x8a5a52, skin: 0x9a6a60, hair: 0x4a2a28, blood: true },
    knife: { pants: 0x2a2a2e, shirt: 0x4a4038, skin: 0xd8b49a, hair: 0x2a1a10, knife: true },
    pistol: { pants: 0x3a4250, shirt: 0x4a5040, skin: 0xd8b49a, hair: 0x2a1a10, gun: true },
    shotgun: { pants: 0x2a2620, shirt: 0x3a3028, skin: 0xc8a48a, hair: 0x1a1410, gun: true },
    owlchief: { pants: 0x2a2420, shirt: 0x4a3426, skin: 0xd0a88a, hair: 0x1a1410, gun: true },
    arsonist: { pants: 0x3a4048, shirt: 0x4a4436, skin: 0xe0b89c, hair: 0x5a3a24, longHair: true },
    oldhunter: { pants: 0x4a4434, shirt: 0x5a5440, skin: 0xc8a088, hair: 0x9a9690, gun: true },
  }[T] || {};
  const g = G.makeHuman(o), d = g.userData;
  const add = (w, h, dd, col, x, y, z, par, em) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, dd), new THREE.MeshStandardMaterial(em ? { color: col, emissive: em, emissiveIntensity: 2.5 } : { color: col, roughness: .85 })); m.position.set(x, y, z); m.castShadow = true; par.add(m); return m; };
  if (d.gun && (T === 'pistol' || T === 'owlchief')) d.gun.scale.z = .3;
  if (T === 'shotgun') d.gun.scale.z = .85;
  if (T === 'experiment') { g.scale.setScalar(1.45); d.torso.scale.set(1.5, 1.1, 1.5); d.armR.scale.set(2.4, 1.25, 2.4); add(.34, .26, .3, 0x6a3a34, 0, 1.42, -.1, d.body); }
  if (T === 'harvester') { d.armL.scale.set(.8, 2.1, .8); d.armR.scale.set(.8, 2.1, .8); d.torso.scale.x = .8; add(.27, .32, .29, 0x3a3a38, 0, 1.66, -.02, d.body); }
  if (T === 'incubator') { d.torso.scale.set(1.6, 1.2, 1.9); d.sac = [add(.3, .3, .3, 0x9a5a4a, .12, 1.25, .2, d.body), add(.22, .22, .22, 0x8a4a40, -.15, 1.05, .18, d.body)]; }
  if (T === 'feral') { g.scale.setScalar(.95); for (let i = 0; i < 3; i++) add(.05, .22, .05, 0x5a3430, 0, 1.15 + i * .12, -.15, d.body).rotation.x = -.6; }
  if (T === 'oldhunter') { add(.4, .03, .4, 0x4a3a28, 0, 1.78, 0, d.body); add(.25, .11, .27, 0x4a3a28, 0, 1.84, 0, d.body); }
  if (T === 'owlchief') { add(.46, .52, .27, 0x3a2a1e, 0, .74, -.01, d.body); g.scale.setScalar(1.06); }
  if (T === 'arsonist') { add(.07, .18, .07, 0x3a6a30, 0, -.76, .05, d.armR); add(.04, .06, .04, 0xffa040, 0, -.64, .05, d.armR, 0xff6010); }
  return g;
}
const barGeo = new THREE.PlaneGeometry(1, 1);
function makeBar(e) {
  const g = new THREE.Group(), mat = (col, op) => new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthTest: false, depthWrite: false, toneMapped: false });
  const bg = new THREE.Mesh(barGeo, mat(0x000000, .65)), fg = new THREE.Mesh(barGeo, mat(e.def.boss ? 0xe09040 : 0xd03028, .95));
  bg.scale.set(.62, .075, 1); fg.scale.set(.58, .045, 1); fg.position.z = .002; bg.renderOrder = 998; fg.renderOrder = 999;
  g.add(bg, fg); g.visible = false; g.userData.fg = fg; G.scene.add(g); return g;
}

/* ---------------- 察覺 ---------------- */
function alertTo(o, x, z) { if (o.dead || o.state === 'chase') return; o.state = 'investigate'; o.tgt = [x + rnd(-1, 1), z + rnd(-1, 1)]; o.path = null; o.pathT = 0; }
export function hearNoise(e, x, z, r) { const d = Math.hypot(e.x - x, e.z - z); if (d > r * (e.t.hear || 1)) return; if (e.state !== 'chase') alertTo(e, x, z); }
export function provoke(e) { if (!e.dead) engage(e); }
function engage(e) {
  const P = G.P, first = e.state !== 'chase';
  e.state = 'chase'; e.tgt = [P.x, P.z]; e.lostT = 0; e.alert = 1;
  if (!first) return;
  if (G.visibleAt(e.x, e.z)) G.log(`${e.name}發現你了。`, '#e06a5a');
  if (e.isZ && e.type !== 'incubator') G.groan(1, e.x, e.z);
  if (e.t.human) for (const o of G.Z) if (o !== e && o.t.human && Math.hypot(o.x - e.x, o.z - e.z) < 7) alertTo(o, P.x, P.z);   // 喊同伴
  if (e.t.radio && !e.radioed) radio(e);
}
function radio(e) {
  const P = G.P; e.radioed = true;
  G.play('boss_in', .9); G.play('radio', 1, e.x, e.z, { range: 40, delay: 1.4 });
  G.log(`${e.name}按下對講機：「都過來，人在這裡。」`, '#e0a46a');
  for (const o of G.Z) if (o !== e && o.t.human) alertTo(o, P.x, P.z);
  const pool = ['knife', 'pistol', 'shotgun', 'oldhunter', 'arsonist']; let n = 0;
  for (let k = 0; k < 120 && n < e.t.reinf; k++) {
    const a = Math.random() * 6.283, r = rnd(3, 7), cx = Math.floor(e.x + Math.cos(a) * r), cz = Math.floor(e.z + Math.sin(a) * r), x = cx + .5, z = cz + .5;
    if (G.solidAt(cx, cz) || G.visibleAt(x, z) || Math.hypot(x - P.x, z - P.z) < 4 || !G.astar(e.x, e.z, x, z)) continue;
    alertTo(spawnEnemy(pool[Math.random() * pool.length | 0], x, z, { state: 'idle' }), P.x, P.z); n++;
  }
  if (n) G.log(`街角傳來雜亂的腳步聲——增援來了。（${n} 人）`, '#e06a5a');
}
function think(e, d, dx, dz) {
  const P = G.P, t = e.t;
  let R = t.sight * (e.state === 'idle' ? .8 : e.state === 'chase' ? 1.4 : 1);
  if (G.pLit()) R *= 1.5; if (G.flOn() && (-dx * P.fx - dz * P.fz) / d > .7) R = Math.max(R, 13); if (P.sneak) R *= .6;
  const inCone = (dx * e.fx + dz * e.fz) / d > -.2 || d < 1.2;
  const vis = d < R && inCone && G.los(e.x, e.z, P.x, P.z);
  if (vis) {
    if (e.state === 'chase') { e.tgt = [P.x, P.z]; e.lostT = 0; }
    else {
      e.alert += .25 * (t.human ? 2.2 : 3.5) * Math.max(.25, 1.3 - d / R) * (t.confirm && d > t.confirm ? .5 : 1);
      if (e.alert >= 1) engage(e); else if (e.alert > .3) { e.fx = dx / d; e.fz = dz / d; }
    }
  } else {
    e.alert = Math.max(0, e.alert - .08);
    if (e.state === 'chase') { e.lostT += .25; if (e.lostT > (t.human ? 8 : 5)) e.state = 'investigate'; }
  }
  e.sees = vis && e.state === 'chase';
  if ((e.state === 'chase' || e.state === 'investigate') && e.tgt) {
    const [tx, tz] = e.sees ? [P.x, P.z] : e.tgt;
    // 直線「走得過去」才直衝；看得到但中間有車、櫃台、家具擋著時，改用 A* 繞路
    e.forceA = Math.max(0, (e.forceA || 0) - .25);
    if (!e.forceA && walkClear(e, tx, tz)) e.path = [[tx, tz]];
    else if ((e.pathT -= .25) <= 0 || !e.path || e.path.length === 1 && !e.forceA) { const pth = G.astar(e.x, e.z, tx, tz, e.blk || undefined); e.pathT = .75; if (pth) e.path = pth; else if (!e.forceA) e.path = null; }
  }
}

// 用身體寬度檢查一段直線上有沒有擋路的格子（看得到不代表走得過去）
function walkClear(e, tx, tz) {
  const solid = e.blk || G.solidAt, dx = tx - e.x, dz = tz - e.z, L = Math.hypot(dx, dz), n = Math.ceil(L / .15), r = e.r * .9, tcx = Math.floor(tx), tcz = Math.floor(tz);
  for (let i = 1; i <= n; i++) { const x = e.x + dx * i / n, z = e.z + dz * i / n;
    for (const [ox, oz] of [[r, r], [r, -r], [-r, r], [-r, -r]]) { const cx = Math.floor(x + ox), cz = Math.floor(z + oz); if (cx === tcx && cz === tcz) continue; if (solid(cx, cz)) return false; } }
  return true;
}
/* ---------------- 攻擊 ---------------- */
function injure(part) {
  const P = G.P; part = part || ['arm', 'leg', 'torso'][Math.random() * 3 | 0]; P.hurtLimb = part;
  G.log(`你的${LIMB[part]}受了重傷。（打開背包用夾板固定）`, '#e06a5a');
}
function startBleed() { const P = G.P; if (P.bleed) return; P.bleed = 1; P.bleedT = 1.5; G.log('傷口在流血。打開背包用繃帶包紮。', '#e06a5a'); }
function meleeHit(e, d) {
  const t = e.t, m = t.melee, P = G.P, fr = t.frenzy && negStatus();
  e.cd = m.cd * (fr ? .5 : 1);
  if (d > m.reach + .15 || (m.reach > 1.2 && !G.los(e.x, e.z, P.x, P.z))) { if (G.visibleAt(e.x, e.z)) G.log(`${e.name}撲了個空。`); return; }
  const dbl = m.dbl && negStatus(), dm = rint(...e.def.dmg) * (dbl ? 2 : 1);
  G.play(m.hit, 1, e.x, e.z);
  G.hurt(dm, dbl ? `${e.name}看準你的傷口，狠狠補上一刀。` : HITMSG[e.type] || `${e.name}打中了你。`);
  if (m.bleed || (t.bite && Math.random() < t.bite)) startBleed();
  if (t.infect) P.infect = Math.min(100, P.infect + t.infect);
  if (m.injure) injure();
  if (m.daze) { P.dazeT = m.daze; G.log('重擊震得你眼前發黑，腳步不穩。', '#e06a5a'); }
}
function startAim(e, d) {
  const g = e.t.gun; e.aimT = g.aim * (d < 3 ? .8 : 1);
  if (G.visibleAt(e.x, e.z) && (e.warnT || 0) <= 0) { e.warnT = 4; G.log(g.laser ? `${e.name}的槍口對準了你——快躲到掩體後面！` : `${e.name}舉槍瞄準你——`, '#e06a5a'); }
}
function startReload(e) { const g = e.t.gun; e.relT = g.rl; G.play(g.rlSnd, .8, e.x, e.z, { delay: .1, range: 14 }); if (G.visibleAt(e.x, e.z)) G.log(`${e.name}正在裝填。`, '#9fc7e0'); }
function enemyShot(e, d) {
  const g = e.t.gun, P = G.P; e.mag--; e.shotQ--; e.shotN++;
  G.play(g.snd, 1, e.x, e.z, { range: 34, jit: .06 }); G.makeNoise(e.x, e.z, g.noise, e); G.muzzle(e.x + e.fx * .45, e.z + e.fz * .45);
  let p = g.hit[Math.max(1, Math.ceil(d))] ?? g.hit.d; if (e.shotN > 1) p -= .15;
  if (P.moveSpeed > 1.3) p *= .7; else if (P.moveSpeed > .6) p *= .88;
  const ok = G.los(e.x, e.z, P.x, P.z) && d <= g.range * 1.25;
  if (g.pel) {
    let n = 0, dm = 0; for (let i = 0; i < g.pel; i++) if (ok && Math.random() < p) { n++; dm += rint(...e.def.dmg); }
    for (let i = 0; i < 4; i++) G.tracer(e.x, e.z, P.x + rnd(-.5, .5), P.z + rnd(-.5, .5), 0xffa070);
    if (n) { G.hurt(dm, `${e.name}的霰彈打中你 ${n} 顆。`); if (Math.random() < g.injure) injure(Math.random() < .5 ? 'arm' : 'leg'); } else G.log('霰彈從你身邊掃過去。');
  } else {
    const hit = ok && Math.random() < p;
    G.tracer(e.x, e.z, P.x + (hit ? 0 : rnd(-.7, .7)), P.z + (hit ? 0 : rnd(-.7, .7)), 0xffa070);
    if (hit) G.hurt(rint(...e.def.dmg), `${e.name}${e.shotN > 1 ? '的第二槍' : ''}打中了你。`); else if (e.shotN === 1) G.log('子彈擦過你身邊。');
  }
  if (e.shotQ > 0) { e.shotT = .2; return; }
  if (e.mag <= 0) startReload(e);
  else { const fast = g.fast && Math.random() < g.fast; e.cd = fast ? .35 : g.cd; if (g.cyc && !fast) G.play(g.cyc, .7, e.x, e.z, { delay: .35, range: 14 }); }
}
function addMark(x, z, col, r) {
  const m = new THREE.Mesh(new THREE.RingGeometry(r * .78, r, 40), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: .8, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, .04, z); G.scene.add(m); MARKS.push(m); return m;
}
function dropMark(m) { if (!m) return; G.scene.remove(m); m.geometry.dispose(); m.material.dispose(); const i = MARKS.indexOf(m); if (i >= 0) MARKS.splice(i, 1); }
function startLock(e) {
  const P = G.P, L = e.t.lob; e.lockT = L.lock;
  if (L.fire) { e.lockX = Math.floor(P.x) + .5; e.lockZ = Math.floor(P.z) + .5; } else { e.lockX = P.x; e.lockZ = P.z; }
  e.mark = addMark(e.lockX, e.lockZ, L.fire ? 0xff5020 : 0x80ff40, L.fire ? .62 : 1.1);
  G.log(L.fire ? `${e.name}點燃了燃燒瓶，盯著你腳下——快離開那裡！` : `${e.name}的身體鼓脹起來，鎖定了你的位置——快離開那裡！`, '#e06a5a');
}
function throwLob(e) {
  const L = e.t.lob; e.cd = L.cd;
  G.play(L.fire ? 'molo_throw' : 'inc_throw', 1, e.x, e.z);
  const m = new THREE.Mesh(new THREE.SphereGeometry(L.fire ? .07 : .12, 8, 6), new THREE.MeshStandardMaterial(L.fire ? { color: 0x3a6a30, emissive: 0xff6010, emissiveIntensity: 2 } : { color: 0x7a8a40, emissive: 0x405010, emissiveIntensity: .8 }));
  G.scene.add(m); LOBS.push({ m, ax: e.x, az: e.z, bx: e.lockX, bz: e.lockZ, t: 0, T: .75, fire: L.fire, mark: e.mark, src: e }); e.mark = null;
}

/* ---------------- 地面危險：火、腐殖 ---------------- */
function fireSprite(h, cx, cz) {
  const tex = fireTex.clone(); tex.needsUpdate = true;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.05), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, color: new THREE.Color(1.6, 1.4, 1.2) }));
  m.position.set(cx + .5, .42, cz + .5); m.userData.ph = Math.random() * 8; G.scene.add(m); h.sprites.push(m);
}
export function landFire(x, z, src) {
  const P = G.P, cx = Math.floor(x), cz = Math.floor(z);
  G.play('molo_hit', 1, x, z, { range: 28 }); G.makeNoise(x, z, 8, src);
  const h = { k: 'fire', cells: [[cx, cz]], t: 0, sprites: [], spread: false, round: 0 };
  fireSprite(h, cx, cz);
  h.light = { x: cx + .5, y: .8, z: cz + .5, col: new THREE.Color(1, .55, .2), int: 12, range: 5, k: 'fire', ph: Math.random() * 6 }; G.LIGHTS.push(h.light);
  for (const u of [P, ...G.Z]) { if (u.dead || Math.floor(u.x) !== cx || Math.floor(u.z) !== cz) continue; const dm = rint(15, 25); u.fireKey = cx + ',' + cz; if (u === P) { G.hurt(dm, '燃燒瓶在你腳邊炸開，火舌捲上身。'); P.burnT = 2; } else G.damage(u, dm, 0, 0); }
  HAZ.push(h);
}
export function landGoo(x, z, src) {
  const P = G.P; G.play('inc_fall', 1, x, z); G.play('acid', .7, x, z, { delay: .15 });
  if (Math.hypot(P.x - x, P.z - z) < 1.1) { G.hurt(rint(...EDEF.incubator.dmg), '腐殖囊在你身邊炸開，黏液灼燒著皮膚。'); P.infect = Math.min(100, P.infect + 5); if (Math.random() < .35) injure('torso'); }
  const m = new THREE.Mesh(new THREE.CircleGeometry(1.1, 32), new THREE.MeshStandardMaterial({ color: 0x4a6018, emissive: 0x1a3004, emissiveIntensity: .5, transparent: true, opacity: .6, roughness: .2, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, .03, z); G.scene.add(m);
  HAZ.push({ k: 'goo', x, z, r: 1.1, t: 0, m });
}
export const inGoo = () => HAZ.some(h => h.k === 'goo' && Math.hypot(G.P.x - h.x, G.P.z - h.z) < h.r);
function updateHazards(dt) {
  const P = G.P;
  for (let i = LOBS.length - 1; i >= 0; i--) {
    const l = LOBS[i]; l.t += dt; const k = Math.min(1, l.t / l.T);
    l.m.position.set(l.ax + (l.bx - l.ax) * k, .9 + 2.4 * k * (1 - k), l.az + (l.bz - l.az) * k); l.m.rotation.x += dt * 12;
    if (k >= 1) { G.scene.remove(l.m); dropMark(l.mark); LOBS.splice(i, 1); (l.fire ? landFire : landGoo)(l.bx, l.bz, l.src); }
  }
  for (let i = HAZ.length - 1; i >= 0; i--) {
    const h = HAZ[i]; h.t += dt;
    if (h.k === 'fire') {
      // 舊版：落地單格 → 下一輪蔓延成十字 → 再維持一輪後一起熄滅；一輪換算成 3 秒
      if (!h.spread && h.t >= 3) { h.spread = true; const [x0, z0] = h.cells[0]; for (const [ox, oz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = x0 + ox, z = z0 + oz; if (!G.inb(x, z) || G.opaqueAt(x, z)) continue; h.cells.push([x, z]); fireSprite(h, x, z); } }
      const round = h.t >= 6 ? 2 : h.t >= 3 ? 1 : 0, tick = round > h.round; h.round = round;
      for (const u of [P, ...G.Z]) {
        if (u.dead) continue; const cx = Math.floor(u.x), cz = Math.floor(u.z), on = h.cells.some(c => c[0] === cx && c[1] === cz), key = on ? cx + ',' + cz : null;
        if (on) { if (u.fireKey !== key || tick) { if (u === P) { G.hurt(15, tick ? '火焰還在燒，你被燙傷了。' : '你踩進火裡。'); P.burnT = 2; } else G.damage(u, 15, 0, 0); } u.fireKey = key; }
        else if (h.cells.some(c => u.fireKey === c[0] + ',' + c[1])) u.fireKey = null;
      }
      h.light.int = h.t > 5.4 ? 12 * (6 - h.t) / .6 : 12;
      if (h.t >= 6) { for (const s of h.sprites) { G.scene.remove(s); s.material.map.dispose(); s.material.dispose(); s.geometry.dispose(); } G.LIGHTS.splice(G.LIGHTS.indexOf(h.light), 1); HAZ.splice(i, 1); for (const u of [P, ...G.Z]) u.fireKey = null; }
    } else if (h.k === 'goo') {
      if (Math.hypot(P.x - h.x, P.z - h.z) < h.r) P.infect = Math.min(100, P.infect + 2 * dt);
      h.m.material.opacity = .6 * Math.min(1, (6 - h.t) / 1.5);
      if (h.t >= 6) { G.scene.remove(h.m); h.m.geometry.dispose(); h.m.material.dispose(); HAZ.splice(i, 1); }
    }
  }
}

/* ---------------- 每幀更新 ---------------- */
function keepMove(e, d, dx, dz, dt) {
  const [a, b] = e.t.keep;
  if (d < a) return { x: -dx / d, z: -dz / d, spd: e.t.walk * 1.1, back: true };
  if (d > b) return null;
  e.strafeT -= dt; if (e.strafeT <= 0) { e.strafeT = rnd(1.2, 2.5); e.strafe = Math.random() < .3 ? 0 : Math.random() < .5 ? 1 : -1; }
  return e.strafe ? { x: -dz / d * e.strafe, z: dx / d * e.strafe, spd: e.t.walk * .7, back: true } : { x: 0, z: 0, spd: 0, back: true };
}
function followPath(e, fr) {
  if (!e.path || !e.path.length) return null;
  const [tx, tz] = e.path[0], ddx = tx - e.x, ddz = tz - e.z, dd = Math.hypot(ddx, ddz);
  if (dd < .2) { e.path.shift(); if (!e.path.length && e.state === 'investigate') { e.state = 'wander'; e.wanderT = 3; } return null; }
  return { x: ddx / dd, z: ddz / dd, spd: (e.state === 'chase' ? e.t.run : e.t.walk) * (fr ? 1.3 : 1) };
}
function tick(e, dt) {
  const P = G.P, t = e.t;
  if (e.dead) { e.deadT += dt; if (e.mark) { dropMark(e.mark); e.mark = null; } return; }
  e.cd = Math.max(0, e.cd - dt); e.stag = Math.max(0, e.stag - dt); e.warnT = (e.warnT || 0) - dt;
  const dx = P.x - e.x, dz = P.z - e.z, d = Math.hypot(dx, dz) || 1e-4;
  e.think -= dt; if (e.think <= 0 && !P.dead) { e.think = .25; think(e, d, dx, dz); }
  const face = () => { e.fx = dx / d; e.fz = dz / d; }, fr = t.frenzy && negStatus();
  let mv = null, busy = false;
  if (t.gun) {
    if (e.relT > 0) { e.relT -= dt; if (e.relT <= 0) e.mag = t.gun.cap; }
    if (e.shotQ > 0) { face(); busy = true; e.shotT -= dt; if (e.shotT <= 0) enemyShot(e, d); }
    else if (e.aimT > 0) { face(); busy = true; if (!e.sees || e.stag > 0) e.aimT = 0; else if ((e.aimT -= dt) <= 0) { e.shotQ = t.gun.shots || (t.gun.double && d <= t.gun.double ? 2 : 1); e.shotN = 0; e.shotT = 0; } }
  }
  if (busy || e.stag > 0) { }
  else if (e.windup > 0) { face(); if ((e.windup -= dt) <= 0) meleeHit(e, d); }
  else if (e.lockT > 0) { face(); if ((e.lockT -= dt) <= 0) throwLob(e); }
  else if (e.state === 'chase' || e.state === 'investigate') {
    const on = e.state === 'chase' && e.sees, m = t.melee;
    if (on && m && d < m.reach && e.cd <= 0 && (m.reach < 1.2 || G.los(e.x, e.z, P.x, P.z))) { e.windup = m.wind * (fr ? .7 : 1); G.play(m.snd, .8, e.x, e.z); if (m.reach > 1.2 && G.visibleAt(e.x, e.z)) G.log(`${e.name}${e.type === 'harvester' ? '的肢體猛然伸長——' : '掄起手臂——'}`, '#e06a5a'); }
    else if (on && t.gun && e.relT <= 0 && e.cd <= 0 && d <= t.gun.range) { if (e.mag <= 0) startReload(e); else startAim(e, d); }
    else if (on && t.lob && e.cd <= 0 && d <= t.lob.range) startLock(e);
    else if (on && t.keep) { mv = keepMove(e, d, dx, dz, dt) || followPath(e, fr); if (mv?.back) face(); }
    else if (e.state === 'chase' && t.gun && e.relT > 0 && d < t.keep[1]) { mv = { x: -dx / d, z: -dz / d, spd: t.walk, back: true }; }   // 裝填時往後退
    else mv = followPath(e, fr);
  } else if (e.state === 'wander') {
    e.wanderT -= dt; if (e.wanderT <= 0) { e.wanderT = rnd(2, 5); const a = Math.random() * 6.28; e.fx = Math.cos(a); e.fz = Math.sin(a); e.wstop = Math.random() < .35; }
    if (!e.wstop) mv = { x: e.fx, z: e.fz, spd: t.walk * .6 };
  }
  let spd = 0;
  if (mv && mv.spd) {
    spd = mv.spd; const sx = e.x, sz = e.z;
    if (!mv.back) { e.fx += (mv.x - e.fx) * Math.min(1, dt * 6); e.fz += (mv.z - e.fz) * Math.min(1, dt * 6); const l = Math.hypot(e.fx, e.fz) || 1; G.moveUnit(e, e.fx / l * spd * dt, e.fz / l * spd * dt); }
    else G.moveUnit(e, mv.x * spd * dt, mv.z * spd * dt);
    const moved = Math.hypot(e.x - sx, e.z - sz);
    if (moved < spd * dt * .3) { if (e.state === 'wander') e.wanderT = 0; if (mv.back) e.strafe = -e.strafe || 1;
      // 卡住超過 0.4 秒：接下來 2 秒強制用 A* 找路
      else if ((e.stuckT = (e.stuckT || 0) + dt) > .4) { e.stuckT = 0; e.forceA = 2; e.pathT = 0; e.path = G.astar(e.x, e.z, ...(e.sees ? [G.P.x, G.P.z] : e.tgt || [G.P.x, G.P.z]), e.blk || undefined) || e.path; } }
    else e.stuckT = 0;
    spd = moved / dt;
  }
  const fl = Math.hypot(e.fx, e.fz) || 1; e.fx /= fl; e.fz /= fl;
  e.moveSpeed = spd;
  if (spd > .3 && (e.stepT = (e.stepT || 0) - dt * spd) <= 0) { e.stepT = t.vault ? .3 : .45; if (G.visibleAt(e.x, e.z) || d < 6) G.play(t.human ? 'step' : 'zstep', .4, e.x, e.z, { range: 9 }); }
  for (const o of G.Z) { if (o === e || o.dead) continue; const ox = e.x - o.x, oz = e.z - o.z, od = Math.hypot(ox, oz), mn = e.r + o.r - .02; if (od < mn && od > 1e-4) { const p = (mn - od) / 2; e.x += ox / od * p; e.z += oz / od * p; } }
  const mn = e.r + P.r - .04; if (d < mn) { e.x -= dx / d * (mn - d); e.z -= dz / d * (mn - d); }
  G.collide(e);
  if ((e.type === 'infected' || e.type === 'feral') && e.state === 'chase' && (e.groanT -= dt) <= 0) { e.groanT = rnd(3, 7); G.groan(.7, e.x, e.z); }
}
export function updateEnemies(dt) {
  for (const e of G.Z) tick(e, dt);
  updateHazards(dt);
}

/* ---------------- 繪製 ---------------- */
const laserMat = new THREE.LineBasicMaterial({ color: 0xff2010, transparent: true, opacity: .55, toneMapped: false });
function postAnim(e, now) {
  const d = e.mesh.userData, T = e.type, sw = Math.sin(d.phase) * .7 * Math.min(1, e.moveSpeed * 1.4);
  if (T === 'feral') {
    d.body.rotation.x = .95; d.body.position.y = .2; d.legL.rotation.x = -.95 + sw * .8; d.legR.rotation.x = -.95 - sw * .8;
    d.armL.rotation.x = -.95 - sw * .8 - (e.windup > 0 ? .9 : 0); d.armR.rotation.x = -.95 + sw * .8 - (e.windup > 0 ? .9 : 0); d.body.rotation.z = 0;
  }
  if (T === 'experiment' && e.windup > 0) d.armR.rotation.x = -2.7 + (1 - e.windup) * 1.5;
  if (T === 'harvester' && e.windup > 0) { d.armL.rotation.x = d.armR.rotation.x = -1.55; }
  if (T === 'incubator') { const k = e.lockT > 0 ? 1 + .12 * Math.sin(now / 70) : 1; for (const s of d.sac) s.scale.setScalar(k); }
  if (T === 'arsonist') d.armR.rotation.x = e.lockT > 0 ? 2.6 : d.armR.rotation.x;
  if (e.t.gun && (e.shotQ > 0 || e.aimT > 0)) { d.armL.rotation.x = d.armR.rotation.x = -1.4; d.armL.rotation.y = .45; if (d.gun) d.gun.rotation.x = 0; }
  else if (d.armL) d.armL.rotation.y = 0;
}
export function renderEnemies(dt, now) {
  const cam = G.cam, P = G.P;
  for (const e of G.Z) {
    const vault = e.blk && G.solidAt(Math.floor(e.x), Math.floor(e.z));
    e.mesh.position.set(e.x, vault ? .32 : 0, e.z); e.mesh.rotation.y = Math.atan2(e.fx, e.fz);
    const vis = G.visibleAt(e.x, e.z); e.mesh.visible = vis || (e.dead && G.seenAt(e.x, e.z));
    if (e.dead) { const k = Math.min(1, e.deadT * 3); e.mesh.rotation.order = 'YXZ'; e.mesh.rotation.x = -Math.PI / 2 * k; e.mesh.position.y = .1 * k; }
    else { G.animHuman(e, dt); postAnim(e, now); if (vis) G.firstSight(e); }
    const b = e.bar; b.visible = vis && !e.dead && (e.hp < e.mhp || !!e.def.boss);
    if (b.visible) { const k = Math.max(0, e.hp / e.mhp), s = e.mesh.scale.y; b.position.set(e.x, (e.type === 'feral' ? .62 : 1.08) * s + .12, e.z); b.quaternion.copy(cam.quaternion); b.userData.fg.scale.x = .58 * k; b.userData.fg.position.x = -.29 * (1 - k); }
    if (e.t.gun?.laser) {
      const on = vis && !e.dead && e.aimT > 0;
      if (on && !e.laser) { e.laser = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), laserMat); G.scene.add(e.laser); }
      if (e.laser) { e.laser.visible = on; if (on) { const p = e.laser.geometry.attributes.position; p.setXYZ(0, e.x + e.fx * .4, .72, e.z + e.fz * .4); p.setXYZ(1, P.x, .72, P.z); p.needsUpdate = true; e.laser.geometry.computeBoundingSphere(); laserMat.opacity = .35 + .4 * (1 - e.aimT / e.t.gun.aim); } }
    }
  }
  for (const h of HAZ) if (h.k === 'fire') for (const s of h.sprites) { s.quaternion.copy(cam.quaternion); const f = Math.floor(now / 90 + s.userData.ph) % 8; s.material.map.offset.set((f % 4) * .25, f < 4 ? .5 : 0); }
  for (const m of MARKS) m.material.opacity = .45 + .4 * Math.sin(now / 90);
}
export const hazards = () => ({ fires: HAZ.filter(h => h.k === 'fire').length, goo: HAZ.filter(h => h.k === 'goo').length, lobs: LOBS.length });
// 換樓層：清掉地上的火、黏液、飛行中的投擲物（要在切換樓層「之前」呼叫，才會從舊樓層的光源表移除）
export function clearHazards() {
  for (const l of LOBS) l.m.removeFromParent(); LOBS.length = 0;
  for (const h of HAZ) { if (h.k === 'fire') { for (const s of h.sprites) s.removeFromParent(); const i = G.LIGHTS.indexOf(h.light); if (i >= 0) G.LIGHTS.splice(i, 1); } else h.m.removeFromParent(); } HAZ.length = 0;
  for (const m of MARKS) m.removeFromParent(); MARKS.length = 0;
  for (const u of [G.P, ...G.Z]) { u.fireKey = null; if (u.mark) u.mark = null; u.lockT = 0; }
}
