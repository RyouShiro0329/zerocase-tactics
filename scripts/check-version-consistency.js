#!/usr/bin/env node
'use strict';
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),release=process.argv.includes('--release');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const fail=msg=>{console.error('Version consistency FAILED: '+msg);process.exit(1);};
const identityPath=path.join(root,'RELEASE_IDENTITY.json');
if(!fs.existsSync(identityPath))fail('找不到 RELEASE_IDENTITY.json');
let id;try{id=JSON.parse(fs.readFileSync(identityPath,'utf8'));}catch(e){fail('RELEASE_IDENTITY.json 不是有效 JSON');}
if(id.schema_version!==1||id.project!=='ZeroCase')fail('RELEASE_IDENTITY identity/schema 無效');
const semver=/^\d+\.\d+\.\d+$/;if(!semver.test(id.version))fail(`RELEASE_IDENTITY version 無效: ${id.version}`);
if(!Number.isInteger(id.build)||id.build<1)fail(`RELEASE_IDENTITY build 無效: ${id.build}`);
if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/.test(id.released_at||''))fail('RELEASE_IDENTITY released_at 必須為含時區 ISO 8601 秒級時間');
if(id.timezone!=='Asia/Taipei')fail(`RELEASE_IDENTITY timezone=${id.timezone}`);
if(!id.parent||!semver.test(id.parent.version||'')||!Number.isInteger(id.parent.build)||id.parent.build>=id.build)fail('RELEASE_IDENTITY parent version/build 無效');
if(id.parent.zip!==`ZeroCase_v${id.parent.version}.zip`)fail('RELEASE_IDENTITY parent ZIP 與 parent version 不一致');
if(!/^[0-9a-f]{64}$/.test(id.parent.sha256||''))fail('RELEASE_IDENTITY parent SHA-256 無效');
if(id.release?.zip!==`ZeroCase_v${id.version}.zip`)fail('RELEASE_IDENTITY release ZIP 與 current version 不一致');
if(id.release?.sha256_location!=='final_delivery_report')fail('release ZIP SHA 必須於最終交付回報計算，不得寫回自身 ZIP');
const version=id.version,zero=`ZeroCase_v${version}`,parts=version.split('.');
const buildFile=`BUILD_VERSION_V${parts[0]}_${parts[1]}_${parts[2]}.txt`;
if(!fs.existsSync(path.join(root,buildFile)))fail(`找不到 ${buildFile}`);
const build=read(buildFile);if(!build.startsWith(zero+'\n'))fail(`${buildFile} 內容不是 ${zero}`);
if(!build.includes(`Build: ${id.build}`))fail(`${buildFile} Build 不等於 ${id.build}`);
const handoff=read('CURRENT_HANDOFF.md');
const baselineHeadings=[...handoff.matchAll(/^## 正式基準[ \t]*$/gm)];
if(baselineHeadings.length!==1)fail(`CURRENT_HANDOFF.md 正式基準 heading 數量應為 1，實際 ${baselineHeadings.length}`);
const baselineStart=baselineHeadings[0].index+baselineHeadings[0][0].length;
const baselineTail=handoff.slice(baselineStart).replace(/^\r?\n/,'');
const nextHeading=baselineTail.search(/^## /m);
const baseline=nextHeading>=0?baselineTail.slice(0,nextHeading):baselineTail;
const need=(text,msg)=>{if(!baseline.includes(text))fail(msg);};
need(`目前版本：\`${zero}\``,'CURRENT_HANDOFF.md 正式基準版本不同步');
need(`Build：\`${id.build}\``,'CURRENT_HANDOFF.md 正式基準 Build 不同步');
need(`上一版完整檢查點／本次母檔：\`${id.parent.zip}\``,'CURRENT_HANDOFF.md 正式基準 Parent ZIP 不同步');
need(`上一版 Version／Build：\`${id.parent.version} / ${id.parent.build}\``,'CURRENT_HANDOFF.md 正式基準 Parent Version/Build 不同步');
need(`上一版 ZIP SHA-256：\`${id.parent.sha256}\``,'CURRENT_HANDOFF.md 正式基準 Parent SHA 不同步');
need(`上一版 ZIP 大小：\`${id.parent.size_bytes}\` bytes`,'CURRENT_HANDOFF.md 正式基準 Parent size 不同步');
need(`正式完整 ZIP：\`${zero}.zip\``,'CURRENT_HANDOFF.md 正式 ZIP 不同步');
const completeness=baseline.match(/^- 完整性驗證：`([^`]+)`/m);if(!completeness)fail('CURRENT_HANDOFF.md 缺少完整性驗證命令');
for(const suffix of ['.txt.sha256','.txt'])if(!completeness[1].includes(`SHA256SUMS_v${version}${suffix}`))fail('CURRENT_HANDOFF.md SHA-256 驗證命令版本不同步：完整性驗證');
const preflight=handoff.match(/## 接手前必做([\s\S]*?)(?=\n## |$)/);if(!preflight)fail('CURRENT_HANDOFF.md 缺少接手前必做區段');
if(!preflight[1].includes(`SHA256SUMS_v${version}.txt.sha256`))fail('CURRENT_HANDOFF.md 接手前必做 SHA-256 版本不同步');
const targetArg=process.argv.find(x=>x.startsWith('--target-zip='));if(targetArg&&targetArg.slice(13)!==`${zero}.zip`)fail(`目標 ZIP 檔名不同步: ${targetArg.slice(13)}`);
for(const f of ['build/runtime-owners.json','build/standalone-modules.json']){const j=JSON.parse(read(f));if(j.version!==version)fail(`${f} version=${j.version}`);}
if(!read('js/core/module-manifest.js').includes(`version:'${version}'`))fail('module manifest 版本不同步');
if(!read('js/enemies/enemy-registry.js').includes(`version:'${version}'`))fail('Enemy Registry 版本不同步');
const auditPrefix=`UPDATE_AUDIT_V${parts[0]}_${parts[1]}_${parts[2]}_`;
const audits=fs.readdirSync(root).filter(n=>n.startsWith(auditPrefix)&&n.endsWith('.md'));if(audits.length!==1)fail(`v${version} 更新稽核報告數量應為 1，實際 ${audits.length}`);
const rootFiles=fs.readdirSync(root,{withFileTypes:true}).filter(e=>e.isFile()).map(e=>e.name);
for(const name of rootFiles){
 if(/^BUILD_VERSION_|^UPDATE_AUDIT_|^SHA256SUMS_/.test(name)&&![buildFile,audits[0],`SHA256SUMS_v${version}.txt`,`SHA256SUMS_v${version}.txt.sha256`].includes(name))fail(`歷史發布檔仍留在根目錄: ${name}`);
 if(/_REPORT\.md$/.test(name)||/^SHA256_(?:STANDALONE|STATUS|V)/.test(name))fail(`歷史報告或 SHA 仍留在根目錄: ${name}`);
}
if(release){const list=`SHA256SUMS_v${version}.txt`,check=list+'.sha256';if(!fs.existsSync(path.join(root,list))||!fs.existsSync(path.join(root,check)))fail('發布模式缺少最新版 SHA-256 清單或校驗檔');const checkText=read(check).trim();if(!checkText.endsWith('  '+list))fail('SHA-256 校驗檔目標版本不同步');}
const archiveArg=process.argv.find(x=>x.startsWith('--archive='));
if(archiveArg){
 const archive=path.resolve(archiveArg.slice(10));
 if(path.basename(archive)!==`${zero}.zip`)fail('實際 ZIP 檔名不同步');
 const checked=require('child_process').spawnSync('python3',['-B',path.join(root,'scripts/check-release-zip.py'),archive],{encoding:'utf8'});
 if(checked.error||checked.status!==0)fail('實際 ZIP 編碼／完整性驗證失敗：'+(checked.stdout||'')+(checked.stderr||checked.error||''));
}
console.log(`Version consistency OK: ${zero} / Build ${id.build}${release?' (release gate)':''}`);
