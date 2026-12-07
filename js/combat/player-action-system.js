/* ZeroCase v5.3.197 — canonical combat action-point and stamina owner. */
(function(){
  'use strict';
  const DEFAULT_AP=2,DEFAULT_STAMINA=100,RESTORE_STAMINA=20,VICTORY_STAMINA=10;
  const number=(value,fallback)=>Number.isFinite(Number(value))?Number(value):fallback;
  function normalize(state,options={}){
    if(!state)return state;
    state.maxStamina=Math.max(1,number(state.maxStamina,DEFAULT_STAMINA));
    state.stamina=options.resetLegacyStamina?state.maxStamina:Math.max(0,Math.min(state.maxStamina,number(state.stamina,state.maxStamina)));
    state.maxActionPoints=Math.max(1,number(state.maxActionPoints,DEFAULT_AP));
    state.actionPoints=Math.max(0,Math.min(state.maxActionPoints,number(state.actionPoints,state.maxActionPoints)));
    delete state.fear;delete state.battery;delete state.maxBattery;delete state.cells;
    return state;
  }
  function beginCombat(state){return beginPlayerTurn(state);}
  function beginPlayerTurn(state){normalize(state);const penalty=Math.max(0,number(state.nextTurnApPenalty,0));state.actionPoints=Math.max(0,state.maxActionPoints-penalty);if(state.nextTurnApPenalty!=null)state.nextTurnApPenalty=0;const pollution=window.ZERO_CASE_STATUS?.processPlayerTurnStart?.(state);if(pollution?.dead)state.actionPoints=0;return state.actionPoints;}
  function canAct(state){normalize(state);return Number(state.actionPoints)>0;}
  function consume(state,cost=1){
    normalize(state);cost=Math.max(0,number(cost,1));
    if(!cost||state.actionPoints<cost)return {ok:false,remaining:state.actionPoints,ended:false};
    state.actionPoints=Math.max(0,state.actionPoints-cost);state.actionsTaken=number(state.actionsTaken,0)+1;
    return {ok:true,remaining:state.actionPoints,ended:state.actionPoints===0};
  }
  function endPlayerTurn(state){normalize(state);state.actionPoints=0;return 0;}
  function catchBreath(state){
    normalize(state);
    if(state.stamina>=state.maxStamina)return {ok:false,reason:'full',restored:0,remaining:state.actionPoints,ended:false};
    const spent=consume(state,1);if(!spent.ok)return {ok:false,reason:'no_ap',restored:0,remaining:spent.remaining,ended:false};
    const before=state.stamina;state.stamina=Math.min(state.maxStamina,state.stamina+RESTORE_STAMINA);
    return {ok:true,restored:state.stamina-before,remaining:spent.remaining,ended:spent.ended};
  }
  function restoreVictory(state){normalize(state);const before=state.stamina;state.stamina=Math.min(state.maxStamina,state.stamina+VICTORY_STAMINA);return state.stamina-before;}
  window.ZERO_CASE_PLAYER_ACTIONS=Object.freeze({
    version:'5.3.197',owner:'js/combat/player-action-system.js',DEFAULT_AP,DEFAULT_STAMINA,RESTORE_STAMINA,VICTORY_STAMINA,
    normalize,beginCombat,beginPlayerTurn,canAct,consume,endPlayerTurn,catchBreath,restoreVictory
  });
})();
