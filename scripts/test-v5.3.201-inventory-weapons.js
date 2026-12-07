'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.resolve(__dirname,'..'),read=file=>fs.readFileSync(path.join(root,file),'utf8');

const itemContext={window:null,Object,Math,Number,String,Array,Set,Map,JSON,console};itemContext.window=itemContext;
itemContext.ZERO_CASE_WEAPON_REGISTRY={ammoKey:name=>/870/.test(String(name))?'shotgun':'pistol',get:id=>id==='remington870'?{ammo:{capacity:8,label:'12號霰彈',description:'shell'}}:{ammo:{capacity:15,label:'9mm',description:'pistol'}}};
vm.createContext(itemContext);vm.runInContext(read('js/items/item-registry.js'),itemContext);
const items=itemContext.ZERO_CASE_ITEM_REGISTRY,state={equipment:{firearm:'雷明頓 870'},ownedItems:{championKnuckles:1,beretta92f:1,remington870:1},weaponAmmo:{pistol:{ammo:15,reserve:30,spareMagazines:2,magCapacity:15},shotgun:{ammo:8,reserve:30,spareMagazines:0,magCapacity:8}},med:1,saveRibbons:3};
assert.strictEqual(items.count(state,'pistol'),1);assert.strictEqual(items.count(state,'remington870'),1);assert.strictEqual(items.count(state,'ammo9'),30);assert.strictEqual(items.count(state,'shell'),30);
assert.strictEqual(items.get('pistol').footprint.width,1);assert.strictEqual(items.get('remington870').footprint.width,2);assert.strictEqual(items.get('remington870').category,'firearm');assert.strictEqual(items.get('shell').category,'ammunition');
assert(!items.inventoryIds().includes('ammo'),'舊的目前武器彈藥列不得與兩種彈藥盒重複');

const defs={wide:{id:'wide',inventory:true,category:'firearm',footprint:{width:2}}};for(let i=0;i<10;i++)defs['item'+i]={id:'item'+i,inventory:true,category:'supply',footprint:{width:1}};
const gridContext={window:null,Object,Math,Number,String,Array,Set,Map,JSON,console};gridContext.window=gridContext;gridContext.ZERO_CASE_REGISTER_INIT=()=>{};
gridContext.ZERO_CASE_ITEM_REGISTRY={coreInventoryIds:()=>[],inventoryIds:()=>Object.keys(defs),get:id=>defs[id]||null,isTreatment:()=>false,count:(s,id)=>Number(s[id]||0),counts:s=>Object.fromEntries(Object.keys(defs).map(id=>[id,Number(s[id]||0)])),isDiscardable:()=>true,decrement:()=>1};
gridContext.__zeroCaseInventoryOrderV178=Array.from({length:20},(_,i)=>i%2===0?'item'+(i/2):null);
vm.createContext(gridContext);vm.runInContext(read('js/inventory/inventory-grid.js'),gridContext);
const grid=gridContext.ZERO_CASE_INVENTORY_SLOTS,fragmented={};for(let i=0;i<10;i++)fragmented['item'+i]=1;
assert.strictEqual(grid.freeCount(fragmented),10);assert.strictEqual(grid.canAccept(fragmented,'wide'),false,'只有零散單格時不得取得橫向兩格武器');
fragmented.item9=0;assert.strictEqual(grid.canAccept(fragmented,'wide'),true,'同排連續兩格空位時必須允許取得 870');

const runtime=read('js/core/game-runtime.js'),modalOwner=read('js/core/modular-core-v4.js');
assert(runtime.includes('"冠軍指虎":"野戰軍刀"'));assert(runtime.includes('S.ownedItems=id==="maggie"?{championKnuckles:1}'));assert(runtime.includes('pistol:{ammo:id==="maggie"?0:15,reserve:id==="maggie"?0:30'));assert(runtime.includes("for(let i=0;i<loaded;i++)setTimeout"),'非戰鬥 870 裝填必須依彈數播放音效');
assert(runtime.includes('原彈匣的餘彈不保留'),'戰鬥更換彈匣必須丟棄原彈匣餘彈');assert(runtime.includes('__zeroCaseInventoryInputBlockedUntil'));assert(modalOwner.includes('__zeroCaseInventoryInputBlockedUntil'),'戰利品背包開啟手勢必須由 modal owner 隔離');
const characterDetail=read('js/characters/character-detail.js');assert(characterDetail.includes("['槍械','貝瑞塔 92F、雷明頓 870']"));assert(characterDetail.includes("['近戰武器','冠軍指虎']"));assert(characterDetail.includes("['近戰武器','野戰軍刀']"));
const saveContext={window:null,Object,Math,Number,String,Array,Set,Map,JSON,console,Date,Error};saveContext.window=saveContext;vm.createContext(saveContext);vm.runInContext(read('js/save/save-system.js'),saveContext);
const migrated=saveContext.ZERO_CASE_SAVE_SYSTEM.migrate({saveSchemaVersion:2,character:'maggie',equipment:{melee:'趾虎',firearm:'雷明頓 870'},weaponAmmo:{},conditions:{},visited:{},flags:{}}).data;
assert.strictEqual(migrated.saveSchemaVersion,17);assert.strictEqual(migrated.equipment.melee,'冠軍指虎');assert.strictEqual(migrated.ownedItems.remington870,1);assert.strictEqual(migrated.ownedItems.beretta92f,1);
console.log('v5.3.201 inventory weapons OK: starting gear, ammo pools, two-slot contiguity, reload rules, touch isolation, save migration');
