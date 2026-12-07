/* ZeroCase v5.3.324 — transactional safehouse crafting execution owner. */
(function(){
'use strict';
const VERSION='5.3.324',OWNER='js/crafting/crafting-system.js';
const failure=(code,message,extra={})=>Object.assign({ok:false,code,message},extra);
function materialBreakdown(id,state=window.S){
 const materials=window.ZERO_CASE_MATERIAL_REGISTRY,storage=window.ZERO_CASE_STORAGE;
 const bag=Math.max(0,Number(materials?.count?.(id,state))||0),stored=Math.max(0,Number(storage?.count?.(id,state))||0);
 return Object.freeze({id,bag,storage:stored,total:bag+stored});
}
function inspect(recipeId,state=window.S){
 const recipes=window.ZERO_CASE_RECIPE_REGISTRY,items=window.ZERO_CASE_ITEM_REGISTRY,slots=window.ZERO_CASE_INVENTORY_SLOTS;
 const def=recipes?.get?.(recipeId);if(!def)return failure('invalid_recipe','找不到這個製作配方。');
 if(!state)return failure('missing_state','目前沒有可用的遊戲狀態。',{recipe:def});
 const sh=window.ZERO_CASE_SAFEHOUSE_STATE?.ensure?.(state);if(!sh?.discovered||!sh?.equipment?.workbench)return failure('workbench_unavailable','必須在已啟用工作台的安全屋才能製作。',{recipe:def});
 if(!recipes.outputAllowed(def))return failure('forbidden_output','完整武器不能透過工作台製作。',{recipe:def});
 const missing=recipes.missingRequirements(recipeId,state);if(missing.length)return failure('requirements_missing','尚未滿足這個配方的解鎖條件。',{recipe:def,missing:Object.freeze(missing.slice())});
 const cost=recipes.inputCost(recipeId),batch=Math.max(0,Math.floor(Number(def.batch)||0));if(!cost||!Object.keys(cost).length||batch<1)return failure('incomplete_recipe','這個配方尚未完成材料比例或產量設定。',{recipe:def});
 if(def.output?.kind!=='item'||!items?.get?.(def.output.id))return failure('invalid_output','這個配方的產出尚未支援。',{recipe:def});
 const materials=Object.entries(cost).map(([id,need])=>Object.freeze({id,need,...materialBreakdown(id,state)}));
 const shortage=materials.filter(row=>row.total<row.need);if(shortage.length)return failure('materials_missing','材料不足。',{recipe:def,materials:Object.freeze(materials),shortage:Object.freeze(shortage)});
 if(slots&&!slots.canAccept(state,def.output.id))return failure('inventory_full','背包沒有空間容納這次製作的產出。',{recipe:def,materials:Object.freeze(materials)});
 return {ok:true,code:'ready',recipe:def,cost,batch,materials:Object.freeze(materials),output:Object.freeze({id:def.output.id,count:batch,name:items.get(def.output.id)?.name||def.output.id})};
}
function restoreInputs(ledger,state){
 const materials=window.ZERO_CASE_MATERIAL_REGISTRY,storage=window.ZERO_CASE_STORAGE;
 for(const row of ledger){if(row.bag>0)materials?.add?.(row.id,row.bag,state);if(row.storage>0)storage?.add?.(row.id,row.storage,state);}
}
function craft(recipeId,state=window.S){
 const probe=inspect(recipeId,state);if(!probe.ok)return probe;
 const materials=window.ZERO_CASE_MATERIAL_REGISTRY,storage=window.ZERO_CASE_STORAGE,items=window.ZERO_CASE_ITEM_REGISTRY,ledger=[];
 for(const [id,need] of Object.entries(probe.cost)){
  const bagAvailable=Math.max(0,Number(materials.count(id,state))||0),bagTake=Math.min(bagAvailable,need),storageTake=need-bagTake;
  const removedBag=bagTake?materials.remove(id,bagTake,state):0,removedStorage=storageTake?storage?.consume?.(id,storageTake,state):0;
  ledger.push({id,bag:removedBag,storage:removedStorage});
  if(removedBag+removedStorage!==need){restoreInputs(ledger,state);return failure('transaction_failed','製作材料在扣除時發生變化，已取消製作且沒有消耗材料。',{recipe:probe.recipe});}
 }
 const added=items.add(state,probe.output.id,probe.batch);
 if(added!==probe.batch){if(added>0)items.decrement(state,probe.output.id,added);restoreInputs(ledger,state);return failure('output_failed','產出寫入失敗，已取消製作且材料已還原。',{recipe:probe.recipe});}
 return {ok:true,code:'crafted',recipe:probe.recipe,output:Object.freeze({id:probe.output.id,count:added,name:probe.output.name}),spent:Object.freeze(ledger.map(row=>Object.freeze({...row})))};
}
window.ZERO_CASE_CRAFTING=Object.freeze({version:VERSION,owner:OWNER,materialBreakdown,inspect,craft});
})();
