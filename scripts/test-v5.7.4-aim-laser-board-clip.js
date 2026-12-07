const assert=require('assert'),fs=require('fs');
const terrain=fs.readFileSync('js/terrain/terrain-assets.js','utf8');
assert(terrain.includes("#grid{position:relative!important}"),'grid must establish the containing block for aim laser coordinates');
assert(terrain.includes("#grid .hunterAimLaser{position:absolute;height:1px"),'aim laser must remain board-local absolute visual');
assert(terrain.includes("center 8%/1px 19.6% no-repeat")&&terrain.includes("8% center/19.6% 1px no-repeat"),'white crosshair arms must be thinner');
assert(terrain.includes("width:2px;height:2px;border-radius:50%"),'white crosshair center dot size must remain unchanged');
assert(terrain.includes("::after{width:76%;height:76%"),'white crosshair overall size must remain unchanged');
console.log('PASS v5.7.5 board-local hunter laser / thin white crosshair arms');
