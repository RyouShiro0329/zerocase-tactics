#!/usr/bin/env node
'use strict';
const fs=require('fs'),assert=require('assert');
const runtime=fs.readFileSync('js/core/game-runtime.js','utf8'),cine=fs.readFileSync('js/combat/cinematic-camera.js','utf8'),builder=fs.readFileSync('scripts/build-standalone.js','utf8');
const assets=[];for(const kind of ['muzzle','projectile','impact'])for(let i=1;i<=3;i++)assets.push(`assets/vfx/fal/fal_${kind}_${i}.png`);
for(const rel of assets){const b=fs.readFileSync(rel);assert(b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])),'FAL VFX must be PNG: '+rel);assert(JSON.parse(fs.readFileSync('build/external-assets.json','utf8')).assets.some(a=>a.path===rel),'builder must own FAL VFX: '+rel);}
assert(runtime.includes('const ZERO_CASE_FAL_VFX=Object.freeze'),'FAL VFX registry missing');
assert(runtime.includes('function playFalShotFx('),'FAL shot VFX owner missing');
assert(runtime.includes('async function playFalBurstFx('),'FAL burst VFX owner missing');
assert(runtime.includes('window.playFalBurstFx=playFalBurstFx'),'FAL burst VFX must be public for cinematic owner');
const fallback=runtime.slice(runtime.indexOf('function executeFalBurstAttack(e)'),runtime.indexOf('function playerGun()'));assert(fallback.includes('playFalShotFx(from,to,firearmProjectileDuration(from,to,weapon.id,weapon.combat.projectileMs),i+1)'),'fallback FAL must use dedicated VFX');assert(!fallback.includes('playGunFx(from,to,weapon.combat.projectileMs)'),'fallback FAL must not borrow Beretta VFX');
const fal=cine.slice(cine.indexOf('async function cinematicFalBurst(e)'),cine.indexOf('async function cinematicCurrentGun(e)'));assert(fal.includes("window.playFalBurstFx(from,to,shots,interval,projectileMs)"),'cinematic FAL must use dedicated burst VFX');assert(!fal.includes('playGunFx('),'cinematic FAL must not borrow Beretta VFX');assert(fal.includes("Number(firearm.combat.burstIntervalMs)||350"),'FAL 350ms registry cadence fallback changed');
const cfg=JSON.parse(fs.readFileSync('build/standalone-modules.json','utf8'));assert.strictEqual(cfg.version,'5.12.1');assert.strictEqual(cfg.modules.length,85);
console.log('PASS v5.3.359 FAL dedicated three-frame muzzle/projectile/impact VFX');
