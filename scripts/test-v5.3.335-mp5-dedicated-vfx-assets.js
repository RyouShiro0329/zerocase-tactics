const fs=require('fs'),assert=require('assert');
for(const f of ['assets/vfx/mp5/mp5_projectile.png','assets/vfx/mp5/mp5_muzzle.png']){
 assert(fs.existsSync(f),f+' missing');const b=fs.readFileSync(f);assert(b.length>100,f+' unexpectedly empty');assert.strictEqual(b.subarray(1,4).toString(),'PNG',f+' must be PNG');
}
const rt=fs.readFileSync('js/core/game-runtime.js','utf8'),a=rt.indexOf('const ZERO_CASE_MP5_VFX='),b=rt.indexOf('async function playGunFx',a),v=rt.slice(a,b);
assert(a>=0&&b>a,'dedicated MP5 VFX registry/owner missing');
assert(v.includes("projectile:'assets/vfx/mp5/mp5_projectile.png'")&&v.includes("muzzle:'assets/vfx/mp5/mp5_muzzle.png'"),'MP5 dedicated asset paths missing');
assert(v.includes("document.createElement('img')")&&v.includes('bullet.src=ZERO_CASE_MP5_VFX.projectile'),'MP5 projectile must render dedicated image asset');
assert(v.includes('muzzle.src=ZERO_CASE_MP5_VFX.muzzle'),'MP5 muzzle must render dedicated image asset');
assert(!v.includes("document.createElement('div')")&&!v.includes("borderRadius:'50%'")&&!v.includes('background:'),'old CSS pellet rendering must be removed');
assert(!v.includes('ZERO_CASE_PISTOL_VFX')&&!v.includes('pistol_bullet'),'MP5 VFX must not reuse Beretta visual assets');
assert(v.includes('Math.min(5,Number(shots)||0)')&&v.includes('length:count'),'shots must still drive exact 5/4/3/2/1 projectiles');
assert(v.includes('spread=(Math.random()-.5)*cell*.58'),'dedicated projectile must retain slight randomized scatter');
assert(v.includes('Math.min(82,Math.round(Number(duration||650)*.126))'),'projectile lifetime must remain distance-aware and capped below 95ms cadence');
const weapon=fs.readFileSync('js/weapons/weapon-registry.js','utf8');
assert(weapon.includes("fireMode:'burst5'")&&weapon.includes('burstSize:5')&&weapon.includes('min:29,max:41')&&weapon.includes('burstIntervalMs:95'),'MP5 gameplay spec changed unexpectedly');
console.log('v5.3.359 MP5 dedicated VFX assets regression: PASS');
