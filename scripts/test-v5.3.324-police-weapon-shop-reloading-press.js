'use strict';
const fs=require('fs'),assert=require('assert'),vm=require('vm');
const S={
  character:'maggie',role:{name:'麥琪'},equipment:{},ownedItems:{},weaponAmmo:{},conditions:{},visited:{},flags:{},
  regionState:{activeTheme:'district',activeNode:'district_block',nodes:{district_block:{investigated:{}}},layoutVersion:231,unlockedThemes:{hotel:true,district:true}},
  worldState:{flags:{},knownThemes:{hotel:true,district:true},unlockedThemes:{hotel:true,district:true},discoveredSecrets:{},changedNodes:{}},
  materials:{gunpowder:0,metal_parts:0,chemicals:0,cloth:0,electronics:0,fuel:0},recipeState:{unlocked:{}},
  safehouseState:{discovered:true,workbenchLevel:1,equipment:{workbench:true,medical:true,mapTable:true,intelWall:true,power:false},keyEquipment:{carried:{},recovered:{},installed:{}}},
  storageState:{items:{},slots:Array(40).fill(null)},memoState:{entries:{}},hp:100,maxHp:100,stamina:100,maxStamina:100,actionPoints:2,maxActionPoints:2,ammo:0,saveRibbons:1,
  combatMap:{connectors:[]},enemies:[],combat:true
};
const window={S,clog:()=>{},renderCombat:()=>{},gridRC:slot=>({r:Math.ceil(slot/15),c:(slot-1)%15+1})};window.window=window;
const ctx=vm.createContext({window,console,Date,JSON,Math,Object,Array,Number,String,Error,setTimeout:()=>0,requestAnimationFrame:fn=>fn(),document:{getElementById:()=>null,createElement:()=>({})}});
for(const file of ['js/world/world-state.js','js/safehouse/safehouse-upgrade-registry.js','js/safehouse/safehouse-state.js','js/exploration/region-system.js','js/world/world-links.js'])vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file});
const R=window.ZERO_CASE_REGIONS,W=window.ZERO_CASE_WORLD_STATE,SH=window.ZERO_CASE_SAFEHOUSE_STATE,U=window.ZERO_CASE_SAFEHOUSE_UPGRADE_REGISTRY,L=window.ZERO_CASE_WORLD_LINKS;
assert.strictEqual(R.version,'5.12.1');assert.strictEqual(U.version,'5.3.324');assert.strictEqual(SH.version,'5.3.324');assert.strictEqual(L.version,'5.3.324');
assert.strictEqual(R.nodeDef('police_records'),null);assert.strictEqual(R.nodeDef('weapon_shop_back'),null);
assert.deepStrictEqual(Array.from(L.validate()),[]);
const press={id:'test-press',slot:1,kind:'investigation',reward:{kind:'key_equipment_carry',id:'ammo_reloading_press'}};
const pressEntry=R.investigationRewardEntries(press,S)[0];assert(pressEntry);assert.strictEqual(R.claimInvestigationRewardEntry(pressEntry,S).ok,true);
assert.strictEqual(SH.isKeyEquipmentCarried('ammo_reloading_press',S),true,'press must be in-transit after pickup');assert.strictEqual(SH.isKeyEquipmentRecovered('ammo_reloading_press',S),false,'pickup must not instantly secure equipment at safehouse');assert.strictEqual(SH.isKeyEquipmentInstalled('ammo_reloading_press',S),false);
const secured=SH.secureCarriedKeyEquipment(S);assert.strictEqual(secured.length,1);assert.strictEqual(secured[0].id,'ammo_reloading_press');assert.strictEqual(SH.isKeyEquipmentCarried('ammo_reloading_press',S),false);assert.strictEqual(SH.isKeyEquipmentRecovered('ammo_reloading_press',S),true);assert.strictEqual(SH.installKeyEquipment('ammo_reloading_press',S),true);assert.strictEqual(SH.ammoCraftingTier(S),1);
assert.strictEqual(U.get('ammo_reloading_press').sourceTheme,'weapon_shop');assert.strictEqual(U.get('ammo_reloading_press').sourceNode,'weapon_shop_back');
const saveWindow={};saveWindow.window=saveWindow;const saveCtx=vm.createContext({window:saveWindow,console,Date,JSON,Math,Object,Array,Number,String,Error});vm.runInContext(fs.readFileSync('js/save/save-system.js','utf8'),saveCtx,{filename:'js/save/save-system.js'});const SAVE=saveWindow.ZERO_CASE_SAVE_SYSTEM;assert.strictEqual(SAVE.schemaVersion,17);assert.strictEqual(SAVE.gameVersion,'5.12.1');
const old={saveSchemaVersion:10,saveMeta:{schemaVersion:10},character:'maggie',role:{name:'麥琪'},equipment:{},ownedItems:{},weaponAmmo:{},conditions:{},visited:{},flags:{},regionState:{},worldState:{flags:{},knownThemes:{},unlockedThemes:{},discoveredSecrets:{},changedNodes:{}},materials:{},recipeState:{unlocked:{}},safehouseState:{discovered:true,workbenchLevel:1,equipment:{workbench:true},keyEquipment:{recovered:{},installed:{}}},storageState:{items:{},slots:Array(40).fill(null)},memoState:{entries:{}},hp:100,maxHp:100,stamina:100,maxStamina:100,actionPoints:2,maxActionPoints:2,ammo:0,saveRibbons:1};
const migrated=SAVE.migrate(old);assert.strictEqual(migrated.to,17);assert.deepStrictEqual(JSON.parse(JSON.stringify(migrated.data.safehouseState.keyEquipment)),{recovered:{},installed:{},carried:{}});
console.log('PASS generic reloading press pickup -> carry -> safehouse secure/install; retired map chain excluded');
