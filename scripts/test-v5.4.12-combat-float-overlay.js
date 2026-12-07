#!/usr/bin/env node
'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),rt=fs.readFileSync(path.join(root,'js/core/game-runtime.js'),'utf8');
assert(rt.includes("function ensureCombatFloatLayer()"),'combat float overlay layer must exist');
assert(rt.includes("layer.id='combatFloatLayer'"),'combat float overlay must use a dedicated layer');
assert(rt.includes("document.body.appendChild(layer)"),'combat float overlay must live under document.body');
assert(rt.includes("overflow:'visible'"),'combat float overlay must not clip floating numbers');
assert(rt.includes("zIndex:'12050'"),'combat float overlay must render above combat HUD');
assert(rt.includes("function spawnCombatFloat(text,x,y,color,duration=700,fontSize='1.55em')"),'shared combat float spawner must exist');
assert(rt.includes("combatUnitHeadPoint(Number(S.playerSlot||SW.playerSlot||22),'.playerUnit')"),'HP float must resolve the rendered player head through the shared unit anchor');
assert(rt.includes("p.x,p.y-4,value>0?'#63d67a':'#ff5252',700,'1.55em'"),'HP float must preserve appearance and timing at the player head point');
assert(!rt.includes("anchor.appendChild(fx)"),'HP float must not be appended inside cHp');
assert(rt.includes("spawnCombatFloat('-'+n,p.x,p.y-4,'#ff5252',700,'1.35em')"),'enemy damage must use the unclipped shared overlay at enemy head point');
assert(!rt.includes("spawnCombatFx('fxDamage'"),'enemy damage must not use generic combatFx child class');
console.log('v5.6.1 combat float overlay regression: PASS');
