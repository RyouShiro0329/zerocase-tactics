#!/usr/bin/env node
const zcExternal=require('./test-utils/external-source');
'use strict';
const fs=require('fs'),assert=require('assert');
const runtime=zcExternal.readFile('js/core/game-runtime.js','utf8');
const region=zcExternal.readFile('js/exploration/region-system.js','utf8');
const html=zcExternal.readFile('index.html','utf8');
assert(runtime.includes('firearm:id==="maggie"?"無":"貝瑞塔 92F"'),'Maggie must start without a firearm');
assert(runtime.includes('S.ownedItems=id==="maggie"?{championKnuckles:1}:{fieldKnife:1,beretta92f:1}'),'Maggie test backpack must only own Champion Knuckles as equipment');
assert(runtime.includes('S.med=id==="maggie"?0:1;S.bandages=id==="maggie"?3:2;S.splints=id==="maggie"?2:1;S.antibiotics=1;S.painkillers=id==="maggie"?1:0;S.traumaKits=0'),'Maggie medical test counts mismatch');
assert(runtime.includes('S.saveRibbons=id==="maggie"?0:3'),'Maggie test backpack must not contain save ribbons');
for(const token of ['mp5:{ammo:0,reserve:0','fal:{ammo:0,reserve:0','shotgun:{ammo:0,reserve:0','model500:{ammo:0,reserve:0'])assert(runtime.includes(token),token);
assert(region.includes('.zcInvestigationLoot{background:radial-gradient('),'investigation overlay must own an opaque backdrop');
assert(region.includes('.zcInvestigationLootRow button{min-height:42px;border:1px solid #777469'),'pickup buttons must use ZeroCase dark UI styling');
assert(region.includes('.zcInvestigationLootRow button:disabled{background:#151612'),'disabled pickup button styling missing');
assert(html.includes('rgba(0,0,0,.97) 62%);backdrop-filter:blur(6px)'),'shared encounter backdrop gradient stop must be valid');
assert(!html.includes('rgba(0,0,0,.97) 6);backdrop-filter:blur(6px)'),'malformed encounter backdrop must be retired');
console.log('PASS v5.3.359 investigation UI backdrop/button styling and Maggie pickup-test backpack');
