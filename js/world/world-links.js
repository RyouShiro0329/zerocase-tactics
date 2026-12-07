/* ZeroCase v5.3.324 — planned cross-region relationships; no player state writes. */
(function(){
'use strict';
const OWNER='js/world/world-links.js',VERSION='5.3.324';
const PURPOSES=Object.freeze({
 hotel:'序章／研究所伏筆',district:'城市探索中樞',abandoned_school:'另一序章／地下線索',
 fire_station:'破拆工具與回訪',shopping_mall:'補給與供電設備',police_station:'案件／權限情報',
 hospital:'醫療、供電與供水設備',weapon_shop:'多種進入方法',port:'物流、發電資源與吊臂',
 power_plant:'城市供電',water_treatment:'抽排水與淨化供水',emergency_broadcast:'城市避難與軍方情報',
 stadium_shelter:'避難紀錄與醫院／警局線索',farm:'污染與軍方線索',
 sterilization_camp:'前線調查',sterilization_base:'基地情報與研究所位置',underground_lab:'地下真相'
});
const LINKS=Object.freeze({
 hotel_district:{from:'hotel',to:'district',kind:'travel',implemented:true},
 school_district:{from:'abandoned_school',to:'district',kind:'travel',implemented:false},
 street_fire_return:{from:'district',to:'fire_station',kind:'travel_and_return',implemented:false},
 street_mall:{from:'district',to:'shopping_mall',kind:'travel',implemented:false},
 street_police:{from:'district',to:'police_station',kind:'information_and_travel',implemented:true},
 street_stadium:{from:'district',to:'stadium_shelter',kind:'information',implemented:false},
 broadcast_city_intel:{from:'emergency_broadcast',to:'district',kind:'information',implemented:false},
 stadium_hospital_records:{from:'stadium_shelter',to:'hospital',kind:'information',implemented:false},
 stadium_police_records:{from:'stadium_shelter',to:'police_station',kind:'information',implemented:false},
 police_hospital_intel:{from:'police_station',to:'hospital',kind:'information',implemented:false},
 police_weapon_intel:{from:'police_station',to:'weapon_shop',kind:'information',implemented:true},
 port_power_exchange:{from:'port',to:'power_plant',kind:'mutual_resources',implemented:false},
 power_water_controls:{from:'power_plant',to:'water_treatment',kind:'world_event',implemented:false},
 street_sewer_access:{from:'water_treatment',to:'district',kind:'drainage_route',implemented:false},
 hospital_sewer_access:{from:'water_treatment',to:'hospital',kind:'drainage_route',implemented:false},
 port_sewer_access:{from:'water_treatment',to:'port',kind:'drainage_route',implemented:false},
 farm_camp_clue:{from:'farm',to:'sterilization_camp',kind:'information',implemented:false},
 port_camp_clue:{from:'port',to:'sterilization_camp',kind:'information',implemented:false},
 camp_base_access:{from:'sterilization_camp',to:'sterilization_base',kind:'information_and_access',implemented:false},
 base_lab_location:{from:'sterilization_base',to:'underground_lab',kind:'information',implemented:false},
 hotel_lab_return:{from:'hotel',to:'underground_lab',kind:'hidden_route',implemented:false},
 school_lab_return:{from:'abandoned_school',to:'underground_lab',kind:'hidden_route',implemented:false}
});
const EVENTS=Object.freeze({
 city_power_restored:Object.freeze({source:'power_plant',requires:Object.freeze([]),affects:Object.freeze(['hotel_power_door','hospital_b2_elevator','police_evidence_door','mall_parking_shutter','port_crane_access','water_plant_pump_control']),active:false}),
 water_drainage_restored:Object.freeze({source:'water_treatment',requires:Object.freeze(['city_power_restored']),affects:Object.freeze(['sewer_street_outlet','sewer_hospital_outlet','sewer_port_outlet']),active:false}),
 water_supply_restored:Object.freeze({source:'water_treatment',requires:Object.freeze(['water_drainage_restored']),affects:Object.freeze(['hospital_water_equipment']),active:false})
});
const GATES=Object.freeze({
 hotel_power_door:{region:'hotel',requires:['city_power_restored'],implemented:true},
 hospital_b2_elevator:{region:'hospital',requires:['city_power_restored'],implemented:false},
 police_evidence_door:{region:'police_station',requires:['city_power_restored'],implemented:false},
 mall_parking_shutter:{region:'shopping_mall',requires:['city_power_restored'],implemented:false},
 port_crane_access:{region:'port',requires:['city_power_restored'],implemented:false},
 water_plant_pump_control:{region:'water_treatment',requires:['city_power_restored'],implemented:false},
 sewer_street_outlet:{region:'district',requires:['water_drainage_restored'],implemented:false},
 sewer_hospital_outlet:{region:'hospital',requires:['water_drainage_restored'],implemented:false},
 sewer_port_outlet:{region:'port',requires:['water_drainage_restored'],implemented:false},
 hospital_water_equipment:{region:'hospital',requires:['water_supply_restored'],implemented:false}
});
for(const link of Object.values(LINKS))Object.freeze(link);
for(const gate of Object.values(GATES)){Object.freeze(gate.requires);Object.freeze(gate);}
function regions(){const canonical=window.ZERO_CASE_REGIONS?.worldThemes?.()||[];return Object.freeze(Object.fromEntries(canonical.map(t=>[t.id,Object.freeze(Object.assign({},t,{purpose:PURPOSES[t.id]}))])));}
function getRegion(id){return regions()[id]||null;}
function getLink(id){return LINKS[id]||null;}
function getGate(id){return GATES[id]||null;}
function validate(){const out=[],all=regions(),slots=new Set();for(const [id,t] of Object.entries(all)){if(!(id in PURPOSES))out.push('未定義地區用途：'+id);if(t.worldSlot!=null){if(!Number.isInteger(t.worldSlot)||t.worldSlot<1||t.worldSlot>100||slots.has(t.worldSlot))out.push('世界圖格位衝突：'+id);slots.add(t.worldSlot);}}
for(const id of Object.keys(PURPOSES))if(!all[id])out.push('正式地區不存在：'+id);
for(const [id,link] of Object.entries(LINKS))if(!all[link.from]||!all[link.to])out.push('關聯端點不存在：'+id);
for(const [id,event] of Object.entries(EVENTS)){if(!all[event.source])out.push('事件來源不存在：'+id);for(const req of event.requires)if(!EVENTS[req])out.push('事件前置不存在：'+id+' → '+req);for(const gate of event.affects)if(!GATES[gate])out.push('事件影響入口不存在：'+id+' → '+gate);}
for(const [id,gate] of Object.entries(GATES)){if(!all[gate.region])out.push('入口地區不存在：'+id);for(const req of gate.requires)if(!EVENTS[req])out.push('入口條件不存在：'+id+' → '+req);}
return out;}
window.ZERO_CASE_WORLD_LINKS=Object.freeze({version:VERSION,owner:OWNER,get regions(){return regions();},links:LINKS,events:EVENTS,gates:GATES,getRegion,getLink,getGate,validate});
})();
