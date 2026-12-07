const fs = require('fs');
const assert = require('assert');
const src = fs.readFileSync('js/audio/local-sfx-registry.js', 'utf8');
assert(src.includes('el.dataset?.zcAction === "selectItem" && el.closest("#inventoryModal")'), 'inventory selectItem pickup-SFX guard missing');
assert(src.includes('if(/抽屜/.test(label)) playLocalSfx("drawerOpen", 1);'), 'drawer SFX route changed unexpectedly');
assert(src.includes('else if(/拾取|取得|拿取|撿取/.test(label)) playLocalSfx("itemPickup", 1);'), 'real pickup SFX route changed unexpectedly');
assert(!src.includes('championKnuckles') && !src.includes('冠軍指虎'), 'fix must not hard-code Champion Knuckles');
console.log('v5.3.359 inventory pickup SFX guard OK');
