'use strict';
const assert=require('assert'),fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const win={S:{combat:false,regionState:{activeTheme:'',activeNode:'',nodes:{}},combatMap:null,enemies:[],playerSlot:0,hp:200,flags:{},materials:{},ownedItems:{},weaponAmmo:{},skillState:{}},SW:{round:1,turnOwner:'player',busy:false}};
const c={window:win,document:{getElementById:()=>null},setTimeout,clearTimeout,requestAnimationFrame:cb=>setImmediate(cb),Math,Object,Array,JSON,Set,Map,Number,String,Error,console};win.window=win;win.SW=c.SW;vm.createContext(c);
vm.runInContext(read('js/exploration/hotel-layout-data.js'),c);
vm.runInContext(read('js/exploration/region-system.js'),c);
const regions=win.ZERO_CASE_REGIONS,layout=win.ZERO_CASE_HOTEL_LAYOUT;
assert.strictEqual(layout.format,'ZeroCaseHotelRuntime');assert.strictEqual(regions.version,'5.12.1');assert.deepStrictEqual(JSON.parse(JSON.stringify(layout.floors.map(f=>f.id))),['hotel_1f','hotel_2f','hotel_3f']);
let enabled=0;const tally={};const ids=new Set(),fixed=[];
for(const f of layout.floors){
 assert.equal(f.rows,20);assert.equal(f.cols,20);assert.equal(f.tiles.length,400);
 const node=regions.nodeDef(f.id);assert(node&&node.name.includes('旅館'));
 for(const o of f.objects){
  assert(o.x>=1&&o.y>=1&&o.x<=20&&o.y<=20,'anchor outside map '+o.id);
  if(o.kind==='stairs'){assert(regions.nodeDef(o.targetFloor),'stair target '+o.id);assert(Number.isInteger(o.arrivalX)&&Number.isInteger(o.arrivalY));fixed.push([f.id,o.targetFloor,(o.arrivalY-1)*20+o.arrivalX]);}
  const i=o.interaction;if(i?.enabled){assert(i.text.trim(),'missing investigation text '+o.id);assert(!ids.has(i.id),'duplicate investigation ID '+i.id);ids.add(i.id);enabled++;for(const r of i.rewards||[])tally[r.kind]=(tally[r.kind]||0)+(r.quantity||1);}
 }
}
assert.equal(enabled,36);assert.equal(tally.med,2);assert.equal(tally.splint,2);assert.equal(tally.gunpowder,2);assert(tally.chemicals>0&&tally.metal_parts>0&&tally.bandage>0&&tally.antibiotic>0);
assert.equal(layout.floors.reduce((n,f)=>n+f.objects.filter(o=>o.kind==='enemy').length,0),13);
assert.equal(fixed.length,4);
// Make a fake item registry so a missing reward definition cannot silently pass.
const defs=Object.fromEntries(Object.keys(tally).filter(x=>x!=='beretta92f_loaded').map(id=>[id,{name:id,description:id}]));defs.pistol={name:'貝瑞塔 92F'};
win.ZERO_CASE_ITEM_REGISTRY={get:id=>defs[id]||null,count:(S,id)=>Number(S.ownedItems?.[id]||0),add:(S,id,n)=>{S.ownedItems[id]=(S.ownedItems[id]||0)+n;return n;}};
win.ZERO_CASE_TERRAIN={generateMap:()=>({type:'test',rows:40,cols:40,player:821,escape:1600,walls:new Set(),cover:new Set(),connectors:[],groundFires:[]})};
win.makeEnemy=(key,slot)=>({type:key,slot,hp:60,maxHp:60,faction:'zombie'});
win.ZERO_CASE_ENEMY_REGISTRY={restoreRaider:()=>{},reinforce:()=>{}};
win.ZERO_CASE_PLAYER_ACTIONS={beginCombat:S=>{S.actionPoints=2;}};
win.ZERO_CASE_VISIBILITY={reset:()=>{},snapshot:()=>{}};
win.ZERO_CASE_CAMERA={recenterPlayer:()=>{}};
win.setCombatVisible=()=>{};win.renderCombat=()=>{};
assert.equal(regions.openNode('hotel_3f'),true);
const map=win.S.combatMap;
assert.equal(map.type,'hotel');assert.equal(map.hotelFloorId,'hotel_3f');assert.equal(map.rows,20);assert.equal(map.player,43);assert.equal(win.S.playerSlot,43);
assert.equal(win.S.enemies.length,5);assert.equal(map.connectors.filter(x=>x.kind==='investigation').length,12);
const exits=layout.floors.map(f=>f.objects.filter(o=>o.kind==='stairs').map(o=>o.targetFloor));assert.deepStrictEqual(JSON.parse(JSON.stringify(exits)),[['hotel_2f'],['hotel_1f','hotel_3f'],['hotel_2f']]);
const chosen=map.connectors.find(x=>x.kind==='investigation'&&x.rewards?.some(r=>r.kind==='med'));assert(chosen);
const entries=regions.investigationRewardEntries(chosen,win.S,{});assert(entries.some(x=>x.itemId==='med'&&x.count===1));
const rec=win.S.regionState.nodes.hotel_3f;rec.investigationClaims={};rec.investigated={};
const key=chosen.id;rec.investigationClaims[key]={};const result=regions.claimInvestigationRewardEntry(entries[0],win.S);assert.equal(result.ok,true);assert.equal(win.S.ownedItems.med,1);rec.investigationClaims[key][entries[0].key]=true;rec.investigated[key]=true;assert(regions.investigationComplete(chosen,rec));
regions.snapshotCurrent();assert.equal(rec.investigationClaims[key][entries[0].key],true);assert.equal(rec.enemies.length,5);
const before=JSON.stringify(rec.investigationClaims);
assert.equal(regions.openNode('hotel_2f',197,{continueTurn:true}),true);assert.equal(win.S.playerSlot,197);assert.equal(win.S.enemies.length,2);assert.equal(win.S.regionState.nodes.hotel_3f.investigationClaims[key][entries[0].key],true);
const saved=JSON.stringify(win.S.regionState.nodes.hotel_3f);
assert.equal(regions.openNode('hotel_3f',43,{continueTurn:true}),true);assert.equal(win.S.enemies.length,5);assert.equal(JSON.stringify(win.S.regionState.nodes.hotel_3f.investigationClaims),before);
console.log('通過：三層固定樓梯、麥琪起點、13 隻原固定敵人、36 調查、物資上限、一次領取與往返快照。');
