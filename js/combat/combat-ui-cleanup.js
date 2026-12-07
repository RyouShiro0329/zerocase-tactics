
(function(){
  'use strict';
  function el(id){return document.getElementById(id);}
  function hardClose(){
    if(window.S?.skillState?.tanglePending||window.S?.skillState?.pursuitMovePending)return false;
    const o=el('combatMenuOverlay');
    if(o){o.style.display='none';o.setAttribute('aria-hidden','true');o.dataset.openMenu='';}
    if(window.SW){window.SW.pendingAttack=null;window.SW.moveMode=false;}
    return true;
  }
  function bind(){
    const o=el('combatMenuOverlay');
    if(!o||o.dataset.cleanupBound==='1')return;
    o.dataset.cleanupBound='1';
    o.addEventListener('pointerdown',function(ev){
      if(ev.target===o){ev.preventDefault();ev.stopPropagation();hardClose();}
    },true);
    o.addEventListener('click',function(ev){
      if(ev.target===o){ev.preventDefault();ev.stopPropagation();hardClose();}
    },true);
  }
  window.ZERO_CASE_REGISTER_INIT(bind);
  window.__zeroCaseHardCloseCombatUI=hardClose;
})();
