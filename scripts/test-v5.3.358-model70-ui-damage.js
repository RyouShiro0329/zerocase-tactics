#!/usr/bin/env node
'use strict';
const fs=require('fs'),assert=require('assert'),vm=require('vm');
const w=fs.readFileSync('js/weapons/weapon-registry.js','utf8'),i=fs.readFileSync('js/items/item-registry.js','utf8'),r=fs.readFileSync('js/core/game-runtime.js','utf8'),c=fs.readFileSync('js/combat/cinematic-camera.js','utf8'),q=fs.readFileSync('js/dev/quick-test.js','utf8');
assert(w.includes("id:'win_model70',name:'Model 70'"));
assert(w.includes("aliases:['win_model70','Model 70','Winchester Model 70','溫徹斯特 Model 70 栓動步槍']"));
assert(w.includes("playerDamage:{min:150,max:250}"));
assert(i.includes("win_model70:{id:'win_model70',name:'Model 70'"));
assert(i.includes("equipmentName:'Model 70'"));
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(i,ctx);const d=ctx.window.ZERO_CASE_ITEM_REGISTRY.get('win_model70').description;
for(const forbidden of ['傷害','破甲','150','250','200'])assert(!d.includes(forbidden),'player description leaks backend combat data: '+forbidden);
assert(d.includes('.308 Winchester')&&d.includes('射擊前必須瞄準')&&d.includes('逐發裝填'));
assert(!r.includes('破甲命中')&&!c.includes('破甲命中'));
assert(r.includes("applyPlayerDamageToEnemy(e,raw,'gun',{armorPiercing:true})")&&c.includes("applyPlayerDamageToEnemy(e,raw,'gun',{armorPiercing:true})"));
assert(q.includes("firearm:'Model 70'"));
console.log('PASS v5.3.359 Model 70 short UI name, backend-only combat data, 150-250 damage and hidden armor-piercing log label');
