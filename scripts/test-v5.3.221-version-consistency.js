#!/usr/bin/env node
'use strict';
const assert=require('assert'),fs=require('fs'),os=require('os'),path=require('path'),cp=require('child_process');
const root=path.resolve(__dirname,'..'),checker=path.join(root,'scripts','check-version-consistency.js');
cp.execFileSync(process.execPath,[checker],{cwd:root,stdio:'pipe'});
const id=JSON.parse(fs.readFileSync(path.join(root,'RELEASE_IDENTITY.json'),'utf8'));
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'zc-version-gate-'));
try{
 for(const d of ['scripts','build','js/core','js/enemies'])fs.mkdirSync(path.join(tmp,d),{recursive:true});
 const parts=id.version.split('.');const build=`BUILD_VERSION_V${parts.join('_')}.txt`;const audit=fs.readdirSync(root).find(n=>n.startsWith(`UPDATE_AUDIT_V${parts.join('_')}_`)&&n.endsWith('.md'));
 for(const f of ['scripts/check-version-consistency.js','build/runtime-owners.json','build/standalone-modules.json','js/core/module-manifest.js','js/enemies/enemy-registry.js','RELEASE_IDENTITY.json',build,audit,'CURRENT_HANDOFF.md'])fs.copyFileSync(path.join(root,f),path.join(tmp,f));
 const hp=path.join(tmp,'CURRENT_HANDOFF.md'),h=fs.readFileSync(hp,'utf8');fs.writeFileSync(hp,h.replace(`目前版本：\`${'ZeroCase_v'+id.version}\``,`目前版本：\`ZeroCase_v0.0.0\``));
 const bad=cp.spawnSync(process.execPath,[path.join(tmp,'scripts/check-version-consistency.js')],{cwd:tmp,encoding:'utf8'});assert.notStrictEqual(bad.status,0);assert((bad.stderr||'').includes('CURRENT_HANDOFF.md'));
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
console.log('version consistency regression: PASS');
