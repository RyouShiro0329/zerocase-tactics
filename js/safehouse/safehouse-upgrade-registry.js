/* ZeroCase v5.3.324 — canonical safehouse key-equipment and permanent unlock metadata owner. */
(function(){
'use strict';
const VERSION='5.3.324',OWNER='js/safehouse/safehouse-upgrade-registry.js';
const DEFINITIONS={
 ammo_reloading_press:{
  id:'ammo_reloading_press',
  name:'手動彈藥裝填器',
  category:'workbench-equipment',
  facility:'workbench',
  acquisition:'exploration-only',
  sourceTheme:'weapon_shop',
  sourceNode:'weapon_shop_back',
  sourceInvestigation:'weapon_shop_press',
  unique:true,
  grants:{ammoTier:1},
  unlocks:['ammo_9mm_basic','ammo_12g_basic'],
  description:'用於固定彈殼、壓入底火並完成手動裝填的關鍵設備。必須從城市探索中找到並帶回安全屋安裝，不能用一般材料直接替代。'
 }
};
const freeze=v=>{if(v&&typeof v==='object'&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
const definitions=freeze(DEFINITIONS),ids=Object.freeze(Object.keys(definitions));
const get=id=>definitions[String(id||'').trim()]||null;
window.ZERO_CASE_SAFEHOUSE_UPGRADE_REGISTRY=Object.freeze({version:VERSION,owner:OWNER,definitions,ids,get});
window.ZERO_CASE_SAFEHOUSE_UPGRADES=definitions;
})();
