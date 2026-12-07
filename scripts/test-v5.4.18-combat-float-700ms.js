#!/usr/bin/env node
'use strict';
const assert=require('assert'),fs=require('fs');
const rt=fs.readFileSync('js/core/game-runtime.js','utf8'),cin=fs.readFileSync('js/combat/cinematic-camera.js','utf8');
assert(rt.includes("function spawnCombatFloat(text,x,y,color,duration=700,fontSize='1.55em')"),'shared combat float default must be 700ms');
assert(rt.includes("value>0?'#63d67a':'#ff5252',700,'1.55em'"),'player heal/damage float must be 700ms');
assert(rt.includes("spawnCombatFloat('-'+n,p.x,p.y-4,'#ff5252',700,'1.35em')"),'enemy damage float must be 700ms');
assert(cin.includes('const HIT_PAUSE_MS=700;'),'cinematic hit pause must match 700ms float contract');
assert(rt.includes('markCombatFloatPending(duration)')&&rt.includes('waitForCombatFloatSettled()'),'existing float settle barrier must remain active');
assert(rt.includes('pendingEnemyDeathVisuals')&&rt.includes('commitEnemyDeathVisuals'),'pending-death sequence commit must remain intact');
console.log('v5.6.1 combat float 700ms regression: PASS');
