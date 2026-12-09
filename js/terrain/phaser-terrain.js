/* ZeroCase v5.12.1 — Phaser terrain/furniture presentation; input, camera and combat keep canonical owners. */
(function(){'use strict';
 const OWNER='js/terrain/phaser-terrain.js';
 let game=null,scene=null,graphics=null,surface=null,viewport=null,resizeObserver=null;
 let dirty=true,signature='',width=0,height=0,dpr=1,tileSignature='';
 let sprites=[],objectSprites=[],lightSprite=null,glowSprite=null;
 const assetKey=path=>'zc-hotel-'+String(path||'').replace(/[^a-zA-Z0-9]/g,'-');
 function tileTexture(w,h){
  const key=[w,h,dpr].join(':');if(tileSignature===key)return;tileSignature=key;
  for(const sprite of sprites)sprite.destroy();sprites=[];
  if(scene.textures.exists('zc-empty-cell'))scene.textures.remove('zc-empty-cell');
  const texture=scene.textures.createCanvas('zc-empty-cell',Math.ceil(w*dpr),Math.ceil(h*dpr)),ctx=texture.getContext(),W=texture.width,H=texture.height,R=4*dpr;
  ctx.save();ctx.beginPath();ctx.roundRect(0,0,W,H,R);ctx.clip();
  const gradient=ctx.createLinearGradient(0,0,0,H);gradient.addColorStop(0,'#1b1c18');gradient.addColorStop(1,'#080908');ctx.fillStyle=gradient;ctx.fillRect(0,0,W,H);
  // Procedural texture matches the original inset black shadow; no map image asset is loaded.
  ctx.shadowColor='#000';ctx.shadowBlur=18*dpr;ctx.fillStyle='#000';ctx.beginPath();ctx.rect(-W,-H,W*3,H*3);ctx.roundRect(0,0,W,H,R);ctx.fill('evenodd');ctx.restore();texture.refresh();
 }

 const STRUCTURE=new Set(['wall','window']);
 function tileAngle(f,r,c){
  const i=r*f.cols+c,t=f.tiles[i];if(!STRUCTURE.has(t))return 0;
  const explicit=f.tileRotations?.[i];if([0,90,180,270].includes(explicit))return explicit;
  const at=(y,x)=>y>=0&&x>=0&&y<f.rows&&x<f.cols&&STRUCTURE.has(f.tiles[y*f.cols+x]);
  const v=Number(at(r-1,c))+Number(at(r+1,c)),h=Number(at(r,c-1))+Number(at(r,c+1));
  if(v>h)return 90;if(h>v)return 0;
  if(c===0||c===f.cols-1)return 90;
  return 0;
 }
 function shatteredTexture(){
  const sourceKey=assetKey('assets/procedural/tile-window-d0.png'),source=scene.textures.get(sourceKey)?.getSourceImage?.();
  if(!source||scene.textures.exists('zc-window-shattered'))return;
  const texture=scene.textures.createCanvas('zc-window-shattered',source.width,source.height),ctx=texture.getContext(),w=source.width/192,h=source.height/192;
  ctx.drawImage(source,0,0);
  ctx.fillStyle='#15201d';ctx.beginPath();ctx.moveTo(26*w,44*h);ctx.lineTo(169*w,44*h);ctx.lineTo(169*w,122*h);ctx.lineTo(26*w,122*h);ctx.closePath();ctx.fill();
  ctx.fillStyle='#071210';ctx.beginPath();ctx.moveTo(35*w,60*h);ctx.lineTo(75*w,52*h);ctx.lineTo(96*w,78*h);ctx.lineTo(124*w,52*h);ctx.lineTo(160*w,67*h);ctx.lineTo(145*w,108*h);ctx.lineTo(104*w,91*h);ctx.lineTo(64*w,110*h);ctx.lineTo(34*w,99*h);ctx.closePath();ctx.fill();
  const shards=[[[26,44],[71,44],[55,67],[45,77]],[[119,44],[170,44],[168,85],[146,70]],[[26,120],[59,93],[78,121]],[[127,119],[147,89],[168,120]],[[88,43],[97,72],[102,43]]];
  for(const pts of shards){ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x*w,y*h):ctx.moveTo(x*w,y*h));ctx.closePath();ctx.fillStyle='rgba(92,151,150,.57)';ctx.fill();ctx.strokeStyle='#9cb3a9';ctx.lineWidth=1.5*w;ctx.stroke();}
  ctx.strokeStyle='rgba(188,216,201,.86)';ctx.lineWidth=1.5*w;
  for(const p of [[[53,54],[75,70],[95,75],[107,91]],[[161,55],[132,73],[109,91],[93,105]],[[33,88],[65,82],[83,99]],[[120,105],[145,102],[156,118]]]){ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x*w,y*h):ctx.moveTo(x*w,y*h));ctx.stroke();}
  ctx.strokeStyle='#4b5b50';ctx.lineWidth=6*w;ctx.strokeRect(20*w,39*h,153*w,89*h);
  texture.refresh();
 }
 function rotatedTile(baseKey,degrees){
  const angle=((Number(degrees)||0)%360+360)%360;if(!angle)return baseKey;
  const key=baseKey+'-rot'+angle;if(scene.textures.exists(key))return key;
  const source=scene.textures.get(baseKey)?.getSourceImage?.();if(!source)return baseKey;
  const texture=scene.textures.createCanvas(key,source.width,source.height),ctx=texture.getContext();
  ctx.translate(source.width/2,source.height/2);ctx.rotate(angle*Math.PI/180);ctx.drawImage(source,-source.width/2,-source.height/2,source.width,source.height);texture.refresh();return key;
 }
 function markDirty(){dirty=true;}
 function release(){
  resizeObserver?.disconnect();resizeObserver=null;
  viewport?.removeEventListener('scroll',markDirty);
  window.removeEventListener('resize',markDirty);
  document.removeEventListener('visibilitychange',markDirty);
  if(game)game.destroy(true);game=scene=graphics=null;
  surface?.remove();surface=null;viewport=null;signature='';tileSignature='';sprites=[];objectSprites=[];lightSprite=glowSprite=null;width=height=0;
 }
 function paint(){
  if(!scene||!graphics||!viewport)return;
  const state=window.S,map=state?.combatMap,grid=document.getElementById('grid');
  if(!state?.combat||!map||!grid){if(surface)surface.style.display='none';return;}
  surface.style.display='block';
  const ratio=Math.max(1,Math.min(3,Number(window.devicePixelRatio)||1));
  const w=viewport.clientWidth,h=viewport.clientHeight;if(!(w>0&&h>0))return;
  if(w!==width||h!==height||ratio!==dpr){width=w;height=h;dpr=ratio;game.scale.resize(Math.round(w*dpr),Math.round(h*dpr));graphics.setScale(dpr);dirty=true;}
  // Phaser owns physical pixels; CSS owns the original viewport size. No input scaling or giant map texture.
  game.canvas.style.width=width+'px';game.canvas.style.height=height+'px';
  // Sticky overlay stays attached to the scrollport in the browser compositor.
  // Avoid one-frame exposure when scrolling occurs before the Phaser update tick.
  surface.style.width=width+'px';surface.style.height=height+'px';
  surface.style.marginBottom='-'+height+'px';
  const key=[width,height,dpr,viewport.scrollLeft,viewport.scrollTop,grid.clientWidth,grid.clientHeight,map.rows,map.cols].join(':');
  const viewKey=key+':'+String(map.hotelFloorId||'')+':'+(map.hotelPainted?'hotel':'test')+':'+[...(map.walls||[])].join(',')+':'+[...(map.brokenWindows||[])].join(',');
  if(!dirty&&signature===viewKey)return;signature=viewKey;dirty=false;
  const cols=Number(map.cols),rows=Number(map.rows),cells=grid.__zeroCaseCells;
  if(!cells?.length)return;
  const first=cells[0],rect=first.getBoundingClientRect(),cw=rect.width,ch=rect.height;
  const strideX=cols>1?cells[1].getBoundingClientRect().left-rect.left:cw;
  const strideY=rows>1?cells[cols].getBoundingClientRect().top-rect.top:ch;
  if(!(strideX>0&&strideY>0))return;
  const left=viewport.scrollLeft,top=viewport.scrollTop;
  graphics.clear();graphics.fillStyle(0x4a473f,1);graphics.fillRect(0,0,width,height);
  const c0=Math.max(0,Math.floor(left/strideX)),r0=Math.max(0,Math.floor(top/strideY));
  const c1=Math.min(cols-1,Math.ceil((left+width)/strideX)),r1=Math.min(rows-1,Math.ceil((top+height)/strideY));
  tileTexture(cw,ch);let used=0;const gridRect=grid.getBoundingClientRect();
  for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){
   const cell=cells[r*cols+c];if(!cell)continue;
   const bounds=cell.getBoundingClientRect();const x=(bounds.left-gridRect.left-left)*dpr,y=(bounds.top-gridRect.top-top)*dpr;
   const sprite=sprites[used]||(sprites[used]=scene.add.image(0,0,'zc-empty-cell').setOrigin(0));used++;
   const floor=map.hotelPainted?window.ZERO_CASE_HOTEL_LAYOUT?.floors?.find(f=>f.id===map.hotelFloorId):null;
   const img=floor?.tileAssets?.[floor.tiles[r*cols+c]];
   const tile=floor?.tiles[r*cols+c],broken=tile==='window'&&map.brokenWindows?.has?.(r*cols+c+1);
   const base=broken&&scene.textures.exists('zc-window-shattered')?'zc-window-shattered':img&&scene.textures.exists(assetKey(img))?assetKey(img):'zc-empty-cell';
   const PROC=(window.ZERO_CASE_PROCEDURAL_STREET?.enabled?.(floor)?window.ZERO_CASE_PROCEDURAL_STREET:window.ZERO_CASE_PROCEDURAL_HOTEL),useProc=!!PROC?.enabled?.(floor);
   const texture=useProc?PROC.cellTexture(scene,floor,r,c,broken):floor&&STRUCTURE.has(tile)?rotatedTile(base,tileAngle(floor,r,c)):base;
   if(sprite.texture.key!==texture)sprite.setTexture(texture);
   sprite.setVisible(true).setPosition(x,y).setDisplaySize(bounds.width*dpr,bounds.height*dpr);
  }
  for(let i=used;i<sprites.length;i++)sprites[i].setVisible(false);
  const floor=map.hotelPainted?window.ZERO_CASE_HOTEL_LAYOUT?.floors?.find(f=>f.id===map.hotelFloorId):null;
  const geom=window.ZERO_CASE_REGIONS?.hotelObjectGeometry;let objectsUsed=0;
  if(floor&&geom){for(const o of floor.objects){
    if(['spawn','enemy','exit'].includes(o.kind))continue;
    const PROC=(window.ZERO_CASE_PROCEDURAL_STREET?.enabled?.(floor)?window.ZERO_CASE_PROCEDURAL_STREET:window.ZERO_CASE_PROCEDURAL_HOTEL);
    if(PROC?.enabled?.(floor)&&PROC.handles(o)){
     const g=geom(o,cols),ox=o.x-1,oy=o.y-1,open=o.kind==='door'&&!o.locked&&!map.walls.has((o.y-1)*cols+o.x);
     const pt=PROC.objectTexture(scene,o,g,open),drawW=g.w*strideX,drawH=g.h*strideY,edgeX=ox*strideX-left,edgeY=oy*strideY-top,upH=pt.up*strideY;
     if(edgeX+drawW<0||edgeY+drawH<0||edgeX>width||edgeY-upH>height)continue;
     const ob=objectSprites[objectsUsed]||(objectSprites[objectsUsed]=scene.add.image(0,0,pt.key));objectsUsed++;
     if(ob.texture.key!==pt.key)ob.setTexture(pt.key);
     ob.setOrigin(.5,1).setDepth(10+oy+g.h+(['blood','bloodtrail','body','stairs','decal','streetname'].includes(o.kind)?-50:0)).setVisible(true).setPosition((edgeX+drawW/2)*dpr,(edgeY+drawH)*dpr).setDisplaySize(drawW*dpr,(drawH+upH)*dpr);
     continue;}
    let src=o.assetPath;if(!src||!src.startsWith('assets/procedural/'))continue;
    if(o.kind==='door'&&!o.locked&&!map.walls.has((o.y-1)*cols+o.x))src='assets/procedural/door-open-d0.png';
    const texture=assetKey(src);if(!scene.textures.exists(texture))continue;
    const g=geom(o,cols),ox=o.x-1,oy=o.y-1;
    const edgeX=(ox*strideX-left),edgeY=(oy*strideY-top),drawW=g.w*strideX,drawH=g.h*strideY;
    if(edgeX+drawW<0||edgeY+drawH<0||edgeX>width||edgeY>height)continue;
    const factor=Math.max(.15,Math.min(3,Number(o.visualScale)||1));
    const dw=drawW*factor,dh=drawH*factor;
    const offsetX=Number(o.visualOffsetX||0)*strideX,offsetY=Number(o.visualOffsetY||0)*strideY;
    const ob=objectSprites[objectsUsed]||(objectSprites[objectsUsed]=scene.add.image(0,0,texture).setOrigin(.5));objectsUsed++;
    if(ob.texture.key!==texture)ob.setTexture(texture);
    ob.setOrigin(.5).setDepth(10+oy+g.h).setVisible(true).setPosition((edgeX+drawW/2+offsetX)*dpr,(edgeY+drawH/2+offsetY)*dpr).setDisplaySize(dw*dpr,dh*dpr);
  }}
  for(let i=objectsUsed;i<objectSprites.length;i++)objectSprites[i].setVisible(false);
  const PROC=(window.ZERO_CASE_PROCEDURAL_STREET?.enabled?.(floor)?window.ZERO_CASE_PROCEDURAL_STREET:window.ZERO_CASE_PROCEDURAL_HOTEL);
  if(PROC?.enabled?.(floor)){const lt=PROC.lightTextures(scene,floor);
   lightSprite=lightSprite||scene.add.image(0,0,lt.light).setOrigin(0).setDepth(1000).setBlendMode(Phaser.BlendModes.MULTIPLY);
   glowSprite=glowSprite||scene.add.image(0,0,lt.glow).setOrigin(0).setDepth(1001).setBlendMode(Phaser.BlendModes.ADD);
   for(const [sp,k] of [[lightSprite,lt.light],[glowSprite,lt.glow]]){if(sp.texture.key!==k)sp.setTexture(k);sp.setVisible(true).setPosition(-left*dpr,-top*dpr).setDisplaySize(cols*strideX*dpr,rows*strideY*dpr);}}
  else{lightSprite?.setVisible(false);glowSprite?.setVisible(false);}
 }
 function sync(){
  const vp=document.getElementById('gridViewport');
  if(!vp||!window.S?.combatMap||!window.S.combat){if(surface)surface.style.display='none';return false;}
  if(viewport!==vp&&game)release();
  if(!game){
   if(!window.Phaser?.Game)throw new Error('Phaser 地形引擎尚未載入。');
   viewport=vp;surface=document.createElement('div');surface.id='zcPhaserTerrainSurface';surface.setAttribute('aria-hidden','true');vp.prepend(surface);
   game=new Phaser.Game({type:Phaser.CANVAS,parent:surface,width:Math.max(1,vp.clientWidth),height:Math.max(1,vp.clientHeight),backgroundColor:'#4a473f',transparent:false,
    banner:false,audio:{noAudio:true},input:{mouse:false,touch:false,keyboard:false,gamepad:false},render:{antialias:true,pixelArt:false,roundPixels:false},
    scene:{create(){scene=this;graphics=this.add.graphics().setDepth(-1);
      const assets=new Set(),layout=window.ZERO_CASE_HOTEL_LAYOUT;
      for(const f of layout?.floors||[]){for(const p of Object.values(f.tileAssets||{}))assets.add(p);for(const o of f.objects||[])if(o.assetPath?.startsWith('assets/procedural/'))assets.add(o.assetPath);}
      assets.add('assets/procedural/door-open-d0.png');
      for(const p of assets)if(!this.textures.exists(assetKey(p)))this.load.image(assetKey(p),p);
      if(assets.size){this.load.once('complete',()=>{shatteredTexture();markDirty();});this.load.start();}
      markDirty();},update:paint}});
   viewport.addEventListener('scroll',markDirty,{passive:true});window.addEventListener('resize',markDirty);
   document.addEventListener('visibilitychange',markDirty);
   if(window.ResizeObserver){resizeObserver=new ResizeObserver(markDirty);resizeObserver.observe(vp);}
  }
  markDirty();return true;
 }
 function status(){return {owner:OWNER,engine:window.Phaser?.VERSION||'',ready:!!scene,cssWidth:width,cssHeight:height,pixelRatio:dpr,canvasWidth:game?.canvas.width||0,canvasHeight:game?.canvas.height||0};}
 window.ZERO_CASE_PHASER_TERRAIN=Object.freeze({owner:OWNER,sync,release,status});
})();
