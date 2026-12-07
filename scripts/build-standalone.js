#!/usr/bin/env node
'use strict';
// 保留舊接手命令檔名；v5.8.0 起只驗證正式 HTTP 專案，不再產生內嵌單檔。
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.resolve(__dirname,'..');
const read=rel=>fs.readFileSync(path.join(root,rel),'utf8');
const digest=b=>crypto.createHash('sha256').update(b).digest('hex');
const config=JSON.parse(read('build/standalone-modules.json'));
function localFile(rel){const full=path.resolve(root,rel);if(!full.startsWith(root+path.sep)||!fs.statSync(full).isFile())throw Error('正式檔案不存在或路徑超出專案：'+rel);return full;}
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{const p=path.join(dir,e.name);return e.isDirectory()?walk(p):[p];});}
function reference(url,base){if(/^(?:data:|https?:|#|blob:)/i.test(url))throw Error('正式入口不得使用內嵌或遠端資產：'+url);localFile(path.posix.normalize(path.posix.join(base,url.split(/[?#]/)[0])));}
if(config.buildMode!=='external-http')throw Error('正式建置模式必須為 external-http');
const html=read(config.entry);
const blocks=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
if(blocks.some(m=>m[2].trim()))throw Error('入口存在內嵌程式');
const version=String(config.version||'');
const canonicalUrl=url=>String(url||'').split(/[?#]/)[0];
const versionedUrl=url=>String(url||'').includes('?v='+version);
const actualUrls=blocks.map(m=>{if(/\b(?:async|defer)\b|type\s*=/.test(m[1]))throw Error('不得改變同步腳本載入方式');const src=m[1].match(/\bsrc="([^"]+)"/)?.[1];if(!src)throw Error('script 缺少正式外部路徑');return src;});
if(actualUrls.some(url=>!versionedUrl(url)))throw Error('所有正式 JS 必須帶目前版本 cache-busting query');
const actual=actualUrls.map(canonicalUrl);
if(actual.length!==config.modules.length||actual.some((p,i)=>p!==config.modules[i]))throw Error('外部模組順序與正式清單不一致');
if(new Set(actual).size!==actual.length)throw Error('模組路徑重複');
const excluded=(config.excludedModules||[]).map(e=>e.path),allJs=walk(path.join(root,'js')).filter(p=>p.endsWith('.js')).map(p=>path.relative(root,p).split(path.sep).join('/'));
for(const p of allJs)if(!actual.includes(p)&&!excluded.includes(p))throw Error('未列入正式清單的 JS：'+p);
for(const p of excluded){localFile(p);if(actual.includes(p))throw Error('排除模組被載入：'+p);}
for(const p of actual){localFile(p);const src=read(p);const library=config.thirdParty?.find(x=>x.path===p);if(library&&digest(fs.readFileSync(localFile(p)))!==library.sha256)throw Error('第三方引擎SHA不符：'+p);if(!library&&/data:(?:image|audio)\//.test(src))throw Error('正式模組仍內嵌媒體：'+p);for(const m of src.matchAll(/["'](assets\/[^"'\s]+\.(?:png|jpe?g|webp|svg|wav|mp3|ogg))["']/g))reference(m[1],'');}
if(/<style\b|data:(?:image|audio)\//i.test(html))throw Error('入口仍有內嵌樣式或媒體');
const styles=JSON.parse(read('build/external-styles.json')).styles;
const linkUrls=[...html.matchAll(/<link\b[^>]*\bhref="(css\/[^"]+)"[^>]*>/g)].map(m=>m[1]);
if(linkUrls.some(url=>!versionedUrl(url)))throw Error('所有正式 CSS 必須帶目前版本 cache-busting query');
const links=linkUrls.map(canonicalUrl);
if(links.length!==styles.length||links.some((p,i)=>p!==styles[i].path))throw Error('CSS 載入順序與正式清單不一致');
for(const s of styles){const full=localFile(s.path),bytes=fs.readFileSync(full);if(digest(bytes)!==s.sha256)throw Error('CSS SHA-256 不符：'+s.path);const css=bytes.toString('utf8');for(const m of css.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/g))reference(m[1],path.posix.dirname(s.path));}
const assets=JSON.parse(read('build/external-assets.json')).assets;
const usedPaths=new Set(),hashes=new Set();
for(const a of assets){if(usedPaths.has(a.path)||hashes.has(a.sha256))throw Error('資產清單重複');usedPaths.add(a.path);hashes.add(a.sha256);const b=fs.readFileSync(localFile(a.path));if(b.length!==a.size||digest(b)!==a.sha256)throw Error('資產大小或 SHA-256 不符：'+a.path);}
for(const m of html.matchAll(/\b(?:src|href)="([^"]+)"/g))reference(m[1],'');
console.log('通過：HTTP 入口、'+actual.length+' 個外部模組、'+styles.length+' 份樣式、'+assets.length+' 份原始媒體及相對路徑驗證。');
