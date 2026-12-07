
(function(){
  'use strict';
  const OWNER='js/core/modular-core-v4.js';
  const MOD={version:'4.1.0',initialized:false,modules:{},eventOwners:{exploration:OWNER,combat:OWNER,modals:OWNER}};
  const $=id=>document.getElementById(id);
  const call=(name,...args)=>{const fn=window[name];if(typeof fn!=='function') throw new Error('Missing action: '+name);return fn(...args);};

  function dispatchAction(action,value){
    switch(action){
      case 'loadGame': call('openSaveManager','load'); break;
      case 'openSaveManager': call('openSaveManager',value||'load'); break;
      case 'closeSaveManager': call('closeSaveManager'); break;
      case 'saveSlot': call('saveToSlot',value); call('refreshSettingsSaveCount'); break;
      case 'loadSlot': call('loadFromSlot',value); break;
      case 'deleteSlot': call('deleteSaveSlot',value); break;
      case 'exportSlot': call('exportSaveSlot',value); break;
      case 'importSlot': call('chooseImportSaveSlot',value); break;
      case 'openTalents': call('openTalents'); break;
      case 'closeTalents': call('closeTalents'); break;
      case 'toggleInvestigate': call('toggleInvestigate'); break;
      case 'openAudioSettings': call('openAudioSettings'); break;
      case 'openInventory': call('openInventory'); break;
      case 'closeInventory': call('closeInventory'); break;
      case 'openStatus': call('openStatus'); break;
      case 'selectItem': call('selectItem',value); break;
      case 'useSelectedItem': call('useSelectedItem'); break;
      case 'discardSelectedItem': call('discardSelectedItem'); break;
      case 'closeStatus': call('closeStatus'); break;
      case 'openEquipment': call('openEquipment'); break;
      case 'closeEquipment': call('closeEquipment'); break;
      case 'changeEquipment': call('changeEquipment',value); break;
      case 'closeAudioSettings': call('closeAudioSettings'); break;
      case 'saveSettings': call('playKeySound'); call('closeAudioSettings'); call('openSaveManager','save'); break;
      case 'setVolume': call('setGameAudioVolume',value); break;
      case 'returnToCombat': call('returnToCombat'); break;
      case 'moveTo': call('zcMoveTo',value); break;
      case 'enterRegion': if(window.ZERO_CASE_REGIONS){window.ZERO_CASE_REGIONS.enter(value);const p=document.getElementById('investigationPanel');if(p){p.style.display='none';p.setAttribute('aria-hidden','true');}} return;
      case 'openSafehouse': return !!window.ZERO_CASE_SAFEHOUSE?.open?.();
      case 'closeSafehouse': return !!window.ZERO_CASE_SAFEHOUSE?.close?.();
      case 'openSafehouseWorkbench': return !!window.ZERO_CASE_SAFEHOUSE?.openWorkbench?.();
      case 'closeSafehouseWorkbench': return !!window.ZERO_CASE_SAFEHOUSE?.closeWorkbench?.();
      case 'safehouseWorkbench': return !!window.ZERO_CASE_SAFEHOUSE?.workbenchAction?.(value);
      case 'openSafehouseMemo': return !!window.ZERO_CASE_SAFEHOUSE?.openMemo?.();
      case 'closeSafehouseMemo': return !!window.ZERO_CASE_SAFEHOUSE?.closeMemo?.();
      case 'safehouseStorage': return !!window.ZERO_CASE_SAFEHOUSE?.storageAction?.(value);
      case 'investigate': call('investigate',value); break;
      default: return false;
    }
    return true;
  }

  function route(el,ev){
    if(!el||!el.dataset.zcAction)return false;
    const handled=dispatchAction(el.dataset.zcAction,el.dataset.zcValue);
    if(handled){ev.preventDefault();ev.stopPropagation();}
    return handled;
  }

  function bindExploration(){
    const root=$('app'); if(!root || root.dataset.zcBound==='1')return;
    root.dataset.zcBound='1';root.dataset.zcInputOwner=OWNER;MOD.modules.exploration=true;
    root.addEventListener('click',ev=>{
      const el=ev.target.closest('[data-zc-action]');
      if(el && root.contains(el)) { try{route(el,ev);}catch(err){console.error('[ZeroCase exploration]',err);} return; }
      const backdrop=ev.target.closest('[data-zc-backdrop]');
      if(backdrop && backdrop===ev.target){
        const type=backdrop.dataset.zcBackdrop;
        const map={inventory:'closeInventory',status:'closeStatus',equipment:'closeEquipment',audioSettings:'closeAudioSettings'};
        if(map[type]){ev.preventDefault();ev.stopPropagation();try{call(map[type]);}catch(err){console.error(err);}}
      }
    });
    root.addEventListener('input',ev=>{
      const el=ev.target.closest('[data-zc-input]');
      if(el && root.contains(el) && el.dataset.zcInput==='setVolume'){ev.stopPropagation();try{call('setGameAudioVolume',el.value);}catch(err){console.error(err);}}
    });
  }

  function bindCombat(){
    const root=$('combat'); if(!root || root.dataset.zcBound==='1')return;
    root.dataset.zcBound='1';root.dataset.zcInputOwner=OWNER;MOD.modules.combat=true;
    let drag=null, suppressGridClickUntil=0;
    root.addEventListener('pointerdown',ev=>{
      if(window.ZERO_CASE_COMBAT?.inputLocked?.())return;
      const vp=ev.target.closest('#gridViewport');
      if(!vp || !root.contains(vp))return;
      drag={vp:vp,id:ev.pointerId,x:ev.clientX,y:ev.clientY,sx:vp.scrollLeft,sy:vp.scrollTop,moved:false};
      try{vp.setPointerCapture(ev.pointerId);}catch(e){}
    },{passive:true});
    root.addEventListener('pointermove',ev=>{
      if(window.ZERO_CASE_COMBAT?.inputLocked?.()){if(drag){try{drag.vp.releasePointerCapture(drag.id);}catch(_){}}drag=null;return;}
      if(!drag || ev.pointerId!==drag.id)return;
      const dx=ev.clientX-drag.x,dy=ev.clientY-drag.y;
      if(Math.hypot(dx,dy)>=8)drag.moved=true;
      if(drag.moved){
        if(ev.cancelable)ev.preventDefault();
        drag.vp.scrollLeft=drag.sx-dx;
        drag.vp.scrollTop=drag.sy-dy;
      }
    },{passive:false});
    root.addEventListener('pointerup',ev=>{
      if(window.ZERO_CASE_COMBAT?.inputLocked?.()){if(drag){try{drag.vp.releasePointerCapture(drag.id);}catch(_){}}drag=null;return;}
      if(!drag || ev.pointerId!==drag.id)return;
      if(drag.moved){
        suppressGridClickUntil=performance.now()+450;
        if(ev.cancelable)ev.preventDefault();
      }
      try{drag.vp.releasePointerCapture(ev.pointerId);}catch(e){}
      drag=null;
    },{passive:false});
    root.addEventListener('pointercancel',ev=>{if(drag){try{drag.vp.releasePointerCapture(ev.pointerId);}catch(e){} }drag=null;},{passive:true});
    root.addEventListener('click',ev=>{
      if(window.ZERO_CASE_COMBAT?.inputLocked?.()){ev.preventDefault();ev.stopPropagation();return;}
      if(performance.now()<suppressGridClickUntil && ev.target.closest('#grid')){ev.preventDefault();ev.stopPropagation();return;}
      const btn=ev.target.closest('button');
      if(btn&&root.contains(btn)&&window.ZERO_CASE_COMBAT?.canPlan?.()){
        ev.preventDefault();ev.stopPropagation();
        if(btn.dataset.combatMenu!=null){window.ZERO_CASE_COMBAT.cancelPlan();call('toggleCombatMenu',btn.dataset.combatMenu||'combat');}
        else if(btn.dataset.combatBack!=null){window.ZERO_CASE_COMBAT.cancelPlan();call('closeCombatMenu');call('renderCombat');}
        else if(btn.dataset.combatTarget!=null)window.ZERO_CASE_COMBAT.planTarget(Number(btn.dataset.combatTarget));
        else if(btn.dataset.combatMoveTarget!=null)window.ZERO_CASE_COMBAT.planMove(Number(btn.dataset.combatMoveTarget));
        else if(btn.dataset.combatAction){const action=btn.dataset.combatAction;if(action.startsWith('menu:')){window.ZERO_CASE_COMBAT.cancelPlan();call('toggleCombatMenu',action.slice(5));}else window.ZERO_CASE_COMBAT.planAction(action);}
        return;
      }
      if(btn && root.contains(btn)){
        if(btn.dataset.combatMenu!=null){ev.preventDefault();ev.stopPropagation();if(window.SW?.turnOwner==='player'&&!window.SW?.busy&&!window.__turnBannerActive&&!window.S?.skillState?.tanglePending&&!window.S?.skillState?.pursuitMovePending)call('toggleCombatMenu',btn.dataset.combatMenu||'combat');return;}
        if(btn.dataset.combatBack!=null){ev.preventDefault();ev.stopPropagation();if(!window.S?.skillState?.tanglePending&&!window.S?.skillState?.pursuitMovePending)call('closeCombatMenu');return;}
        if(btn.dataset.combatTarget!=null){ev.preventDefault();ev.stopPropagation();if(window.SW?.turnOwner==='player'&&!window.SW?.busy&&!window.__turnBannerActive&&!window.S?.skillState?.tanglePending&&!window.S?.skillState?.pursuitMovePending&&window.ZERO_CASE_PLAYER_ACTIONS?.canAct(window.S))call('selectCombatTarget',Number(btn.dataset.combatTarget));return;}
        if(btn.dataset.combatMoveTarget!=null){ev.preventDefault();ev.stopPropagation();if(window.SW?.turnOwner==='player'&&!window.SW?.busy&&!window.__turnBannerActive&&(!window.S?.skillState?.tanglePending||window.SW?.tangleBoardMove)&&(window.ZERO_CASE_PLAYER_ACTIONS?.canAct(window.S)||window.S?.skillState?.tanglePending||window.S?.skillState?.pursuitMovePending))call('playerMoveToSlot',Number(btn.dataset.combatMoveTarget));return;}
        if(btn.dataset.spatialChoice!=null){ev.preventDefault();ev.stopPropagation();if(window.SW?.turnOwner==='player'&&!window.SW?.busy&&!window.__turnBannerActive&&!window.S?.skillState?.tanglePending&&!window.S?.skillState?.pursuitMovePending&&window.ZERO_CASE_PLAYER_ACTIONS?.canAct(window.S))call('selectSpatialTargetChoice',Number(btn.dataset.spatialChoice));return;}
        const action=btn.dataset.combatAction;
        if(action){
          ev.preventDefault();ev.stopPropagation();
          const freeMove=!!(window.S?.skillState?.tanglePending||window.S?.skillState?.pursuitMovePending);if(freeMove){if(window.SW?.busy||window.__turnBannerActive||window.SW?.turnOwner!=='player')return;if(window.S?.skillState?.tanglePending){if(!window.SW?.tangleBoardMove&&action==='zeroCaseChooseTangleMove')call('zeroCaseChooseTangleMove');else if(!window.SW?.tangleBoardMove&&action==='playerSkipFreeMove')call('playerSkipFreeMove');}else if(action==='playerSkipFreeMove')call('playerSkipFreeMove');else if(action.startsWith('move:'))call('playerMove',action.slice(5));return;}if(window.SW?.busy||window.__turnBannerActive||window.SW?.turnOwner!=='player'||!window.ZERO_CASE_PLAYER_ACTIONS?.canAct(window.S))return;
          // Every combat-menu action first dismisses the menu. Individual actions may
          // intentionally reopen a new state (e.g. melee/gun target selection).
          if(typeof window.clearCombatMenus==='function')window.clearCombatMenus();
          if(window.SW){window.SW.pendingAttack=null;window.SW.moveMode=false;}
          const map={playerMelee:'playerMelee',playerGun:'playerGun',playerAim:'playerAim',playerGuard:'playerGuard',playerCover:'playerCover',playerReload:'playerReload',playerRetreat:'playerRetreat',playerInvestigate:'playerInvestigate',playerInteract:'playerInteract',playerMoveMode:'enterCombatMoveMode',playerCatchBreath:'playerCatchBreath',playerEndTurn:'playerEndTurn',openEquipment:'openEquipment',openStatus:'openStatus',openCombatInventory:'openCombatInventory',openCombatSkillTree:'openCombatSkillTree'};
          if(map[action]){try{call(map[action]);}catch(err){console.error('[ZeroCase combat]',err);}}
          else if(action.startsWith('skill:')){try{call('useCombatSkill',action.slice(6));}catch(err){console.error(err);}}
          else if(action.startsWith('move:')){try{call('playerMove',action.slice(5));}catch(err){console.error(err);}}
          else if(action.startsWith('menu:')){try{call('toggleCombatMenu',action.slice(5));}catch(err){console.error(err);}}
          return;
        }
      }
      const cell=ev.target.closest('#grid .cell[data-grid-slot]');
      if(cell&&window.SW?.spatialMode){ev.preventDefault();ev.stopPropagation();if(window.SW.turnOwner==='player'&&!window.SW.busy&&!window.__turnBannerActive&&!window.S?.skillState?.tanglePending&&!window.S?.skillState?.pursuitMovePending&&window.ZERO_CASE_PLAYER_ACTIONS?.canAct(window.S))call('selectSpatialTarget',Number(cell.dataset.gridSlot));return;}
      const backdrop=ev.target.closest('[data-zc-backdrop="combatMenu"]');
      if(backdrop && backdrop===ev.target){ev.preventDefault();ev.stopPropagation();if(!window.S?.skillState?.tanglePending&&!window.S?.skillState?.pursuitMovePending)call('closeCombatMenu');}
    });
  }

  function bindModals(){
    if(document.documentElement.dataset.zcModalBound==='1')return;
    document.documentElement.dataset.zcModalBound='1';document.documentElement.dataset.zcModalOwner=OWNER;MOD.modules.modals=true;
    document.addEventListener('click',ev=>{
      const modal=ev.target.closest('#inventoryModal,.inventoryModal,#talentModal,#equipmentPickerModal,#zeroCaseConfirmOverlay,#zeroCaseSafehousePanel');
      if(!modal)return;
      if(window.S?.combat&&window.ZERO_CASE_COMBAT?.inputLocked?.()){ev.preventDefault();ev.stopImmediatePropagation();return;}
      if(modal.id==='inventoryModal'&&Date.now()<Number(window.__zeroCaseInventoryInputBlockedUntil||0)){ev.preventDefault();ev.stopImmediatePropagation();return;}
      if(modal.id==='zeroCaseSafehousePanel'&&Date.now()<Number(window.__zeroCaseSafehouseInputBlockedUntil||0)){ev.preventDefault();ev.stopImmediatePropagation();return;}
      const actionEl=ev.target.closest('[data-zc-action]');
      if(actionEl && modal.contains(actionEl)){ try{route(actionEl,ev);}catch(err){console.error('[ZeroCase modal]',err);} return; }
      const choice=ev.target.closest('[data-equip-choice]');
      if(choice && modal.id==='equipmentPickerModal'){
        ev.preventDefault();ev.stopPropagation();
        try{call('confirmEquipmentChange',modal.dataset.equipSlot,choice.dataset.equipChoice);}catch(err){console.error(err);}
        return;
      }
      const cancel=ev.target.closest('[data-equip-cancel]');
      if(cancel && modal.id==='equipmentPickerModal'){ev.preventDefault();ev.stopPropagation();try{call('closeEquipmentPicker');}catch(err){console.error(err);}return;}
      const ok=ev.target.closest('[data-confirm-ok]'), no=ev.target.closest('[data-confirm-cancel]');
      if((ok||no)&&modal.id==='zeroCaseConfirmOverlay'){
        ev.preventDefault();ev.stopPropagation();
        if(no){modal.style.display='none';return;}
        const cb=modal.__zeroCaseConfirmCallback;modal.style.display='none';if(typeof cb==='function')cb();
        return;
      }
      if(ev.target===modal && (modal.classList.contains('inventoryModal') || modal.id==='inventoryModal' || modal.id==='talentModal')){
        const map={inventoryModal:'closeInventory',statusModal:'closeStatus',equipmentModal:'closeEquipment',audioSettingsModal:'closeAudioSettings',talentModal:'closeTalents'};
        const fn=map[modal.id];if(fn){ev.preventDefault();ev.stopPropagation();try{call(fn);}catch(err){console.error(err);}}
      }
    },true);
    document.addEventListener('input',ev=>{
      const range=ev.target.closest('#audioVolumeRange[data-zc-input="setVolume"]');
      if(range){ev.stopPropagation();try{call('setGameAudioVolume',range.value);}catch(err){console.error(err);}}
    },true);
  }

  function normalizeCombatFx(){
    const nodes=document.querySelectorAll('#combatFx');
    if(nodes.length>1){for(let i=1;i<nodes.length;i++)nodes[i].remove();}
    let fx=document.getElementById('combatFx');
    if(!fx){fx=document.createElement('div');fx.id='combatFx';fx.className='combatFx';fx.setAttribute('aria-hidden','true');document.body.appendChild(fx);}
  }

  function boot(){
    if(MOD.initialized)return;
    MOD.initialized=true;
    normalizeCombatFx();
    bindExploration();bindCombat();bindModals();
    window.ZERO_CASE_MODULAR=MOD;
    window.ZERO_CASE_EVENT_ROUTER=Object.freeze({version:'5.3.190',owner:OWNER,dispatchAction:dispatchAction,owners:Object.freeze({...MOD.eventOwners})});
    window.ZERO_CASE_INIT=boot;
    window.ZERO_CASE_INPUT='addEventListener-only-v4';
    console.info('[ZeroCase] modular core initialized',MOD);
  }
  window.ZERO_CASE_REGISTER_INIT(boot);
})();
