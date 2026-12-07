/* ZERO CASE camera controller v2 — canonical runtime owner. */
(function(){
  'use strict';
  const VIEW_ROWS=5,VIEW_COLS=5;
  const dims=()=>window.ZERO_CASE_TERRAIN?.dimensions?.(window.S?.combatMap)||{rows:15,cols:15};
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function els(){return {vp:document.getElementById('gridViewport'),grid:document.getElementById('grid')};}
  function point(slot){
    const {vp,grid}=els();if(!vp||!grid||typeof window.gridRC!=='function')return null;
    const n=Number(slot);if(!n)return null;const p=window.gridRC(n);if(!p)return null;
    const d=dims(),cw=grid.clientWidth/d.cols,ch=grid.clientHeight/d.rows;if(!cw||!ch)return null;
    const maxL=Math.max(0,grid.scrollWidth-vp.clientWidth),maxT=Math.max(0,grid.scrollHeight-vp.clientHeight);
    return {vp,left:clamp((p.c-2)*cw,0,maxL),top:clamp((p.r-2)*ch,0,maxT)};
  }
  function set(slot,mode,smooth,framing){
    const p=framing||point(slot);if(!p)return false;const n=Number(slot);
    if(window.SW){SW.cameraSlot=n;SW.cameraManual=true;SW.cameraMode=mode||'actor';SW.cameraFocusSlot=n;SW.combatInitialFit=false;SW.cameraSettling=false;}
    window.__zeroCaseCameraPinSlot=n;window.__zeroCaseCameraHardLock=true;window.__zeroCaseCameraSettling=false;
    if(smooth&&p.vp.scrollTo)p.vp.scrollTo({left:p.left,top:p.top,behavior:'smooth'});else{p.vp.scrollLeft=p.left;p.vp.scrollTop=p.top;}
    return true;
  }
  function recenterPlayer(){
    const n=Number(window.S?.playerSlot||window.SW?.playerSlot||0);if(!n)return false;
    const p=point(n);if(!p)return false;
    clearPin();
    if(window.SW){SW.cameraSlot=n;SW.cameraManual=false;SW.cameraMode='player';SW.cameraFocusSlot=n;SW.combatInitialFit=false;SW.cameraSettling=false;}
    p.vp.scrollLeft=p.left;p.vp.scrollTop=p.top;
    return true;
  }
  function focusPlayer(){const n=Number(window.S?.playerSlot||window.SW?.playerSlot||0);return n?set(n,'player',false):false;}
  // 取景只消費既有格位與畫面幾何；不改角色位置、視野或戰鬥資料。
  function frameSlots(slots,anchor,mode,descent=false){
    const {vp,grid}=els();if(!vp||!grid||typeof window.gridRC!=='function')return false;
    const d=dims(),cw=grid.clientWidth/d.cols,ch=grid.clientHeight/d.rows;
    if(!(cw>0&&ch>0&&vp.clientWidth>0&&vp.clientHeight>0))return false;
    let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity,feedbackTop=Infinity;
    const gridRect=grid.getBoundingClientRect?.();
    for(const n of [...new Set(slots.map(Number))]){
      const p=window.gridRC(n);if(!Number.isInteger(n)||n<1||n>d.rows*d.cols||!p)return false;
      left=Math.min(left,p.c*cw);right=Math.max(right,(p.c+1)*cw);
      top=Math.min(top,p.r*ch);bottom=Math.max(bottom,(p.r+1)*ch);
      if(n===Number(anchor))feedbackTop=p.r*ch;
      if(!descent&&gridRect){
        for(const selector of ['.combatUnit','.combatUnit img']){
          const unit=document.querySelector?.('#grid .cell[data-grid-slot="'+n+'"] '+selector);
          const rect=unit?.getBoundingClientRect?.();
          if(rect&&rect.width>0&&rect.height>0){
            left=Math.min(left,rect.left-gridRect.left);right=Math.max(right,rect.left+rect.width-gridRect.left);
            top=Math.min(top,rect.top-gridRect.top);bottom=Math.max(bottom,rect.top+rect.height-gridRect.top);
            if(n===Number(anchor))feedbackTop=Math.min(feedbackTop,rect.top-gridRect.top);
          }
        }
      }
    }
    if(descent){const p=window.gridRC(Number(anchor));top=Math.min(top,(p.r-1.6)*ch);}
    else{
      // 與原 HP 浮字的 1.55em、頭頂 -4px、上飄 34px 保持同一呈現範圍。
      const floatLayer=document.getElementById('combatFloatLayer')||document.body;
      const fontSize=parseFloat(window.getComputedStyle?.(floatLayer)?.fontSize)||16;
      top=Math.min(top,feedbackTop-4-fontSize*1.55-34);
    }
    left-=cw*.1;right+=cw*.1;top-=ch*.1;bottom+=ch*.1;
    if(right-left>vp.clientWidth||bottom-top>vp.clientHeight)return false;
    // 已能看清楚就保持原鏡頭；否則只移到能容納整段演出的最近位置。
    const maxL=Math.max(0,grid.scrollWidth-vp.clientWidth),maxT=Math.max(0,grid.scrollHeight-vp.clientHeight);
    const framing={vp,left:clamp(clamp(vp.scrollLeft,right-vp.clientWidth,left),0,maxL),top:clamp(clamp(vp.scrollTop,bottom-vp.clientHeight,top),0,maxT)};
    return set(anchor,mode,false,framing);
  }
  function focusAttack(from,to){
    try{
      if(window.ZERO_CASE_VISIBILITY?.isCurrentlyVisible?.(window.S?.combatMap,Number(from))===true&&frameSlots([from,to],to,'attack'))return true;
      focusPlayer();return false;
    }catch(_){return false;}
  }
  function focusArtillery(target,slots){
    try{return frameSlots(Array.isArray(slots)?slots:[target],target,'impact',true)||set(target,'impact',false);}catch(_){return false;}
  }
  function focusEnemyBeforeMove(slot){return set(slot,'enemy',false);}
  function travel(from,to,duration=900){
    const a=point(from),b=point(to);if(!a||!b)return Promise.resolve(false);
    const vp=a.vp,sL=a.left,sT=a.top,dx=b.left-sL,dy=b.top-sT;
    if(window.SW){SW.cameraManual=true;SW.cameraMode='travel';SW.cameraFocusSlot=Number(to);}
    window.__zeroCaseCameraSettling=true;
    return new Promise(resolve=>{const t0=performance.now();function f(now){const q=Math.min(1,(now-t0)/Math.max(1,Number(duration)||900));vp.scrollLeft=sL+dx*q;vp.scrollTop=sT+dy*q;if(q<1){requestAnimationFrame(f);return;}vp.scrollLeft=b.left;vp.scrollTop=b.top;window.__zeroCaseCameraSettling=false;window.__zeroCaseCameraPinSlot=Number(to);window.__zeroCaseCameraHardLock=true;resolve(true);}requestAnimationFrame(f);});
  }
  function followMovedActor(from,to,duration=520){return travel(from,to,duration);}
  function apply(){
    if(window.__zeroCaseCameraHardLock||window.__zeroCaseCameraSettling)return false;
    // 手動拖曳保留精確像素，不能由 render 量化回格中心。
    if(window.SW?.cameraManual&&window.SW.cameraFocusSlot==null)return false;
    const {vp,grid}=els();if(!vp||!grid||typeof window.gridRC!=='function')return false;
    const n=Number(window.SW?.cameraManual?window.SW.cameraSlot:(window.S?.playerSlot||0));if(!n)return false;
    const p=point(n);if(!p)return false;
    vp.scrollLeft=p.left;vp.scrollTop=p.top;
    if(window.SW)SW.cameraSlot=n;
    return true;
  }
  function pan(dr,dc){
    const base=Number(window.SW?.cameraSlot||window.S?.playerSlot||33),p=window.gridRC(base);if(!p)return false;
    const d=dims(),r=clamp(p.r+Number(dr||0),2,Math.max(2,d.rows-3)),c=clamp(p.c+Number(dc||0),2,Math.max(2,d.cols-3));return set(window.gridSlot(r,c),'manual',false);
  }
  function clearPin(){window.__zeroCaseCameraPinSlot=0;window.__zeroCaseCameraHardLock=false;window.__zeroCaseCameraSettling=false;if(window.SW)SW.cameraFocusSlot=null;}
  window.ZERO_CASE_CAMERA={version:'v5',viewportRows:VIEW_ROWS,viewportCols:VIEW_COLS,dimensions:dims,point,focusSlot:set,focusPlayer,focusAttack,focusArtillery,recenterPlayer,focusEnemyBeforeMove,followMovedActor,travel,pan,apply,clearPin};
  window.__zeroCaseFocusCombatSlot=function(slot){focusEnemyBeforeMove(slot);return Promise.resolve();};
  window.__zeroCaseFocusPlayerCombat=function(){focusPlayer();return Promise.resolve();};
  window.__zeroCaseTravelCamera=travel;
  window.__zeroCaseCameraShouldHold=function(){return !!window.__zeroCaseCameraHardLock;};
  window.followCombatCameraToPlayer=focusPlayer;
  window.panCombatCamera=pan;
  window.combatCameraCenterForSlot=function(slot){const p=window.gridRC(Number(slot)||33),d=dims();return window.gridSlot(clamp(p.r,2,Math.max(2,d.rows-3)),clamp(p.c,2,Math.max(2,d.cols-3)));};
  window.ZERO_CASE_MODULES=Object.assign(window.ZERO_CASE_MODULES||{},{camera:'camera-controller'});
})();
