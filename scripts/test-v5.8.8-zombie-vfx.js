#!/usr/bin/env node
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..'),runtime=fs.readFileSync(path.join(root,'js/core/game-runtime.js'),'utf8'),ai=fs.readFileSync(path.join(root,'js/combat/cinematic-camera.js'),'utf8');
const start=runtime.indexOf('// v5.8.8 喪屍圖集播放'),end=runtime.indexOf('// v5.8.8 喪屍圖集結束');
assert(start>=0&&end>start,'缺少正式喪屍圖集播放 owner');
const block=runtime.slice(start,end);
assert(/masks/.test(block),'缺少逐幀內容遮罩');
function setup(options={}){
 let timerId=0;const timers=new Map(),seen=[];
 class Element{constructor(){this.attributes={};this.style={};this.children=[];this.dataset={};this.parentNode=null;}setAttribute(k,v){this.attributes[k]=v;}appendChild(x){x.parentNode=this;this.children.push(x);return x;}remove(){if(this.parentNode){this.parentNode.children=this.parentNode.children.filter(x=>x!==this);this.parentNode=null;}}}
 const layer=new Element(),rect={left:20,top:30,width:80,height:60},viewport={left:25,top:35,right:95,bottom:85};
 class Image{set src(v){this._src=v;if(options.fail){this.onerror?.();}else if(!options.hang){this.naturalWidth=2000;this.onload?.();}}get src(){return this._src;}}
 const context={Promise,Map,Math,Number,String,document:{createElement:()=>new Element(),createElementNS:()=>new Element(),getElementById:()=>({getBoundingClientRect:()=>viewport})},Image,S:{combat:true,combatMap:{},playerSlot:10},combatFxCell:n=>options.noCell?null:rect,ensureCombatFxLayer:()=>layer,setTimeout:(fn,ms)=>{const id=++timerId;timers.set(id,{fn,ms});return id;},clearTimeout:id=>timers.delete(id)};
 context.window=context;context.ZERO_CASE_VISIBILITY={isCurrentlyVisible:()=>!options.hidden};vm.createContext(context);vm.runInContext(block+'\nthis.registry=ZERO_CASE_ZOMBIE_VFX;',context);
 async function flush(){for(let step=0;step<100;step++){await Promise.resolve();await Promise.resolve();if(timers.size){const [id,t]=[...timers.entries()].sort((a,b)=>a[1].ms-b[1].ms)[0];timers.delete(id);if(layer.children.length){const outer=layer.children[0],frame=outer.children[0],img=frame?.children[0];seen.push({outer:{...outer.style},frame:{...frame?.style},img:{...img?.style},index:outer.dataset.frame});}t.fn();}else{await Promise.resolve();if(!timers.size)break;}}}
 return {context,layer,rect,viewport,timers,seen,flush};
}
async function main(){
 const specs={experiment:12,harvester:12,feral:8,infected:6,incubator_throw:6,incubator_fall:12};
 for(const [key,count] of Object.entries(specs)){
  const env=setup(),cfg=env.context.registry[key];assert(cfg,'缺少 '+key);assert.equal(cfg.frames.length,count);
  const file=path.join(root,cfg.src);assert(fs.existsSync(file));const png=fs.readFileSync(file);assert.equal(png.readUInt32BE(16),cfg.width);assert.equal(png.readUInt32BE(20),cfg.height);
  for(const [x,y,w,h] of cfg.frames){assert(x>=0&&y>=0&&w>0&&h>0&&x+w<=cfg.width&&y+h<=cfg.height,'裁切超出圖集 '+key);}
  const type=key.startsWith('incubator')?'incubator':key,phase=key.endsWith('throw')?'throw':key.endsWith('fall')?'fall':'attack';
  const promise=env.context.playZombieAttackFx({type},phase,10);await env.flush();await promise;
  assert.equal(env.layer.children.length,0,'結束未清理');assert.equal(env.timers.size,0,'殘留計時器');
  assert.deepEqual([...new Set(env.seen.map(x=>Number(x.index)))],Array.from({length:count},(_,i)=>i),'未完整依序逐幀 '+key);
  for(const frame of env.seen){assert.equal(frame.outer.overflow,'hidden');assert.equal(parseFloat(frame.outer.width),80);assert.equal(parseFloat(frame.outer.height),phase==='fall'&&Number(frame.index)<3?180:60);const left=parseFloat(frame.frame.left),top=parseFloat(frame.frame.top),width=parseFloat(frame.frame.width),height=parseFloat(frame.frame.height);assert(Math.max(0,Math.min(80,left+width)-Math.max(0,left))<=80&&Math.max(0,Math.min(60,top+height)-Math.max(0,top))<=60,'裁切後超出格內');const [vx,vy,vw,vh]=cfg.visibleBounds[Number(frame.index)],scale=parseFloat(frame.img.width)/cfg.width,visibleLeft=left+vx*scale,visibleTop=top+vy*scale;if(!(phase==='fall'&&Number(frame.index)<3))assert(visibleLeft>=-1e-8&&visibleTop>=-1e-8&&visibleLeft+vw*scale<=80+1e-8&&visibleTop+vh*scale<=60+1e-8,'可見主體超出格內');if(phase==='fall'&&Number(frame.index)<3){assert(vw*scale<=80*.35+1e-8&&vh*scale<=60*.45+1e-8,'下降物過大');assert(visibleTop>=0&&visibleTop+vh*scale<=180,'下降超出軌跡框');}else {const a=parseFloat(frame.frame.rotate)*Math.PI/180,c=Math.abs(Math.cos(a)),sn=Math.abs(Math.sin(a));assert(Math.abs(Math.max((vw*c+vh*sn)*scale/80,(vw*sn+vh*c)*scale/60)-.98)<1e-8,'旋轉可見主體未放大');};assert(frame.outer.clipPath.includes('5px'),'缺少 viewport 裁切');assert(/^url\(#zcZombieClip/.test(frame.frame.clipPath),'沒有套用該幀內容遮罩');}
 }
 for(const opts of [{fail:true},{hang:true},{noCell:true},{hidden:true}]){const env=setup(opts),p=env.context.playZombieAttackFx({type:'incubator'},'throw',5);await env.flush();await p;assert.equal(env.layer.children.length,0);assert.equal(env.timers.size,0);}
 const follow=setup(),p=follow.context.playZombieAttackFx({type:'infected'},'attack',10);await Promise.resolve();await Promise.resolve();await Promise.resolve();follow.rect.left=55;follow.rect.width=40;await follow.flush();await p;assert(follow.seen.some(f=>parseFloat(f.outer.left)===55&&parseFloat(f.outer.width)===40),'攝影機／縮放未同步');
 const cancel=setup(),q=cancel.context.playZombieAttackFx({type:'feral'},'attack',10);await Promise.resolve();await Promise.resolve();await Promise.resolve();cancel.context.S.combat=false;await cancel.flush();await q;assert.equal(cancel.layer.children.length,0);
 // 直接執行 canonical AI，證明立即傷害、單一音效入口與等待動作完成。
 const attackSource=ai.slice(ai.indexOf('  async function aiAttack(e){'),ai.indexOf('  function aiPerception(e)'));
 for(const type of ['infected','feral','experiment','harvester']){
  let release,settled=false,hits=0,sounds=0;const wait=new Promise(r=>release=r),profile=type==='harvester'?{rangedRange:3,guaranteedInjury:true}:{};
  const ctx={S:{combat:true,playerSlot:10,combatMap:{},hp:100,maxHp:100,equipment:{},character:'ryan'},Math,Number,String,aiDist:()=>1,renderCombat:()=>{},render12:()=>{},combatFirearmTargetName:()=>'',sleep:async()=>{},weapon:()=>null,aiDamage:()=>25,aiHurt:()=>{hits++;return 25;},playZombieMeleeFeedback:e=>{assert.equal(e.type,type);sounds++;return wait;},playClawSound:()=>assert.fail('重複舊音效'),playClawFx:()=>assert.fail('舊爪擊不應播放'),clog:()=>{},clamp:(n,min,max)=>Math.max(min,Math.min(max,n))};ctx.window=ctx;ctx.ZERO_CASE_ENEMY_REGISTRY={profile:()=>profile,isInfected:()=>true};vm.createContext(ctx);vm.runInContext(ai.slice(ai.indexOf('  async function prepareEnemyAttack('),ai.indexOf('  async function aiAttack('))+attackSource,ctx);
  const task=ctx.aiAttack({type,slot:5,hp:100,maxHp:100}).then(()=>settled=true);await new Promise(setImmediate);assert.equal(hits,1);assert.equal(sounds,1);assert.equal(settled,false,'動畫未完成便進入下一動作');release();await task;
 }
 const artillerySource=ai.slice(ai.indexOf('  function artillerySlots(center){'),ai.indexOf('  async function aiAction(e){'));
 let phase,position,release,hits=0;const wait=new Promise(r=>release=r),ctx={S:{playerSlot:20,combat:true,combatMap:{},hp:100},Number,String,aiDist:()=>5,sleep:async()=>{},clog:()=>{},render12:()=>{},gridRC:()=>null,aiHurt:()=>{hits++;return 12;},aiDamage:()=>12,playZombieAttackFx:(e,p,s)=>{phase=p;position=s;return p==='throw'?Promise.resolve():wait;}};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(ai.slice(ai.indexOf('  async function prepareEnemyAttack('),ai.indexOf('  async function aiAttack('))+artillerySource,ctx);const e={type:'incubator',_artilleryTargetSlot:10,slot:5,hp:50};const task=ctx.resolveArtillery(e,{artillery:{}});await new Promise(setImmediate);assert.equal(position,10,'落下追蹤到玩家新位置');assert.equal(phase,'fall');assert.equal(hits,0);assert.equal(e._artilleryTargetSlot,0);release();await task;
 const actionSource=ai.slice(ai.indexOf('  async function aiAction(e){'),ai.indexOf('  window.moveEnemyTowardPlayer='));
 let throwRelease,thrown=false,done=false;const throwing=new Promise(r=>throwRelease=r),lock={type:'incubator',slot:5,hp:50};
 const actionContext={S:{combat:true,hp:100,playerSlot:10,combatMap:{}},Number,String,aiSanitizePositions:()=>{},aiDist:()=>4,weapon:()=>null,aiPerception:()=>({}),aiCanSeePlayer:()=>true,sleep:async()=>{},aiRememberVisual:()=>{},clog:()=>{},render12:()=>{},playZombieAttackFx:(enemy,phase,slot)=>{assert.strictEqual(enemy,lock);assert.equal(phase,'throw');assert.equal(slot,5);thrown=true;return throwing;}};
 actionContext.window=actionContext;actionContext.ZERO_CASE_ENEMY_REGISTRY={profile:()=>({family:'infected',artillery:{range:5}})};actionContext.ZERO_CASE_VISIBILITY={isCurrentlyVisible:()=>true};vm.createContext(actionContext);vm.runInContext(actionSource,actionContext);
 const throwingTask=actionContext.aiAction(lock).then(()=>done=true);await new Promise(setImmediate);assert.equal(thrown,false,'預警不得播放投擲');assert.equal(lock._artilleryTargetSlot,10);assert.equal(done,true);throwRelease();await throwingTask;
 const content=require('child_process').spawnSync('python3',['-B',path.join(root,'scripts/test-v5.8.8-zombie-frame-content.py')],{encoding:'utf8'});assert.equal(content.status,0,content.stdout+content.stderr);

 const manifest=JSON.parse(fs.readFileSync(path.join(root,'build/external-assets.json'),'utf8'));for(const n of ['experiment','harvester','feral','infected','incubator'])assert(manifest.assets.some(a=>a.path==='assets/vfx/zombies/'+n+'.png'));
 console.log('喪屍六段圖集、逐幀裁切、格內／viewport、縮放、視野、冷載入失敗／逾時、取消清理、四種攻擊與固定落點直接回歸：通過');
}
main().catch(e=>{console.error(e);process.exit(1);});
