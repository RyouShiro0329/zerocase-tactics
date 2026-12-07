#!/usr/bin/env node
'use strict';
// 可捕捉的錯誤：音效缺失／重複、冷載入聲畫錯位、失去蓄力前衝、落地提前、逾時或取消殘留。
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.resolve(__dirname,'..');
const runtime=fs.readFileSync(path.join(root,'js/core/game-runtime.js'),'utf8');
const block=runtime.slice(runtime.indexOf('// v5.8.8 喪屍圖集播放'),runtime.indexOf('function playEnemyDeathSound()'));
const audioSource=fs.readFileSync(path.join(root,'js/audio/local-sfx-registry.js'),'utf8');
function setup(opts={}){
 let now=0,id=0;const timers=new Map(),sounds=[],motions=[],frames=[];
 const schedule=(fn,ms)=>{const key=++id;timers.set(key,{fn,at:now+Number(ms)});return key;};
 class Element{
  constructor(){this.style={};this.dataset={};this.children=[];this.parentNode=null;}
  animate(){return {cancel(){}};}
  setAttribute(){}appendChild(x){x.parentNode=this;this.children.push(x);return x;}
  remove(){if(this.parentNode)this.parentNode.children=this.parentNode.children.filter(x=>x!==this);this.parentNode=null;}
 }
 const layer=new Element();const cell=n=>({left:n===5?0:100,top:20,width:80,height:80});
 const portrait=slot=>({getBoundingClientRect:()=>({...cell(slot),left:cell(slot).left+20,top:40,width:40,height:40}),animate:(keys,options)=>{const entry={slot,keys,options,at:now,cancelled:false};motions.push(entry);return {cancel:()=>entry.cancelled=true};}});
 class Image{set src(v){if(opts.imageFail)this.onerror?.();else if(!opts.imageHang)schedule(()=>{this.naturalWidth=1448;this.onload?.();},opts.imageDelay||0);}}
 class Audio{
  constructor(src){this.src=src;this.paused=false;sounds.push(this);}
  addEventListener(){}pause(){this.paused=true;this.pauseAt=now;}
  play(){this.requestAt=now;if(opts.audioHang)return new Promise(()=>{});return new Promise((resolve,reject)=>schedule(()=>{if(opts.audioReject)reject(Error('blocked'));else{this.startAt=now;resolve();}},opts.audioDelay||0));}
 }
 const state={combat:true,combatMap:{id:'same'},playerSlot:10,hp:100,maxHp:100};
 const context={Promise,Map,Math,Number,String,Object,Element,Image,Audio,S:state,localStorage:{getItem:()=>opts.muted?'0':'1'},document:{addEventListener(){},createElement:()=>new Element(),createElementNS:()=>new Element(),getElementById:()=>({getBoundingClientRect:()=>({left:0,top:0,right:500,bottom:500})}),querySelector:selector=>opts.noPicture?null:portrait(selector.includes('enemyUnit')?5:10)},combatFxCell:slot=>opts.noCell?null:cell(slot),ensureCombatFxLayer:()=>opts.noLayer?null:layer,setTimeout:schedule,clearTimeout:key=>timers.delete(key),playClawSound:()=>sounds.push({claw:true})};
 context.window=context;context.ZERO_CASE_VISIBILITY={isCurrentlyVisible:()=>!opts.hidden};context.gridRC=slot=>({r:1,c:slot});
 vm.createContext(context);vm.runInContext(audioSource,context);vm.runInContext(block,context);
 async function micro(){for(let n=0;n<12;n++)await Promise.resolve();}
 async function advance(limit=Infinity){for(let n=0;n<200;n++){await micro();if(!timers.size)break;const [key,t]=[...timers].sort((a,b)=>a[1].at-b[1].at)[0];if(t.at>limit)break;timers.delete(key);now=t.at;t.fn();await micro();if(layer.children.length){const outer=layer.children[0];if(outer.dataset.frame!==undefined)frames.push({at:now,index:Number(outer.dataset.frame)});}}await micro();if(limit===Infinity)assert.equal(timers.size,0,'演出超過200次計時仍未完成');}
 return {context,state,timers,sounds,motions,frames,layer,advance,micro,now:()=>now};
}
async function play(type,phase,options={}){
 const env=setup(options),enemy={type,slot:5,hp:100,_artilleryTargetSlot:10};
 const task=phase==='attack'?env.context.playZombieMeleeFeedback(enemy,5,10):env.context.playZombieAttackFx(enemy,phase,phase==='throw'?5:10);
 if(options.hit)env.state.hp=75;
 await env.advance();await task;
 assert.equal(env.layer.children.length,0,'圖層殘留');assert.equal(env.timers.size,0,'計時器殘留');assert(env.motions.every(x=>x.cancelled),'圖片動畫殘留');
 assert.equal(enemy.slot,5,'演出修改正式格位');assert.equal(env.state.playerSlot,10);return env;
}
async function main(){
 const giant=await play('experiment','attack',{imageDelay:200,audioDelay:300,hit:true});
 assert.equal(giant.sounds.length,1,'巨噬者必須只播放自己的音效');assert(giant.sounds[0].src?.endsWith('experiment-attack.wav'),'巨噬者未接入已定案音效');
 assert.equal(giant.frames[0].at,500,'冷載入沒有對齊真正播放起點');
 assert.equal(giant.now(),2130,'巨噬者動畫必須涵蓋原速1.63秒音效');
 const body=giant.motions.find(x=>x.slot===5);assert(body,'靜態圖片未做攻擊動作');assert.equal(body.at,500);
 assert.equal(body.options.duration,1630);assert.equal(body.options.fill,'none');
 assert(body.keys.some(x=>parseFloat(x.translate)<0),'缺少後退蓄力');
 const forward=body.keys.reduce((best,x)=>parseFloat(x.translate)>parseFloat(best.translate)?x:best,body.keys[0]);
 assert.equal(Math.round(forward.offset*1630),630,'前衝未對齊重擊強峰');assert(parseFloat(forward.translate)>0);
 assert.equal(body.keys.at(-1).translate,'0px 0px','未回到原位置');
 const hit=giant.motions.find(x=>x.slot===10);assert(hit,'正傷害缺少受擊回彈');assert.equal(hit.options.delay,630);
 assert.deepEqual([...new Set(giant.frames.map(f=>f.index))],Array.from({length:12},(_,i)=>i),'原圖集幀被刪除');
 const throwing=await play('incubator','throw',{hit:false});assert.equal(throwing.sounds.length,1);assert(throwing.sounds[0].src.endsWith('incubator-throw.wav'));assert.equal(throwing.now(),2500);
 const release=throwing.motions[0].keys.reduce((a,b)=>parseFloat(b.translate)>parseFloat(a.translate)?b:a);assert.equal(Math.round(release.offset*2500),2000,'甩出未對齊濕黏連接聲');assert.equal(throwing.motions[0].slot,5);assert(!throwing.motions.some(x=>x.slot===10),'施放階段錯播落地受擊');
 const fall=await play('incubator','fall',{hit:true});assert.equal(fall.sounds.length,1);assert(fall.sounds[0].src.endsWith('incubator-fall.wav'));assert.equal(fall.now(),2300);assert.equal(fall.motions[0].slot,10);assert.equal(fall.motions[0].options.delay,140,'肉聲強峰未對齊落地受擊');assert(fall.frames.some(f=>f.index===3&&f.at===450),'落地爆開幀未配合無聲下降');
 for(const options of [{audioReject:true},{audioHang:true},{noPicture:true},{muted:true}]){const e=await play('experiment','attack',options);assert(e.now()<=3000,'拒絕／逾時音效阻斷回合');if(options.audioHang)assert(e.sounds[0].paused,'逾時聲音可能延遲補播');}
 for(const options of [{hidden:true},{noCell:true},{noLayer:true},{imageFail:true},{imageHang:true}]){const e=await play('incubator','throw',options);assert.equal(e.sounds.length,0,'不可見／圖片失敗仍播放施放聲音');assert.equal(e.motions.length,0);}
 for(const change of [e=>e.state.combat=false,e=>e.state.combatMap={id:'other'}]){
  const e=setup(),task=e.context.playZombieAttackFx({type:'experiment',slot:5},'attack',10);await e.advance(200);change(e);await e.advance();await task;assert(e.now()<1630);assert(e.sounds[0].paused);assert(e.motions.every(x=>x.cancelled));assert.equal(e.layer.children.length,0);assert.equal(e.timers.size,0);
 }
 for(const type of ['infected','feral','harvester']){const e=await play(type,'attack');assert.equal(e.sounds.length,1);assert(e.sounds[0].claw);assert.equal(e.motions.length,1,'其他喪屍缺少本次要求的圖片動作');assert.equal(e.motions[0].slot,5);assert(e.motions[0].cancelled);assert.equal(e.now(),({infected:360,feral:480,harvester:720})[type]);}
 // 驗證實際WAV的原速長度、安靜下降、有效訊號與解碼格式，不以排程常數代替音效內容。
 for(const [name,seconds,silence] of [['experiment-attack.wav',1.63,0],['incubator-throw.wav',2.5,0],['incubator-fall.wav',1.94,.09]]){
  const wav=fs.readFileSync(path.join(root,'assets/audio/enemies/zombies',name));let fmt,data;for(let p=12;p+8<=wav.length;){const length=wav.readUInt32LE(p+4),tag=wav.toString('ascii',p,p+4);if(tag==='fmt ')fmt=wav.subarray(p+8,p+8+length);if(tag==='data')data=wav.subarray(p+8,p+8+length);p+=8+length+(length%2);}
  assert(fmt&&data);assert.equal(fmt.readUInt32LE(4),48000);assert.equal(fmt.readUInt16LE(2),2);assert.equal(fmt.readUInt16LE(14),24);assert.equal(data.length/(48000*6),seconds);
  let peak=0;for(let p=0;p<data.length;p+=3){const x=data.readIntLE(p,3)/8388608;if(p<silence*48000*6)assert.equal(x,0,'落地無聲下降遭污染');peak=Math.max(peak,Math.abs(x));}assert(peak>.1&&peak<1,'缺少訊號或削波');
 }
 console.log('巨噬者／孵化者專用音效、冷載入聲畫同步、原速完整幀時序、蓄力前衝回彈、拒絕／逾時、取消、視野與原速WAV內容直接回歸：通過');
}
main().catch(e=>{console.error(e);process.exit(1);});
