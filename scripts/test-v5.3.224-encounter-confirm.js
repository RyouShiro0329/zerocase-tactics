#!/usr/bin/env node
const zcExternal=require('./test-utils/external-source');
'use strict';
const fs=require('fs');
const assert=(v,m)=>{if(!v)throw new Error(m)};
const runtime=zcExternal.readFile('js/core/game-runtime.js','utf8');
const terrain=zcExternal.readFile('js/terrain/terrain-assets.js','utf8');
const health=zcExternal.readFile('js/core/runtime-health.js','utf8');
const html=zcExternal.readFile('index.html','utf8');
assert(health.includes("ZERO_CASE_ENEMY_REGISTRY?.version==='5.12.1'"),'runtime health registry version');
assert(runtime.includes('class="encounterEnterBtn">進入戰鬥</button>'),'encounter confirm button');
assert(!runtime.includes("setTimeout(()=>{o.style.display='none';o.setAttribute('aria-hidden','true');window.__encounterTransitionActive=false;resolve();},2000)"),'old auto-dismiss remains');
assert(html.includes('overflow-y:auto')&&html.includes('-webkit-overflow-scrolling:touch'),'scrollable encounter overlay');
const ri=runtime.indexOf('await showEncounterTransition();'), rc=runtime.indexOf('S.combat=true;',ri);
assert(ri>=0&&rc>ri,'legacy combat activates only after confirm');
const ti=terrain.indexOf("await safeOpeningStep('encounter transition'"), tc=terrain.indexOf('S.combat=true;',ti);
assert(ti>=0&&tc>ti,'terrain combat activates only after confirm');
assert(html.includes("ZERO_CASE_ENEMY_REGISTRY?.version==='5.12.1'"),'standalone health sync');
console.log('v5.3.282 encounter confirm regression: PASS');
