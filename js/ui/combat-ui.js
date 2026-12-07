/* ZERO CASE combat UI boundary — canonical source contract. */
(function(){'use strict';
  window.ZERO_CASE_COMBAT_UI_CONTRACT={version:'v2',viewport:'5x5',owner:'stable-runtime',rule:'all combat menu actions must dismiss transient UI before opening another state'};
  window.ZERO_CASE_COMBAT_UI_CLOSE=function(){
    const o=document.getElementById('combatMenuOverlay');
    if(o){o.style.display='none';o.setAttribute('aria-hidden','true');o.dataset.openMenu='';}
    if(window.SW){window.SW.pendingAttack=null;window.SW.moveMode=false;}
  };
})();
