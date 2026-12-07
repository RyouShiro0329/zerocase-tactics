const fs=require('fs');
function ok(v,m){if(!v){console.error('FAIL: '+m);process.exit(1)}}
const camera=fs.readFileSync('js/camera/camera-controller.js','utf8');
const terrain=fs.readFileSync('js/terrain/terrain-assets.js','utf8');
ok(/function recenterPlayer\(/.test(camera),'camera controller 必須提供玩家 5×5 正中央重定位 API');
ok(/recenterPlayer/.test(camera)&&/recenterPlayer/.test(terrain),'地形移動完成後必須呼叫玩家正中央重定位');
ok(/p\.c-2/.test(camera)&&/p\.r-2/.test(camera),'v5.3.266 已修正 0-based 座標：中央定位必須以玩家作為 5×5 第 3 列第 3 欄');
console.log('PASS v5.3.266 player-centered viewport');
