#!/usr/bin/env node
'use strict';
const assert=require('assert'),fs=require('fs'),cp=require('child_process'),path=require('path');
const root=path.resolve(__dirname,'..'),handoff=path.join(root,'CURRENT_HANDOFF.md'),checker=path.join(root,'scripts/check-version-consistency.js');
const original=fs.readFileSync(handoff,'utf8');
function run(expectOk){const r=cp.spawnSync(process.execPath,[checker],{cwd:root,encoding:'utf8'});assert.strictEqual(r.status===0,expectOk,(r.stdout||'')+(r.stderr||''));}
try{
 run(true);
 fs.writeFileSync(handoff,original.replace('- Build：`'+JSON.parse(fs.readFileSync(path.join(root,'RELEASE_IDENTITY.json'),'utf8')).build+'`','- Build：`999`'));run(false);
 fs.writeFileSync(handoff,original.replace('上一版 ZIP SHA-256：`'+JSON.parse(fs.readFileSync(path.join(root,'RELEASE_IDENTITY.json'),'utf8')).parent.sha256+'`','上一版 ZIP SHA-256：`'+ '0'.repeat(64)+'`'));run(false);
}finally{fs.writeFileSync(handoff,original);}
run(true);
console.log('v5.8.0 release chain guard regression: PASS');
