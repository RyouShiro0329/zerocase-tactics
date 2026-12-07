const assert=require('assert'),fs=require('fs');
const region=fs.readFileSync('js/exploration/region-system.js','utf8');
assert(region.includes("if(c.kind==='investigation'){try{if(window.playLocalSfx)window.playLocalSfx('investigateRummage',.82)}catch(e){}"),'investigation connector must play rummage SFX at the actual connector execution path');
console.log('v5.3.266 investigation connector audio regression OK');
