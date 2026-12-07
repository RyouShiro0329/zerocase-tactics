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
 const context={Promise,Map,Math,Number,String,Object,Element,Image,Audio,S:state,localStorage:{getItem:()=>opts.muted?'0':'1'},document:{addEventListener(){},createElement:()=>new Element(),createElementNS:()=>new Element(),getElementById:()=>({getBoundingClientRect:()=>opts.viewport||({left:0,top:0,right:500,bottom:500})}),querySelector:selector=>opts.noPicture?null:portrait(Number(selector.match(/data-grid-slot="(\d+)"/)?.[1]||10))},combatFxCell:slot=>opts.noCell?null:cell(slot),ensureCombatFxLayer:()=>opts.noLayer?null:layer,setTimeout:schedule,clearTimeout:key=>timers.delete(key),playClawSound:()=>sounds.push({claw:true,at:now})};
 context.window=context;context.ZERO_CASE_VISIBILITY={isCurrentlyVisible:()=>!opts.hidden};context.gridRC=slot=>({r:1,c:slot});
 vm.createContext(context);vm.runInContext(audioSource,context);vm.runInContext(block,context);
 async function micro(){for(let n=0;n<12;n++)await Promise.resolve();}
 async function advance(limit=Infinity){for(let n=0;n<200;n++){await micro();if(!timers.size)break;const [key,t]=[...timers].sort((a,b)=>a[1].at-b[1].at)[0];if(t.at>limit)break;timers.delete(key);now=t.at;t.fn();await micro();if(layer.children.length){const outer=layer.children[0];if(outer.dataset.frame!==undefined)for(const o of layer.children)if(o.dataset.frame!==undefined)frames.push({at:now,index:Number(o.dataset.frame),slot:Number(o.dataset.slot),frame:{...o.children[0].style},outer:{...o.style},drop:Number(o.dataset.drop||0)});}}await micro();if(limit===Infinity)assert.equal(timers.size,0,'演出超過200次計時仍未完成');}
 return {context,state,timers,sounds,motions,frames,layer,advance,micro,now:()=>now};
}
async function render(e,enemy,phase,target,options){const task=e.context.playZombieAttackFx(enemy,phase,target,options);await e.advance();await task;assert.equal(e.layer.children.length,0);assert.equal(e.timers.size,0);assert(e.motions.every(m=>m.cancelled));}
async function throwing(){
 for(const [dx,dy,angle] of [[80,0,0],[80,80,45],[0,80,90],[-80,80,135],[-80,0,180],[-80,-80,-135],[0,-80,-90],[80,-80,-45]]){
 const e=setup({cells:{5:{left:100-dx,top:100-dy,width:80,height:80},10:{left:100,top:100,width:80,height:80}}});e.state.playerSlot=40;
 await render(e,{type:'incubator',slot:5,_artilleryTargetSlot:10},'throw',5);assert.equal(e.sounds.length,1);assert.equal(e.now(),2500);
 const cfg=vm.runInContext('ZERO_CASE_ZOMBIE_VFX.incubator_throw',e.context);
 for(const f of e.frames){assert(Math.abs(parseFloat(f.frame.rotate)-(angle+60))<1e-6,'投擲未校正原圖右上方向並朝固定落點');const [, ,vw,vh]=cfg.visibleBounds[f.index],scale=parseFloat(f.frame.width)/cfg.frames[f.index][2],a=(angle+60)*Math.PI/180,c=Math.abs(Math.cos(a)),sn=Math.abs(Math.sin(a));assert((vw*c+vh*sn)*scale<=78.4+1e-6);assert((vw*sn+vh*c)*scale<=78.4+1e-6,'旋轉投擲超出來源格');}
 }
}
async function fall(){
 const cells={10:{left:100,top:180,width:80,height:80},11:{left:180,top:180,width:80,height:80},9:{left:20,top:180,width:80,height:80},25:{left:100,top:260,width:80,height:80},26:{left:100,top:100,width:80,height:80}};
 for(const player of [10,11,40])for(const hidden of [true,false]){
 const e=setup({cells,hidden});e.state.playerSlot=player;await render(e,{type:'incubator',slot:5},'fall',10,{spreadSlots:[10,11,9,25,26]});
 for(const f of e.frames.filter(f=>f.index>=3))assert.equal(parseFloat(f.frame.rotate),0,'地面十字被直立旋轉');
 assert.equal(e.now(),2300,'新增下降前段未保留原速1.94秒落地聲');assert.equal(e.sounds.length,1);assert.equal(e.sounds[0].startAt,360);
 const descent=e.frames.filter(f=>f.slot===10&&f.index<3);assert(descent.some(f=>f.drop<=-1.5),'沒有從落點上方跨格下降');assert(descent.some(f=>f.drop<0&&f.drop>-.1),'下降未接回中心');
 for(let i=1;i<descent.length;i++)assert(descent[i].drop>=descent[i-1].drop,'下降軌跡反向');
 for(const slot of [9,10,11,25,26]){const f=e.frames.filter(f=>f.slot===slot&&f.index>=3);assert.deepEqual([...new Set(f.map(x=>x.index))],[3,4,5,6,7,8,9,10,11]);assert(f.every(x=>parseFloat(x.frame.rotate)===0),'地面腐殖被立起或轉向');assert(f[0].at>=450);}
 const cfg=vm.runInContext('ZERO_CASE_ZOMBIE_VFX.incubator_fall',e.context);
 for(const f of e.frames){const [vx,vy,vw,vh]=cfg.visibleBounds[f.index],scale=parseFloat(f.frame.width)/cfg.frames[f.index][2],x=parseFloat(f.outer.left)+parseFloat(f.frame.left)+(vx+vw/2)*scale,y=parseFloat(f.outer.top)+parseFloat(f.frame.top)+(vy+vh/2)*scale,r=cells[f.slot];assert(Math.abs(x-r.left-r.width/2)<1e-6,'軌跡偏離固定中心');assert(Math.abs(y-r.top-r.height/2-f.drop*r.height)<1e-6,'落地位置錯誤');assert.equal(f.outer.overflow,'hidden');const expected=[Math.max(0,-parseFloat(f.outer.top)),Math.max(0,parseFloat(f.outer.left)+parseFloat(f.outer.width)-500),Math.max(0,parseFloat(f.outer.top)+parseFloat(f.outer.height)-500),Math.max(0,-parseFloat(f.outer.left))];assert.equal(f.outer.clipPath,'inset('+expected.map(n=>n+'px').join(' ')+')','下降或地面裁切未對準viewport');}
 assert.equal(e.state.playerSlot,player);
 }
 const viewport={left:0,top:0,right:500,bottom:500},moving=setup({cells,viewport}),movingTask=moving.context.playZombieAttackFx({type:'incubator',slot:5},'fall',10,{spreadSlots:[10,11,9,25,26]});
 await moving.advance(120);const recorded=moving.frames.length;
 for(const rect of Object.values(cells)){rect.left+=30;rect.top+=20;rect.width*=.75;rect.height*=.75;}Object.assign(viewport,{left:40,top:50,right:340,bottom:350});moving.state.playerSlot=40;
 await moving.advance();await movingTask;const movingCfg=vm.runInContext('ZERO_CASE_ZOMBIE_VFX.incubator_fall',moving.context);
 for(const f of moving.frames.slice(recorded)){const [vx,vy,vw,vh]=movingCfg.visibleBounds[f.index],scale=parseFloat(f.frame.width)/movingCfg.frames[f.index][2],rect=cells[f.slot],x=parseFloat(f.outer.left)+parseFloat(f.frame.left)+(vx+vw/2)*scale,y=parseFloat(f.outer.top)+parseFloat(f.frame.top)+(vy+vh/2)*scale;assert(Math.abs(x-rect.left-rect.width/2)<1e-6,'下降途中鏡頭／縮放後水平位置漂移');assert(Math.abs(y-rect.top-rect.height/2-f.drop*rect.height)<1e-6,'下降途中鏡頭／縮放後垂直位置漂移');const expected=[Math.max(0,viewport.top-parseFloat(f.outer.top)),Math.max(0,parseFloat(f.outer.left)+parseFloat(f.outer.width)-viewport.right),Math.max(0,parseFloat(f.outer.top)+parseFloat(f.outer.height)-viewport.bottom),Math.max(0,viewport.left-parseFloat(f.outer.left))];assert.equal(f.outer.clipPath,'inset('+expected.map(n=>n+'px').join(' ')+')','下降途中viewport更新未同步');}
 assert.equal(moving.layer.children.length,0);assert.equal(moving.timers.size,0);assert.equal(moving.state.playerSlot,40);
 for(const opts of [{imageDelay:200,audioDelay:300},{audioReject:true},{audioHang:true},{muted:true}]){const e=setup({...opts,cells}),task=e.context.playZombieAttackFx({type:'incubator',slot:5},'fall',10,{spreadSlots:[10,11,9,25,26]});await e.advance();await task;assert.equal(e.layer.children.length,0);assert.equal(e.timers.size,0);assert(e.now()<=3700);if(opts.audioDelay){assert.equal(e.sounds[0].startAt,860);assert(e.frames.some(f=>f.slot===10&&f.index===3&&f.at===950));}}
 for(const at of [120,500])for(const change of [e=>e.state.combat=false,e=>e.state.combatMap={}]){const e=setup({cells}),task=e.context.playZombieAttackFx({type:'incubator',slot:5},'fall',10,{spreadSlots:[10,11,9,25,26]});await e.advance(at);change(e);await e.advance();await task;assert.equal(e.layer.children.length,0);assert.equal(e.timers.size,0);assert(e.now()<2300);assert(e.sounds.every(s=>s.paused));}
}
async function main(){const mode=process.argv[2];if(!mode||mode==='throw')await throwing();if(!mode||mode==='fall')await fall();console.log('孵化者八方向固定投擲、跨格下降、水平完整十字、原速音效同步、冷載入／拒絕／逾時／取消清理：通過');}
main().catch(e=>{console.error(e);process.exit(1);});
