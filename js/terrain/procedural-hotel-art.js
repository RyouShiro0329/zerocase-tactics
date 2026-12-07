/* ZeroCase — 旅館三樓程式繪製地形（經典惡靈古堡風）。
   只提供貼圖給 js/terrain/phaser-terrain.js 使用；不讀寫存檔、不碰碰撞、輸入、鏡頭或戰鬥。
   原本的地圖圖片一律不修改。網址加上 ?art=old 可切回原本的圖片。 */
(function(){'use strict';
 const FLOORS=new Set(['hotel_3f']);
 let off=false,PS=false,HD=false;try{off=/[?&]art=old\b/.test(location.search);PS=/[?&]art=ps\b/.test(location.search);HD=/[?&]art=hd\b/.test(location.search);}catch(e){}
 const ST=PS?'ps':HD?'hd':'re';
 const B=96,S=HD?192:96,Q=S/B;                 // B：牆與地板的設計尺寸；S：實際貼圖像素（寫實版加倍）
 const STRUCT=new Set(['wall','window']);
 const FLAT=new Set(['blood','bloodtrail','body','stairs']);
 const KINDS=new Set(['bed','nightstand','wardrobe','desk','chair','luggage','fridge','cabinet','shelf','cart','document','blood','bloodtrail','body','stairs','door']);

 /* ---------- 工具 ---------- */
 const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c;};
 function rng(seed){let s=(Math.abs(seed|0)%2147483646)+1;return()=>(s=(s*16807)%2147483647)/2147483647;}
 const hash=(a,b,c=0)=>((a*73856093)^(b*19349663)^(c*83492791))>>>0;
 const shade=(hex,a)=>{const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v*a)));return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`;};
 function grain(g,R,x,y,w,h,n,col,a){g.globalAlpha=a;g.fillStyle=col;for(let i=0;i<n;i++)g.fillRect(x+R()*w,y+R()*h,1+R()*2,1);g.globalAlpha=1;}

 /* ---------- 地板 ---------- */
 function wood(g,R,v){const P=B/4;for(let i=0;i<4;i++){const py=i*P,base=['#5a3420','#52301e','#603824','#4b2b1b'][(i+v)%4];
   g.fillStyle=shade(base,.9+R()*.18);g.fillRect(0,py,B,P);
   g.globalAlpha=.22;g.strokeStyle='#160904';g.lineWidth=1;for(let k=0;k<5;k++){g.beginPath();const yy=py+2+R()*(P-4);g.moveTo(0,yy);g.bezierCurveTo(B*.3,yy+R()*3-1.5,B*.6,yy+R()*3-1.5,B,yy+R()*2-1);g.stroke();}g.globalAlpha=1;
   g.fillStyle='rgba(255,210,160,.07)';g.fillRect(0,py,B,1);g.fillStyle='#160a04';g.fillRect(0,py+P-1.5,B,1.5);
   if(R()<.55){g.fillRect(10+R()*(B-20),py,1.5,P-1);}}
  const sh=g.createLinearGradient(0,0,B,B);sh.addColorStop(0,'rgba(255,220,180,.06)');sh.addColorStop(.5,'rgba(255,220,180,0)');sh.addColorStop(1,'rgba(0,0,0,.12)');g.fillStyle=sh;g.fillRect(0,0,B,B);
  grain(g,R,0,0,B,B,90,'#000',.16);if(R()<.35){g.fillStyle='rgba(10,5,2,.25)';g.beginPath();g.ellipse(R()*B,R()*B,8+R()*16,5+R()*9,R()*3,0,7);g.fill();}}
 function tile(g,R,v){const P=B/2;for(let i=0;i<2;i++)for(let j=0;j<2;j++){const tx=i*P,ty=j*P,dark=(i+j+v)%2;g.fillStyle=shade(dark?'#5d564b':'#8c8473',.9+R()*.14);g.fillRect(tx,ty,P,P);
   g.strokeStyle=dark?'rgba(0,0,0,.25)':'rgba(70,60,45,.35)';g.lineWidth=1;g.beginPath();let cx=tx+R()*P,cy=ty;g.moveTo(cx,cy);for(let k=0;k<5;k++){cx+=R()*12-6;cy+=P/5;g.lineTo(cx,cy);}g.stroke();
   g.fillStyle='#2d2923';g.fillRect(tx,ty,P,2);g.fillRect(tx,ty,2,P);}
  grain(g,R,0,0,B,B,110,'#1b1812',.22);if(R()<.4){g.fillStyle='rgba(40,25,10,.22)';g.beginPath();g.ellipse(R()*B,R()*B,7+R()*18,4+R()*12,R()*3,0,7);g.fill();}}
 function edges(g,mask){ // 牆邊陰影：1=上 2=左 4=右
  if(mask&1){const gr=g.createLinearGradient(0,0,0,30);gr.addColorStop(0,'rgba(0,0,0,.6)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,B,30);}
  if(mask&2){const gr=g.createLinearGradient(0,0,20,0);gr.addColorStop(0,'rgba(0,0,0,.5)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,20,B);}
  if(mask&4){const gr=g.createLinearGradient(B,0,B-20,0);gr.addColorStop(0,'rgba(0,0,0,.45)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(B-20,0,20,B);}}

 /* ---------- 牆與窗 ---------- */
 const CAP=14;
 function wallTop(g,R){g.fillStyle='#2e2721';g.fillRect(0,0,B,B);grain(g,R,0,0,B,B,60,'#000',.3);g.strokeStyle='rgba(255,230,200,.12)';g.lineWidth=2;g.strokeRect(3,3,B-6,B-6);g.strokeStyle='rgba(0,0,0,.5)';g.strokeRect(6,6,B-12,B-12);}
 function damask(g,cx,cy){g.beginPath();g.moveTo(cx,cy-8);g.quadraticCurveTo(cx+6,cy-2,cx,cy+7);g.quadraticCurveTo(cx-6,cy-2,cx,cy-8);g.fill();g.fillRect(cx-4,cy+7,8,1.5);}
 function wallFace(g,R,win,broken){g.fillStyle='#16120f';g.fillRect(0,0,B,CAP);g.fillStyle='#3a2414';g.fillRect(0,CAP,B,6);g.fillStyle='rgba(255,220,170,.15)';g.fillRect(0,CAP,B,1.5);
  const fy=CAP+6,wy=B-30;g.fillStyle=shade('#3c4531',.92+R()*.1);g.fillRect(0,fy,B,wy-fy);
  g.fillStyle='rgba(120,130,90,.22)';for(let sx=12;sx<B;sx+=24)for(let sy=fy+12;sy<wy-6;sy+=20)damask(g,sx+((sy/20|0)%2)*12,sy);
  if(R()<.45){const gr=g.createLinearGradient(0,fy,0,wy);gr.addColorStop(0,'rgba(20,15,5,0)');gr.addColorStop(1,'rgba(20,15,5,.45)');g.fillStyle=gr;g.fillRect(R()*B*.6,fy,12+R()*26,wy-fy);}
  g.fillStyle='#2e1a0d';g.fillRect(0,wy,B,24);g.fillStyle='#4a2c17';g.fillRect(6,wy+4,B/2-9,15);g.fillRect(B/2+3,wy+4,B/2-9,15);g.fillStyle='rgba(255,210,160,.12)';g.fillRect(6,wy+4,B/2-9,1.5);g.fillRect(B/2+3,wy+4,B/2-9,1.5);g.fillStyle='#6a4426';g.fillRect(0,wy,B,2);g.fillStyle='#120a04';g.fillRect(0,wy+24,B,6);
  if(win){const gx=18,gy=fy+4,gw=B-36,gh=wy-fy-8;g.fillStyle='#24160c';g.fillRect(gx-4,gy-4,gw+8,gh+8);const gr=g.createLinearGradient(0,gy,0,gy+gh);gr.addColorStop(0,'#4d708a');gr.addColorStop(1,'#0f1b27');g.fillStyle=gr;g.fillRect(gx,gy,gw,gh);
   g.strokeStyle='rgba(190,215,235,.25)';g.lineWidth=1;for(let k=0;k<7;k++){g.beginPath();const rx=gx+R()*gw;g.moveTo(rx,gy+R()*gh*.4);g.lineTo(rx-1,gy+gh*.5+R()*gh*.5);g.stroke();}
   if(broken){g.fillStyle='#070d12';g.beginPath();g.moveTo(gx+gw*.2,gy+gh*.15);g.lineTo(gx+gw*.55,gy+gh*.3);g.lineTo(gx+gw*.8,gy+gh*.1);g.lineTo(gx+gw*.75,gy+gh*.7);g.lineTo(gx+gw*.4,gy+gh*.85);g.lineTo(gx+gw*.15,gy+gh*.6);g.closePath();g.fill();g.strokeStyle='rgba(200,225,235,.7)';g.lineWidth=1.2;for(let k=0;k<6;k++){g.beginPath();g.moveTo(gx+gw/2,gy+gh/2);g.lineTo(gx+R()*gw,gy+R()*gh);g.stroke();}}
   g.fillStyle='#24160c';g.fillRect(gx+gw/2-1.5,gy,3,gh);g.fillRect(gx,gy+gh/2-1.5,gw,3);
   for(const sd of[-1,1]){const cx=sd<0?3:B-17;const cg=g.createLinearGradient(cx,0,cx+14,0);cg.addColorStop(0,'#3a0d10');cg.addColorStop(.5,'#5c1a1c');cg.addColorStop(1,'#2a0809');g.fillStyle=cg;g.fillRect(cx,fy,14,wy-fy+6);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(cx+4,fy,1.5,wy-fy+6);g.fillRect(cx+9,fy,1.5,wy-fy+6);}}
  grain(g,R,0,fy,B,B-CAP,60,'#000',.2);}
 function windowTop(g,R,vertical,broken){wallTop(g,R);const glass=(x,y,w,h)=>{const gr=g.createLinearGradient(x,y,x+w,y+h);gr.addColorStop(0,broken?'#0a1016':'#4d708a');gr.addColorStop(1,'#0f1b27');g.fillStyle=gr;g.fillRect(x,y,w,h);};
  if(vertical){g.fillStyle='#24160c';g.fillRect(B/2-9,8,18,B-16);glass(B/2-5,11,10,B-22);g.fillStyle='#4a1214';g.fillRect(B/2-13,6,4,B-12);g.fillRect(B/2+9,6,4,B-12);}
  else{g.fillStyle='#24160c';g.fillRect(8,B/2-9,B-16,18);glass(11,B/2-5,B-22,10);}}

 /* ---------- 寫實版：多層雜訊與細節 ---------- */
 function noise(g,R,x,y,w,h,nw,nh,alpha,mode){const c=mk(nw,nh),cg=c.getContext('2d'),d=cg.createImageData(c.width,c.height);for(let i=0;i<d.data.length;i+=4){const v=R()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255;}cg.putImageData(d,0,0);
  g.save();g.globalAlpha=alpha;g.globalCompositeOperation=mode||'overlay';g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(c,x,y,w,h);g.restore();}
 function woodHD(g,R,v){const P=S/4;for(let i=0;i<4;i++){const py=i*P,base=['#6a3e24','#5f3820','#714428','#57331e'][(i+v)%4];g.fillStyle=shade(base,.9+R()*.2);g.fillRect(0,py,S,P);
   noise(g,R,0,py,S,P,3,26,.55);noise(g,R,0,py,S,P,9,60,.3);noise(g,R,0,py,S,P,4,2,.35,'multiply');
   if(R()<.35){const kx=R()*S,ky=py+P*(.3+R()*.4);for(let k=5;k>0;k--){g.strokeStyle=`rgba(30,14,5,${.12+k*.04})`;g.lineWidth=1;g.beginPath();g.ellipse(kx,ky,k*5,k*1.6,0,0,7);g.stroke();}g.fillStyle='rgba(25,10,3,.7)';g.beginPath();g.ellipse(kx,ky,4,1.6,0,0,7);g.fill();}
   const sh=g.createLinearGradient(0,py,0,py+P);sh.addColorStop(0,'rgba(255,225,190,.12)');sh.addColorStop(.15,'rgba(255,225,190,0)');sh.addColorStop(.85,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=sh;g.fillRect(0,py,S,P);
   g.fillStyle='#150903';g.fillRect(0,py+P-2,S,2);if(R()<.55){const jx=12+R()*(S-24);g.fillRect(jx,py,2,P-2);g.fillStyle='rgba(255,220,180,.1)';g.fillRect(jx+2,py,1,P-2);}
   g.strokeStyle='rgba(255,230,200,.08)';g.lineWidth=1;for(let k=0;k<3;k++){g.beginPath();const sx=R()*S,sy=py+R()*P;g.moveTo(sx,sy);g.lineTo(sx+20+R()*40,sy+R()*6-3);g.stroke();}}
  const gl=g.createLinearGradient(0,0,S,S);gl.addColorStop(0,'rgba(255,235,210,.09)');gl.addColorStop(.4,'rgba(255,235,210,0)');gl.addColorStop(1,'rgba(0,0,0,.15)');g.fillStyle=gl;g.fillRect(0,0,S,S);
  noise(g,R,0,0,S,S,3,3,.35,'multiply');}
 function tileHD(g,R,v){const P=S/2;for(let i=0;i<2;i++)for(let j=0;j<2;j++){const tx=i*P,ty=j*P,dark=(i+j+v)%2;g.fillStyle=dark?'#6e675c':'#b8b0a0';g.fillRect(tx,ty,P,P);
   noise(g,R,tx,ty,P,P,6,6,.45);noise(g,R,tx,ty,P,P,24,24,.18);
   g.save();g.beginPath();g.rect(tx,ty,P,P);g.clip();g.filter='blur(0.8px)';for(let k=0;k<4;k++){g.strokeStyle=dark?`rgba(20,18,14,${.25+R()*.2})`:`rgba(90,80,65,${.25+R()*.25})`;g.lineWidth=.8+R()*2.2;g.beginPath();g.moveTo(tx+R()*P,ty-4);g.bezierCurveTo(tx+R()*P,ty+P*.3,tx+R()*P,ty+P*.7,tx+R()*P,ty+P+4);g.stroke();}g.restore();
   const rg=g.createRadialGradient(tx+P*.3,ty+P*.25,2,tx+P*.3,ty+P*.25,P*.8);rg.addColorStop(0,'rgba(255,255,245,.14)');rg.addColorStop(1,'rgba(255,255,245,0)');g.fillStyle=rg;g.fillRect(tx,ty,P,P);
   g.fillStyle='#2a261f';g.fillRect(tx,ty,P,3);g.fillRect(tx,ty,3,P);g.fillStyle='rgba(255,250,235,.18)';g.fillRect(tx+3,ty+3,P-3,1);g.fillRect(tx+3,ty+3,1,P-3);}
  noise(g,R,0,0,S,S,4,4,.4,'multiply');if(R()<.4){g.save();g.filter='blur(6px)';g.fillStyle='rgba(50,30,10,.28)';g.beginPath();g.ellipse(R()*S,R()*S,12+R()*30,8+R()*18,R()*3,0,7);g.fill();g.restore();}}
 function finishHD(g,R,kind){if(kind==='wall'){noise(g,R,0,0,S,S,40,40,.22);noise(g,R,0,0,S,S,3,4,.35,'multiply');}}

 /* ---------- 3/4 視角方塊 ---------- */
 function box(g,x,y,w,d,H,top,front,noShadow){const fh=H*S*.5;
  if(!noShadow){g.save();if(HD)g.filter='blur('+(4*Q)+'px)';g.fillStyle='rgba(0,0,0,'+(HD?.55:.4)+')';g.fillRect(x+4,y+d-fh*.15,w+4,fh*.15+6);g.restore();}
  g.fillStyle=front;g.fillRect(x,y+d-fh,w,fh);const gr=g.createLinearGradient(0,y+d-fh,0,y+d);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.28)');g.fillStyle=gr;g.fillRect(x,y+d-fh,w,fh);
  g.fillStyle=top;g.fillRect(x,y-fh,w,d);g.fillStyle='rgba(255,240,220,.12)';g.fillRect(x,y-fh,w,2);g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=1.2;g.strokeRect(x+.5,y-fh+.5,w-1,d+fh-1);
  return{tx:x,ty:y-fh,fy:y+d-fh,fh};}
 function woodTop(g,R,x,y,w,h,base){g.fillStyle=base;g.fillRect(x,y,w,h);g.globalAlpha=.2;g.strokeStyle='#120a04';g.lineWidth=1;for(let i=0;i<w/10;i++){g.beginPath();const yy=y+R()*h;g.moveTo(x,yy);g.lineTo(x+w,yy+R()*3-1.5);g.stroke();}g.globalAlpha=1;g.strokeStyle='rgba(0,0,0,.5)';g.strokeRect(x+.5,y+.5,w-1,h-1);}
 const K=S/64; // 家具原本以 64 像素格設計，這裡等比放大
 const F={
  bed(g,R,w,h){const X=6*K,Y=4*K,W=w-12*K,D=h-8*K;box(g,X,Y,W,D,.45,'#d8d4ca','#3a2414');const fh=.45*S*.5;
   g.fillStyle='#e6e2d8';g.fillRect(X+8*K,Y-fh+6*K,W-16*K,16*K);g.strokeStyle='rgba(0,0,0,.3)';g.strokeRect(X+8*K,Y-fh+6*K,W-16*K,16*K);
   g.fillStyle='#3d5755';g.fillRect(X+2*K,Y-fh+D*.38,W-4*K,D*.62-4*K);g.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<4;i++)g.fillRect(X+2*K,Y-fh+D*.38+10*K+i*18*K,W-4*K,2*K);g.fillStyle='#e6e2d8';g.fillRect(X+2*K,Y-fh+D*.38,W-4*K,6*K);
   box(g,X-2*K,Y-6*K,W+4*K,8*K,1,'#4a2c18','#3a2212',true);},
  nightstand(g,R,w,h){const b=box(g,12*K,14*K,w-24*K,h-26*K,.55,'#5a3820','#40271a');g.fillStyle='#2a170b';g.fillRect(16*K,b.fy+b.fh/2,w-32*K,2);
   const cx=w/2,cy=b.ty+12*K;const rg=g.createRadialGradient(cx,cy,2,cx,cy,24*K);rg.addColorStop(0,'rgba(255,225,150,.45)');rg.addColorStop(1,'rgba(255,225,150,0)');g.fillStyle=rg;g.fillRect(cx-24*K,cy-24*K,48*K,48*K);g.fillStyle='#e6d39c';g.beginPath();g.arc(cx,cy,7*K,0,7);g.fill();g.strokeStyle='#8a7a50';g.stroke();},
  wardrobe(g,R,w,h){const b=box(g,5*K,20*K,w-10*K,h-26*K,1.7,'#4e301c','#40271a');woodTop(g,R,b.tx,b.ty,w-10*K,h-26*K,'#4e301c');
   g.fillStyle='#24150a';g.fillRect(w/2-1,b.fy+3*K,2,b.fh-6*K);g.fillStyle='#c0a060';g.fillRect(w/2-6*K,b.fy+b.fh/2,3*K,8*K);g.fillRect(w/2+3*K,b.fy+b.fh/2,3*K,8*K);},
  desk(g,R,w,h){const b=box(g,4*K,16*K,w-8*K,h-30*K,.8,'#523420','#3c2516');woodTop(g,R,b.tx,b.ty,w-8*K,h-30*K,'#523420');
   g.fillStyle='#2a170b';g.fillRect(w-46*K,b.fy+4*K,36*K,b.fh-8*K);g.fillStyle='#c0a060';g.fillRect(w-31*K,b.fy+b.fh/2-1,6*K,2*K);g.fillStyle='#1a0f07';g.fillRect(12*K,b.fy+6*K,w-70*K,b.fh-6*K);},
  chair(g,R,w,h){box(g,18*K,20*K,w-36*K,w-38*K,.5,'#4a2c18','#36200f');box(g,18*K,18*K,w-36*K,5*K,1.1,'#4a2c18','#36200f',true);},
  luggage(g,R,w,h){const c=R()<.5?['#6b2a26','#4d1d1a']:['#2c3d5a','#1d2a40'];const b=box(g,16*K,22*K,w-32*K,h-40*K,.75,c[0],c[1]);g.fillStyle='rgba(0,0,0,.45)';g.fillRect(b.tx+3*K,b.ty+(h-40*K)/2,w-38*K,2*K);g.strokeStyle='#111';g.lineWidth=2*K;g.strokeRect(w/2-6*K,b.ty-4*K,12*K,5*K);g.lineWidth=1;},
  fridge(g,R,w,h){const b=box(g,12*K,16*K,w-24*K,h-28*K,1.1,'#d0cdc3','#b8b5ab');g.fillStyle='#8d8a82';g.fillRect(12*K,b.fy+b.fh*.38,w-24*K,2*K);g.fillRect(w-22*K,b.fy+6*K,3*K,b.fh*.25);},
  cabinet(g,R,w,h){const b=box(g,6*K,18*K,w-12*K,h-30*K,.6,'#553520','#40271a');g.fillStyle='#c0a060';g.fillRect(w/2-8*K,b.fy+b.fh/2,16*K,2*K);},
  shelf(g,R,w,h){const b=box(g,4*K,18*K,w-8*K,h-32*K,1.5,'#7d8084','#4a4d51');for(let i=1;i<4;i++){const sy=b.fy+b.fh*i/4;g.fillStyle='#8d9094';g.fillRect(4*K,sy-2*K,w-8*K,3*K);for(let k=0;k<4;k++){if(R()<.3)continue;const bw=(10+R()*16)*K,bh=(8+R()*8)*K;g.fillStyle=['#e2e0da','#2c3d5a','#8a6a3a','#d8d4ca'][k];g.fillRect(10*K+k*(w-20*K)/4,sy-2*K-bh,bw,bh);}}},
  cart(g,R,w,h){const b=box(g,10*K,8*K,w-20*K,h-16*K,.9,'#8d9094','#5d6064');g.fillStyle='#e6e4de';g.fillRect(b.tx+5*K,b.ty+6*K,w-30*K,16*K);g.fillRect(b.tx+5*K,b.ty+24*K,w-30*K,10*K);g.fillStyle='#1d1e22';g.fillRect(12*K,b.fy+6*K,w-24*K,b.fh-8*K);},
  document(g,R,w,h){g.save();g.translate(w*.5,h*.5-8*K);g.rotate(.3);g.fillStyle='#ece8dc';g.fillRect(-9*K,-12*K,18*K,24*K);g.fillStyle='#555';for(let i=0;i<5;i++)g.fillRect(-6*K,(-8+i*4)*K,(10-(i%2)*3)*K,1*K);g.restore();},
  blood(g,R,w,h){for(let i=0;i<12;i++){g.fillStyle=i%3?'rgba(92,11,11,.85)':'rgba(122,18,18,.85)';g.beginPath();g.ellipse(w*.25+R()*w*.5,h*.25+R()*h*.5,(3+R()*12)*K,(2+R()*9)*K,R()*3,0,7);g.fill();}for(let i=0;i<14;i++){g.fillStyle='rgba(92,11,11,.8)';g.beginPath();g.arc(R()*w,R()*h,(1+R()*2)*K,0,7);g.fill();}},
  bloodtrail(g,R,w,h){g.lineCap='round';const vert=h>=w;for(let k=0;k<4;k++){g.strokeStyle=`rgba(${70+k*8},10,10,${.35+R()*.3})`;g.lineWidth=(1.5+R()*3)*K;g.beginPath();if(vert){let cx=w/2+(k-1.5)*6*K;g.moveTo(cx,4);for(let yy=4;yy<h-4;yy+=6*K){cx+=(R()*5-2.5)*K;g.lineTo(cx,yy);}}else{let cy=h/2+(k-1.5)*6*K;g.moveTo(4,cy);for(let xx=4;xx<w-4;xx+=6*K){cy+=(R()*5-2.5)*K;g.lineTo(xx,cy);}}g.stroke();}g.lineCap='butt';},
  body(g,R,w,h){g.save();g.translate(w/2,h/2);g.rotate(.55);g.save();g.translate(-w/2-6*K,-h/2-14*K);F.blood(g,R,w,h);g.restore();g.scale(K,K);g.fillStyle='#22242a';g.fillRect(-11,-16,22,30);g.fillRect(-11,12,9,24);g.fillRect(2,12,9,22);g.fillStyle='#2e3138';g.fillRect(-20,-12,9,20);g.fillRect(11,-14,8,22);g.fillStyle='#8a7b6b';g.beginPath();g.arc(0,-24,8,0,7);g.fill();g.fillStyle='#3a2a1e';g.beginPath();g.arc(0,-26,7,Math.PI,0);g.fill();g.restore();},
  stairs(g,R,w,h){g.fillStyle='#050506';g.fillRect(4*K,4*K,w-8*K,h-8*K);const n=8,sw=(w-16*K)/n;for(let i=0;i<n;i++){g.fillStyle=shade('#6a665e',.95-i*.11);g.fillRect(8*K+i*sw,8*K,sw-2*K,h-16*K);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(8*K+i*sw+sw-3*K,8*K,2*K,h-16*K);}
   g.fillStyle='#8d9094';g.fillRect(6*K,6*K,w-12*K,4*K);g.fillRect(6*K,h-10*K,w-12*K,4*K);},
  door(g,R,w,h,open,num){const y=h/2;g.fillStyle='#0b0b0c';g.fillRect(2*K,y-8*K,w-4*K,16*K);
   if(!open){const b=box(g,3*K,y-5*K,w-6*K,10*K,1.75,'#4a2b18','#55321d');g.strokeStyle='#2a170b';g.lineWidth=2*K;g.strokeRect(11*K,b.fy+6*K,w-22*K,b.fh*.4);g.strokeRect(11*K,b.fy+b.fh*.5,w-22*K,b.fh*.42);g.lineWidth=1;
    g.fillStyle='#c9a24a';g.fillRect(w/2-12*K,b.fy+b.fh*.43,24*K,9*K);g.fillStyle='#2a170b';g.font='bold '+Math.round(8*K)+'px sans-serif';g.textAlign='center';g.fillText(num||'',w/2,b.fy+b.fh*.43+7.5*K);g.fillStyle='#d8b65c';g.fillRect(w-16*K,b.fy+b.fh*.52,4*K,4*K);}
   else box(g,3*K,y-5*K-(h*.5-6*K),10*K,h*.5+4*K,1.75,'#4a2b18','#55321d',true);}
 };

 /* ---------- 對外：貼圖快取 ---------- */
 /* PS 風格：縮成低解析度、降色階並加上 4×4 抖色，顯示時用最近點放大成大顆像素 */
 function pixelate(src,f,levels){const w=Math.max(1,Math.round(src.width/f)),h=Math.max(1,Math.round(src.height/f)),c=mk(w,h),g=c.getContext('2d');g.imageSmoothingEnabled=true;g.drawImage(src,0,0,w,h);
  const d=g.getImageData(0,0,w,h),a=d.data;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,b=(4*((2*(x&1)+3*(y&1))&3)+((2*((x>>1)&1)+3*((y>>1)&1))&3))/16;
   for(let k=0;k<3;k++)a[i+k]=Math.min(255,Math.floor(a[i+k]/255*levels+b)/levels*255);a[i+3]=a[i+3]<128?0:255;}
  g.putImageData(d,0,0);return c;}
 function add(scene,key,draw,soft){key=ST+'-'+key;if(scene.textures.exists(key))return key;let c=draw();if(PS)c=pixelate(c,soft?2:4,soft?24:14);scene.textures.addCanvas(key,c);if(PS)scene.textures.get(key).setFilter(Phaser.Textures.FilterMode.NEAREST);return key;}
 const T=(f,r,c)=>r>=0&&c>=0&&r<f.rows&&c<f.cols?f.tiles[r*f.cols+c]:'wall';
 function cellTexture(scene,f,r,c,broken){const t=T(f,r,c),v=hash(r,c,7)%6;
  const canvas=draw=>{const cv=mk(S,S),g=cv.getContext('2d');g.save();g.scale(Q,Q);draw(g);g.restore();return{cv,g};};
  if(STRUCT.has(t)){const below=T(f,r+1,c),face=r+1<f.rows&&!STRUCT.has(below),win=t==='window';
   if(face)return add(scene,'zcp-face-'+(win?'w':'n')+(broken?'b':'')+'-'+(v%3),()=>{const R=rng(hash(r,c,3)),o=canvas(g=>wallFace(g,R,win,broken));if(HD)finishHD(o.g,R,'wall');return o.cv;});
   if(win){const vertical=c===0||c===f.cols-1||(STRUCT.has(T(f,r-1,c))&&STRUCT.has(T(f,r+1,c)));return add(scene,'zcp-wtop-'+(vertical?'v':'h')+(broken?'b':''),()=>{const R=rng(5),o=canvas(g=>windowTop(g,R,vertical,broken));if(HD)finishHD(o.g,R,'wall');return o.cv;});}
   return add(scene,'zcp-top-'+(v%3),()=>{const R=rng(v+11),o=canvas(g=>wallTop(g,R));if(HD)finishHD(o.g,R,'wall');return o.cv;});}
  const mask=(STRUCT.has(T(f,r-1,c))?1:0)|(STRUCT.has(T(f,r,c-1))?2:0)|(STRUCT.has(T(f,r,c+1))?4:0);
  const kind=t==='tile'?'tile':'wood';
  return add(scene,'zcp-'+kind+'-'+v+'-'+mask,()=>{const R=rng(hash(v,mask,kind==='tile'?2:1));const cv=mk(S,S),g=cv.getContext('2d');
   if(HD)(kind==='tile'?tileHD:woodHD)(g,R,v);else(kind==='tile'?tile:wood)(g,R,v);g.save();g.scale(Q,Q);edges(g,mask);g.restore();return cv;});}
 function handles(o){return KINDS.has(o.kind);}
 /* 回傳 {key, up}：up 是貼圖在占格上方多出來的高度（以格為單位），用來畫出家具的立面 */
 function objectTexture(scene,o,g,open){const flat=FLAT.has(o.kind)||o.kind==='document',up=flat?0:1.25,w=g.w*S,h=g.h*S,num=(String(o.name||'').match(/\d+/)||[''])[0];
  const key='zcp-o-'+o.kind+'-'+String(o.id||o.x+'_'+o.y)+'-'+g.w+'x'+g.h+(o.kind==='door'?(open?'-open':'-shut'):'');
  const k2=add(scene,key,()=>{const cv=mk(w,h+up*S),ctx=cv.getContext('2d');ctx.translate(0,up*S);F[o.kind](ctx,rng(hash(o.x,o.y,o.kind.length)),w,h,open,num);return cv;});
  return{key:k2,up};}

 /* ---------- 打光：昏暗的底色，加上被牆擋住的光池 ---------- */
 const L=HD?64:32;
 function lights(f){const out=[],isS=(r,c)=>STRUCT.has(T(f,r,c));
  for(const o of f.objects||[]){if(o.kind==='nightstand')out.push({r:o.y-1,c:o.x-1,x:o.x-.5,y:o.y-.7,rad:4.2,col:[255,185,110],a:1});
   if(o.kind==='stairs')out.push({r:o.y-1,c:o.x-1,x:o.x,y:o.y-.8,rad:1.9,col:[255,50,40],a:.7});}
  for(let r=0;r<f.rows;r++)for(let c=0;c<f.cols;c++){if(T(f,r,c)!=='window')continue;let rr=r,cc=c,x=c+.5,y=r+.5;
   if(r===0){rr=1;y=1;}else if(r===f.rows-1){rr=r-1;y=r;}else if(c===0){cc=1;x=1;}else if(c===f.cols-1){cc=c-1;x=c;}else continue;
   if(!isS(rr,cc))out.push({r:rr,c:cc,x,y,rad:3.4,col:[95,135,190],a:.9});}
  const rows={};for(let r=0;r<f.rows;r++)for(let c=0;c<f.cols;c++)if(T(f,r,c)==='tile')(rows[r]=rows[r]||[]).push(c);
  const rk=Object.keys(rows).map(Number);if(rk.length){const mid=rk[Math.floor(rk.length/2)],cs=rows[mid];for(let i=Math.floor(cs.length/6);i<cs.length;i+=6)out.push({r:mid,c:cs[i],x:cs[i]+.5,y:mid+.5,rad:4.2,col:[225,205,165],a:1});}
  return out;}
 function region(f,Lt,doorCells){const R=Math.ceil(Lt.rad)+1,seen=new Set([Lt.r+','+Lt.c]),q=[[Lt.r,Lt.c]],p=new Path2D();
  while(q.length){const[r,c]=q.shift();p.rect(c*L-1,r*L-1,L+2,L+2);if(STRUCT.has(T(f,r-1,c)))p.rect(c*L-1,(r-1)*L,L+2,L+1);
   for(const[dr,dc]of[[1,0],[-1,0],[0,1],[0,-1]]){const nr=r+dr,nc=c+dc,k=nr+','+nc;if(seen.has(k)||STRUCT.has(T(f,nr,nc))||doorCells.has(k)||Math.max(Math.abs(nr-Lt.r),Math.abs(nc-Lt.c))>R)continue;seen.add(k);q.push([nr,nc]);}}
  return p;}
 function lightTextures(scene,f){const mkey=ST+'-zcp-light-'+f.id,gkey=ST+'-zcp-glow-'+f.id;if(scene.textures.exists(mkey))return{light:mkey,glow:gkey};
  const doorCells=new Set((f.objects||[]).filter(o=>o.kind==='door').map(o=>(o.y-1)+','+(o.x-1)));
  const ls=lights(f),W=f.cols*L,H=f.rows*L,lm=mk(W,H),g=lm.getContext('2d');g.fillStyle=PS?'#a8a4ae':HD?'#5e5a66':'#55525e';g.fillRect(0,0,W,H);
  for(const Lt of ls){g.save();g.clip(region(f,Lt,doorCells));g.globalCompositeOperation='lighter';const x=Lt.x*L,y=Lt.y*L,rad=Lt.rad*L,[cr,cg,cb]=Lt.col;
   const gr=g.createRadialGradient(x,y,2,x,y,rad);gr.addColorStop(0,`rgba(${cr},${cg},${cb},${Lt.a})`);gr.addColorStop(.45,`rgba(${cr},${cg},${cb},${Lt.a*.45})`);gr.addColorStop(1,`rgba(${cr},${cg},${cb},0)`);g.fillStyle=gr;g.fillRect(x-rad,y-rad,rad*2,rad*2);g.restore();}
  const gl=mk(W,H),gg=gl.getContext('2d');for(const Lt of ls){if(Lt.col[2]>150)continue;const x=Lt.x*L,y=Lt.y*L,gr=gg.createRadialGradient(x,y,0,x,y,L*.8);gr.addColorStop(0,`rgba(${Lt.col[0]},${Lt.col[1]},${Lt.col[2]},.35)`);gr.addColorStop(1,'rgba(0,0,0,0)');gg.fillStyle=gr;gg.fillRect(x-L,y-L,L*2,L*2);}
  if(PS){scene.textures.addCanvas(mkey,pixelate(lm,4,10));scene.textures.addCanvas(gkey,pixelate(gl,4,10));scene.textures.get(mkey).setFilter(Phaser.Textures.FilterMode.NEAREST);scene.textures.get(gkey).setFilter(Phaser.Textures.FilterMode.NEAREST);}
  else{scene.textures.addCanvas(mkey,lm);scene.textures.addCanvas(gkey,gl);}return{light:mkey,glow:gkey};}

 window.ZERO_CASE_PROCEDURAL_HOTEL=Object.freeze({
  enabled:f=>!off&&!!f&&FLOORS.has(f.id),
  cellTexture,handles,objectTexture,lightTextures
 });
})();
