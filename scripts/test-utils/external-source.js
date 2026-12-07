'use strict';
// 僅供靜態回歸讀取入口實際引用的依賴；不生成內嵌交付物、不攔截 runtime、不取代 HTTP 測試。
const fs=require('fs'),path=require('path');
const projectRoot=path.resolve(__dirname,'../..');
const canonicalUrl=url=>String(url||'').split(/[?#]/)[0];
function readDocument(file){const root=path.dirname(path.resolve(file));let html=fs.readFileSync(file,'utf8');
 html=html.replace(/<script\b([^>]*\bsrc="([^"]+)"[^>]*)>\s*<\/script>/g,(_,attrs,rel)=>'<script'+attrs+'>\n'+fs.readFileSync(path.join(root,canonicalUrl(rel)),'utf8')+'</script>');
 html=html.replace(/<link\b([^>]*\bhref="(css\/[^"]+)"[^>]*)>/g,(_,attrs,rel)=>{const canonicalRel=canonicalUrl(rel);const css=fs.readFileSync(path.join(root,canonicalRel),'utf8').replace(/url\((\s*["']?)([^\s"')]+)(["']?\s*)\)/g,(all,before,url,after)=>/^(?:data:|https?:|#)/.test(url)?all:'url('+before+path.posix.normalize(path.posix.join(path.posix.dirname(canonicalRel),url))+after+')');return '<style'+attrs.replace(/\s*rel="stylesheet"|\s*href="[^"]+"/g,'')+'>'+css+'</style>';});
 return html;
}
function readFile(file,options){return path.basename(String(file))==='index.html'&&(options==='utf8'||options==='utf-8')?readDocument(file):fs.readFileSync(file,options);}
function mediaBuffer(rel){if(!String(rel).startsWith('assets/'))throw Error('測試必須讀取正式外部資產：'+rel);return fs.readFileSync(path.join(projectRoot,rel));}
function mediaReferences(text){return [...text.matchAll(/["'](assets\/[^\s"']+\.(?:png|jpe?g|webp|wav|mp3|ogg))["']/g)].map(m=>({path:m[1],bytes:mediaBuffer(m[1])}));}
function containsMedia(text,bytes){return mediaReferences(text).some(m=>m.bytes.equals(bytes));}
function isImage(rel){const b=mediaBuffer(rel);return b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))||(b[0]===255&&b[1]===216&&b[b.length-2]===255&&b[b.length-1]===217);}
module.exports={readDocument,readFile,mediaBuffer,mediaReferences,containsMedia,isImage};
