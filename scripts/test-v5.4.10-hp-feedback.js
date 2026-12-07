#!/usr/bin/env node
const zcExternal=require('./test-utils/external-source');
'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),rt=zcExternal.readFile(path.join(root,'js/core/game-runtime.js'),'utf8'),cam=zcExternal.readFile(path.join(root,'js/combat/cinematic-camera.js'),'utf8'),html=zcExternal.readFile(path.join(root,'index.html'),'utf8');
assert(rt.includes("function showHpFeedback(delta)"));
assert(rt.includes("function spawnCombatFloat(text,x,y,color,duration=700,fontSize='1.55em')"));assert(rt.includes("value>0?'#63d67a':'#ff5252'"));
assert(rt.includes("combatUnitHeadPoint(Number(S.playerSlot||SW.playerSlot||22),'.playerUnit')"));assert(rt.includes("p.x,p.y-4,value>0?'#63d67a':'#ff5252',700,'1.55em'"));assert(!rt.includes("anchor.appendChild(fx)"));
assert(rt.includes("if(on){syncCombatSurvivorName();"));assert(html.includes('data-zc-survivor-name'));
assert(rt.includes('showPlayerDamageFeedback(beforeHp)'));assert(cam.includes('ZERO_CASE_HP_FEEDBACK?.showDamageFrom?.(beforeHp)'));
assert(!cam.includes('showDamagePopup(Number(S.playerSlot),n)'));
console.log('v5.6.1 HP feedback regression: PASS');
