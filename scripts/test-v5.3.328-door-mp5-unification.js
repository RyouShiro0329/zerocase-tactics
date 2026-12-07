const fs=require('fs'),assert=require('assert'),vm=require('vm');
const read=p=>fs.readFileSync(p,'utf8');
const ctx={window:{},console};ctx.window.window=ctx.window;vm.createContext(ctx);vm.runInContext(read('js/weapons/weapon-registry.js'),ctx);
const m=ctx.window.ZERO_CASE_WEAPON_REGISTRY.get('mp5');assert.deepStrictEqual(JSON.parse(JSON.stringify(m.combat.playerDamage)),{min:29,max:41});
for(const f of ['js/core/game-runtime.js','js/combat/cinematic-camera.js']){const s=read(f),a=s.indexOf(f.includes('core')?'function executeMp5BurstAttack':'async function cinematicMp5Burst'),b=s.indexOf(f.includes('core')?'function executeGunAttack':'async function cinematicShotgun',a),x=s.slice(a,b);assert(x.includes("命中 <b>'+hits+' 發</b>"),f+' must use shared hit-count log');assert(!x.includes("hits+'/'+shots"),f+' must not use fraction hit log');}
const vis=read('js/inventory/unified-item-visuals.js');assert(vis.includes("weapon?.id==='mp5'")&&vis.includes('ZERO_CASE_WEAPON_VISUAL_ASSETS?.mp5'));
const wa=read('js/weapons/weapon-visual-assets.js');assert(wa.includes("mp5:'assets/weapons/mp5.jpg'"));assert(fs.existsSync('assets/weapons/mp5.jpg'));
const door=read('js/audio/door-sfx.js'),reg=read('js/exploration/region-system.js');assert(/open:'assets\/[^']+\.mp3'/.test(door)&&/close:'assets\/[^']+\.mp3'/.test(door));assert(reg.includes("playDoorSfx?.('open',.78)")&&reg.includes("playDoorSfx?.('close',.78)"));
const cfg=JSON.parse(read('build/standalone-modules.json'));assert(cfg.modules.includes('js/audio/door-sfx.js'));assert.strictEqual(cfg.modules.length,85);
console.log('PASS v5.3.359 door SFX + MP5 visual/damage/multi-projectile log unification');
