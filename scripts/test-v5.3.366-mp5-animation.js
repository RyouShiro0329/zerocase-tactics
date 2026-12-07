const fs=require('fs'),vm=require('vm'),assert=require('assert'),cp=require('child_process');
const runtime=fs.readFileSync('js/core/game-runtime.js','utf8');
const start=runtime.indexOf('const ZERO_CASE_MP5_VFX='),end=runtime.indexOf('const ZERO_CASE_FAL_VFX=',start);
assert(start>=0&&end>start,'MP5 專用 VFX owner 不存在');
async function simulate(shots){
 const elements=[],delays=[],fx={appendChild(el){elements.push(el);}};
 const math=Object.create(Math);math.random=()=>.5;
 const ctx={Math:math,Number,Object,Promise,performance:{now:()=>0},ensureCombatFxLayer:()=>fx,combatFxPoint:n=>n===1?{x:100,y:100}:{x:300,y:100},combatFxCell:()=>({width:64,height:64}),document:{createElement:tag=>({tag,style:{},remove(){this.removed=true;}})},requestAnimationFrame:cb=>cb(100),window:{setTimeout(cb,delay){delays.push(delay);cb();}},console};
 vm.createContext(ctx);vm.runInContext(runtime.slice(start,end)+'\nwindow.testMp5=playMp5BurstFx;',ctx);
 await ctx.window.testMp5(1,2,shots,95,760);
 return {bullets:elements.filter(e=>e.className?.includes('zeroCaseMp5Bullet')),muzzles:elements.filter(e=>e.className?.includes('zeroCaseMp5Muzzle')),impacts:elements.filter(e=>e.className?.includes('zeroCaseMp5Impact')),delays};
}
(async()=>{
 for(const n of [1,2,3,4,5]){
  const x=await simulate(n);assert.equal(x.bullets.length,n,`${n} 發須有 ${n} 顆可見彈頭`);assert.equal(x.muzzles.length,n);assert.equal(x.impacts.length,n,'每發都要有獨立命中視覺');
  assert(x.bullets.every(b=>b.removed),'彈頭完成後須移除');
  if(n===5){assert([0,95,190,285,380].every(ms=>x.delays.includes(ms)),'五發必須維持 95ms 發射排程');const y=x.bullets.map(b=>Number.parseFloat(b.style.top));assert(new Set(y.map(v=>v.toFixed(2))).size>=4,'固定亂數下五發仍須有不同散射軌跡');assert(Math.max(...y)-Math.min(...y)>=12,'五發終點散射須可辨識');assert(Math.max(...y)-Math.min(...y)<64,'散射仍應落在目標附近');}
 }
 const py=cp.spawnSync('python3',['-c',`from PIL import Image
for name in ('mp5_projectile','mp5_muzzle','mp5_impact'):
 im=Image.open('assets/vfx/mp5/'+name+'.png').convert('RGBA')
 assert im.getchannel('A').getextrema()[0]==0 and im.getchannel('A').getextrema()[1]>200,name
assert Image.open('assets/vfx/mp5/mp5_projectile.png').size[0]>=96
print('透明 MP5 素材可解碼')`],{encoding:'utf8'});
 assert.equal(py.status,0,py.stderr);
 const weapon=fs.readFileSync('js/weapons/weapon-registry.js','utf8');assert(weapon.includes("label:'9×19mm 彈藥'"),'MP5 仍使用 9×19 毫米');
 console.log('v5.4.7 MP5 9 毫米彈頭、五發散射與命中動畫：通過');
})().catch(e=>{console.error(e);process.exitCode=1;});
