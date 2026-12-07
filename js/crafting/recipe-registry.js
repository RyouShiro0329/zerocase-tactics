/* ZeroCase v5.7.5 — canonical recipe metadata, ammunition-tier gates and weapon-crafting prohibition owner. */
(function(){
'use strict';
const VERSION='5.7.5',OWNER='js/crafting/recipe-registry.js';
const AMMO_TIERS={
 1:{tier:1,name:'Tier 1｜基礎彈藥',platforms:['standard-pistol','shotgun'],examples:['9×19mm','12號霰彈'],damageUpgrade:false,unlockRule:'基礎裝填設備',description:'常見手槍與霰彈槍平台。進階不是單純增加傷害，而是解鎖新的武器平台與口徑。'},
 2:{tier:2,name:'Tier 2｜大口徑手槍彈藥',platforms:['large-caliber-handgun'],examples:['.500 S&W Magnum'],damageUpgrade:false,unlockRule:'Tier 2 裝填能力＋個別模具／裝填資料／配方文件',description:'大口徑手槍平台。必須另外從探索取得對應模具或裝填資料，不能由 Tier 1 自動升級。'},
 3:{tier:3,name:'Tier 3｜步槍級彈藥',platforms:['assault-rifle','battle-rifle','precision-rifle'],examples:['FAL 所需步槍級彈藥'],damageUpgrade:false,unlockRule:'Tier 3 裝填能力＋個別模具／裝填資料／配方文件',description:'突擊步槍、戰鬥步槍與精準步槍平台。取得武器不等於自動學會製作其彈藥。'}
};
const DEFINITIONS={
 bandage_basic:{id:'bandage_basic',name:'繃帶',inputs:['cloth'],cost:null,output:{kind:'item',id:'bandage'},batch:null,workbenchLevel:1,requirements:{workbenchLevel:1,safehouseEquipment:[]},salvageable:false},
 ammo_9mm_basic:{id:'ammo_9mm_basic',name:'9×19mm 彈藥',inputs:['gunpowder','metal_parts'],cost:{gunpowder:1,metal_parts:1},output:{kind:'item',id:'ammo9'},batch:5,ammoTier:1,platform:'standard-pistol',caliber:'9x19mm',autoUnlock:true,workbenchLevel:1,requirements:{workbenchLevel:1,ammoTier:1,safehouseEquipment:['ammo_reloading_press']},salvageable:true},
 ammo_12g_basic:{id:'ammo_12g_basic',name:'12號霰彈',inputs:['gunpowder','metal_parts'],cost:{gunpowder:2,metal_parts:1},output:{kind:'item',id:'shell'},batch:3,ammoTier:1,platform:'shotgun',caliber:'12-gauge',autoUnlock:true,workbenchLevel:1,requirements:{workbenchLevel:1,ammoTier:1,safehouseEquipment:['ammo_reloading_press']},salvageable:true},
 simple_decoy:{id:'simple_decoy',name:'簡易誘餌',inputs:['metal_parts','cloth'],cost:null,output:{kind:'reserved',id:'simple_decoy'},batch:null,workbenchLevel:1,requirements:{workbenchLevel:1,safehouseEquipment:[]},salvageable:false}
};
const freeze=v=>{if(v&&typeof v==='object'&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
const definitions=freeze(DEFINITIONS),ids=Object.freeze(Object.keys(definitions)),ammoTiers=freeze(AMMO_TIERS);
const get=id=>definitions[String(id||'').trim()]||null;
const getAmmoTier=tier=>ammoTiers[Math.max(0,Math.floor(Number(tier)||0))]||null;
function ensure(state=window.S){if(!state)return null;const rs=state.recipeState&&typeof state.recipeState==='object'&&!Array.isArray(state.recipeState)?state.recipeState:{};state.recipeState=rs;rs.unlocked=rs.unlocked&&typeof rs.unlocked==='object'&&!Array.isArray(rs.unlocked)?rs.unlocked:{};return rs;}
function unlock(id,state=window.S){const def=get(id),rs=ensure(state);if(!def||!rs||rs.unlocked[id])return false;rs.unlocked[id]=true;return true;}
function isKnown(id,state=window.S){const def=get(id),rs=ensure(state);if(!def||!rs)return false;return rs.unlocked[id]===true||def.autoUnlock!==false;}
function inputCost(id){const def=get(id);if(!def||!def.cost||typeof def.cost!=='object'||Array.isArray(def.cost))return null;return Object.freeze(Object.fromEntries(Object.entries(def.cost).map(([key,value])=>[key,Math.max(0,Math.floor(Number(value)||0))]).filter(([,value])=>value>0)));}
function missingRequirements(id,state=window.S){const def=get(id);if(!def||!state)return ['invalid'];const req=def.requirements||{},missing=[];if(!isKnown(id,state))missing.push('recipe-unlock:'+id);const level=Number(state?.safehouseState?.workbenchLevel)||0;if(level<Number(req.workbenchLevel||0))missing.push('workbench');const requiredTier=Math.max(0,Math.floor(Number(req.ammoTier)||0));if(requiredTier&&Number(window.ZERO_CASE_SAFEHOUSE_STATE?.ammoCraftingTier?.(state)||0)<requiredTier)missing.push('ammo-tier:'+requiredTier);for(const equip of req.safehouseEquipment||[]){if(!window.ZERO_CASE_SAFEHOUSE_STATE?.isKeyEquipmentInstalled?.(equip,state))missing.push('equipment:'+equip);}return missing;}
function isUnlocked(id,state=window.S){return !!get(id)&&missingRequirements(id,state).length===0;}
function outputAllowed(value){const def=typeof value==='string'?get(value):value;if(!def?.output)return false;const out=def.output;if(out.kind==='weapon')return false;if(out.kind!=='item')return true;const item=window.ZERO_CASE_ITEM_REGISTRY?.get?.(out.id);if(item&&(item.category==='firearm'||item.category==='melee-weapon'||item.weaponId))return false;const weapon=window.ZERO_CASE_WEAPON_REGISTRY?.get?.(out.id);if(weapon)return false;return true;}
function status(id,state=window.S){const def=get(id);if(!def)return null;const missing=missingRequirements(id,state);return Object.freeze({id:def.id,known:isKnown(id,state),unlocked:missing.length===0,missing:Object.freeze(missing.slice()),outputAllowed:outputAllowed(def),ammoTier:Number(def.ammoTier)||0,cost:inputCost(id),batch:Number(def.batch)||0});}
function available(state=window.S){return ids.filter(id=>isUnlocked(id,state)&&outputAllowed(get(id)));}
window.ZERO_CASE_RECIPE_REGISTRY=Object.freeze({version:VERSION,owner:OWNER,definitions,ids,ammoTiers,get,getAmmoTier,ensure,unlock,isKnown,inputCost,missingRequirements,isUnlocked,outputAllowed,status,available,weaponCraftingAllowed:false,damageUpgradeAmmoAllowed:false});
window.ZERO_CASE_RECIPES=definitions;
})();
