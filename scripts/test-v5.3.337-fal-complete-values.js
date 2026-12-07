#!/usr/bin/env node
'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const read=p=>fs.readFileSync(p,'utf8');
const ctx={window:{}};ctx.window.window=ctx.window;vm.createContext(ctx.window);vm.runInContext(read('js/weapons/weapon-registry.js'),ctx.window);
const W=ctx.window.ZERO_CASE_WEAPON_REGISTRY,f=W.get('fal');
assert(f,'FAL registry missing');assert.strictEqual(f.name,'FN FAL 戰鬥步槍');assert.strictEqual(f.ammo.key,'fal');assert.strictEqual(f.ammo.capacity,20);assert.strictEqual(f.ammo.reloadMode,'magazine');
assert.strictEqual(f.combat.fireMode,'burst3');assert.strictEqual(f.combat.burstSize,3);assert.deepStrictEqual(JSON.parse(JSON.stringify(f.combat.playerDamage)),{min:58,max:72});assert.strictEqual(f.combat.range,8);assert.strictEqual(f.combat.burstIntervalMs,350);
assert.deepStrictEqual([1,2,3,4,5,6,7,8].map(d=>W.hitChance('fal',d,'player')),[.90,.88,.84,.82,.76,.64,.52,.42]);
ctx.window.ZERO_CASE_WEAPON_VISUAL_ASSETS={fal:'assets/weapons/fal.jpg'};ctx.window.ZERO_CASE_AMMO_VISUAL_ASSETS={ammo_762x51_nato:'assets/ammo/7.62x51-nato.jpg'};vm.runInContext(read('js/items/item-registry.js'),ctx.window);const I=ctx.window.ZERO_CASE_ITEM_REGISTRY;
assert.deepStrictEqual(JSON.parse(JSON.stringify(I.get('fal').footprint)),{width:2,height:1});assert.strictEqual(I.get('ammo762').ammoPool,'fal');assert.strictEqual(I.iconSource('fal',{}),'assets/weapons/fal.jpg');assert.strictEqual(I.iconSource('ammo762',{}),'assets/ammo/7.62x51-nato.jpg');
const runtime=read('js/core/game-runtime.js');assert(runtime.includes('firearm:id==="maggie"?"無":"貝瑞塔 92F"'));assert(runtime.includes('S.ownedItems=id==="maggie"?{championKnuckles:1}:{fieldKnife:1,beretta92f:1}'));assert(runtime.includes('fal:{ammo:0,reserve:0,spareMagazines:0,magCapacity:20}'));assert(runtime.includes('function executeFalBurstAttack(e)'));assert(runtime.includes("if(isFal()) return executeFalBurstAttack(e);"));
const builder=read('scripts/build-standalone.js');assert(JSON.parse(fs.readFileSync('build/external-assets.json','utf8')).assets.some(a=>a.path==='assets/ammo/7.62x51-nato.jpg'));assert(JSON.parse(fs.readFileSync('build/external-assets.json','utf8')).assets.some(a=>a.path==='assets/weapons/fal.jpg'));
console.log('PASS v5.3.359 FAL: 58-72 damage x3, 8-range hit table, 20-round magazine, 350ms burst, 2x1 assets, Maggie pickup-test loadout starts without FAL');
