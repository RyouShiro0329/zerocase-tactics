#!/usr/bin/env node
'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),rt=fs.readFileSync(path.join(root,'js/core/game-runtime.js'),'utf8');
assert(rt.includes("function combatUnitHeadPoint(slot,unitSelector='.enemyUnit')"),'combat head-point helper must support an explicit unit selector while preserving enemy default');
assert(rt.includes("combatUnitHeadPoint(Number(S.playerSlot||SW.playerSlot||22),'.playerUnit')"),'player HP feedback must anchor to the rendered player unit');
assert(rt.includes("p.x,p.y-4,value>0?'#63d67a':'#ff5252',700,'1.55em'"),'player heal/damage float appearance and timing must remain unchanged at the player head point');
assert(!/function showHpFeedback\(delta\)[\s\S]*?getBoundingClientRect\(\)/.test(rt.match(/function showHpFeedback\(delta\)[\s\S]*?\n\}/)?.[0]||''),'player HP feedback must no longer anchor to the HUD HP text');
assert(rt.includes("spawnCombatFloat('-'+n,p.x,p.y-4,'#ff5252',700,'1.35em')"),'enemy damage head float must remain unchanged');
console.log('v5.6.1 player float head anchor regression: PASS');
