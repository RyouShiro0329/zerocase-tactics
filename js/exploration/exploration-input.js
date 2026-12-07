
(function(){
  'use strict';
  const $=id=>document.getElementById(id);
  let bound=false;
  function call(name,...args){const fn=window[name];if(typeof fn!=='function')throw new Error('Missing action: '+name);return fn(...args);}
  function route(ev){
    const t=ev.target&&ev.target.closest?ev.target.closest('[data-zc-action]'):null;
    if(!t)return false;
    const app=$('app');
    const inApp=!!(app&&app.contains(t));
    const modal=t.closest('#equipmentPickerModal,#inventoryModal,#statusModal,#equipmentModal,#audioSettingsModal,#talentModal');
    if(!inApp && !modal)return false;
    const a=t.dataset.zcAction,v=t.dataset.zcValue;
    const map={
      loadGame:()=>call('loadGame'),toggleInvestigate:()=>call('toggleInvestigate'),
      openTalents:()=>call('openTalents'),closeTalents:()=>call('closeTalents'),
      openInventory:()=>call('openInventory'),closeInventory:()=>call('closeInventory'),
      selectItem:()=>call('selectItem',v),useSelectedItem:()=>call('useSelectedItem'),
      openEquipment:()=>call('openEquipment'),closeEquipment:()=>call('closeEquipment'),
      changeEquipment:()=>call('changeEquipment',v),
      openStatus:()=>call('openStatus'),closeStatus:()=>call('closeStatus'),
      openAudioSettings:()=>call('openAudioSettings'),closeAudioSettings:()=>call('closeAudioSettings'),
      saveSettings:()=>{call('playKeySound');call('saveGame');if(typeof window.refreshSettingsSaveCount==='function')window.refreshSettingsSaveCount();},
      setVolume:()=>call('setGameAudioVolume',v),returnToCombat:()=>call('returnToCombat'),
      moveTo:()=>call('zcMoveTo',v),investigate:()=>call('investigate',v)
    };
    if(!map[a])return false;
    ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
    try{map[a]();}catch(err){console.error('[ZeroCase exploration final]',err);try{log('<span class="danger">操作失敗：'+String(err&&err.message||err)+'</span>');}catch(_){} }
    return true;
  }
  function bind(){
    if(bound)return;bound=true;
    document.addEventListener('click',route,true);
    document.addEventListener('pointerup',function(ev){
      const t=ev.target&&ev.target.closest?ev.target.closest('#equipmentPickerModal [data-equip-choice],#equipmentPickerModal [data-equip-cancel]'):null;
      if(!t)return;
      ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
      if(t.hasAttribute('data-equip-cancel')){call('closeEquipmentPicker');return;}
      const p=t.closest('#equipmentPickerModal');if(p)call('confirmEquipmentChange',p.dataset.equipSlot,t.dataset.equipChoice);
    },true);
    document.addEventListener('click',function(ev){
      const t=ev.target&&ev.target.closest?ev.target.closest('#equipmentPickerModal [data-equip-choice],#equipmentPickerModal [data-equip-cancel]'):null;
      if(!t)return;
      ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
      if(t.hasAttribute('data-equip-cancel')){call('closeEquipmentPicker');return;}
      const p=t.closest('#equipmentPickerModal');if(p)call('confirmEquipmentChange',p.dataset.equipSlot,t.dataset.equipChoice);
    },true);
  }
  window.ZERO_CASE_REGISTER_INIT(bind);
})();
