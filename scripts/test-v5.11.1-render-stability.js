'use strict';
// 回歸：單一地形owner、捲動時畫布不落後、燃燒瓶尺寸與傷害分離。
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(process.env.ZERO_CASE_TEST_ROOT||path.join(__dirname,'..'));
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const results=[];
async function test(name,fn){try{await fn();results.push({項目:name,結果:'通過'});}catch(error){results.push({項目:name,結果:'失敗',原因:error.message});}}
const helper=read('scripts/test-v5.10.1-molotov.js').split('(async()=>{')[0];
const h={require,console,process,__dirname:path.join(root,'scripts'),queueMicrotask};
vm.createContext(h);vm.runInContext(helper+'\nthis.make=()=>runtime(env());',h);
function setup(cellSize=50){
 const c=h.make(),nodes=[],frames=[],impacts=[],shots=[];
 c.localStorage={getItem:()=> '0'};
 const make=()=>{
  const n={className:'',children:[],parentNode:null,appendChild(x){this.children.push(x);x.parentNode=this;},remove(){if(this.parentNode)this.parentNode.children=this.parentNode.children.filter(x=>x!==this);this.parentNode=null;}};
  n.style=new Proxy({},{set(o,k,v){o[k]=v;if(k==='visibility'&&n.className==='molotovProjectile')frames.push({width:o.width,height:o.height});if(k==='backgroundPosition'&&n.className==='molotovImpact')impacts.push({width:o.width,height:o.height});return true;}});nodes.push(n);return n;
 };
 c.document.body=make();c.document.createElement=make;
 c.document.getElementById=id=>id==='gridViewport'?{getBoundingClientRect:()=>({left:0,top:0,width:600,height:600})}:null;
 c.document.querySelector=q=>{const m=/data-grid-slot="(\d+)"/.exec(q);if(!m)return null;const n=make(),p=c.gridRC(+m[1]);n.getBoundingClientRect=()=>({left:p.c*cellSize,top:p.r*cellSize,width:cellSize,height:cellSize});return n;};
 c.ZERO_CASE_CAMERA={focusSlot:n=>shots.push('from:'+n),focusArtillery:n=>shots.push('to:'+n)};
 let hits=0;const actor=c.ZERO_CASE_ENEMY_REGISTRY.create('arsonist',45);
 return {c,nodes,frames,impacts,shots,play:async()=>await c.playMolotovFx(actor,43,()=>hits++),hits:()=>hits};
}
(async()=>{
 await test('Phaser為黏附捲動視窗單一底層；捲動不等待更新tick重新translate',()=>{
  const css=read('css/phaser-terrain.css'),source=read('js/terrain/phaser-terrain.js');
  assert(/#zcPhaserTerrainSurface\s*\{[^}]*position:sticky;[^}]*top:0;/.test(css),'原底層不是黏附視窗，快速捲動會露出背景');
  assert(source.includes("surface.style.marginBottom='-'+height+'px'"),'新增地形圖層影響正式格位位置');
  assert(!source.includes("surface.style.transform='translate('"),'仍有逐frame搬移畫布的競態');
  assert(source.includes('game.scale.resize(Math.round(w*dpr),Math.round(h*dpr))'));
  assert(source.includes('new Phaser.Game'));
 });
 await test('燃燒瓶飛行按格高約62%縮放、落地約88%單格且落地只算一次',async()=>{
  const x=setup(50);await x.play();assert.equal(x.hits(),1);
  assert.equal(x.frames.length,25,'飛行幀數錯誤');assert.equal(x.impacts.length,8,'落地幀數錯誤');
  assert(x.frames.every(f=>f.width==='31px'&&f.height==='31px'),'瓶身需依50px格縮到31px');
  assert(x.impacts.every(f=>f.width==='44px'&&f.height==='44px'),'落地尺寸需依50px格縮到44px');
  assert(x.nodes.filter(n=>['molotovImpact','molotovFlightLayer'].includes(n.className)).every(n=>!n.parentNode));
 });
 await test('大格不放大超過38px、原鏡頭取景與一次傷害仍保留',async()=>{
  const x=setup(76);await x.play();assert.equal(x.hits(),1);
  assert(x.frames.every(f=>f.width==='38px'&&f.height==='38px'));
  assert(x.impacts.every(f=>f.width==='66.88px'&&f.height==='66.88px'));
  assert(x.shots.length>=2&&x.shots[0]==='from:45'&&x.shots.at(-1)==='to:43');
 });
 console.log(JSON.stringify(results,null,2));if(results.some(x=>x.結果==='失敗'))process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
