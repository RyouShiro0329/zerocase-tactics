/* ZeroCase v5.3.270 — canonical exploration material-source and regional identity owner. */
(function(){
'use strict';
const VERSION='5.3.282',OWNER='js/crafting/material-source-registry.js';
const SOURCES={
 hotel_linen:{id:'hotel_linen',name:'可回收布料',theme:'hotel',kind:'investigation',yield:{cloth:1}},
 laboratory_supplies:{id:'laboratory_supplies',name:'殘存化學材料',theme:'hotel',kind:'investigation',yield:{chemicals:1}},
 district_toolbox:{id:'district_toolbox',name:'翻覆工具箱',theme:'district',kind:'investigation',yield:{metal_parts:1}},
 district_textiles:{id:'district_textiles',name:'可回收布料',theme:'district',kind:'investigation',yield:{cloth:1}}
};
const REGION_IDENTITIES={
 hotel:['cloth'],district:['cloth','metal_parts'],hospital:['chemicals','cloth'],mall:['cloth','electronics'],police_station:['gunpowder','metal_parts','electronics'],farm:['fuel','cloth'],fire_station:['metal_parts'],weapon_shop:['gunpowder','metal_parts'],power_plant:['electronics'],port:['fuel','metal_parts'],sterilization_base:['gunpowder','metal_parts'],research_institute:['chemicals','electronics']
};
const freeze=v=>{if(v&&typeof v==='object'&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
const sources=freeze(SOURCES),regionalIdentity=freeze(REGION_IDENTITIES);
const get=id=>sources[String(id||'').trim()]||null;
const identity=theme=>regionalIdentity[String(theme||'').trim()]||Object.freeze([]);
function collect(sourceId,state=window.S){
 const source=get(sourceId),materials=window.ZERO_CASE_MATERIAL_REGISTRY;if(!source||!state||!materials)return {ok:false,source:null,awards:[]};
 const awards=[];for(const [id,amount] of Object.entries(source.yield||{})){const added=materials.add(id,amount,state);if(added>0)awards.push({id,name:materials.get(id)?.name||id,count:added});}
 return {ok:awards.length>0,source,awards};
}
window.ZERO_CASE_MATERIAL_SOURCES=Object.freeze({version:VERSION,owner:OWNER,sources,regionalIdentity,get,identity,collect});
})();
