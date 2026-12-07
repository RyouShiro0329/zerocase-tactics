#!/usr/bin/env node
'use strict';
const assert=require('assert'),fs=require('fs'),cp=require('child_process'),path=require('path');
const root=path.resolve(__dirname,'..');
const handoff=path.join(root,'CURRENT_HANDOFF.md');
const checker=path.join(root,'scripts/check-version-consistency.js');
const original=fs.readFileSync(handoff,'utf8');
function run(expectOk){const r=cp.spawnSync(process.execPath,[checker],{cwd:root,encoding:'utf8'});assert.strictEqual(r.status===0,expectOk,(r.stdout||'')+(r.stderr||''));}
try{
  run(true);
  // Historical inline/code text may mention the heading token, but it is not a heading.
  fs.writeFileSync(handoff,'歷史說明：解析 `## 正式基準` 字串不得被視為正式 heading。\n'+original);run(true);
  // A second real heading must be rejected.
  fs.writeFileSync(handoff,'## 正式基準\n- 測試用重複 heading\n\n'+original);run(false);
  // Corrupt the one real baseline while leaving historical text intact; checker must reject it.
  fs.writeFileSync(handoff,original.replace('- Build：`'+JSON.parse(fs.readFileSync(path.join(root,'RELEASE_IDENTITY.json'),'utf8')).build+'`','- Build：`999`'));run(false);
}finally{fs.writeFileSync(handoff,original);}
run(true);
console.log('v5.8.0 handoff baseline guard: PASS');
