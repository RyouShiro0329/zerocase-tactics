# 獨立程式碼審查

獨立唯讀審查：Critical 0、Important 0。
初次審查Minor 1：新測試未涵蓋自訂玩家位置、實際部分槍彈領取與跨格圖片切片。保存證據重跑時，正式測試已新增「槍彈部分領取與自訂玩家位置保留」與「床跨格顯示同一張完整圖片」，原Minor已獲補強。
實測：migration-boundaries.js通過200組316／408遷移與門開關組合；baseline-enemy-equivalence.js三樓層持久敵人紀錄保留、runtime重生與基準等價；svg-cells.js通過180個物件切片尺寸與方向；function-groups-and-reachability.js重跑18功能組通過，三樓層全部互動可接近。
程式部分可接受。PNG影像風格、透明度與像素尺寸未審查，依委派要求排除。
未修改正式專案或唯讀基準。僅新增專案外reviewer_evidence證據。
證據溯源：腳本從先前實際執行的here-doc命令逐字恢復；stdout／stderr檔為保存腳本後的真實重跑輸出，未將重跑輸出冒充先前未落盤的原始tool output。保存時正式測試已由16組變成18組，故兩次功能組數目不同。


主代理再次執行全部審查腳本，全部退出碼0。證據如下。

## baseline-enemy-equivalence.js

```javascript
const fs=require('fs'),vm=require('vm'),assert=require('assert');function load(dir){let random=Object.create(Math);random.random=()=>.5;const c={window:{S:{flags:{}},makeEnemy:(key,slot)=>({type:key,slot,hp:100,maxHp:100,faction:'zombie'})},console,Math:random};vm.createContext(c);vm.runInContext(fs.readFileSync(dir+'/js/exploration/region-system.js','utf8').replace('window.ZERO_CASE_REGIONS=','window.prep=prepareNode;window.ZERO_CASE_REGIONS='),c);c.window.ZERO_CASE_REGIONS.ensure().activeTheme='hotel';return c.window;}
for(const id of ['hotel_1f','hotel_2f','hotel_3f']){let b=load('/workspace/scratch/e9b85ecf3223/current_master_20261012'),n=load(process.cwd()),p=b.prep(id),rec=b.ZERO_CASE_REGIONS.ensure().nodes[id];rec.enemies.forEach((e,i)=>{e.hp=7+i;e.slot=180+i});n.ZERO_CASE_REGIONS.ensure().nodes[id]=JSON.parse(JSON.stringify(rec));let old=b.prep(id),updated=n.prep(id);assert.equal(JSON.stringify(old.enemies),JSON.stringify(updated.enemies));assert.equal(JSON.stringify(rec.enemies),JSON.stringify(n.ZERO_CASE_REGIONS.ensure().nodes[id].enemies));console.log('PASS baseline-equivalent runtime respawn and persisted enemies',id,JSON.stringify(updated.enemies));}

```

實際重跑輸出：

```text
PASS baseline-equivalent runtime respawn and persisted enemies hotel_1f [{"type":"infected","slot":244,"hp":100,"maxHp":100,"faction":"zombie"},{"type":"infected","slot":293,"hp":100,"maxHp":100,"faction":"zombie"},{"type":"infected","slot":336,"hp":100,"maxHp":100,"faction":"zombie"},{"type":"infected","slot":72,"hp":100,"maxHp":100,"faction":"zombie"},{"type":"infected","slot":109,"hp":100,"maxHp":100,"faction":"zombie"}]
PASS baseline-equivalent runtime respawn and persisted enemies hotel_2f [{"type":"infected","slot":188,"hp":100,"maxHp":100,"faction":"zombie"},{"type":"infected","slot":212,"hp":100,"maxHp":100,"faction":"zombie"}]
PASS baseline-equivalent runtime respawn and persisted enemies hotel_3f [{"type":"infected","slot":207,"hp":100,"maxHp":100,"faction":"zombie"},{"type":"infected","slot":177,"hp":100,"maxHp":100,"faction":"zombie"},{"type":"infected","slot":167,"hp":100,"maxHp":100,"faction":"zombie"},{"type":"infected","slot":357,"hp":100,"maxHp":100,"faction":"zombie"},{"type":"infected","slot":131,"hp":100,"maxHp":100,"faction":"zombie"}]

```

## function-groups-and-reachability.js

```javascript
const fs=require('fs'),vm=require('vm'),assert=require('assert');let s=fs.readFileSync('scripts/test-v5.10.11-hotel-ps1.js','utf8');s=s.slice(0,s.indexOf("test('PNG解碼"));vm.runInNewContext(s,{require,__dirname:process.cwd()+'/scripts',process,console});
const c={window:{S:{flags:{}},makeEnemy:(key,slot)=>({type:key,slot,hp:100,maxHp:100,faction:'zombie'})},console};vm.createContext(c);vm.runInContext(fs.readFileSync('js/exploration/region-system.js','utf8').replace('window.ZERO_CASE_REGIONS=','window.prep=prepareNode;window.ZERO_CASE_REGIONS='),c);const w=c.window,a=w.ZERO_CASE_REGIONS;a.ensure().activeTheme='hotel';let p=w.prep('hotel_3f'),r=a.ensure().nodes.hotel_3f;r.map.mapRevision=408;r.map.player=184;r.enemies=[{key:'infected',hp:7,maxHp:100,slot:183,faction:'zombie'}];console.log('ENEMY_REPRO',JSON.stringify({saved:r.enemies,returned:w.prep('hotel_3f').enemies,record:r.enemies}));
// Open every ordinary door and BFS every connector's adjacent cell.
for(const id of ['hotel_1f','hotel_2f','hotel_3f']){p=w.prep(id);for(const d of p.def.doors)p.map.walls.delete(d.slot);const m=p.map,seen=new Set([p.def.player]),q=[p.def.player];while(q.length){const s=q.shift(),x=(s-1)%m.cols,y=Math.floor((s-1)/m.cols);for(const n of [x>0?s-1:0,x<m.cols-1?s+1:0,y>0?s-m.cols:0,y<m.rows-1?s+m.cols:0])if(n&&!seen.has(n)&&!m.walls.has(n)&&!m.cover.has(n)){seen.add(n);q.push(n);}}const unreachable=p.def.connectors.filter(c=>!seen.has(c.slot)&&![c.slot-1,c.slot+1,c.slot-m.cols,c.slot+m.cols].some(s=>seen.has(s)));console.log('BFS',id,'accessible',seen.size,'inaccessible interaction',JSON.stringify(unreachable.map(c=>({slot:c.slot,id:c.id,label:c.label}))));}

```

實際重跑輸出：

```text
通過：hotel_1f全部新場景來源
通過：hotel_1f床與屍體比例
通過：hotel_1f正面櫃子辨識
通過：hotel_1f408舊門與完整進度保留
通過：hotel_2f全部新場景來源
通過：hotel_2f床與屍體比例
通過：hotel_2f正面櫃子辨識
通過：hotel_2f408舊門與完整進度保留
通過：hotel_3f全部新場景來源
通過：hotel_3f床與屍體比例
通過：hotel_3f正面櫃子辨識
通過：hotel_3f408舊門與完整進度保留
通過：三樓床占格不重疊
通過：屍體一格且槍彈領取ID不變
通過：正面家具不倒轉且等比例
通過：普通門開關圖與電子門隱藏條件
通過：槍彈部分領取與自訂玩家位置保留
通過：床跨格顯示同一張完整圖片
ENEMY_REPRO {"saved":[{"key":"infected","hp":7,"maxHp":100,"slot":183,"faction":"zombie"}],"returned":[{"type":"infected","slot":207,"hp":100,"maxHp":100,"faction":"zombie"}],"record":[{"key":"infected","hp":7,"maxHp":100,"slot":183,"faction":"zombie"}]}
BFS hotel_1f accessible 267 inaccessible interaction []
BFS hotel_2f accessible 214 inaccessible interaction []
BFS hotel_3f accessible 214 inaccessible interaction []

```

## migration-boundaries.js

```javascript
const fs=require('fs'),vm=require('vm'),assert=require('assert');function setup(){const c={window:{S:{flags:{}},makeEnemy:(key,slot)=>({type:key,slot,hp:10,faction:'zombie'})},console};vm.createContext(c);vm.runInContext(fs.readFileSync('js/exploration/region-system.js','utf8').replace('window.ZERO_CASE_REGIONS=','window.prep=prepareNode;window.ZERO_CASE_REGIONS='),c);c.window.ZERO_CASE_REGIONS.ensure().activeTheme='hotel';return c.window;}let count=0;for(let mask=0;mask<64;mask++){const w=setup(),api=w.ZERO_CASE_REGIONS,st=api.ensure(),def=api.nodeDef('hotel_3f');st.nodes.hotel_3f={map:{mapRevision:316,player:48,walls:[79,83,87,139,143,147].filter((s,i)=>mask&(1<<i)),cover:[],connectors:[]},enemies:[],investigated:{'202':false},investigationClaims:{'202':{'beretta92f':true}}};let p=w.prep('hotel_3f');def.doors.forEach((d,i)=>assert.equal(p.map.walls.has(d.slot),!!(mask&(1<<i))));const gun=def.connectors.find(c=>c.reward?.kind==='beretta92f_loaded');assert.deepEqual(st.nodes.hotel_3f.investigationClaims[gun.id],{'beretta92f':true});count++;}console.log('PASS legacy316 doors all64 and partial claims');
for(const id of ['hotel_1f','hotel_2f','hotel_3f']){const w=setup(),a=w.ZERO_CASE_REGIONS,p=w.prep(id),rec=a.ensure().nodes[id],def=p.def;for(let mask=0;mask<1<<def.doors.length;mask++){rec.map.mapRevision=408;rec.map.walls=p.map.walls?[...p.map.walls]:[];for(let i=0;i<def.doors.length;i++)rec.map.walls=rec.map.walls.filter(s=>s!==def.doors[i].slot);def.doors.forEach((d,i)=>{if(mask&(1<<i))rec.map.walls.push(d.slot)});rec.map.player=184;rec.investigationClaims={abc:{'beretta92f':true}};const next=w.prep(id);def.doors.forEach((d,i)=>assert.equal(next.map.walls.has(d.slot),!!(mask&(1<<i))));assert.equal(next.map.player,184);assert.deepEqual(rec.investigationClaims.abc,{'beretta92f':true});count++;}console.log('PASS408',id,'allDoorCombinations',1<<def.doors.length);}console.log('boundaryCases',count);

```

實際重跑輸出：

```text
PASS legacy316 doors all64 and partial claims
PASS408 hotel_1f allDoorCombinations 8
PASS408 hotel_2f allDoorCombinations 64
PASS408 hotel_3f allDoorCombinations 64
boundaryCases 200

```

## svg-cells.js

```javascript
const fs=require('fs'),vm=require('vm'),assert=require('assert');const c={window:{S:{flags:{}},makeEnemy:(key,slot)=>({type:key,slot,hp:10,faction:'zombie'})},hotelLabel:()=>'',console};vm.createContext(c);vm.runInContext(fs.readFileSync('js/exploration/region-system.js','utf8').replace('window.ZERO_CASE_REGIONS=','window.prep=prepareNode;window.ZERO_CASE_REGIONS='),c);c.window.ZERO_CASE_REGIONS.ensure().activeTheme='hotel';let src=fs.readFileSync('js/terrain/terrain-assets.js','utf8');vm.runInContext(src.slice(src.indexOf('function hotelPaintedTerrain('),src.indexOf('function renderTerrain(')),c);let cells=0;
for(const id of ['hotel_1f','hotel_2f','hotel_3f']){const p=c.window.prep(id);for(const o of p.map.hotelPainted.objects.filter(o=>!['enemy','spawn'].includes(o.kind))){const w=o.rotation%180?o.h:o.w,h=o.rotation%180?o.w:o.h;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const map={...p.map,hotelPainted:{...p.map.hotelPainted,objects:[o]},connectors:[]},html=c.hotelPaintedTerrain((o.y+y-1)*20+o.x+x,map);assert(html.includes(`viewBox="${x*40} ${y*40} 40 40"`),o.name);if(o.visualFacing==='front'){assert(html.includes(`width="${w*40}" height="${h*40}"`));assert(!html.includes('rotate('));}cells++;}}}console.log('PASS SVG front-facing dimensions and per-cell viewBox',cells);

```

實際重跑輸出：

```text
PASS SVG front-facing dimensions and per-cell viewBox 180

```
