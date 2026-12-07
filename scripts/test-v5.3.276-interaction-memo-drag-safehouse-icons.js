const fs=require('fs'),assert=require('assert');
const read=p=>fs.readFileSync(p,'utf8');
const runtime=read('js/core/game-runtime.js'),regions=read('js/exploration/region-system.js'),terrain=read('js/terrain/terrain-assets.js'),safe=read('js/safehouse/safehouse-controller.js'),inv=read('js/inventory/inventory-grid.js');
assert(runtime.includes('已抵達可互動點：'));
assert(!runtime.includes('。可使用「'+"'"));
assert(regions.includes('function investigateConnector(c)'));
assert(terrain.includes('discoveredConnectors')&&!terrain.includes('window.ZERO_CASE_MEMO?.discoverConnector?.(connector'));
assert(safe.includes("['備忘錄','已建立｜保存已調查的地點、文件與線索'"));
assert(!safe.includes("['情報牆'"));
assert(safe.includes('pos%5+w>5')); // v278 five-column safehouse bag
assert(safe.includes('card.scrollTop+=7')); // v278 slower edge scroll
assert(inv.includes('modal.scrollTop+=7')); // v278 slower edge scroll
assert(inv.includes('targetKeys=[]'));
assert(safe.includes('window.render?.()'));
assert(terrain.includes('connectorAction.hiddenConnectorAction img'));
assert(terrain.includes('object-fit:cover'));
console.log('PASS v5.3.282 interaction/memo/drag/safehouse/icons');
