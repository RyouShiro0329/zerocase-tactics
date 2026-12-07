const fs=require('fs');
const src=fs.readFileSync('js/exploration/region-system.js','utf8');
function ok(x,m){if(!x){console.error('FAIL:',m);process.exit(1)}}
ok(/function playRegionFloorTransitionSound\(/.test(src),'區域系統需有樓層切換音效函式');
ok(/playRegionFloorTransitionSound\([^)]*c\.to/.test(src),'connector 切換樓層時需觸發樓梯音效');
ok(/playLocalSfx\(['"]stairsUp['"]/.test(src),'需沿用既有 stairsUp 音效');
console.log('PASS v5.3.266 region floor stairs audio');
