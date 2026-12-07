/* ZeroCase v5.3.282 — canonical crafting material registry and material-count owner. */
(function(){
'use strict';
const VERSION='5.3.282',OWNER='js/crafting/material-registry.js';
const DEFINITIONS={
 gunpowder:{id:'gunpowder',name:'火藥',category:'crafting-material',sources:['police','weapon_shop','military','ammo_salvage'],uses:['ammunition']},
 metal_parts:{id:'metal_parts',name:'金屬零件',category:'crafting-material',sources:['toolbox','vehicle','fire_station','industrial'],uses:['ammunition','tools','repair']},
 chemicals:{id:'chemicals',name:'化學材料',category:'crafting-material',sources:['hospital','cleaning','laboratory'],uses:['medical','special']},
 cloth:{id:'cloth',name:'布料',category:'crafting-material',sources:['hotel','mall','residential'],uses:['bandage','basic']},
 electronics:{id:'electronics',name:'電子零件',category:'crafting-material',sources:['mall','police','power_plant'],uses:['electronics','equipment']},
 fuel:{id:'fuel',name:'燃料',category:'crafting-material',sources:['vehicle','port','farm'],uses:['power','special']}
};
const freeze=v=>{if(v&&typeof v==='object'&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
const definitions=freeze(DEFINITIONS),ids=Object.freeze(Object.keys(definitions));
const get=id=>definitions[String(id||'').trim()]||null;
function ensure(state=window.S){if(!state)return null;const current=state.materials&&typeof state.materials==='object'&&!Array.isArray(state.materials)?state.materials:{};state.materials=current;for(const id of ids){const n=Number(current[id]);current[id]=Number.isFinite(n)?Math.max(0,Math.floor(n)):0;}return current;}
function count(id,state=window.S){const data=ensure(state);return get(id)&&data?data[id]:0;}
function add(id,amount,state=window.S){const data=ensure(state),def=get(id),n=Math.max(0,Math.floor(Number(amount)||0));if(!data||!def||!n)return 0;data[def.id]+=n;return n;}
function remove(id,amount,state=window.S){const data=ensure(state),def=get(id),n=Math.max(0,Math.floor(Number(amount)||0));if(!data||!def||!n)return 0;const used=Math.min(data[def.id],n);data[def.id]-=used;return used;}
function snapshot(state=window.S){const data=ensure(state);return data?Object.fromEntries(ids.map(id=>[id,data[id]])):Object.fromEntries(ids.map(id=>[id,0]));}
window.ZERO_CASE_MATERIAL_REGISTRY=Object.freeze({version:VERSION,owner:OWNER,definitions,ids,get,ensure,count,add,remove,snapshot});
window.ZERO_CASE_MATERIALS=definitions;
})();
