const zcExternal=require('./test-utils/external-source');
const fs=require('fs'),assert=require('assert'),vm=require('vm'),zlib=require('zlib');
const ids=['gunpowder','metal_parts','chemicals','cloth','electronics','fuel'];
function inspectPng(buf,id){
 assert.equal(buf.subarray(0,8).toString('hex'),'89504e470d0a1a0a',id+' 必須是 PNG');
 let pos=8,data=[],width,height,depth,type;
 while(pos<buf.length){const n=buf.readUInt32BE(pos),kind=buf.toString('ascii',pos+4,pos+8),chunk=buf.subarray(pos+8,pos+8+n);if(kind==='IHDR'){width=chunk.readUInt32BE(0);height=chunk.readUInt32BE(4);depth=chunk[8];type=chunk[9];}if(kind==='IDAT')data.push(chunk);pos+=12+n;if(kind==='IEND')break;}
 assert.equal(depth,8);assert.equal(type,6,id+' 必須是真正 RGBA PNG');const raw=zlib.inflateSync(Buffer.concat(data));const stride=width*4,rows=[];let prev=Buffer.alloc(stride),o=0,visible=0,transparent=0;
 for(let y=0;y<height;y++){let filter=raw[o++],row=Buffer.from(raw.subarray(o,o+stride));o+=stride;for(let i=0;i<stride;i++){const a=i>=4?row[i-4]:0,b=prev[i],c=i>=4?prev[i-4]:0;let p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c),pr=pa<=pb&&pa<=pc?a:pb<=pc?b:c;row[i]=(row[i]+[0,a,b,(a+b)>>1,pr][filter])&255;}for(let i=3;i<stride;i+=4){visible+=row[i]>0;transparent+=row[i]===0;}if(y===0||y===height-1)rows.push(row);prev=row;}
 assert(visible>10000&&transparent>10000,id+' 必須同時有主體與透明背景');assert.equal(rows[0][3],0,id+' 左上角需透明');assert.equal(rows[0][stride-1],0,id+' 右上角需透明');assert.equal(rows[1][3],0,id+' 左下角需透明');assert.equal(rows[1][stride-1],0,id+' 右下角需透明');return {width,height};
}
const ctx={window:{ZERO_CASE_AMMO_VISUAL_ASSETS:{},ZERO_CASE_WEAPON_VISUAL_ASSETS:{}},console};vm.createContext(ctx);
for(const f of ['js/inventory/item-assets-v2.js','js/items/item-registry.js'])vm.runInContext(zcExternal.readFile(f,'utf8'),ctx,{filename:f});
const registry=ctx.window.ZERO_CASE_ITEM_REGISTRY;
for(const id of ids){
 const bytes=zcExternal.readFile(`assets/materials/${id}.png`);inspectPng(bytes,id);
 const item=registry.get(id);assert(item&&item.category==='material'&&item.materialId===id&&item.assetKey===id,`${id} 必須透過既有物品投影取圖`);
 const src=registry.iconSource(id,{itemAssets:ctx.window.ZERO_CASE_ITEM_ASSETS});assert(src&&src.includes(`assets/materials/${id}.png`),id+' 模組素材路徑錯誤');
 const state={materials:{[id]:2}};assert.equal(registry.count(state,id),2);assert(registry.inventoryIds().includes(id));
}
const html=zcExternal.readFile('index.html','utf8');
for(const id of ids){const rel=`assets/materials/${id}.png`;assert(html.includes(`${id}:'${rel}'`),`${id} 外部引用遺失`);assert(zcExternal.containsMedia(html,zcExternal.mediaBuffer(rel)),`${id} 外部素材位元組未同步`);}
console.log('六種材料真透明 PNG、物品投影、既有計數與 standalone 同步：通過');
