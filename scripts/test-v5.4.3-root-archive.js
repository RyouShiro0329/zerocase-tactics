#!/usr/bin/env node
'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),crypto=require('crypto'),cp=require('child_process');
const root=path.resolve(__dirname,'..'),identity=JSON.parse(fs.readFileSync(path.join(root,'RELEASE_IDENTITY.json'),'utf8'));
const archive=path.join(root,'history');
const classes={build:/^BUILD_VERSION_/,audit:/^UPDATE_AUDIT_/,report:/_REPORT\.md$/,sha:/^SHA256/};
const rootFiles=fs.readdirSync(root,{withFileTypes:true}).filter(e=>e.isFile()).map(e=>e.name);
const version=identity.version,tag=version.replaceAll('.','_');
const current=[`BUILD_VERSION_V${tag}.txt`,`SHA256SUMS_v${version}.txt`,`SHA256SUMS_v${version}.txt.sha256`];
const audits=rootFiles.filter(n=>n.startsWith(`UPDATE_AUDIT_V${tag}_`)&&n.endsWith('.md'));
assert.strictEqual(audits.length,1,'目前版稽核須留在根目錄');
for(const name of [...current,...audits])assert(rootFiles.includes(name),`目前版檔案不在根目錄：${name}`);
for(const name of rootFiles){
 if(Object.values(classes).some(re=>re.test(name)))assert([...current,...audits].includes(name),`歷史檔仍在根目錄：${name}`);
}
const counts={};
for(const [group,pattern] of Object.entries(classes)){
 const dir=path.join(archive,group),entries=fs.readdirSync(dir,{withFileTypes:true});
 assert(entries.every(e=>e.isFile()&&pattern.test(e.name)),`${group} 歸檔混入其他類型`);
 counts[group]=entries.length;
}
assert(counts.build>=201&&counts.audit>=219&&counts.report>=10&&counts.sha>=408,'母檔的 838 個歷史檔必須全部保留');
const previous=identity.parent.version,oldList=`SHA256SUMS_v${previous}.txt`;
const check=fs.readFileSync(path.join(archive,'sha',oldList+'.sha256'),'utf8').trim();
assert(check.endsWith('  '+oldList),'上一版 SHA 校驗檔指向錯誤');
assert.strictEqual(check.split(/\s+/)[0],crypto.createHash('sha256').update(fs.readFileSync(path.join(archive,'sha',oldList))).digest('hex'),'上一版清單的原始位元組不符校驗');
cp.execFileSync(process.execPath,[path.join(root,'scripts/check-version-consistency.js')],{cwd:root,stdio:'pipe'});
console.log(`根目錄歸檔驗證通過：Build ${counts.build}、Audit ${counts.audit}、Report ${counts.report}、SHA ${counts.sha}`);
