#!/usr/bin/env node
'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'); const root=path.resolve(__dirname,'..'); const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const sfx=read('js/audio/local-sfx-registry.js'),cam=read('js/combat/cinematic-camera.js'),terrain=read('js/terrain/terrain-assets.js');
assert(/oldHunterFire: "assets\/[^"]+\.mp3"/.test(sfx)); assert(/oldHunterBolt: "assets\/[^"]+\.mp3"/.test(sfx));
assert(cam.includes("playLocalSfx('oldHunterFire',1*(window.ZERO_CASE_NOISE?.actionVolume?.(from,window.ZERO_CASE_NOISE.playerWeaponNoise(e.weapon))??1))")); assert((cam.match(/playLocalSfx\('oldHunterBolt',\.95\*/g)||[]).length>=1);
assert(!terrain.includes("e.faction==='human'?'武裝劫匪'")); assert(terrain.includes("(e.name||'敵人')")); assert(!cam.includes('武裝劫匪・近戰'));
for(const f of ['assets/audio/enemies/oldhunter/oldhunter_rifle_fire.mp3','assets/audio/enemies/oldhunter/oldhunter_bolt_load.mp3'])assert(fs.statSync(path.join(root,f)).size>1000);
console.log('v5.3.266 old hunter audio/names regression: PASS');
