const assert=require('assert');
const fs=require('fs');
const path=require('path');
const vm=require('vm');

const root=path.resolve(__dirname,'..');
const context={window:{}};context.window.window=context.window;vm.createContext(context);
for(const file of ['js/weapons/weapon-registry.js','js/items/item-registry.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file});
const api=context.window.ZERO_CASE_ITEM_REGISTRY;
assert(api,'道具 Registry 未建立');
assert.strictEqual(api.version,'5.12.1');
assert.strictEqual(api.owner,'js/items/item-registry.js');
assert(Object.keys(api.definitions).length>=21); assert(api.get('fal')); assert(api.get('ammo762'));
assert.strictEqual(context.window.ZERO_CASE_ITEMS,api.definitions);
assert(Object.isFrozen(api.definitions.bandage),'道具定義必須唯讀');
assert.strictEqual(api.canonicalId('medical'),'med');
assert.deepStrictEqual(JSON.parse(JSON.stringify(api.coreInventoryIds())),['med','save']);
assert.deepStrictEqual(JSON.parse(JSON.stringify(api.treatmentIds())),['painkiller','bandage','splint','antibiotic']);

const expectedFields={med:'med',save:'saveRibbons',bandage:'bandages',splint:'splints',antibiotic:'antibiotics',painkiller:'painkillers'};
for(const [id,key] of Object.entries(expectedFields))assert.strictEqual(api.stateKey(id),key,id+' 狀態欄位改變');
assert.strictEqual(api.get('med').effect.heal,45);
assert.strictEqual(api.get('cell'),null);
assert.strictEqual(api.get('bandage').treatmentTarget,'bleeding');
assert.strictEqual(api.get('splint').treatmentTarget,'injury');
assert.strictEqual(api.get('antibiotic').treatmentTarget,'infection');
for(const id of ['painkiller','bandage','splint','antibiotic'])assert.strictEqual(api.isDiscardable(id),false,id+' 不得變成可丟棄');
for(const id of ['ammo','med','save'])assert.strictEqual(api.isDiscardable(id),true,id+' 必須維持可丟棄');

const state={equipment:{firearm:'貝瑞塔 92F'},reserveAmmo:4,spareMagazines:1,med:2,saveRibbons:1,bandages:98,splints:1,antibiotics:2,weaponAmmo:{pistol:{reserve:4,spareMagazines:1},shotgun:{reserve:7,spareMagazines:0}}};
assert.strictEqual(api.count(state,'ammo'),4);
assert.strictEqual(api.add(state,'bandage',5),1);
assert.strictEqual(state.bandages,99);
assert.strictEqual(api.add(state,'ammo9',3),3);
assert.strictEqual(state.weaponAmmo.pistol.reserve,7);
assert.strictEqual(state.reserveAmmo,7);
assert.strictEqual(api.add(state,'shell',2),2);
assert.strictEqual(state.weaponAmmo.shotgun.reserve,9);
assert.strictEqual(state.reserveAmmo,7,'非目前武器彈藥不得改寫目前鏡像');
assert.strictEqual(api.decrement(state,'ammo',2),2);
assert.strictEqual(state.reserveAmmo,5);
assert.strictEqual(state.weaponAmmo.pistol.reserve,5);
assert.strictEqual(api.detail(state,'med').count,'2 個');
assert.strictEqual(api.detail(state,'ammo').count,'5 發（備用）');

function rng(values){let calls=0;const fn=()=>{assert(calls<values.length,'隨機值呼叫次數超出既有流程');return values[calls++];};fn.calls=()=>calls;return fn;}
let random=rng([.2,.9]);
let loot=api.generateCombatLoot({type:'infected'},'infected',random);
assert.deepStrictEqual(JSON.parse(JSON.stringify(loot.map(x=>[x.type,x.count]))),[['med',1]]);
assert.strictEqual(random.calls(),2);
random=rng([.9,.4,.9]);loot=api.generateCombatLoot({type:'experiment'},'experiment',random);
assert.deepStrictEqual(JSON.parse(JSON.stringify(loot.map(x=>[x.type,x.count]))),[['shell',2]]);
assert.strictEqual(random.calls(),3);
random=rng([.9,.99]);loot=api.generateCombatLoot({type:'shotgun',faction:'human',weapon:'雷明頓 870'},'human',random);
assert.deepStrictEqual(JSON.parse(JSON.stringify(loot.map(x=>[x.type,x.count]))),[['shell',3]]);
assert.strictEqual(random.calls(),2);
random=rng([.9,.6,.1]);loot=api.generateCombatLoot({type:'knife',faction:'human',weapon:'戰術刀'},'human',random);
assert.deepStrictEqual(JSON.parse(JSON.stringify(loot.map(x=>[x.type,x.count]))),[['med',1],['ammo9',3]]);
assert.strictEqual(random.calls(),3);

const runtime=fs.readFileSync(path.join(root,'js/core/game-runtime.js'),'utf8');
const inventory=fs.readFileSync(path.join(root,'js/inventory/inventory-grid.js'),'utf8');
const status=fs.readFileSync(path.join(root,'js/status/status-system-v1.js'),'utf8');
assert(runtime.includes('ZERO_CASE_ITEM_REGISTRY.generateCombatLoot'),'戰利品產生必須由 Registry 提供');
assert(runtime.includes('ZERO_CASE_ITEM_REGISTRY.add(S,item.type,requested)'),'戰利品入庫必須由 Registry 提供');
assert(!runtime.includes('const lootMap='),'runtime 不得保留戰利品圖示表副本');
assert(!runtime.includes("const data={\n    ammo:"),'runtime 不得保留道具詳情表副本');
assert(inventory.includes('ZERO_CASE_ITEM_REGISTRY.counts(state)'),'背包數量必須由 Registry 提供');
assert(!inventory.includes("const map={med:'med',cell:'cells'"),'背包不得保留狀態欄位表副本');
assert(status.includes('ZERO_CASE_ITEM_REGISTRY.treatmentIds()'),'醫療處置列必須由 Registry 提供');
assert(!status.includes("const rows=[['bandage'"),'狀態系統不得保留醫療列副本');

const standalone=JSON.parse(fs.readFileSync(path.join(root,'build/standalone-modules.json'),'utf8'));
assert.strictEqual(standalone.version,'5.12.1');
assert.strictEqual(standalone.modules.length,85);
assert(standalone.modules.indexOf('js/weapons/weapon-registry.js')<standalone.modules.indexOf('js/items/item-registry.js'));
assert(standalone.modules.indexOf('js/items/item-registry.js')<standalone.modules.indexOf('js/core/game-runtime.js'));
assert(standalone.modules.indexOf('js/items/item-registry.js')<standalone.modules.indexOf('js/status/status-system-v1.js'));
assert(standalone.modules.indexOf('js/items/item-registry.js')<standalone.modules.indexOf('js/inventory/inventory-grid.js'));
const owners=JSON.parse(fs.readFileSync(path.join(root,'build/runtime-owners.json'),'utf8'));
assert.strictEqual(owners.criticalApis.ZERO_CASE_ITEM_REGISTRY,'js/items/item-registry.js');
assert.strictEqual(owners.criticalApis.ZERO_CASE_ITEMS,'js/items/item-registry.js');
const save=fs.readFileSync(path.join(root,'js/save/save-system.js'),'utf8');
assert(save.includes("const CURRENT_SCHEMA=17"),'存檔 schema 必須納入醫療資源遷移');

console.log('v5.3.196 item registry OK: definitions, inventory fields, effects, loot RNG, consumers, load order, owner, save schema');
