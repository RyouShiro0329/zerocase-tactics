
(function(){
  window.ZERO_CASE_ITEM_ASSETS ||= {};
  Object.assign(window.ZERO_CASE_ITEM_ASSETS,{ammo:window.ZERO_CASE_AMMO_VISUAL_ASSETS?.ammo_9x19||'assets/ammo/9x19mm.jpg',shell:window.ZERO_CASE_AMMO_VISUAL_ASSETS?.ammo_12_gauge||'assets/ammo/12-gauge.jpg',knuckle:'assets/items/champion-knuckles.jpg',firstaid:'assets/items/first-aid-dressing.png',painkiller:'assets/items/painkiller.jpg',traumaKit:'assets/items/trauma-kit.jpg',medkit:'assets/extracted/images/item-assets-v2-001.webp',pistol:'assets/weapons/beretta-92f.jpg',magazine:'assets/extracted/images/item-assets-v2-002.webp',ammo:'assets/extracted/images/item-assets-v2-003.webp',ribbon:'assets/items/save-ribbon.jpg',battery:'assets/extracted/images/item-assets-v2-004.webp'});
  Object.assign(window.ZERO_CASE_ITEM_ASSETS,{medicalBag:'assets/items/medical-bag.png',gunpowder:'assets/materials/gunpowder.png',metal_parts:'assets/materials/metal_parts.png',chemicals:'assets/materials/chemicals.png',cloth:'assets/materials/cloth.png',electronics:'assets/materials/electronics.png',fuel:'assets/materials/fuel.png'});
  window.ZERO_CASE_ITEM_ASSETS.med=window.ZERO_CASE_ITEM_ASSETS.firstaid;
  window.ZERO_CASE_ITEM_ASSETS.save=window.ZERO_CASE_ITEM_ASSETS.ribbon;
  window.ZERO_CASE_ITEM_ASSETS.medkit=window.ZERO_CASE_ITEM_ASSETS.medkit;
  // v5.3.145: medical icons use embedded PNG data so standalone/mobile runtime does not depend on relative asset paths.
  Object.assign(window.ZERO_CASE_ITEM_ASSETS,{bandage:'assets/medical/bandage.png',splint:'assets/medical/splint.png',antibiotic:'assets/medical/antibiotic.png'});
})();
