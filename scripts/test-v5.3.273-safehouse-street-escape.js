const fs=require('fs'),vm=require('vm'),assert=require('assert');
const region=fs.readFileSync('js/exploration/region-system.js','utf8'),safe=fs.readFileSync('js/safehouse/safehouse-controller.js','utf8'),storage=fs.readFileSync('js/safehouse/storage-state.js','utf8'),save=fs.readFileSync('js/save/save-system.js','utf8');
assert(safe.includes('discoverFromStreetEscape'));assert(safe.includes('zcStorageGrid'));assert(safe.includes('可以收納任何物品。'));
assert(storage.includes('SLOT_COUNT=40'));assert(storage.includes('slotSnapshot'));assert(save.includes('const CURRENT_SCHEMA=17'));
const ctx={window:{S:{storageState:{items:{ammo9:3,shell:0,med:0,save:0,bandage:0,splint:0,antibiotic:0}}},ZERO_CASE_ITEM_REGISTRY:{inventoryIds:()=>['ammo9'],get:()=>({footprint:{width:1}}),count:()=>0,decrement:()=>0,add:()=>0}},console};vm.createContext(ctx);vm.runInContext(storage,ctx);assert.equal(ctx.window.ZERO_CASE_STORAGE.capacity,40);assert.equal(ctx.window.ZERO_CASE_STORAGE.slotSnapshot().length,40);assert.equal(ctx.window.ZERO_CASE_STORAGE.slotSnapshot()[0],'ammo9');
console.log('v5.3.282 safehouse street escape regression OK');
