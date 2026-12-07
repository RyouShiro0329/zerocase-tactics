const zcExternal=require('./test-utils/external-source');
const fs=require('fs');const assert=(v,m)=>{if(!v)throw new Error(m)};
const reg=fs.readFileSync('js/weapons/weapon-registry.js','utf8'),rt=fs.readFileSync('js/core/game-runtime.js','utf8'),cin=fs.readFileSync('js/combat/cinematic-camera.js','utf8'),fal=fs.readFileSync('js/audio/fal-sfx.js','utf8'),mp5=fs.readFileSync('js/audio/mp5-sfx.js','utf8');
assert(reg.includes('burstIntervalMs:350'),'FAL registry cadence must be 350ms');
assert(rt.includes('weapon.combat.burstIntervalMs||350'),'fallback FAL cadence must be 350ms');assert(cin.includes('Number(firearm.combat.burstIntervalMs)||350'),'cinematic FAL cadence must be 350ms');
const fc=(fal.match(/casing:'([^']+)'/)||[])[1],mc=(mp5.match(/casing:'([^']+)'/)||[])[1];assert(fc&&fc!==mc,'FAL must use dedicated 7.62 casing SFX bytes');assert(zcExternal.mediaBuffer(fc).toString('ascii',0,4)==='RIFF','FAL casing must be WAV');
assert(rt.includes("playFalSfx('casing',.42"),'fallback FAL must schedule casing SFX');assert(cin.includes("playFalSfx('casing',.42"),'cinematic FAL must schedule casing SFX');
console.log('v5.3.359 FAL dedicated 7.62 casing + 350ms cadence regression OK');
