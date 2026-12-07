#!/usr/bin/env node
'use strict';
const fs=require('fs');
const read=p=>fs.readFileSync(p,'utf8');
const core=read('js/core/game-runtime.js'),cam=read('js/combat/cinematic-camera.js'),sfx=read('js/audio/model10-sfx.js'),manifest=JSON.parse(read('build/standalone-modules.json'));
const mods=manifest.modules||manifest.standaloneModules||Object.values(manifest).find(v=>Array.isArray(v)&&v.includes('js/audio/beretta-shot-sfx.js'));
if(!core.includes('targetModeGun')&&!core.includes('gunTargetableEnemy'))throw Error('missing gun target mode');
if(core.includes('已進入槍械目標選擇：請點擊九宮格內的敵人'))throw Error('legacy gun nine-grid copy remains');
if(!cam.includes("playLocalSfx('model10Fire',1*(window.ZERO_CASE_NOISE?.actionVolume?.(from,window.ZERO_CASE_NOISE.playerWeaponNoise(e.weapon))??1))"))throw Error('Model 10 fire SFX not wired');
if(!cam.includes("playLocalSfx('model10Cock',.95*(window.ZERO_CASE_NOISE?.actionVolume?.(from,4)??1))"))throw Error('Model 10 cock/reload SFX not wired');
const branch=cam.slice(cam.indexOf("if(firearm?.id==='sw_model10')"),cam.indexOf("if(firearm?.id==='hr_topper88')"));
if(branch.includes('playGunSound()')||branch.includes('playEnemyPistolReloadSound()'))throw Error('Model 10 still shares Beretta audio');
if(!sfx.includes('model10Fire')||!sfx.includes('model10Cock'))throw Error('Model 10 embedded assets missing');
if(!mods.includes('js/audio/model10-sfx.js'))throw Error('standalone manifest missing Model 10 SFX module');
for(const f of ['assets/audio/enemies/quickdraw/model10_revolver_fire.mp3','assets/audio/enemies/quickdraw/model10_revolver_cock.mp3'])if(!fs.existsSync(f)||fs.statSync(f).size<1000)throw Error('missing source asset '+f);
console.log('v5.3.226 Model 10 audio/target text OK');
