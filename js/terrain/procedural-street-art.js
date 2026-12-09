/* ZeroCase — 街區程式繪製地形（與旅館三樓同一套 3/4 視角、經典惡靈古堡夜景風）。
   只提供貼圖給 js/terrain/phaser-terrain.js；不讀寫存檔、不碰碰撞、輸入、鏡頭或戰鬥。
   地圖資料在 js/exploration/street-layout-data.js（由 scripts/street/build-street-layout.cjs 產生）。
   設計單位：一格 96；實際貼圖 192 像素（Q=2），手機上放大也不會糊。 */
(function(){'use strict';
 const FLOORS=new Set(['district_street']);
 let off=false;try{off=/[?&]art=old\b/.test(location.search);}catch(e){}
 const B=96,Q=2,L=32;
 const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c;};
 const cv=(w,h)=>{const c=mk(w*Q,h*Q),g=c.getContext('2d');g.scale(Q,Q);return[c,g];};
 function rng(seed){let s=(Math.abs(seed|0)%2147483646)+1;return()=>(s=(s*16807)%2147483647)/2147483647;}
 const hash=(a,b,c=0)=>((a*73856093)^(b*19349663)^(c*83492791))>>>0;
 const hx=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255];};
 const shade=(hex,a)=>{const[r,g,b]=hx(hex),f=v=>Math.max(0,Math.min(255,Math.round(v*a)));return`rgb(${f(r)},${f(g)},${f(b)})`;};
 const rgba=(hex,a)=>{const[r,g,b]=hx(hex);return`rgba(${r},${g},${b},${a})`;};
 function add(scene,key,draw){key='st2-'+key;if(scene.textures.exists(key))return key;scene.textures.addCanvas(key,draw());return key;}
 const T=(f,r,c)=>r>=0&&c>=0&&r<f.rows&&c<f.cols?f.tiles[r*f.cols+c]:'wall';
 const STY=(f,r,c)=>r>=0&&c>=0&&r<f.rows&&c<f.cols?(f.styles?.[r*f.cols+c]||''):'';
 const DEC=(f,r,c)=>(f.decos?.[r*f.cols+c]||'').split('|')[0];

 /* ---------- 共用筆刷 ---------- */
 function noise(g,R,x,y,w,h,cell,alpha,mode){const nw=Math.max(1,Math.ceil(w/cell)),nh=Math.max(1,Math.ceil(h/cell)),c=mk(nw,nh),cg=c.getContext('2d'),d=cg.createImageData(c.width,c.height);
  for(let i=0;i<d.data.length;i+=4){const v=R()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255;}cg.putImageData(d,0,0);
  g.save();g.globalAlpha=alpha;g.globalCompositeOperation=mode||'overlay';g.imageSmoothingEnabled=cell>1.5;g.drawImage(c,x,y,w,h);g.restore();}
 function speck(g,R,x,y,w,h,n,cols,s0,s1,a=1){g.save();g.globalAlpha=a;for(let i=0;i<n;i++){g.fillStyle=cols[(R()*cols.length)|0];const s=s0+R()*(s1-s0);g.fillRect(x+R()*w,y+R()*h,s,s*(.6+R()*.8));}g.restore();}
 function blob(g,x,y,rx,ry,col,a){g.save();g.translate(x,y);g.scale(1,ry/rx);const q=g.createRadialGradient(0,0,0,0,0,rx);q.addColorStop(0,col+a+')');q.addColorStop(.6,col+(a*.55)+')');q.addColorStop(1,col+'0)');g.fillStyle=q;g.fillRect(-rx,-rx,rx*2,rx*2);g.restore();}
 function crack(g,R,x,y,len,ang,w=1.1){g.save();g.lineCap='round';const pts=[[x,y]];let a=ang;for(let i=0;i<len;i+=5){a+=(R()-.5)*.9;x+=Math.cos(a)*5;y+=Math.sin(a)*5;pts.push([x,y]);}
  g.strokeStyle='rgba(255,255,255,.07)';g.lineWidth=w+.8;g.beginPath();pts.forEach(([px,py],i)=>i?g.lineTo(px+.7,py+.7):g.moveTo(px+.7,py+.7));g.stroke();
  g.strokeStyle='rgba(6,6,6,.75)';g.lineWidth=w;g.beginPath();pts.forEach(([px,py],i)=>i?g.lineTo(px,py):g.moveTo(px,py));g.stroke();
  if(len>20&&R()<.6){const p=pts[(pts.length/2)|0];g.restore();crack(g,R,p[0],p[1],len*.4,ang+(R()<.5?1:-1)*(.8+R()*.6),w*.7);return;}g.restore();}
 function rr(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
 function vgrad(g,y0,y1,stops){const q=g.createLinearGradient(0,y0,0,y1);stops.forEach(([o,c])=>q.addColorStop(o,c));return q;}
 function glass(g,x,y,w,h,lit,R){if(lit){g.fillStyle=vgrad(g,y,y+h,[[0,'#f4d79a'],[1,'#b9823e']]);g.fillRect(x,y,w,h);g.fillStyle='rgba(60,30,10,.35)';for(let i=y+3;i<y+h;i+=4)g.fillRect(x,i,w,1.4);
   if(R()<.5){g.fillStyle='rgba(40,20,8,.55)';g.beginPath();g.ellipse(x+w*(.3+R()*.4),y+h*.45,w*.12,h*.22,0,0,7);g.fill();g.fillRect(x+w*.3,y+h*.55,w*.3,h*.45);}return;}
  g.fillStyle=vgrad(g,y,y+h,[[0,'#2c3c4c'],[.5,'#121a22'],[1,'#0a0e12']]);g.fillRect(x,y,w,h);
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle='rgba(170,200,225,.16)';g.beginPath();g.moveTo(x+w*.15,y);g.lineTo(x+w*.45,y);g.lineTo(x+w*.1,y+h);g.lineTo(x-w*.2,y+h);g.fill();g.fillStyle='rgba(170,200,225,.08)';g.beginPath();g.moveTo(x+w*.6,y);g.lineTo(x+w*.7,y);g.lineTo(x+w*.4,y+h);g.lineTo(x+w*.3,y+h);g.fill();g.restore();}

 /* ---------- 地面 ---------- */
 function asphalt(g,R,base,v){g.fillStyle=base;g.fillRect(0,0,B,B);noise(g,R,0,0,B,B,24,.22);noise(g,R,0,0,B,B,6,.28);noise(g,R,0,0,B,B,.6,.32);
  speck(g,R,0,0,B,B,170,['rgba(170,168,160,.45)','rgba(120,118,112,.5)','rgba(0,0,0,.5)'],.5,1.4);
  if(R()<.35){g.fillStyle=rgba(base,.0);const px=R()*50,py=R()*50,pw=26+R()*34,ph=18+R()*30;g.fillStyle='rgba(0,0,0,.16)';g.fillRect(px,py,pw,ph);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=1;g.strokeRect(px,py,pw,ph);}
  if(R()<.5)crack(g,R,R()*B,R()*B,20+R()*50,R()*6.3);
  if(R()<.3)blob(g,R()*B,R()*B,10+R()*16,6+R()*10,'rgba(6,6,8,',.45);
  if(v%3===0){g.fillStyle='rgba(0,0,0,.12)';g.fillRect(0,22,B,12);g.fillRect(0,62,B,12);}}
 function slabs(g,R,v){const P=B/2;for(let i=0;i<2;i++)for(let j=0;j<2;j++){const x=i*P,y=j*P,t=.86+R()*.2;g.fillStyle=shade('#6f6c65',t);g.fillRect(x,y,P,P);}
  noise(g,R,0,0,B,B,16,.2);noise(g,R,0,0,B,B,3,.22);noise(g,R,0,0,B,B,.6,.25);speck(g,R,0,0,B,B,60,['rgba(30,28,24,.5)','rgba(160,156,146,.4)'],.5,1.2);
  for(const k of[0,P]){g.fillStyle='rgba(20,18,15,.7)';g.fillRect(0,k,B,1.6);g.fillRect(k,0,1.6,B);g.fillStyle='rgba(255,250,235,.08)';g.fillRect(0,k+1.6,B,1);g.fillRect(k+1.6,0,1,B);}
  if(R()<.3){g.fillStyle='rgba(70,90,40,.35)';for(let i=0;i<14;i++)g.fillRect(P-2+R()*4,R()*B,1.2,2);}
  if(R()<.35)blob(g,R()*B,R()*B,8+R()*14,5+R()*9,'rgba(24,20,16,',.35);
  if(R()<.4)crack(g,R,R()*B,R()*B,12+R()*20,R()*6.3,.8);
  speck(g,R,0,0,B,B,6,['rgba(40,38,36,.8)'],1.8,2.6);}
 function curbs(g,R,m){ // m: 1=上方是馬路 2=左 4=右 8=下
  const top=(x,y,w,h)=>{g.fillStyle='#8b877e';g.fillRect(x,y,w,h);noise(g,R,x,y,w,h,1,.3);g.fillStyle='rgba(255,250,235,.18)';g.fillRect(x,y,w,1);for(let i=x;i<x+w;i+=24){g.fillStyle='rgba(0,0,0,.35)';g.fillRect(i,y,1,h);}};
  if(m&8){top(0,B-12,B,6);g.fillStyle=vgrad(g,B-6,B,[[0,'#5a564f'],[1,'#34312c']]);g.fillRect(0,B-6,B,6);}
  if(m&1){top(0,0,B,7);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(0,7,B,1.5);}
  if(m&2){g.save();g.translate(0,0);top(0,0,7,B);g.restore();}
  if(m&4){top(B-7,0,7,B);}}
 function gutter(g,R,m){ // 馬路靠路緣的一側：深色溼溝＋路緣投下的影子
  if(m&1){g.fillStyle=vgrad(g,0,14,[[0,'rgba(0,0,0,.55)'],[1,'rgba(0,0,0,0)']]);g.fillRect(0,0,B,14);g.fillStyle='rgba(20,24,30,.5)';g.fillRect(0,0,B,5);}
  if(m&8){g.fillStyle='rgba(20,24,30,.45)';g.fillRect(0,B-6,B,6);}
  if(m&2){g.fillStyle='rgba(20,24,30,.45)';g.fillRect(0,0,6,B);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(6,0,6,B);}
  if(m&4){g.fillStyle='rgba(20,24,30,.45)';g.fillRect(B-6,0,6,B);}}
 function alley(g,R){g.fillStyle='#3b3833';g.fillRect(0,0,B,B);noise(g,R,0,0,B,B,20,.3);noise(g,R,0,0,B,B,4,.3);noise(g,R,0,0,B,B,.6,.3);
  for(let i=0;i<3;i++)blob(g,R()*B,R()*B,14+R()*20,8+R()*12,'rgba(14,12,10,',.45);
  if(R()<.5)blob(g,R()*B,R()*B,12+R()*12,6+R()*6,'rgba(60,70,80,',.25);
  crack(g,R,R()*B,R()*B,30+R()*40,R()*6.3);speck(g,R,0,0,B,B,40,['rgba(90,70,40,.5)','rgba(20,20,20,.6)'],.6,1.6);}
 function grass(g,R){g.fillStyle='#212b18';g.fillRect(0,0,B,B);noise(g,R,0,0,B,B,14,.35);noise(g,R,0,0,B,B,2,.3);
  for(let i=0;i<3;i++)blob(g,R()*B,R()*B,8+R()*12,6+R()*8,'rgba(50,40,28,',.5);
  g.lineCap='round';for(let i=0;i<220;i++){const x=R()*B,y=R()*B,l=3+R()*6,c=R();g.strokeStyle=c<.3?'#3e5530':c<.6?'#2c3e22':c<.85?'#1a2412':'#56693c';g.lineWidth=.7+R()*.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*4,y-l);g.stroke();}
  speck(g,R,0,0,B,B,10,['#6a4a22','#7a5a28','#4a3018'],1.5,3);}
 function lino(g,R,v){for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=(i+j+v)%2?'#7d7a72':'#a5a197';g.fillRect(i*24,j*24,24,24);}
  noise(g,R,0,0,B,B,12,.18);noise(g,R,0,0,B,B,.6,.22);g.fillStyle='rgba(0,0,0,.18)';for(let k=0;k<=B;k+=24){g.fillRect(0,k,B,.8);g.fillRect(k,0,.8,B);}
  for(let i=0;i<2;i++)blob(g,R()*B,R()*B,10+R()*18,6+R()*10,'rgba(50,40,25,',.3);
  g.fillStyle=vgrad(g,0,B,[[0,'rgba(255,255,255,.08)'],[1,'rgba(255,255,255,0)']]);g.fillRect(0,0,B,B);
  if(R()<.35){g.fillStyle='rgba(30,25,20,.35)';for(let i=0;i<4;i++){const x=20+i*16+R()*6,y=10+i*20;g.beginPath();g.ellipse(x,y,3,6,.3,0,7);g.fill();}}}
 function wood(g,R,v){const P=B/4;for(let i=0;i<4;i++){const py=i*P;g.fillStyle=shade(['#6a3e24','#5f3820','#714428','#57331e'][(i+v)%4],.9+R()*.15);g.fillRect(0,py,B,P);
   noise(g,R,0,py,B,P,1.5,.45,'overlay');g.fillStyle=vgrad(g,py,py+P,[[0,'rgba(255,225,190,.1)'],[.2,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.3)']]);g.fillRect(0,py,B,P);g.fillStyle='#150903';g.fillRect(0,py+P-1.2,B,1.2);g.fillRect(((i*37+v*13)%70)+10,py,1.2,P);}
  noise(g,R,0,0,B,B,3,.3,'multiply');}
 function paint(g,R,draw){const[c,pg]=cv(B,B);pg.fillStyle='rgba(205,200,186,.55)';draw(pg);pg.globalCompositeOperation='destination-out';noise(pg,R,0,0,B,B,2,.35,'destination-out');speck(pg,R,0,0,B,B,260,['rgba(0,0,0,.7)'],.6,2.4);g.drawImage(c,0,0,B,B);}
 function deco(g,R,d){
  if(d==='cl-h'||d==='cl-hm'){const y=d==='cl-h'?0:B/2;g.save();g.fillStyle='rgba(205,165,55,.85)';g.fillRect(0,y-4,B,3);g.fillRect(0,y+1,B,3);g.globalCompositeOperation='destination-out';speck(g,R,0,y-4,B,8,60,['rgba(0,0,0,.6)'],.6,2);g.restore();}
  if(d==='cl-v'){g.save();g.fillStyle='rgba(205,165,55,.85)';g.fillRect(B-4,0,3,B);g.fillRect(B+1,0,3,B);g.globalCompositeOperation='destination-out';speck(g,R,B-4,0,8,B,60,['rgba(0,0,0,.6)'],.6,2);g.restore();}
  if(d==='zb-v')paint(g,R,p=>{for(let i=6;i<B;i+=22)p.fillRect(i,6,12,B-12);});
  if(d==='zb-h')paint(g,R,p=>{for(let j=6;j<B;j+=22)p.fillRect(6,j,B-12,12);});
  if(d==='stall')paint(g,R,p=>p.fillRect(3,0,3,B));
  if(d==='median'){g.fillStyle='#4c4943';g.fillRect(0,B/2-16,B,32);g.fillStyle='#7a766d';g.fillRect(0,B/2-16,B,3);g.fillStyle='#2f2c27';g.fillRect(0,B/2+13,B,3);
   g.fillStyle='#24301b';g.fillRect(0,B/2-12,B,24);for(let i=0;i<4;i++){const x=10+i*24+R()*6;g.fillStyle='#1b2614';g.beginPath();g.arc(x,B/2,9,0,7);g.fill();g.fillStyle='#34492a';g.beginPath();g.arc(x-2,B/2-3,6,0,7);g.fill();}}}
 function ao(g,m){const sh=(x0,y0,x1,y1,x,y,w,h,a)=>{const q=g.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,`rgba(0,0,0,${a})`);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x,y,w,h);};
  if(m&1)sh(0,0,0,34,0,0,B,34,.7);if(m&2)sh(0,0,22,0,0,0,22,B,.45);if(m&4)sh(B,0,B-22,0,B-22,0,22,B,.45);}

 /* ---------- 建築 ---------- */
 const ST={hotel:{roof:'#3a3c40',face:'#b3a585',cap:'#d6cbb0',base:'#4f3d2b',trim:'#6a1a14'},brick:{roof:'#3c2c26',face:'#7a3a2a',cap:'#a08672',base:'#2e1c16',trim:'#2e1c16'},
  conc:{roof:'#3a3b3d',face:'#7a7972',cap:'#9a9890',base:'#3c3b37',trim:'#4a4945'},shop:{roof:'#3b3936',face:'#6d675c',cap:'#8f897d',base:'#34302b',trim:'#3a2c20'},
  store:{roof:'#3c4045',face:'#c6c9c4',cap:'#e4e6e2',base:'#4a4f55',trim:'#1d6a7a'},fire:{roof:'#4a2220',face:'#8f2b22',cap:'#c9b8a0',base:'#3a1410',trim:'#c9b8a0'},
  police:{roof:'#2c3240',face:'#525d72',cap:'#8a94a6',base:'#22293a',trim:'#1d2a4a'},mall:{roof:'#393b40',face:'#8e8b84',cap:'#b3b0a7',base:'#45433f',trim:'#a06a30'}};
 function roof(g,R,s,m,feat){g.fillStyle=s.roof;g.fillRect(0,0,B,B);noise(g,R,0,0,B,B,22,.25);noise(g,R,0,0,B,B,4,.25);noise(g,R,0,0,B,B,.6,.3);
  speck(g,R,0,0,B,B,90,['rgba(150,145,135,.35)','rgba(0,0,0,.45)'],.6,1.6);
  g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,31,B,1.2);g.fillRect(0,63,B,1.2);g.fillStyle='rgba(255,255,255,.05)';g.fillRect(0,32.2,B,1);g.fillRect(0,64.2,B,1);
  if(R()<.45)blob(g,R()*B,R()*B,12+R()*22,8+R()*12,'rgba(10,10,12,',.4);
  if(feat===1&&!m){ // 冷氣主機
   blob(g,52,66,30,10,'rgba(0,0,0,',.6);g.fillStyle=vgrad(g,44,66,[[0,'#7c8086'],[1,'#4a4d52']]);g.fillRect(20,44,56,22);g.fillStyle='#9a9ea4';g.fillRect(20,20,56,24);noise(g,R,20,20,56,46,1,.2);
   g.fillStyle='#2a2c30';g.beginPath();g.arc(48,32,10,0,7);g.fill();g.strokeStyle='#777';g.lineWidth=1;for(let a=0;a<6.3;a+=.8){g.beginPath();g.moveTo(48,32);g.lineTo(48+Math.cos(a)*10,32+Math.sin(a)*10);g.stroke();}g.beginPath();g.arc(48,32,10,0,7);g.stroke();
   g.fillStyle='rgba(0,0,0,.3)';for(let x=24;x<74;x+=4)g.fillRect(x,48,2,14);}
  if(feat===2&&!m){for(const[x,y,r]of[[30,40,7],[62,58,5],[44,70,4]]){blob(g,x+6,y+6,r+6,r+3,'rgba(0,0,0,',.6);g.fillStyle='#6a6c70';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#1a1a1c';g.beginPath();g.arc(x,y,r-2,0,7);g.fill();g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.arc(x-1,y-1,r,3.6,5.2);g.lineWidth=1.5;g.strokeStyle='rgba(255,255,255,.25)';g.stroke();}}
  if(feat===3&&!m){g.fillStyle='rgba(0,0,0,.5)';g.fillRect(22,26,56,48);g.fillStyle='#55585c';g.fillRect(18,20,56,48);glass(g,22,24,48,40,false,R);g.fillStyle='#55585c';g.fillRect(44,24,3,40);}
  if(feat===4&&!m){blob(g,52,62,26,10,'rgba(0,0,0,',.6);g.fillStyle='#5a5c60';g.fillRect(26,30,44,30);g.fillStyle='#4a4c50';g.fillRect(26,22,44,8);g.fillStyle='#2a2c30';g.fillRect(34,38,28,22);g.fillStyle='#8a8c90';g.fillRect(56,46,3,3);}
  // 女兒牆：外緣一圈加高的壓頂，向內投影
  const cap=(x,y,w,h)=>{g.fillStyle=s.cap;g.fillRect(x,y,w,h);noise(g,R,x,y,w,h,1,.25);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x,y,w,1);};
  const sh=(x0,y0,x1,y1,x,y,w,h)=>{const q=g.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,'rgba(0,0,0,.6)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x,y,w,h);};
  if(m&1){sh(0,9,0,26,0,9,B,17);cap(0,0,B,9);}if(m&2){sh(9,0,24,0,9,0,15,B);cap(0,0,9,B);}if(m&4){sh(B-9,0,B-22,0,B-22,0,13,B);cap(B-9,0,9,B);}}
 function material(g,R,s,st,y0,y1){const h=y1-y0;g.fillStyle=s.face;g.fillRect(0,y0,B,h);
  if(st==='brick'){for(let j=y0,row=0;j<y1;j+=6,row++)for(let i=-(row%2)*8;i<B;i+=16){g.fillStyle=shade('#7a3a2a',.78+R()*.35);g.fillRect(i+.8,j+.8,14.4,4.4);}g.fillStyle='rgba(40,30,25,.25)';noise(g,R,0,y0,B,h,1,.35);}
  else if(st==='hotel'||st==='fire'){noise(g,R,0,y0,B,h,10,.18);noise(g,R,0,y0,B,h,.7,.25);g.fillStyle='rgba(0,0,0,.14)';for(let j=y0+16;j<y1;j+=16)g.fillRect(0,j,B,1.2);}
  else if(st==='store'||st==='police'){for(let j=y0;j<y1;j+=12)for(let i=(j/12|0)%2*6;i<B;i+=24){g.fillStyle=shade(s.face,.92+R()*.1);g.fillRect(i,j,23,11);}noise(g,R,0,y0,B,h,.7,.22);}
  else{noise(g,R,0,y0,B,h,14,.2);noise(g,R,0,y0,B,h,.7,.28);g.fillStyle='rgba(0,0,0,.16)';g.fillRect(B/2,y0,1,h);}
  for(let i=0;i<3;i++){const x=R()*B,q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,'rgba(20,16,10,.0)');q.addColorStop(.3,'rgba(20,16,10,.28)');q.addColorStop(1,'rgba(20,16,10,.05)');g.fillStyle=q;g.fillRect(x,y0,3+R()*8,h);}}
 function windowUnit(g,R,s,x,y,w,h,lit,v){g.fillStyle='rgba(0,0,0,.45)';g.fillRect(x-4,y-4,w+8,h+8);g.fillStyle=shade(s.cap,.75);g.fillRect(x-3,y-3,w+6,h+6);
  if(!lit&&v%5===0){g.fillStyle='#120e0a';g.fillRect(x,y,w,h);for(let i=0;i<4;i++){g.save();g.translate(x+w/2,y+6+i*(h-8)/3.4);g.rotate((R()-.5)*.25);g.fillStyle=shade('#7a5a3a',.75+R()*.3);g.fillRect(-w/2-2,-4,w+4,8);g.fillStyle='#2a2a2a';g.fillRect(-w/2+2,-1,2,2);g.fillRect(w/2-4,-1,2,2);g.restore();}}
  else{glass(g,x,y,w,h,lit,R);if(!lit&&v%5===1){g.strokeStyle='rgba(210,230,240,.6)';g.lineWidth=.8;for(let k=0;k<6;k++){g.beginPath();g.moveTo(x+w*.4,y+h*.4);g.lineTo(x+R()*w,y+R()*h);g.stroke();}g.fillStyle='#05080a';g.beginPath();g.moveTo(x+w*.3,y+h*.3);g.lineTo(x+w*.55,y+h*.35);g.lineTo(x+w*.45,y+h*.6);g.fill();}
   g.fillStyle=shade(s.cap,.7);g.fillRect(x+w/2-1.2,y,2.4,h);g.fillRect(x,y+h*.45,w,2.2);}
  g.fillStyle=s.cap;g.fillRect(x-6,y+h+3,w+12,4);g.fillStyle='rgba(0,0,0,.45)';g.fillRect(x-6,y+h+7,w+12,3);
  if(v%7===2){g.fillStyle='rgba(0,0,0,.4)';g.fillRect(x+w-14,y+h+10,26,4);g.fillStyle='#b8b8b2';g.fillRect(x+w-16,y+h+10-14,26,14);g.fillStyle='rgba(0,0,0,.35)';for(let k=0;k<5;k++)g.fillRect(x+w-14+k*5,y+h-1,2,10);g.fillStyle='rgba(30,20,10,.35)';g.fillRect(x+w-6,y+h+14,2,20);}}
 function face(g,R,s,st,d,inner,v){const CAP=13;
  material(g,R,s,st,CAP,B-14);
  if(inner){g.fillStyle=shade(s.face,.75);g.fillRect(0,B-40,B,26);g.fillStyle='rgba(255,255,255,.1)';g.fillRect(0,B-40,B,1.5);}
  g.fillStyle=s.cap;g.fillRect(0,0,B,CAP);noise(g,R,0,0,B,CAP,1,.25);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(0,0,B,1.2);g.fillStyle=shade(s.cap,.7);g.fillRect(0,CAP-3,B,3);
  g.fillStyle=vgrad(g,CAP,CAP+10,[[0,'rgba(0,0,0,.55)'],[1,'rgba(0,0,0,0)']]);g.fillRect(0,CAP,B,10);
  if(d==='win'||d==='winlit')windowUnit(g,R,s,24,28,48,38,d==='winlit',v);
  if(d==='shopwin'){g.fillStyle='#1c140c';g.fillRect(4,22,B-8,B-40);g.fillStyle=vgrad(g,26,B-22,[[0,'#ffd9a0'],[1,'#c07a3a']]);g.fillRect(8,26,B-16,B-48);g.fillStyle='rgba(60,30,10,.5)';for(let i=0;i<3;i++)g.fillRect(14+i*26,B-40,18,18);g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.moveTo(14,26);g.lineTo(30,26);g.lineTo(18,B-22);g.lineTo(8,B-22);g.fill();g.fillStyle='#1c140c';g.fillRect(B/2-1.5,26,3,B-48);}
  if(d==='hoteldoor'){g.fillStyle='#2a1c10';g.fillRect(6,24,B-12,B-24);g.fillStyle=vgrad(g,30,B,[[0,'#ffe0a8'],[1,'#c88a48']]);g.fillRect(12,30,B-24,B-30);g.fillStyle='#b89048';g.fillRect(B/2-2,30,4,B-30);g.fillRect(12,30,B-24,3);g.fillStyle='rgba(60,35,15,.5)';g.fillRect(B/2-12,56,6,10);g.fillRect(B/2+6,56,6,10);
   g.fillStyle=vgrad(g,12,28,[[0,'#8a2a20'],[1,'#4a120c']]);g.beginPath();g.moveTo(0,14);g.lineTo(B,14);g.lineTo(B+4,28);g.lineTo(-4,28);g.fill();for(let i=0;i<B;i+=12){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(i,14,6,14);}}
  if(d==='garage'){g.fillStyle='#5a120e';g.fillRect(2,18,B-4,B-18);g.fillStyle=vgrad(g,22,B,[[0,'#d8d6d0'],[1,'#8a8882']]);g.fillRect(7,22,B-14,B-22);for(let j=26;j<B;j+=7){g.fillStyle='rgba(0,0,0,.3)';g.fillRect(7,j,B-14,1.2);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(7,j+1.2,B-14,.8);}glass(g,14,30,B-28,8,true,R);}
  if(!d&&!inner&&v%4===3){g.fillStyle='#2e2a26';g.fillRect(B-14,CAP,6,B-CAP);g.fillStyle='rgba(255,255,255,.15)';g.fillRect(B-14,CAP,1.5,B-CAP);for(let j=CAP+14;j<B;j+=26){g.fillStyle='#24201c';g.fillRect(B-16,j,10,3);}}
  // 牆腳：深色石材＋往上漸淡的污漬，偶爾有塗鴉
  g.fillStyle=s.base;g.fillRect(0,B-14,B,14);noise(g,R,0,B-14,B,14,1,.3);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,B-14,B,1);
  g.fillStyle=vgrad(g,B-38,B-14,[[0,'rgba(20,16,12,0)'],[1,'rgba(20,16,12,.45)']]);g.fillRect(0,B-38,B,24);
  if(!inner&&!d.includes('door')&&d!=='garage'&&v%6===4&&st!=='hotel'){const cols=['#d8402a','#3a8ad8','#e8d030','#e8e8e8','#38c060'];g.save();g.lineCap='round';g.lineJoin='round';for(let k=0;k<3;k++){g.strokeStyle=cols[(v+k)%5];g.globalAlpha=.75;g.lineWidth=3-k*.6;g.beginPath();let x=12+R()*10,y=B-30;g.moveTo(x,y);for(let i=0;i<7;i++){x+=6+R()*6;y=B-22-R()*20;g.quadraticCurveTo(x-4,y+R()*10-5,x,y);}g.stroke();}g.restore();}
  g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,B-2,B,2);}
 function innerTop(g,R,s){g.fillStyle=shade(s.cap,.55);g.fillRect(0,0,B,B);noise(g,R,0,0,B,B,1,.3);g.strokeStyle='rgba(255,240,220,.14)';g.lineWidth=2;g.strokeRect(3,3,B-6,B-6);g.strokeStyle='rgba(0,0,0,.5)';g.strokeRect(7,7,B-14,B-14);}

 function cellTexture(scene,f,r,c){const t=T(f,r,c),sty=STY(f,r,c),[st,inner]=sty.split(':'),s=ST[st]||ST.conc,v=hash(r,c,7)%8,d=DEC(f,r,c);
  if(t==='wall'){const below=T(f,r+1,c);
   if(r+1<f.rows&&below!=='wall')return add(scene,'face-'+st+'-'+(inner?'i':'o')+'-'+(inner?'':d)+'-'+v,()=>{const[cvs,g]=cv(B,B);face(g,rng(hash(v,st.length,3)),s,st,inner?'':d,!!inner,v);return cvs;});
   if(inner)return add(scene,'in-'+st+'-'+(v%3),()=>{const[cvs,g]=cv(B,B);innerTop(g,rng(v+3),s);return cvs;});
   const same=(rr2,cc)=>T(f,rr2,cc)==='wall'&&STY(f,rr2,cc)===sty,m=(same(r-1,c)?0:1)|(same(r,c-1)?0:2)|(same(r,c+1)?0:4),fh=hash(r,c,19)%26,feat=m?0:(fh<4?fh+1:0);
   return add(scene,'roof-'+st+'-'+m+'-'+feat+'-'+(v%3),()=>{const[cvs,g]=cv(B,B);roof(g,rng(hash(v,feat,5)),s,m,feat);return cvs;});}
  const isW=(rr2,cc)=>T(f,rr2,cc)==='wall',am=(isW(r-1,c)?1:0)|(isW(r,c-1)?2:0)|(isW(r,c+1)?4:0);
  const isRoad=(rr2,cc)=>T(f,rr2,cc)==='road',isWalk=(rr2,cc)=>T(f,rr2,cc)==='walk';
  const cm=t==='walk'?(isRoad(r-1,c)?1:0)|(isRoad(r,c-1)?2:0)|(isRoad(r,c+1)?4:0)|(isRoad(r+1,c)?8:0):0;
  const gm=t==='road'?(isWalk(r-1,c)?1:0)|(isWalk(r,c-1)?2:0)|(isWalk(r,c+1)?4:0)|(isWalk(r+1,c)?8:0):0;
  return add(scene,'g-'+t+'-'+(v%6)+'-'+d+'-'+am+'-'+cm+'-'+gm,()=>{const[cvs,g]=cv(B,B),R=rng(hash(v%6,t.length,d.length+1));
   if(t==='road')asphalt(g,R,'#2a2b2e',v);else if(t==='lot')asphalt(g,R,'#333436',v);else if(t==='walk')slabs(g,R,v);else if(t==='alley')alley(g,R);else if(t==='tile')lino(g,R,v);else if(t==='wood')wood(g,R,v);else grass(g,R);
   if(gm)gutter(g,R,gm);deco(g,R,d);if(cm)curbs(g,R,cm);ao(g,am);return cvs;});}

 /* ---------- 物件 ---------- */
 function box(g,x,y,w,d,H,top,front,noShadow){const fh=H*B*.5;
  if(!noShadow)blob(g,x+w/2+5,y+d,w*.62,10,'rgba(0,0,0,',.6);
  g.fillStyle=front;g.fillRect(x,y+d-fh,w,fh);g.fillStyle=vgrad(g,y+d-fh,y+d,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.35)']]);g.fillRect(x,y+d-fh,w,fh);
  g.fillStyle=top;g.fillRect(x,y-fh,w,d);g.fillStyle='rgba(255,240,220,.16)';g.fillRect(x,y-fh,w,1.5);g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=1;g.strokeRect(x+.5,y-fh+.5,w-1,d+fh-1);
  return{tx:x,ty:y-fh,fy:y+d-fh,fh};}
 function soot(g,R,x,y,w,h){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle='rgba(12,10,8,.55)';g.fillRect(x,y,w,h);noise(g,R,x,y,w,h,3,.5,'multiply');speck(g,R,x,y,w,h,80,['#6a3a1a','#8a4a20','#1a1a1a','#3a3a3a'],1,3,.8);g.restore();}
 function wheel(g,x,y,rx,ry){g.fillStyle='#0c0c0d';g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.fillStyle='#55585c';g.beginPath();g.ellipse(x,y,rx*.5,ry*.55,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.ellipse(x-1,y-1,rx*.3,ry*.3,0,0,7);g.fill();}
 function carH(g,R,w,h,P){const tall=P.kind==='bus'||P.kind==='wreckbus',x0=6,x1=w-6,Ln=x1-x0,Hf=tall?42:24,D=tall?40:36,yb=h-12,yt=yb-Hf-D,col=P.col;
  blob(g,(x0+x1)/2+6,yb,Ln*.56,13,'rgba(0,0,0,',.7);
  rr(g,x0,yb-Hf-4,Ln,Hf+4,tall?5:10);g.fillStyle=vgrad(g,yb-Hf,yb,[[0,shade(col,.9)],[.55,shade(col,.7)],[1,shade(col,.42)]]);g.fill();
  rr(g,x0+1,yt,Ln-2,D+6,tall?5:14);g.fillStyle=vgrad(g,yt,yt+D,[[0,shade(col,1.3)],[1,shade(col,1)]]);g.fill();
  g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x0+10,yt+2,Ln-20,1.5);
  if(tall){for(let x=x0+8;x<x1-14;x+=22){glass(g,x,yb-Hf+5,18,15,R()<.2,R);}g.fillStyle='rgba(20,20,20,.8)';g.fillRect(x1-14,yb-Hf+4,10,Hf-8);
   g.fillStyle=P.kind==='bus'?'#e8e0c0':'#3a3530';g.fillRect(x0,yb-Hf+24,Ln,4);if(P.kind==='bus'){g.fillStyle='#d8a020';g.fillRect(x0+30,yb-Hf+30,60,8);g.fillStyle='#1a1a1a';g.fillRect(x1-40,yb-Hf-2,30,4);}
   for(let x=x0+20;x<x1-20;x+=70){g.fillStyle='#6a6e72';g.fillRect(x,yt+8,34,18);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x,yt+26,34,3);}
   wheel(g,x0+30,yb-2,13,7);wheel(g,x1-36,yb-2,13,7);}
  else{const c1=x0+Ln*.27,c2=x0+Ln*.73;
   g.fillStyle=vgrad(g,yt,yt+D,[[0,'#1a2530'],[1,'#0a0f14']]);g.beginPath();g.moveTo(c2-4,yt+5);g.lineTo(c2+10,yt+8);g.lineTo(c2+10,yt+D-2);g.lineTo(c2-4,yt+D+1);g.fill();g.beginPath();g.moveTo(c1+4,yt+5);g.lineTo(c1-6,yt+8);g.lineTo(c1-6,yt+D-2);g.lineTo(c1+4,yt+D+1);g.fill();
   g.fillStyle='rgba(180,210,230,.2)';g.fillRect(c2,yt+10,3,D-14);
   rr(g,c1+4,yt+4,c2-c1-8,D-2,6);g.fillStyle=vgrad(g,yt,yt+D,[[0,shade(col,1.35)],[1,shade(col,1.05)]]);g.fill();
   if(P.kind==='taxi'){g.fillStyle='#1a1a1a';g.fillRect((c1+c2)/2-12,yt+D/2-5,24,10);g.fillStyle='#ffe28a';g.font='bold 7px sans-serif';g.textAlign='center';g.fillText('TAXI',(c1+c2)/2,yt+D/2+2.5);}
   if(P.kind==='police'){g.fillStyle='#d02020';g.fillRect((c1+c2)/2-14,yt+D/2-4,13,8);g.fillStyle='#2050e0';g.fillRect((c1+c2)/2+1,yt+D/2-4,13,8);g.fillStyle='rgba(255,255,255,.4)';g.fillRect((c1+c2)/2-14,yt+D/2-4,28,1.5);}
   glass(g,c1-4,yb-Hf+1,c2-c1+8,9,false,R);g.fillStyle=shade(col,.5);g.fillRect((c1+c2)/2-1,yb-Hf+1,2,9);
   g.fillStyle='rgba(0,0,0,.35)';g.fillRect((c1+c2)/2,yb-Hf+11,1,Hf-14);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(c1+10,yb-Hf+14,6,1.5);g.fillRect((c1+c2)/2+8,yb-Hf+14,6,1.5);
   if(P.kind==='police'){g.fillStyle='#e8e8e4';g.fillRect(c1-6,yb-Hf+12,c2-c1+12,Hf-16);g.fillStyle='#1a2a5a';g.font='bold 7px sans-serif';g.textAlign='center';g.fillText('POLICE',(c1+c2)/2,yb-8);}
   g.fillStyle='#f4ecc0';g.fillRect(x1-4,yb-Hf+6,4,5);g.fillStyle='#a01818';g.fillRect(x0,yb-Hf+6,4,5);g.fillStyle='rgba(0,0,0,.6)';g.fillRect(x0,yb-6,Ln,3);
   wheel(g,x0+Ln*.18,yb-1,10,6);wheel(g,x0+Ln*.82,yb-1,10,6);}
  if(P.wreck){soot(g,R,x0,yt,Ln,yb-yt);g.fillStyle='rgba(255,120,40,.35)';for(let i=0;i<5;i++)g.fillRect(x0+R()*Ln,yt+R()*(yb-yt),2,2);}
  else if(R()<.35){g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=1.5;g.beginPath();g.moveTo(x0+Ln*.4,yb-Hf+3);g.lineTo(x0+Ln*.48,yb-Hf+12);g.lineTo(x0+Ln*.44,yb-4);g.stroke();}}
 function carV(g,R,w,h,P){const big=P.kind==='armor'||P.kind==='truck',cw=big?70:58,x0=(w-cw)/2,Hf=big?30:20,yt=8,yb=h-12,D=yb-Hf-yt,col=P.col;
  blob(g,w/2+6,yb,cw*.65,12,'rgba(0,0,0,',.7);
  if(big){g.fillStyle='#0e0e0f';for(let y=yt+20;y<yb-20;y+=(D)/2.2){g.fillRect(x0-5,y,6,24);g.fillRect(x0+cw-1,y,6,24);}}
  rr(g,x0,yt,cw,D+6,big?4:12);g.fillStyle=vgrad(g,yt,yt+D,[[0,shade(col,1.25)],[1,shade(col,1)]]);g.fill();
  rr(g,x0,yb-Hf-4,cw,Hf+4,big?3:8);g.fillStyle=vgrad(g,yb-Hf,yb,[[0,shade(col,.8)],[1,shade(col,.45)]]);g.fill();
  if(P.kind==='truck'){g.fillStyle=vgrad(g,yt,yt+32,[[0,shade(col,1.1)],[1,shade(col,.9)]]);g.fillRect(x0+4,yt+4,cw-8,30);glass(g,x0+8,yt+6,cw-16,10,false,R);g.fillStyle='#c8c8c0';g.fillRect(x0+2,yt+38,cw-4,D-34);g.fillStyle='rgba(0,0,0,.18)';for(let y=yt+46;y<yb-Hf;y+=10)g.fillRect(x0+2,y,cw-4,1.5);g.fillStyle='rgba(30,30,30,.6)';g.font='bold 9px sans-serif';g.textAlign='center';g.fillText('MOVING',w/2,yt+D*.6);}
  else if(P.kind==='armor'){g.fillStyle=shade(col,.8);g.fillRect(x0+8,yt+10,cw-16,D-20);g.fillStyle='#2a3024';g.beginPath();g.arc(w/2,yt+D*.45,14,0,7);g.fill();g.fillStyle='#3c4434';g.beginPath();g.arc(w/2-2,yt+D*.45-2,10,0,7);g.fill();g.fillStyle='#1a1e18';g.fillRect(w/2-2,yt+D*.45-32,4,24);
   glass(g,x0+10,yt+6,cw-20,9,false,R);g.fillStyle='#e8e4d0';g.font='bold 11px sans-serif';g.textAlign='center';g.fillText('檢疫',w/2,yt+D*.8);g.fillStyle='#1a1e18';g.beginPath();g.arc(w/2,yb-Hf/2-2,11,0,7);g.fill();g.fillStyle='#3a3a3a';g.beginPath();g.arc(w/2,yb-Hf/2-2,5,0,7);g.fill();}
  else{glass(g,x0+6,yt+D*.2,cw-12,16,false,R);glass(g,x0+8,yt+D*.72,cw-16,11,false,R);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(x0+5,yt+3,1.5,D);
   g.fillStyle='#b01818';g.fillRect(x0+3,yb-Hf+3,9,5);g.fillRect(x0+cw-12,yb-Hf+3,9,5);g.fillStyle='#e8e4d0';g.fillRect(w/2-9,yb-Hf+9,18,6);g.fillStyle='rgba(0,0,0,.6)';g.fillRect(x0,yb-5,cw,3);}
  g.fillStyle='#0c0c0d';g.fillRect(x0+2,yb-3,12,5);g.fillRect(x0+cw-14,yb-3,12,5);
  if(P.wreck)soot(g,R,x0,yt,cw,yb-yt);}
 const CARC=['#5a6470','#7e2e22','#6e6e66','#2e4058','#5e5c46','#3e4c3a','#8a8a86'];
 function vehicle(kind,wreck,colFn){return(g,R,w,h,o,open,idx)=>{const col=colFn?colFn(idx):'#5a6470',P={kind,col,wreck};if(w>=h)carH(g,R,w,h,P);else carV(g,R,w,h,P);};}
 function flames(g,R,w,h,n,scale=1){for(let i=0;i<n;i++){const x=10+R()*(w-20),y=h*(.55+R()*.3),hh=(26+R()*40)*scale,ww=(8+R()*6)*scale;
   const q=g.createLinearGradient(0,y-hh,0,y);q.addColorStop(0,'rgba(255,190,60,0)');q.addColorStop(.35,'rgba(255,120,30,.85)');q.addColorStop(.8,'rgba(255,200,80,.95)');q.addColorStop(1,'rgba(255,240,170,1)');g.fillStyle=q;
   g.beginPath();g.moveTo(x-ww,y);g.bezierCurveTo(x-ww,y-hh*.4,x-ww*.2,y-hh*.6,x+(R()-.5)*6,y-hh);g.bezierCurveTo(x+ww*.4,y-hh*.55,x+ww,y-hh*.35,x+ww,y);g.closePath();g.fill();
   g.fillStyle='rgba(255,250,210,.85)';g.beginPath();g.ellipse(x,y-hh*.15,ww*.35,hh*.15,0,0,7);g.fill();}}
 function label(g,t,w,y){g.font='bold 15px "Noto Serif TC",serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.9)';g.strokeText(t,w/2,y);g.fillStyle='#efe3c4';g.fillText(t,w/2,y);}
 const F={
  taxi:vehicle('taxi',0,()=>'#d4a020'),car:vehicle('car',0,i=>CARC[i%CARC.length]),wreck:vehicle('car',1,()=>'#4a3a30'),bus:vehicle('bus',0,()=>'#3a6aa0'),wreckbus:vehicle('wreckbus',1,()=>'#4a4038'),
  truck:vehicle('truck',0,()=>'#c8c4b8'),police:vehicle('police',0,()=>'#1a1c22'),armor:vehicle('armor',0,()=>'#4a5440'),
  fire(g,R,w,h){blob(g,w/2,h*.6,w*.55,h*.38,'rgba(8,6,4,',.75);speck(g,R,4,h*.3,w-8,h*.6,70,['#2a1a10','#4a2a14','#0a0a0a','#5a3a20'],1,3.5,.9);
   for(let i=0;i<4;i++)blob(g,w/2+(R()-.5)*40,-10-i*26,20+i*9,13+i*6,'rgba(26,24,22,',.35-i*.06);
   blob(g,w/2,h*.62,w*.42,h*.2,'rgba(255,120,30,',.45);flames(g,R,w,h,4,1.5);flames(g,R,w,h,4,1);speck(g,R,0,-70,w,h,30,['#ffb040','#ffe080','#ff7020'],1,2.2);},
  bikes(g,R,w,h){g.fillStyle='#3a3a3a';g.fillRect(4,h/2+10,w-8,3);for(let i=0;i<w/24;i++){g.save();g.translate(14+i*24,h/2);g.rotate(.55);g.strokeStyle='#121212';g.lineWidth=2.2;g.beginPath();g.arc(-12,0,8,0,7);g.moveTo(20,0);g.arc(12,0,8,0,7);g.stroke();g.strokeStyle=i%2?'#2a9a5a':'#3ab46a';g.lineWidth=3;g.beginPath();g.moveTo(-12,0);g.lineTo(-2,-10);g.lineTo(12,0);g.moveTo(-2,-10);g.lineTo(8,-11);g.stroke();g.fillStyle='#222';g.fillRect(-6,-14,8,3);g.restore();}},
  kiosk(g,R,w,h){const b=box(g,10,20,w-20,h-34,1.3,'#2a5a32','#1e4626');g.fillStyle='#163a1c';g.fillRect(6,b.ty-6,w-12,10);g.fillStyle='#e8e0c8';for(let i=0;i<5;i++){g.save();g.translate(b.tx+8+i*14,b.fy+10);g.rotate((R()-.5)*.2);g.fillRect(0,0,11,15);g.fillStyle='#333';g.fillRect(2,3,7,1.5);g.fillRect(2,7,5,1);g.fillStyle='#e8e0c8';g.restore();}},
  shelter(g,R,w,h){blob(g,w/2+6,h-24,w*.5,10,'rgba(0,0,0,',.5);g.fillStyle='#2a3036';g.fillRect(8,h-60,4,40);g.fillRect(w-12,h-60,4,40);g.fillStyle='rgba(140,170,185,.35)';g.fillRect(12,h-58,w-24,36);g.fillStyle='rgba(255,255,255,.15)';g.fillRect(14,h-56,8,32);
   g.fillStyle='#e8f0f0';g.fillRect(w-46,h-56,30,32);g.fillStyle='#c84030';g.fillRect(w-42,h-52,22,10);g.fillStyle='#3a3a3a';g.fillRect(w-42,h-38,22,2);g.fillStyle='#4a5258';g.fillRect(4,h-70,w-8,12);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(4,h-70,w-8,1.5);g.fillStyle='#6a4a2a';g.fillRect(20,h-30,w-74,5);},
  dump(g,R,w,h){const b=box(g,10,26,w-20,h-40,1,'#2e5634','#23452a');g.fillStyle='#1e3a22';g.fillRect(b.tx-2,b.ty-4,w-16,8);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(b.tx-2,b.ty-4,w-16,1.5);noise(g,R,b.tx,b.fy,w-20,b.fh,1,.35);
   g.strokeStyle='#d8d040';g.globalAlpha=.6;g.lineWidth=2;g.beginPath();g.moveTo(b.tx+8,b.fy+14);g.quadraticCurveTo(b.tx+20,b.fy+4,b.tx+34,b.fy+16);g.stroke();g.globalAlpha=1;speck(g,R,4,h-20,w-8,14,10,['#1a1a1a','#3a3a3a','#c8c0a0'],3,6);},
  pump(g,R,w,h){blob(g,w/2+5,h-28,24,8,'rgba(0,0,0,',.6);g.fillStyle='#8a8a86';g.fillRect(24,h-34,w-48,8);const b=box(g,30,24,w-60,h-56,1.6,'#e0e0dc','#c02a20',true);g.fillStyle='#101418';g.fillRect(b.tx+5,b.fy+8,w-70,14);g.fillStyle='#60e090';g.font='bold 7px monospace';g.textAlign='center';g.fillText('88.8',w/2,b.fy+18);g.fillStyle='#1a1a1a';g.fillRect(b.tx+w-62,b.fy+26,6,20);g.strokeStyle='#111';g.lineWidth=2;g.beginPath();g.moveTo(b.tx+w-59,b.fy+44);g.quadraticCurveTo(b.tx+w-40,b.fy+60,b.tx+w-50,h-26);g.stroke();},
  barrier(g,R,w,h){const y=h*.6;blob(g,w/2+4,y+14,w*.5,6,'rgba(0,0,0,',.6);g.fillStyle='#1a1a1a';g.save();g.lineWidth=3;g.strokeStyle='#2a2a2a';g.beginPath();g.moveTo(12,y+16);g.lineTo(18,y-18);g.lineTo(24,y+16);g.moveTo(w-24,y+16);g.lineTo(w-18,y-18);g.lineTo(w-12,y+16);g.stroke();g.restore();
   g.save();g.beginPath();g.rect(4,y-24,w-8,13);g.clip();g.fillStyle='#e8e4dc';g.fillRect(4,y-24,w-8,13);g.fillStyle='#c8281e';for(let x=-10;x<w;x+=18){g.beginPath();g.moveTo(x,y-11);g.lineTo(x+9,y-24);g.lineTo(x+18,y-24);g.lineTo(x+9,y-11);g.fill();}g.restore();
   g.fillStyle='rgba(255,255,255,.3)';g.fillRect(4,y-24,w-8,1.5);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(4,y-11,w-8,2);g.save();g.beginPath();g.rect(8,y-4,w-16,7);g.clip();g.fillStyle='#e8e4dc';g.fillRect(8,y-4,w-16,7);g.fillStyle='#c8281e';for(let x=0;x<w;x+=18)g.fillRect(x,y-4,9,7);g.restore();},
  gap(g,R,w,h){speck(g,R,0,h*.3,w,h*.4,40,['#6a5a4a','#2a2420','#c8281e','#e8e4dc'],1,3);g.save();g.translate(w*.3,h*.6);g.rotate(.9);g.fillStyle='#e8e4dc';g.fillRect(-30,-6,60,12);g.fillStyle='#c8281e';for(let x=-30;x<30;x+=16)g.fillRect(x,-6,8,12);g.restore();g.save();g.translate(w*.75,h*.4);g.rotate(-.4);g.fillStyle='#2a2a2a';g.fillRect(-2,-16,4,32);g.restore();},
  tent(g,R,w,h){blob(g,w/2+8,h-12,w*.56,14,'rgba(0,0,0,',.65);const x0=10,x1=w-10,yb=h-14,wall=30,ry=yb-wall-26,back=14;
   g.fillStyle=vgrad(g,yb-wall,yb,[[0,'#b8b8ae'],[1,'#7e7e76']]);g.fillRect(x0,yb-wall,x1-x0,wall);
   g.fillStyle=vgrad(g,back-B*.6,ry,[[0,'#8e8e86'],[1,'#c4c4ba']]);g.beginPath();g.moveTo(x0+4,back-B*.3);g.lineTo(x1-4,back-B*.3);g.lineTo(x1,ry);g.lineTo(x0,ry);g.closePath();g.fill();
   g.fillStyle=vgrad(g,ry,yb-wall,[[0,'#e4e4da'],[1,'#c8c8be']]);g.beginPath();g.moveTo(x0,ry);g.lineTo(x1,ry);g.lineTo(x1+4,yb-wall);g.lineTo(x0-4,yb-wall);g.closePath();g.fill();
   g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x0,ry-1,x1-x0,2);g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=1;for(let x=x0+24;x<x1;x+=24){g.beginPath();g.moveTo(x,back-B*.3);g.lineTo(x,ry);g.lineTo(x,yb);g.stroke();}
   noise(g,R,x0,back-B*.3,x1-x0,yb-back+B*.3,2,.12);
   g.fillStyle='#c82a2a';const cx=w/2,cy=(ry+yb-wall)/2+2;g.fillRect(cx-14,cy-4,28,8);g.fillRect(cx-4,cy-12,8,24);
   g.fillStyle='#1c1c1a';g.fillRect(cx-14,yb-wall+4,28,wall-4);g.fillStyle='rgba(255,230,180,.28)';g.fillRect(cx-9,yb-wall+8,18,wall-8);g.fillStyle='#d0d0c6';g.beginPath();g.moveTo(cx-14,yb-wall+4);g.lineTo(cx-4,yb-wall+4);g.lineTo(cx-14,yb);g.fill();
   g.strokeStyle='rgba(200,200,190,.5)';g.beginPath();g.moveTo(x0,ry);g.lineTo(x0-8,yb+4);g.moveTo(x1,ry);g.lineTo(x1+8,yb+4);g.stroke();},
  table(g,R,w,h){const b=box(g,12,30,w-24,h-54,.6,'#9a9488','#5a564e');g.fillStyle='#ece8dc';g.save();g.translate(b.tx+16,b.ty+10);g.rotate(-.15);g.fillRect(0,0,20,14);g.restore();g.fillStyle='#2a2a2a';g.fillRect(b.tx+40,b.ty+6,16,11);g.fillStyle='#60e090';g.fillRect(b.tx+43,b.ty+8,6,3);g.fillStyle='#1a1a1a';g.fillRect(b.tx+54,b.ty-8,1.5,14);},
  pallet(g,R,w,h){for(let j=0;j<h/B;j++){const y=j*B,b=box(g,10,y+18,w-20,B-30,1.1,'#7a6a48','#5a4a32');g.fillStyle='rgba(200,210,220,.3)';g.fillRect(b.tx,b.ty,w-20,B-30+b.fh);g.fillStyle='#c8b890';g.fillRect(b.tx+6,b.fy+6,22,14);g.fillStyle='#3a6a9a';g.fillRect(b.tx+32,b.fy+6,20,14);g.fillStyle='#e8e4d8';g.fillRect(b.tx+8,b.fy+10,14,3);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(b.tx+4,b.ty+2,3,B-36);}},
  shelf(g,R,w,h){const b=box(g,6,12,w-12,h-26,1.6,'#5a5e62','#3a3e42');for(let i=0;i<4;i++){const sy=b.fy+4+b.fh*i/4.2;g.fillStyle='#7a7e82';g.fillRect(6,sy+b.fh/4.2-6,w-12,3);for(let x=10;x<w-14;x+=9){if(R()<.3)continue;const ph=8+R()*9;g.fillStyle=['#c84a30','#3a8a5a','#3a6ac8','#e8d8b0','#d8a030','#8a3a8a'][(R()*6)|0];g.fillRect(x,sy+b.fh/4.2-6-ph,7,ph);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x,sy+b.fh/4.2-6-ph,1.5,ph);}}},
  counter(g,R,w,h){const b=box(g,6,22,w-12,h-38,.8,'#c8c4b8','#6a6660');g.fillStyle='#2a2a2a';g.fillRect(b.tx+10,b.ty+6,22,14);g.fillStyle='#1a1a1a';g.fillRect(b.tx+12,b.ty+8,18,9);g.fillStyle='#60e0a0';g.fillRect(b.tx+14,b.ty+10,8,2);g.fillStyle='#e8e4d8';g.fillRect(b.tx+40,b.ty+8,12,10);},
  fridge(g,R,w,h){const b=box(g,8,8,w-16,h-18,1.8,'#d8dde0','#8a959a');g.fillStyle=vgrad(g,b.fy,b.fy+b.fh,[[0,'#d8f4ff'],[1,'#7ab8cc']]);g.fillRect(b.tx+5,b.fy+5,w-26,b.fh-10);for(let j=1;j<4;j++){g.fillStyle='rgba(60,80,90,.5)';g.fillRect(b.tx+5,b.fy+5+j*(b.fh-10)/4,w-26,1.5);for(let x=b.tx+8;x<b.tx+w-26;x+=8){g.fillStyle=['#c83a2a','#3a8ac8','#e8d040','#40b060'][(x+j)%4];g.fillRect(x,b.fy+5+j*(b.fh-10)/4-10,5,9);}}g.fillStyle='rgba(255,255,255,.35)';g.fillRect(b.tx+8,b.fy+5,3,b.fh-10);},
  crate(g,R,w,h){for(let j=0;j<h/B;j++){for(const[ox,oy,s]of[[0,0,1],[14,-26,.8]]){const b=box(g,14+ox,j*B+20+oy,(w-28)*s,(B-34)*s,.9*s,'#a8885a','#7a6038');g.fillStyle='#c8b080';g.fillRect(b.tx,b.ty+((B-34)*s)/2-2,(w-28)*s,4);g.fillStyle='rgba(40,25,10,.5)';g.font='bold 8px sans-serif';g.textAlign='center';g.fillText('FRAGILE',b.tx+(w-28)*s/2,b.fy+b.fh/2+3);}}},
  desk(g,R,w,h){const b=box(g,16,24,w-32,h-44,1.1,'#5a6a7a','#3a4652');for(let i=0;i<3;i++)for(let k=0;k<3;k++){g.fillStyle='#2a3440';g.fillRect(b.tx+5+k*((w-42)/3),b.fy+4+i*(b.fh-8)/3,(w-46)/3,(b.fh-12)/3);g.fillStyle='#b8a060';g.fillRect(b.tx+8+k*((w-42)/3),b.fy+8+i*(b.fh-8)/3,4,2);}},
  stairs(g,R,w,h,o){if(o.variant==='ladder'){g.fillStyle='#120e0a';g.fillRect(w*.32,0,w*.36,h);for(const x of[w*.32,w*.68-5]){g.fillStyle='#3a3026';g.fillRect(x,-B*1.1,5,h+B*1.1);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x,-B*1.1,1.2,h+B*1.1);}for(let j=-B*1.05;j<h;j+=11){g.fillStyle='#6a5a48';g.fillRect(w*.32,j,w*.36,3);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(w*.32,j+3,w*.36,1.5);}return;}
   g.fillStyle='#050607';g.fillRect(8,10,w-16,h-14);for(let j=0;j<7;j++){g.fillStyle=shade('#7a7e84',1-j*.13);g.fillRect(12,14+j*10,w-24,7);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(12,21+j*10,w-24,3);}
   for(const x of[6,w-10]){g.fillStyle='#4a4e54';g.fillRect(x,4,4,h-8);g.fillStyle='#8a8e94';g.fillRect(x,-10,4,14);g.fillRect(x-1,-12,6,3);}
   g.fillStyle='#2a2e34';g.fillRect(w/2-2,-B*.7,4,B*.62);g.fillStyle='#1a54a0';rr(g,w/2-22,-B*.78,44,30,4);g.fill();g.fillStyle='rgba(255,255,255,.3)';g.fillRect(w/2-20,-B*.78+2,40,2);g.fillStyle='#fff';g.font='bold 20px sans-serif';g.textAlign='center';g.fillText('M',w/2,-B*.78+23);},
  cart(g,R,w,h){g.save();g.translate(w/2,h/2);g.rotate((R()-.5)*.8);blob(g,4,14,20,6,'rgba(0,0,0,',.5);g.strokeStyle='#b8bec4';g.lineWidth=1.6;g.strokeRect(-16,-12,30,20);for(let x=-12;x<14;x+=5){g.beginPath();g.moveTo(x,-12);g.lineTo(x,8);g.stroke();}for(let y=-8;y<8;y+=5){g.beginPath();g.moveTo(-16,y);g.lineTo(14,y);g.stroke();}g.beginPath();g.moveTo(14,-12);g.lineTo(22,-20);g.stroke();g.fillStyle='#c83a2a';g.fillRect(18,-22,8,3);g.fillStyle='#111';for(const[x,y]of[[-14,10],[10,10]]){g.beginPath();g.arc(x,y,2.5,0,7);g.fill();}g.restore();},
  cart2(g,R,w,h){const b=box(g,12,30,w-24,h-48,1.1,'#d8d0b8','#b8342a');g.fillStyle='#e8e0c8';g.fillRect(b.tx+6,b.fy+6,w-36,6);wheel(g,b.tx+12,h-18,8,8);g.fillStyle='#3a3a3a';g.fillRect(w/2-1.5,-B*.5,3,b.ty+B*.5);
   for(let i=0;i<8;i++){g.fillStyle=i%2?'#e8e0c8':'#c8302a';g.beginPath();g.moveTo(w/2,-B*.62);g.arc(w/2,-B*.4,34,Math.PI+i*Math.PI/8,Math.PI+(i+1)*Math.PI/8);g.closePath();g.fill();}},
  fence(g,R,w,h){g.save();g.strokeStyle='rgba(190,195,190,.55)';g.lineWidth=.9;for(let j=-B*.6;j<h;j+=7){g.beginPath();g.moveTo(w/2-9,j);g.lineTo(w/2+9,j+7);g.moveTo(w/2+9,j);g.lineTo(w/2-9,j+7);g.stroke();}g.restore();for(let j=0;j<h;j+=B){g.fillStyle='#5a5e60';g.fillRect(w/2-2.5,j-B*.6,5,B*.6+B*.5);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(w/2-2.5,j-B*.6,1.2,B*.6+B*.5);}g.fillStyle='#6a6e70';g.fillRect(w/2-1.5,-B*.6,3,h+B*.6);},
  tree(g,R,w,h){blob(g,w/2+14,h*.62,w*.5,h*.26,'rgba(0,0,0,',.6);g.fillStyle='#2a2a28';g.fillRect(w/2-14,h*.72,28,6);g.fillStyle=vgrad(g,h*.1,h*.75,[[0,'#3a2a1c'],[1,'#22180e']]);g.beginPath();g.moveTo(w/2-6,h*.75);g.lineTo(w/2-4,h*.05);g.lineTo(w/2+4,h*.05);g.lineTo(w/2+6,h*.75);g.fill();
   const puff=(x,y,r,c1,c2)=>{const q=g.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r);q.addColorStop(0,c1);q.addColorStop(1,c2);g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill();};
   const L1=[[0,-.05,.42],[-.2,-.2,.28],[.2,-.18,.3],[-.1,-.36,.26],[.14,-.38,.24],[0,-.5,.2]];for(const[dx,dy,r]of L1)puff(w/2+dx*w,h*.25+dy*h,r*w,'#3e5a32','#141e10');
   speck(g,R,w*.1,-h*.35,w*.8,h*.75,90,['rgba(90,120,60,.5)','rgba(10,16,8,.5)'],1,2.6);},
  hydrant(g,R,w,h){blob(g,w/2+5,h*.68,16,6,'rgba(0,0,0,',.6);g.fillStyle=vgrad(g,h*.3,h*.7,[[0,'#d84a3a'],[1,'#8a2018']]);g.fillRect(w/2-8,h*.32,16,h*.36);g.beginPath();g.arc(w/2,h*.32,8,Math.PI,0);g.fill();g.fillStyle='#b83a2a';g.fillRect(w/2-14,h*.42,28,6);g.fillRect(w/2-10,h*.66,20,4);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(w/2-6,h*.3,2,h*.36);},
  blood(g,R,w,h){for(let i=0;i<14;i++){g.fillStyle=i%3?'rgba(80,8,8,.88)':'rgba(120,16,14,.85)';g.beginPath();g.ellipse(w*.2+R()*w*.6,h*.2+R()*h*.6,3+R()*14,2+R()*9,R()*3,0,7);g.fill();}g.fillStyle='rgba(255,200,200,.12)';g.beginPath();g.ellipse(w*.45,h*.42,8,3,0,0,7);g.fill();for(let i=0;i<20;i++){g.fillStyle='rgba(90,10,10,.8)';g.beginPath();g.arc(R()*w,R()*h,.8+R()*1.8,0,7);g.fill();}},
  body(g,R,w,h){F.blood(g,R,w,h);g.save();g.translate(w/2,h/2);g.rotate(R()*6);blob(g,3,3,26,14,'rgba(0,0,0,',.5);g.fillStyle='#2a2c32';g.fillRect(-12,-16,24,30);g.fillStyle='#3a3226';g.fillRect(-12,12,10,26);g.fillRect(2,12,10,24);g.fillStyle='#34363e';g.fillRect(-22,-12,10,22);g.fillRect(12,-14,9,24);g.fillStyle='#8a7666';g.beginPath();g.arc(-17,12,4,0,7);g.arc(16,12,4,0,7);g.fill();g.fillStyle='#8a7b6b';g.beginPath();g.arc(0,-24,8,0,7);g.fill();g.fillStyle='#2a1a10';g.beginPath();g.arc(0,-26,7.5,Math.PI,0);g.fill();g.restore();},
  investigation(g,R,w,h){const q=g.createRadialGradient(w/2,h/2,2,w/2,h/2,w*.36);q.addColorStop(0,'rgba(255,226,150,.28)');q.addColorStop(1,'rgba(255,226,150,0)');g.fillStyle=q;g.fillRect(0,0,w,h);g.strokeStyle='rgba(255,226,150,.75)';g.lineWidth=1.5;g.beginPath();g.arc(w/2,h/2,11,0,7);g.stroke();g.fillStyle='rgba(255,240,180,.95)';g.beginPath();g.arc(w/2,h/2,3.5,0,7);g.fill();},
  door(g,R,w,h,o,open){const v=o.variant;
   if(v==='shutter'){g.fillStyle='#08090a';g.fillRect(0,0,w,h);const sh=open?18:h+B*.6;g.fillStyle=vgrad(g,-B*.6,-B*.6+sh,[[0,'#a4a8ac'],[1,'#6a6e72']]);g.fillRect(0,-B*.6,w,sh);for(let j=-B*.6;j<-B*.6+sh;j+=5){g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,j,w,1.2);}if(open){g.fillStyle='rgba(190,255,210,.18)';g.fillRect(0,0,w,h);}else{g.fillStyle='#2a2a2a';g.fillRect(w/2-6,h-8,12,4);}return;}
   if(v==='auto'){g.fillStyle='rgba(16,24,28,.75)';g.fillRect(0,0,w,h);g.fillStyle='#4a5258';g.fillRect(0,-B*.62,w,8);if(open){glass(g,0,-B*.55,12,h+B*.55,false,R);glass(g,w-12,-B*.55,12,h+B*.55,false,R);g.fillStyle='rgba(190,240,255,.15)';g.fillRect(12,0,w-24,h);}else{glass(g,2,-B*.55,w/2-3,h+B*.55,false,R);glass(g,w/2+1,-B*.55,w/2-3,h+B*.55,false,R);}return;}
   g.fillStyle='#0b0b0c';g.fillRect(4,h/2-10,w-8,20);
   if(!open){const b=box(g,6,h/2-6,w-12,12,1.6,'#4a3424','#5a3e28');noise(g,R,6,b.fy,w-12,b.fh,1.5,.3);g.strokeStyle='#2a1c12';g.lineWidth=2;g.strokeRect(14,b.fy+8,w-28,b.fh*.38);g.strokeRect(14,b.fy+b.fh*.52,w-28,b.fh*.38);g.fillStyle='#c8a060';g.beginPath();g.arc(w-20,b.fy+b.fh*.5,3,0,7);g.fill();}
   else box(g,6,h/2-6-(h*.5-8),12,h*.5+6,1.6,'#4a3424','#5a3e28',true);},
  sign(g,R,w,h,o){const t=o.name,st=o.variant||'';g.font='bold 26px serif';const tw=Math.min(w-8,g.measureText(t).width+34),x=(w-tw)/2,y=-B*.34;
   const col={police:['#0e1626','#bcd0ff'],fire:['#2a0806','#ffd0b0'],mall:['#2a1a08','#ffb870'],store:['#06323c','#8ff0ff'],pharm:['#0c2a14','#a8ffbe']}[st]||['#141210','#f2e2b8'];
   g.fillStyle='rgba(0,0,0,.6)';g.fillRect(x+5,y+5,tw,38);g.fillStyle=col[0];g.fillRect(x,y,tw,38);g.strokeStyle=col[1];g.globalAlpha=.55;g.lineWidth=1.5;g.strokeRect(x+3,y+3,tw-6,32);g.globalAlpha=1;
   g.fillStyle=col[1];g.textAlign='center';g.textBaseline='middle';g.shadowColor=col[1];g.shadowBlur=st?14:4;g.fillText(t,w/2,y+20);g.shadowBlur=0;g.fillStyle='rgba(255,255,255,.35)';g.fillText(t,w/2,y+20);
   if(st==='pharm'&&R()<1){g.fillStyle='rgba(0,0,0,.6)';g.fillRect(x+tw*.62,y+8,10,24);}},
  tank(g,R,w,h){blob(g,w/2+12,h*.85,w*.4,h*.18,'rgba(0,0,0,',.6);g.fillStyle='#2a1e14';for(const x of[w*.24,w*.44,w*.64,w*.8])g.fillRect(x,h*.3,5,h*.55);g.strokeStyle='#2a1e14';g.lineWidth=2;g.beginPath();g.moveTo(w*.24,h*.8);g.lineTo(w*.8,h*.35);g.moveTo(w*.24,h*.35);g.lineTo(w*.8,h*.8);g.stroke();
   g.fillStyle=vgrad(g,-B*.4,h*.35,[[0,'#7a5a3e'],[1,'#4a3424']]);g.fillRect(w*.16,-B*.4,w*.68,h*.35+B*.4);for(let i=0;i<10;i++){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(w*.16+i*w*.068,-B*.4,1.2,h*.35+B*.4);}g.fillStyle='#2a2a2a';for(const y of[-B*.25,h*.05,h*.3])g.fillRect(w*.15,y,w*.7,2.5);
   g.fillStyle='#3a2a1c';g.beginPath();g.moveTo(w*.12,-B*.4);g.lineTo(w/2,-B*.95);g.lineTo(w*.88,-B*.4);g.fill();g.fillStyle='rgba(255,255,255,.08)';g.beginPath();g.moveTo(w*.12,-B*.4);g.lineTo(w/2,-B*.95);g.lineTo(w*.5,-B*.4);g.fill();},
  escape(g,R,w,h){for(let j=0;j<h;j+=B){g.fillStyle='rgba(0,0,0,.4)';g.fillRect(w-28,j+14,26,B-20);g.fillStyle='#2a2622';g.fillRect(w-30,j+10,24,B-22);g.strokeStyle='#4a443c';g.lineWidth=1;for(let k=j+12;k<j+B-12;k+=4){g.beginPath();g.moveTo(w-30,k);g.lineTo(w-6,k);g.stroke();}g.fillStyle='#5a5248';g.fillRect(w-32,j+B-14,28,3);}g.strokeStyle='#3a342c';g.lineWidth=2;g.beginPath();for(let j=0;j<h;j+=B){g.moveTo(w-28,j+B-14);g.lineTo(w-8,j+12);}g.stroke();},
  streetname(g,R,w,h,o){g.save();g.font='bold 20px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='rgba(225,220,205,.35)';if(h>w){g.translate(w/2,h/2);g.rotate(-Math.PI/2);g.fillText(o.name,0,0);}else g.fillText(o.name,w/2,h/2);g.globalCompositeOperation='destination-out';g.restore();},
  lamp(g,R,w,h){const x=w*.5,yb=h*.72;blob(g,x+4,yb,10,4,'rgba(0,0,0,',.7);g.fillStyle='#2a2c2e';g.fillRect(x-5,yb-6,10,6);g.fillStyle=vgrad(g,-B*1.5,yb,[[0,'#3a3c40'],[1,'#1e2022']]);g.fillRect(x-2,-B*1.45,4,yb+B*1.45);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x-2,-B*1.45,1,yb+B*1.45);
   g.strokeStyle='#2a2c2e';g.lineWidth=3;g.beginPath();g.moveTo(x,-B*1.42);g.quadraticCurveTo(x,-B*1.55,x-18,-B*1.52);g.stroke();g.fillStyle='#1a1c1e';g.beginPath();g.ellipse(x-22,-B*1.5,11,4,0,0,7);g.fill();g.fillStyle='#ffe2a8';g.beginPath();g.ellipse(x-22,-B*1.48,8,2.6,0,0,7);g.fill();},
  decal(g,R,w,h,o,open,idx){const v=o.variant;
   if(v==='puddle'){g.save();g.translate(w/2,h/2);g.rotate(R()*3);const rx=22+R()*14,ry=10+R()*8;g.fillStyle='rgba(10,14,20,.6)';g.beginPath();g.ellipse(0,0,rx,ry,0,0,7);g.ellipse(rx*.6,ry*.5,rx*.5,ry*.6,0,0,7);g.fill();g.fillStyle='rgba(150,175,200,.16)';g.beginPath();g.ellipse(-rx*.2,-ry*.25,rx*.55,ry*.3,0,0,7);g.fill();g.strokeStyle='rgba(200,220,235,.2)';g.lineWidth=1;g.beginPath();g.ellipse(0,0,rx,ry,0,3.6,5.6);g.stroke();g.restore();}
   if(v==='oil'){blob(g,w/2,h/2,24+R()*10,14+R()*6,'rgba(8,8,10,',.55);g.globalAlpha=.12;const q=g.createLinearGradient(w*.3,0,w*.7,h);q.addColorStop(0,'#c040c0');q.addColorStop(.5,'#40c0c0');q.addColorStop(1,'#c0c040');g.fillStyle=q;g.beginPath();g.ellipse(w/2,h/2,14,7,.4,0,7);g.fill();g.globalAlpha=1;}
   if(v==='trash'){for(let i=0;i<3;i++){const x=20+R()*(w-40),y=30+R()*(h-50),r=9+R()*6;blob(g,x+4,y+r*.6,r,r*.4,'rgba(0,0,0,',.6);const q=g.createRadialGradient(x-r*.3,y-r*.4,1,x,y,r);q.addColorStop(0,'#4a4c50');q.addColorStop(1,'#101112');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#0a0a0a';g.fillRect(x-2,y-r-3,4,5);}speck(g,R,8,h*.5,w-16,h*.4,14,['#c8c0a0','#c83a2a','#e8e8e8','#3a6aa8'],2,5);}
   if(v==='paper'){for(let i=0;i<4;i++){g.save();g.translate(10+R()*(w-20),10+R()*(h-20));g.rotate(R()*6);g.fillStyle=`rgba(${215+R()*20|0},${210+R()*20|0},${195+R()*20|0},.85)`;g.fillRect(-8,-6,16,12);g.fillStyle='rgba(40,40,40,.5)';for(let k=-4;k<5;k+=3)g.fillRect(-6,k,9+R()*3,.8);g.restore();}}
   if(v==='glass'){for(let i=0;i<30;i++){g.fillStyle=R()<.5?'rgba(200,225,240,.55)':'rgba(120,150,170,.5)';g.save();g.translate(R()*w,R()*h);g.rotate(R()*6);g.beginPath();g.moveTo(0,0);g.lineTo(2+R()*4,1);g.lineTo(1,2+R()*4);g.fill();g.restore();}}
   if(v==='leaves'){for(let i=0;i<24;i++){g.save();g.translate(R()*w,R()*h);g.rotate(R()*6);g.fillStyle=['#6a4a22','#7a5a28','#4a3018','#5a5a24'][(R()*4)|0];g.beginPath();g.ellipse(0,0,3.5,1.8,0,0,7);g.fill();g.restore();}}
   if(v==='manhole'){blob(g,w/2+2,h/2+2,22,14,'rgba(0,0,0,',.5);g.fillStyle='#2a2826';g.beginPath();g.ellipse(w/2,h/2,20,15,0,0,7);g.fill();g.strokeStyle='#4a4642';g.lineWidth=2;g.stroke();g.strokeStyle='rgba(90,86,80,.8)';g.lineWidth=1;for(let k=-12;k<=12;k+=4){g.beginPath();g.moveTo(w/2+k,h/2-12);g.lineTo(w/2+k,h/2+12);g.stroke();}g.fillStyle='rgba(200,200,200,.35)';g.beginPath();g.ellipse(w/2+20,h/2,8,3,0,0,7);g.fill();}
   if(v==='drain'){g.fillStyle='#141414';g.fillRect(w/2-20,4,40,14);g.fillStyle='#4a4642';for(let x=w/2-18;x<w/2+20;x+=5)g.fillRect(x,5,2,12);}
   if(v==='casings'){for(let i=0;i<9;i++){g.save();g.translate(w*.2+R()*w*.6,h*.2+R()*h*.6);g.rotate(R()*6);g.fillStyle='#c8a040';g.fillRect(-2.5,-1,5,2);g.fillStyle='#8a6a20';g.fillRect(2,-1,1,2);g.restore();}}
   if(v==='skid'){g.strokeStyle='rgba(8,8,8,.45)';g.lineWidth=6;g.lineCap='round';const a=R()*6;g.beginPath();g.moveTo(w/2-Math.cos(a)*40,h/2-Math.sin(a)*40);g.quadraticCurveTo(w/2,h/2+10,w/2+Math.cos(a)*40,h/2+Math.sin(a)*40);g.stroke();}
   if(v==='debris'){speck(g,R,4,4,w-8,h-8,40,['#3a3632','#5a5450','#1a1816','#6a3a20'],2,6);for(let i=0;i<3;i++){g.save();g.translate(R()*w,R()*h);g.rotate(R()*3);g.fillStyle='#6a6660';g.fillRect(-10,-3,20,6);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(-10,3,20,2);g.restore();}}}
 };
 const FLAT=new Set(['blood','body','investigation','gap','bikes','streetname','escape','cart','decal']);
 const UP={tree:1.1,tent:.45,armor:.5,truck:.4,shelf:1,fridge:1.1,stairs:.85,sign:.55,tank:1,fence:.65,door:.9,kiosk:.8,shelter:.2,pump:.9,cart2:.75,pallet:.6,crate:.7,fire:.9,lamp:1.65,barrier:.1};
 const NOLABEL=new Set(['sign','streetname','door','investigation','fire','decal','lamp']);
 const SHARED=new Set(['taxi','car','wreck','bus','wreckbus','truck','police','armor','fire','tree','barrier','decal','lamp','hydrant','blood','cart','crate','shelf','pump','tent','dump']);
 function handles(o){return !!F[o.kind];}
 function objectTexture(scene,o,g,open){const up=UP[o.kind]??(FLAT.has(o.kind)?0:.5),w=g.w*B,h=g.h*B,idx=hash(o.x,o.y,11)%(o.kind==='decal'?3:4);
  const key='o-'+o.kind+'-'+(o.variant||'')+'-'+g.w+'x'+g.h+'-'+(SHARED.has(o.kind)?idx:o.id)+'-'+(o.name||'')+(o.kind==='door'?(open?'-open':'-shut'):'');
  const k2=add(scene,key,()=>{const[c,ctx]=cv(w,h+up*B);ctx.translate(0,up*B);F[o.kind](ctx,rng(hash(idx+1,o.kind.length,(o.variant||'').length)),w,h,o,open,idx);
   if(o.name&&!NOLABEL.has(o.kind))label(ctx,o.name,w,h-12);return c;});
  return{key:k2,up};}

 /* ---------- 夜間打光：會被建築擋住的光，加上窗光、霓虹、火光與溼地反光 ---------- */
 function lightTextures(scene,f){const mkey='st2-light-'+f.id,gkey='st2-glow-'+f.id;if(scene.textures.exists(mkey))return{light:mkey,glow:gkey};
  const cols=f.cols,rows=f.rows,W=cols*L,H=rows*L,lm=mk(W,H),g=lm.getContext('2d');g.fillStyle='#4a5270';g.fillRect(0,0,W,H);
  const isW=(r,c)=>T(f,r,c)==='wall';const tall=new Set();
  for(const o of f.objects||[])if(o.blocksLOS&&o.kind!=='door')for(let j=0;j<o.h;j++)for(let i=0;i<o.w;i++)tall.add((o.y-1+j)*cols+o.x-1+i);
  const solid=(r,c)=>isW(r,c)||(r>=0&&c>=0&&r<rows&&c<cols&&tall.has(r*cols+c));
  g.fillStyle='rgba(16,18,28,.45)';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)if(isW(r,c)&&!(r+1<rows&&!isW(r+1,c)))g.fillRect(c*L,r*L,L,L);
  const ls=(f.lights||[]).map(([x,y,rad,col])=>({x:x+.5,y:y+.5,rad,col,a:.9}));
  for(const o of f.objects||[]){if(o.kind==='fire')ls.push({x:o.x-.5,y:o.y-.5,rad:2.6,col:[255,120,40],a:.8});if(o.kind==='police')ls.push({x:o.x-1+o.w/2,y:o.y-.5,rad:1.8,col:[120,120,255],a:.6});}
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)if(DEC(f,r,c)==='winlit'||DEC(f,r,c)==='hoteldoor')ls.push({x:c+.5,y:r+1.15,rad:1.4,col:[255,200,130],a:.5,noShadow:1});
  const tmp=mk(4,4);
  for(const Lt of ls){const R=Lt.rad*L,x=Lt.x*L,y=Lt.y*L,tw=Math.ceil(R*2)+2;tmp.width=tmp.height=tw;const tg=tmp.getContext('2d'),ox=x-R,oy=y-R,[cr,cgg,cb]=Lt.col;
   const grad=()=>{const q=tg.createRadialGradient(R,R,0,R,R,R);q.addColorStop(0,`rgba(${cr},${cgg},${cb},${Lt.a})`);q.addColorStop(.45,`rgba(${cr},${cgg},${cb},${Lt.a*.42})`);q.addColorStop(1,`rgba(${cr},${cgg},${cb},0)`);return q;};
   tg.fillStyle=grad();tg.fillRect(0,0,tw,tw);
   const lr=Math.floor(Lt.y),lc=Math.floor(Lt.x);
   if(!Lt.noShadow&&!solid(lr,lc)){tg.globalCompositeOperation='destination-out';tg.fillStyle='#000';const faces=[];
    for(let r=Math.floor(Lt.y-Lt.rad);r<=Math.ceil(Lt.y+Lt.rad);r++)for(let c=Math.floor(Lt.x-Lt.rad);c<=Math.ceil(Lt.x+Lt.rad);c++){if(!solid(r,c))continue;
     const px=[c*L-ox,(c+1)*L-ox],py=[r*L-oy,(r+1)*L-oy],P=[[px[0],py[0]],[px[1],py[0]],[px[1],py[1]],[px[0],py[1]]];
     for(let k=0;k<4;k++){const a=P[k],b=P[(k+1)%4],far=p=>[p[0]+(p[0]-R)*30,p[1]+(p[1]-R)*30];const fa=far(a),fb=far(b);tg.beginPath();tg.moveTo(a[0],a[1]);tg.lineTo(b[0],b[1]);tg.lineTo(fb[0],fb[1]);tg.lineTo(fa[0],fa[1]);tg.closePath();tg.fill();}
     if(isW(r,c)&&!isW(r+1,c)&&Lt.y>r+1)faces.push([px[0],py[0]]);}
    tg.globalCompositeOperation='source-over';if(faces.length){tg.save();tg.beginPath();for(const[fx,fy]of faces)tg.rect(fx,fy,L,L);tg.clip();tg.globalAlpha=.75;tg.fillStyle=grad();tg.fillRect(0,0,tw,tw);tg.restore();}}
   g.globalCompositeOperation='lighter';g.drawImage(tmp,ox,oy);g.globalCompositeOperation='source-over';}
  const gl=mk(W,H),gg=gl.getContext('2d');
  const halo=(x,y,rx,ry,col,a)=>{gg.save();gg.translate(x,y);gg.scale(1,ry/rx);const q=gg.createRadialGradient(0,0,0,0,0,rx);q.addColorStop(0,`rgba(${col},${a})`);q.addColorStop(1,`rgba(${col},0)`);gg.fillStyle=q;gg.fillRect(-rx,-rx,rx*2,rx*2);gg.restore();};
  for(const o of f.objects||[]){const cx=(o.x-1+o.w/2)*L,cy=(o.y-.5)*L;
   if(o.kind==='lamp'){halo(cx-.23*L,cy-1.55*L,L*.7,L*.5,'255,214,150',.55);for(let k=1;k<=2;k++){const r=Math.floor(o.y-1+k),c=o.x-1;if(T(f,r,c)==='road'||T(f,r,c)==='walk')halo(cx-.2*L,cy+k*L*.6,L*.18,L*.9,'255,200,130',.1);}}
   if(o.kind==='fire'){halo(cx,cy-.3*L,L*1.3,L*1.1,'255,130,40',.45);halo(cx,cy,L*.5,L*.4,'255,220,140',.4);}
   if(o.kind==='sign'){const c={police:'150,180,255',fire:'255,180,140',mall:'255,170,90',store:'120,230,255',pharm:'130,255,170'}[o.variant]||'240,220,170';halo(cx,(o.y-1)*L-.2*L,o.w*L*.45,L*.6,c,.35);}
   if(o.kind==='police')halo(cx,cy-.35*L,L*.9,L*.6,(o.x%2?'255,60,60':'80,110,255'),.4);
   if(o.kind==='fridge'||o.kind==='pump')halo(cx,cy-.4*L,L*.6,L*.5,o.kind==='fridge'?'170,235,255':'230,240,255',.2);
   if(o.kind==='stairs'&&o.variant==='subway')halo(cx,cy-.75*L,L*.6,L*.4,'90,150,255',.4);}
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const d=DEC(f,r,c);if(d==='winlit')halo((c+.5)*L,(r+.5)*L,L*.4,L*.3,'255,200,120',.35);if(d==='hoteldoor')halo((c+.5)*L,(r+.6)*L,L*.6,L*.5,'255,210,140',.4);if(d==='shopwin')halo((c+.5)*L,(r+.5)*L,L*.5,L*.4,'255,190,110',.3);}
  scene.textures.addCanvas(mkey,lm);scene.textures.addCanvas(gkey,gl);return{light:mkey,glow:gkey};}

 window.ZERO_CASE_PROCEDURAL_STREET=Object.freeze({enabled:f=>!off&&!!f&&FLOORS.has(f.id),cellTexture,handles,objectTexture,lightTextures});
})();
