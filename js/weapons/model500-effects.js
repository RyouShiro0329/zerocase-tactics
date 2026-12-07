/* Model 500 exclusive audio and transparent animation assets. */
(function(){
  'use strict';
  const sounds={shot:'assets/audio/player/model500/shot.wav',reload:'assets/audio/player/model500/reload.wav'};
  const art={muzzle:'assets/weapons/model500-muzzle.png',tracer:'assets/weapons/model500-tracer.png',single:'assets/weapons/model500-single.png',penetration:'assets/weapons/model500-penetration.png',terminal:'assets/weapons/model500-terminal.png'};
  function sound(key,volume=1){
    if(key==='eject'){window.playFalSfx?.('casing',volume);return;}
    try{const audio=new Audio(sounds[key]);audio.volume=Math.max(0,Math.min(1,volume));audio.play()?.catch?.(()=>{});}catch(_){}
  }
  function point(slot){
    const cell=document.querySelector('#grid .cell[data-grid-slot="'+Number(slot)+'"]')||document.querySelector('#grid .cell:nth-child('+Number(slot)+')');
    const rect=cell?.getBoundingClientRect();return rect?{x:rect.left+rect.width/2,y:rect.top+rect.height/2,size:Math.max(rect.width,rect.height)}:null;
  }
  function sprite(key,position,size,frames,duration){
    if(!position)return Promise.resolve();
    const img=document.createElement('img');img.src=art[key];img.alt='';img.setAttribute('aria-hidden','true');
    Object.assign(img.style,{position:'fixed',left:position.x+'px',top:position.y+'px',width:size+'px',height:size+'px',objectFit:'contain',pointerEvents:'none',zIndex:'10020',transform:'translate(-50%,-50%)'});
    document.body.appendChild(img);
    if(typeof img.animate!=='function'){setTimeout(()=>img.remove(),duration);return new Promise(done=>setTimeout(done,duration));}
    const animation=img.animate(frames,{duration,easing:'ease-out',fill:'forwards'});
    return animation.finished.catch(()=>{}).then(()=>img.remove());
  }
  function shot(from,to,duration){
    const original=point(from),muzzle=window.ZERO_CASE_SHOOTING_VISUALS?.muzzle?.(from,to),a=muzzle&&original?{...original,...muzzle}:original,b=point(to);if(!a||!b)return Promise.resolve();
    sprite('muzzle',a,a.size*.82,[{opacity:0,transform:'translate(-50%,-50%) scale(.4)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.15},{opacity:0,transform:'translate(-50%,-50%) scale(1.35)'}],180);
    const dx=b.x-a.x,dy=b.y-a.y,angle=Math.atan2(dy,dx)*180/Math.PI;
    return sprite('tracer',a,a.size*.72,[{opacity:0,transform:'translate(-50%,-50%) rotate('+angle+'deg) scale(.7)'},{opacity:1,transform:'translate(calc(-50% + '+(dx*.22)+'px),calc(-50% + '+(dy*.22)+'px)) rotate('+angle+'deg)',offset:.20},{opacity:1,transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) rotate('+angle+'deg)',offset:.92},{opacity:0,transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) rotate('+angle+'deg)'}],duration);
  }
  function impact(slot,kind){
    const p=point(slot);if(!p)return;
    const key=kind==='penetration'?'penetration':kind==='single'?'single':'terminal';
    sprite(key,p,p.size*.74,[{opacity:0,transform:'translate(-50%,-50%) scale(.3)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.2},{opacity:0,transform:'translate(-50%,-50%) scale(1.5)'}],300);
  }
  window.playModel500Sfx=sound;window.playModel500ShotFx=shot;window.playModel500Impact=impact;
  window.ZERO_CASE_MODEL500_EFFECTS=Object.freeze({version:'5.7.5',owner:'js/weapons/model500-effects.js',keys:Object.freeze(Object.keys(art))});
})();
