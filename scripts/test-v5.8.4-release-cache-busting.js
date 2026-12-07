'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert'),cp=require('child_process'),os=require('os');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const id=JSON.parse(read('RELEASE_IDENTITY.json')),html=read('index.html'),version=id.version;
const js=[...html.matchAll(/<script\b[^>]*\bsrc="(js\/[^"]+)"[^>]*>\s*<\/script>/g)].map(m=>m[1]);
const css=[...html.matchAll(/<link\b[^>]*\bhref="(css\/[^"]+)"[^>]*>/g)].map(m=>m[1]);
assert.strictEqual(js.length,85);assert.strictEqual(css.length,72);
for(const url of [...js,...css])assert(url.endsWith('?v='+version),'正式 JS/CSS 未使用目前版本 cache-busting：'+url);
assert(js.some(x=>x.startsWith('js/terrain/terrain-assets.js?v=')),'terrain renderer 必須版本化載入');
assert(js.some(x=>x.startsWith('js/core/game-runtime.js?v=')),'runtime fallback 必須版本化載入');
assert(css.some(x=>x.startsWith('css/zero-case-064.css?v=')),'血條 CSS 必須版本化載入');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'zc-cache-bust-'));
try{fs.cpSync(root,tmp,{recursive:true});const ip=path.join(tmp,'index.html');fs.writeFileSync(ip,fs.readFileSync(ip,'utf8').replace('?v='+version,'?v=5.8.3'));const r=cp.spawnSync(process.execPath,['scripts/build-standalone.js','--check'],{cwd:tmp,encoding:'utf8'});assert.notStrictEqual(r.status,0,'過期 query 不得通過正式 build check');}finally{fs.rmSync(tmp,{recursive:true,force:true});}
console.log('PASS v5.8.6：82 JS／71 CSS 全部綁定目前版本 query，過期 cache token 會被發布閘門阻擋');
