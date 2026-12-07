const fs=require('fs');
const src=fs.readFileSync('js/exploration/region-system.js','utf8');
function ok(v,m){if(!v)throw new Error(m)}
ok(/function openingCameraTarget\(/.test(src),'region system must define opening camera target');
ok(/__zeroCaseTravelCamera/.test(src),'region opening must use travel camera');
ok(/recenterPlayer/.test(src),'region opening must return to centered player');
ok(/SW\.busy=true/.test(src),'region opening must lock input during cinematic');
ok(/connectors.*kind.*investigation|kind!=='investigation'/.test(src),'opening target must ignore investigation connectors');
console.log('PASS v5.3.261 region opening escape camera');
