#!/usr/bin/env node
'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.resolve(__dirname,'..'),source=fs.readFileSync(path.join(root,'js/core/game-runtime.js'),'utf8');
const block=source.slice(source.indexOf('// v5.8.8 喪屍圖集播放'),source.indexOf('// v5.8.8 喪屍圖集結束'));
function setup({hidden=false,picture=true}={}){
 const timers=new Map(),seen=[],slots=[];let serial=0;
 class Element{constructor(){this.children=[];this.style={};this.dataset={};this.attributes={};this.parentNode=null;}setAttribute(k,v){this.attributes[k]=v;}appendChild(e){this.children.push(e);e.parentNode=this;return e;}remove(){if(this.parentNode){this.parentNode.children=this.parentNode.children.filter(e=>e!==this);this.parentNode=null;}}}
 const cell={left:20,top:30,width:80,height:60},portrait={left:35,top:35,width:40,height:40},layer=new Element();
 class Image{set src(v){this.naturalWidth=2000;this.onload?.();}}
 const context={Promise,Map,Math,Number,String,Image,S:{combat:true,combatMap:{},playerSlot:10},document:{createElement:()=>new Element(),createElementNS:()=>new Element(),getElementById:()=>({getBoundingClientRect:()=>({left:20,top:30,right:100,bottom:90})}),querySelector:selector=>{assert(selector.includes('data-grid-slot="5"'),'投擲未尋找施放者本體');return picture?{getBoundingClientRect:()=>portrait}:null;}},combatFxCell:slot=>{slots.push(slot);return cell;},ensureCombatFxLayer:()=>layer,setTimeout:(fn,ms)=>{const id=++serial;timers.set(id,{fn,ms});return id;},clearTimeout:id=>timers.delete(id)};
 context.window=context;context.ZERO_CASE_VISIBILITY={isCurrentlyVisible:()=>!hidden};vm.createContext(context);vm.runInContext(block+'\nthis.registry=ZERO_CASE_ZOMBIE_VFX;',context);
 async function flush(){for(let n=0;n<100;n++){await Promise.resolve();await Promise.resolve();if(!timers.size){await Promise.resolve();if(!timers.size)break;}const [id,t]=[...timers].sort((a,b)=>a[1].ms-b[1].ms)[0];timers.delete(id);if(layer.children.length){const outer=layer.children[0],frame=outer.children[0],img=frame.children[0];seen.push({outer:{...outer.style},frame:{...frame.style},img:{...img.style},index:Number(outer.dataset.frame)});}t.fn();}}
 return {context,cell,portrait,layer,timers,seen,slots,flush};
}
async function main(){
 const raw=require('child_process').spawnSync('python3',['-B',path.join(root,'scripts/test-v5.8.9-zombie-visible-bounds.py'),'--print'],{encoding:'utf8'});assert.equal(raw.status,0,raw.stderr);const visible=JSON.parse(raw.stdout);
 for(const key of ['experiment','harvester','feral','infected','incubator_throw','incubator_fall']){
  const env=setup(),cfg=env.context.registry[key];const visibleBounds=visible[key];
  const phase=key.endsWith('_throw')?'throw':key.endsWith('_fall')?'fall':'attack',type=key.startsWith('incubator')?'incubator':key;
  const task=env.context.playZombieAttackFx({type,slot:5},phase,10);await env.flush();await task;assert.equal(env.layer.children.length,0);assert.equal(env.timers.size,0);assert.deepEqual([...new Set(env.seen.map(f=>f.index))],Array.from({length:cfg.frames.length},(_,i)=>i));
  for(const rendered of env.seen){
   const [x,y,w,h]=cfg.frames[rendered.index],[vx,vy,vw,vh]=visibleBounds[rendered.index],scale=parseFloat(rendered.img.width)/cfg.width;
   assert(Math.abs(parseFloat(rendered.img.height)/cfg.height-scale)<1e-8,'圖片寬高縮放比例不一致');
   const ax=phase==='throw'?(env.portrait.left+env.portrait.width/2-env.cell.left):env.cell.width/2,ay=phase==='throw'?(env.portrait.top+env.portrait.height/2-env.cell.top):env.cell.height/2;
   const availableW=2*Math.min(ax,env.cell.width-ax),availableH=2*Math.min(ay,env.cell.height-ay);
   if(phase==='fall'&&rendered.index<3){assert(vw*scale<=80*.35+1e-8&&vh*scale<=60*.45+1e-8);assert.equal(parseFloat(rendered.outer.top),env.cell.top-120);assert.equal(parseFloat(rendered.outer.height),180);continue;}
   const a=parseFloat(rendered.frame.rotate)*Math.PI/180,c=Math.abs(Math.cos(a)),sn=Math.abs(Math.sin(a));
   assert(Math.abs(Math.max((vw*c+vh*sn)*scale/availableW,(vw*sn+vh*c)*scale/availableH)-.98)<1e-8,key+' 可見本體未接近填滿格內區域');
   assert(Math.abs(parseFloat(rendered.frame.left)+(vx+vw/2)*scale-ax)<1e-8,'可見本體水平中心漂移');assert(Math.abs(parseFloat(rendered.frame.top)+(vy+vh/2)*scale-ay)<1e-8,'可見本體垂直中心漂移');
   const left=ax-vw*scale/2,top=ay-vh*scale/2;assert(left>=-1e-8&&top>=-1e-8&&left+vw*scale<=80+1e-8&&top+vh*scale<=60+1e-8,'可見主體超出單格');assert.equal(rendered.outer.overflow,'hidden');
  }
  assert(env.slots.every(n=>n===(phase==='throw'?5:10)||((type==='experiment'||phase==='throw')&&(n===5||n===10))),'錯用施放者／十字中心／玩家格');assert(env.seen.every(f=>parseFloat(f.outer.left)===env.cell.left&&parseFloat(f.outer.top)===(phase==='fall'&&f.index<3?env.cell.top-120:env.cell.top)),'外框不在正式目標格');
 }
 const fallback=setup({picture:false}),t=fallback.context.playZombieAttackFx({type:'incubator',slot:5},'throw',10);await fallback.flush();await t;assert(fallback.seen.length===6);for(const f of fallback.seen){const cfg=fallback.context.registry.incubator_throw,[vx,vy,vw,vh]=visible.incubator_throw[f.index],scale=parseFloat(f.img.width)/cfg.width;assert(Math.abs(parseFloat(f.frame.left)+(vx+vw/2)*scale-40)<1e-8);assert(Math.abs(parseFloat(f.frame.top)+(vy+vh/2)*scale-30)<1e-8);}
 const invisible=setup({hidden:true}),u=invisible.context.playZombieAttackFx({type:'incubator',slot:5},'throw',10);await invisible.flush();await u;assert.equal(invisible.seen.length,0,'以玩家格替代隱藏來源會洩漏位置');
 const moving=setup(),v=moving.context.playZombieAttackFx({type:'incubator',slot:5},'throw',10);await Promise.resolve();await Promise.resolve();await Promise.resolve();moving.portrait.left=45;moving.cell.left=25;await moving.flush();await v;assert(moving.seen.some(f=>parseFloat(f.outer.left)===25),'未追隨鏡頭');for(const f of moving.seen){const cfg=moving.context.registry.incubator_throw,[vx,vy,vw,vh]=visible.incubator_throw[f.index],scale=parseFloat(f.img.width)/cfg.width;if(parseFloat(f.outer.left)===25)assert(Math.abs(parseFloat(f.frame.left)+(vx+vw/2)*scale-40)<1e-8,'未追隨本體圖片中心');}
 const child=require('child_process').spawnSync('python3',['-B',path.join(root,'scripts/test-v5.8.9-zombie-visible-bounds.py')],{encoding:'utf8'});assert.equal(child.status,0,child.stdout+child.stderr);
 console.log('六段可見本體98%等比例放大、單格裁切、施放者本體中心、十字中心固定落點、視野與鏡頭直接回歸：通過');
}
main().catch(e=>{console.error(e);process.exit(1);});
