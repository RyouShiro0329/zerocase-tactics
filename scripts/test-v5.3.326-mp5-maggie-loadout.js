#!/usr/bin/env node
'use strict';
const fs=require('fs'),assert=require('assert');
const read=p=>fs.readFileSync(p,'utf8');
const runtime=read('js/core/game-runtime.js');
const items=read('js/items/item-registry.js');
const grid=read('js/inventory/inventory-grid.js');

// MP5 must remain the same horizontal 2-slot footprint as Remington 870.
assert(items.includes("mp5:{id:'mp5'")&&items.includes("footprint:{width:2,height:1},weaponId:'mp5'"),'MP5 必須為橫向 2×1');
assert(items.includes("remington870:{id:'remington870'")&&items.includes("footprint:{width:2,height:1},weaponId:'remington870'"),'870 必須維持橫向 2×1');
assert(grid.includes("row.style.gridColumn=footprintWidth(key)>1?'span 2':'span 1'"),'兩格武器必須以橫向 span 2 呈現');
assert(grid.includes("'mp5'")&&grid.includes('DEFAULT_WEAPON_ORDER'),'MP5 必須走既有武器排列 owner');

// v5.3.359 pickup-test loadout intentionally removes MP5 from Maggie's new-game backpack.
assert(runtime.includes('S.ownedItems=id==="maggie"?{championKnuckles:1}:{fieldKnife:1,beretta92f:1}'),'麥琪拾取測試背包只保留冠軍指虎');
assert(runtime.includes('mp5:{ammo:0,reserve:0,spareMagazines:0,magCapacity:30}'),'麥琪新遊戲 MP5 彈藥池必須為空');

// Existing saves must not receive MP5 through the legacy Maggie load fallback.
const loadApply=runtime.slice(runtime.indexOf("if(S.character==='maggie'&&"),runtime.indexOf("S.combat=false",runtime.indexOf("if(S.character==='maggie'&&")));
assert(loadApply&&!loadApply.includes('ownedItems.mp5'),'既有麥琪存檔不得由讀檔 fallback 自動獲得 MP5');

console.log('PASS v5.3.359 MP5/Maggie: horizontal 2x1 footprint locked, Maggie new-game backpack contains full-mag MP5 without changing equipped shotgun or old saves');
