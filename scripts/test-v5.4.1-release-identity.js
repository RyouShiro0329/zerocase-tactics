#!/usr/bin/env node
'use strict';
const assert=require('assert'),fs=require('fs'),cp=require('child_process'),path=require('path');
const root=path.resolve(__dirname,'..');
const id=JSON.parse(fs.readFileSync(path.join(root,'RELEASE_IDENTITY.json'),'utf8'));
assert.strictEqual(id.schema_version,1);assert.strictEqual(id.project,'ZeroCase');
assert(/^\d+\.\d+\.\d+$/.test(String(id.version)),'current release version must be semver');
assert(Number.isInteger(id.build)&&id.build>0,'current build must be a positive integer');
assert.strictEqual(id.timezone,'Asia/Taipei');assert(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+08:00$/.test(id.released_at));
assert(id.parent&&/^\d+\.\d+\.\d+$/.test(String(id.parent.version)),'parent version must be semver');
assert(Number.isInteger(id.parent.build)&&id.parent.build>0&&id.parent.build<id.build,'parent build must precede current build');
assert.strictEqual(id.parent.zip,`ZeroCase_v${id.parent.version}.zip`);assert(/^[0-9a-f]{64}$/.test(String(id.parent.sha256)),'parent SHA-256 must be present');assert(Number(id.parent.size_bytes)>0,'parent size must be present');
assert.strictEqual(id.release.zip,`ZeroCase_v${id.version}.zip`);assert.strictEqual(id.release.sha256_location,'final_delivery_report');assert(!('sha256' in id.release),'current ZIP SHA must not be embedded in identity');
const buildFiles=fs.readdirSync(root).filter(n=>/^BUILD_VERSION_V\d+_\d+_\d+\.txt$/.test(n));
const expectedBuildFile=`BUILD_VERSION_V${String(id.version).replace(/\./g,'_')}.txt`;assert(buildFiles.includes(expectedBuildFile),`missing current build file ${expectedBuildFile}`);
const buildText=fs.readFileSync(path.join(root,expectedBuildFile),'utf8');assert(buildText.includes(String(id.version))&&buildText.includes(String(id.build)),'current build file must match RELEASE_IDENTITY');
cp.execFileSync(process.execPath,[path.join(root,'scripts/check-version-consistency.js')],{cwd:root,stdio:'pipe'});
console.log('release identity invariant regression: PASS');
