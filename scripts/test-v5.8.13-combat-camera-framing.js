#!/usr/bin/env node
'use strict';
// 移除同框取景、落點切鏡、視野檢查或演出等待時，本測試必須失敗。
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(process.env.ZERO_CASE_TEST_ROOT||path.resolve(__dirname,'..'));
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
function setup(options={}){
 const rows=options.rows||20,cols=options.cols||20,cw=options.cw||80,ch=options.ch||60;
 const slot=(r,c)=>r>=0&&r<rows&&c>=0&&c<cols?r*cols+c+1:null;
 const rc=n=>({r:Math.floor((n-1)/cols),c:(n-1)%cols});
 const vp={clientWidth:cw*5,clientHeight:ch*5,scrollLeft:0,scrollTop:0,getBoundingClientRect(){return {left:10,top:20,right:10+this.clientWidth,bottom:20+this.clientHeight,width:this.clientWidth,height:this.clientHeight};}};
 const grid={clientWidth:cw*cols,clientHeight:ch*rows,scrollWidth:cw*cols,scrollHeight:ch*rows,getBoundingClientRect(){return {left:10-vp.scrollLeft,top:20-vp.scrollTop,width:this.clientWidth,height:this.clientHeight};}};
 const hidden=new Set(options.hidden||[]),events=[],enemies=[];
 let gate=null,renderCount=0;
 const cell=n=>{const p=rc(n);return {left:10+p.c*cw-vp.scrollLeft,top:20+p.r*ch-vp.scrollTop,width:cw,height:ch,right:10+(p.c+1)*cw-vp.scrollLeft,bottom:20+(p.r+1)*ch-vp.scrollTop};};
 const context={console,Promise,Map,Set,Number,String,Object,Math:Object.create(Math),performance:{now:()=>0},requestAnimationFrame:fn=>fn(10000),setTimeout:(fn,ms)=>{if(ms===90)events.push({kind:'hidden-start',pin:context.__zeroCaseCameraPinSlot});queueMicrotask(fn);return 1;},clearTimeout:()=>{},
  S:{combat:true,hp:1000,maxHp:1000,playerSlot:slot(8,11),combatMap:{rows,cols,walls:new Set(),cover:new Set()},enemies,equipment:{},character:'ryan'},SW:{round:1,turnOwner:'enemy',busy:false},
  document:{getElementById:id=>id==='gridViewport'?vp:id==='grid'?grid:null,querySelector:selector=>{const n=Number(selector.match(/^#grid \.cell\[data-grid-slot="(\d+)"\] \.combatUnit(?: img)?$/)?.[1]);if(!n)return null;return {getBoundingClientRect:()=>{const r=cell(n);return {...r,top:r.top-ch*(options.tallUnit?1.5:.15),height:r.height+ch*(options.tallUnit?1.5:.15)};}};}},
  gridRC:rc,gridSlot:slot,combatHasLineOfSight:()=>true,aliveEnemies:()=>enemies.filter(e=>e.hp>0),isBlocked12:()=>false,
  renderCombat:()=>{renderCount++;context.ZERO_CASE_CAMERA?.apply();},render12:()=>context.renderCombat(),clog:()=>{},playPlayerHurtSound:()=>{},playLowHpSound:()=>{},playStepSound:()=>{},clearCombatMenus:()=>{},showTurnBanner:async()=>{},handlePlayerDeath:()=>{},
  playZombieMeleeFeedback:(e,from,to)=>fx('attack',to),playZombieAttackFx:(e,phase,to,opts)=>fx(phase,to,opts),playEnemyAttackPictureFx:()=>Promise.resolve(),playGunFx:(from,to)=>fx('gun',to),playShotgunFx:(from,to)=>fx('shotgun',to),playLocalSfx:()=>{},playShotgunSfx:()=>{},
  ZERO_CASE_TERRAIN:{dimensions:()=>({rows,cols})},ZERO_CASE_VISIBILITY:{isCurrentlyVisible:(map,n)=>!hidden.has(Number(n)),revealHighGroundAttacker:()=>{},revealAttacker:(map,e)=>hidden.delete(Number(e.slot))},
  ZERO_CASE_STATUS:{forceRandomInjury:()=>{},hasNegativeStatus:()=>false,processEndOfRound:()=>({dead:false}),applyArtilleryDebuff:()=>{}},ZERO_CASE_PLAYER_ACTIONS:{beginPlayerTurn:()=>{}},ZERO_CASE_HP_FEEDBACK:{showDamageFrom:before=>events.push({kind:'hp',before,hp:context.S.hp,left:vp.scrollLeft,top:vp.scrollTop})},zeroCaseWaitForCombatFloatSettled:async()=>{events.push({kind:'settle'});if(options.floatGate)await options.floatGate;}
 };
 function fx(phase,to,opts){events.push({kind:'fx',phase,to,opts,left:vp.scrollLeft,top:vp.scrollTop});return (phase==='throw'?Promise.resolve():(gate||Promise.resolve())).then(()=>{if(phase==='fall')opts?.onImpact?.();});}
 context.window=context;context.getComputedStyle=()=>({fontSize:String(options.fontSize||16)+'px'});context.Math.random=()=>.1;vm.createContext(context);
 vm.runInContext(read('js/weapons/weapon-registry.js'),context);vm.runInContext(read('js/enemies/enemy-registry.js'),context);vm.runInContext(read('js/camera/camera-controller.js'),context);
 const cinematic=read('js/combat/cinematic-camera.js');
 vm.runInContext(cinematic.replace(/\}\)\(\);\s*$/,'window.testCinematic={aiAttack,aiAction,resolveArtillery,enemyTurn};})();'),context);
 const add=(type,r,c)=>{const e=context.ZERO_CASE_ENEMY_REGISTRY.create(type,slot(r,c));enemies.push(e);return e;};
 const inside=n=>{const r=cell(n),v=vp.getBoundingClientRect();return r.left>=v.left-1e-6&&r.right<=v.right+1e-6&&r.top>=v.top-1e-6&&r.bottom<=v.bottom+1e-6;};
 return {context,vp,grid,slot,rc,hidden,events,enemies,cell,inside,add,setGate:p=>gate=p,renderCount:()=>renderCount};
}
const checks=[];const test=(name,fn)=>checks.push({name,fn});
const tick=()=>new Promise(setImmediate);
test('收割者三格攻擊先同框，立即扣血並等待完整演出',async()=>{
 for(const [dr,dc] of [[0,3],[0,-3],[3,0],[-3,0],[2,1],[-2,-1],[1,2],[-1,-2]]){
  const env=setup(),e=env.add('harvester',8,8);env.context.S.playerSlot=env.slot(8+dr,8+dc);env.context.ZERO_CASE_CAMERA.focusPlayer();
  let finish,done=false;env.setGate(new Promise(r=>finish=r));const task=env.context.enemyAttack(e).then(()=>done=true);await tick();
  assert(env.inside(env.context.S.playerSlot),'三格受擊者未入鏡 '+dr+','+dc);
  if(dr===-3){const p=env.context.ZERO_CASE_CAMERA.point(env.context.S.playerSlot);assert.equal(env.vp.scrollTop,p.top,'浮字空間不足時沒有取景玩家');}
  else assert(env.inside(e.slot),'可同框方向裁掉攻擊者 '+dr+','+dc);
  const hit=env.events.find(x=>x.kind==='hp');assert(hit&&hit.hp<hit.before,'既有HP沒有立即提交');assert.equal(done,false,'特效未完成便離開');
  const position=[env.vp.scrollLeft,env.vp.scrollTop];env.context.renderCombat();assert.deepEqual([env.vp.scrollLeft,env.vp.scrollTop],position,'render破壞取景鎖定');finish();await task;
 }
});
test('15×15／20×20／矩形所有合法三格方向及縮放取景',()=>{
 for(const [rows,cols,cw,ch] of [[15,15,80,60],[20,20,48,48],[12,18,91,55]]){
  const env=setup({rows,cols,cw,ch});assert.equal(typeof env.context.ZERO_CASE_CAMERA.focusAttack,'function','缺少原owner取景能力');
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)for(const [dr,dc] of [[0,3],[0,-3],[3,0],[-3,0],[2,1],[-2,-1],[1,2],[-1,-2]]){
   const target=env.slot(r+dr,c+dc);if(!target)continue;const source=env.slot(r,c);env.context.S.playerSlot=target;
   const paired=env.context.ZERO_CASE_CAMERA.focusAttack(source,target);assert(env.inside(target),'地圖邊界失去受擊者');
   if(dr===-3)assert.equal(paired,false,'上方三格缺少浮字安全空間仍強制同框');
   else {assert.equal(paired,true,'可同框方向沒有同框');assert(env.inside(source),'地圖邊界失去攻擊者');}
  }
 }
});
test('遠距先看來源出手再回玩家受擊，本體過大近戰維持受擊取景',async()=>{
 for(const options of [{},{tallUnit:true}]){
  const env=setup(options),e=env.add(options.tallUnit?'harvester':'oldhunter',8,8);env.context.S.playerSlot=env.slot(options.tallUnit?11:8,options.tallUnit?8:15);e.enemyAmmo=5;e.reloading=false;
  env.context.ZERO_CASE_CAMERA.focusSlot(e.slot,'enemy',false);await env.context.testCinematic.aiAttack(e);
  const frame=env.events.find(x=>x.kind==='fx');assert(frame,'沒有實際攻擊');assert(env.inside(env.context.S.playerSlot),'受擊角色沒有入鏡');
  const p=env.context.ZERO_CASE_CAMERA.point(options.tallUnit?env.context.S.playerSlot:e.slot);assert.equal(frame.left,p.left);assert.equal(frame.top,p.top,'出手鏡頭不符合攻擊流程');const hit=env.events.find(x=>x.kind==='hp'),victim=env.context.ZERO_CASE_CAMERA.point(env.context.S.playerSlot);assert.equal(hit.left,victim.left);assert.equal(hit.top,victim.top,'受擊浮字晚於切鏡');
 }
});
test('隱藏敵人真正攻擊前揭露來源，受擊鏡頭仍可回玩家',async()=>{
 const env=setup(),e=env.add('harvester',8,8);env.hidden.add(e.slot);env.context.S.playerSlot=env.slot(8,11);env.context.ZERO_CASE_CAMERA.focusSlot(env.slot(2,2),'manual',false);
 await env.context.enemyAttack(e);const hit=env.events.find(x=>x.kind==='hp');assert(hit);assert(env.inside(env.context.S.playerSlot),'受擊者及浮字未入鏡');assert(env.inside(e.slot),'揭露來源未同框');assert(!env.hidden.has(e.slot),'攻擊來源未揭露');
});
test('可見與隱藏孵化者预警均不強制拉鏡，真正投擲另行演出',async()=>{
 for(const visible of [true,false]){
  const env=setup(),e=env.add('incubator',8,8);env.context.S.playerSlot=env.slot(8,12);if(!visible)env.hidden.add(e.slot);env.context.ZERO_CASE_CAMERA.focusPlayer();const before=[env.vp.scrollLeft,env.vp.scrollTop];
  let finish,done=false;env.setGate(new Promise(r=>finish=r));const task=env.context.enemyAttack(e).then(()=>done=true);await tick();
  assert.equal(e._artilleryTargetSlot,env.context.S.playerSlot);assert.equal(done,true);assert.equal(env.events.filter(x=>x.kind==='fx').length,0,'預警不投擲');
  assert.deepEqual([env.vp.scrollLeft,env.vp.scrollTop],before,'预警強制拉鏡或揭露隱藏位置');finish();await task;
 }
});
test('落地先看原鎖定落點、完整十字及上方下降；玩家移位不追蹤',async()=>{
 const env=setup(),e=env.add('incubator',4,4),target=env.slot(10,10);e._artilleryTargetSlot=target;env.context.S.playerSlot=env.slot(17,17);env.hidden.add(e.slot);env.hidden.add(target);env.context.ZERO_CASE_CAMERA.focusPlayer();
 let finish,done=false;env.setGate(new Promise(r=>finish=r));const task=env.context.enemyAttack(e).then(()=>done=true);await tick();
 const frame=env.events.find(x=>x.phase==='fall');assert(frame);assert.equal(frame.to,target,'落點追蹤玩家');assert(env.inside(target),'下降開始前未切落點');
 assert.deepEqual(Array.from(frame.opts.spreadSlots).sort((a,b)=>a-b),[env.slot(9,10),env.slot(10,9),target,env.slot(10,11),env.slot(11,10)].sort((a,b)=>a-b));for(const n of frame.opts.spreadSlots)assert(env.inside(n),'十字被裁掉');
 const targetRect=env.cell(target);assert(targetRect.top-1.525*60>=env.vp.getBoundingClientRect().top,'上方下降軌跡被鏡頭裁掉');assert.equal(env.events.filter(x=>x.kind==='hp').length,0);assert.equal(done,false);
 const position=[env.vp.scrollLeft,env.vp.scrollTop];env.context.renderCombat();assert.deepEqual([env.vp.scrollLeft,env.vp.scrollTop],position);assert(!env.hidden.has(e.slot)&&env.hidden.has(target),'只揭露施放者來源格');finish();await task;
});
test('落點上下左右地圖邊界保留全部合法十字格',async()=>{
 for(const [r,c] of [[0,0],[0,19],[19,0],[19,19],[0,10],[19,10],[10,0],[10,19]]){
  const env=setup(),e=env.add('incubator',8,8);e._artilleryTargetSlot=env.slot(r,c);env.context.S.playerSlot=env.slot(15,15);await env.context.enemyAttack(e);
  const frame=env.events.find(x=>x.phase==='fall');assert(frame);for(const n of frame.opts.spreadSlots)assert(env.inside(n),'邊界十字未完整入鏡');
 }
});
test('落地命中在觸地事件提交HP，動畫等待期間鏡頭留在落點',async()=>{
 const env=setup(),e=env.add('incubator',2,2);env.context.S.playerSlot=env.slot(10,11);e._artilleryTargetSlot=env.slot(10,10);
 let finish,done=false;env.setGate(new Promise(r=>finish=r));const task=env.context.enemyAttack(e).then(()=>done=true);await tick();assert.equal(env.events.filter(x=>x.kind==='hp').length,0,'觸地前提前扣血');assert(env.inside(env.context.S.playerSlot));assert.equal(done,false);finish();await task;assert(env.events.some(x=>x.kind==='hp'&&x.hp<x.before),'觸地後未提交HP');
});
test('落地準備時結束戰鬥或切換地圖，不播放舊落點／扣血',async()=>{
 for(const change of ['end','map']){
  const env=setup(),e=env.add('incubator',2,2);e._artilleryTargetSlot=env.context.S.playerSlot;
  const task=env.context.enemyAttack(e);if(change==='end')env.context.S.combat=false;else env.context.S.combatMap={rows:20,cols:20,walls:new Set(),cover:new Set()};await task;
  assert.equal(env.events.filter(x=>x.phase==='fall'||x.kind==='hp').length,0,'跨場景仍執行舊演出');
 }
});
test('可見投擲結束且下一敵人隱藏時，等待完才回玩家',async()=>{
 const env=setup(),e=env.add('incubator',8,8),next=env.add('infected',17,17);env.context.S.playerSlot=env.slot(8,12);env.hidden.add(next.slot);e._artilleryTargetSlot=env.context.S.playerSlot;
 let finish;env.setGate(new Promise(r=>finish=r));const task=env.context.ZERO_CASE_COMBAT_CINEMATIC.enemyTurn();await tick();assert(env.inside(env.context.S.playerSlot));assert(env.events.some(x=>x.phase==='throw'&&x.to===e.slot));assert(env.events.some(x=>x.phase==='fall'));finish();env.setGate(null);await task;
 assert.equal(env.context.SW.turnOwner,'player');assert.equal(env.context.__zeroCaseCameraPinSlot,env.context.S.playerSlot);
 // 真正進入下一個隱藏單位前必須已回到玩家；不依賴已移除的520ms空等。
 assert.equal(env.events.find(x=>x.kind==='hidden-start')?.pin,env.context.S.playerSlot,'只在整回合結束才回玩家');
});
test('已完整同框不額外切鏡；取景幾何失效不中斷傷害',async()=>{
 const env=setup(),e=env.add('harvester',8,8);env.context.S.playerSlot=env.slot(8,9);env.context.ZERO_CASE_CAMERA.focusPlayer();const before=[env.vp.scrollLeft,env.vp.scrollTop];
 env.context.ZERO_CASE_CAMERA.focusAttack(e.slot,env.context.S.playerSlot);assert.deepEqual([env.vp.scrollLeft,env.vp.scrollTop],before,'同框仍反覆切鏡');
 env.context.document.querySelector=()=>{throw new Error('模擬畫面已移除');};await env.context.enemyAttack(e);assert(env.events.some(x=>x.kind==='hp'),'鏡頭例外中斷戰鬥');
 const missing=setup(),a=missing.add('harvester',8,8);missing.context.document.getElementById=()=>null;await missing.context.enemyAttack(a);assert(missing.events.some(x=>x.kind==='hp'),'缺少viewport中斷戰鬥');
});
test('受擊浮字未結束，不切鏡下一個可見敵人或回玩家',async()=>{
 let finish;const gate=new Promise(r=>finish=r),env=setup({floatGate:gate}),e=env.add('harvester',8,8);const next=env.add('incubator',7,8);env.context.S.playerSlot=env.slot(8,11);next._artilleryTargetSlot=env.context.S.playerSlot;
 let done=false;const task=env.context.ZERO_CASE_COMBAT_CINEMATIC.enemyTurn().then(()=>done=true);await tick();
 assert(env.events.some(x=>x.kind==='hp'),'沒有執行受擊');assert(env.events.some(x=>x.kind==='settle'),'沒有等待浮字');assert.equal(env.events.filter(x=>x.kind==='hidden-start').length,0,'浮字前已進入下一單位');assert.equal(done,false);
 const before=[env.vp.scrollLeft,env.vp.scrollTop];await tick();assert.deepEqual([env.vp.scrollLeft,env.vp.scrollTop],before,'浮字未結束切鏡');finish();await task;assert(env.events.some(x=>x.phase==='throw'),'下一可見敵人沒有接續');
});
test('玩家位於上方三格時，取景保留頭頂完整浮字行程',async()=>{
 const env=setup(),e=env.add('harvester',8,8);env.context.S.playerSlot=env.slot(5,8);await env.context.enemyAttack(e);
 const head=env.cell(env.context.S.playerSlot).top-60*.15;
 assert(head-4-16*1.55-34>=env.vp.getBoundingClientRect().top,'頭頂浮字完整行程仍被裁掉');
});
test('實際字級改變時，浮字安全範圍跟隨 computed font size',()=>{
 for(const [fontSize,paired] of [[12,true],[16,true],[28,false]]){
  const env=setup({fontSize,cw:48,ch:48}),source=env.slot(8,8);env.context.S.playerSlot=env.slot(6,8);
  assert.equal(env.context.ZERO_CASE_CAMERA.focusAttack(source,env.context.S.playerSlot),paired,'沒有依實際字級選擇同框／受擊取景');
  const head=env.cell(env.context.S.playerSlot).top-48*.15;assert(head-4-fontSize*1.55-34>=env.vp.getBoundingClientRect().top,'實際字級浮字被裁掉');
 }
});
async function main(){
 const selected=process.argv.find(x=>x.startsWith('--case='))?.slice(7);let failed=0;
 for(let i=0;i<checks.length;i++){if(selected&&selected!==String(i+1))continue;try{await checks[i].fn();console.log('通過：'+checks[i].name);}catch(e){failed++;console.error('失敗：'+checks[i].name+'\n'+e.stack);}}
 if(failed)process.exitCode=1;
}
main().catch(e=>{console.error(e);process.exitCode=1;});
