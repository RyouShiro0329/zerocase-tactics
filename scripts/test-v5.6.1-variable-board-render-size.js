const zcExternal=require('./test-utils/external-source');
const fs=require('fs');
const terrain=zcExternal.readFile('js/terrain/terrain-assets.js','utf8');
const pan=zcExternal.readFile('js/combat/combat-map-pan.js','utf8');
const html=zcExternal.readFile('index.html','utf8');
let fail=[];
if(!/setProperty\(['"]width['"],\s*widthPct\+'%'\s*,\s*['"]important['"]\)/.test(terrain)) fail.push('terrain renderer does not force dynamic width over legacy !important CSS');
if(/grid\.style\.width=['"]300%['"]/.test(pan)) fail.push('combat-map-pan still forces 300%');
if(/grid\.clientWidth\/15/.test(pan)||/grid\.clientHeight\/15/.test(pan)) fail.push('combat-map-pan still assumes 15x15');
if(fail.length){console.error(fail.join('\n'));process.exit(1)}
console.log('PASS');
