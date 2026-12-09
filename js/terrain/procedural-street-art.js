/* ZeroCase — 街區程式繪製地形（與旅館三樓同一套 3/4 視角、經典惡靈古堡夜景風）。
   只提供貼圖給 js/terrain/phaser-terrain.js；不讀寫存檔、不碰碰撞、輸入、鏡頭或戰鬥。
   地圖資料在 js/exploration/street-layout-data.js（由 scripts/street/build-street-layout.cjs 產生）。 */
(function(){'use strict';
 const FLOORS=new Set(['district_street']);
 let off=false;try{off=/[?&]art=old\b/.test(location.search);}catch(e){}
 const S=96,L=32;
 const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c;};
 function rng(seed){let s=(Math.abs(seed|0)%2147483646)+1;return()=>(s=(s*16807)%2147483647)/2147483647;}
 const hash=(a,b,c=0)=>((a*73856093)^(b*19349663)^(c*83492791))>>>0;
 function grain(g,R,x,y,w,h,n,cols,a=1){g.globalAlpha=a;for(let i=0;i<n;i++){g.fillStyle=cols[(R()*cols.length)|0];g.fillRect(x+R()*w,y+R()*h,1+R()*2.5,1+R()*2);}g.globalAlpha=1;}
 function add(scene,key,draw){key='st-'+key;if(scene.textures.exists(key))return key;scene.textures.addCanvas(key,draw());return key;}
 const T=(f,r,c)=>r>=0&&c>=0&&r<f.rows&&c<f.cols?f.tiles[r*f.cols+c]:'wall';
 const STY=(f,r,c)=>r>=0&&c>=0&&r<f.rows&&c<f.cols?(f.styles?.[r*f.cols+c]||''):'';
 const DEC=(f,r,c)=>f.decos?.[r*f.cols+c]||'';

 /* ---------- 地面 ---------- */
 const GC={road:['#262729',['#2e2f31','#1f2022','#34312c','#3a3b3d']],walk:['#57564f',['#625f58','#4b4a45','#6b6961']],alley:['#37342f',['#403c35','#2d2b27','#4a3f33']],
  lot:['#2f3032',['#37383a','#28292b']],grass:['#29331f',['#334028','#222b1a','#3a4a2c','#4a4632']],tile:['#86847b',['#908e85','#7a786f']],wood:['#55392a',['#61432f','#4a3123']],concrete:['#55534e',['#5e5c56','#4a4844']]};
 function ground(g,R,t,v,deco){const[b,cs]=GC[t]||GC.grass;g.fillStyle=b;g.fillRect(0,0,S,S);grain(g,R,0,0,S,S,t==='road'?140:90,cs);
  if(t==='road'){g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;if(R()<.45){g.beginPath();let x=R()*S,y=0;g.moveTo(x,y);for(let k=0;k<5;k++){x+=R()*20-10;y+=S/5;g.lineTo(x,y);}g.stroke();}
   if(R()<.25){g.fillStyle='rgba(10,10,12,.45)';g.beginPath();g.ellipse(R()*S,R()*S,8+R()*14,5+R()*8,R()*3,0,7);g.fill();}}
  if(t==='walk'){g.fillStyle='rgba(0,0,0,.22)';g.fillRect(0,0,S,2);g.fillRect(0,0,2,S);g.fillRect(0,S/2,S,1.5);g.fillRect(S/2,0,1.5,S);g.fillStyle='rgba(255,255,240,.05)';g.fillRect(2,2,S-2,1);}
  if(t==='tile'){for(let i=0;i<2;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j+v)%2?'rgba(0,0,0,.1)':'rgba(255,255,255,.04)';g.fillRect(i*S/2,j*S/2,S/2,S/2);}g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,S/2,S,1.5);g.fillRect(S/2,0,1.5,S);g.fillRect(0,0,S,1.5);g.fillRect(0,0,1.5,S);}
  if(t==='wood'){for(let i=0;i<4;i++){g.fillStyle=i%2?'rgba(0,0,0,.08)':'rgba(255,220,180,.04)';g.fillRect(0,i*S/4,S,S/4);g.fillStyle='#1c0f07';g.fillRect(0,i*S/4+S/4-1.5,S,1.5);g.fillRect(((i*37+v*13)%70)+10,i*S/4,1.5,S/4);}}
  if(t==='grass'){for(let i=0;i<26;i++){g.strokeStyle=R()<.5?'#3d5030':'#1c2416';g.lineWidth=1;g.beginPath();const x=R()*S,y=R()*S;g.moveTo(x,y);g.lineTo(x+R()*4-2,y-4-R()*5);g.stroke();}}
  const parts=deco.split('|');
  for(const d of parts){
   if(d==='cl-h'){g.fillStyle='rgba(206,170,62,.8)';g.fillRect(0,-3,S,6);}
   if(d==='cl-hm'){g.fillStyle='rgba(206,170,62,.8)';g.fillRect(0,S/2-3,S,6);}
   if(d==='cl-v'){g.fillStyle='rgba(206,170,62,.8)';g.fillRect(S-3,0,6,S);}
   if(d==='zb-v'){g.fillStyle='rgba(220,220,212,.72)';for(let i=6;i<S;i+=22)g.fillRect(i,8,12,S-16);}
   if(d==='zb-h'){g.fillStyle='rgba(220,220,212,.72)';for(let j=6;j<S;j+=22)g.fillRect(8,j,S-16,12);}
   if(d==='median'){g.fillStyle='#4f4e49';g.fillRect(0,S/2-14,S,28);g.fillStyle='#2b3624';g.fillRect(0,S/2-9,S,18);grain(g,R,0,S/2-9,S,18,30,['#3c4c30','#1d2618']);}
   if(d==='stall'){g.fillStyle='rgba(222,222,212,.45)';g.fillRect(4,0,4,S);}
  }
  if(t==='road'||t==='lot'){g.fillStyle='rgba(255,255,255,.025)';g.fillRect(0,0,S,S);}}
 function edges(g,mask){const gr=(x0,y0,x1,y1)=>{const q=g.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,'rgba(0,0,0,.55)');q.addColorStop(1,'rgba(0,0,0,0)');return q;};
  if(mask&1){g.fillStyle=gr(0,0,0,30);g.fillRect(0,0,S,30);}if(mask&2){g.fillStyle=gr(0,0,20,0);g.fillRect(0,0,20,S);}if(mask&4){g.fillStyle=gr(S,0,S-20,0);g.fillRect(S-20,0,20,S);}}

 /* ---------- 建築 ---------- */
 const ST={hotel:{roof:'#33363b',face:'#a99c80',cap:'#cfc4aa',base:'#4f3d2b',win:'#e9c98a'},brick:{roof:'#43291f',face:'#6e3528',cap:'#8f5f49',base:'#331b14',win:'#e0b070'},
  conc:{roof:'#35373a',face:'#6f6f6a',cap:'#8f8f89',base:'#383835',win:'#d8c08a'},shop:{roof:'#393734',face:'#655f55',cap:'#857f74',base:'#34302b',win:'#d9c38e'},
  store:{roof:'#383c41',face:'#bfc2be',cap:'#e1e3df',base:'#454a50',win:'#bdf2ff'},fire:{roof:'#52201c',face:'#8d2922',cap:'#b84a3a',base:'#36120e',win:'#ffd8a0'},
  police:{roof:'#283044',face:'#44526e',cap:'#647490',base:'#1f2636',win:'#d8e4ff'},mall:{roof:'#36383d',face:'#85837d',cap:'#a5a39b',base:'#403e3a',win:'#ffcf90'}};
 function roof(g,R,s,mask,v){g.fillStyle=s.roof;g.fillRect(0,0,S,S);grain(g,R,0,0,S,S,70,['rgba(255,255,255,.05)','rgba(0,0,0,.22)','rgba(0,0,0,.12)']);
  if(R()<.3){g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(R()*S,R()*S,10+R()*20,6+R()*10,R()*3,0,7);g.fill();}
  if(v===0){g.fillStyle='#55585e';g.fillRect(24,30,40,26);g.fillStyle='#6d7076';g.fillRect(28,34,32,7);g.fillStyle='rgba(0,0,0,.45)';g.fillRect(24,56,40,6);}
  g.fillStyle='rgba(255,255,255,.14)';if(mask&1)g.fillRect(0,0,S,7);if(mask&2)g.fillRect(0,0,7,S);if(mask&4)g.fillRect(S-7,0,7,S);
  g.fillStyle='rgba(0,0,0,.35)';if(mask&1)g.fillRect(0,7,S,3);if(mask&2)g.fillRect(7,0,3,S);if(mask&4)g.fillRect(S-10,0,3,S);}
 function face(g,R,s,st,deco){g.fillStyle=s.cap;g.fillRect(0,0,S,14);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,14,S,3);g.fillStyle=s.face;g.fillRect(0,17,S,S-17);
  grain(g,R,0,17,S,S-17,80,['rgba(0,0,0,.2)','rgba(255,255,255,.06)']);
  if(st==='brick'){g.fillStyle='rgba(0,0,0,.28)';for(let j=22;j<S-14;j+=9){g.fillRect(0,j,S,1.5);for(let i=((j/9|0)%2)*12;i<S;i+=24)g.fillRect(i,j,1.5,9);}}
  if(st==='hotel'){g.fillStyle='rgba(0,0,0,.18)';for(let j=26;j<S-14;j+=14)g.fillRect(0,j,S,1.5);}
  const d=deco.split('|')[0];
  if(d==='win'||d==='winlit'){const lit=d==='winlit';g.fillStyle='#1a140e';g.fillRect(20,26,S-40,S-50);g.fillStyle=lit?s.win:'#161b20';g.fillRect(24,30,S-48,S-58);
   if(lit){const q=g.createLinearGradient(0,30,0,S-28);q.addColorStop(0,'rgba(255,255,255,.18)');q.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=q;g.fillRect(24,30,S-48,S-58);}
   else{g.strokeStyle='rgba(160,190,210,.18)';g.beginPath();g.moveTo(28,34);g.lineTo(S-30,S-32);g.stroke();}
   g.fillStyle='#1a140e';g.fillRect(S/2-1.5,30,3,S-58);g.fillStyle=s.cap;g.fillRect(16,S-24,S-32,4);}
  if(d==='shopwin'){g.fillStyle='#2a2016';g.fillRect(4,24,S-8,S-38);g.fillStyle='#ffcf90';g.globalAlpha=.55;g.fillRect(8,28,S-16,S-46);g.globalAlpha=1;g.fillStyle='rgba(0,0,0,.3)';g.fillRect(S/2-1,28,2,S-46);}
  if(d==='hoteldoor'){g.fillStyle='#2a1a10';g.fillRect(10,20,S-20,S-20);g.fillStyle='rgba(255,214,150,.6)';g.fillRect(16,26,S-32,S-30);g.fillStyle='#2a1a10';g.fillRect(S/2-2,26,4,S-30);g.fillStyle='#6a1a14';g.fillRect(4,16,S-8,10);}
  if(d==='garage'){g.fillStyle='#7e1812';g.fillRect(4,20,S-8,S-24);g.fillStyle='#b8b8b2';g.fillRect(8,24,S-16,S-34);for(let j=28;j<S-12;j+=8){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(8,j,S-16,1.5);}}
  g.fillStyle=s.base;g.fillRect(0,S-12,S,12);g.fillStyle='rgba(0,0,0,.45)';g.fillRect(0,S-2,S,2);}
 function innerTop(g,R,s){g.fillStyle=s.cap;g.fillRect(0,0,S,S);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(S/2-6,0,12,S);g.fillRect(0,S/2-6,S,12);grain(g,R,0,0,S,S,40,['rgba(0,0,0,.2)']);g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=2;g.strokeRect(1,1,S-2,S-2);}

 function cellTexture(scene,f,r,c){const t=T(f,r,c),sty=STY(f,r,c),[st,inner]=sty.split(':'),s=ST[st]||ST.conc,v=hash(r,c,7)%6,deco=DEC(f,r,c);
  if(t==='wall'){const below=T(f,r+1,c);
   if(r+1<f.rows&&below!=='wall')return add(scene,'face-'+st+'-'+(inner?'i':'o')+'-'+deco.split('|')[0]+'-'+(v%3),()=>{const cv=mk(S,S),g=cv.getContext('2d');face(g,rng(hash(r,c,3)),s,st,inner?(r%2?'':''):deco);return cv;});
   if(inner)return add(scene,'in-'+st+'-'+(v%2),()=>{const cv=mk(S,S),g=cv.getContext('2d');innerTop(g,rng(v+3),s);return cv;});
   const same=(rr,cc)=>T(f,rr,cc)==='wall'&&STY(f,rr,cc)===sty,mask=(same(r-1,c)?0:1)|(same(r,c-1)?0:2)|(same(r,c+1)?0:4),vv=hash(r,c,19)%11;
   return add(scene,'roof-'+st+'-'+mask+'-'+(vv===0?0:1+(v%3)),()=>{const cv=mk(S,S),g=cv.getContext('2d');roof(g,rng(hash(r,c,5)),s,mask,vv===0?0:1);return cv;});}
  const wall=(rr,cc)=>T(f,rr,cc)==='wall';const mask=(wall(r-1,c)?1:0)|(wall(r,c-1)?2:0)|(wall(r,c+1)?4:0);
  return add(scene,'g-'+t+'-'+v+'-'+deco.split('|')[0]+'-'+mask,()=>{const cv=mk(S,S),g=cv.getContext('2d');ground(g,rng(hash(v,t.length,deco.length+1)),t,v,deco.split('|')[0]);edges(g,mask);return cv;});}

 /* ---------- 物件 ---------- */
 function box(g,x,y,w,d,H,top,front,noShadow){const fh=H*S*.5;
  if(!noShadow){g.fillStyle='rgba(0,0,0,.42)';g.fillRect(x+5,y+d-fh*.1,w+4,fh*.1+8);}
  g.fillStyle=front;g.fillRect(x,y+d-fh,w,fh);const q=g.createLinearGradient(0,y+d-fh,0,y+d);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.3)');g.fillStyle=q;g.fillRect(x,y+d-fh,w,fh);
  g.fillStyle=top;g.fillRect(x,y-fh,w,d);g.fillStyle='rgba(255,240,220,.12)';g.fillRect(x,y-fh,w,2);g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=1.2;g.strokeRect(x+.5,y-fh+.5,w-1,d+fh-1);
  return{tx:x,ty:y-fh,fy:y+d-fh,fh};}
 function car(g,R,w,h,col,kind){const hor=w>=h,pad=hor?[8,22]:[18,8],x=pad[0],y=pad[1],cw=w-pad[0]*2,cd=h-pad[1]*2-(hor?0:0),H=kind==='bus'||kind==='wreckbus'||kind==='truck'||kind==='armor'?1.1:.62;
  const b=box(g,x,y,cw,cd,H,col,shadeC(col,.7));
  const glass='rgba(22,28,36,.92)';g.fillStyle=glass;
  if(hor){if(kind==='bus'||kind==='wreckbus'){for(let i=b.tx+10;i<b.tx+cw-16;i+=26)g.fillRect(i,b.fy+6,18,b.fh*.45);}else if(kind==='truck'||kind==='armor'){g.fillRect(b.tx+cw-36,b.fy+6,26,b.fh*.45);}else{g.fillRect(b.tx+cw*.2,b.ty+6,cw*.6,cd-12);g.fillStyle=shadeC(col,1.15);g.fillRect(b.tx+cw*.32,b.ty+10,cw*.36,cd-20);g.fillStyle=glass;g.fillRect(b.tx+cw*.15,b.fy+5,cw*.7,b.fh*.4);}}
  else{if(kind==='armor'||kind==='truck'){g.fillRect(b.tx+8,b.fy+6,cw-16,b.fh*.45);g.fillStyle='rgba(0,0,0,.2)';for(let j=b.ty+12;j<b.ty+cd-8;j+=22)g.fillRect(b.tx+6,j,cw-12,3);}else{g.fillRect(b.tx+6,b.ty+cd*.18,cw-12,cd*.2);g.fillRect(b.tx+6,b.ty+cd*.64,cw-12,cd*.14);g.fillStyle=glass;g.fillRect(b.tx+8,b.fy+5,cw-16,b.fh*.4);}}
  g.fillStyle='#111';const wy=b.fy+b.fh-6;if(hor){g.fillRect(b.tx+12,wy,18,8);g.fillRect(b.tx+cw-30,wy,18,8);}else{g.fillRect(b.tx+4,wy,12,8);g.fillRect(b.tx+cw-16,wy,12,8);}
  if(kind==='taxi'){g.fillStyle='#1c1c1c';g.fillRect(b.tx+cw/2-14,b.ty+cd/2-6,28,10);g.fillStyle='#f0d070';g.font='bold 9px sans-serif';g.textAlign='center';g.fillText('TAXI',b.tx+cw/2,b.ty+cd/2+2);}
  if(kind==='police'){g.fillStyle='#e33';g.fillRect(b.tx+cw/2-16,b.ty+cd/2-5,14,8);g.fillStyle='#36f';g.fillRect(b.tx+cw/2+2,b.ty+cd/2-5,14,8);g.fillStyle='#e8e8e8';g.fillRect(b.tx,b.fy+b.fh*.55,cw,5);}
  if(kind==='bus'){g.fillStyle='#e8e0c0';g.fillRect(b.tx,b.fy+b.fh*.62,cw,4);}
  if(kind==='armor'){g.fillStyle='#262b24';g.fillRect(b.tx+cw/2-10,b.ty+16,20,20);g.fillStyle='#d8d8c8';g.font='bold 10px sans-serif';g.textAlign='center';g.fillText('CDC',b.tx+cw/2,b.fy+b.fh*.8);}
  if(kind==='wreck'||kind==='wreckbus'){g.fillStyle='rgba(0,0,0,.55)';g.fillRect(b.tx,b.ty,cw,cd+b.fh);grain(g,R,b.tx,b.ty,cw,cd+b.fh,140,['#5a2a14','#141414','#7a3a1a','#2a2a2a']);}
  if(kind==='car'&&R()<.4){g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=2;g.beginPath();g.moveTo(b.tx+cw*.3,b.ty+4);g.lineTo(b.tx+cw*.45,b.ty+cd*.5);g.lineTo(b.tx+cw*.36,b.ty+cd-4);g.stroke();}}
 function shadeC(hex,a){const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v*a)));return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`;}
 const CARC=['#55606c','#7a2c22','#6c6c64','#2c3d52','#5c5a44','#3d4a3a'];
 const F={
  taxi:(g,R,w,h)=>car(g,R,w,h,'#c99a22','taxi'),car:(g,R,w,h,o)=>car(g,R,w,h,CARC[(o.x*3+o.y)%CARC.length],'car'),wreck:(g,R,w,h)=>car(g,R,w,h,'#3a2a22','wreck'),
  bus:(g,R,w,h)=>car(g,R,w,h,'#3c6aa0','bus'),wreckbus:(g,R,w,h)=>car(g,R,w,h,'#2a2622','wreckbus'),truck:(g,R,w,h)=>car(g,R,w,h,'#7d7b72','truck'),
  police:(g,R,w,h)=>car(g,R,w,h,'#1c1f24','police'),armor:(g,R,w,h)=>car(g,R,w,h,'#47503f','armor'),
  fire(g,R,w,h){g.fillStyle='#16110c';g.fillRect(2,2,w-4,h-4);grain(g,R,0,0,w,h,80,['#3a2416','#0e0a06','#5a3a20']);
   for(let i=0;i<5;i++){const x=12+R()*(w-24),y=h*.75,hh=24+R()*44;const q=g.createLinearGradient(0,y-hh,0,y);q.addColorStop(0,'rgba(255,200,80,0)');q.addColorStop(.4,'rgba(255,150,40,.85)');q.addColorStop(1,'rgba(255,80,20,.95)');g.fillStyle=q;g.beginPath();g.moveTo(x-9,y);g.quadraticCurveTo(x-4,y-hh*.6,x,y-hh);g.quadraticCurveTo(x+5,y-hh*.5,x+9,y);g.fill();}
   g.fillStyle='rgba(255,230,150,.85)';for(let i=0;i<3;i++){g.beginPath();g.ellipse(14+R()*(w-28),h*.7,5,9,0,0,7);g.fill();}},
  bikes(g,R,w,h){for(let i=0;i<w/30;i++){g.save();g.translate(16+i*30,h/2);g.rotate(.7);g.fillStyle=i%2?'#2a8a5a':'#36a46a';g.fillRect(-18,-2.5,36,5);g.strokeStyle='#161616';g.lineWidth=3;g.beginPath();g.arc(-14,0,8,0,7);g.moveTo(22,0);g.arc(14,0,8,0,7);g.stroke();g.restore();}},
  kiosk(g,R,w,h){const b=box(g,10,16,w-20,h-30,1.2,'#2f6a3a','#22502c');g.fillStyle='#e8e0c8';for(let i=0;i<4;i++)g.fillRect(b.tx+6+i*16,b.fy+10,12,16);},
  shelter(g,R,w,h){const b=box(g,6,24,w-12,h-44,1.3,'rgba(150,180,190,.55)','rgba(70,86,96,.55)');g.fillStyle='#2a3036';g.fillRect(b.tx,b.ty,w-12,5);g.fillStyle='#c8c0a0';g.fillRect(b.tx+12,b.fy+b.fh-22,w-36,6);},
  dump(g,R,w,h){const b=box(g,10,18,w-20,h-34,.9,'#2e5634','#1f3c24');g.fillStyle='#152a18';g.fillRect(b.tx,b.ty+(h-34)/2,w-20,3);},
  pump(g,R,w,h){const b=box(g,26,24,w-52,h-42,1.4,'#d84a3a','#9a2a20');g.fillStyle='#1a1a1a';g.fillRect(b.tx+6,b.fy+10,w-64,14);g.fillStyle='#7aff9a';g.fillRect(b.tx+8,b.fy+12,w-68,4);},
  barrier(g,R,w,h){const y=h*.55;for(let i=0;i<4;i++){g.fillStyle=i%2?'#b8281e':'#e8e4dc';g.fillRect(4+i*(w-8)/4,y-22,(w-8)/4,18);}g.fillStyle='#202020';g.fillRect(8,y-4,6,22);g.fillRect(w-14,y-4,6,22);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(4,y+16,w-8,6);},
  gap(g,R,w,h){g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,h*.3,w,h*.4);grain(g,R,0,h*.3,w,h*.4,60,['#6a5a4a','#2a2420','#8a2a20']);g.save();g.translate(w*.2,h*.45);g.rotate(.5);for(let i=0;i<3;i++){g.fillStyle=i%2?'#b8281e':'#e8e4dc';g.fillRect(i*14,0,14,10);}g.restore();},
  tent(g,R,w,h){const b=box(g,8,14,w-16,h-24,1.5,'#cfcfc6','#9a9a92');g.fillStyle='#b8b8b0';g.beginPath();g.moveTo(b.tx,b.ty+ (h-24));g.lineTo(b.tx+(w-16)/2,b.ty);g.lineTo(b.tx+w-16,b.ty+(h-24));g.fill();
   g.fillStyle='#c33';g.fillRect(w/2-16,b.fy+b.fh*.3,32,10);g.fillRect(w/2-5,b.fy+b.fh*.3-11,10,32);g.fillStyle='#2a2a26';g.fillRect(w/2-18,b.fy+b.fh-30,36,30);},
  table(g,R,w,h){const b=box(g,14,26,w-28,h-48,.55,'#8a7a5a','#5a4a32');g.fillStyle='#e8e4d8';g.fillRect(b.tx+8,b.ty+6,22,16);g.fillStyle='#4a6a4a';g.fillRect(b.tx+36,b.ty+8,14,10);},
  pallet(g,R,w,h){for(let j=0;j<h/S;j++){const b=box(g,12,j*S+14,w-24,S-26,.9,'#9a8458','#6a5a3a');g.fillStyle='rgba(30,20,10,.35)';g.fillRect(b.tx,b.ty+(S-26)/2,w-24,3);g.fillStyle='#d8d8c8';g.fillRect(b.tx+10,b.fy+10,24,10);}},
  shelf(g,R,w,h){const b=box(g,6,12,w-12,h-26,1.6,'#6a5c48','#3e3226');for(let i=1;i<4;i++){const sy=b.fy+b.fh*i/4;g.fillStyle='#86765e';g.fillRect(6,sy-2,w-12,3);for(let k=0;k<(w-20)/14;k++){if(R()<.35)continue;g.fillStyle=['#c84','#4a8','#48c','#ddd','#c44'][(k+i)%5];g.fillRect(10+k*14,sy-2-(8+R()*8),11,8+R()*6);}}},
  counter(g,R,w,h){const b=box(g,6,18,w-12,h-34,.8,'#b8b4a8','#6a6660');g.fillStyle='#2a2a2a';g.fillRect(b.tx+12,b.ty+6,24,14);},
  fridge(g,R,w,h){const b=box(g,10,10,w-20,h-22,1.7,'#d8e8f0','#8aa0aa');g.fillStyle='rgba(190,240,255,.5)';g.fillRect(b.tx+6,b.fy+8,w-32,b.fh-16);g.fillStyle='rgba(0,0,0,.2)';for(let j=1;j<4;j++)g.fillRect(b.tx+6,b.fy+8+j*(b.fh-16)/4,w-32,2);},
  crate(g,R,w,h){for(let j=0;j<h/S;j++){const b=box(g,14,j*S+16,w-28,S-30,1,'#9a7a4a','#6a5030');g.strokeStyle='rgba(40,25,10,.5)';g.beginPath();g.moveTo(b.tx,b.fy);g.lineTo(b.tx+w-28,b.fy+b.fh);g.stroke();}},
  desk(g,R,w,h){const b=box(g,18,22,w-36,h-40,.9,'#5a6a7a','#3a4652');g.fillStyle='#202830';g.fillRect(b.tx+6,b.fy+8,w-48,4);},
  stairs(g,R,w,h,o){if(o.variant==='ladder'){g.fillStyle='#120e0a';g.fillRect(w*.3,0,w*.4,h);g.fillStyle='#3a3026';g.fillRect(w*.3,0,6,h);g.fillRect(w*.7-6,0,6,h);for(let j=6;j<h;j+=12){g.fillStyle='#7a6a54';g.fillRect(w*.3,j,w*.4,3);}
    g.fillStyle='#17130f';g.fillRect(w*.18,-S*.9,w*.64,S*.9);for(let j=-S*.85;j<0;j+=12){g.fillStyle='#5a4c3c';g.fillRect(w*.18,j,w*.64,3);}return;}
   g.fillStyle='#0a0b0c';g.fillRect(6,10,w-12,h-16);for(let j=0;j<6;j++){g.fillStyle=shadeC('#6a6e74',1-j*.13);g.fillRect(12,16+j*11,w-24,8);}
   g.fillStyle='#3a3e44';g.fillRect(4,6,6,h-10);g.fillRect(w-10,6,6,h-10);g.fillStyle='#1f5fa8';g.fillRect(w/2-30,-S*.5,60,26);g.fillStyle='#fff';g.font='bold 18px sans-serif';g.textAlign='center';g.fillText('M',w/2,-S*.5+20);g.fillStyle='#2a2e34';g.fillRect(w/2-3,-S*.5+26,6,S*.5);},
  cart(g,R,w,h){g.strokeStyle='#a8aeb4';g.lineWidth=2.5;const x=w*.28,y=h*.32,cw=w*.44,ch=h*.28;g.strokeRect(x,y,cw,ch);for(let i=x+6;i<x+cw;i+=7){g.beginPath();g.moveTo(i,y);g.lineTo(i,y+ch);g.stroke();}g.beginPath();g.moveTo(x+cw,y);g.lineTo(x+cw+10,y-10);g.stroke();g.fillStyle='#111';g.fillRect(x+2,y+ch+2,6,6);g.fillRect(x+cw-8,y+ch+2,6,6);},
  cart2(g,R,w,h){const b=box(g,10,26,w-20,h-44,1.1,'#d8d0b8','#b8342a');g.fillStyle='#a33';g.beginPath();g.arc(w/2,b.ty-10,26,Math.PI,0);g.fill();g.fillStyle='#e8e0c0';g.fillRect(w/2-2,b.ty-10,4,14);},
  fence(g,R,w,h){g.strokeStyle='rgba(190,190,180,.7)';g.lineWidth=1.2;for(let j=-S*.5;j<h;j+=9){g.beginPath();g.moveTo(w/2-10,j);g.lineTo(w/2+10,j+9);g.moveTo(w/2+10,j);g.lineTo(w/2-10,j+9);g.stroke();}g.fillStyle='#6e6e6a';for(let j=0;j<h;j+=S)g.fillRect(w/2-2.5,j-S*.5,5,S*.5+S*.8);g.fillRect(w/2-2,-S*.5,4,h+S*.5);},
  tree(g,R,w,h){g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(w/2+8,h*.75,w*.42,h*.2,0,0,7);g.fill();g.fillStyle='#3a2a1c';g.fillRect(w/2-6,h*.3,12,h*.45);
   for(const[dx,dy,r,c]of[[0,-.1,.44,'#1f2e1b'],[-.14,-.22,.3,'#2a3d24'],[.16,-.18,.28,'#263822'],[0,-.34,.26,'#33492b']]){g.fillStyle=c;g.beginPath();g.arc(w/2+dx*w,h*.3+dy*h,r*w,0,7);g.fill();}grain(g,R,w*.1,-h*.25,w*.8,h*.7,60,['#3e5732','#15200f']);},
  hydrant(g,R,w,h){const b=box(g,w/2-10,h/2,20,14,.6,'#d84a3a','#a8281e');g.fillStyle='#d84a3a';g.beginPath();g.arc(w/2,b.ty,10,Math.PI,0);g.fill();g.fillRect(w/2-16,b.fy+8,32,6);},
  blood(g,R,w,h){for(let i=0;i<12;i++){g.fillStyle=i%3?'rgba(92,11,11,.85)':'rgba(122,18,18,.85)';g.beginPath();g.ellipse(w*.2+R()*w*.6,h*.2+R()*h*.6,3+R()*14,2+R()*9,R()*3,0,7);g.fill();}},
  body(g,R,w,h){F.blood(g,R,w,h);g.save();g.translate(w/2,h/2);g.rotate(R()*6);g.fillStyle='#24262c';g.fillRect(-12,-16,24,30);g.fillRect(-12,12,10,24);g.fillRect(2,12,10,22);g.fillStyle='#30333a';g.fillRect(-22,-12,10,20);g.fillRect(12,-14,9,22);g.fillStyle='#8a7b6b';g.beginPath();g.arc(0,-24,8,0,7);g.fill();g.restore();},
  investigation(g,R,w,h){const q=g.createRadialGradient(w/2,h/2,2,w/2,h/2,w*.4);q.addColorStop(0,'rgba(255,230,150,.35)');q.addColorStop(1,'rgba(255,230,150,0)');g.fillStyle=q;g.fillRect(0,0,w,h);
   g.strokeStyle='rgba(255,226,150,.85)';g.lineWidth=2;g.beginPath();g.arc(w/2,h/2,12,0,7);g.stroke();g.fillStyle='rgba(255,236,170,.95)';g.beginPath();g.arc(w/2,h/2,4,0,7);g.fill();},
  door(g,R,w,h,o,open){const v=o.variant;
   if(v==='shutter'){g.fillStyle='#0d0f10';g.fillRect(0,0,w,h);if(!open){g.fillStyle='#8b8e92';g.fillRect(0,-S*.6,w,h+S*.6);for(let j=-S*.6;j<h;j+=7){g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,j,w,1.5);}}else{g.fillStyle='#8b8e92';g.fillRect(0,-S*.6,w,16);for(let j=-S*.6;j<-S*.6+16;j+=5){g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,j,w,1.5);}g.fillStyle='rgba(200,255,220,.2)';g.fillRect(0,0,w,h);}return;}
   if(v==='auto'){g.fillStyle='rgba(20,30,34,.7)';g.fillRect(0,0,w,h);g.fillStyle='rgba(190,240,255,.5)';if(open){g.fillRect(0,0,10,h);g.fillRect(w-10,0,10,h);}else{g.fillRect(2,-S*.6,w-4,h+S*.6);g.fillStyle='#3a4248';g.fillRect(w/2-1.5,-S*.6,3,h+S*.6);}return;}
   g.fillStyle='#0b0b0c';g.fillRect(4,h/2-10,w-8,20);
   if(!open){const b=box(g,6,h/2-6,w-12,12,1.6,'#4a3424','#5a3e28');g.strokeStyle='#2a1c12';g.lineWidth=2;g.strokeRect(14,b.fy+8,w-28,b.fh*.38);g.strokeRect(14,b.fy+b.fh*.52,w-28,b.fh*.38);g.fillStyle='#c8a060';g.fillRect(w-22,b.fy+b.fh*.5,5,5);}
   else box(g,6,h/2-6-(h*.5-8),12,h*.5+6,1.6,'#4a3424','#5a3e28',true);},
  sign(g,R,w,h,o){const t=o.name,st=o.variant||'';g.font='bold 30px serif';const tw=Math.min(w-8,g.measureText(t).width+34),x=(w-tw)/2,y=-S*.38;
   const col={police:['#0e1626','#bcd0ff'],fire:['#2a0806','#ffc8b0'],mall:['#2a1a08','#ffb870'],store:['#06323c','#8ff0ff'],pharm:['#0c2a14','#a8ffbe']}[st]||['#141210','#f2e2b8'];
   g.fillStyle='rgba(0,0,0,.6)';g.fillRect(x+4,y+4,tw,40);g.fillStyle=col[0];g.fillRect(x,y,tw,40);g.strokeStyle=col[1];g.globalAlpha=.6;g.lineWidth=2;g.strokeRect(x+3,y+3,tw-6,34);g.globalAlpha=1;
   g.fillStyle=col[1];g.textAlign='center';g.textBaseline='middle';g.shadowColor=col[1];g.shadowBlur=st?10:0;g.fillText(t,w/2,y+21);g.shadowBlur=0;},
  tank(g,R,w,h){g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(w/2+10,h*.8,w*.36,h*.16,0,0,7);g.fill();g.fillStyle='#3a2a1c';for(const x of[w*.25,w*.45,w*.65])g.fillRect(x,h*.35,6,h*.45);
   g.fillStyle='#5a4230';g.fillRect(w*.16,-S*.4,w*.68,h*.75);g.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<6;i++)g.fillRect(w*.16+i*w*.68/6,-S*.4,2,h*.75);g.fillStyle='#3a2a1c';g.beginPath();g.moveTo(w*.12,-S*.4);g.lineTo(w/2,-S*.9);g.lineTo(w*.88,-S*.4);g.fill();},
  escape(g,R,w,h){g.fillStyle='rgba(10,8,6,.85)';for(let j=0;j<h;j+=S){g.fillRect(w-26,j+8,20,S-16);g.fillStyle='#4a4038';g.fillRect(w-28,j+S-14,24,4);g.fillStyle='rgba(10,8,6,.85)';}g.strokeStyle='#3a3028';g.lineWidth=2;g.beginPath();for(let j=0;j<h;j+=S){g.moveTo(w-26,j+S-12);g.lineTo(w-6,j+10);}g.stroke();},
  streetname(g,R,w,h,o){g.save();g.font='bold 22px sans-serif';g.fillStyle='rgba(230,225,210,.42)';g.textAlign='center';g.textBaseline='middle';if(h>w){g.translate(w/2,h/2);g.rotate(-Math.PI/2);g.fillText(o.name,0,0);}else g.fillText(o.name,w/2,h/2);g.restore();}
 };
 const FLAT=new Set(['blood','body','investigation','fire','gap','bikes','streetname','escape','cart']);
 const UP={tree:1,tent:.9,armor:.8,truck:.8,bus:.8,wreckbus:.8,shelf:1,fridge:1,stairs:1,sign:.6,tank:1,fence:.6,door:.9,kiosk:.8,shelter:.9,pump:.9,cart2:.8,pallet:.6,crate:.6,fire:.6};
 const NOLABEL=new Set(['sign','streetname','door','investigation','fire']);
 function handles(o){return !!F[o.kind];}
 function objectTexture(scene,o,g,open){const up=UP[o.kind]??(FLAT.has(o.kind)?0:.5),w=g.w*S,h=g.h*S;
  const key='o-'+o.kind+'-'+o.id+'-'+g.w+'x'+g.h+(o.kind==='door'?(open?'-open':'-shut'):'');
  const k2=add(scene,key,()=>{const cv=mk(w,h+up*S),ctx=cv.getContext('2d');ctx.translate(0,up*S);F[o.kind](ctx,rng(hash(o.x,o.y,o.kind.length)),w,h,o,open);
   if(o.name&&!NOLABEL.has(o.kind)){ctx.font='bold 17px "Noto Serif TC",serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.9)';ctx.strokeText(o.name,w/2,h-14);ctx.fillStyle='#efe3c4';ctx.fillText(o.name,w/2,h-14);}
   return cv;});
  return{key:k2,up};}

 /* ---------- 夜間打光 ---------- */
 function lightTextures(scene,f){const mkey='st-light-'+f.id,gkey='st-glow-'+f.id;if(scene.textures.exists(mkey))return{light:mkey,glow:gkey};
  const W=f.cols*L,H=f.rows*L,lm=mk(W,H),g=lm.getContext('2d');g.fillStyle='#44475a';g.fillRect(0,0,W,H);
  // 屋頂比地面亮一點（沒有被路燈照到的地方也看得出建築輪廓）
  g.fillStyle='rgba(30,30,40,.6)';for(let r=0;r<f.rows;r++)for(let c=0;c<f.cols;c++)if(f.tiles[r*f.cols+c]==='wall')g.fillRect(c*L,r*L,L,L);
  const ls=(f.lights||[]).map(([x,y,rad,col])=>({x:x+.5,y:y+.5,rad,col}));
  for(const o of f.objects||[])if(o.kind==='fire')ls.push({x:o.x-.5,y:o.y-.5,rad:2.2,col:[255,120,40]});
  g.globalCompositeOperation='lighter';
  for(const Lt of ls){const x=Lt.x*L,y=Lt.y*L,rad=Lt.rad*L,[cr,cg,cb]=Lt.col,q=g.createRadialGradient(x,y,2,x,y,rad);q.addColorStop(0,`rgba(${cr},${cg},${cb},.85)`);q.addColorStop(.5,`rgba(${cr},${cg},${cb},.35)`);q.addColorStop(1,`rgba(${cr},${cg},${cb},0)`);g.fillStyle=q;g.fillRect(x-rad,y-rad,rad*2,rad*2);}
  const gl=mk(W,H),gg=gl.getContext('2d');for(const Lt of ls){const x=Lt.x*L,y=Lt.y*L,q=gg.createRadialGradient(x,y,0,x,y,L*(Lt.col[1]<150?1.4:.7));q.addColorStop(0,`rgba(${Lt.col[0]},${Lt.col[1]},${Lt.col[2]},${Lt.col[1]<150?.4:.22})`);q.addColorStop(1,'rgba(0,0,0,0)');gg.fillStyle=q;gg.fillRect(x-2*L,y-2*L,L*4,L*4);}
  scene.textures.addCanvas(mkey,lm);scene.textures.addCanvas(gkey,gl);return{light:mkey,glow:gkey};}

 window.ZERO_CASE_PROCEDURAL_STREET=Object.freeze({enabled:f=>!off&&!!f&&FLOORS.has(f.id),cellTexture,handles,objectTexture,lightTextures});
})();
