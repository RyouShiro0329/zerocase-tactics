#!/usr/bin/env node
'use strict';
const fs=require('fs'),assert=require('assert');
const q=fs.readFileSync('js/dev/quick-test.js','utf8');
const input=fs.readFileSync('js/characters/character-selection-input.js','utf8');
assert(q.includes("id==='model70-random-combat'"));
assert(q.includes("s.character='maggie'"));
assert(q.includes("firearm:'Model 70'"));
assert(q.includes('win_model70:1'));
assert(q.includes('model70:{ammo:5,reserve:25,spareMagazines:0,magCapacity:5}'));
assert(q.includes('s.actionPoints=2;s.maxActionPoints=2'));
assert(q.includes("await window.ZERO_CASE_TERRAIN.startCombat({rows:40,cols:40,type:'test'})"));
assert(q.includes("button.textContent='快速測試：40×40 空白測試場'"));
assert(!q.includes('safehouse-storage'));
assert(input.includes("dataset.zcAction==='quickTest'"));
assert(input.includes('ZERO_CASE_QUICK_TEST?.launch'));
console.log('PASS v5.3.359 Model 70 quick test: Maggie equipped, 5+25 .308, official random combat owner');
