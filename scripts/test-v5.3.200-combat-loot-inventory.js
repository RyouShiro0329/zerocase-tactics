'use strict';
const assert=require('assert');
const fs=require('fs');
const path=require('path');
const vm=require('vm');
const root=path.resolve(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');

const definitions={};
for(let i=0;i<20;i++)definitions['item'+i]={id:'item'+i,inventory:true,category:'supply'};
definitions.fresh={id:'fresh',inventory:true,category:'supply'};
definitions.ammoLoot={id:'ammoLoot',inventory:false,category:'loot-ammo'};
definitions.bandage={id:'bandage',inventory:true,category:'treatment'};
const registry={
  coreInventoryIds:()=>['item0','item1','item2'],
  inventoryIds:()=>Object.keys(definitions).filter(id=>definitions[id].inventory),
  get:value=>definitions[value]||null,
  isTreatment:value=>definitions[value]?.category==='treatment',
  count:(state,value)=>Number(state[value]||0),
  counts:state=>Object.fromEntries(Object.keys(definitions).map(id=>[id,Number(state[id]||0)])),
  isDiscardable:()=>true,
  decrement:()=>1
};
const context={window:null,Object,Math,Number,String,Array,Set,Map,JSON,console};
context.window=context;
context.ZERO_CASE_ITEM_REGISTRY=registry;
context.ZERO_CASE_REGISTER_INIT=()=>{};
vm.createContext(context);
vm.runInContext(read('js/inventory/inventory-grid.js'),context,{filename:'js/inventory/inventory-grid.js'});
const slots=context.ZERO_CASE_INVENTORY_SLOTS;
assert(slots,'背包格位 API 未建立');
assert.strictEqual(slots.owner,'js/inventory/inventory-grid.js');
assert.strictEqual(slots.capacity,20);
const full={};for(let i=0;i<20;i++)full['item'+i]=1;
assert.strictEqual(slots.occupiedCount(full),20);
assert.strictEqual(slots.freeCount(full),0);
assert.strictEqual(slots.canAccept(full,'fresh'),false,'全新占格道具必須在 20 格全滿時被阻止');
assert.strictEqual(slots.canAccept(full,'item0'),true,'既有堆疊在背包滿時仍可增加');
assert.strictEqual(slots.canAccept(full,'ammoLoot'),true,'不占新格的彈藥戰利品在背包滿時仍可拾取');
assert.strictEqual(slots.canAccept(full,'bandage'),false,'醫療處置占背包格，滿格且無既有堆疊時不得新增');
const almostFull={...full,item19:0};
assert.strictEqual(slots.freeCount(almostFull),1);
assert.strictEqual(slots.canAccept(almostFull,'fresh'),true,'仍有空格時不得阻止拾取');

const runtime=read('js/core/game-runtime.js');
assert(runtime.includes('refreshCombatLootList(o,currentOutcome);'),'成功拾取後必須重建剩餘戰利品索引');
assert(!runtime.includes("t.disabled=true;t.textContent='已拾取'"),'不得保留造成舊索引失效的按鈕處理');
assert(runtime.includes('data-loot-inventory'),'戰利品頁面必須提供背包入口');
assert(runtime.includes('delete m.dataset.zcReadOnly'),'戰利品期間必須能整理背包以騰出空格');
assert(runtime.includes("m?.dataset.zcLootReturn==='true'"),'關閉背包後必須返回戰利品頁面');
assert(runtime.includes('overflow-y:auto')&&runtime.includes('touch-action:pan-y'),'戰利品清單必須支援手機垂直捲動');
assert(runtime.includes("result.reason==='full'?'背包已滿，請先整理出空格。'"),'只有背包容量不足時才顯示背包已滿');

const owners=JSON.parse(read('build/runtime-owners.json'));
assert.strictEqual(owners.criticalApis.ZERO_CASE_INVENTORY_SLOTS,'js/inventory/inventory-grid.js');
console.log('v5.3.200 combat loot OK: live reindex, 20-slot capacity, stack acceptance, scrolling, inventory return flow');
