/* ZeroCase v5.3.192 — single public owner for combat runtime entrypoints. */
(function(){'use strict';
  const runtime=()=>window.ZERO_CASE_COMBAT_RUNTIME||{};
  const terrain=()=>window.ZERO_CASE_TERRAIN||{};
  const cinematic=()=>window.ZERO_CASE_COMBAT_CINEMATIC||{};
  // 暫態操作意圖只留在既有 controller；敵輪完整結算後才走原入口。
  let planning=null;
  // 攻擊演出鎖屬暫態，不寫入 S/SW 或存檔；每次演出只釋放自己的 token。
  const presentations=new Set(),disabledButtons=new Map(),presentationScopes=new WeakMap();
  function syncPresentationInputs(){
    const locked=presentations.size>0,root=typeof document==='undefined'?null:document.getElementById('combat');
    if(root)root.inert=locked;
    if(locked){for(const button of root?.querySelectorAll?.('button')||[]){if(!disabledButtons.has(button))disabledButtons.set(button,button.disabled);button.disabled=true;}}
    else{for(const [button,disabled] of disabledButtons)button.disabled=disabled;disabledButtons.clear();}
  }
  function inputLocked(){
    const s=window.S;
    for(const token of presentations)if(!s?.combat||s.combatMap!==token.map)presentations.delete(token);
    syncPresentationInputs();return presentations.size>0;
  }
  function presentationScope(actor){
    if(!actor||typeof actor!=='object')return ()=>{};
    const scopes=presentationScopes.get(actor)||[],scope={token:null};scopes.push(scope);presentationScopes.set(actor,scopes);
    return ()=>{const index=scopes.indexOf(scope);if(index>=0)scopes.splice(index,1);if(!scopes.length)presentationScopes.delete(actor);if(scope.token)endPresentation(scope.token);};
  }
  function beginPresentation(actor){
    const scope=actor&&presentationScopes.get(actor)?.at(-1);
    // 沒有行動scope的私有prepare呼叫不留下無人釋放的鎖。
    if(actor&&!scope)return null;
    if(scope?.token)return scope.token;
    inputLocked();const token={map:window.S?.combatMap};presentations.add(token);if(scope)scope.token=token;
    window.ZERO_CASE_COMBAT_PAN?.cancelDrag?.();syncPresentationInputs();return token;
  }
  function endPresentation(token){presentations.delete(token);inputLocked();}

  const actions={playerMelee:'近戰攻擊',playerGun:'槍械射擊',playerAim:'瞄準',playerGuard:'防禦',playerCover:'掩護',playerReload:'換彈／填彈',playerCatchBreath:'喘息',playerEndTurn:'提前結束回合',playerInvestigate:'調查',playerInteract:'互動',playerRetreat:'互動',playerMoveMode:'移動',openEquipment:'裝備',openStatus:'狀態',openCombatInventory:'背包',openCombatSkillTree:'技能樹'};
  function canPlan(){const s=window.S,w=window.SW;return !!(!inputLocked()&&planning&&s?.combat&&s.hp>0&&s.combatMap===planning.map&&w?.busy&&w.turnOwner==='enemy'&&!window.__turnBannerActive);}
  function cancelPlan(){if(planning)planning.intent=null;const w=window.SW;if(w){w.pendingAttack=null;w.moveMode=false;}return true;}
  function plannedLabel(){if(!canPlan())return '';const i=planning.intent;return i?'準備：'+i.label:'可準備下一步';}
  function planAction(action){
    if(!canPlan())return false;action=String(action||'');
    if(!actions[action]&&!/^move:(up|down|left|right)$/.test(action)&&!/^skill:[a-z0-9_]+$/.test(action))return false;
    cancelPlan();window.clearCombatMenus?.();
    const mode=action==='playerGun'?'gun':action==='playerMelee'?'melee':null;
    planning.intent={action,label:actions[action]||(action.startsWith('move:')?'移動':'技能'),mode};
    if(mode)window.SW.pendingAttack=mode;if(action==='playerMoveMode')window.SW.moveMode=true;
    window.renderCombat?.();return true;
  }
  function planTarget(index){
    if(!canPlan()||!planning.intent?.mode)return false;
    const enemies=(window.S.enemies||[]).filter(e=>Number(e.hp)>0),target=enemies[Number(index)];
    if(!target)return false;
    // 只接受目前看得到的單位；稍後還會由正式攻擊入口重驗射程與LOS。
    const visible=window.ZERO_CASE_VISIBILITY?.isCurrentlyVisible?.(planning.map,Number(target.slot));
    if(visible===false)return false;
    planning.intent.target=target;planning.intent.label=planning.intent.mode==='gun'?'槍械射擊':'近戰攻擊';
    window.SW.pendingAttack=null;window.renderCombat?.();return true;
  }
  function planMove(slot){
    if(!canPlan()||planning.intent?.action!=='playerMoveMode')return false;
    slot=Number(slot);if(!Number.isInteger(slot)||slot<0)return false;
    planning.intent.slot=slot;window.SW.moveMode=false;window.renderCombat?.();return true;
  }
  function resumePlan(turn){
    if(planning!==turn)return;const intent=turn.intent;planning=null;
    const s=window.S,w=window.SW;
    if(!s?.combat||s.hp<=0||s.combatMap!==turn.map||w?.busy||w?.turnOwner!=='player')return;
    w.pendingAttack=null;w.moveMode=false;
    if(!intent)return;
    if(intent.mode){
      const enemies=(s.enemies||[]).filter(e=>Number(e.hp)>0),index=enemies.indexOf(intent.target);
      if(intent.target&&index<0){window.renderCombat?.();return;}
      window[intent.action]?.();
      if(intent.target&&w.pendingAttack===intent.mode)window.selectCombatTarget?.(index);
    }else if(intent.action==='playerMoveMode'){
      window.enterCombatMoveMode?.();if(intent.slot!=null)window.playerMoveToSlot?.(intent.slot);
    }else if(intent.action.startsWith('move:'))window.playerMove?.(intent.action.slice(5));
    else if(intent.action.startsWith('skill:'))window.useCombatSkill?.(intent.action.slice(6));
    else window[intent.action]?.();
  }
  function provider(name){
    if((name==='selectCombatTarget'||name==='enemyTurn')&&typeof cinematic()[name]==='function')return cinematic()[name];
    if(typeof terrain()[name]==='function')return terrain()[name];
    if(typeof runtime()[name]==='function')return runtime()[name];
    return null;
  }
  function invoke(name,args){const fn=provider(name);if(!fn)throw new Error('戰鬥入口尚未就緒：'+name);return fn.apply(window,args);}
  function renderCombat(){const result=invoke('renderCombat',arguments);inputLocked();try{window.ZERO_CASE_COMBAT_PAN?.afterRender?.();}catch(err){console.error('[ZeroCase combat render hook]',err);}return result;}
  function startCombat(){planning=null;presentations.clear();syncPresentationInputs();return invoke('startCombat',arguments);}
  function selectCombatTarget(){return invoke('selectCombatTarget',arguments);}
  function playerMove(){return invoke('playerMove',arguments);}
  function targetIsGunValid(){return invoke('targetIsGunValid',arguments);}
  function combatHasLineOfSight(){return invoke('combatHasLineOfSight',arguments);}
  function enemyTurn(){
    if(!window.S?.combat||window.SW?.busy)return invoke('enemyTurn',arguments);
    const turn={map:window.S.combatMap,intent:null};planning=turn;
    try{
      const result=invoke('enemyTurn',arguments);
      return Promise.resolve(result).then(value=>{resumePlan(turn);return value;},error=>{if(planning===turn)planning=null;throw error;});
    }catch(error){if(planning===turn)planning=null;throw error;}
  }
  window.renderCombat=renderCombat;
  window.startCombat=startCombat;
  window.selectCombatTarget=selectCombatTarget;
  window.playerMove=playerMove;
  window.targetIsGunValid=targetIsGunValid;
  window.combatHasLineOfSight=combatHasLineOfSight;
  window.enemyTurn=enemyTurn;
  window.ZERO_CASE_COMBAT=Object.freeze({version:'5.3.192',owner:'js/combat/combat-controller.js',inputLocked,presentationScope,beginPresentation,endPresentation,canPlan,planAction,planTarget,planMove,cancelPlan,plannedLabel,provider:function(name){const fn=provider(String(name||''));return fn||null;}});
  window.ZERO_CASE_COMBAT_CONTRACT=Object.freeze({version:'v2',totalCells:225,viewport:'5x5',owner:'js/combat/combat-controller.js'});
})();
