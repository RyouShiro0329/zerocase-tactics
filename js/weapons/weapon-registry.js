(function(){
  'use strict';
  if(window.ZERO_CASE_WEAPON_REGISTRY)return;

  const definitions={
    beretta92f:{
      id:'beretta92f',name:'貝瑞塔 92F',type:'pistol',aliases:['pistol','貝瑞塔 92F','貝瑞塔92F','9mm 手槍','9mm手槍','手槍'],
      ammo:{key:'pistol',label:'9×19mm 彈藥',description:'貝瑞塔 92F 與 HK MP5 共用的 9×19mm 彈藥。',reserveLabel:'備用彈藥',capacity:15,reloadMode:'magazine',reloadAmount:15,poolDefault:{ammo:15,reserve:15,spareMagazines:1,magCapacity:15}},
      combat:{range:5,noise:13,pellets:1,playerDamage:{min:30,max:40},projectileMs:650,playerHearingRange:20},
      enemy:{magCapacity:15,reloadAmount:15},assetKey:'pistol',sfx:'pistol'
    },
    mp5:{
      id:'mp5',name:'HK MP5 衝鋒槍',type:'smg',aliases:['mp5','HK MP5','HK MP5 衝鋒槍','MP5 衝鋒槍','衝鋒槍'],
      ammo:{key:'mp5',reserveKey:'pistol',label:'9×19mm 彈藥',description:'貝瑞塔 92F 與 HK MP5 共用的 9×19mm 彈藥。',reserveLabel:'備用彈藥',capacity:30,reloadMode:'magazine',reloadAmount:30,poolDefault:{ammo:0,reserve:0,spareMagazines:0,magCapacity:30}},
      combat:{range:6,noise:15,fireMode:'burst5',burstSize:5,playerDamage:{min:29,max:41},playerHitChance:{1:.95,2:.88,3:.78,4:.65,5:.50,6:.35,default:.35},projectileMs:650,burstIntervalMs:95,playerHearingRange:20},
      enemy:{magCapacity:30,reloadAmount:30},assetKey:'mp5',sfx:'mp5'
    },
    fal:{
      id:'fal',name:'FN FAL 戰鬥步槍',type:'battle-rifle',aliases:['fal','FN FAL','FN FAL 戰鬥步槍','FAL 戰鬥步槍','戰鬥步槍'],
      ammo:{key:'fal',label:'7.62×51mm NATO 彈藥',description:'FN FAL 戰鬥步槍使用的 7.62×51mm NATO 全威力步槍彈。',reserveLabel:'備用彈藥',capacity:20,reloadMode:'magazine',reloadAmount:20,poolDefault:{ammo:0,reserve:0,spareMagazines:0,magCapacity:20}},
      combat:{range:8,noise:17,fireMode:'burst3',burstSize:3,playerDamage:{min:58,max:72},playerHitChance:{1:.90,2:.88,3:.84,4:.82,5:.76,6:.64,7:.52,8:.42,default:.42},projectileMs:650,burstIntervalMs:350,playerHearingRange:28},
      enemy:{magCapacity:20,reloadAmount:20},assetKey:'fal',sfx:'fal'
    },
    sw_model500:{
      id:'sw_model500',name:'S&W Model 500',type:'large-caliber-revolver',aliases:['sw_model500','S&W Model 500','Model 500'],
      ammo:{key:'model500',label:'.500 S&W Magnum',description:'Tier 2 大口徑手槍彈藥。',reserveLabel:'備用彈藥',capacity:5,reloadMode:'magazine',reloadAmount:5,poolDefault:{ammo:0,reserve:0,spareMagazines:0,magCapacity:5}},
      combat:{range:5,noise:17,fireMode:'single',requiresAim:false,aimCost:1,penetrationTargets:2,playerDamage:{min:98,max:132},playerHitChance:{1:.95,2:.90,3:.82,4:.70,5:.55,default:.55},projectileMs:650,playerHearingRange:25},
      enemy:{magCapacity:5,reloadAmount:5},assetKey:'sw_model500',sfx:'model500'
    },
    remington870:{
      id:'remington870',name:'雷明頓 870',type:'shotgun',aliases:['shotgun','雷明頓 870','雷明頓870','Remington 870','Remington870','霰彈槍'],
      caliber:'12號霰彈',capacity:8,loaded:8,spareShells:16,fireMode:'pump',spread:'single',
      ammo:{key:'shotgun',label:'12號霰彈',description:'雷明頓 870 使用的 12號霰彈。',reserveLabel:'備用霰彈',capacity:8,reloadMode:'single',reloadAmount:1,poolDefault:{ammo:0,reserve:0,spareMagazines:0,magCapacity:8}},
      combat:{range:4,noise:17,pellets:8,playerDamage:{min:19,max:35},playerHitChance:{1:.92,2:.78,3:.62,default:.45},enemyHitChance:{1:.92,2:.78,3:.62,5:.52,default:.40},fallbackEnemyHitChance:{1:.92,2:.78,3:.62,default:.45},projectileMs:790,playerHearingRange:25},
      enemy:{magCapacity:1,reloadAmount:1},assetKey:'remington870',sfx:'shotgun'
    },
    sw_model10:{
      id:'sw_model10',name:'史密斯威森 Model 10 左輪手槍',type:'pistol',aliases:['sw_model10','S&W Model 10','史密斯威森 Model 10 左輪手槍'],
      ammo:{key:'enemy_model10',label:'Model 10 彈藥',description:'敵方 Model 10 使用的左輪彈藥。',reserveLabel:'',capacity:6,reloadMode:'magazine',reloadAmount:6,poolDefault:{ammo:0,reserve:0,spareMagazines:0,magCapacity:6}},
      combat:{range:5,noise:13,pellets:1,enemyHitChance:{1:.80,2:.75,3:.70,4:.65,5:.55,default:.55},projectileMs:650,playerHearingRange:20},
      enemy:{magCapacity:6,reloadAmount:6},assetKey:'pistol',sfx:'pistol',enemyOnly:true
    },
    hr_topper88:{
      id:'hr_topper88',name:'H&R Topper Model 88 單管霰彈槍',type:'shotgun',aliases:['hr_topper88','H&R Topper Model 88','H&R Topper Model 88 單管霰彈槍'],
      ammo:{key:'enemy_topper88',label:'12號霰彈',description:'敵方單管霰彈槍使用的彈藥。',reserveLabel:'',capacity:1,reloadMode:'single',reloadAmount:1,poolDefault:{ammo:0,reserve:0,spareMagazines:0,magCapacity:1}},
      combat:{range:4,noise:17,pellets:8,enemyHitChance:{1:.85,2:.70,3:.65,4:.60,default:.60},projectileMs:790,playerHearingRange:25},
      enemy:{magCapacity:1,reloadAmount:1},assetKey:'remington870',sfx:'shotgun',enemyOnly:true
    },
    win_model70:{
      id:'win_model70',name:'Model 70',type:'rifle',aliases:['win_model70','Model 70','Winchester Model 70','溫徹斯特 Model 70 栓動步槍'],
      ammo:{key:'model70',label:'.308 Winchester',description:'溫徹斯特 Model 70 使用的 .308 Winchester 精準步槍彈。',reserveLabel:'備用彈藥',capacity:5,reloadMode:'single',reloadAmount:1,poolDefault:{ammo:0,reserve:0,spareMagazines:0,magCapacity:5}},
      combat:{range:7,playerRange:8,noise:17,fireMode:'single',requiresAim:true,aimCost:1,armorPiercing:true,playerDamage:{min:150,max:250},playerHitChance:{1:.40,2:.50,3:.60,4:.70,5:.80,6:.85,7:.90,8:.85,default:.85},enemyHitChance:{1:.50,2:.55,3:.60,4:.65,5:.70,6:.75,7:.80,default:.80},projectileMs:620,playerHearingRange:30},
      enemy:{magCapacity:5,reloadAmount:5},assetKey:'win_model70',sfx:'oldHunter'
    }
  };
  const normalized=value=>String(value==null?'':value).trim().toLowerCase().replace(/\s+/g,'');
  const aliasIndex={};
  Object.values(definitions).forEach(def=>{
    def.aliases.concat([def.id,def.name]).forEach(alias=>{aliasIndex[normalized(alias)]=def.id;});
  });
  function get(id){return definitions[String(id||'')]||null;}
  function resolve(value){return get(aliasIndex[normalized(value)]||'');}
  function is(value,id){const def=resolve(value);return !!def&&def.id===id;}
  function ammoKey(value){return resolve(value)?.ammo?.key||null;}
  function reserveAmmoKey(value){const def=resolve(value)||Object.values(definitions).find(item=>item.ammo.key===value);return def?.ammo?.reserveKey||def?.ammo?.key||null;}
  function playerAmmoPoolKeys(){return [...new Set(Object.values(definitions).filter(def=>!def.enemyOnly).map(def=>def.ammo.key))];}
  function range(value){return Number(resolve(value)?.combat?.range||0);}
  function ammoPoolDefault(value){
    const def=resolve(value)||Object.values(definitions).find(item=>item.ammo.key===value);
    return def?Object.assign({},def.ammo.poolDefault):null;
  }
  function hitChance(value,distance,side,state){
    const key=side==='enemy'?'enemyHitChance':side==='fallbackEnemy'?'fallbackEnemyHitChance':'playerHitChance';
    const firearm=resolve(value),table=firearm?.combat?.[key];
    const aimed=side==='player'&&firearm&&state?.aimedWeapon===firearm.id&&resolve(state?.equipment?.firearm)?.id===firearm.id;
    const penalty=side==='player'?Number(window.ZERO_CASE_STATUS?.rangedAccuracyPenalty?.()||0):0;
    const adjusted=value=>Math.max(.05,Math.min(.95,Number(value)-penalty));
    if(!table)return adjusted(aimed?.95:1);
    const d=Math.max(0,Number(distance)||0),keys=Object.keys(table).filter(key=>key!=='default').map(Number).sort((a,b)=>a-b);
    for(const key of keys)if(d<=key)return adjusted(aimed?Math.min(.95,Number(table[key])+.05):Number(table[key]));
    return adjusted(aimed?Math.min(.95,Number(table.default)+.05):Number(table.default));
  }
  function equipmentChoices(character,owned){
    if(owned&&typeof owned==='object')return [...(owned.beretta92f?['貝瑞塔 92F']:[]),...(owned.mp5?['HK MP5 衝鋒槍']:[]),...(owned.fal?['FN FAL 戰鬥步槍']:[]),...(owned.sw_model500?['S&W Model 500']:[]),...(owned.win_model70?['Model 70']:[]),...(owned.remington870?['雷明頓 870']:[]),'無'];
    return character==='liao'?['9mm 手槍','貝瑞塔 92F','雷明頓 870','無']:['貝瑞塔 92F','雷明頓 870','無'];
  }
  function deepFreeze(value){
    if(!value||typeof value!=='object'||Object.isFrozen(value))return value;
    Object.values(value).forEach(deepFreeze);return Object.freeze(value);
  }
  deepFreeze(definitions);
  const registry=Object.freeze({
    version:'5.12.1',definitions,get,resolve,is,ammoKey,reserveAmmoKey,playerAmmoPoolKeys,range,ammoPoolDefault,hitChance,equipmentChoices
  });
  window.ZERO_CASE_WEAPON_REGISTRY=registry;
  // Compatibility view for existing asset and renderer modules. The registry remains the only owner.
  window.ZERO_CASE_WEAPONS=definitions;
})();
