'use strict';
const fs=require('fs'),assert=require('assert'),vm=require('vm');
const asset='assets/items/champion-knuckles.jpg';
assert(fs.existsSync(asset),'冠軍指虎正式圖片 必須存在');
const sig=fs.readFileSync(asset).subarray(0,8).toString('hex');assert.strictEqual(sig,'ffd8ffe000104a46','冠軍指虎必須為 JPEG');
const assets=fs.readFileSync('js/inventory/item-assets-v2.js','utf8');assert(assets.includes("knuckle:'assets/items/champion-knuckles.jpg'"),'knuckle 資產映射遺失');
const registry=fs.readFileSync('js/items/item-registry.js','utf8');assert(registry.includes("championKnuckles:{id:'championKnuckles'"));assert(registry.includes("assetKey:'knuckle'"));
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(assets,ctx);assert.strictEqual(ctx.window.ZERO_CASE_ITEM_ASSETS.knuckle,asset);
console.log('PASS v5.3.298 champion knuckles asset');
