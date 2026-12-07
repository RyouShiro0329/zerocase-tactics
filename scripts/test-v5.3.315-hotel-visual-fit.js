const fs=require('fs');
const s=fs.readFileSync('js/terrain/terrain-assets.js','utf8');
function ok(v,m){if(!v){console.error('FAIL:',m);process.exit(1)} console.log('PASS:',m)}
ok(s.includes('translate(-50%,-50%) scaleX(1.25)'), '房門維持 contain 並橫向拉寬 1.25 倍');
ok(s.includes('object-fit:contain!important'), '房門仍採完整 contain 顯示');
ok(s.includes('hotel-investigation-object.hotel-luggage b') && s.includes('transform:rotate(-8deg);transform-origin:50% 100%;'), '散落行李提把與箱體同角度旋轉');
