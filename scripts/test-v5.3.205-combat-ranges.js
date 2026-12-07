#!/usr/bin/env node
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..'),read=file=>fs.readFileSync(path.join(root,file),'utf8');
const ctx={console,Object,Array,String,Number,Math,Set,WeakMap,Map};ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(read('js/weapons/weapon-registry.js'),ctx,{filename:'weapon-registry.js'});
vm.runInContext(read('js/enemies/enemy-registry.js'),ctx,{filename:'enemy-registry.js'});
const w=ctx.ZERO_CASE_WEAPON_REGISTRY,e=ctx.ZERO_CASE_ENEMY_REGISTRY;
assert.strictEqual(w.range('貝瑞塔 92F'),5);assert.deepStrictEqual(JSON.parse(JSON.stringify(w.get('beretta92f').combat.playerDamage)),{min:30,max:40});
assert.strictEqual(w.range('雷明頓 870'),4);assert.strictEqual(e.get('pistol').damageMin,30);assert.strictEqual(e.get('pistol').damageMax,40);
ctx.document={getElementById:()=>({}),head:{appendChild:()=>{}},createElement:()=>({})};ctx.ZERO_CASE_REGISTER_INIT=()=>{};ctx.ZERO_CASE_BASE={isHighGround:()=>false};
vm.runInContext(read('js/combat/visibility-system.js'),ctx,{filename:'visibility-system.js'});assert.strictEqual(ctx.ZERO_CASE_VISIBILITY.BASE_RANGE,5);
assert.strictEqual(ctx.ZERO_CASE_VISIBILITY.viewRange({equipment:{firearm:'貝瑞塔 92F'}}),5);assert.strictEqual(ctx.ZERO_CASE_VISIBILITY.viewRange({equipment:{firearm:'雷明頓 870'}}),5);
const cinematic=read('js/combat/cinematic-camera.js');assert(cinematic.includes("d<=firearm.combat.range"),'enemy firearm range must use shared weapon registry range');
assert(cinematic.includes('let raw=aiDamage(e)'),'enemy pistol damage must use enemy definition damage range');
console.log('v5.3.205 combat ranges OK: vision 5, pistol range/damage parity, shotgun range parity');
