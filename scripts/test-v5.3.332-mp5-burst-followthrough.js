const fs=require('fs'),assert=require('assert');
const read=f=>fs.readFileSync(f,'utf8');
const item=read('js/items/item-registry.js');
assert(item.includes('固定以五連發射擊'),'MP5 item detail text must say five-round burst');
const rt=read('js/core/game-runtime.js'),cam=read('js/combat/cinematic-camera.js');
for(const [f,start,end] of [['js/core/game-runtime.js','function executeMp5BurstAttack','function executeGunAttack'],['js/combat/cinematic-camera.js','async function cinematicMp5Burst','async function cinematicShotgun']]){
  const s=read(f),a=s.indexOf(start),b=s.indexOf(end,a),x=s.slice(a,b);
  assert(a>=0&&b>a,f+' MP5 attack block missing');
  assert(!x.includes('if(e.hp<=0)continue;'),f+' must keep rolling hits after target death');
  assert(x.includes('hits++;'),f+' must still record each successful hit roll');
  assert(x.includes("if(e.hp>0){const d=applyPlayerDamageToEnemy")||x.includes("if(e.hp>0){const d=applyPlayerDamageToEnemy(e,raw,'gun')"),f+' must gate actual HP damage on live targets only');
}
const vfx=rt.slice(rt.indexOf('async function playMp5BurstFx'),rt.indexOf('async function playGunFx'));
assert(vfx.includes('perpX=-baseDy/baseLen')&&vfx.includes('perpY=baseDx/baseLen'),'MP5 burst VFX must derive scatter perpendicular to the firing line');
assert(vfx.includes('spreadAmount=cell*(.12+Math.random()*.24)')||vfx.includes('spread=(Math.random()-.5)*cell*.58'),'MP5 burst VFX must randomize visible spread');
assert((vfx.includes('targetX=to.x+perpX*spreadSign*spreadAmount')&&vfx.includes('targetY=to.y+perpY*spreadSign*spreadAmount'))||(vfx.includes('targetX=to.x+perpX*spread')&&vfx.includes('targetY=to.y+perpY*spread')),'MP5 burst VFX must fly toward slightly different endpoints');
console.log('v5.3.359 MP5 follow-through/text/scatter regression: PASS');
