const fs=require('fs'),assert=require('assert');const rt=fs.readFileSync('js/core/game-runtime.js','utf8'),a=rt.indexOf('async function playMp5BurstFx'),b=rt.indexOf('async function playGunFx',a),v=rt.slice(a,b);
assert(a>=0&&b>a,'MP5 VFX owner missing');
assert(v.includes('Math.min(5,Number(shots)||0)')&&v.includes('length:count'),'visible projectile count must remain exact 5/4/3/2/1');
assert(!v.includes('pistol_bullet')&&!v.includes('bulletFrames'),'MP5 projectile must not reuse Beretta pistol bullet frames');
assert(v.includes('perpX=-baseDy/baseLen')&&v.includes('perpY=baseDx/baseLen'),'scatter must remain perpendicular to the firing line');
assert(v.includes('Math.min(82,Math.round(Number(duration||650)*.126))'),'projectile lifetime must stay distance-aware and capped before the next 95ms shot');
assert(v.includes('interval=95'),'canonical 95ms burst cadence must remain');
console.log('v5.3.334 MP5 mobile projectile clarity invariant regression: PASS');
