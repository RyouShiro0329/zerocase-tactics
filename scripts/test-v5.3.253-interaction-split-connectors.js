#!/usr/bin/env node
'use strict';
const fs=require('fs');
const runtime=fs.readFileSync('js/core/game-runtime.js','utf8');
const terrain=fs.readFileSync('js/terrain/terrain-assets.js','utf8');
const regions=fs.readFileSync('js/exploration/region-system.js','utf8');
function ok(v,msg){if(!v){console.error('FAIL:',msg);process.exit(1);}}
ok(runtime.includes('["playerInvestigate","調查"]')&&runtime.includes('["playerInteract","互動"]'),'行動選單必須把調查與互動拆成兩個按鈕');
ok(/function playerInvestigate\(\)/.test(runtime),'必須有獨立 playerInvestigate');
ok(runtime.includes("SW.spatialMode='interact'"),'互動必須先進入指定目標模式');
ok(runtime.includes('Math.max(Math.abs(a.r-b.r),Math.abs(a.c-b.c))<=1'),'互動範圍必須固定為玩家中心九宮格');
ok(/kind==='investigation'/.test(runtime),'調查必須辨識 investigation 類型');
ok(/connector\.kind!=='investigation'/.test(runtime)||/c\.kind!=='investigation'/.test(runtime),'一般互動必須排除調查型連接點');
ok(/regionConnectorCell\{[^}]*z-index:(?:[0-4])/.test(terrain),'連接點標籤必須位於角色層下方，重疊時不可遮住人物');
ok(!runtime.includes('可使用「互動／調查」'),'戰鬥提示不可再使用舊的「互動／調查」文案');
console.log('v5.3.266 interaction split/connectors regression OK');
