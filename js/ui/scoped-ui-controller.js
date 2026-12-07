
/* ============================================================
   v3.6 — Single scoped UI controller
   只控制「頁面切換／戰鬥鎖定」，不覆蓋遊戲核心函式。
   ============================================================ */
(function(){
  "use strict";

  window.SW_UI = Object.freeze({
    version:"v3.20",
    mode:"scoped-incremental",
    source:"v3.5",
    rule:"latest-working-file-first"
  });

  function el(id){return document.getElementById(id)}

  // Page switching is deliberately scoped. No global pointer-events lock.
  window.SW_showCharacterSelect = function(){
    const cs=el("characterSelect");
    const app=el("app");
    const combat=el("combat");
    if(cs) cs.style.display="";
    if(app) app.style.display="none";
    if(combat) combat.style.display="none";
    document.body.classList.remove("combatTurnLocked");
  };

  window.SW_showGame = function(){
    const cs=el("characterSelect");
    const app=el("app");
    const combat=el("combat");
    if(cs) cs.style.display="none";
    if(app) app.style.display="";
    if(combat) combat.style.display="none";
    document.body.classList.remove("combatTurnLocked");
  };

  window.SW_showCombat = function(){
    const cs=el("characterSelect");
    const app=el("app");
    const combat=el("combat");
    if(cs) cs.style.display="none";
    if(app) app.style.display="none";
    if(combat) combat.style.display="block";
    document.body.classList.remove("combatTurnLocked");
  };

  // One scoped lock used only during the turn transition.
  window.SW_lockCombatTurn = function(){
    document.body.classList.add("combatTurnLocked");
  };
  window.SW_unlockCombatTurn = function(){
    document.body.classList.remove("combatTurnLocked");
  };

  // Defensive cleanup: if an old page-wide turn lock survives in a saved DOM,
  // never let it disable character selection.
  window.SW_clearGlobalLocks = function(){
    document.body.classList.remove("turnLocked");
    document.documentElement.classList.remove("turnLocked");
    const cs=el("characterSelect");
    if(cs){
      cs.style.pointerEvents="auto";
      cs.querySelectorAll("button,[role='button']").forEach(x=>{
        x.style.pointerEvents="auto";
      });
    }
  };

  window.SW_clearGlobalLocks();

  // Ensure character selection can never inherit a combat lock.
  document.addEventListener("click", function(ev){
    if(ev.target.closest("#characterSelect")){
      window.SW_clearGlobalLocks();
    }
  }, true);

  // Allow Escape/backdrop close without touching other page controls.
  document.addEventListener("keydown", function(ev){
    if(ev.key==="Escape"){
      const overlay=el("combatMenuOverlay");
      if(overlay && overlay.style.display!=="none" &&
         typeof window.closeCombatMenu==="function"){
        window.closeCombatMenu();
      }
    }
  });
})();
