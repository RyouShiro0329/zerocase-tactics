#!/usr/bin/env node
'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),rt=fs.readFileSync(path.join(root,'js/core/game-runtime.js'),'utf8');
assert(rt.includes("combatUnitHeadPoint(Number(S.playerSlot||SW.playerSlot||22),'.playerUnit')"),'HP feedback must anchor to the rendered player unit head');
assert(!rt.includes("const anchor=$('cHpAnchor')||$('cHp')?.parentElement"),'HP feedback must not center on heart + HP group');
assert(rt.includes("function combatUnitHeadPoint(slot,unitSelector='.enemyUnit')"),'shared popup helper must default to enemy unit-head anchor');
assert(rt.includes("cell.querySelector(unitSelector)||cell.querySelector('.combatUnit')"),'head anchor must resolve the requested rendered combat unit');
assert(rt.includes('return {x:r.left+r.width/2,y:r.top};'),'enemy popup anchor must be top-center of rendered unit/image');
assert(rt.includes("spawnCombatFloat('-'+n,p.x,p.y-4"),'damage popup must spawn from resolved head point');
assert(rt.includes("transform:'translate(-50%,-100%)'"),'damage popup must center horizontally above head');
console.log('v5.6.1 combat float anchors regression: PASS');
