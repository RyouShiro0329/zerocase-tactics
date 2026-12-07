#!/usr/bin/env node
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
function ctxBase(extra={}){const ctx=Object.assign({console,Object,Array,String,Number,Math,JSON,Date,Error,Set,Map,setTimeout:(fn)=>{if(typeof fn==='function')fn();return 0},clearTimeout:()=>{}},extra);ctx.window=ctx;return vm.createContext(ctx);}

// Weapon Registry is the sole owner of MP5 combat / ammo facts.
{
 const ctx=ctxBase();vm.runInContext(read('js/weapons/weapon-registry.js'),ctx);const W=ctx.ZERO_CASE_WEAPON_REGISTRY,m=W.get('mp5');
 assert.strictEqual(W.version,'5.12.1');assert(m);assert.strictEqual(m.name,'HK MP5 衝鋒槍');assert.strictEqual(m.type,'smg');
 assert.strictEqual(m.ammo.key,'mp5');assert.strictEqual(W.reserveAmmoKey('mp5'),'pistol');assert.strictEqual(m.ammo.capacity,30);assert.strictEqual(m.ammo.reloadMode,'magazine');
 assert.strictEqual(m.combat.range,6);assert.strictEqual(m.combat.fireMode,'burst5');assert.strictEqual(m.combat.burstSize,5);assert.deepStrictEqual(JSON.parse(JSON.stringify(m.combat.playerDamage)),{min:29,max:41});
 assert.deepStrictEqual([1,2,3,4,5,6].map(d=>W.hitChance('mp5',d,'player')),[.95,.88,.78,.65,.50,.35]);
 assert.deepStrictEqual(Array.from(W.playerAmmoPoolKeys()),['pistol','mp5','fal','model500','shotgun','model70']);assert.deepStrictEqual(Array.from(W.equipmentChoices('liao',{beretta92f:1,mp5:1})),['貝瑞塔 92F','HK MP5 衝鋒槍','無']);
 assert.deepStrictEqual(JSON.parse(JSON.stringify(W.ammoPoolDefault('mp5'))),{ammo:0,reserve:0,spareMagazines:0,magCapacity:30});
}

// Item definition, visuals and footprint.
{
 const ctx=ctxBase();vm.runInContext(read('js/weapons/weapon-registry.js'),ctx);ctx.ZERO_CASE_WEAPON_VISUAL_ASSETS={mp5:'assets/weapons/mp5.jpg'};vm.runInContext(read('js/items/item-registry.js'),ctx);const I=ctx.ZERO_CASE_ITEM_REGISTRY,m=I.get('mp5');
 assert.strictEqual(I.version,'5.12.1');assert(m);assert.deepStrictEqual(JSON.parse(JSON.stringify(m.footprint)),{width:2,height:1});assert.strictEqual(m.weaponId,'mp5');assert.strictEqual(I.get('ammo9').ammoPool,'pistol');assert(I.get('ammo9').description.includes('MP5'));
 const state={equipment:{firearm:'HK MP5 衝鋒槍'},ownedItems:{mp5:1},weaponAmmo:{pistol:{ammo:12,reserve:47,spareMagazines:3,magCapacity:15},mp5:{ammo:24,reserve:0,spareMagazines:0,magCapacity:30}}};
 const d=I.detail(state,'mp5');assert(d.count.includes('槍內 24 / 30'));assert(d.count.includes('備用 47 發'));
 I.add(state,'ammo9',5);assert.strictEqual(state.weaponAmmo.pistol.reserve,52);assert.strictEqual(state.weaponAmmo.mp5.ammo,24);assert.strictEqual(state.reserveAmmo,52);
}

// Save schema 11 -> 12 preserves existing weapon data and adds empty MP5 magazine only.
{
 const ctx=ctxBase();vm.runInContext(read('js/save/save-system.js'),ctx);const S=ctx.ZERO_CASE_SAVE_SYSTEM;assert.strictEqual(S.schemaVersion,17);assert.strictEqual(S.gameVersion,'5.12.1');
 const old={saveSchemaVersion:11,saveMeta:{schemaVersion:11},character:'liao',role:{name:'廖'},equipment:{firearm:'貝瑞塔 92F'},ownedItems:{beretta92f:1},weaponAmmo:{pistol:{ammo:7,reserve:41,spareMagazines:2,magCapacity:15},shotgun:{ammo:2,reserve:6,spareMagazines:0,magCapacity:8}},conditions:{},visited:{},flags:{},regionState:{},worldState:{},materials:{},recipeState:{},safehouseState:{keyEquipment:{carried:{},recovered:{},installed:{}}},storageState:{},memoState:{},hp:100,maxHp:200,stamina:90,maxStamina:100,actionPoints:2,maxActionPoints:2,ammo:7,saveRibbons:1};
 const m=S.migrate(old);assert.strictEqual(m.to,17);assert.strictEqual(m.data.weaponAmmo.pistol.ammo,7);assert.strictEqual(m.data.weaponAmmo.pistol.reserve,41);assert.strictEqual(m.data.weaponAmmo.shotgun.ammo,2);assert.deepStrictEqual(JSON.parse(JSON.stringify(m.data.weaponAmmo.mp5)),{ammo:0,reserve:0,spareMagazines:0,magCapacity:30});assert.strictEqual(m.data.ownedItems.mp5,undefined);
 const round=S.prepare({...m.data,ownedItems:{beretta92f:1,mp5:1},equipment:{firearm:'HK MP5 衝鋒槍'},weaponAmmo:{...m.data.weaponAmmo,mp5:{ammo:19,reserve:0,spareMagazines:0,magCapacity:30}}});assert.strictEqual(round.weaponAmmo.mp5.ammo,19);assert.strictEqual(round.weaponAmmo.pistol.reserve,41);
}

// Region reward: once, 30 loaded, no reserve gift, reachable, and inventory-capacity aware.
{
 const S={character:'liao',role:{name:'廖'},equipment:{firearm:'貝瑞塔 92F'},ownedItems:{beretta92f:1},weaponAmmo:{pistol:{ammo:15,reserve:11,spareMagazines:0,magCapacity:15},shotgun:{ammo:0,reserve:0,spareMagazines:0,magCapacity:8}},conditions:{},visited:{},flags:{},regionState:{activeTheme:'weapon_shop',activeNode:'weapon_shop_back',nodes:{weapon_shop_back:{investigated:{}}},layoutVersion:231,unlockedThemes:{hotel:true,district:true,police_station:true,weapon_shop:true}},worldState:{flags:{},knownThemes:{weapon_shop:true},unlockedThemes:{weapon_shop:true},discoveredSecrets:{},changedNodes:{}},materials:{},recipeState:{},safehouseState:{},storageState:{},memoState:{},hp:100,maxHp:200,stamina:100,maxStamina:100,actionPoints:2,maxActionPoints:2,ammo:15,reserveAmmo:11,spareMagazines:0,magCapacity:15,saveRibbons:1,combatMap:{connectors:[]},enemies:[],combat:true};
 const ctx=ctxBase({S,document:{getElementById:()=>null},requestAnimationFrame:fn=>fn(),gridRC:slot=>({r:Math.floor((slot-1)/15),c:(slot-1)%15}),clog:()=>{},renderCombat:()=>{}});ctx.ZERO_CASE_INVENTORY_SLOTS={canAccept:()=>true};
 vm.runInContext(read('js/weapons/weapon-registry.js'),ctx);vm.runInContext(read('js/items/item-registry.js'),ctx);vm.runInContext(read('js/exploration/region-system.js'),ctx);const R=ctx.ZERO_CASE_REGIONS,back={connectors:[{id:'weapon_shop_mp5',slot:109,kind:'investigation',reward:{kind:'weapon_loaded',itemId:'mp5',weaponId:'mp5',loaded:30}}]},mp5=back.connectors[0];assert(mp5);assert.strictEqual(mp5.slot,109);
 S.combatMap.connectors=back.connectors;ctx.ZERO_CASE_INVENTORY_SLOTS.canAccept=()=>false;assert.strictEqual(R.useConnector(mp5),true);let entry=R.investigationRewardEntries(mp5,S)[0];assert.strictEqual(R.claimInvestigationRewardEntry(entry,S).reason,'full');assert.strictEqual(S.ownedItems.mp5,undefined,'full backpack must not grant MP5');assert.strictEqual(S.regionState.nodes.weapon_shop_back.investigated.weapon_shop_mp5,undefined,'failed pickup must remain retryable');ctx.ZERO_CASE_INVENTORY_SLOTS.canAccept=()=>true;assert.strictEqual(R.useConnector(mp5),true);entry=R.investigationRewardEntries(mp5,S)[0];assert.strictEqual(R.claimInvestigationRewardEntry(entry,S).ok,true);assert.strictEqual(S.ownedItems.mp5,1);assert.strictEqual(S.weaponAmmo.mp5.ammo,30);assert.strictEqual(S.weaponAmmo.mp5.magCapacity,30);assert.strictEqual(S.weaponAmmo.pistol.reserve,11,'pickup must not gift reserve 9mm');R.useConnector(mp5);assert.strictEqual(S.ownedItems.mp5,1,'investigation reward is one-time');assert.strictEqual(S.weaponAmmo.pistol.reserve,11);
}

// Source-level regression for burst dispatch, shared reserve and no fake Beretta MP5 audio.
{
 const runtime=read('js/core/game-runtime.js'),cine=read('js/combat/cinematic-camera.js'),world=read('WORLD_DESIGN.md');
 assert(runtime.includes('function isMp5()'));assert(runtime.includes('function executeMp5BurstAttack(e)'));assert(runtime.includes("if(isMp5()) return executeMp5BurstAttack(e);"));
 assert(runtime.includes('weaponReserveAmmoKey'));assert(runtime.includes('reserveAmmoKey(def.weaponId)'));assert(runtime.includes('ZERO_CASE_WEAPON_REGISTRY?.equipmentChoices?.(S.character,owned)'));
 assert(cine.includes('async function cinematicMp5Burst(e)'));const dispatch=cine.slice(cine.indexOf('async function cinematicCurrentGun(e)'),cine.indexOf('async function cinematicShotgun(e)'));assert(dispatch.includes('if(isMp5())return cinematicMp5Burst(e);'),'canonical firearm dispatcher must preserve MP5 burst route');
 const fb=runtime.slice(runtime.indexOf('function executeMp5BurstAttack(e)'),runtime.indexOf('function executeGunAttack(e)'));const cb=cine.slice(cine.indexOf('async function cinematicMp5Burst(e)'),cine.indexOf('async function cinematicFalBurst(e)'));assert(fb.includes('Math.min(Number(weapon.combat.burstSize)||5,Math.max(0,Number(S.ammo)||0))'),'fallback must fire only remaining 1–5 rounds');assert(cb.includes('Math.min(Number(firearm.combat.burstSize)||5,Math.max(0,Number(S.ammo)||0))'),'cinematic must fire only remaining 1–5 rounds');assert(fb.includes("命中 <b>'+hits+' 發</b>")&&cb.includes("命中 <b>'+hits+' 發</b>"),'combat log must use shared multi-projectile hit-count format');assert(!fb.includes("hits+'/'+shots")&&!cb.includes("hits+'/'+shots"),'MP5 combat log must not use hit/shot fraction');assert(!fb.includes('playGunSound()')&&!cb.includes('playGunSound()'),'MP5 must not fake Beretta firing audio');
 assert(runtime.includes("if(isMp5()){if(window.playMp5Sfx)window.playMp5Sfx('reload',.9);}"),'MP5 reload must use dedicated MP5 audio');assert(!runtime.slice(runtime.indexOf('if(isMp5()){if(window.playMp5Sfx)'),runtime.indexOf('clog(\'你替\'+weapon.name')).includes("if(isMp5()){if(window.playLocalSfx)window.playLocalSfx('berettaLoad'"),'MP5 reload must not use Beretta reload audio');assert(world.includes('HK MP5'));
}
console.log('PASS v5.3.359 MP5: burst-only, 30-round magazine, shared 9mm reserve, independent loaded state, acquisition, save schema 12');
