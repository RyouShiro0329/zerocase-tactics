#!/usr/bin/env node
'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const registry=fs.readFileSync('js/enemies/enemy-registry.js','utf8');
const runtime=fs.readFileSync('js/core/game-runtime.js','utf8');
const sandbox={window:{}};sandbox.window.window=sandbox.window;vm.runInNewContext(registry,sandbox);
const R=sandbox.window.ZERO_CASE_ENEMY_REGISTRY;
assert.equal(R.version,'5.12.1');
const ids=[...R.spawnPools.zombie,...R.spawnPools.human];
assert.deepEqual(ids,['infected','feral','experiment','harvester','incubator','knife','pistol','shotgun','oldhunter','arsonist','owlchief']);
for(const id of ids){const d=R.get(id);assert(d&&d.name,`${id} name`);assert(String(d.encounterLore||'').trim().length>=10,`${id} encounterLore`);}
assert.equal(R.get('experiment').name,'巨噬者');
const start=runtime.indexOf('function showEncounterTransition()'),end=runtime.indexOf('\nasync function startCombat()',start),encounter=runtime.slice(start,end);
assert(encounter.includes('encounterLore'));
assert(!encounter.includes('HP ${'));
assert(!encounter.includes('encounterHp'));
assert(!encounter.includes('狀態：警戒'));
assert(!encounter.includes('武器：'));
assert(encounter.includes('確認目標後再進入戰鬥。'));
console.log('v5.3.266 encounter lore regression: PASS');
