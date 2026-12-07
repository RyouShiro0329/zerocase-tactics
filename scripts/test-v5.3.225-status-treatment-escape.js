#!/usr/bin/env node
'use strict';
const fs=require('fs'),assert=(v,m)=>{if(!v)throw new Error(m)};
const status=fs.readFileSync('js/status/status-system-v1.js','utf8');
const cine=fs.readFileSync('js/combat/cinematic-camera.js','utf8');
const vis=fs.readFileSync('js/combat/visibility-system.js','utf8');
const runtime=fs.readFileSync('js/core/game-runtime.js','utf8');
assert(cine.includes('ZERO_CASE_STATUS?.processEndOfRound?.()'),'canonical enemy turn status tick missing');
assert(status.includes('bleedDamage=8*Math.max(1,Math.min(5,Number(c.bleedingStacks)||1))')&&status.includes('state.hp=Math.max(0,Number(state.hp||0)-bleedDamage)'), 'stacked bleeding damage changed/missing');
assert(status.includes("if(c.infection>=100){state.hp=0;"),'pollution death threshold missing');
assert(runtime.includes("actionCost?.('weapon',1)"),'hand injury weapon AP modifier missing');
assert(runtime.includes('ZERO_CASE_STATUS?.hasFootInjury()'),'foot injury move guard missing');
assert(status.includes('data-injury-treatment="handInjury"')&&status.includes('data-injury-treatment="footInjury"'),'injury choice buttons missing');
assert(status.includes("return 'pending'"),'injury choice pending contract missing');
assert(vis.includes("Number(map.escape)===n")&&vis.includes("publicEscape"),'escape slot permanent visibility missing');
assert(!vis.includes('map.escape-')&&!vis.includes('map.escape+'),'escape visibility must be single slot only');
console.log('v5.3.225 status/treatment/escape regression: PASS');
