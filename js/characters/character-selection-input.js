
/* ZERO CASE v5.2.1 — character selection has a dedicated input owner.
   Core game logic is intentionally preserved from the last working build. */
(function(){
  'use strict';
  const OWNER='js/characters/character-selection-input.js';
  let lastPointerAt=0;
  function handleInput(ev){
    const root=document.getElementById('characterSelect');
    if(!root || root.style.display==='none' || !root.contains(ev.target)) return;
    if(ev.type==='click'&&Date.now()-lastPointerAt<600)return;
    if(ev.type==='pointerup')lastPointerAt=Date.now();
    const action=ev.target.closest('[data-zc-action]');
    if(action&&root.contains(action)&&action.dataset.zcAction==='quickTest'){
      ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();window.ZERO_CASE_QUICK_TEST?.launch?.(action.dataset.zcValue);return;
    }
    if(action&&root.contains(action)){
      const a=action.dataset.zcAction,v=action.dataset.zcValue;
      if(a==='loadGame'){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();window.openSaveManager?.('load');return;}
      if(a==='closeSaveManager'){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();window.closeSaveManager?.();return;}
      if(a==='loadSlot'){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();window.loadFromSlot?.(v);return;}
      if(a==='deleteSlot'){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();window.deleteSaveSlot?.(v);return;}
      if(a==='exportSlot'){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();window.exportSaveSlot?.(v);return;}
      if(a==='importSlot'){ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();window.chooseImportSaveSlot?.(v);return;}
    }
    const card=ev.target.closest('[data-character-id]');
    if(!card || !root.contains(card)) return;
    const id=card.dataset.characterId;
    if(!id || typeof window.chooseCharacter!=='function') return;
    ev.preventDefault();
    ev.stopPropagation();
    ev.stopImmediatePropagation();
    window.chooseCharacter(id);
  }
  function init(){
    const root=document.getElementById('characterSelect');
    if(!root || root.dataset.characterInput521==='1') return;
    root.dataset.characterInput521='1';root.dataset.zcInputOwner=OWNER;
    root.addEventListener('pointerup',handleInput,{capture:true,passive:false});
    root.addEventListener('click',handleInput,{capture:true,passive:false});
    root.querySelectorAll('[data-character-id]').forEach(card=>{
      card.style.pointerEvents='auto';
      card.style.touchAction='manipulation';
    });
  }
  window.ZERO_CASE_CHARACTER_INPUT=Object.freeze({version:'5.3.190',owner:OWNER});
  window.ZERO_CASE_REGISTER_INIT(init);
})();
