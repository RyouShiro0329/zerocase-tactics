'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert'),crypto=require('crypto'),cp=require('child_process'),os=require('os');
const root=path.resolve(process.argv.find(a=>a.startsWith('--root='))?.slice(7)||path.join(__dirname,'..'));
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const html=read('index.html');
assert([...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].every(m=>!m[1].trim()),'正式入口不得保留內嵌程式');
assert(!/<style\b/i.test(html),'正式入口不得保留內嵌靜態樣式');
assert(!/data:(?:image|audio)\//.test(html),'正式入口不得保留內嵌媒體');
assert(Buffer.byteLength(html)<150000,'入口必須為輕量 HTML');
const modules=JSON.parse(read('build/standalone-modules.json'));
assert.strictEqual(modules.buildMode,'external-http');
const canonicalUrl=url=>String(url||'').split(/[?#]/)[0];
const scriptsRaw=[...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*>\s*<\/script>/g)].map(m=>m[1]);
assert(scriptsRaw.every(url=>url.includes('?v='+modules.version)),'所有正式 JS 必須帶目前版本 cache-busting query');
const scripts=scriptsRaw.map(canonicalUrl);
assert.deepStrictEqual(scripts,modules.modules,'HTTP 入口必須依正式模組順序同步載入');
assert(!/<script\b[^>]*\b(?:async|defer|type="module")\b/.test(html),'不得改變同步初始化順序');
const styles=JSON.parse(read('build/external-styles.json'));
const linksRaw=[...html.matchAll(/<link\b[^>]*\bhref="(css\/[^"]+)"[^>]*>/g)].map(m=>m[1]);
assert(linksRaw.every(url=>url.includes('?v='+modules.version)),'所有正式 CSS 必須帶目前版本 cache-busting query');
const links=linksRaw.map(canonicalUrl);
assert.deepStrictEqual(links,styles.styles.map(s=>s.path),'CSS cascade 順序不得變動');
assert.strictEqual(styles.styles.length,72);
const assets=JSON.parse(read('build/external-assets.json'));
assert(assets.assets.length>=182,'非地圖原始媒體不得漏失');const original=JSON.parse(read('docs/hotel-map/original-assets.json'));const removed=new Set(JSON.parse(read('docs/terrain-stage1-development/whitelist.json')).delete);for(const a of original.filter(a=>!removed.has(a.path)))assert(assets.assets.some(x=>x.path===a.path&&x.sha256===a.sha256),'原有素材必須原樣保留：'+a.path);
for(const a of assets.assets){const b=fs.readFileSync(path.join(root,a.path));assert.strictEqual(b.length,a.size);assert.strictEqual(crypto.createHash('sha256').update(b).digest('hex'),a.sha256);assert(a.sources.length>0);if(a.mime==='image/jpeg'){assert.strictEqual(b[0],255);assert.strictEqual(b[1],216);assert(a.path.endsWith('.jpg')||a.path.endsWith('.jpeg'));}if(a.mime==='image/png'){assert(b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])));assert(a.path.endsWith('.png'));}if(a.preserved_original_file)assert(b.equals(fs.readFileSync(path.join(root,a.preserved_original_file))),'修正副檔名不得改變媒體位元組');}
for(const p of modules.modules.filter(p=>!modules.thirdParty.some(v=>v.path===p)))assert(!/data:(?:image|audio)\//.test(read(p)),p+' 不得保留內嵌媒體');
const check=dir=>cp.spawnSync(process.execPath,['scripts/build-standalone.js','--check'],{cwd:dir,encoding:'utf8'});
let result=check(root);assert.strictEqual(result.status,0,result.stdout+result.stderr);
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'zerocase-http-test-'));
try{
 for(const name of ['index.html','build','js','css','assets','scripts/build-standalone.js']){const dest=path.join(tmp,name);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.cpSync(path.join(root,name),dest,{recursive:true});}
 const asset=path.join(tmp,assets.assets[0].path),bytes=fs.readFileSync(asset);
 fs.unlinkSync(asset);assert.notStrictEqual(check(tmp).status,0,'資產漏檔必須阻擋');fs.writeFileSync(asset,bytes);
 const broken=Buffer.from(bytes);broken[broken.length-1]^=1;fs.writeFileSync(asset,broken);assert.notStrictEqual(check(tmp).status,0,'資產內容不符必須阻擋');fs.writeFileSync(asset,bytes);
 const original=fs.readFileSync(path.join(tmp,'index.html'),'utf8');
 const first=scriptsRaw[0],second=scriptsRaw[1];fs.writeFileSync(path.join(tmp,'index.html'),original.replace('src="'+first+'"','src="__TEMP_MODULE__"').replace('src="'+second+'"','src="'+first+'"').replace('src="__TEMP_MODULE__"','src="'+second+'"'));assert.notStrictEqual(check(tmp).status,0,'模組順序錯誤必須阻擋');
 fs.writeFileSync(path.join(tmp,'index.html'),original.replace(linksRaw[0],'css/不存在.css?v='+modules.version));assert.notStrictEqual(check(tmp).status,0,'樣式路徑錯誤必須阻擋');
 fs.writeFileSync(path.join(tmp,'index.html'),original.replace('?v='+modules.version,'?v=0.0.0'));assert.notStrictEqual(check(tmp).status,0,'過期 cache-busting 版本必須阻擋');
 fs.writeFileSync(path.join(tmp,'index.html'),original);
 const css=path.join(tmp,links[0]);fs.appendFileSync(css,"\n.x{background:url('../assets/不存在.png')}");assert.notStrictEqual(check(tmp).status,0,'CSS 路徑錯誤必須阻擋');
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
console.log('通過：外部入口、82 模組、71 樣式、'+assets.assets.length+' 份媒體與漏檔／損毀／順序／路徑負向驗證。');
