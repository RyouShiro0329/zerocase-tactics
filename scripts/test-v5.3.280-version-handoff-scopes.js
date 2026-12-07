#!/usr/bin/env node
'use strict';
const assert=require('assert'),cp=require('child_process'),fs=require('fs'),os=require('os'),path=require('path');
const root=path.resolve(__dirname,'..'),id=JSON.parse(fs.readFileSync(path.join(root,'RELEASE_IDENTITY.json'),'utf8')),version=id.version;
const parts=version.split('.'),build=`BUILD_VERSION_V${parts.join('_')}.txt`,audit=fs.readdirSync(root).find(n=>n.startsWith(`UPDATE_AUDIT_V${parts.join('_')}_`)&&n.endsWith('.md'));
assert(audit,`test fixture requires one v${version} audit`);
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'zc-handoff-scope-gate-'));
try{
 for(const d of ['scripts','build','js/core','js/enemies'])fs.mkdirSync(path.join(tmp,d),{recursive:true});
 for(const f of ['scripts/check-version-consistency.js','build/runtime-owners.json','build/standalone-modules.json','js/core/module-manifest.js','js/enemies/enemy-registry.js','RELEASE_IDENTITY.json',build,audit,'CURRENT_HANDOFF.md'])fs.copyFileSync(path.join(root,f),path.join(tmp,f));
 const checker=path.join(tmp,'scripts','check-version-consistency.js'),hp=path.join(tmp,'CURRENT_HANDOFF.md');cp.execFileSync(process.execPath,[checker],{cwd:tmp,stdio:'pipe'});
 const h=fs.readFileSync(hp,'utf8'),m=h.match(/^- 完整性驗證：`([^`]+)`/m);assert(m);const mutated=m[1].replaceAll(version,id.parent.version);assert.notStrictEqual(mutated,m[1]);fs.writeFileSync(hp,h.replace(m[0],`- 完整性驗證：\`${mutated}\``));
 const bad=cp.spawnSync(process.execPath,[checker],{cwd:tmp,encoding:'utf8'});assert.notStrictEqual(bad.status,0);assert((bad.stderr||'').includes('完整性驗證'));
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
console.log(`v${version} handoff scoped version consistency regression: PASS`);
