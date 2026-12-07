
(function(){
  function asset(key){try{return window.ZERO_CASE_ITEM_ASSETS&&window.ZERO_CASE_ITEM_ASSETS[key]||''}catch(e){return ''}}
  function ammoAsset(key){try{return window.ZERO_CASE_AMMO_VISUAL_ASSETS&&window.ZERO_CASE_AMMO_VISUAL_ASSETS[key]||''}catch(e){return ''}}
  function meleeAsset(name){
    if(String(name||'')==='冠軍指虎')return asset('knuckle');
    const def=window.ZERO_CASE_ITEM_REGISTRY?.get?.('fieldKnife');
    if(def&&String(name||'')===String(def.equipmentName||def.name))return asset(def.assetKey);
    return '';
  }
  function firearmAsset(name){
    const weapon=window.ZERO_CASE_WEAPON_REGISTRY?.resolve?.(name);
    if(weapon?.id==='beretta92f')return window.ZERO_CASE_WEAPON_VISUAL_ASSETS?.beretta92f||asset('pistol');
    if(weapon?.id==='mp5')return window.ZERO_CASE_WEAPON_VISUAL_ASSETS?.mp5||asset('mp5');
    if(weapon?.id==='fal')return window.ZERO_CASE_WEAPON_VISUAL_ASSETS?.fal||asset('fal');
    if(weapon?.id==='sw_model500')return window.ZERO_CASE_WEAPON_VISUAL_ASSETS?.sw_model500||asset('sw500');
    if(weapon?.id==='win_model70')return window.ZERO_CASE_WEAPON_VISUAL_ASSETS?.win_model70||'';
    if(weapon?.id==='remington870')return (window.ZERO_CASE_ASSETS&&window.ZERO_CASE_ASSETS.remington870&&window.ZERO_CASE_ASSETS.remington870.weaponImage)||'';
    return '';
  }
  function syncAmmoInventoryVisual(){
    try{
      const row=document.querySelector('#inventoryModal .item-row[data-zc-value="ammo"]');
      if(!row)return;
      const akey=typeof currentAmmoKey==='function'?currentAmmoKey():'pistol';
      const asrc=akey==='shotgun'?ammoAsset('ammo_12_gauge'):akey==='fal'?ammoAsset('ammo_762x51_nato'):akey==='model500'?ammoAsset('ammo_500_sw'):ammoAsset('ammo_9x19');
      const img=row.querySelector('.item-icon img');
      if(img&&asrc&&img.src!==asrc)img.src=asrc;
      row.dataset.ammoVisualKey=akey;
      const name=row.querySelector('.item-name');
      if(name&&typeof currentAmmoLabel==='function')name.textContent=currentAmmoLabel();
    }catch(e){}
  }
  function patchAllVisuals(){
    try{
      syncAmmoInventoryVisual();
      const ammoImgs=document.querySelectorAll('.item-row[data-zc-action="selectItem"][data-zc-value="ammo"] .item-icon img');
      const akey=typeof currentAmmoKey==='function'?currentAmmoKey():'pistol';
      const asrc=akey==='shotgun'?ammoAsset('ammo_12_gauge'):akey==='fal'?ammoAsset('ammo_762x51_nato'):akey==='model500'?ammoAsset('ammo_500_sw'):ammoAsset('ammo_9x19');
      ammoImgs.forEach(i=>{if(asrc)i.src=asrc});
      const detail=document.getElementById('detailImage');
      if(detail && window.__zeroCaseLastDetailType){
        const type=window.__zeroCaseLastDetailType;
        const src=type==='ammo'&&akey==='shotgun'
          ?ammoAsset('ammo_12_gauge')
          :window.ZERO_CASE_ITEM_REGISTRY.iconSource(type,{detail:true,itemAssets:window.ZERO_CASE_ITEM_ASSETS,weaponAssets:window.ZERO_CASE_ASSETS,statusAssets:window.ZERO_CASE_STATUS_ASSETS});
        if(src)detail.src=src;
      }
      const meleeEq=document.getElementById('eqMelee');
      if(meleeEq){
        const src=meleeAsset(S.equipment&&S.equipment.melee);
        let img=meleeEq.querySelector('.equipmentFirearmVisual');
        if(src){
          if(!img){img=document.createElement('img');img.className='equipmentFirearmVisual equipmentMeleeVisual';img.alt='';meleeEq.appendChild(img);}
          if(img.src!==src)img.src=src;
        }else if(img){img.remove();}
      }
      const eq=document.getElementById('eqFirearm');
      if(eq){
        const src=firearmAsset(S.equipment&&S.equipment.firearm);
        let img=eq.querySelector('.equipmentFirearmVisual');
        if(src){
          if(!img){img=document.createElement('img');img.className='equipmentFirearmVisual';img.alt='';eq.appendChild(img);}
          if(img.src!==src)img.src=src;
        }else if(img){img.remove();}
      }
    }catch(e){}
  }
  function patchPicker(){
    const p=document.getElementById('equipmentPickerModal'); if(!p)return;
    p.querySelectorAll('[data-equip-choice]').forEach(btn=>{
      if(btn.querySelector('.equipmentChoiceVisual'))return;
      const name=btn.getAttribute('data-equip-choice'); const src=firearmAsset(name)||meleeAsset(name);
      if(src){const img=document.createElement('img');img.className='equipmentChoiceVisual';img.src=src;img.alt='';btn.insertBefore(img,btn.firstChild);}
    });
  }
  window.zeroCaseInGameConfirm=function(title,body,onConfirm){
    let o=document.getElementById('zeroCaseConfirmOverlay');
    if(!o){o=document.createElement('div');o.id='zeroCaseConfirmOverlay';o.className='zeroCaseConfirmOverlay';document.body.appendChild(o);}
    o.innerHTML='<div class="zeroCaseConfirmCard"><div class="tinyLabel">ZeroCase / NOTICE</div><div class="zeroCaseConfirmTitle"></div><div class="zeroCaseConfirmBody"></div><div class="zeroCaseConfirmActions"><button type="button" data-confirm-cancel>取消</button><button type="button" data-confirm-ok>確定</button></div></div>';
    o.querySelector('.zeroCaseConfirmTitle').textContent=title||'確認';
    o.querySelector('.zeroCaseConfirmBody').textContent=body||'';
    o.style.display='flex';
    const close=function(){o.style.display='none';};
    const cancelBtn=o.querySelector('[data-confirm-cancel]');
    const okBtn=o.querySelector('[data-confirm-ok]');
    const finishCancel=function(ev){if(ev){ev.preventDefault();ev.stopPropagation();}close();};
    const finishOk=function(ev){if(ev){ev.preventDefault();ev.stopPropagation();}close();if(typeof onConfirm==='function')onConfirm();};
    o.__zeroCaseConfirmCallback=onConfirm;
    // Buttons are routed by ZERO_CASE_MODULAR_CORE_V4 via addEventListener.
    cancelBtn.setAttribute('data-zc-confirm-cancel','1');
    okBtn.setAttribute('data-zc-confirm-ok','1');
  };
  const oldSelect=window.selectItem;
  if(typeof oldSelect==='function'){window.selectItem=function(type){window.__zeroCaseLastDetailType=type;const r=oldSelect.apply(this,arguments);patchAllVisuals();return r;};}
  const oldRenderInv=window.renderInventory;
  if(typeof oldRenderInv==='function'){window.renderInventory=function(){const r=oldRenderInv.apply(this,arguments);patchAllVisuals();return r;};}
  const oldRenderEq=window.renderEquipment;
  if(typeof oldRenderEq==='function'){window.renderEquipment=function(){const r=oldRenderEq.apply(this,arguments);patchAllVisuals();setTimeout(function(){patchAllVisuals();patchPicker();},0);return r;};}
  const oldChange=window.changeEquipment;
  if(typeof oldChange==='function'){window.changeEquipment=function(){const r=oldChange.apply(this,arguments);setTimeout(function(){patchAllVisuals();patchPicker();},0);return r;};}
  // 不監聽整個 body：舊版 observer 會因為 patchAllVisuals 自己增刪圖片而反覆觸發，
  // 在手機上造成主執行緒被 MutationObserver 佔滿，連角色選擇都可能無法點擊。
  // 所有視覺同步改由實際開啟/渲染函式觸發，避免全頁 observer。
  window.ZERO_CASE_REGISTER_INIT(function(){patchAllVisuals();patchPicker();});
  window.__zeroCaseSyncAmmoInventoryVisual=syncAmmoInventoryVisual;
})();
