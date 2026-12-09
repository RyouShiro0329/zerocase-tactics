#!/usr/bin/env node
/* ZeroCase — 街區 50×50 地圖產生器。
   產生 js/exploration/street-layout-data.js，格式和旅館樓層相同（tiles＋objects，座標從 1 開始），
   另外多兩個只給繪圖用的陣列：styles（每格屬於哪種建築）與 decos（路面標線、牆面窗戶等）。
   規則（牆、掩體、調查、敵人、出入口）完全沿用 region-system.js 的 buildHotelMap。
   用法：node scripts/street/build-street-layout.cjs */
'use strict';
const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');
const TX=JSON.parse(fs.readFileSync(path.join(__dirname,'street-texts.json'),'utf8'));
const W=50,H=50;
const tiles=new Array(W*H).fill('grass'),styles=new Array(W*H).fill(''),decos=new Array(W*H).fill('');
const objects=[];let oid=0;
const inb=(x,y)=>x>=0&&y>=0&&x<W&&y<H,I=(x,y)=>y*W+x;
const set=(x,y,t)=>{if(inb(x,y))tiles[I(x,y)]=t;};
const fill=(x0,y0,w,h,t)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)set(x,y,t);};
const occupied=new Set();
// 物件（內部座標從 0 開始，輸出時 +1）
function obj(kind,x,y,w,h,name,o={}){
 const rec={id:'district_street-物件-'+String(++oid).padStart(3,'0'),kind,name:name||'',x:x+1,y:y+1,w,h,rotation:0,
  blocksMove:o.move!==false,blocksLOS:!!o.los,state:o.state||'',locked:!!o.locked,condition:'',targetFloor:o.to||'',targetObject:'',
  arrivalX:o.ax!=null?o.ax+1:null,arrivalY:o.ay!=null?o.ay+1:null,
  interaction:o.text?{id:'調查-街區-'+(o.iid||oid),text:o.text,once:true,rewards:o.rewards||[],materialSource:'',enabled:true}:{id:'',text:'',once:true,rewards:[],materialSource:''},
  enemyId:o.enemy||'',initialState:'default'};
 if(o.variant)rec.variant=o.variant;
 if(o.cover===false)rec.noCover=true;
 objects.push(rec);
 if(rec.blocksMove||rec.blocksLOS)for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)occupied.add(I(i,j));
 return rec;}
// 建築：整塊都是牆（看得到屋頂，最南一排是看得到的牆面）
const BLDS=[];
function bld(x0,y0,w,h,st,o={}){BLDS.push({x0,y0,w,h,st,...o});for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++){set(x,y,'wall');styles[I(x,y)]=st;}}
// 室內：外牆＋地板（室內牆用 st+':in' 標記，繪圖時畫成旅館那種牆面）
function room(x0,y0,w,h,st,floor){for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++){const edge=x===x0||x===x0+w-1||y===y0||y===y0+h-1;set(x,y,edge?'wall':floor);styles[I(x,y)]=st+':in';}}
function door(x,y,name,variant,state='closed'){set(x,y,variant==='shutter'||variant==='auto'?'tile':tiles[I(x,y)]==='wall'?'tile':tiles[I(x,y)]);
 obj('door',x,y,1,1,name,{variant,state,move:state!=='open',los:state!=='open'});}
const spot=(k,x,y,rewards,extra='')=>obj('investigation',x,y,1,1,TX[k].n,{move:false,iid:k,text:TX[k].t+(extra?'\n\n'+extra:''),rewards:rewards||[]});

/* ---------- 道路與人行道 ---------- */
const ROADS=[[0,4,W,4],[37,4,4,46],[0,30,36,3],[14,34,2,16]];
for(const[x,y,w,h]of ROADS)fill(x-1,y-1,w+2,h+2,'walk');
for(const r of ROADS)fill(...r,'road');
fill(17,45,19,2,'road');fill(36,0,6,3,'lot');fill(0,9,11,7,'grass');
// 路面標線
for(let x=0;x<W;x++){if(tiles[I(x,6)]==='road'&&!(x>=37&&x<=40))decos[I(x,6)]='cl-h';if(tiles[I(x,31)]==='road'&&x<21)decos[I(x,31)]='cl-hm';}
for(let y=9;y<50;y++)if(tiles[I(38,y)]==='road'&&!(y>=30&&y<=32))decos[I(38,y)]='cl-v';
const zebra=(x0,y0,w,h,d)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)decos[I(x,y)]='zb-'+d;};
zebra(13,30,1,3,'v');zebra(37,3,4,1,'h');zebra(37,8,4,1,'h');zebra(36,4,1,4,'v');zebra(41,4,1,4,'v');zebra(37,33,4,1,'h');
for(let x=21;x<36;x++)decos[I(x,31)]='median';
for(let y=40;y<45;y++)for(let x=22;x<36;x++)if(x%3===0&&y!==42)decos[I(x,y)]='stall';

/* ---------- 建築 ---------- */
bld(0,0,12,3,'conc');bld(13,0,10,3,'brick');bld(24,0,11,3,'conc');bld(36,0,6,2,'fire',{sign:'FIRE STATION'});bld(43,0,7,3,'conc');
bld(11,9,6,6,'conc');bld(18,9,7,3,'brick');bld(26,9,10,3,'police',{sign:'POLICE'});
bld(0,16,1,13,'conc');bld(1,16,17,13,'hotel',{sign:'HOTEL'});
fill(18,25,6,1,'alley');fill(18,26,6,3,'walk');fill(24,12,1,17,'alley');
bld(18,13,6,5,'brick');room(18,18,6,7,'brick','tile');
bld(25,12,6,9,'brick',{tank:1});room(25,21,6,8,'brick','wood');
bld(31,12,5,17,'brick',{esc:1});
bld(0,34,5,6,'shop');bld(5,34,3,6,'shop');room(8,34,5,5,'shop','tile');bld(17,34,4,6,'shop');
room(22,34,10,6,'store','tile');for(let y=35;y<39;y++){set(28,y,'wall');styles[I(28,y)]='store:in';}for(let x=29;x<31;x++){set(x,36,'wall');styles[I(x,36)]='store:in';}
fill(32,34,4,4,'lot');fill(22,40,14,5,'lot');
bld(17,40,4,4,'conc');bld(0,40,13,10,'conc');bld(17,47,19,3,'conc');
fill(42,9,8,3,'lot');bld(43,12,7,12,'mall',{sign:'MALL'});fill(42,12,1,38,'walk');
bld(43,25,7,6,'conc');bld(43,32,7,8,'conc');bld(43,41,7,9,'conc');
// 牆面：窗戶、旅館大門、消防局車庫
for(const B of BLDS){const fy=B.y0+B.h-1;for(let x=B.x0;x<B.x0+B.w;x++){const i=I(x,fy);if(tiles[i]!=='wall')continue;
 if(B.st==='hotel'&&(x===8||x===9))decos[i]='hoteldoor';else if(B.st==='fire'&&x>=37&&x<=40)decos[i]='garage';else if(B.st==='mall')decos[i]=x%2?'shopwin':'';else decos[i]=(x+fy)%2===0||B.st==='hotel'?((x*7+fy*3)%5<2?'winlit':'win'):'';}
 if(B.sign)obj('sign',B.x0,(B.st==='mall'||B.st==='police')?B.y0:fy,B.w,1,B.sign,{move:false,variant:B.st==='hotel'?'':B.st});}
obj('sign',22,34,10,1,'24H MART',{move:false,variant:'store'});obj('sign',8,34,5,1,'✚ PHARMACY',{move:false,variant:'pharm'});
obj('tank',26,14,3,2,'',{move:false});obj('escape',25,12,1,8,'',{move:false});obj('escape',35,20,1,8,'',{move:false});
obj('streetname',2,31,6,1,'MAPLE ST.',{move:false});obj('streetname',17,5,8,1,'HARBOR BLVD.',{move:false});obj('streetname',39,38,1,5,'7TH ST.',{move:false});obj('streetname',15,43,1,4,'ELM ST.',{move:false});
// 門（開著的門不擋路；關著的門可以打開）
door(10,34,'鐵捲門','shutter','open');door(24,34,'自動門','auto','open');door(25,39,'後門','door');door(28,37,'倉庫門','door');door(29,36,'休息室','door');
door(23,21,'後門','door','open');door(25,24,'側門','door');door(27,28,'公寓大門','door');

/* ---------- 物件 ---------- */
// 室內家具
obj('shelf',9,35,1,1,'藥櫃',{los:true});obj('counter',11,36,1,1,'櫃台');
obj('shelf',23,35,1,2,'貨架',{los:true});obj('shelf',25,36,2,1,'貨架',{los:true});obj('counter',26,38,2,1,'收銀台');obj('fridge',27,35,1,1,'冷藏櫃',{los:true});
obj('crate',30,37,1,2,'紙箱',{los:true});obj('table',30,35,1,1,'折疊桌');
obj('counter',19,19,3,1,'烤箱');obj('table',20,22,1,1,'工作台');obj('desk',26,22,1,1,'信箱');
// 前街
obj('taxi',6,30,2,1,'計程車');obj('taxi',8,30,2,1,'計程車');obj('taxi',11,30,2,1,'計程車');
obj('bikes',4,33,3,1,'共享單車',{move:false});obj('kiosk',12,33,1,1,'報攤',{los:true});
obj('shelter',18,28,2,1,'公車亭');obj('car',21,31,2,1,'轎車');obj('bus',22,30,3,1,'公車');
// 前街東段：連環車禍與火，所以只能左轉後巷或右轉便利商店
obj('car',28,30,2,1,'轎車');obj('wreck',29,31,2,1,'燒毀的車');obj('car',31,30,1,2,'轎車');obj('wreck',32,31,2,1,'燒毀的車');obj('car',34,30,2,1,'轎車');obj('car',33,32,2,1,'轎車');
obj('wreck',32,32,1,1,'');obj('car',29,30,1,1,'');obj('car',34,31,1,1,'');obj('wreck',30,31,1,1,'');
for(const[x,y]of[[30,29],[31,29],[32,29],[33,29],[34,29],[35,29],[28,31],[30,32],[31,32],[32,33],[33,33],[34,33],[35,33],[31,31],[35,31],[30,30],[33,30],[28,32],[29,32],[35,32]])if(!occupied.has(I(x,y)))obj('fire',x,y,1,1,'',{cover:false});
// 後巷
obj('dump',24,26,1,1,'垃圾子車');obj('truck',24,12,1,2,'翻倒的貨車',{los:true});
// 防火梯：爬上屋頂、跨到隔壁，從另一邊下到第七街（單向）
obj('stairs',24,15,1,1,'防火梯',{move:false,to:'district_street',ax:36,ay:27,variant:'ladder'});
// 便利商店外
obj('pump',33,35,1,1,'加油機');obj('pump',33,37,1,1,'加油機');obj('car',34,36,1,1,'');obj('kiosk',35,34,1,1,'收銀亭',{los:true});
obj('police',26,41,2,1,'警車');obj('truck',30,42,2,1,'貨車',{los:true});obj('cart',28,42,1,1,'購物車',{move:false});
obj('fence',21,34,1,13,'鐵網',{cover:false});
// 第七街封鎖線
for(let x=36;x<42;x++)if(x!==40)obj('barrier',x,26,1,1,x===38?'拒馬':'');
obj('gap',40,26,1,1,'推開的縫隙',{move:false});
for(let x=36;x<42;x++)if(x!==38&&x!==39)obj('barrier',x,9,1,1,'');obj('gap',38,9,2,1,'炸開的缺口',{move:false});
for(let y=9;y<50;y++)if(!occupied.has(I(42,y)))obj('barrier',42,y,1,1,y===18?'隔離區':'');
obj('armor',37,21,1,3,'裝甲車',{los:true});obj('armor',40,17,1,3,'裝甲車',{los:true});
obj('tent',38,12,2,2,'檢疫帳篷',{los:true});obj('tent',37,15,2,2,'檢疫帳篷',{los:true});obj('table',40,14,1,1,'折疊桌');
obj('pallet',41,21,1,2,'補給棧板');
// 地鐵入口：下去穿過月台，從 4 號出口回到地面（單向）
obj('stairs',36,28,1,1,'地鐵入口',{move:false,to:'district_street',ax:36,ay:8,variant:'subway'});
// 十字路口與購物中心停車場
obj('wreckbus',38,5,3,1,'燒焦的公車',{los:true});obj('cart2',42,8,1,1,'熱狗餐車');
for(let x=43;x<50;x++)obj('cart',x,11,1,1,x===46?'購物車':'');
for(const[x,y]of[[43,9],[45,9],[47,10],[44,10]])obj('car',x,y,1,1,'');
obj('car',25,6,2,1,'轎車');obj('car',8,5,2,1,'轎車');obj('car',39,43,1,2,'轎車');obj('car',38,35,1,2,'轎車');obj('car',2,31,2,1,'轎車');obj('car',15,41,1,2,'轎車');
for(const[x,y]of[[2,10],[5,11],[8,9],[3,14],[7,13],[9,15],[0,12],[4,29],[14,29],[2,33],[20,33],[41,30],[41,40],[36,40]])obj('tree',x,y,1,1,'',{los:true});
obj('hydrant',12,29,1,1,'');obj('hydrant',36,31,1,1,'');
for(const[x,y]of[[10,33],[26,40],[38,24],[24,22],[37,30]])obj('blood',x,y,1,1,'',{move:false});
for(const[x,y]of[[20,29],[38,24]])obj('body',x,y,1,1,'',{move:false});

/* ---------- 劇情調查點（文字取自目前的零號病例） ---------- */
spot('J1',9,29);spot('J2',10,33,[{kind:'painkiller',quantity:1}]);spot('J2s',12,32,[{kind:'cloth',quantity:1}]);spot('J4',20,28);spot('J4b',23,29,[{kind:'bandage',quantity:1}]);spot('J5',25,31);
spot('K1',24,28);spot('K1s',22,21,[{kind:'fuel',quantity:1}]);spot('K2',24,24);spot('K4',24,16,[],'巷子盡頭被翻倒的貨車堵住了。旁邊的防火梯可以爬上屋頂。');spot('K5',36,27);
spot('M1',24,35);spot('M2',29,38,[{kind:'bandage',quantity:1},{kind:'med',quantity:1}]);spot('M2t',29,35);spot('M3s',32,35,[{kind:'fuel',quantity:1}]);spot('M4',29,41,[{kind:'ammo9',quantity:8}]);spot('M5',36,45);
spot('Q1',38,27);spot('Q2',38,22,[{kind:'ammo9',quantity:8}]);spot('Q2s',41,20,[{kind:'bandage',quantity:1},{kind:'antibiotic',quantity:1}]);spot('Q4',39,16);spot('Q5',38,10);
spot('U1',36,29,[],[TX.U2,TX.U2s,TX.U4,TX.U5].map(n=>'【'+n.n+'】\n'+n.t).join('\n\n'));
spot('V1',38,7);spot('V1s',42,7,[{kind:'med',quantity:1}]);
// 終點：十字路口（目前先接到安全屋，之後的區域再做）
obj('exit',39,6,1,1,'十字路口',{move:false,variant:'streetExit'});
// 起點與敵人
obj('spawn',9,29,1,1,'麥琪',{move:false});
for(const[k,x,y]of[['infected',12,31],['infected',20,27],['infected',3,32],['infected',24,19],['infected',24,27],['infected',27,25],['infected',20,21],['infected',25,37],
 ['shotgun',31,41],['knife',29,40],['infected',38,14],['infected',40,13],['infected',37,18],['infected',36,30],['infected',39,7],['infected',41,5],['infected',10,6],['infected',16,42],['infected',38,40],['infected',30,7]])
 obj('enemy',x,y,1,1,{infected:'感染者',shotgun:'索命客',knife:'割喉者'}[k],{move:false,enemy:k});

/* ---------- 光源（繪圖用） ---------- */
const lights=[];
for(const[x0,y0,w,h]of ROADS){if(w>h)for(let x=x0+3;x<x0+w;x+=8){lights.push([x,y0-1,3.2,[255,194,122]]);lights.push([x+4,y0+h,3.2,[255,194,122]]);}else for(let y=y0+3;y<y0+h;y+=8){lights.push([x0-1,y,3.2,[255,194,122]]);lights.push([x0+w,y+4,3.2,[255,194,122]]);}}
const nRoadLights=lights.length;
lights.push([9,29,3.5,[255,217,160]],[10,34,2.5,[191,255,208]],[25,34,4,[168,240,255]],[33,35,3.5,[240,240,255]],[39,1,3,[255,207,160]],[32,31,4.5,[255,138,58]],[38,21,2.4,[232,240,255]],[40,18,2.4,[232,240,255]],[38,13,3,[240,240,255]],[24,26,1.5,[255,64,48]]);

/* ---------- 路燈與地面雜物（只畫圖，不擋路、不影響規則） ---------- */
{const taken=new Set();for(const o of objects)for(let j=0;j<o.h;j++)for(let i=0;i<o.w;i++)taken.add(I(o.x-1+i,o.y-1+j));
 for(const L of lights.slice(0,nRoadLights)){const[x,y]=L;if(inb(x,y)&&tiles[I(x,y)]==='walk'&&!taken.has(I(x,y))){obj('lamp',x,y,1,1,'',{move:false});taken.add(I(x,y));}else L[2]=0;}
 for(let i=lights.length-1;i>=0;i--)if(!lights[i][2])lights.splice(i,1);
 let sd=20251209;const RN=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const near=(x,y,x0,y0,x1,y1)=>x>=x0&&x<=x1&&y>=y0&&y<=y1;
 const nb=(x,y,t)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>inb(x+dx,y+dy)&&tiles[I(x+dx,y+dy)]===t);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const t=tiles[I(x,y)];if(t==='wall'||taken.has(I(x,y)))continue;const r=RN();let v='';
  if(near(x,y,27,28,36,34)&&r<.35)v=r<.18?'glass':'debris';
  else if(near(x,y,36,9,41,25)&&r<.07)v='casings';
  else if(t==='road'){if((x*7+y*13)%41===0)v='manhole';else if(nb(x,y,'walk')&&(x+y)%9===0)v='drain';else if(r<.05)v='puddle';else if(r<.075)v='oil';else if(r<.09)v='skid';}
  else if(t==='walk'){if(r<.04)v='trash';else if(r<.08)v='paper';else if(r<.1)v='puddle';else if(r<.115)v='leaves';}
  else if(t==='alley'){if(r<.14)v='trash';else if(r<.26)v='puddle';else if(r<.32)v='paper';}
  else if(t==='lot'){if(r<.07)v='oil';else if(r<.12)v='puddle';else if(r<.15)v='paper';}
  else if(t==='grass'){if(r<.14)v='leaves';}
  else if(t==='tile'){if(r<.1)v='paper';else if(r<.14)v='glass';}
  if(v){obj('decal',x,y,1,1,'',{move:false,variant:v});taken.add(I(x,y));}}}

/* ---------- 檢查 ---------- */
const solid=new Set();tiles.forEach((t,i)=>{if(t==='wall')solid.add(i);});for(const o of objects)if(o.kind!=='door'&&(o.blocksMove||o.blocksLOS))for(let j=0;j<o.h;j++)for(let i=0;i<o.w;i++)solid.add(I(o.x-1+i,o.y-1+j));
for(const o of objects)if(['spawn','enemy','investigation','exit','stairs'].includes(o.kind)&&solid.has(I(o.x-1,o.y-1)))throw new Error('被擋住的點：'+o.kind+' '+o.name+' '+o.x+','+o.y);
for(const o of objects)if(o.kind==='stairs'&&solid.has(I(o.arrivalX-1,o.arrivalY-1)))throw new Error('抵達點被擋住：'+o.name);
const reach=(sx,sy,extra=[])=>{const seen=new Set([I(sx,sy)]),q=[[sx,sy]];while(q.length){const[x,y]=q.shift();for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(!inb(nx,ny))continue;const k=I(nx,ny);if(seen.has(k)||solid.has(k))continue;seen.add(k);q.push([nx,ny]);}}for(const[a,b]of extra)if(seen.has(I(a,b)))return true;return seen;};
const R=reach(9,29);
for(const[n,x,y,want]of[['便利商店',24,35,1],['停車場',29,41,1],['第七街南段',36,27,1],['封鎖線內',38,20,1],['十字路口',39,6,1],['後巷',24,16,1]])if(R.has(I(x,y))!==!!want)throw new Error('連通性不對：'+n);
const stats={walls:solid.size,reach:R.size};

const floor={id:'district_street',name:'街區',cols:W,rows:H,tiles,tileAssets:{},objects,styles,decos,lights,theme:'district'};
const out='/* ZeroCase — 街區 50×50（由 scripts/street/build-street-layout.cjs 產生，請改產生器，不要手改這個檔）。\n   格式同旅館樓層；styles／decos／lights 只給 js/terrain/procedural-street-art.js 繪圖用。 */\n'+
 "(function(){'use strict';const F=Object.freeze("+JSON.stringify(floor)+");window.ZERO_CASE_STREET_LAYOUT=Object.freeze({floors:[F]});\n"+
 " const L=window.ZERO_CASE_HOTEL_LAYOUT;if(L&&Array.isArray(L.floors)&&!Object.isFrozen(L.floors)&&!L.floors.some(f=>f.id===F.id))L.floors.push(F);})();\n";
fs.writeFileSync(path.join(ROOT,'js/exploration/street-layout-data.js'),out);
console.log('街區地圖：',objects.length,'個物件',stats);
