const fs=require('fs'),assert=require('assert');
const read=f=>fs.readFileSync(f,'utf8');
for(const [f,start,end] of [['js/core/game-runtime.js','function executeMp5BurstAttack','function executeGunAttack'],['js/combat/cinematic-camera.js','async function cinematicMp5Burst','async function cinematicShotgun']]){
 const s=read(f),a=s.indexOf(start),b=s.indexOf(end,a),x=s.slice(a,b);
 assert(a>=0&&b>a,f+' MP5 attack block missing');
 assert(!x.includes('if(e.hp<=0)continue;'),f+' must continue rolling hit-count after target death');
 const hit=x.indexOf('hits++'),damage=x.indexOf("if(e.hp>0){const d=applyPlayerDamageToEnemy",hit);
 assert(hit>=0&&damage>hit,f+' must record hit count before live-target damage gate');
 assert(x.includes("命中 <b>'+hits+' 發</b>"),f+' must retain shared multi-projectile log format');
}
console.log('v5.3.359 MP5 hit accounting regression: OK');
