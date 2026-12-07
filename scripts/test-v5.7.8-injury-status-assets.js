const zcExternal=require('./test-utils/external-source');
const fs=require('fs'),assert=require('assert');
const status=fs.readFileSync('js/status/status-system-v1.js','utf8');
const terrain=fs.readFileSync('js/terrain/terrain-assets.js','utf8');
for(const [key,file] of [['headInjury','assets/status/head-injury.png'],['torsoInjury','assets/status/torso-injury.png']]){
  assert(fs.existsSync(file),file+' missing');
  const png=fs.readFileSync(file); assert(png.length>1000,file+' unexpectedly small');
  assert(status.includes(`${key}:'${file}'`)&&zcExternal.containsMedia(status,png),key+' runtime embedded asset missing');
  assert(status.includes(`statusIcon('${key}','${file}')`),key+' status definition not using dedicated asset');
  assert(terrain.includes('ZERO_CASE_STATUS?.renderCombat?.()'),key+' combat status owner render missing');
}
assert(status.includes("if(key==='headInjury')return Number(c.headInjuryTurns||0)"),'concussion combat status turn badge missing');
console.log('v5.8.0 injury status assets regression OK');
