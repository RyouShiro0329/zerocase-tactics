/* ZeroCase v5.7.5 — canonical item registry; firearm player descriptions expose only ammo, capacity, firing mode, and reload mode. */
(function(){
  'use strict';
  const DEFINITIONS={
    ammo:{id:'ammo',name:'備用彈藥',category:'ammunition',countMode:'currentAmmo',assetKey:'ammo',useKind:'inspect',useLabel:'檢視',discardable:true,inventory:false},
    fieldKnife:{id:'fieldKnife',name:'野戰軍刀',category:'melee-weapon',countMode:'owned',ownedKey:'fieldKnife',assetKey:'knife',useKind:'inspect',useLabel:'檢視',discardable:false,inventory:true,stackable:false,showCount:false,maxCount:1,footprint:{width:1,height:1},equipmentName:'野戰軍刀',description:'了白攜帶的野戰軍刀。'},
    championKnuckles:{id:'championKnuckles',name:'冠軍指虎',category:'melee-weapon',countMode:'owned',ownedKey:'championKnuckles',assetKey:'knuckle',useKind:'inspect',useLabel:'檢視',discardable:false,inventory:true,stackable:false,showCount:false,maxCount:1,footprint:{width:1,height:1},equipmentName:'冠軍指虎',description:'麥琪從地下擂台贏來的冠軍指虎。武器基礎傷害 35±5。裝備時若遭鄰近敵人的近戰攻擊實際造成傷害，會取得「還擊」；狀態不可疊加，下一次指虎攻擊消耗狀態並連續揮出兩拳。'},
    pistol:{id:'pistol',name:'貝瑞塔 92F',category:'firearm',countMode:'owned',ownedKey:'beretta92f',assetKey:'pistol',useKind:'firearm',useLabel:'更換彈匣',discardable:false,inventory:true,stackable:false,showCount:false,maxCount:1,footprint:{width:1,height:1},weaponId:'beretta92f',equipmentName:'貝瑞塔 92F',description:'使用 9×19mm 彈藥，15 發彈匣；每次射擊一發，採整匣更換。'},
    mp5:{id:'mp5',name:'HK MP5 衝鋒槍',category:'firearm',countMode:'owned',ownedKey:'mp5',assetKey:'mp5',useKind:'firearm',useLabel:'更換彈匣',discardable:false,inventory:true,stackable:false,showCount:false,maxCount:1,footprint:{width:2,height:1},weaponId:'mp5',equipmentName:'HK MP5 衝鋒槍',description:'使用 9×19mm 彈藥，30 發彈匣；固定以五連發射擊，採整匣更換。'},
    fal:{id:'fal',name:'FN FAL 戰鬥步槍',category:'firearm',countMode:'owned',ownedKey:'fal',assetKey:'fal',useKind:'firearm',useLabel:'更換彈匣',discardable:false,inventory:true,stackable:false,showCount:false,maxCount:1,footprint:{width:2,height:1},weaponId:'fal',equipmentName:'FN FAL 戰鬥步槍',description:'使用 7.62×51mm NATO 彈藥，20 發彈匣；固定三連發，採整匣更換。'},
    sw_model500:{id:'sw_model500',name:'S&W Model 500',category:'firearm',countMode:'owned',ownedKey:'sw_model500',assetKey:'sw500',useKind:'firearm',useLabel:'更換彈輪',discardable:false,inventory:true,stackable:false,showCount:false,maxCount:1,footprint:{width:1,height:1},weaponId:'sw_model500',description:'大口徑左輪手槍；.500 S&W Magnum；5 發彈巢；單發；整組換彈輪。'},
    win_model70:{id:'win_model70',name:'Model 70',category:'firearm',countMode:'owned',ownedKey:'win_model70',assetKey:'win_model70',useKind:'firearm',useLabel:'填彈',discardable:false,inventory:true,stackable:false,showCount:false,maxCount:1,footprint:{width:2,height:1},weaponId:'win_model70',equipmentName:'Model 70',description:'使用 .308 Winchester，5 發內置彈倉；栓動射擊，射擊前必須瞄準，戰鬥中逐發裝填。'},
    remington870:{id:'remington870',name:'雷明頓 870',category:'firearm',countMode:'owned',ownedKey:'remington870',preferredWeaponAsset:'remington870.weaponImage',useKind:'firearm',useLabel:'填彈',discardable:false,inventory:true,stackable:false,showCount:false,maxCount:1,footprint:{width:2,height:1},weaponId:'remington870',equipmentName:'雷明頓 870',description:'使用 12 號霰彈，8 發管式彈倉；每次射擊一發，在戰鬥中逐發裝填。'},
    ammo9:{id:'ammo9',name:'9×19mm 彈藥',category:'ammunition',ammoPool:'pistol',ammoField:'reserve',unit:'發',assetKey:'ammo',ammoVisualKey:'ammo_9x19',useKind:'inspect',useLabel:'檢視',discardable:true,inventory:true,footprint:{width:1,height:1},description:'貝瑞塔 92F 與 HK MP5 共用的 9×19mm 彈藥。'},
    ammo500:{id:'ammo500',name:'.500 S&W Magnum',category:'ammunition',ammoPool:'model500',ammoField:'reserve',unit:'發',assetKey:'ammo',ammoVisualKey:'ammo_500_sw',useKind:'inspect',useLabel:'檢視',discardable:true,inventory:true,stackable:true,footprint:{width:1,height:1},description:'Tier 2 大口徑手槍彈藥。'},
    ammo308:{id:'ammo308',name:'.308 Winchester',category:'ammunition',ammoPool:'model70',ammoField:'reserve',unit:'發',assetKey:'ammo',ammoVisualKey:'ammo_308_win',useKind:'inspect',useLabel:'檢視',discardable:true,inventory:true,footprint:{width:1,height:1},description:'溫徹斯特 Model 70 使用的 .308 Winchester 精準步槍彈。'},
    ammo762:{id:'ammo762',name:'7.62×51mm NATO 彈藥',category:'ammunition',ammoPool:'fal',ammoField:'reserve',unit:'發',assetKey:'ammo',ammoVisualKey:'ammo_762x51_nato',useKind:'inspect',useLabel:'檢視',discardable:true,inventory:true,footprint:{width:1,height:1},description:'FN FAL 戰鬥步槍使用的 7.62×51mm NATO 全威力步槍彈。'},
    shell:{id:'shell',name:'12號霰彈',category:'ammunition',ammoPool:'shotgun',ammoField:'reserve',unit:'發',assetKey:'shell',ammoVisualKey:'ammo_12_gauge',useKind:'inspect',useLabel:'檢視',discardable:true,inventory:true,footprint:{width:1,height:1},description:'雷明頓 870 使用的 12號霰彈。'},
    med:{id:'med',name:'急救敷料包',category:'healing',stateKey:'med',unit:'個',assetKey:'med',useKind:'heal',useLabel:'使用',discardable:true,inventory:true,stackable:true,maxStack:5,footprint:{width:1,height:1},effect:{heal:45,combatTurn:true},description:'恢復 45 點生命值。每格最多堆疊 5 個；戰鬥與清場探索使用消耗 1 行動值。'},
    painkiller:{id:'painkiller',name:'止痛藥',category:'treatment',stateKey:'painkillers',unit:'個',assetKey:'painkiller',useKind:'painkiller',useLabel:'服用',discardable:false,inventory:true,maxCount:99,maxStack:5,shortEffect:'壓制重傷負面效果 3 回合',description:'暫時壓制手部與腳部重傷造成的行動限制 3 回合，但不治療重傷。再次服用只會將剩餘時間重設為 3 回合。戰鬥與清場探索使用消耗 1 行動值。'},
    medicalBag:{id:'medicalBag',name:'醫療包',category:'healing',resourceField:'medicalBags',resourceMax:120,maxHealPerUse:60,unit:'個',assetKey:'medicalBag',useKind:'resourceHeal',useLabel:'使用',discardable:true,inventory:true,stackable:false,showCount:false,footprint:{width:1,height:1},description:'治療量 120/120。每次最多恢復 60 點生命；實際恢復 1 HP 消耗 1 點治療量。不可疊加。'},
    traumaKit:{id:'traumaKit',name:'創傷急救包',category:'healing',resourceField:'traumaKitCharges',resourceMax:400,maxHealPerUse:100,unit:'個',assetKey:'traumaKit',useKind:'resourceHeal',useLabel:'使用',discardable:true,inventory:true,stackable:false,showCount:false,footprint:{width:2,height:1},description:'治療量 400/400。每次最多恢復 100 點生命；實際恢復 1 HP 消耗 1 點治療量。不可疊加，占橫向 2 格。'},
    save:{id:'save',name:'存檔墨帶',category:'auxiliary',stateKey:'saveRibbons',unit:'個',assetKey:'save',useKind:'save',useLabel:'存檔',discardable:true,inventory:true,footprint:{width:1,height:1},description:'保存目前進度。成功存檔後消耗 1 個。'},
    bandage:{id:'bandage',name:'繃帶',category:'treatment',stateKey:'bandages',unit:'個',assetKey:'bandage',detailStatusIcon:'bleeding',treatmentTarget:'bleeding',useKind:'treatment',useLabel:'使用',discardable:false,inventory:true,maxCount:99,maxStack:5,footprint:{width:1,height:1},shortEffect:'解除流血',description:'處理持續出血。使用後解除流血狀態。戰鬥與清場探索使用消耗 1 行動值。',successMessage:'你使用繃帶，流血已停止。'},
    splint:{id:'splint',name:'夾板',category:'treatment',stateKey:'splints',unit:'個',assetKey:'splint',detailStatusIcon:'handInjury',treatmentTarget:'injury',useKind:'treatment',useLabel:'使用',discardable:false,inventory:true,maxCount:99,maxStack:2,footprint:{width:1,height:1},shortEffect:'解除一個手部或腳部重傷',description:'固定受傷部位。使用後解除一個手部或腳部重傷；兩者同時存在時可選擇要處理手部或腳部。戰鬥與清場探索使用消耗 1 行動值。',successMessage:'你使用夾板固定傷處，重傷已處理。'},
    antibiotic:{id:'antibiotic',name:'抗生素',category:'treatment',stateKey:'antibiotics',unit:'個',assetKey:'antibiotic',detailStatusIcon:'infection',treatmentTarget:'infection',pollutionReduction:30,useKind:'treatment',useLabel:'使用',discardable:false,inventory:true,maxCount:99,maxStack:3,footprint:{width:1,height:1},shortEffect:'污染值 -30',description:'降低 30 污染值，最低為 0；污染值為 0 時無法使用。戰鬥與清場探索使用消耗 1 行動值。',successMessage:'你服用抗生素，污染值降低。'},
    magazine:{id:'magazine',name:'貝瑞塔 92F 備用彈匣',category:'loot-ammo',ammoPool:'pistol',ammoField:'spareMagazines',unit:'個',assetKey:'mag',discardable:false,inventory:false},
    medkit:{id:'medkit',name:'醫療箱',category:'loot-display',unit:'個',assetKey:'kit',discardable:false,inventory:false},
    gunpowder:{id:'gunpowder',name:'火藥',category:'material',materialId:'gunpowder',assetKey:'gunpowder',unit:'份',useKind:'inspect',useLabel:'檢視',discardable:false,inventory:true,stackable:true,footprint:{width:1,height:1},description:'可用於手動裝填彈藥的火藥。'},
    cloth:{id:'cloth',name:'可回收布料',category:'material',materialId:'cloth',assetKey:'cloth',unit:'份',useKind:'inspect',useLabel:'檢視',discardable:false,inventory:true,stackable:true,footprint:{width:1,height:1},description:'可用於製作與修繕的回收布料。'},
    metal_parts:{id:'metal_parts',name:'金屬零件',category:'material',materialId:'metal_parts',assetKey:'metal_parts',unit:'份',useKind:'inspect',useLabel:'檢視',discardable:false,inventory:true,stackable:true,footprint:{width:1,height:1},description:'可回收利用的金屬零件。'},
    chemicals:{id:'chemicals',name:'化學材料',category:'material',materialId:'chemicals',assetKey:'chemicals',unit:'份',useKind:'inspect',useLabel:'檢視',discardable:false,inventory:true,stackable:true,footprint:{width:1,height:1},description:'殘存的化學材料。'},
    electronics:{id:'electronics',name:'電子零件',category:'material',materialId:'electronics',assetKey:'electronics',unit:'份',useKind:'inspect',useLabel:'檢視',discardable:false,inventory:true,stackable:true,footprint:{width:1,height:1},description:'可回收利用的電子零件。'},
    fuel:{id:'fuel',name:'燃料',category:'material',materialId:'fuel',assetKey:'fuel',unit:'份',useKind:'inspect',useLabel:'檢視',discardable:false,inventory:true,stackable:true,footprint:{width:1,height:1},description:'可用於供電與製作的燃料。'}
  };
  const ALIASES=Object.freeze({medical:'med'});
  const deepFreeze=value=>{if(value&&typeof value==='object'&&!Object.isFrozen(value)){Object.values(value).forEach(deepFreeze);Object.freeze(value);}return value;};
  const definitions=Object.freeze(Object.fromEntries(Object.entries(DEFINITIONS).map(([id,value])=>[id,deepFreeze(value)])));
  const normalizeId=value=>String(value&&typeof value==='object'?(value.type||value.id||''):value||'').trim();
  const tokenParts=value=>{const raw=normalizeId(value),m=raw.match(/^(.*)#(\d+)$/);return m?{raw,base:m[1],index:Number(m[2])}:{raw,base:raw,index:null};};
  const canonicalId=value=>{const base=tokenParts(value).base;return ALIASES[base]||base;};
  const get=value=>definitions[canonicalId(value)]||null;
  const inventoryIds=()=>Object.values(definitions).filter(def=>def.inventory).map(def=>def.id);
  const coreInventoryIds=()=>['med','save'];
  const treatmentIds=()=>Object.values(definitions).filter(def=>def.category==='treatment').map(def=>def.id);
  const stateKey=value=>get(value)?.stateKey||null;
  function currentAmmoKey(state){return window.ZERO_CASE_WEAPON_REGISTRY?.ammoKey?.(state?.equipment?.firearm)||'pistol';}
  function currentReserveAmmoKey(state){return window.ZERO_CASE_WEAPON_REGISTRY?.reserveAmmoKey?.(state?.equipment?.firearm)||currentAmmoKey(state);}
  function count(state,value){
    const def=get(value);if(!state||!def)return 0;
    if(def.resourceField){const arr=Array.isArray(state[def.resourceField])?state[def.resourceField]:[];const part=tokenParts(value);return part.index==null?arr.length:(Number.isFinite(Number(arr[part.index]))?1:0);}
    if(def.materialId)return Math.max(0,Number(state.materials?.[def.materialId])||0);
    if(def.countMode==='currentAmmo')return Math.max(0,Number(state.reserveAmmo)||0);
    if(def.countMode==='owned')return Math.max(0,Number(state.ownedItems?.[def.ownedKey||def.id])||0);
    if(def.stateKey)return Math.max(0,Number(state[def.stateKey])||0);
    if(def.ammoPool&&def.ammoField)return Math.max(0,Number(state.weaponAmmo?.[def.ammoPool]?.[def.ammoField])||0);
    return 0;
  }
  function counts(state){return Object.fromEntries(inventoryIds().map(id=>[id,count(state,id)]));}
  function syncAmmoMirror(state,pool){
    if(!state||currentReserveAmmoKey(state)!==pool)return;
    const data=state.weaponAmmo?.[pool];if(!data)return;
    state.reserveAmmo=Math.max(0,Number(data.reserve)||0);
    const weapon=window.ZERO_CASE_WEAPON_REGISTRY?.resolve?.(state?.equipment?.firearm),cap=Math.max(1,Number(weapon?.ammo?.capacity)||1);
    state.spareMagazines=weapon?.ammo?.reloadMode==='magazine'?Math.floor(state.reserveAmmo/cap):Math.max(0,Number(data.spareMagazines)||0);
  }
  function add(state,value,amount){
    const def=get(value),addCount=Math.max(0,Number(amount)||0);if(!state||!def||!addCount)return 0;
    if(def.resourceField){state[def.resourceField]=Array.isArray(state[def.resourceField])?state[def.resourceField]:[];for(let i=0;i<Math.floor(addCount);i++)state[def.resourceField].push(def.resourceMax);return Math.floor(addCount);}
    const before=count(state,def.id),limit=Number.isFinite(def.maxCount)?def.maxCount:Infinity,next=Math.min(limit,before+addCount);
    if(def.materialId){state.materials=state.materials&&typeof state.materials==='object'?state.materials:{};state.materials[def.materialId]=next;}
    else if(def.countMode==='currentAmmo'){
      state.reserveAmmo=next;const pool=currentAmmoKey(state);if(state.weaponAmmo?.[pool])state.weaponAmmo[pool].reserve=next;
    }else if(def.countMode==='owned'){state.ownedItems=state.ownedItems||{};state.ownedItems[def.ownedKey||def.id]=next;}
    else if(def.stateKey)state[def.stateKey]=next;
    else if(def.ammoPool&&def.ammoField){state.weaponAmmo=state.weaponAmmo||{};state.weaponAmmo[def.ammoPool]=state.weaponAmmo[def.ammoPool]||{};state.weaponAmmo[def.ammoPool][def.ammoField]=next;syncAmmoMirror(state,def.ammoPool);}
    else return 0;
    return next-before;
  }
  function decrement(state,value,amount=1){
    const def=get(value),remove=Math.max(0,Number(amount)||0);if(!state||!def||!remove)return 0;
    if(def.resourceField){state[def.resourceField]=Array.isArray(state[def.resourceField])?state[def.resourceField]:[];const part=tokenParts(value),idx=part.index==null?0:part.index;if(idx<0||idx>=state[def.resourceField].length)return 0;state[def.resourceField].splice(idx,1);return 1;}
    const before=count(state,def.id),next=Math.max(0,before-remove);
    if(def.materialId){state.materials=state.materials&&typeof state.materials==='object'?state.materials:{};state.materials[def.materialId]=next;}
    else if(def.countMode==='currentAmmo'){
      state.reserveAmmo=next;const pool=currentAmmoKey(state);if(state.weaponAmmo?.[pool])state.weaponAmmo[pool].reserve=next;
    }else if(def.countMode==='owned'){state.ownedItems=state.ownedItems||{};state.ownedItems[def.ownedKey||def.id]=next;}
    else if(def.stateKey)state[def.stateKey]=next;
    else if(def.ammoPool&&def.ammoField){if(!state.weaponAmmo?.[def.ammoPool])return 0;state.weaponAmmo[def.ammoPool][def.ammoField]=next;syncAmmoMirror(state,def.ammoPool);}
    else return 0;
    return before-next;
  }
  function detail(state,value){
    const def=get(value);if(!def)return null;
    if(def.resourceField){const part=tokenParts(value),arr=Array.isArray(state?.[def.resourceField])?state[def.resourceField]:[],idx=part.index==null?0:part.index,remaining=Math.max(0,Math.min(def.resourceMax,Number(arr[idx])||0));return {name:def.name,count:'治療量 '+remaining+' / '+def.resourceMax,description:def.description||'',useLabel:def.useLabel||'使用'};}
    if(def.id==='ammo'){
      const weapon=window.ZERO_CASE_WEAPON_REGISTRY?.resolve?.(state?.equipment?.firearm)||window.ZERO_CASE_WEAPON_REGISTRY?.get?.('beretta92f');
      return {name:weapon?.ammo?.label||def.name,count:count(state,def.id)+' 發（備用）',description:(weapon?.ammo?.description||'備用彈藥。')+' '+(weapon?.ammo?.reloadMode==='magazine'?'彈匣':'彈倉')+'容量以 '+Number(weapon?.ammo?.capacity||0)+' 發計。',useLabel:def.useLabel};
    }
    if(def.useKind==='firearm'){
      const weapon=window.ZERO_CASE_WEAPON_REGISTRY?.get?.(def.weaponId),magKey=weapon?.ammo?.key,reserveKey=window.ZERO_CASE_WEAPON_REGISTRY?.reserveAmmoKey?.(def.weaponId)||magKey;
      const pool=state?.weaponAmmo?.[magKey]||{},reservePool=state?.weaponAmmo?.[reserveKey]||pool;
      const cap=Number(pool.magCapacity)||Number(weapon?.ammo?.capacity)||0;
      return {name:def.name,count:'槍內 '+Math.max(0,Number(pool.ammo)||0)+' / '+cap+' 發；備用 '+Math.max(0,Number(reservePool.reserve)||0)+' 發',description:def.description||'',useLabel:def.useLabel};
    }
    return {name:def.name,count:def.showCount===false?'':count(state,def.id)+' '+(def.unit||'個'),description:def.description||'',useLabel:def.useLabel||'使用'};
  }
  function inventoryTokens(state){const out=[];for(const id of inventoryIds()){const def=get(id),n=count(state,id);if(!n)continue;if(def.resourceField){for(let i=0;i<n;i++)out.push(id+'#'+i);continue;}const maxStack=Math.max(1,Number(def.maxStack)||Infinity);if(Number.isFinite(maxStack)){for(let i=0;i<Math.ceil(n/maxStack);i++)out.push(id+'#'+i);}else out.push(id);}return out;}
  function stackCount(state,value){const def=get(value),part=tokenParts(value);if(!def)return 0;if(def.resourceField)return count(state,value);const total=count(state,def.id),maxStack=Math.max(1,Number(def.maxStack)||Infinity);if(part.index==null||!Number.isFinite(maxStack))return total;return Math.max(0,Math.min(maxStack,total-part.index*maxStack));}
  function resourceRemaining(state,value){const def=get(value),part=tokenParts(value);if(!def?.resourceField)return null;const arr=Array.isArray(state?.[def.resourceField])?state[def.resourceField]:[];return Math.max(0,Math.min(def.resourceMax,Number(arr[part.index==null?0:part.index])||0));}
  function addResource(state,value,remaining){const def=get(value);if(!def?.resourceField)return 0;state[def.resourceField]=Array.isArray(state[def.resourceField])?state[def.resourceField]:[];state[def.resourceField].push(Math.max(1,Math.min(def.resourceMax,Number(remaining)||def.resourceMax)));return 1;}
  function consumeResource(state,value,amount){const def=get(value),part=tokenParts(value);if(!def?.resourceField)return 0;const arr=Array.isArray(state?.[def.resourceField])?state[def.resourceField]:[],idx=part.index==null?0:part.index;if(idx<0||idx>=arr.length)return 0;const used=Math.min(Math.max(0,Number(amount)||0),Math.max(0,Number(arr[idx])||0));arr[idx]-=used;if(arr[idx]<=0)arr.splice(idx,1);return used;}
  const isDiscardable=value=>get(value)?.discardable===true;
  const isTreatment=value=>get(value)?.category==='treatment';
  function iconSource(value,options={}){
    const def=get(value);if(!def)return '';
    if(options.detail&&def.detailStatusIcon)return options.statusAssets?.[def.detailStatusIcon]||'';
    if(def.ammoVisualKey){const src=window.ZERO_CASE_AMMO_VISUAL_ASSETS?.[def.ammoVisualKey];if(src)return src;}
    if(def.preferredWeaponAsset){const [weapon,key]=def.preferredWeaponAsset.split('.');const src=options.weaponAssets?.[weapon]?.[key];if(src)return src;}
    if(def.weaponId){const src=window.ZERO_CASE_WEAPON_VISUAL_ASSETS?.[def.weaponId];if(src)return src;}
    return options.itemAssets?.[def.assetKey]||'';
  }
  function lootItem(value,countValue,overrides={}){
    const def=get(value);if(!def)return null;
    let name=def.name,description=def.description||'';
    if(def.ammoPool){const weapon=window.ZERO_CASE_WEAPON_REGISTRY?.get?.(def.ammoPool==='pistol'?'beretta92f':'remington870');name=weapon?.ammo?.label||name;description=weapon?.ammo?.description||description;}
    return Object.assign({type:def.id,name,icon:'',count:Number(countValue)||0,desc:description},overrides);
  }
  function generateCombatLoot(enemy,enemyProfile,random=Math.random){
    const profile=enemyProfile||'infected',loot=[],roll=random(),firearm=window.ZERO_CASE_WEAPON_REGISTRY?.resolve?.(enemy?.weapon);
    if(profile==='human'||enemy?.faction==='human'||enemy?.weapon){
      if(firearm?.id==='remington870')loot.push(lootItem('shell',3));
      else if(firearm?.id==='beretta92f')loot.push(lootItem('ammo9',5));
      else if(random()<.7)loot.push(lootItem('med',1,{name:'醫療物資',desc:'從武裝搶匪身上找到的醫療物資。'}));
      if(random()<.18)loot.push(lootItem('ammo9',3,{name:'9×19mm 彈藥',desc:'散落的 9×19mm 彈藥。'}));
      return loot;
    }
    if(profile==='experiment'){
      loot.push(lootItem('shell',random()<.5?2:3,{name:'12號霰彈',desc:'雷明頓 870 使用的霰彈。'}));
      if(random()<.08)loot.push(lootItem('traumaKit',1,{desc:'稀有的完整創傷處置用品，可將生命值恢復至最大值。'}));
    }else{
      if(roll<.45)loot.push(lootItem('med',1,{desc:'恢復 45 點生命值。'}));
      if(random()<.12)loot.push(lootItem('painkiller',1,{desc:'可暫時壓制重傷負面效果 3 回合。'}));
    }
    return loot.filter(Boolean);
  }
  window.ZERO_CASE_ITEM_REGISTRY=Object.freeze({
    version:'5.12.1',owner:'js/items/item-registry.js',definitions,get,canonicalId,inventoryIds,inventoryTokens,stackCount,resourceRemaining,addResource,consumeResource,coreInventoryIds,treatmentIds,stateKey,count,counts,add,decrement,detail,isDiscardable,isTreatment,iconSource,lootItem,generateCombatLoot
  });
  window.ZERO_CASE_ITEMS=definitions;
})();
