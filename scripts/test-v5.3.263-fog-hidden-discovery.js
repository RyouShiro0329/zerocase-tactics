const fs=require('fs');
const src=fs.readFileSync('js/terrain/terrain-assets.js','utf8');
function assert(ok,msg){if(!ok){console.error('FAIL:',msg);process.exit(1);}}
assert(src.includes("seenNow=visionState!=='unseen'"),'connector rendering must track fog discovery state');
assert(src.includes("connector?.hidden&&seenNow&&nodeRecord"),'hidden connector discovery must require actual visibility');
assert(src.includes("connector?.hidden?'？？？'"),'discovered hidden connector must remain unidentified on map');
assert(src.includes("connector?.kind==='investigation'"),'investigation marker handling must remain');
console.log('PASS v5.3.282 fog-hidden discovery regression');
