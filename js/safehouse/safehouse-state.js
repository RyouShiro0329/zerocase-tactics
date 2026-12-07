/* ZeroCase v5.3.324 — canonical safehouse progression, installed key-equipment and ammo-tier capability owner. */
(function(){
'use strict';
const VERSION='5.3.324',OWNER='js/safehouse/safehouse-state.js';
const DEFAULTS=Object.freeze({discovered:false,workbenchLevel:0,equipment:{workbench:false,medical:false,mapTable:false,intelWall:false,power:false},keyEquipment:{carried:{},recovered:{},installed:{}}});
function obj(v){return v&&typeof v==='object'&&!Array.isArray(v)?v:{};}
function ensure(state=window.S){
 if(!state)return null;
 const sh=obj(state.safehouseState);state.safehouseState=sh;
 sh.discovered=!!sh.discovered;sh.workbenchLevel=Math.max(0,Math.min(3,Math.floor(Number(sh.workbenchLevel)||0)));
 sh.equipment=obj(sh.equipment);for(const [k,v] of Object.entries(DEFAULTS.equipment))if(typeof sh.equipment[k]!=='boolean')sh.equipment[k]=v;
 sh.keyEquipment=obj(sh.keyEquipment);sh.keyEquipment.carried=obj(sh.keyEquipment.carried);sh.keyEquipment.recovered=obj(sh.keyEquipment.recovered);sh.keyEquipment.installed=obj(sh.keyEquipment.installed);
 const registry=window.ZERO_CASE_SAFEHOUSE_UPGRADE_REGISTRY;for(const id of registry?.ids||[]){sh.keyEquipment.carried[id]=!!sh.keyEquipment.carried[id];sh.keyEquipment.recovered[id]=!!sh.keyEquipment.recovered[id];sh.keyEquipment.installed[id]=!!sh.keyEquipment.installed[id];if(sh.keyEquipment.installed[id]){sh.keyEquipment.recovered[id]=true;sh.keyEquipment.carried[id]=false;}if(sh.keyEquipment.recovered[id])sh.keyEquipment.carried[id]=false;}
 if(!sh.discovered){sh.workbenchLevel=0;sh.equipment.workbench=false;}
 return sh;
}
function discover(state=window.S){const sh=ensure(state);if(!sh||sh.discovered)return false;sh.discovered=true;sh.workbenchLevel=Math.max(1,sh.workbenchLevel);sh.equipment.workbench=true;sh.equipment.medical=true;sh.equipment.mapTable=true;sh.equipment.intelWall=true;syncWorldConditions(state);return true;}
function setWorkbenchLevel(level,state=window.S){const sh=ensure(state),n=Math.max(0,Math.min(3,Math.floor(Number(level)||0)));if(!sh||!sh.discovered||n<1)return false;if(sh.workbenchLevel===n)return false;sh.workbenchLevel=n;sh.equipment.workbench=true;return true;}
function carryKeyEquipment(id,state=window.S){const sh=ensure(state),def=window.ZERO_CASE_SAFEHOUSE_UPGRADE_REGISTRY?.get?.(id);if(!sh||!def||sh.keyEquipment.carried[def.id]||sh.keyEquipment.recovered[def.id]||sh.keyEquipment.installed[def.id])return false;sh.keyEquipment.carried[def.id]=true;return true;}
function secureCarriedKeyEquipment(state=window.S){const sh=ensure(state),registry=window.ZERO_CASE_SAFEHOUSE_UPGRADE_REGISTRY,out=[];if(!sh||!registry||!sh.discovered)return out;for(const id of registry.ids||[]){if(!sh.keyEquipment.carried[id])continue;sh.keyEquipment.carried[id]=false;if(!sh.keyEquipment.recovered[id]){sh.keyEquipment.recovered[id]=true;out.push(registry.get(id));}}return out.filter(Boolean);}
function recoverKeyEquipment(id,state=window.S){const sh=ensure(state),def=window.ZERO_CASE_SAFEHOUSE_UPGRADE_REGISTRY?.get?.(id);if(!sh||!def||sh.keyEquipment.recovered[def.id])return false;sh.keyEquipment.carried[def.id]=false;sh.keyEquipment.recovered[def.id]=true;return true;}
function installKeyEquipment(id,state=window.S){const sh=ensure(state),def=window.ZERO_CASE_SAFEHOUSE_UPGRADE_REGISTRY?.get?.(id);if(!sh?.discovered||!def||!sh.keyEquipment.recovered[def.id]||sh.keyEquipment.installed[def.id])return false;if(def.facility==='workbench'&&!sh.equipment.workbench)return false;sh.keyEquipment.carried[def.id]=false;sh.keyEquipment.installed[def.id]=true;return true;}
function isKeyEquipmentCarried(id,state=window.S){const sh=ensure(state),def=window.ZERO_CASE_SAFEHOUSE_UPGRADE_REGISTRY?.get?.(id);return !!(sh&&def&&sh.keyEquipment.carried[def.id]);}
function isKeyEquipmentRecovered(id,state=window.S){const sh=ensure(state),def=window.ZERO_CASE_SAFEHOUSE_UPGRADE_REGISTRY?.get?.(id);return !!(sh&&def&&sh.keyEquipment.recovered[def.id]);}
function isKeyEquipmentInstalled(id,state=window.S){const sh=ensure(state),def=window.ZERO_CASE_SAFEHOUSE_UPGRADE_REGISTRY?.get?.(id);return !!(sh&&def&&sh.keyEquipment.installed[def.id]);}
function ammoCraftingTier(state=window.S){const sh=ensure(state),registry=window.ZERO_CASE_SAFEHOUSE_UPGRADE_REGISTRY;if(!sh?.discovered||!registry)return 0;let tier=0;for(const id of registry.ids||[]){const def=registry.get?.(id);if(sh.keyEquipment.installed[id])tier=Math.max(tier,Math.max(0,Math.floor(Number(def?.grants?.ammoTier)||0)));}return tier;}
function syncWorldConditions(state=window.S){const sh=ensure(state);if(!sh)return null;sh.equipment.power=!!window.ZERO_CASE_WORLD_STATE?.getFlag?.('city_power_restored');return sh;}
function isAvailable(feature,state=window.S){const sh=syncWorldConditions(state);return !!sh?.discovered&&!!sh.equipment?.[feature];}
window.ZERO_CASE_SAFEHOUSE_STATE=Object.freeze({version:VERSION,owner:OWNER,defaults:DEFAULTS,ensure,discover,setWorkbenchLevel,carryKeyEquipment,secureCarriedKeyEquipment,recoverKeyEquipment,installKeyEquipment,isKeyEquipmentCarried,isKeyEquipmentRecovered,isKeyEquipmentInstalled,ammoCraftingTier,syncWorldConditions,isAvailable});
})();
