/* 玩家 Model 70 六段透明 PNG 動畫；只擁有暫態呈現，不寫入遊戲狀態。 */
(function(){
  'use strict';
  const atlas='assets/vfx/model70/shot-atlas-v5.9.13.png';
  const keys=Object.freeze(['muzzle','projectile','blood','miss','casing','smoke']);
  const pending=new Set();let image=null,loading=null,portal=null;
  const clock=()=>window.performance?.now?.()??Date.now();
  function cell(slot){
    if(!Number.isInteger(Number(slot))||Number(slot)<0)return null;
    return document.querySelector('#grid .cell[data-grid-slot="'+Number(slot)+'"]');
  }
  function point(slot){const r=cell(slot)?.getBoundingClientRect();return r&&r.width>0&&r.height>0?{x:r.left+r.width/2,y:r.top+r.height/2,width:r.width,height:r.height,size:Math.min(r.width,r.height)}:null;}
  function scene(){return {map:window.S?.combatMap,grid:document.querySelector('#grid')};}
  function valid(s){return !!s.grid&&window.S?.combat===true&&window.S.hp>0&&window.S.combatMap===s.map&&document.querySelector('#grid')===s.grid;}
  function prepare(){
    if(image)return Promise.resolve(true);
    if(loading)return loading;
    loading=new Promise(resolve=>{
      let timer,done=false,img;const finish=ok=>{if(done)return;done=true;clearTimeout(timer);if(ok)image=img;resolve(ok);};
      try{img=new Image();img.onload=()=>finish(img.naturalWidth>0&&img.naturalHeight>0);img.onerror=()=>finish(false);timer=setTimeout(()=>finish(false),1200);img.src=atlas;}catch(_){finish(false);}
    });
    return loading;
  }
  function viewport(){return document.querySelector('#gridViewport')||document.querySelector('.gridViewport')||document.querySelector('#grid');}
  function layer(){
    if(portal?.isConnected)return portal;
    portal=document.createElement('div');portal.id='zcModel70FxLayer';portal.setAttribute('aria-hidden','true');
    Object.assign(portal.style,{position:'fixed',pointerEvents:'none',zIndex:'10025',overflow:'hidden'});document.body.appendChild(portal);return portal;
  }
  function bounds(){const r=viewport()?.getBoundingClientRect();if(!r||r.width<=0||r.height<=0)return null;const el=layer();Object.assign(el.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});return r;}
  function release(){if(portal&&!portal.children.length){portal.remove();portal=null;}}
  function track(p){pending.add(p);p.then(()=>pending.delete(p),()=>pending.delete(p));return p;}
  // 每次重繪讀取真正格位與 viewport；命中只在目標格內，飛行層僅由 viewport 裁切。
  function sequence(kind,slot,duration,s,move,angle=0,delay=0){
    return track((async()=>{
      if(!(await prepare())||!valid(s)||!point(slot))return;
      let canvas,context,parent;
      try{
        parent=document.createElement('div');Object.assign(parent.style,{position:'absolute',pointerEvents:'none',overflow:'hidden'});
        canvas=document.createElement('canvas');canvas.width=256;canvas.height=256;canvas.dataset.model70Kind=kind;canvas.setAttribute('aria-hidden','true');
        Object.assign(canvas.style,{position:'absolute',pointerEvents:'none',transformOrigin:'50% 50%'});parent.appendChild(canvas);layer().appendChild(parent);context=canvas.getContext('2d');
        if(!context)return;
        const start=clock()+delay,row=keys.indexOf(kind);
        await new Promise(resolve=>{
          let frameId,timer,ended=false;
          function finish(){if(ended)return;ended=true;if(typeof cancelAnimationFrame==='function')cancelAnimationFrame(frameId);clearTimeout(timer);resolve();}
          function tick(){
            try{
              const base=point(slot),muzzle=(kind==='muzzle'||kind==='smoke')?window.ZERO_CASE_SHOOTING_VISUALS?.muzzle?.(slot,slot):null,p=muzzle&&base?{...base,...muzzle}:base,v=bounds();if(!valid(s)||!p||!v){finish();return;}
              const elapsed=clock()-start;if(elapsed<0){frameId=requestAnimationFrame(tick);return;}
              const ratio=Math.max(0,Math.min(1,elapsed/duration)),index=Math.min(5,Math.floor(ratio*6));canvas.dataset.frame=String(index);
              const w=kind==='casing'?p.size*.35:kind==='projectile'?p.size*.68:p.size*.98;
              if(move){
                Object.assign(parent.style,{left:'0px',top:'0px',width:v.width+'px',height:v.height+'px'});
                const target=move(ratio,p);if(!target){finish();return;}
                Object.assign(canvas.style,{left:(target.x-v.left)+'px',top:(target.y-v.top)+'px',width:w+'px',height:w+'px',transform:'translate(-50%,-50%) rotate('+angle+'deg)'});
              }else{
                Object.assign(parent.style,{left:(p.x-p.width/2-v.left)+'px',top:(p.y-p.height/2-v.top)+'px',width:p.width+'px',height:p.height+'px'});
                Object.assign(canvas.style,{left:p.width/2+'px',top:p.height/2+'px',width:w+'px',height:w+'px',transform:'translate(-50%,-50%) rotate('+angle+'deg)'});
              }
              const x=Math.round(index*image.naturalWidth/6),y=Math.round(row*image.naturalHeight/6),right=Math.round((index+1)*image.naturalWidth/6),bottom=Math.round((row+1)*image.naturalHeight/6);
              context.clearRect(0,0,256,256);context.drawImage(image,x,y,right-x,bottom-y,0,0,256,256);
              if(ratio>=1){finish();return;}frameId=requestAnimationFrame(tick);
            }catch(_){finish();}
          }
          timer=setTimeout(finish,delay+duration+300);tick();
        });
      }catch(_){}finally{parent?.remove();release();}
    })().catch(()=>{}));
  }
  function picture(slot,frames,duration,s){
    try{if(!valid(s))return;const img=document.querySelector('#grid .cell[data-grid-slot="'+Number(slot)+'"] .playerUnit img');if(!img?.animate)return;
      const a=img.animate(frames,{duration,easing:'ease-out',fill:'none'});
      return track(new Promise(resolve=>{let id,fallback,finished=false;const end=()=>{if(finished)return;finished=true;clearTimeout(id);clearTimeout(fallback);try{a.cancel();}catch(_){}resolve();};
        const watch=()=>{if(!valid(s)){end();return;}id=setTimeout(watch,30);};watch();Promise.resolve(a.finished).then(end,end);fallback=setTimeout(end,duration+100);
      }));
    }catch(_){}
  }
  async function shot(from,to,duration=420){
    const s=scene();if(!(await prepare())||!valid(s))return;
    window.ZERO_CASE_SHOOTING_VISUALS?.face?.(from,to);const a=point(from),b=point(to);if(!a||!b)return;const dx=b.x-a.x,dy=b.y-a.y,angle=Math.atan2(dy,dx)*180/Math.PI,length=Math.hypot(dx,dy)||1;
    picture(from,[{translate:'0px 0px'},{translate:(-dx/length*4)+'px '+(-dy/length*4)+'px',offset:.18},{translate:'0px 0px'}],180,s);
    sequence('muzzle',from,180,s,null,angle);sequence('smoke',from,540,s,null,angle,100);
    await sequence('projectile',from,Math.max(120,Number(duration)||420),s,ratio=>{const original=point(from),muzzle=window.ZERO_CASE_SHOOTING_VISUALS?.muzzle?.(from,to),start=muzzle&&original?{...original,...muzzle}:original,end=point(to);return start&&end?{x:start.x+(end.x-start.x)*ratio,y:start.y+(end.y-start.y)*ratio}:null;},angle);
  }
  function impact(slot){return sequence('blood',slot,300,scene());}
  function miss(slot){return sequence('miss',slot,280,scene());}
  function recover(from,to){
    const s=scene();picture(from,[{translate:'0px 0px',rotate:'0deg'},{translate:'-2px 1px',rotate:'-2deg',offset:.3},{translate:'0px 0px',rotate:'0deg'}],500,s);
    return sequence('casing',from,360,s,(ratio,p)=>({x:p.x+p.size*(-.08+.32*ratio),y:p.y+p.size*(-.15-.22*Math.sin(ratio*Math.PI)+.25*ratio)}),0,120);
  }
  async function settle(){while(pending.size)await Promise.all([...pending]);}
  window.playModel70ShotFx=shot;window.playModel70ImpactFx=impact;
  window.ZERO_CASE_MODEL70_EFFECTS=Object.freeze({version:'5.12.1',owner:'js/weapons/model70-effects.js',tracerTail:true,atlas,keys,frameCount:6,prepare,miss,recover,settle});
})();
