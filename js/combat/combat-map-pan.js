
(function(){
  'use strict';
  const VIEW_ROWS=5,VIEW_COLS=5;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  let cancelDrag=()=>{};
  const inputLocked=()=>!!window.ZERO_CASE_COMBAT?.inputLocked?.();
  const dims=()=>window.ZERO_CASE_TERRAIN?.dimensions?.(window.S?.combatMap)||{rows:15,cols:15};
  function get(){return {vp:document.getElementById('gridViewport'),grid:document.getElementById('grid')};}
  function fitPlayer(){
    const {vp,grid}=get();if(!vp||!grid)return;
    if(typeof window.positionCombatViewport==='function'){window.positionCombatViewport();window.ZERO_CASE_CAMERA?.focusPlayer?.();return;}
    const d=dims(),widthPct=d.cols/VIEW_COLS*100,heightPct=d.rows/VIEW_ROWS*100;
    grid.style.setProperty('width',widthPct+'%','important');grid.style.setProperty('height',heightPct+'%','important');grid.style.setProperty('min-width',widthPct+'%','important');grid.style.setProperty('min-height',heightPct+'%','important');
    grid.style.setProperty('grid-template-columns','repeat('+d.cols+',minmax(0,1fr))','important');grid.style.setProperty('grid-template-rows','repeat('+d.rows+',minmax(0,1fr))','important');
    if(window.ZERO_CASE_CAMERA&&typeof window.ZERO_CASE_CAMERA.focusPlayer==='function'){
      window.ZERO_CASE_CAMERA.focusPlayer();
      return;
    }
  }
  function focusSlot(slot, smooth){
    if(window.ZERO_CASE_CAMERA&&typeof window.ZERO_CASE_CAMERA.focusEnemyBeforeMove==='function'){
      return window.ZERO_CASE_CAMERA.focusEnemyBeforeMove(slot);
    }
    const {vp,grid}=get();if(!vp||!grid)return;
    const p=gridRC(Number(slot));if(!p)return;
    const d=dims(),cw=grid.clientWidth/d.cols,ch=grid.clientHeight/d.rows;
    const maxL=Math.max(0,grid.scrollWidth-vp.clientWidth),maxT=Math.max(0,grid.scrollHeight-vp.clientHeight);
    vp.scrollLeft=clamp((p.c-2)*cw,0,maxL);vp.scrollTop=clamp((p.r-2)*ch,0,maxT);
  }
  function updateCameraState(){
    const {vp,grid}=get(); if(!vp||!grid||!window.SW||window.__zeroCaseCameraSettling||window.__zeroCaseCameraHardLock)return;
    const d=dims(),cw=grid.clientWidth/d.cols,ch=grid.clientHeight/d.rows;
    if(!cw||!ch)return;
    const c=clamp(Math.floor((vp.scrollLeft+vp.clientWidth/2)/cw),0,d.cols-1);
    const r=clamp(Math.floor((vp.scrollTop+vp.clientHeight/2)/ch),0,d.rows-1);
    SW.cameraSlot=gridSlot(r,c);SW.cameraManual=true;
  }
  function bind(){
    const {vp}=get(); if(!vp||vp.dataset.panOnlyFinal==='1')return;
    vp.dataset.panOnlyFinal='1';
    const pts=new Map();
    let drag=null,moved=false,suppressClickUntil=0;
    cancelDrag=()=>{for(const id of pts.keys()){try{vp.releasePointerCapture(id);}catch(_){}}pts.clear();drag=null;moved=false;suppressClickUntil=performance.now()+420;vp.classList.remove('isDragging');};
    function block(e){if(!inputLocked())return false;cancelDrag();e.stopImmediatePropagation();if(e.cancelable)e.preventDefault();return true;}

    vp.addEventListener('pointerdown',function(e){
      if(block(e))return;
      e.stopImmediatePropagation();
      pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
      try{vp.setPointerCapture(e.pointerId);}catch(_){ }
      if(pts.size===1){drag={x:e.clientX,y:e.clientY,sx:vp.scrollLeft,sy:vp.scrollTop};moved=false;vp.classList.add('isDragging');}
      if(e.cancelable)e.preventDefault();
    },true);
    vp.addEventListener('pointermove',function(e){
      if(block(e))return;
      if(!pts.has(e.pointerId))return;
      e.stopImmediatePropagation();pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
      // Any second finger is ignored for zoom; this feature is intentionally removed.
      if(pts.size!==1||!drag)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(Math.hypot(dx,dy)>4){
        moved=true;
        // A deliberate player pan takes control away from cinematic focus.
        window.__zeroCaseCameraPinSlot=0;
        window.__zeroCaseCameraHardLock=false;
        if(window.SW){SW.cameraFocusSlot=null;SW.cameraManual=true;SW.combatInitialFit=false;}
      }
      if(moved){vp.scrollLeft=drag.sx-dx;vp.scrollTop=drag.sy-dy;updateCameraState();if(e.cancelable)e.preventDefault();}
    },true);
    function end(e){
      if(block(e))return;
      if(!pts.has(e.pointerId))return;
      e.stopImmediatePropagation();pts.delete(e.pointerId);
      try{vp.releasePointerCapture(e.pointerId);}catch(_){ }
      if(pts.size===1){const q=[...pts.entries()][0];drag={x:q[1].x,y:q[1].y,sx:vp.scrollLeft,sy:vp.scrollTop};}
      else drag=null;
      vp.classList.remove('isDragging');
      if(moved)suppressClickUntil=performance.now()+420;
      updateCameraState();
      if(e.cancelable&&moved)e.preventDefault();
    }
    vp.addEventListener('pointerup',end,true);vp.addEventListener('pointercancel',end,true);
    vp.addEventListener('scroll',updateCameraState,{passive:true});
    vp.addEventListener('click',function(e){if(block(e))return;if(performance.now()<suppressClickUntil){e.preventDefault();e.stopImmediatePropagation();}},true);
    // Block browser pinch/zoom only inside the combat map without implementing game zoom.
    vp.addEventListener('wheel',function(e){if(block(e))return;if(e.ctrlKey){e.preventDefault();e.stopImmediatePropagation();}},{capture:true,passive:false});
    window.__zeroCaseFitCombatMap=fitPlayer;
    window.__zeroCaseFocusCombatSlot=(slot,smooth)=>focusSlot(slot,smooth!==false);
  }
  function init(){bind();}
  window.ZERO_CASE_REGISTER_INIT(init);
  // 公開戰鬥渲染入口由 combat-controller.js 擁有；此模組只提供渲染後鏡頭 hook。
  window.ZERO_CASE_COMBAT_PAN=Object.freeze({cancelDrag:function(){cancelDrag();},afterRender:function(){if(window.SW?.combatInitialFit)setTimeout(fitPlayer,30);}});
})();
