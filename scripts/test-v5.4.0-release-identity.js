#!/usr/bin/env node
'use strict';
const assert=require('assert'),fs=require('fs'),cp=require('child_process'),path=require('path');
const root=path.resolve(__dirname,'..');
const id=JSON.parse(fs.readFileSync(path.join(root,'RELEASE_IDENTITY.json'),'utf8'));
assert.strictEqual(id.schema_version,1);assert.strictEqual(id.project,'ZeroCase');assert.strictEqual(id.version,'5.4.0');assert.strictEqual(id.build,372);
assert.strictEqual(id.timezone,'Asia/Taipei');assert(/^2026-09-28T\d{2}:\d{2}:\d{2}\+08:00$/.test(id.released_at));
assert.deepStrictEqual(id.parent,{version:'5.3.371',build:371,zip:'ZeroCase_v5.3.371.zip',sha256:'b91d181ae192eca3fcb0ee7692574e8e4157d328ea4a741c6418e2b096154f94',size_bytes:180077770});
assert.strictEqual(id.release.zip,'ZeroCase_v5.4.0.zip');assert.strictEqual(id.release.sha256_location,'external_delivery_manifest');assert(!('sha256' in id.release),'current ZIP SHA must not be embedded in identity');
cp.execFileSync(process.execPath,[path.join(root,'scripts/check-version-consistency.js')],{cwd:root,stdio:'pipe'});
console.log('v5.4.0 release identity regression: PASS');
