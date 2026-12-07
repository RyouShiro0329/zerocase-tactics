#!/usr/bin/env node
'use strict';
// 可捕捉的錯誤：音效缺失／重複、冷載入聲畫錯位、失去蓄力前衝、落地提前、逾時或取消殘留。
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.resolve(__dirname,'..');
const runtime=fs.readFileSync(path.join(root,'js/core/game-runtime.js'),'utf8');
const block=runtime.slice(runtime.indexOf('// v5.8.8 喪屍圖集播放'),runtime.indexOf('function playEnemyDeathSound()'));
const audioSource=fs.readFileSync(path.join(root,'js/audio/local-sfx-registry.js'),'utf8');
const cinematic=fs.readFileSync(path.join(root,'js/combat/cinematic-camera.js'),'utf8');
function setup(opts={}){
 let now=0,id=0;const timers=new Map(),sounds=[],motions=[],frames=[];
 const schedule=(fn,ms)=>{const key=++id;timers.set(key,{fn,at:now+Number(ms)});return key;};
 class Element{
  constructor(){this.style={};this.dataset={};this.children=[];this.parentNode=null;}
  animate(){return {cancel(){}};}
  setAttribute(){}appendChild(x){x.parentNode=this;this.children.push(x);return x;}
  remove(){if(this.parentNode)this.parentNode.children=this.parentNode.children.filter(x=>x!==this);this.parentNode=null;}
 }
 const layer=new Element();const cell=n=>opts.cells?.[n]||({left:n===5?0:100,top:20,width:80,height:80});
 const portrait=slot=>({getBoundingClientRect:()=>({...cell(slot),left:cell(slot).left+20,top:40,width:40,height:40}),animate:(keys,options)=>{const entry={slot,keys,options,at:now,cancelled:false};motions.push(entry);return {cancel:()=>entry.cancelled=true};}});
 class Image{set src(v){if(opts.imageFail)this.onerror?.();else if(!opts.imageHang)schedule(()=>{this.naturalWidth=1448;this.onload?.();},opts.imageDelay||0);}}
 class Audio{
  constructor(src){this.src=src;this.paused=false;sounds.push(this);}
  addEventListener(){}pause(){this.paused=true;this.pauseAt=now;}
  play(){this.requestAt=now;if(opts.audioHang)return new Promise(()=>{});return new Promise((resolve,reject)=>schedule(()=>{if(opts.audioReject)reject(Error('blocked'));else{this.startAt=now;resolve();}},opts.audioDelay||0));}
 }
 const state={combat:true,combatMap:{id:'same'},playerSlot:10,hp:100,maxHp:100};
 const context={Promise,Map,Math,Number,String,Object,Element,Image,Audio,S:state,localStorage:{getItem:()=>opts.muted?'0':'1'},document:{addEventListener(){},createElement:()=>new Element(),createElementNS:()=>new Element(),getElementById:()=>({getBoundingClientRect:()=>({left:0,top:0,right:500,bottom:500})}),querySelector:selector=>opts.noPicture?null:portrait(Number(selector.match(/data-grid-slot="(\d+)"/)?.[1]||10))},combatFxCell:slot=>opts.noCell?null:cell(slot),ensureCombatFxLayer:()=>opts.noLayer?null:layer,setTimeout:schedule,clearTimeout:key=>timers.delete(key),playClawSound:()=>sounds.push({claw:true,at:now})};
 context.window=context;context.ZERO_CASE_VISIBILITY={isCurrentlyVisible:()=>!opts.hidden};context.gridRC=slot=>({r:1,c:slot});
 vm.createContext(context);vm.runInContext(audioSource,context);vm.runInContext(block,context);
 async function micro(){for(let n=0;n<12;n++)await Promise.resolve();}
 async function advance(limit=Infinity){for(let n=0;n<200;n++){await micro();if(!timers.size)break;const [key,t]=[...timers].sort((a,b)=>a[1].at-b[1].at)[0];if(t.at>limit)break;timers.delete(key);now=t.at;t.fn();await micro();if(layer.children.length){const outer=layer.children[0];if(outer.dataset.frame!==undefined)for(const o of layer.children)if(o.dataset.frame!==undefined)frames.push({at:now,index:Number(o.dataset.frame),slot:Number(o.dataset.slot),frame:{...o.children[0].style}});}}await micro();if(limit===Infinity)assert.equal(timers.size,0,'演出超過200次計時仍未完成');}
 return {context,state,timers,sounds,motions,frames,layer,advance,micro,now:()=>now};
}
async function render(e,enemy,phase,target,options){const task=e.context.playZombieAttackFx(enemy,phase,target,options);await e.advance();await task;assert.equal(e.layer.children.length,0);assert.equal(e.timers.size,0);assert(e.motions.every(m=>m.cancelled));}
async function direction(){
 for(const [dx,dy,angle] of [[80,0,0],[80,80,45],[0,80,90],[-80,80,135],[-80,0,180],[-80,-80,-135],[0,-80,-90],[80,-80,-45]]){
  const e=setup({cells:{5:{left:100-dx,top:100-dy,width:80,height:80},10:{left:100,top:100,width:80,height:80}}});await render(e,{type:'experiment',slot:5},'attack',10);
  assert(e.frames.length);assert.equal(parseFloat(e.frames[0].frame.rotate||'0'),angle,'巨噬者衝擊未朝來源→目標方向');
  const body=e.motions.find(m=>m.slot===5),peak=body.keys.find(k=>Math.round(k.offset*1630)===630),parts=peak.translate.split(' ').map(parseFloat);assert(parts[0]*dx+parts[1]*dy>0,'本體方向不一致');
  const cfg=vm.runInContext('ZERO_CASE_ZOMBIE_VFX.experiment',e.context);
  for(const record of e.frames){const [, ,vw,vh]=cfg.visibleBounds[record.index],f=cfg.frames[record.index],scale=parseFloat(record.frame.width)/f[2],a=angle*Math.PI/180;assert((vw*Math.abs(Math.cos(a))+vh*Math.abs(Math.sin(a)))*scale<=78.4+1e-6);assert((vw*Math.abs(Math.sin(a))+vh*Math.abs(Math.cos(a)))*scale<=78.4+1e-6,'旋轉後超出單格');}
 }
}
async function spread(){
 for(const player of [10,11,40])for(const hit of [true,false]){
  const cells={10:{left:100,top:100,width:80,height:80},11:{left:180,top:100,width:80,height:80},9:{left:20,top:100,width:80,height:80},25:{left:100,top:180,width:80,height:80},26:{left:100,top:20,width:80,height:80}};
  const e=setup({cells});e.state.playerSlot=player;e.context.ZERO_CASE_VISIBILITY.isCurrentlyVisible=()=>false;
  const task=e.context.playZombieAttackFx({type:'incubator',slot:5},'fall',10,{spreadSlots:[10,11,9,25,26]});if(hit)e.state.hp=75;await e.advance();await task;
  assert.deepEqual([...new Set(e.frames.map(f=>f.slot))].sort((a,b)=>a-b),[9,10,11,25,26],'缺少完整十字或被命中／視野限制');
  for(const slot of [11,9,25,26]){const fs=e.frames.filter(f=>f.slot===slot);assert(fs[0].at<450);assert.deepEqual([...new Set(fs.map(f=>f.index))],[0,1,2,3,4,5,6,7,8,9,10,11],'鄰格擴散不完整');}
  assert.equal(e.sounds.length,1);assert.equal(e.now(),2300,'360ms下降前段加原速1940ms音效');assert.equal(e.layer.children.length,0);assert.equal(e.timers.size,0);assert.equal(e.state.playerSlot,player);
 }
 const boundary=setup();await render(boundary,{type:'incubator',slot:5},'fall',10,{spreadSlots:[10,11,25]});assert.deepEqual([...new Set(boundary.frames.map(f=>f.slot))].sort((a,b)=>a-b),[10,11,25]);
 for(const change of [e=>e.state.combat=false,e=>e.state.combatMap={}]){const e=setup(),task=e.context.playZombieAttackFx({type:'incubator',slot:5},'fall',10,{spreadSlots:[10,11,9,25,26]});await e.advance(500);change(e);await e.advance();await task;assert(e.now()<1940);assert.equal(e.layer.children.length,0);assert.equal(e.timers.size,0);assert(e.sounds[0].paused);}
}
async function others(){
 for(const [type,ms] of [['infected',360],['feral',480],['harvester',720]]){const e=setup();const task=e.context.playZombieMeleeFeedback({type,slot:5},5,10);await e.advance();await task;assert.equal(e.now(),ms);assert.equal(e.sounds.length,1);assert(e.sounds[0].claw);const body=e.motions.find(m=>m.slot===5);assert(body,'其他喪屍沒有動作');assert(body.keys.some(k=>parseFloat(k.translate)<0));assert(body.keys.some(k=>parseFloat(k.translate)>0));assert(body.cancelled);}
 for(const [type,phase] of [['knife','melee'],['pistol','fire'],['shotgun','fire'],['oldhunter','fire']]){const e=setup();assert.equal(typeof e.context.playEnemyAttackPictureFx,'function');const task=e.context.playEnemyAttackPictureFx({type,slot:5},phase,10);await e.advance();await task;assert.equal(e.sounds.length,0);assert(e.motions.length===1);assert(e.motions[0].cancelled);assert.equal(e.motions[0].options.fill,'none');assert.equal(e.timers.size,0);assert(e.now()<=480);}
 for(const type of ['infected','feral','harvester']){const e=setup({imageDelay:200}),task=e.context.playZombieMeleeFeedback({type,slot:5},5,10);await e.advance();await task;assert.equal(e.sounds[0].at,200,'冷載入爪擊聲早於圖片演出');assert.equal(e.motions[0].at,200);} 
 const hidden=setup({hidden:true});await hidden.context.playEnemyAttackPictureFx({type:'pistol',slot:5},'fire',10);assert.equal(hidden.motions.length,0);
 const e=setup(),task=e.context.playEnemyAttackPictureFx({type:'oldhunter',slot:5},'fire',10);await e.advance(80);e.state.combat=false;await e.advance();await task;assert(e.now()<420);assert(e.motions[0].cancelled);
}
async function canonical(){
 const source=cinematic.slice(cinematic.indexOf('  function artillerySlots(center)'),cinematic.indexOf('  async function aiAction(e)'));
 const e=setup();e.state.playerSlot=40;e.context.gridRC=n=>({r:Math.floor((n-1)/15)+1,c:(n-1)%15+1});e.context.gridSlot=(r,c)=>(r-1)*15+c;Object.assign(e.context,{renderCombat:()=>{},render12:()=>{},sleep:async()=>{},clog:()=>{},aiDist:()=>5,aiDamage:()=>10,aiHurt:()=>{throw Error('範圍外被命中');}});let pending,called;
 e.context.playZombieAttackFx=(enemy,phase,target,options)=>{if(phase==='throw')return Promise.resolve();called={phase,target,options};return new Promise(resolve=>pending=resolve);};vm.runInContext(cinematic.slice(cinematic.indexOf('  async function prepareEnemyAttack('),cinematic.indexOf('  async function aiAttack('))+source,e.context);let done=false;const task=e.context.resolveArtillery({_artilleryTargetSlot:100,type:'incubator',slot:5,hp:50},{}).then(()=>done=true);await e.micro();assert(called);assert.deepEqual(JSON.parse(JSON.stringify(called.options?.spreadSlots)),[100,115,85,101,99]);assert(!done,'AI未等完整擴散');pending();await task;
 const attack=cinematic.slice(cinematic.indexOf('  async function aiAttack(e)'),cinematic.indexOf('  function aiPerception(e)'));
 const calls=[],firearms={pistol:{id:'sw_model10',enemy:{reloadAmount:6}},shotgun:{id:'hr_topper88',enemy:{reloadAmount:1},combat:{pellets:6}},oldhunter:{id:'win_model70',enemy:{reloadAmount:5,magCapacity:5},combat:{}}};
 const c={S:{combat:true,combatMap:{},playerSlot:10,hp:100,maxHp:100},aiDist:()=>2,renderCombat:()=>{},render12:()=>{},combatFirearmTargetName:()=> '角色',sleep:async()=>{},weapon:key=>firearms[key],ZERO_CASE_ENEMY_REGISTRY:{profile:e=>e.type==='pistol'?{quickDraw:{maxDistance:3,secondShotPenalty:.15}}:{},isInfected:()=>false},ZERO_CASE_WEAPON_REGISTRY:{hitChance:()=>1},playEnemyMeleeSound:()=>calls.push('knifeSound'),playMeleeFx:()=>{},playGunFx:async()=>{},playShotgunFx:async()=>{},playLocalSfx:key=>calls.push(key),playShotgunSfx:key=>calls.push(key),playEnemyAttackPictureFx:(enemy,phase)=>{calls.push(enemy.type+':'+phase);return Promise.resolve();},aiDamage:()=>10,aiHurt:()=>10,clog:()=>{},Math};c.window=c;vm.createContext(c);vm.runInContext(cinematic.slice(cinematic.indexOf('  async function prepareEnemyAttack('),cinematic.indexOf('  async function aiAttack('))+attack,c);
 for(const type of ['knife','pistol','shotgun','oldhunter']){calls.length=0;await c.aiAttack({type,weapon:type,slot:5,enemyAmmo:3,hp:100});assert(calls.includes(type+':'+(type==='knife'?'melee':'fire')),'正式AI缺少'+type+'動作');if(type==='pistol')assert.equal(calls.filter(x=>x==='pistol:fire').length,2,'快槍第二發缺少獨立後座');if(type!=='knife'){calls.length=0;await c.aiAttack({type,weapon:type,slot:5,enemyAmmo:0,reloading:true});assert(!calls.some(x=>x.includes(':fire')));}}
}
async function crossDimensions(){
 const terrain=fs.readFileSync(path.join(root,'js/terrain/terrain-assets.js'),'utf8');
 const geometry=terrain.slice(terrain.indexOf('const dims='),terrain.indexOf('const man='));
 const artillery=cinematic.slice(cinematic.indexOf('  function artillerySlots(center)'),cinematic.indexOf('  async function resolveArtillery(e,profile)'));
 for(const [rows,cols] of [[15,15],[20,20],[12,18]]){
  const c={S:{combatMap:{rows,cols}},DEFAULT_ROWS:15,DEFAULT_COLS:15,generationRows:rows,generationCols:cols,Math,Number};c.window=c;vm.createContext(c);vm.runInContext(geometry+'\nwindow.gridRC=rc;window.gridSlot=slot;'+artillery,c);
  for(let slot=1;slot<=rows*cols;slot++){
   const r=Math.floor((slot-1)/cols),col=(slot-1)%cols,expected=[slot];for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]])if(r+dr>=0&&r+dr<rows&&col+dc>=0&&col+dc<cols)expected.push((r+dr)*cols+col+dc+1);
   assert.deepEqual(JSON.parse(JSON.stringify(c.artillerySlots(slot))),expected,'正式十字與實際棋盤邊界／零基座標不一致：'+rows+'×'+cols+'格'+slot);
  }
 }
}
async function main(){await direction();await spread();await others();await canonical();await crossDimensions();console.log('九種敵人動作、巨噬者八方向／格內幾何、canonical完整十字／未命中／離開範圍、15×15／20×20／矩形全部格位邊界、原時軸、一次音效、取消清理：通過');}
main().catch(e=>{console.error(e);process.exit(1);});
