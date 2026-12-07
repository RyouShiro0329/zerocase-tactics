/* ZERO CASE STATUS SYSTEM v1 — persistent survivor conditions */
(function(){
  'use strict';
  const medicalIcon=(key)=>{
    const assets=window.ZERO_CASE_ITEM_ASSETS;
    return assets&&assets[key] ? assets[key] : 'assets/medical/'+key+'.png';
  };
  // 狀態圖示正式 runtime 由 HTTP 載入外部 PNG；原始素材位元組保留。
  // 原始 PNG 仍保留於 assets/status/，此 registry 是唯一 runtime 圖示來源。
  const STATUS_ASSETS={
    bleeding:'assets/status/bleeding.png',
    handInjury:'assets/status/hand-injury-v5.9.8.png',
    headInjury:'assets/status/head-injury.png',
    torsoInjury:'assets/status/torso-injury.png',
    footInjury:'assets/status/foot-injury-v5.9.8.png',
    infection:'assets/status/infection.png',
    aim:'assets/status/aim-v5.9.11.png'
  };
  window.ZERO_CASE_STATUS_ASSETS=Object.assign(window.ZERO_CASE_STATUS_ASSETS||{},STATUS_ASSETS);
  const statusIcon=(key,fallback)=>window.ZERO_CASE_STATUS_ASSETS?.[key]||fallback||'';
  const STATUS={
    bleeding:{key:'bleeding',icon:statusIcon('bleeding','assets/status/bleeding.png'),name:'流血',
      desc:'傷口持續出血。', trigger:'',effect:'每層每回合失去 8 HP，最多 5 層。',treatment:'繃帶止血。'},
    handInjury:{key:'handInjury',icon:statusIcon('handInjury','assets/status/hand-injury-v5.9.8.png'),name:'手部重傷',
      desc:'手部受到嚴重傷害。', trigger:'',effect:'武器與精密操作多消耗 1 行動值。',treatment:'夾板治療；止痛藥暫時緩解。'},
    footInjury:{key:'footInjury',icon:statusIcon('footInjury','assets/status/foot-injury-v5.9.8.png'),name:'腳部重傷',
      desc:'下肢受到嚴重傷害。', trigger:'',effect:'移動多消耗 1 行動值。',treatment:'夾板治療；止痛藥暫時緩解。'},
    torsoInjury:{key:'torsoInjury',icon:statusIcon('torsoInjury','assets/status/torso-injury.png'),name:'軀幹重傷',
      desc:'軀幹受到嚴重創傷。',trigger:'',effect:'造成流血。',treatment:'繃帶止血。'},
    headInjury:{key:'headInjury',icon:statusIcon('headInjury','assets/status/head-injury.png'),name:'頭部重傷',
      desc:'頭部受到嚴重衝擊，出現腦震盪。',trigger:'',effect:'視野 -2，遠程命中率 -15 個百分點；持續 3 回合。',treatment:'回合結束後逐漸恢復。'},
    infection:{key:'infection',icon:statusIcon('infection','assets/status/infection.png'),name:'污染值',
      desc:'體內累積的污染程度。', trigger:'',effect:'污染累積至 100 時死亡。',treatment:'抗生素降低 30；回到安全屋歸零。'}
  };
  const STATUS_ORDER=['bleeding','handInjury','footInjury','torsoInjury','headInjury','infection'];
  const defaults={bleeding:0,bleedingStacks:0,handInjury:false,footInjury:false,torsoInjury:false,headInjury:false,headInjuryTurns:0,infection:0};
  function getState(){ return window.S || (typeof S!=='undefined' ? S : null); }
  function normalize(state=getState()){
    if(!state)return defaults;
    const old=state.conditions;
    const c=(old&&typeof old==='object'&&!Array.isArray(old))?old:{};
    if(Array.isArray(old)) Object.keys(old).forEach(k=>{if(k in defaults)c[k]=old[k];});
    state.conditions=Object.assign({},defaults,c);
    state.conditions.infection=Math.max(0,Math.min(100,Math.floor(Number(state.conditions.infection)||0)));
    state.conditions.bleeding=Math.max(0,Math.min(5,Math.floor(Number(state.conditions.bleeding)||0)));
    state.conditions.bleedingStacks=state.conditions.bleeding>0?Math.max(1,Math.min(5,Math.floor(Number(state.conditions.bleedingStacks)||1))):0;
    state.conditions.headInjuryTurns=state.conditions.headInjury?Math.max(1,Math.min(3,Math.floor(Number(state.conditions.headInjuryTurns)||3))):0;
    state.bandages=Math.min(99,Math.max(0,Number(state.bandages??2)));
    state.painkillers=Math.min(99,Math.max(0,Number(state.painkillers??0)));state.traumaKits=Math.min(99,Math.max(0,Number(state.traumaKits??0)));state.painkillerTurns=Math.max(0,Math.min(3,Number(state.painkillerTurns)||0));
    state.splints=Math.min(99,Math.max(0,Number(state.splints??1)));
    state.antibiotics=Math.min(99,Math.max(0,Number(state.antibiotics??1)));
    return state.conditions;
  }
  function activeList(){
    const c=normalize(),out=[];
    if(Number(c.bleeding)>0)out.push(STATUS.bleeding);
    if(c.handInjury)out.push(STATUS.handInjury);
    if(c.footInjury)out.push(STATUS.footInjury);
    if(c.torsoInjury)out.push(STATUS.torsoInjury);
    if(c.headInjury)out.push(STATUS.headInjury);
    if(Number(c.infection)>0)out.push(STATUS.infection);
    return out;
  }
  function chanceForAttack(e,attackType){
    const rank=String(e?.rank||e?.tier||e?.rarity||'').toLowerCase();
    if(rank==='boss'||e?.isBoss===true||e?.boss===true)return .35;
    if(rank==='elite'||e?.isElite===true||e?.elite===true)return .25;
    if(attackType==='firearm'||attackType==='gun'||attackType==='shotgun')return .15;
    return .05;
  }
  function zombieOnly(e){
    if(window.ZERO_CASE_ENEMY_REGISTRY?.isInfected)return window.ZERO_CASE_ENEMY_REGISTRY.isInfected(e);
    const f=String(e?.faction||'').toLowerCase(),t=String(e?.type||'').toLowerCase();
    return f==='infected'||f==='zombie'||t==='infected'||t==='feral'||t==='zombie';
  }
  function stackRoman(value){
    const n=Math.max(0,Math.floor(Number(value)||0));
    if(n<=0)return '';
    const table=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
    let left=n,out='';for(const [v,r] of table){while(left>=v){out+=r;left-=v;}}return out;
  }
  function applyBleeding(c=normalize()){
    c.bleedingStacks=Math.min(5,Math.max(0,Number(c.bleedingStacks)||0)+1);
    c.bleeding=5;
    return {turns:c.bleeding,stacks:c.bleedingStacks};
  }
  function applyIncoming(e,attackType,damage){
    const pollution=applyAttackPollution(e,attackType,true);
    const c=normalize();
    if(Number(damage||0)<=0)return {bleeding:false,injury:false,infection:pollution.added>0};
    const result={bleeding:false,injury:false,infection:pollution.added>0};
    if(Math.random()<chanceForAttack(e,attackType)){
      const part=chooseInjuryPart(Math.random(),c);
      if(part){const applied=applyPartInjury(c,part);result.injury=true;result.part=part;if(applied.bleeding)result.bleeding=true;}
    }
    if(typeof window.clog==='function'){
      if(result.bleeding)window.clog('<span class="danger">🩸 你開始流血了。</span>');
      if(result.injury)window.clog('<span class="danger">🦴 你受到重傷。</span>');
    }
    return result;
  }
  const INJURY_PARTS=['torsoInjury','handInjury','footInjury','headInjury'];
  function chooseInjuryPart(randomValue=Math.random(),c=normalize()){
    const roll=Math.max(0,Math.min(.999999,Number(randomValue)||0));
    const weighted=roll<.50?'torsoInjury':roll<.70?'handInjury':roll<.90?'footInjury':'headInjury';
    return weighted;
  }
  function applyPartInjury(c,part){
    const repeated=!!c[part];c[part]=true;let bleeding=null;
    if(part==='torsoInjury')bleeding=applyBleeding(c);
    if(part==='headInjury')c.headInjuryTurns=3;
    return {part,repeated,bleeding};
  }
  function forceRandomInjury(randomValue=Math.random(),sourceLabel='收割者'){
    const c=normalize(),part=chooseInjuryPart(randomValue,c),applied=applyPartInjury(c,part);
    const names={handInjury:'手部',footInjury:'腳部',torsoInjury:'軀幹',headInjury:'頭部'};
    if(typeof window.clog==='function')window.clog('<span class="danger">🦴 '+String(sourceLabel||'攻擊')+'造成'+names[part]+'重傷。</span>');
    return {injury:true,part,repeated:applied.repeated};
  }
  function hasNegativeStatus(){return activeList().length>0;}
  function applyArtilleryDebuff(chance=.35,randomValue=Math.random()){
    const c=normalize();if(Number(randomValue)>=Number(chance))return {applied:false,type:null};
    const applied=applyPartInjury(c,'torsoInjury');
    if(typeof window.clog==='function')window.clog('<span class="danger">🦴 飛散的變異組織造成軀幹重傷，你開始流血。</span>');
    return {applied:true,type:'torsoInjury',repeated:applied.repeated};
  }
  function addPollution(amount,source='污染',state=getState()){
    if(!state||Number(state.hp)<=0)return {added:0,dead:Number(state?.hp)<=0};
    const c=normalize(state),before=c.infection,n=Math.max(0,Math.floor(Number(amount)||0));
    c.infection=Math.min(100,before+n);const added=c.infection-before;
    if(c.infection>=100){state.hp=0;if(typeof window.clog==='function')window.clog('<span class="danger">☣️ 污染值達到 100，你已死亡。</span>');}
    return {added,dead:Number(state.hp)<=0};
  }
  function applyAttackPollution(e,attackType,hit=true){
    if(hit!==true||!zombieOnly(e))return {added:0,dead:false};
    const profile=window.ZERO_CASE_ENEMY_REGISTRY?.profile?.(e);
    const artillery=attackType==='artillery';
    return addPollution(artillery?Number(profile?.artillery?.pollution||0):Number(profile?.hitPollution||0),artillery?'腐植命中':'喪屍攻擊命中');
  }
  function processPlayerTurnStart(state=getState()){
    if(state?.combatMap?.environment!=='polluted')return {added:0,dead:Number(state?.hp)<=0};
    return addPollution(1,'環境污染',state);
  }
  function clearPollution(source='清洗'){
    const c=normalize(),removed=c.infection;c.infection=0;
    if(removed&&typeof window.clog==='function')window.clog('<span class="ok">'+source+'：污染值已歸零。</span>');
    return removed;
  }
  function processEndOfRound(){
    window.ZERO_CASE_COMBAT_RUNTIME?.processGroundFireRound?.();
    const c=normalize();
    if(Number(c.bleeding)>0){
      c.bleeding=Math.max(0,Number(c.bleeding)-1);
      const bleedDamage=8*Math.max(1,Math.min(5,Number(c.bleedingStacks)||1));
      const state=getState(); if(state){const beforeHp=Number(state.hp)||0;state.hp=Math.max(0,Number(state.hp||0)-bleedDamage);if(beforeHp>state.hp)window.ZERO_CASE_HP_FEEDBACK?.showDamageFrom?.(beforeHp);}
      if(c.bleeding===0){c.bleedingStacks=0;c.torsoInjury=false;}
      if(typeof window.clog==='function')window.clog('<span class="danger">🩸 流血仍在持續。</span>');
    }
    if(c.headInjury){
      c.headInjuryTurns=Math.max(0,Number(c.headInjuryTurns||0)-1);
      if(c.headInjuryTurns===0){c.headInjury=false;if(typeof window.clog==='function')window.clog('<span class="ok">腦震盪症狀已消退。</span>');}
    }
    const state=getState();
    if(state&&Number(state.painkillerTurns)>0){state.painkillerTurns=Math.max(0,Number(state.painkillerTurns)-1);if(state.painkillerTurns===0&&typeof window.clog==='function')window.clog('<span class="warn">止痛藥效果消退，未治療的重傷限制恢復。</span>');}
    return {dead:Number(state?.hp||0)<=0};
  }
  // 舊公開 API 保留相容；結束戰鬥不再清除污染。
  function clearInfectionOnCombatEnd(){return normalize().infection;}
  function painkillerActive(){const state=getState();return Number(state?.painkillerTurns||0)>0;}
  function hasHandInjury(){return !!normalize().handInjury&&!painkillerActive();}
  function hasFootInjury(){return !!normalize().footInjury&&!painkillerActive();}
  function hasTorsoInjury(){return !!normalize().torsoInjury;}
  function hasHeadInjury(){return !!normalize().headInjury;}
  function actionCost(kind,base=1){const n=Math.max(0,Number(base)||0);if(painkillerActive())return n;if(kind==='weapon'&&normalize().handInjury)return n+1;if(kind==='move'&&normalize().footInjury)return n+1;return n;}
  function visionPenalty(){return hasHeadInjury()?2:0;}
  function rangedAccuracyPenalty(){return hasHeadInjury()?.15:0;}
  function injectStyle(){
    if(document.getElementById('zeroCaseStatusSystemStyle'))return;
    const s=document.createElement('style');s.id='zeroCaseStatusSystemStyle';
    s.textContent=`
      #combatConditionPanel{margin-top:7px;padding:8px 9px;background:rgba(9,10,8,.94);border:1px solid rgba(150,145,130,.28);border-radius:5px}
      #combatConditionPanel .statusPanelHead{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;color:rgba(255,255,255,.72);font-size:11px;letter-spacing:.08em}
      #combatConditionPanel .combatConditionList{display:flex;flex-wrap:wrap;gap:6px}
      #combatConditionPanel .combatConditionIcon{width:38px;height:38px;object-fit:contain;display:block}
      #combatConditionPanel .combatConditionItem{position:relative;display:flex;align-items:center;justify-content:center;width:44px;height:44px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.12);border-radius:4px}
      #combatConditionPanel .combatConditionTurns{position:absolute;right:2px;bottom:1px;min-width:15px;padding:0 3px;background:rgba(0,0,0,.85);border-radius:2px;color:#fff;font-size:10px;line-height:15px;text-align:center;font-weight:700}
      #combatConditionPanel .combatConditionEmpty{color:rgba(255,255,255,.34);font-size:11px}
      #statusModal .statusRowButton{display:flex;width:100%;align-items:center;gap:10px;text-align:left;padding:8px 6px;margin:0 0 5px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.10);color:inherit;border-radius:4px}
      #statusModal .statusRowButton.active{border-color:rgba(199,178,122,.62);background:rgba(199,178,122,.08)}
      #statusModal .statusRowButton.inactive{opacity:.78}
      #statusModal .statusRowButton img{width:38px;height:38px;object-fit:contain;flex:0 0 38px}
      #statusModal .statusRowButton .statusRowMain{flex:1;min-width:0}
      #statusModal .statusRowButton .statusRowName{font-weight:700;font-size:14px}
      #statusModal .statusRowButton .statusRowMeta{display:block;font-size:11px;color:rgba(255,255,255,.48);margin-top:2px}
      #statusModal .statusRowButton .statusRowState{font-size:10px;color:rgba(255,255,255,.48);white-space:nowrap}
      #statusModal .statusDetailCard{margin-top:8px;padding:10px;border:1px solid rgba(255,255,255,.13);background:rgba(0,0,0,.22);border-radius:4px}
      #statusModal .statusDetailHead{display:flex;align-items:center;gap:9px;margin-bottom:9px}
      #statusModal .statusDetailHead img{width:42px;height:42px;object-fit:contain}
      #statusModal .statusDetailName{font-weight:700;font-size:16px}
      #statusModal .statusDetailText{font-size:12px;line-height:1.65;color:rgba(255,255,255,.68)}
      #statusModal .statusDetailCount{margin-top:5px;font-size:11px;color:rgba(255,255,255,.62)}
      #statusModal .statusDetailLine{margin-top:6px;font-size:12px;line-height:1.6;color:rgba(255,255,255,.72)}
      #statusModal .statusDetailLine b{color:rgba(255,255,255,.88)}
      #statusModal .statusDetailHint{margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,.08);font-size:10px;color:rgba(255,255,255,.38)}
      #inventoryModal .statusSupplyBox{display:block;margin:0 0 12px;padding:12px;border:1px solid rgba(199,178,122,.38);border-radius:5px;background:linear-gradient(180deg,rgba(24,25,21,.96),rgba(8,9,8,.96));box-sizing:border-box}
      #inventoryModal .statusSupplyBox .statusTitle{margin:0 0 8px;color:#c8ad70;font-size:15px;letter-spacing:.08em}
      #inventoryModal .statusSupplyRows{display:grid;grid-template-columns:1fr;gap:6px}
      #inventoryModal .statusSupplyRow{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;padding:8px 7px;margin:0;border:1px solid rgba(255,255,255,.10);border-radius:4px;background:rgba(255,255,255,.035);color:inherit;text-align:left;cursor:pointer;touch-action:manipulation}
      #inventoryModal .statusSupplyRow:hover{border-color:rgba(199,178,122,.42)}
      #inventoryModal .statusSupplyIcon{width:40px;height:40px;object-fit:contain;flex:0 0 40px}
      #inventoryModal .statusSupplyText{flex:1;min-width:0;text-align:left}
      #inventoryModal .item-list.inventory-grid{margin-top:0;padding:12px;border:1px solid rgba(199,178,122,.30);border-radius:5px;background:rgba(7,8,7,.58);box-sizing:border-box}\n      #injuryTreatmentChoice{position:fixed;inset:0;z-index:12000;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(0,0,0,.78)}\n      #injuryTreatmentChoice .injuryChoiceCard{width:min(420px,100%);padding:18px;border:1px solid rgba(199,178,122,.55);border-radius:6px;background:#11120f;box-sizing:border-box}\n      #injuryTreatmentChoice .injuryChoiceTitle{font-size:17px;font-weight:700;margin-bottom:7px}\n      #injuryTreatmentChoice .injuryChoiceText{font-size:12px;line-height:1.6;color:rgba(255,255,255,.62);margin-bottom:12px}\n      #injuryTreatmentChoice .injuryChoiceButtons{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n      #injuryTreatmentChoice button{min-height:46px;border:1px solid rgba(199,178,122,.48);border-radius:4px;background:rgba(199,178,122,.10);color:inherit;font-weight:700}
    `;
    document.head.appendChild(s);
  }
  const combatEffectProviders=new Map();
  function registerCombatEffect(key,provider){
    if(typeof key!=='string'||!key||typeof provider!=='function'||STATUS[key]||key==='aim'||key==='painkiller')return false;
    combatEffectProviders.set(key,provider);return true;
  }
  const escapeText=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function aimStatus(){
    const active=window.zeroCaseIsWeaponAimed?.()===true;
    return {key:'aim',name:'瞄準',icon:statusIcon('aim'),active,meta:active?'持續中':'尚未瞄準',desc:active?'目前武器已完成瞄準。':'使用槍械的瞄準行動後生效。',effect:'命中率 +5 個百分點，視野依槍械射程。',treatment:'受到攻擊命中、切換武器或結束戰鬥時解除。'};
  }
  function modalEffects(){return [aimStatus(),...combatEffects().filter(item=>item.key!=='aim')];}
  function combatEffects(){
    const state=getState(),out=[];if(!state)return out;
    if(window.zeroCaseIsWeaponAimed?.())out.push(aimStatus());
    if(Number(state.painkillerTurns)>0)out.push({key:'painkiller',name:'止痛藥',icon:medicalIcon('painkiller'),meta:state.painkillerTurns+' 回合',desc:'止痛藥正在生效。',effect:'暫時緩解手腳重傷的行動限制。',treatment:'藥效結束後失效。'});
    for(const [key,provider] of combatEffectProviders){try{const item=provider(state);if(item&&typeof item.name==='string')out.push(Object.assign({},item,{key}));}catch(err){console.error('[ZeroCase combat status]',key,err);}}
    return out;
  }
  function ensureCombatPanel(){
    const section=document.querySelector('#combat .combatStatusSection');if(!section)return null;
    let panel=document.getElementById('combatConditionPanel');
    if(!panel){panel=document.createElement('div');panel.id='combatConditionPanel';(section.querySelector('.combatSurvivorOverview')||section).appendChild(panel);}
    return panel;
  }
  function renderCombat(){
    const panel=ensureCombatPanel();if(!panel)return;const c=normalize();
    const armor=document.getElementById('combatArmor');if(armor){const eq=getState()?.equipment||{};armor.innerHTML='<span>'+escapeText(eq.head||'無')+'</span><span>'+escapeText(eq.torso||eq.chest||'無')+'</span><span id="combatArmorValue" hidden aria-label="護甲值預留"></span>';}
    const items=STATUS_ORDER.filter(isStatusActive).map(key=>({key,name:STATUS[key].name,icon:STATUS[key].icon,value:key==='infection'?c.infection:getStatusTurns(key)||'',stacks:getStatusStacks(key)}));
    for(const item of combatEffects())items.push(Object.assign({},item,{value:item.value??String(item.meta||'').match(/\d+(?:[／/]\d+)?/)?.[0]??''}));
    panel.style.display='block';
    panel.innerHTML=items.length?'<div class="combatStatusGrid">'+items.map(item=>{
      const stacks=Number(item.stacks)>0?stackRoman(item.stacks):'',value=item.value===0?'0':String(item.value||''),label=item.name+(stacks?' '+stacks:'')+(value?' '+value:'');
      return '<button type="button" class="combatStatusTile active" data-combat-action="openStatus" data-status-key="'+escapeText(item.key)+'" title="'+escapeText(label)+'" aria-label="'+escapeText(label)+'">'+(item.icon?'<img src="'+escapeText(item.icon)+'" alt="">':'<span class="combatStatusSymbol" aria-hidden="true">'+escapeText(item.symbol||'◇')+'</span>')+(stacks?'<span class="combatStatusStack">'+stacks+'</span>':'')+(value?'<span class="combatStatusValue">'+escapeText(value)+'</span>':'')+'</button>';
    }).join('')+'</div>':'';
  }
  function ensureDetailPanel(){
    const modal=document.getElementById('statusModal');if(!modal)return null;
    let panel=document.getElementById('statusDetailPanel');
    if(!panel){
      panel=document.createElement('div');panel.id='statusDetailPanel';panel.className='statusDetailCard';
      const list=document.getElementById('conditionList');
      if(list)list.parentNode.insertBefore(panel,list.nextSibling);else modal.querySelector('.inventory-panel')?.appendChild(panel);
    }
    return panel;
  }
  let selectedKey='';
  function getStatusTurns(key){
    const c=normalize();
    if(key==='bleeding')return Number(c.bleeding||0);
    if(key==='headInjury')return Number(c.headInjuryTurns||0);
    return 0;
  }
  function getStatusStacks(key){
    const c=normalize();return key==='bleeding'?Number(c.bleedingStacks||0):0;
  }
  function isStatusActive(key){
    const c=normalize();
    return key==='bleeding'?Number(c.bleeding)>0:key==='handInjury'?!!c.handInjury:key==='footInjury'?!!c.footInjury:key==='torsoInjury'?!!c.torsoInjury:key==='headInjury'?!!c.headInjury:key==='infection'?Number(c.infection)>0:false;
  }
  function renderDetail(key){
    const panel=ensureDetailPanel();if(!panel)return;const item=STATUS[key]||modalEffects().find(x=>x.key===key);if(!item)return;panel.style.display='block';
    const active=!!(STATUS[key]?isStatusActive(key):item.active!==false),turns=getStatusTurns(key),stacks=getStatusStacks(key),displayName=item.name+(stacks?' '+stackRoman(stacks):'');
    let meta=active?(turns?'目前生效・剩餘 '+turns+' 回合':'目前生效・持續中'):'目前未受到此狀態影響';
    if(key==='infection')meta=normalize().infection+'／100';else if(!STATUS[key])meta=item.meta||'目前生效';
    panel.innerHTML='<div class="statusDetailHead">'+(item.icon?'<img src="'+escapeText(item.icon)+'" alt="">':'<span class="combatStatusSymbol">'+escapeText(item.symbol||'◇')+'</span>')+'<div><div class="statusDetailName">'+escapeText(displayName)+'</div><div class="statusDetailCount">'+escapeText(meta)+'</div></div></div>'+
      '<div class="statusDetailText">'+escapeText(item.desc||'目前生效的戰鬥效果。')+'</div>'+
      '<div class="statusDetailLine"><b>效果：</b>'+escapeText(item.effect||'效果依其正式來源判定。')+'</div>'+
      '<div class="statusDetailLine"><b>恢復：</b>'+escapeText(item.treatment||'效果結束時自動解除。')+'</div>';
  }
  function renderStatusModal(){
    injectStyle();normalize();
    const list=document.getElementById('conditionList');
    if(list){
      list.innerHTML=STATUS_ORDER.map(key=>{
        const s=STATUS[key],active=isStatusActive(key),turns=getStatusTurns(key),stacks=getStatusStacks(key),displayName=s.name+(stacks?' '+stackRoman(stacks):'');
        const meta=key==='infection'?normalize().infection+'／100':active?(turns?'剩餘 '+turns+' 回合':'持續中'):'目前未受到此狀態影響';
        return '<button type="button" class="statusRowButton '+(active?'active':'inactive')+'" data-status-key="'+s.key+'">'+
          '<img src="'+s.icon+'" alt=""><span class="statusRowMain"><span class="statusRowName">'+displayName+'</span><span class="statusRowMeta">'+meta+'</span></span>'+
          '<span class="statusRowState">'+(active?'目前生效':'查看')+'</span></button>';
      }).join('')+modalEffects().map(item=>'<button type="button" class="statusRowButton '+(item.active===false?'inactive':'active')+'" data-status-key="'+escapeText(item.key)+'">'+(item.icon?'<img src="'+escapeText(item.icon)+'" alt="">':'<span class="combatStatusSymbol">'+escapeText(item.symbol||'◇')+'</span>')+'<span class="statusRowMain"><span class="statusRowName">'+escapeText(item.name)+'</span><span class="statusRowMeta">'+escapeText(item.meta||'持續中')+'</span></span><span class="statusRowState">'+(item.active===false?'查看':'目前生效')+'</span></button>').join('');
    }
    const panel=ensureDetailPanel();
    if(panel){
      // 初次開啟狀態頁時顯示全部傷勢、污染與目前戰鬥效果；玩家點擊「查看」後才展開詳細說明。
      if(selectedKey && (STATUS[selectedKey]||modalEffects().some(item=>item.key===selectedKey))){
        renderDetail(selectedKey);
      }else{
        panel.innerHTML='';
        panel.style.display='none';
      }
    }
  }
  function renderSupplies(){
    const list=document.querySelector('#inventoryModal .item-list');if(!list)return;let box=document.getElementById('statusSupplyBox');
    if(!box){box=document.createElement('div');box.id='statusSupplyBox';box.className='statusSupplyBox';list.parentNode.insertBefore(box,list);}
    const S=getState()||{};
    const rows=window.ZERO_CASE_ITEM_REGISTRY.treatmentIds().map(function(id){const def=window.ZERO_CASE_ITEM_REGISTRY.get(id);return [id,medicalIcon(id),def.name,window.ZERO_CASE_ITEM_REGISTRY.count(S,id),def.shortEffect];});
    box.style.display='block';box.setAttribute('aria-hidden','false');
    box.innerHTML='<div class="statusTitle">醫療處置</div><div class="statusSupplyRows">'+rows.map(r=>'<button type="button" class="statusSupplyRow" data-zc-action="selectItem" data-zc-value="'+r[0]+'"><img class="statusSupplyIcon" src="'+r[1]+'" alt=""><span class="statusSupplyText"><b>'+r[2]+'</b><br><span class="muted">'+r[4]+'　× '+Math.min(99,Math.max(0,r[3]))+'</span></span></button>').join('')+'</div>';
  }
  function addTreatmentSupply(type,amount){
    const S=getState();if(!S||!window.ZERO_CASE_ITEM_REGISTRY.isTreatment(type))return 0;
    return window.ZERO_CASE_ITEM_REGISTRY.add(S,type,amount);
  }
  function finishTreatment(type,target){
    const S=getState(),def=window.ZERO_CASE_ITEM_REGISTRY.get(type);if(!S||!def||def.category!=='treatment'||window.ZERO_CASE_ITEM_REGISTRY.count(S,type)<=0)return false;
    const c=normalize();let used=false,label='';
    if(def.treatmentTarget==='bleeding'&&c.bleeding>0){c.bleeding=0;c.bleedingStacks=0;c.torsoInjury=false;used=true;}
    else if(def.treatmentTarget==='injury'){
      if(target==='handInjury'&&c.handInjury){c.handInjury=false;used=true;label='手部';}
      else if(target==='footInjury'&&c.footInjury){c.footInjury=false;used=true;label='腳部';}
      else if(!target&&c.handInjury&&!c.footInjury){c.handInjury=false;used=true;label='手部';}
      else if(!target&&c.footInjury&&!c.handInjury){c.footInjury=false;used=true;label='腳部';}
    }else if(def.treatmentTarget==='infection'&&c.infection>0){const removed=Math.min(c.infection,Number(def.pollutionReduction)||0);if(removed>0){c.infection-=removed;used=true;label='污染值 -'+removed+'（'+c.infection+'／100）';}}
    if(used){window.ZERO_CASE_ITEM_REGISTRY.decrement(S,type);if(type==='antibiotic')window.playMedicalUseSfx?.('bottleMedicine');if(def.id==='splint')window.playMedicalUseSfx?.('heal');if(def.id==='bandage')window.playMedicalUseSfx?.('heal');if(typeof window.log==='function')window.log('<span class="ok">'+(type==='antibiotic'?label:label?'你使用夾板固定'+label+'傷處，重傷已處理。':def.successMessage)+'</span>');renderStatusModal();}
    return used;
  }
  function closeInjuryChoice(){document.getElementById('injuryTreatmentChoice')?.remove();}
  function openInjuryChoice(type){
    window.closeInventory?.();
    closeInjuryChoice();const wrap=document.createElement('div');wrap.id='injuryTreatmentChoice';wrap.innerHTML='<div class="injuryChoiceCard"><div class="injuryChoiceTitle">選擇夾板處置部位</div><div class="injuryChoiceText">手部與腳部都有重傷。請選擇這次要固定的部位；只會消耗一個夾板。</div><div class="injuryChoiceButtons"><button type="button" data-injury-treatment="handInjury">治療手部</button><button type="button" data-injury-treatment="footInjury">治療腳部</button></div></div>';
    wrap.addEventListener('click',function(ev){const b=ev.target.closest('[data-injury-treatment]');if(!b)return;const target=b.dataset.injuryTreatment;if(!finishTreatment(type,target))return;closeInjuryChoice();window.render?.();window.renderInventory?.();if(getState()?.combat){window.closeInventory?.();window.zeroCaseCompletePlayerAction?.();}});document.body.appendChild(wrap);
  }
  function useTreatment(type){
    const S=getState(),def=window.ZERO_CASE_ITEM_REGISTRY.get(type);if(!S||!def||def.category!=='treatment'||window.ZERO_CASE_ITEM_REGISTRY.count(S,type)<=0)return false;
    const c=normalize();if(def.treatmentTarget==='injury'&&c.handInjury&&c.footInjury){openInjuryChoice(type);return 'pending';}
    return finishTreatment(type,null);
  }
  window.ZERO_CASE_STATUS={STATUS,normalize,activeList,registerCombatEffect,combatEffects,stackRoman,getStatusStacks,applyIncoming,addPollution,applyAttackPollution,processPlayerTurnStart,clearPollution,processEndOfRound,clearInfectionOnCombatEnd,hasHandInjury,hasFootInjury,hasTorsoInjury,hasHeadInjury,actionCost,visionPenalty,rangedAccuracyPenalty,forceRandomInjury,hasNegativeStatus,applyArtilleryDebuff,renderCombat,renderStatusModal,renderSupplies,renderDetail,useTreatment,addTreatmentSupply};
  window.normalizeStatusState=normalize;window.applyIncomingStatusEffects=applyIncoming;window.processEndOfRoundStatuses=processEndOfRound;window.clearInfectionOnCombatEnd=clearInfectionOnCombatEnd;window.useStatusTreatment=useTreatment;window.renderCombatStatuses=renderCombat;window.renderStatusDetails=renderStatusModal;
  document.addEventListener('click',function(ev){const b=ev.target.closest('[data-status-key]');if(b){ev.preventDefault();selectedKey=b.dataset.statusKey;renderDetail(selectedKey);}},true);
  injectStyle();normalize();
})();
