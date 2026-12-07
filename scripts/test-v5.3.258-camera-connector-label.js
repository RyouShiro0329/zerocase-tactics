const fs=require('fs');
function ok(v,m){if(!v){console.error('FAIL: '+m);process.exit(1)}}
const terrain=fs.readFileSync('js/terrain/terrain-assets.js','utf8');
const runtime=fs.readFileSync('js/core/game-runtime.js','utf8');
ok(terrain.includes('ZERO_CASE_CAMERA?.clearPin')&&runtime.includes('ZERO_CASE_CAMERA?.clearPin'),'玩家移動前必須解除 cinematic camera hard lock，讓鏡頭重新跟隨玩家');
ok(!/connectorNeedsOverlay=!!connector&&!\/\^\(上樓\|下樓\)\$\//.test(terrain),'上樓／下樓不可被排除於連接點文字標示');
ok(/regionConnectorCell[^\n]*connectorAction/.test(terrain)||/connectorAction/.test(terrain),'樓層連接點必須有不遮住 EXIT 圖示的動作標籤樣式');
console.log('PASS v5.3.266 camera follow + connector labels');
