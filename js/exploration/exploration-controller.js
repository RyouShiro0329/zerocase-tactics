
(function(){
  'use strict';
  const $=id=>document.getElementById(id);
  function openTalents(){
    const m=$("talentModal"),sum=$("talentSummary"),list=$("talentList");if(!m)return;
    window.ZERO_CASE_SKILLS?.normalize?.();
    if(window.ZERO_CASE_SKILL_UI?.refresh){window.ZERO_CASE_SKILL_UI.refresh();}
    else if(list)list.innerHTML='<div class="talentRow"><div><b>技能系統載入中</b></div></div>';
    m.style.display='flex';m.setAttribute('aria-hidden','false');playUiOpenSound();
  }
  function closeTalents(){const m=$("talentModal");if(m){m.style.display='none';m.setAttribute('aria-hidden','true');playUiCloseSound();}}
  window.openTalents=openTalents;window.closeTalents=closeTalents;
  // Explicit exports are intentional: the exploration controller routes only through these names.
  window.toggleInvestigate=toggleInvestigate;
  window.zcMoveTo=moveTo;
  window.investigate=investigate;
  // Event routing is intentionally owned by modular-core-v4. This module only
  // owns the exploration and talent behavior APIs exported above.
})();
