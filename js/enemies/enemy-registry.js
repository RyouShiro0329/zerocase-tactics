/* ZeroCase v5.3.221 — canonical enemy registry. */
(function(){
  'use strict';
  const DEFINITIONS={
  infected:{name:"感染者",image:'assets/enemies/infected/infected_male-transparent.png',imageVariants:['assets/enemies/infected/infected_male-transparent.png','assets/enemies/infected/infected_female-transparent.png'],hp:100,maxHp:100,intent:"獵食逼近",threat:"威脅：中",behavior:"近戰／逼近",desc:"受未知病原感染後失去理智的感染者。沒有特殊能力，會持續逼近並以近戰攻擊獵物。",encounterLore:"曾經也是這座城市裡的普通人。現在只剩下飢餓與本能",faction:"infected",damageMin:20,damageMax:30,trait:"無特殊能力"},
  feral:{name:"獵食者",image:'assets/enemies/feral/predator-transparent.png',hp:80,maxHp:80,intent:"高速獵殺",threat:"威脅：極高",behavior:"近戰／雙重行動／翻越障礙",desc:"高度異變的四足獵食型感染者。能在極短時間內連續行動，並直接翻越阻擋追擊路線的障礙。",encounterLore:"沒人知道牠們是從哪一批感染者開始學會四足奔跑的",faction:"infected",damageMin:40,damageMax:50,trait:"獵殺：每回合行動 2 次；可翻越障礙物"},
  experiment:{name:"巨噬者",image:"assets/enemies/experiment/breacher-transparent.png",hp:500,maxHp:500,intent:"重型壓迫",threat:"威脅：極高",behavior:"近戰／二格重擊／硬化組織",desc:"重型異變感染者。巨大的異變手臂能在兩格距離內發動震盪重擊，三層硬化護甲可削弱受到的傷害。",encounterLore:"感染把血肉一層層堆上它的身體，直到再也看不出原本的人形",faction:"experiment",damageMin:50,damageMax:60,trait:"硬化護甲：前 3 次有效傷害降低 30%；震盪重擊：命中後下一回合 AP -1"},
  harvester:{name:"收割者",image:"assets/enemies/harvester/harvester-transparent.png",hp:150,maxHp:150,intent:"遠程致殘",threat:"威脅：高",behavior:"遠程／3 格／嗜血",desc:"以異常延伸的肢體在中距離撕裂目標。命中必定造成隨機部位重傷；玩家帶有任意負面狀態時，每回合可行動兩次。",encounterLore:"倖存者替它取了這個名字。至於原因，很少有人活著說出口。",faction:"infected",damageMin:25,damageMax:35,trait:"致殘：命中必定重傷；嗜血：玩家有負面狀態時雙動"},
  incubator:{name:"孵化者",image:"assets/enemies/incubator/incubator-transparent.png",hp:50,maxHp:50,intent:"遠程腐殖支援",threat:"威脅：支援",behavior:"鎖定／延遲擴散",desc:"先鎖定目標位置並顯示警戒，下一次行動才投擲、落地並觸發腐殖擴散；投出後不因施放者死亡而取消。",encounterLore:"它的身體早已不像一個個體，更像某種正在孕育東西的巢穴",faction:"infected",damageMin:10,damageMax:20,trait:"腐殖擴散：造成傷害後 35% 機率造成軀幹重傷"},
  knife:{name:"割喉者",weapon:"knife",weaponLabel:"獵刀／生存刀",image:"assets/enemies/knife/throatcutter-transparent.png",hp:80,maxHp:80,intent:"伏擊／貼身",threat:"威脅：高",behavior:"近身／流血處決",desc:"持獵刀的武裝劫匪。第一刀撕開傷口，對已有異常狀態的目標會造成雙倍傷害。",encounterLore:"他早已忘了第一次割開別人喉嚨時，是為了活命，還是為了享受",faction:"human",damageMin:30,damageMax:40,trait:"撕裂：命中必定流血；攻擊前已有任意異常狀態時直接傷害 ×2"},
  pistol:{name:"快槍手",weapon:"sw_model10",weaponLabel:"史密斯威森 Model 10 左輪手槍",image:"assets/enemies/pistol/quickdraw-transparent.png",hp:50,maxHp:50,intent:"尋找射界",threat:"威脅：中高",behavior:"遠程／6 發左輪／快槍",desc:"持 Model 10 左輪的快槍手。近距離可連射兩發，打空後需花一回合裝填。",encounterLore:"秩序消失以後，他發現拔槍比講道理有用得多",faction:"human",damageMin:30,damageMax:40,trait:"快槍：1～3 格一次連射 2 發，第二發命中率 -15%；AI 可依彈量決定是否連射"},
  shotgun:{name:"索命客",weapon:"hr_topper88",weaponLabel:"H&R Topper Model 88 單管霰彈槍",image:"assets/enemies/shotgun/collector-v5.10.0-transparent.png",hp:90,maxHp:90,intent:"近距離重創",threat:"威脅：高",behavior:"遠程／8 彈頭／單發",desc:"持單管霰彈槍的索命客。每次射擊後需花一回合裝填，命中可能造成手部或腳部重傷。",encounterLore:"欠他的東西，他總會親自上門討回來。末日並沒有改變這個習慣",faction:"human",damageMin:12,damageMax:18,trait:"致殘：成功造成傷害時 25% 機率造成手部或腳部重傷"},
  owlchief:{name:"梟首",weapon:"beretta92f",weaponLabel:"貝瑞塔 92F",image:"assets/enemies/boss/owlchief-v5.10.0-transparent.png",hp:250,maxHp:250,rank:"boss",intent:"通報／組織圍攻",threat:"威脅：首領",behavior:"全圖號令／雙發／一次增援",desc:"發現玩家後以對講機通報全地圖劫匪，組織火力與側翼。每次射擊兩發，登場時召來三名劫匪。",encounterLore:"他不必親手殺死每個人，只需要讓所有槍口指向同一個方向",faction:"human",damageMin:20,damageMax:25,trait:"號令：發現後全圖通報；快速射擊：每次兩發；增援：登場一次三名"},
  arsonist:{name:"縱火客",weapon:"knife",weaponLabel:"燃燒瓶／小刀",image:"assets/enemies/arsonist/arsonist-v5.10.0-transparent.png",hp:70,maxHp:70,intent:"封路／保持距離",threat:"威脅：區域控制",behavior:"預告／跨障礙投擲／單格火焰",desc:"預告固定落點後，下一次行動拋出燃燒瓶；可跨越障礙物，落地先留下單格火焰，下輪蔓延成上下左右十字並維持一輪後一起熄滅；踏入與完整輪結算各造成15傷害，亦會灼傷同伴。",encounterLore:"她把最後一口酒留給了火焰",faction:"human",damageMin:15,damageMax:25,trait:"燃燒瓶：落地15～25傷害；地火踏入及完整輪各15傷害，次輪十字蔓延，友傷、重疊不疊加"},
  oldhunter:{name:"老獵人",weapon:"win_model70",weaponLabel:"溫徹斯特 Model 70 栓動步槍",image:"assets/enemies/oldhunter/old_hunter-transparent.png",hp:50,maxHp:50,intent:"保持遠距離",threat:"威脅：高",behavior:"遠程／單發／快速裝填",desc:"老練的獵槍手。遠距離命中率更高，射擊後有機率立即完成下一發裝填。",encounterLore:"他曾經獵殺動物。如今，獵物換成了人",faction:"human",damageMin:50,damageMax:60,trait:"快速裝填：射擊後 35% 機率立即完成裝填"}
};

  const COMBAT_PROFILES={
    infected:{family:'infected',hitPollution:1,perception:{visionRange:4,hearingMultiplier:1.35,searchTurns:2,searchRadius:4,agitationRange:4},meleeStyle:'claw',infectionCarrier:false,fallbackMeleeDamage:{min:20,max:30},loot:'infected'},
    feral:{family:'infected',hitPollution:1,perception:{visionRange:6,hearingMultiplier:1.50,searchTurns:2,searchRadius:4,agitationRange:5},meleeStyle:'claw',infectionCarrier:true,actionsPerTurn:2,vaultObstacles:true,gridClass:'predatorUnit',fallbackMeleeDamage:{min:40,max:50},loot:'infected'},
    experiment:{family:'infected',hitPollution:1,perception:{visionRange:4,hearingMultiplier:1.20,searchTurns:2,searchRadius:4,agitationRange:3},meleeStyle:'claw',infectionCarrier:false,meleeRange:2,armor:{charges:3,damageMultiplier:.70},onMeleeHitApPenalty:1,gridClass:'breacherUnit',fallbackMeleeDamage:{min:50,max:60},loot:'experiment'},
    harvester:{family:'infected',hitPollution:1,perception:{visionRange:6,hearingMultiplier:1.40,searchTurns:2,searchRadius:4,agitationRange:4},meleeStyle:'claw',infectionCarrier:false,rangedRange:3,guaranteedInjury:true,bloodFrenzy:true,gridClass:'harvesterUnit',fallbackMeleeDamage:{min:25,max:35},loot:'infected'},
    incubator:{family:'infected',hitPollution:1,perception:{visionRange:7,hearingMultiplier:1.50,searchTurns:2,searchRadius:4,agitationRange:5},infectionCarrier:false,artillery:{range:5,radius:1,debuffChance:.35,pollution:5},gridClass:'incubatorUnit',fallbackMeleeDamage:{min:10,max:20},loot:'infected'},
    knife:{family:'human',perception:{visionRange:6,hearingMultiplier:1.0,searchTurns:3,searchRadius:6,communicationRange:7},meleeStyle:'knife',infectionCarrier:false,onMeleeHit:{bleedingChance:1,bleedingTurns:5},doubleDamageVsNegativeStatus:true,tactics:{role:'ambusher',preferredMin:1,preferredMax:1,coverWeight:2,highGroundWeight:1,searchDepth:5,ambushMin:2,ambushMax:4,ambushCornerWeight:18,ambushHiddenWeight:24},loot:'human'},
    pistol:{family:'human',perception:{visionRange:8,hearingMultiplier:1.0,searchTurns:3,searchRadius:6,communicationRange:7},meleeStyle:'knife',infectionCarrier:false,quickDraw:{maxDistance:3,secondShotPenalty:.15},tactics:{role:'ranged',preferredMin:4,preferredMax:5,coverWeight:6,highGroundWeight:10,searchDepth:4,reloadCoverWeight:9,reloadDistanceWeight:2,crossfireWeight:8},loot:'human'},
    shotgun:{family:'human',perception:{visionRange:7,hearingMultiplier:1.0,searchTurns:3,searchRadius:6,communicationRange:7},meleeStyle:'knife',infectionCarrier:false,injuryChance:.25,tactics:{role:'ranged',preferredMin:2,preferredMax:4,coverWeight:5,highGroundWeight:3,searchDepth:4,reloadCoverWeight:10,reloadDistanceWeight:2,crossfireWeight:7},loot:'human'},
    owlchief:{family:'human',perception:{visionRange:6,hearingMultiplier:1,searchTurns:3,searchRadius:6,communicationRange:7},globalRadio:true,shotsPerAttack:2,reinforcements:3,meleeStyle:'knife',infectionCarrier:false,tactics:{role:'ranged',preferredMin:3,preferredMax:5,coverWeight:6,highGroundWeight:8,searchDepth:4,reloadCoverWeight:9,reloadDistanceWeight:2,crossfireWeight:8},loot:'human'},
    arsonist:{family:'human',perception:{visionRange:7,hearingMultiplier:1,searchTurns:3,searchRadius:6,communicationRange:7},meleeStyle:'knife',infectionCarrier:false,molotov:{range:5,radius:0,turns:2,tickDamage:15,crossObstacles:true},fallbackMeleeDamage:{min:15,max:25},loot:'human'},
    oldhunter:{family:'human',perception:{visionRange:10,confirmRange:7,hearingMultiplier:1.10,searchTurns:3,searchRadius:6,communicationRange:7},meleeStyle:'knife',infectionCarrier:false,quickReloadChance:.35,tactics:{role:'ranged',preferredMin:5,preferredMax:7,coverWeight:6,highGroundWeight:9,searchDepth:5,reloadCoverWeight:10,reloadDistanceWeight:2,crossfireWeight:7},loot:'human'}
  };
  const SPAWN_POOLS={zombie:['infected','feral','experiment','harvester','incubator'],human:['knife','pistol','shotgun','oldhunter','arsonist','owlchief']};
  const LEGACY_SQUAD_PATTERNS={
    corridor:['infected','feral','knife','pistol','experiment','infected','knife','pistol','feral','shotgun'],
    cross:['pistol','infected','knife','experiment','shotgun','feral','pistol','infected','knife','experiment'],
    L:['knife','infected','pistol','feral','experiment','knife','infected','shotgun','pistol','feral'],
    ambush:['knife','infected','feral','pistol','shotgun','experiment','knife','infected','pistol','feral'],
    sneak:['infected','feral','knife','infected','pistol','experiment','knife','shotgun','infected','pistol'],
    encounter:['infected','knife','pistol','feral','experiment','infected','knife','pistol','shotgun','feral']
  };
  const deepFreeze=value=>{if(value&&typeof value==='object'&&!Object.isFrozen(value)){Object.values(value).forEach(deepFreeze);Object.freeze(value);}return value;};
  const freezeRecord=source=>Object.freeze(Object.fromEntries(Object.entries(source).map(([key,value])=>[key,deepFreeze(value)])));
  const definitions=freezeRecord(DEFINITIONS);
  const profiles=freezeRecord(COMBAT_PROFILES);
  const spawnPools=Object.freeze({zombie:Object.freeze(SPAWN_POOLS.zombie.slice()),human:Object.freeze(SPAWN_POOLS.human.slice())});
  const idOf=value=>String(value&&typeof value==='object'?(value.type||value.id||''):value||'').trim().toLowerCase();
  const get=value=>definitions[idOf(value)]||null;
  const defaultProfile=deepFreeze({family:'unknown',meleeStyle:'knife',infectionCarrier:false,fallbackMeleeDamage:{min:15,max:25},loot:'infected'});
  const profile=value=>profiles[idOf(value)]||defaultProfile;
  function create(value,slot){
    const requested=idOf(value)||'infected';
    const base=definitions[requested]||definitions.infected;
    const enemy=JSON.parse(JSON.stringify(base));
    const combat=profiles[requested]||profiles.infected;
    enemy.type=requested;
    enemy.slot=slot;
    enemy.maxHp=Number(base.maxHp||base.hp||100);
    enemy.hp=enemy.maxHp;
    if(Array.isArray(base.imageVariants)&&base.imageVariants.length){enemy.image=base.imageVariants[Math.floor(Math.random()*base.imageVariants.length)]||base.imageVariants[0];}
    enemy.damageMin=Number(base.damageMin||12);
    enemy.damageMax=Number(base.damageMax||20);
    enemy.faction=requested==='experiment'?'experiment':enemy.faction;
    enemy.armorCharges=Number(combat.armor?.charges||0);
    enemy.reloading=false;
    const firearm=window.ZERO_CASE_WEAPON_REGISTRY?.resolve?.(enemy.weapon);
    if(firearm){enemy.enemyAmmo=firearm.enemy.magCapacity;enemy.enemyMagCapacity=firearm.enemy.magCapacity;}
    else {enemy.enemyAmmo=Infinity;enemy.enemyMagCapacity=0;}
    return enemy;
  }
  function rollDamage(enemy,randomValue=Math.random()){
    const min=Number(enemy?.damageMin||12),max=Number(enemy?.damageMax||min);
    return min+Math.floor(Number(randomValue)*(Math.max(0,max-min)+1));
  }
  function isInfected(value){
    const faction=String(value?.faction||'').toLowerCase(),type=idOf(value);
    return faction==='infected'||faction==='experiment'||faction==='zombie'||type==='infected'||type==='feral'||type==='experiment'||type==='harvester'||type==='incubator';
  }
  function canInfect(value){
    const type=idOf(value);
    if(profiles[type])return profiles[type].infectionCarrier===true;
    const faction=String(value?.faction||'').toLowerCase();
    return faction==='zombie'||type==='zombie';
  }
  const chooseSquadFaction=randomValue=>Number(randomValue)<.75?'zombie':'human';
  const squadPool=faction=>(spawnPools[faction]||spawnPools.zombie).slice();
  function squadKeys(faction,count,randomValue=0){
    const pool=squadPool(faction),offset=Math.floor(Math.max(0,Math.min(.999999999,Number(randomValue)||0))*pool.length);
    let bossChosen=false;return Array.from({length:Math.max(0,Number(count)||0)},(_,index)=>{const key=pool[(index+offset)%pool.length];if(key!=='owlchief')return key;if(!bossChosen){bossChosen=true;return key;}return 'pistol';});
  }
  function legacySquadKeys(count,mode,type){
    const key=type==='corridor'||type==='cross'||type==='L'?type:(mode==='ambush'||mode==='sneak'?mode:'encounter');
    return LEGACY_SQUAD_PATTERNS[key].slice(0,Math.max(0,Number(count)||0));
  }
  function reinforce(state,boss,random=Math.random){
    const count=Number(profile(boss).reinforcements||0),map=state?.combatMap;if(!count||!map||boss?._reinforcementsSpawned||Number(boss?.hp)<=0)return [];
    boss._reinforcementsSpawned=true;
    const rows=Math.max(1,Number(map.rows)||6),cols=Math.max(1,Number(map.cols)||6),total=rows*cols,center=Number(boss.slot),r=Math.floor((center-1)/cols),c=(center-1)%cols;
    if(!Number.isInteger(center)||center<1||center>total)return [];
    const blocked=(set,n)=>set?.has?.(n)||Array.isArray(set)&&set.includes(n),used=new Set([Number(state.playerSlot),...(state.enemies||[]).filter(e=>Number(e.hp)>0).map(e=>Number(e.slot))]),pool=spawnPools.human.filter(key=>key!=='owlchief'),added=[];
    for(let ring=1;ring<Math.max(rows,cols)&&added.length<count;ring++){
      const slots=[];for(let rr=Math.max(0,r-ring);rr<=Math.min(rows-1,r+ring);rr++)for(let cc=Math.max(0,c-ring);cc<=Math.min(cols-1,c+ring);cc++){const n=rr*cols+cc+1;if(Math.max(Math.abs(rr-r),Math.abs(cc-c))===ring&&!used.has(n)&&!blocked(map.walls,n)&&!blocked(map.cover,n))slots.push(n);}
      while(slots.length&&added.length<count){const index=Math.min(slots.length-1,Math.floor(Math.max(0,Math.min(.999999,Number(random())||0))*slots.length)),slot=slots.splice(index,1)[0],key=pool[Math.min(pool.length-1,Math.floor(Math.max(0,Math.min(.999999,Number(random())||0))*pool.length))],e=create(key,slot);used.add(slot);added.push(e);state.enemies.push(e);}
    }
    return added;
  }
  function snapshotRaider(e){if(!['owlchief','arsonist'].includes(idOf(e)))return {};return {enemyAmmo:Number.isFinite(e.enemyAmmo)?e.enemyAmmo:null,reloading:e.reloading===true,_reinforcementsSpawned:e._reinforcementsSpawned===true,_molotovTargetSlot:Number.isInteger(e._molotovTargetSlot)?e._molotovTargetSlot:null,_lastKnownPlayerSlot:Number(e._lastKnownPlayerSlot)||0,_lastKnownSource:String(e._lastKnownSource||'')};}
  function restoreRaider(e,old){if(!['owlchief','arsonist'].includes(idOf(e)))return e;if(Number.isFinite(old.hp))e.hp=Math.max(0,Math.min(e.maxHp,old.hp));if(Number.isFinite(old.enemyAmmo))e.enemyAmmo=Math.max(0,Math.min(e.enemyMagCapacity,old.enemyAmmo));e.reloading=old.reloading===true;e._reinforcementsSpawned=old._reinforcementsSpawned===true;e._molotovTargetSlot=Number.isInteger(old._molotovTargetSlot)?old._molotovTargetSlot:null;e._lastKnownPlayerSlot=Number(old._lastKnownPlayerSlot)||0;e._lastKnownSource=String(old._lastKnownSource||'');return e;}
  const legacyEncounterKey=randomValue=>Number(randomValue)<.58?'infected':Number(randomValue)<.82?'robber':'experiment';
  const isLegacyRobber=value=>idOf(value)==='robber';
  window.ZERO_CASE_ENEMY_REGISTRY=Object.freeze({
    version:'5.12.1',owner:'js/enemies/enemy-registry.js',definitions,profiles,spawnPools,get,profile,create,rollDamage,isInfected,canInfect,chooseSquadFaction,squadPool,squadKeys,legacySquadKeys,legacyEncounterKey,isLegacyRobber,reinforce,snapshotRaider,restoreRaider
  });
  window.ZERO_CASE_ENEMIES=definitions;
})();
