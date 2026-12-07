'use strict';
const assert=require('assert');
const fs=require('fs');
const path=require('path');
const vm=require('vm');
const root=path.resolve(__dirname,'..');
const appended=[];
const elements={
  app:{dataset:{zcInputOwner:'js/core/modular-core-v4.js'}},
  characterSelect:{dataset:{zcInputOwner:'js/characters/character-selection-input.js'}}
};
const context={console:{info(){},error(){}},Object,Math,Number,String,Array,Set,Map,JSON};
context.window=context;
context.S={};
context.window.S=context.S;
context.document={
  readyState:'complete',
  documentElement:{dataset:{zcModalOwner:'js/core/modular-core-v4.js'}},
  getElementById:id=>elements[id]||null,
  createElement:()=>({setAttribute(){},style:{},textContent:'',id:''}),
  body:{appendChild:node=>appended.push(node)},
  addEventListener(){}
};
context.ZERO_CASE_REGISTER_INIT=fn=>fn();
context.openInventory=()=>{};
context.openStatus=()=>{};
context.ZERO_CASE_RENDERERS={inventory(){}};
context.ZERO_CASE_STATUS={renderStatusModal(){},renderSupplies(){}};
context.SW_UI={};
context.ZERO_CASE_MODULAR={};
context.ZERO_CASE_EVENT_ROUTER={owner:'js/core/modular-core-v4.js'};
context.ZERO_CASE_CHARACTER_INPUT={owner:'js/characters/character-selection-input.js'};
context.toggleInvestigate=()=>{};
context.zcMoveTo=()=>{};
context.investigate=()=>{};
context.ZERO_CASE_BASE={build(){},isHighGround(){}};
context.ZERO_CASE_TERRAIN={TOTAL:1600,RANDOM_ROWS:40,RANDOM_COLS:40,dimensions:()=>({rows:15,cols:15}),generateMap(){}};
// 使用正式敵人Registry，避免固定九型測試替身掩蓋新增敵人的整合錯誤。
context.ZERO_CASE_COMBAT_RULES={canShoot(){},weaponRange:()=>5};
const combatApis=['renderCombat','startCombat','selectCombatTarget','playerMove','targetIsGunValid','combatHasLineOfSight','enemyTurn'];
combatApis.forEach(name=>{context[name]=()=>{};});
context.ZERO_CASE_COMBAT={owner:'js/combat/combat-controller.js',provider:name=>context[name]};
context.ZERO_CASE_SAVE_SYSTEM={schemaVersion:13,save(){},load(){}};
context.ZERO_CASE_WORLD_STATE={version:'5.3.282',owner:'js/world/world-state.js'};
context.ZERO_CASE_MATERIAL_REGISTRY={version:'5.3.282',owner:'js/crafting/material-registry.js',ids:['a','b','c','d','e','f']};
context.ZERO_CASE_RECIPE_REGISTRY={version:'5.7.5',owner:'js/crafting/recipe-registry.js',ids:['a','b','c','d']};
context.ZERO_CASE_SAFEHOUSE_UPGRADE_REGISTRY={version:'5.3.324',owner:'js/safehouse/safehouse-upgrade-registry.js',ids:['ammo_reloading_press']};
context.ZERO_CASE_SAFEHOUSE_STATE={version:'5.3.324',owner:'js/safehouse/safehouse-state.js'};
context.ZERO_CASE_SAFEHOUSE={version:'5.3.324',owner:'js/safehouse/safehouse-controller.js'};
context.ZERO_CASE_STORAGE={version:'5.3.324',owner:'js/safehouse/storage-state.js'};
context.ZERO_CASE_CRAFTING={version:'5.3.324',owner:'js/crafting/crafting-system.js',inspect(){},craft(){}};
context.ZERO_CASE_MEMO={version:'5.3.282',owner:'js/safehouse/memo-state.js'};
context.ZERO_CASE_PLAYER_ACTIONS={owner:'js/combat/player-action-system.js',consume(){}};
context.playerAim=()=>{};context.playModel500ShotFx=()=>{};context.ZERO_CASE_MODEL500_TRAJECTORY={targets(){}};context.playModel70ShotFx=()=>{};
context.ZERO_CASE_VISIBILITY={owner:'js/combat/visibility-system.js',snapshot(){}};
context.ZERO_CASE_INVENTORY_SLOTS={owner:'js/inventory/inventory-grid.js',capacity:20,canAccept(){return true;}};
vm.createContext(context);
for(const file of ['js/weapons/weapon-registry.js','js/items/item-registry.js','js/enemies/enemy-registry.js','js/core/runtime-health.js']){
  vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file});
}
assert.strictEqual(context.ZERO_CASE_ITEM_REGISTRY.version,'5.12.1');
assert(Object.keys(context.ZERO_CASE_ITEM_REGISTRY.definitions).length>=21);
assert.strictEqual(context.ZERO_CASE_RUNTIME_HEALTH.version,'5.3.200');
assert.strictEqual(context.ZERO_CASE_RUNTIME_HEALTH.ok,true,'完整道具 Registry 不得被健康檢查誤判');
assert.deepStrictEqual(Array.from(context.ZERO_CASE_RUNTIME_HEALTH.missing),[]);
assert.strictEqual(appended.length,0,'健康檢查通過時不得顯示錯誤橫幅');
console.log('v5.3.199 runtime health OK: item registry v5.3.359 / 21 definitions accepted without false failure banner');
