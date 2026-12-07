#!/usr/bin/env node
const zcExternal=require('./test-utils/external-source');
'use strict';
const fs=require('fs'),assert=require('assert'),vm=require('vm'),crypto=require('crypto');
const read=p=>zcExternal.readFile(p,'utf8');
const runtime=read('js/core/game-runtime.js'),cine=read('js/combat/cinematic-camera.js'),sfx=read('js/audio/fal-sfx.js');

assert(!runtime.includes('combatFxCellSize('),'FAL VFX must not call undefined combatFxCellSize');
const shotFx=runtime.slice(runtime.indexOf('function playFalShotFx('),runtime.indexOf('async function playFalBurstFx('));
assert(shotFx.includes('sourceRect=combatFxCell(fromSlot)'),'FAL VFX must reuse canonical combatFxCell source geometry');
assert(shotFx.includes('targetRect=combatFxCell(toSlot)'),'FAL VFX must validate target combat cell');
assert(shotFx.includes('cell=Math.min(sourceRect.width,sourceRect.height)'),'FAL VFX cell size must come from source cell rect');
assert(shotFx.includes('return Promise.resolve()'),'FAL VFX must fail closed when FX geometry is unavailable');
const burstFx=runtime.slice(runtime.indexOf('async function playFalBurstFx('),runtime.indexOf('window.playFalBurstFx=playFalBurstFx'));
assert(burstFx.includes(".catch(err=>{console.warn('[ZeroCase FAL VFX]',err);})"),'FAL burst VFX must isolate presentation failures');

const fallback=runtime.slice(runtime.indexOf('function executeFalBurstAttack(e)'),runtime.indexOf('function playerGun()'));
assert.strictEqual((fallback.match(/playFalSfx\('shot'/g)||[]).length,1,'fallback loop must contain exactly one FAL shot SFX trigger per iteration');
assert(!fallback.includes('playGunSound(')&&!fallback.includes("berettaShot"),'fallback FAL must not add generic/Beretta gunshot');
assert(fallback.includes("Promise.resolve().then(()=>playFalShotFx"),'fallback FAL VFX must not be able to abort combat resolution');

const cinematic=cine.slice(cine.indexOf('async function cinematicFalBurst(e)'),cine.indexOf('async function cinematicCurrentGun(e)'));
assert.strictEqual((cinematic.match(/playFalSfx\('shot'/g)||[]).length,1,'cinematic loop must contain exactly one FAL shot SFX trigger per iteration');
assert(cinematic.includes('for(let i=0;i<shots;i++)'),'cinematic FAL shot SFX must be driven by actual shots');
assert(cinematic.includes('Number(firearm.combat.burstIntervalMs)||350'),'FAL 350ms cadence fallback changed');
assert(!cinematic.includes('playGunSound(')&&!cinematic.includes('berettaShot'),'cinematic FAL must not add generic/Beretta gunshot');

assert(!sfx.includes('SHOT_MAX_MS'),'FAL shot must not be forcibly truncated');
assert(!sfx.includes("if(key!=='shot')return"),'legacy FAL shot-only tail limiter must be removed');
assert(!sfx.includes('a.pause()'),'FAL shot must not be forcibly paused');
const standalone=read('index.html');
assert(!standalone.includes('combatFxCellSize('),'standalone must not retain the undefined FAL VFX helper');
assert(!standalone.includes('SHOT_MAX_MS'),'standalone must not forcibly truncate FAL shot');
assert(standalone.includes('src="js/audio/fal-sfx.js?v=5.12.1"'),'standalone must include the FAL SFX owner');
const standaloneCfg=JSON.parse(read('build/standalone-modules.json'));assert.strictEqual(standaloneCfg.version,'5.12.1');assert.strictEqual(standaloneCfg.modules.length,85);
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
assert.strictEqual(sha(zcExternal.readFile('assets/audio/player/fal-shot.mp3')),'600e63d5969c35cf3439a28f8ded40b092dd1318a7af56b6fee03467deb9cd23','original FAL shot asset bytes changed');

// Execute the repaired VFX function far enough to prove there is no missing helper ReferenceError.
const vfxStart=runtime.indexOf('const ZERO_CASE_FAL_VFX=Object.freeze');
const vfxEnd=runtime.indexOf('async function playFalBurstFx(',vfxStart);
const fxLayer={appendChild(el){el.parentNode=this;}};
const vfxContext={
  console,Math,Promise,
  ensureCombatFxLayer:()=>fxLayer,
  combatFxPoint:slot=>slot===1?{x:10,y:10}:{x:110,y:10},
  combatFxCell:slot=>slot===1?{left:0,top:0,width:50,height:50}:{left:100,top:0,width:50,height:50},
  document:{createElement(){return {style:{},remove(){this.parentNode=null;},parentNode:null};}},
  performance:{now:()=>0},requestAnimationFrame:()=>0,setTimeout:()=>0
};
vfxContext.window=vfxContext;vm.createContext(vfxContext);
vm.runInContext(runtime.slice(vfxStart,vfxEnd)+';globalThis.__falFxPromise=playFalShotFx(1,2,100);',vfxContext);
assert(vfxContext.__falFxPromise&&typeof vfxContext.__falFxPromise.then==='function','repaired FAL VFX must return a promise without throwing');

(async()=>{
  let plays=0,pauses=0;const timers=[];
  class AudioMock{constructor(){this.volume=1;this.playbackRate=1;}play(){plays++;return Promise.resolve();}pause(){pauses++;}}
  const ctx={console,Audio:AudioMock,window:{setTimeout(fn,ms){timers.push(ms);fn();}}};ctx.window.window=ctx.window;
  vm.createContext(ctx);vm.runInContext(sfx,ctx);
  ctx.window.playFalSfx('shot',.86);await Promise.resolve();await Promise.resolve();
  assert.strictEqual(plays,1,'one FAL shot trigger must create one audio playback');
  assert.deepStrictEqual(timers,[],'FAL shot must not schedule a forced tail stop');
  assert.strictEqual(pauses,0,'FAL shot must play without forced pause');
  ctx.window.playFalSfx('reload',.9);await Promise.resolve();await Promise.resolve();
  assert.strictEqual(plays,2,'reload must still use one independent playback');
  assert.deepStrictEqual(timers,[],'reload must not schedule a tail limiter');
  assert.strictEqual(pauses,0,'reload must not be force-stopped');
  console.log('PASS v5.3.359 FAL VFX runtime safety + three-round audio trigger contract');
})().catch(err=>{console.error(err);process.exit(1);});
