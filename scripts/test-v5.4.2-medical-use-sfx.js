#!/usr/bin/env node
const zcExternal=require('./test-utils/external-source');
'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p));
const local=read('js/audio/local-sfx-registry.js').toString('utf8'),runtime=read('js/core/game-runtime.js').toString('utf8'),status=read('js/status/status-system-v1.js').toString('utf8');
for(const [kind,file] of [['heal','assets/audio/medical/heal-use.wav'],['bottleMedicine','assets/audio/medical/bottle-medicine-use.wav']]){
 const m=local.match(new RegExp(kind+': "(assets/[^"]+)"'));assert(m,kind+' embedded WAV missing');assert(read(file).equals(zcExternal.mediaBuffer(m[1])),kind+' embedded WAV bytes differ from source asset');
}
assert(runtime.includes("window.playMedicalUseSfx?.('heal');(S.combat?clog:log)"),'heal SFX must follow successful HP/resource mutation and route to active event log');
assert(runtime.includes("S.painkillerTurns=3;window.playMedicalUseSfx?.('bottleMedicine');"),'painkiller bottle SFX missing');
assert(status.includes("if(type==='antibiotic')window.playMedicalUseSfx?.('bottleMedicine');"),'antibiotic bottle SFX missing');
assert(status.includes("if(def.id==='bandage')window.playMedicalUseSfx?.('heal');"),'繃帶成功止血須播放補血音效並支援堆疊token');assert(status.includes("if(def.id==='splint')window.playMedicalUseSfx?.('heal');"),'夾板成功處置須播放補血音效並支援堆疊token');
console.log('v5.4.2 medical use SFX regression: PASS');
