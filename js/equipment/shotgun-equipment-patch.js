
(function(){
  function patchShotgunEquipment(){
    try{
      const el=document.getElementById('eqFirearm');
      const a=window.ZERO_CASE_ASSETS&&window.ZERO_CASE_ASSETS.remington870;
      if(!el||!a||!window.ZERO_CASE_WEAPON_REGISTRY?.is?.(S.equipment?.firearm,'remington870'))return;
      if(el.dataset.shotgunVisual==='1')return;
      el.dataset.shotgunVisual='1';
      const img=document.createElement('img');
      img.src=a.weaponImage; img.alt='';
      img.style.cssText='display:block;width:100%;max-height:140px;object-fit:contain;margin-top:8px;border-radius:8px;';
      el.appendChild(img);
    }catch(e){}
  }
  window.patchShotgunEquipment=patchShotgunEquipment;
})();
