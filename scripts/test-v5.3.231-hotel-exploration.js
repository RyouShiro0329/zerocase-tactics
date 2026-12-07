#!/usr/bin/env node
'use strict';
const fs=require('fs'),assert=require('assert');
const read=p=>fs.readFileSync(p,'utf8');
const region=read('js/exploration/region-system.js'),runtime=read('js/core/game-runtime.js'),terrain=read('js/terrain/terrain-assets.js');
assert(runtime.includes('persistentRegionActive()'),'持續區域必須有全滅保留判定');
assert(runtime.includes('nearbyGroundLoot()'),'必須支援九宮格地面掉落互動');
assert(runtime.includes("slot:Number(enemy?.slot||0)"),'敵人掉落必須記錄死亡格');
assert(terrain.includes('regionConnectorCell')&&terrain.includes('groundLootCell'),'戰棋必須呈現單格連接點與地面物資');
assert(!region.includes('前往旅館三樓')&&!region.includes('返回旅館二樓'),'不得保留過長樓梯標籤');
console.log('v5.3.266 hotel exploration regression OK');
