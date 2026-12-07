const fs=require('fs'),assert=require('assert');
const region=fs.readFileSync('js/exploration/region-system.js','utf8');
const terrain=fs.readFileSync('js/terrain/terrain-assets.js','utf8');
const safe=fs.readFileSync('js/safehouse/safehouse-controller.js','utf8');
const memo=fs.readFileSync('js/safehouse/memo-state.js','utf8');
const save=fs.readFileSync('js/save/save-system.js','utf8');
assert(terrain.includes("connector?.hidden?'？？？':(connector?.kind==='investigation'?(connector.label||'調查'):(connector?.label||'逃離'))"));
assert(terrain.includes('connector?.hidden&&seenNow&&nodeRecord'));
assert(region.includes("filter(c=>c.kind!=='investigation'&&!c.hidden&&Number(c.slot)>0)"));
assert(region.includes('附近傳來斷斷續續的拖行聲'));
assert(region.includes('附近傳來斷斷續續的腳步聲'));
assert(memo.includes('window.ZERO_CASE_MEMO=Object.freeze'));
assert(safe.includes('zcMemoList'));
assert(safe.includes('.zcSafehouseBagGrid,.zcStorageGrid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr))')); // v278 supersedes horizontal 10x2 with shared 5-column geometry
assert(save.includes('const CURRENT_SCHEMA=17'));
assert(save.includes('data.memoState={entries:{}}'));
console.log('PASS v5.3.282 escape labels + hidden memo + faction cues + horizontal safehouse bag');
