'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const enemySrc=fs.readFileSync('js/enemies/enemy-registry.js','utf8');
const noiseSrc=fs.readFileSync('js/combat/noise-system.js','utf8');
const cine=fs.readFileSync('js/combat/cinematic-camera.js','utf8');
const ctx={window:{},console};vm.createContext(ctx);vm.runInContext(enemySrc,ctx);const R=ctx.window.ZERO_CASE_ENEMY_REGISTRY;
const search={infected:[2,4],feral:[2,4],experiment:[2,4],harvester:[2,4],incubator:[2,4],knife:[3,6],pistol:[3,6],shotgun:[3,6],oldhunter:[3,6]};
for(const [key,[turns,radius]] of Object.entries(search)){const p=R.profile(key).perception;assert.strictEqual(p.searchTurns,turns,key+' searchTurns');assert.strictEqual(p.searchRadius,radius,key+' searchRadius');}
assert(cine.includes("function aiFreshIntel(e){if(e._lastKnownPlayerSlot)return"),'travel intel must not expire before arrival');
assert(cine.includes('aiBeginSearch(e,from)'),'arrival must begin local search');
assert(cine.includes('round-started>=turns'),'search lifetime must begin from arrival round');
assert(cine.includes('aiDist(n,origin)<=radius'),'search movement must stay local to last-known origin');
assert(cine.includes('window.ZERO_CASE_NOISE?.refreshPersistentSources?.()'),'enemy turn must refresh persistent alarm source');
assert(!cine.includes('round-seen<=memory'),'old visual travel expiry must be removed');
assert(!cine.includes('round-heard<=memory'),'old hearing travel expiry must be removed');
const logs=[];
const enemy={type:'infected',hp:100,slot:25};
const w={S:{combat:true,playerSlot:1,combatMap:{rows:5,cols:5,walls:new Set([13]),cover:new Set(),escape:25},enemies:[enemy]},SW:{round:7},ZERO_CASE_TERRAIN:{dimensions:m=>({rows:m.rows,cols:m.cols})},ZERO_CASE_VISIBILITY:{isCurrentlyVisible:()=>false},ZERO_CASE_ENEMY_REGISTRY:{profile:()=>({family:'infected',perception:{hearingMultiplier:1,agitationRange:0}}),squadKeys:(f,n)=>Array(n).fill('infected'),create:(k,s)=>({type:k,hp:100,slot:s})},clog:x=>logs.push(x),renderCombat:()=>{}};w.window=w;
const c={console,window:w};vm.createContext(c);vm.runInContext(noiseSrc,c);const N=w.ZERO_CASE_NOISE;
const connector={slot:13,kind:'alarmDoor',triggered:false};assert(N.triggerAlarm(connector));assert.strictEqual(w.SW.activeAlarm,null);assert.strictEqual(enemy._heardNoiseRound,7);const spawned=w.S.enemies.slice(1);assert(spawned.length>=4);for(const e of spawned)assert.strictEqual(e._heardNoiseSlot,13);
for(const round of [8,9,10]){w.SW.round=round;assert.strictEqual(N.refreshPersistentSources(),false);assert.strictEqual(enemy._heardNoiseRound,7);}
assert(logs.some(x=>x.includes('警報聲響起')));
console.log('PASS v5.8.6 AI memory travel / local search / 3-round alarm regression');
