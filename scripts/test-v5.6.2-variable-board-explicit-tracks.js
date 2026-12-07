const zcExternal=require('./test-utils/external-source');
const fs=require('fs');
const terrain=zcExternal.readFile('js/terrain/terrain-assets.js','utf8');
const pan=zcExternal.readFile('js/combat/combat-map-pan.js','utf8');
const html=zcExternal.readFile('index.html','utf8');
let fail=[];
for(const [name,src] of [['terrain',terrain],['pan',pan]]){
  if(!/setProperty\(['"]grid-template-columns['"],\s*['"]repeat\(['"]\+d\.cols\+['"],minmax\(0,1fr\)\)['"],\s*['"]important['"]\)/.test(src)) fail.push(name+' does not force dynamic explicit column tracks over legacy !important CSS');
  if(!/setProperty\(['"]grid-template-rows['"],\s*['"]repeat\(['"]\+d\.rows\+['"],minmax\(0,1fr\)\)['"],\s*['"]important['"]\)/.test(src)) fail.push(name+' does not force dynamic explicit row tracks over legacy !important CSS');
  if(/\.gridTemplateColumns\s*=/.test(src)||/\.gridTemplateRows\s*=/.test(src)) fail.push(name+' still assigns non-important dynamic tracks');
}
if(!/grid-template-rows:repeat\(15,minmax\(0,1fr\)\)!important/.test(html)) fail.push('fixture no longer proves legacy !important row rule exists');
if(fail.length){console.error(fail.join('\n'));process.exit(1)}
console.log('PASS');
