/* ZeroCase v5.3.282 — canonical cross-region world state owner. */
(function(){
'use strict';
const VERSION='5.3.282',OWNER='js/world/world-state.js';
const FLAG_DEFAULTS=Object.freeze({city_power_restored:false,fire_rescue_route_open:false,port_logistics_access:false,sterilization_camp_discovered:false,sterilization_base_access:false,final_lab_location_known:false,water_drainage_restored:false,water_supply_restored:false});
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function obj(v){return v&&typeof v==='object'&&!Array.isArray(v)?v:{};}
function ensure(){
 const S=window.S;if(!S)return null;
 const legacy=obj(S.regionState);S.regionState=legacy;
 const ws=obj(S.worldState);S.worldState=ws;
 ws.flags=obj(ws.flags);for(const [k,v] of Object.entries(FLAG_DEFAULTS))if(!own(ws.flags,k))ws.flags[k]=v;
 ws.knownThemes=obj(ws.knownThemes);ws.unlockedThemes=obj(ws.unlockedThemes);ws.discoveredSecrets=obj(ws.discoveredSecrets);ws.changedNodes=obj(ws.changedNodes);
 const old=obj(legacy.unlockedThemes);for(const [k,v] of Object.entries(old))if(v)ws.unlockedThemes[k]=true;
 ws.knownThemes.hotel=true;ws.unlockedThemes.hotel=true;for(const [k,v] of Object.entries(ws.unlockedThemes))if(v)ws.knownThemes[k]=true;
 legacy.unlockedThemes=ws.unlockedThemes;
 return ws;
}
function setFlag(key,value=true){const s=ensure();if(!s||!own(FLAG_DEFAULTS,key))return false;value=!!value;if(key==='city_power_restored'||key==='water_drainage_restored'||key==='water_supply_restored')return false;if(s.flags[key]===value)return false;s.flags[key]=value;return true;}
function getFlag(key){const s=ensure();return !!s?.flags?.[key];}
function knowTheme(id){const s=ensure();if(!s||!id||s.knownThemes[id])return false;s.knownThemes[id]=true;return true;}
function unlockTheme(id){const s=ensure();if(!s||!id)return false;knowTheme(id);if(s.unlockedThemes[id])return false;s.unlockedThemes[id]=true;return true;}
function validateWorldDependencies(){const s=ensure(),errors=[];if(!s)return ['world_state_unavailable'];if(s.flags.water_drainage_restored&&!s.flags.city_power_restored)errors.push('drainage_requires_power');if(s.flags.water_supply_restored&&!s.flags.water_drainage_restored)errors.push('supply_requires_drainage');return errors;}
function completeWorldEvent(id,source){const s=ensure(),definition=window.ZERO_CASE_WORLD_LINKS?.events?.[id];if(!s||!definition)return {changed:false,reason:'unknown_event'};if(!definition.active)return {changed:false,reason:'inactive'};if(definition.source!==source)return {changed:false,reason:'invalid_source'};if(validateWorldDependencies().length)return {changed:false,reason:'inconsistent_state'};if(definition.requires.some(key=>!getFlag(key)))return {changed:false,reason:'prerequisite'};if(s.flags[id])return {changed:false,reason:'already_complete'};if(!own(FLAG_DEFAULTS,id))return {changed:false,reason:'unknown_flag'};s.flags[id]=true;return {changed:true};}
function canUseGate(id,context){const gate=window.ZERO_CASE_WORLD_LINKS?.getGate?.(id);if(!gate)return {allowed:false,reason:'unknown_gate'};if(!gate.implemented||window.ZERO_CASE_WORLD_LINKS?.getRegion?.(gate.region)?.implemented!==true)return {allowed:false,reason:'unimplemented'};if(!Array.isArray(gate.requires)||gate.requires.some(key=>typeof key!=='string'||!own(FLAG_DEFAULTS,key)))return {allowed:false,reason:'invalid_condition'};if(validateWorldDependencies().length)return {allowed:false,reason:'inconsistent_state'};if(gate.requires?.some(key=>!getFlag(key)))return {allowed:false,reason:'prerequisite'};if(context?.discovered!==true)return {allowed:false,reason:'undiscovered'};if(context?.localReady!==true)return {allowed:false,reason:'local_condition'};return {allowed:true,reason:'ready'};}
function isKnown(id){return !!ensure()?.knownThemes?.[id];} function isUnlocked(id){return !!ensure()?.unlockedThemes?.[id];}
function discoverSecret(id){const s=ensure();if(!s||!id||s.discoveredSecrets[id])return false;s.discoveredSecrets[id]=true;return true;}
function hasSecret(id){return !!ensure()?.discoveredSecrets?.[id];}
function setNodeChange(id,value=true){const s=ensure();if(!s||!id)return false;const next=value&&typeof value==='object'?JSON.parse(JSON.stringify(value)):value;const before=JSON.stringify(s.changedNodes[id]);const after=JSON.stringify(next);if(before===after)return false;s.changedNodes[id]=next;return true;}
function getNodeChange(id){return ensure()?.changedNodes?.[id];}
window.ZERO_CASE_WORLD_STATE=Object.freeze({version:VERSION,owner:OWNER,flagDefaults:FLAG_DEFAULTS,ensure,setFlag,getFlag,knowTheme,unlockTheme,isKnown,isUnlocked,discoverSecret,hasSecret,setNodeChange,getNodeChange,completeWorldEvent,canUseGate,validateWorldDependencies});
})();
