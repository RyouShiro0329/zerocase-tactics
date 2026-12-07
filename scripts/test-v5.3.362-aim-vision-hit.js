#!/usr/bin/env node
'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.resolve(__dirname,'..'),read=file=>fs.readFileSync(path.join(root,file),'utf8');
const context={window:{},Set,WeakMap,Map,Math,Number,Object};
context.window.window=context.window;
context.window.ZERO_CASE_BASE={isHighGround:()=>false};
vm.createContext(context);
vm.runInContext(read('js/weapons/weapon-registry.js'),context,{filename:'weapon-registry.js'});
vm.runInContext(read('js/combat/visibility-system.js'),context,{filename:'visibility-system.js'});
const reg=context.window.ZERO_CASE_WEAPON_REGISTRY,vision=context.window.ZERO_CASE_VISIBILITY;
const state={playerSlot:113,equipment:{firearm:'FN FAL 戰鬥步槍'},aimedWeapon:null};
assert.strictEqual(vision.viewRange(state),5,'未瞄準的長槍只能看見 5 格');
const map={walls:new Set()};
assert.strictEqual(vision.snapshot(state,map).visible.has(119),false,'未瞄準不能揭露第 6 格');
state.aimedWeapon='fal';
assert.strictEqual(vision.viewRange(state),8,'瞄準 FAL 延伸至 8 格');
assert.strictEqual(vision.snapshot(state,map).visible.has(119),true,'瞄準後第 6 格進入目前視野');
state.equipment.firearm='Model 70';state.aimedWeapon=null;
assert.strictEqual(vision.viewRange(state),5,'切換武器後舊瞄準不能延伸視野');
state.aimedWeapon='win_model70';
assert.strictEqual(vision.viewRange(state),8,'Model 70 使用玩家 8 格射程');
assert.strictEqual(reg.hitChance('fal',6,'player',state),.64,'未瞄準的其他槍械原命中率不變');
state.equipment.firearm='FN FAL 戰鬥步槍';state.aimedWeapon='fal';
assert.strictEqual(reg.hitChance('fal',6,'player',state),.64+.05,'第 6 格基礎 64% 加 5 個百分點');
assert.strictEqual(reg.hitChance('fal',1,'player',state),.95,'90% + 5 個百分點以 95% 封頂');
assert.strictEqual(reg.hitChance('fal',6,'enemy',state),reg.hitChance('fal',6,'enemy'),'敵方命中率不受玩家瞄準影響');
state.aimedWeapon=null;
assert.strictEqual(reg.hitChance('mp5',6,'player',state),.35,'未瞄準 MP5 的原命中率不變');
state.equipment.firearm='HK MP5 衝鋒槍';state.aimedWeapon='mp5';
assert.strictEqual(reg.hitChance('mp5',6,'player',state),.35+.05,'MP5 逐發命中率加 5 個百分點');
state.aimedWeapon=null;state.equipment.firearm='雷明頓 870';
assert.strictEqual(reg.hitChance('remington870',2,'player',state),.78,'未瞄準霰彈維持原每顆命中率');
state.aimedWeapon='remington870';
assert.strictEqual(reg.hitChance('remington870',2,'player',state),.78+.05,'霰彈每顆命中率加 5 個百分點');

const runtime=read('js/core/game-runtime.js'),camera=read('js/combat/cinematic-camera.js');
const aimSource=runtime.slice(runtime.indexOf('function currentWeaponDefinition(){'),runtime.indexOf('function currentAmmoLabel(){'));
const aimState={combat:true,actionPoints:3,equipment:{firearm:'FN FAL 戰鬥步槍'},aimedWeapon:null};
const aimContext={S:aimState,SW:{busy:false,turnOwner:'player'},window:{ZERO_CASE_WEAPON_REGISTRY:reg,ZERO_CASE_PLAYER_ACTIONS:{consume:(s,c)=>{s.actionPoints-=c;return {ended:false};}}},clearCombatMenus(){},clog(){},renderCombat(){},Number};
vm.createContext(aimContext);vm.runInContext(aimSource,aimContext);
assert.strictEqual(aimContext.playerAim(),true,'一般槍械可瞄準');
assert.strictEqual(aimState.actionPoints,2,'瞄準消耗 1 行動值');
assert.strictEqual(aimState.aimedWeapon,'fal');
assert.strictEqual(aimContext.playerAim(),true,'再次點瞄準維持原狀');
assert.strictEqual(aimState.actionPoints,2,'已瞄準不得重複扣行動值');
aimContext.clearWeaponAim();assert.strictEqual(aimState.aimedWeapon,null,'既有清除流程仍有效');

assert(runtime.includes('currentWeaponDefinition().combat?.requiresAim&&!isWeaponAimed()'),'強制瞄準的槍仍禁止直接射擊');
assert(!runtime.includes('...(currentWeaponDefinition().combat?.requiresAim?[["playerAim"'),'一般槍械必須顯示瞄準入口');
for(const file of [runtime,camera]){
  const shotPortion=file===runtime?file.slice(file.indexOf('function executeModel500Attack('),file.indexOf('function playerGun(')):file.slice(file.indexOf('async function cinematicModel500('),file.indexOf('async function selectCombatTarget('));
  assert(!/clearWeaponAim\?\.\(\);S\.ammo|clearWeaponAim\(\);S\.ammo/.test(shotPortion),'射擊不應立即清除瞄準');
  const playerCalls=[...file.matchAll(/hitChance\([^\n]*?'player'[^\n]*?\)/g)];
  assert(playerCalls.length>=3&&playerCalls.every(m=>m[0].includes(',S)')),'各玩家槍械判定必須傳入正式瞄準狀態');
}
assert(camera.includes("hitChance(firearm.id,shotgunDistance(from,to),'player',S)"),'貝瑞塔瞄準射擊需進入命中判定');
assert(runtime.includes("hitChance(weapon.id,shotgunDistance(Number(S.playerSlot||22),Number(e.slot)),'player',S)"),'貝瑞塔 fallback 需進入相同命中判定');
console.log('v5.3.362 瞄準視野／行動值／命中率／射擊後保留：通過');
