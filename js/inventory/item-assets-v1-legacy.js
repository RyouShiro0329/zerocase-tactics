
(function(){
  window.ZERO_CASE_ITEM_ASSETS ||= {}; const legacyAssets={ammo:"assets/extracted/images/item-assets-v1-legacy-001.png",med:"assets/extracted/images/item-assets-v1-legacy-002.png",cell:"assets/extracted/images/item-assets-v1-legacy-003.png",save:"assets/extracted/images/item-assets-v1-legacy-004.png",mag:"assets/extracted/images/item-assets-v1-legacy-005.png",kit:"assets/extracted/images/item-assets-v1-legacy-006.png"}; Object.keys(legacyAssets).forEach(key=>{if(!window.ZERO_CASE_ITEM_ASSETS[key])window.ZERO_CASE_ITEM_ASSETS[key]=legacyAssets[key];});
  function patchEquipmentVisual(){}
  const oldRenderEquipment=window.renderEquipment;window.renderEquipment=function(){if(typeof oldRenderEquipment==='function')oldRenderEquipment();patchEquipmentVisual();};
})();
