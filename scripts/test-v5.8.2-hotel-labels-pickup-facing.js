'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const region=fs.readFileSync('js/exploration/region-system.js','utf8'),terrain=fs.readFileSync('js/terrain/terrain-assets.js','utf8');
function setup(){
 const elements=new Map();function el(){return {id:'',style:{},innerHTML:'',textContent:'',handlers:{},setAttribute(){},addEventListener(type,fn){this.handlers[type]=fn},querySelector(){return {textContent:''}}};}
 const document={getElementById:id=>elements.get(id)||null,createElement:el,head:{appendChild(e){elements.set(e.id,e)}},body:{appendChild(e){elements.set(e.id,e)}}};
 const S={flags:{},ownedItems:{},weaponAmmo:{pistol:{ammo:0,reserve:0,spareMagazines:0,magCapacity:15}},equipment:{},materials:{},combatLoot:[],skillState:{}},c={S,SW:{},document,console,setTimeout,requestAnimationFrame:fn=>fn(),isBlocked:()=>true,hotelLabel:n=>'<span class="hotelObjectLabel">'+n+'</span>'};c.window=c;c.ZERO_CASE_INVENTORY_SLOTS={canAccept:()=>true};c.makeEnemy=(key,slot)=>({type:key,hp:10,slot,faction:'zombie'});vm.createContext(c);
 for(const p of ['js/weapons/weapon-registry.js','js/crafting/material-registry.js','js/items/item-registry.js'])vm.runInContext(fs.readFileSync(p,'utf8'),c);
 vm.runInContext(region.replace('window.ZERO_CASE_REGIONS=','window.__prepareNode=prepareNode;window.ZERO_CASE_REGIONS='),c);
 vm.runInContext(terrain.slice(terrain.indexOf('function hotelPaintedTerrain('),terrain.indexOf('function renderTerrain(')),c);
 vm.runInContext(terrain.slice(terrain.indexOf('function renderDynamicCell('),terrain.indexOf('function renderHunterAimLines(')),c);
 c.elements=elements;c.ZERO_CASE_REGIONS.ensure().activeTheme='hotel';return c;
}
function enter(c,id){const p=c.__prepareNode(id);c.S.combatMap=p.map;c.S.playerSlot=p.map.player;return p;}
const cases={
 labels(){const c=setup();for(const id of ['hotel_1f','hotel_2f','hotel_3f']){const p=enter(c,id);for(const con of p.map.connectors.filter(x=>x.to&&x.to!=='hotel_lab'||x.kind==='investigation')){
  const html=c.hotelPaintedTerrain(con.slot,p.map)+c.renderDynamicCell(con.slot,[],'visible').html;
  const count=(html.match(/class="(?:hotelObjectLabel|regionConnectorCell[^"\n]*|connectorAction[^"\n]*)"/g)||[]).length;
  assert.equal(count,p.map.connectors.some(x=>x.slot===con.slot&&(!x.anchor||x.anchor===x.slot))?1:0,id+' 單格只能有一個互動標籤 '+con.label);
 }
 // 沒有調查的書桌和桌面文件也不能互相疊字。
 const f=p.map.hotelPainted;for(const o of f.objects){const s=(o.y-1)*20+o.x;const html=c.hotelPaintedTerrain(s,p.map);assert((html.match(/class="hotelObjectLabel"/g)||[]).length<=1,'同格普通物件只能有一個名稱');}
}},
 pickup(){const c=setup(),p=enter(c,'hotel_3f'),R=c.ZERO_CASE_REGIONS,con=p.map.connectors.find(x=>x.reward?.kind==='beretta92f_loaded'),rec=R.ensure().nodes.hotel_3f,frames=[];
 c.renderCombat=()=>frames.push(c.renderDynamicCell(con.slot,[],'visible').html);
 R.useConnector(con);const overlay=c.elements.get('zeroCaseInvestigationLootOverlay');assert(overlay&&overlay.handlers.click,'必須有真實拾取UI事件');
 function click(index){const btn={dataset:{investigationLoot:String(index)},disabled:false,textContent:'拾取',hasAttribute:()=>false};overlay.handlers.click({target:{closest:()=>btn},preventDefault(){},stopPropagation(){}});}
 const initialPos=c.S.playerSlot;c.ZERO_CASE_INVENTORY_SLOTS.canAccept=()=>false;click(0);assert(!overlay.__zcClaims.beretta92f);assert(!rec.investigated?.[con.id],'容量不足不能標完成');
 c.ZERO_CASE_INVENTORY_SLOTS.canAccept=()=>true;click(0);assert(frames.at(-1).includes('investigationFresh'),'部分拾取維持未完成');assert(!rec.investigated?.[con.id]);
 click(1);assert(rec.investigated[con.id]);assert(frames.at(-1).includes('investigationDone'),'最後一項拾取當次render必須變灰，不需再移動');assert.equal(c.S.playerSlot,initialPos,'完成顯示不應移動玩家');
 const count=c.ZERO_CASE_ITEM_REGISTRY.count(c.S,'pistol'),reserve=c.S.weaponAmmo.pistol.reserve;click(0);click(1);assert.equal(c.ZERO_CASE_ITEM_REGISTRY.count(c.S,'pistol'),count);assert.equal(c.S.weaponAmmo.pistol.reserve,reserve,'重複點擊不能增加物品');
 R.useConnector(con);assert(frames.at(-1).includes('investigationDone'),'重新調查保持灰色');
},
 facing(){const c=setup(),p=enter(c,'hotel_3f'),f=p.map.hotelPainted;for(const o of f.objects.filter(x=>['wardrobe','cabinet','nightstand'].includes(x.kind))){
 assert([0,90,180,270].includes(o.direction),'家具採核准四向');assert(c.ZERO_CASE_REGIONS.hotelObjectGeometry(o,f.cols).slots.length>0,'家具占格有效');
 }
 const raw=JSON.parse(fs.readFileSync('docs/hotel-import-v5.10.13/layout.json'));assert.equal(JSON.stringify(f.objects.map(o=>[o.id,o.x,o.y,o.w,o.h,o.rotation])),JSON.stringify(raw[2].objects.map(o=>[o.id,o.x,o.y,o.w,o.h,o.rotation])),'正式配置文件須與執行資料一致');
 // 同版本持久地圖只更新旋轉，不能重建玩家／房門／領取進度。
 const st=c.ZERO_CASE_REGIONS.ensure(),door=p.def.doors[0].slot;st.nodes.hotel_3f.map.walls=st.nodes.hotel_3f.map.walls.filter(s=>s!==door);st.nodes.hotel_3f.investigated={kept:true};st.nodes.hotel_3f.investigationClaims={kept:{item:true}};st.nodes.hotel_3f.map.player=44;const restored=c.__prepareNode('hotel_3f');assert(!restored.map.walls.has(door));assert.equal(restored.map.player,44);assert(st.nodes.hotel_3f.investigated.kept&&st.nodes.hotel_3f.investigationClaims.kept.item);
}};
let failed=0;for(const [name,run] of Object.entries(cases)){if(process.argv[2]&&process.argv[2]!==name)continue;try{run();console.log('通過：'+name);}catch(e){failed++;console.error('失敗：'+name+'：'+e.message);}}process.exitCode=failed?1:0;
