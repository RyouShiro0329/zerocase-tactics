
(function(){
  'use strict';
  const IDS=['inventoryModal','statusModal','equipmentModal','audioSettingsModal','equipmentPickerModal','zeroCaseConfirmOverlay'];
  function portal(){
    IDS.forEach(function(id){
      const el=document.getElementById(id);
      if(el && el.parentElement && el.parentElement.id==='app') document.body.appendChild(el);
    });
  }
  function init(){ portal(); window.ZERO_CASE_MODAL_PORTAL_READY=true; }
  window.ZERO_CASE_REGISTER_INIT(init);
})();
