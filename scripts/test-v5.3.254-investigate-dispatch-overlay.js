#!/usr/bin/env node
'use strict';
const fs=require('fs');
const core=fs.readFileSync('js/core/modular-core-v4.js','utf8');
const terrain=fs.readFileSync('js/terrain/terrain-assets.js','utf8');
function ok(v,msg){if(!v){console.error('FAIL:',msg);process.exit(1);}}
ok(/playerInvestigate\s*:\s*['"]playerInvestigate['"]/.test(core),'戰鬥行動分派器必須把 playerInvestigate 送到 playerInvestigate()');
ok(/\.regionConnectorCell\{[^}]*z-index:(?:[0-4])(?:;|!important)/.test(terrain),'調查／連接點標籤必須低於角色單位層，不能遮住人物');
ok(/\.regionConnectorCell\.investigationFresh/.test(terrain),'未調查目標仍需保留金色狀態');
console.log('v5.3.266 investigate dispatch/overlay regression OK');
