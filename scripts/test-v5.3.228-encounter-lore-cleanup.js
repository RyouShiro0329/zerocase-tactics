#!/usr/bin/env node
'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('assert');
global.window=global;
vm.runInThisContext(fs.readFileSync('js/enemies/enemy-registry.js','utf8'),{filename:'enemy-registry.js'});
const R=window.ZERO_CASE_ENEMY_REGISTRY;
assert.strictEqual(R.version,'5.12.1');
assert.strictEqual(R.get('harvester').encounterLore,'倖存者替它取了這個名字。至於原因，很少有人活著說出口。');
const encounter=fs.readFileSync('js/core/game-runtime.js','utf8');
const start=encounter.indexOf('function showEncounter');
const end=encounter.indexOf('function enterEncounterCombat',start);
const block=encounter.slice(start,end);
assert(block.includes('encounterLore'));
assert(!block.includes("?'感染者':'人類'"));
assert(!block.includes('${kind}'));
assert(!block.includes('HP：'));
assert(!block.includes('武器：'));
assert(!block.includes('狀態：警戒'));
console.log('v5.3.266 encounter lore cleanup regression: PASS');
