
(function(){
  'use strict';
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  // V9: cinematic camera is deliberately deterministic. Hard cuts between actors;
  // only a projectile is allowed to produce continuous camera travel.
  const ACTOR_HOLD_MS=500;
  const ACTION_GAP_MS=280;
  // Projectile timing is stylized from real-world weapon speed differences:
  // pistol rounds are presented faster than shotgun pellets, while both remain
  // readable on the 15x15 board. These are animation timings, not literal flight times.
  const PROJECTILE_MS=760;
  const PROJECTILE_MIN_MS=540;
  const PROJECTILE_MAX_MS=920;
  const HIT_PAUSE_MS=700;
  const RETURN_CAMERA_MS=650;
  const RETURN_HOLD_MS=350;
  const ENEMY_GAP_MS=900;
  const weapon=value=>window.ZERO_CASE_WEAPON_REGISTRY.resolve(value);
  const emitPlayerWeaponNoise=(value,from,to)=>{window.ZERO_CASE_NOISE?.emitWeapon?.(Number(from||S.playerSlot),value,'player');if(to)window.ZERO_CASE_REGIONS?.shatterWindowsOnShot?.(Number(from||S.playerSlot),Number(to),S.combatMap);};

  function cameraPointForSlot(slot){
    if(window.ZERO_CASE_CAMERA&&typeof window.ZERO_CASE_CAMERA.point==='function')return window.ZERO_CASE_CAMERA.point(slot);
    const vp=document.getElementById('gridViewport'),grid=document.getElementById('grid');if(!vp||!grid)return null;
    const coord=(typeof window.gridRC==='function')?window.gridRC:gridRC,p=coord(Number(slot));if(!p)return null;
    const cw=grid.clientWidth/15,ch=grid.clientHeight/15;if(!cw||!ch)return null;
    const maxL=Math.max(0,grid.scrollWidth-vp.clientWidth),maxT=Math.max(0,grid.scrollHeight-vp.clientHeight);
    return {vp,left:clamp((p.c-3)*cw,0,maxL),top:clamp((p.r-3)*ch,0,maxT)};
  }
  function preserveViewport(fn){const vp=document.getElementById('gridViewport');if(!vp)return fn();const left=vp.scrollLeft,top=vp.scrollTop;const out=fn();vp.scrollLeft=left;vp.scrollTop=top;requestAnimationFrame(()=>{vp.scrollLeft=left;vp.scrollTop=top;});return out;}
  function projectileDuration(fromSlot,toSlot,base=PROJECTILE_MS,weaponKind='generic'){if(typeof window.firearmProjectileDuration==='function')return window.firearmProjectileDuration(fromSlot,toSlot,weaponKind,base);try{const coord=(typeof window.gridRC==='function')?window.gridRC:gridRC,a=coord(Number(fromSlot)),b=coord(Number(toSlot)),dist=Math.max(1,Math.abs(a.r-b.r)+Math.abs(a.c-b.c)),w=weapon(weaponKind),range=Math.max(1,Number(w?.combat?.range)||dist),maxRangeMs=Math.max(1,Number(w?.combat?.projectileMs)||Number(base)||PROJECTILE_MS);return Math.max(70,Math.round(maxRangeMs*Math.min(dist,range)/range));}catch(_){return base;}}
  window.projectileDuration=projectileDuration;
  function hardCut(slot,mode='actor'){if(window.ZERO_CASE_CAMERA&&typeof window.ZERO_CASE_CAMERA.focusSlot==='function')return window.ZERO_CASE_CAMERA.focusSlot(slot,mode,false);const p=cameraPointForSlot(slot);if(!p)return false;p.vp.scrollLeft=p.left;p.vp.scrollTop=p.top;return true;}
  window.__zeroCaseFocusCombatSlot=slot=>{hardCut(slot,'actor');return Promise.resolve();};
  window.__zeroCaseFocusPlayerCombat=()=>{const n=Number(window.S?.playerSlot||window.SW?.playerSlot||0);if(n)hardCut(n,'player',S);return Promise.resolve();};
  async function focusThenHold(slot){hardCut(slot,'actor');await sleep(ACTOR_HOLD_MS);}
  window.__zeroCaseTravelCamera=function(fromSlot,toSlot,duration=null){duration=duration||projectileDuration(fromSlot,toSlot);if(window.ZERO_CASE_CAMERA&&typeof window.ZERO_CASE_CAMERA.travel==='function')return window.ZERO_CASE_CAMERA.travel(fromSlot,toSlot,duration);const a=cameraPointForSlot(fromSlot),b=cameraPointForSlot(toSlot);if(!a||!b)return Promise.resolve();const vp=a.vp,sL=a.left,sT=a.top,dx=b.left-sL,dy=b.top-sT;window.__zeroCaseCameraSettling=true;return new Promise(resolve=>{const t0=performance.now();function frame(now){const q=Math.min(1,(now-t0)/duration);vp.scrollLeft=sL+dx*q;vp.scrollTop=sT+dy*q;if(q<1)return requestAnimationFrame(frame);vp.scrollLeft=b.left;vp.scrollTop=b.top;window.__zeroCaseCameraSettling=false;resolve();}requestAnimationFrame(frame);});};
  function updateRoundUI(){
    const n=Number(SW.round||1),b=document.getElementById('combatRoundBadge');if(b)b.textContent=window.ZERO_CASE_COMBAT_LOCATION_LABEL?.()||'遭遇';
    const h=document.getElementById('gridViewportHint');if(h){const counts=window.ZERO_CASE_VISIBILITY?.counts?.(S.combatMap)||{explored:0};h.textContent='第 '+n+' 回合　・　'+(window.ZERO_CASE_COMBAT?.plannedLabel?.()||'連續行動')+'　・　視野 '+(window.ZERO_CASE_VISIBILITY?.viewRange?.(S)||7)+'　・　已探索 '+counts.explored+' / 225';}
  }
  window.updateRoundUI=updateRoundUI;
  async function roundBanner(owner){updateRoundUI();const n=Number(SW.round||1),label=owner==='enemy'?'敵人行動':'你的行動';await showTurnBanner('第 '+n+' 回合<br><span class="turnSub">'+label+'</span>',owner==='enemy');}
  async function cinematicMelee(e){
    if(!e)return;const from=Number(S.playerSlot||34),to=Number(e.slot||0);await sleep(ACTOR_HOLD_MS);if(!S.combat||S.hp<=0||e.hp<=0)return;await sleep(ACTION_GAP_MS);
    const championKnuckles=String(S.equipment?.melee||'')==='冠軍指虎';
    const counter=championKnuckles&&S.knuckleCounterReady===true;
    if(counter)S.knuckleCounterReady=false;
    const hits=counter?2:1;let total=0;
    for(let hit=0;hit<hits&&e.hp>0;hit++){
      let rawD=(championKnuckles?30+Math.floor(Math.random()*11):18+Math.floor(Math.random()*13))+(S.role?.meleeBonus||0);
      playPlayerMeleeSound();window.ZERO_CASE_NOISE?.emit?.({slot:from,intensity:2,kind:'melee',source:'player',label:'近身搏鬥聲'});playMeleeFx(from,to);
      const d=applyPlayerDamageToEnemy(e,rawD,'melee');total+=d;if(d>0){showDamagePopup(to,d);playHitSound();}preserveViewport(()=>((window.renderCombat||render12)()));
      if(counter)clog('<b>冠軍指虎・還擊　第 '+(hit+1)+' 拳</b>：對 <b>'+e.name+'</b> 造成 <b>'+d+'</b> 傷害。');
      if(counter&&hit===0&&e.hp>0)await sleep(220);
    }
    if(!counter)clog('你以近戰武器攻擊 <b>'+e.name+'</b>，造成 <b>'+total+'</b> 傷害。');
    if(e.hp<=0)window.zeroCaseQueueEnemyDeath?.(e);await sleep(HIT_PAUSE_MS);
  }
  async function cinematicGun(e){
    if(!e)return;const firearm=window.ZERO_CASE_WEAPON_REGISTRY.get('beretta92f'),from=Number(S.playerSlot||34),to=Number(e.slot||0);const projectileMs=projectileDuration(from,to,PROJECTILE_MS,firearm.id);await sleep(ACTOR_HOLD_MS);if(!S.combat||S.hp<=0||e.hp<=0)return;
    S.ammo=Math.max(0,Number(S.ammo||0)-1);storeCurrentWeaponAmmo();emitPlayerWeaponNoise(firearm.id,from,to);playGunSound();
    await playGunFx(from,to,projectileMs);await sleep(220);
    const chance=(window.ZERO_CASE_SKILLS?.gunHitChance?.(window.ZERO_CASE_WEAPON_REGISTRY.hitChance(firearm.id,shotgunDistance(from,to),'player',S),e)??window.ZERO_CASE_WEAPON_REGISTRY.hitChance(firearm.id,shotgunDistance(from,to),'player',S));
    let rawD=firearm.combat.playerDamage.min+Math.floor(Math.random()*(firearm.combat.playerDamage.max-firearm.combat.playerDamage.min+1));rawD=Math.round(rawD*(window.ZERO_CASE_SKILLS?.gunMultiplier?.(SW.pendingSkillMode)||1));const d=Math.random()<chance?applyPlayerDamageToEnemy(e,rawD,'gun'):0;if(d>0)showDamagePopup(to,d);preserveViewport(()=>((window.renderCombat||render12)()));clog(firearm.name+'：'+(d>0?'命中 <b>'+e.name+'</b>，造成 <b>'+d+'</b> 傷害。':'未命中 <b>'+e.name+'</b>。'));
    if(e.hp<=0)window.zeroCaseQueueEnemyDeath?.(e);await sleep(HIT_PAUSE_MS);await sleep(RETURN_HOLD_MS);
  }
  async function cinematicMp5Burst(e){
    if(!e)return;const firearm=window.ZERO_CASE_WEAPON_REGISTRY.get('mp5'),from=Number(S.playerSlot||34),to=Number(e.slot||0),dist=shotgunDistance(from,to),chance=(window.ZERO_CASE_SKILLS?.gunHitChance?.(window.ZERO_CASE_WEAPON_REGISTRY.hitChance(firearm.id,dist,'player',S),e)??window.ZERO_CASE_WEAPON_REGISTRY.hitChance(firearm.id,dist,'player',S)),shots=Math.min(Number(firearm.combat.burstSize)||5,Math.max(0,Number(S.ammo)||0));const projectileMs=projectileDuration(from,to,PROJECTILE_MS,firearm.id);await sleep(ACTOR_HOLD_MS);if(!S.combat||S.hp<=0||e.hp<=0||shots<=0)return;
    S.ammo=Math.max(0,Number(S.ammo||0)-shots);storeCurrentWeaponAmmo();emitPlayerWeaponNoise(firearm.id,from,to);
    const interval=Number(firearm.combat.burstIntervalMs)||95,burstFx=(typeof window.playMp5BurstFx==='function'?window.playMp5BurstFx(from,to,shots,interval,projectileMs):Promise.resolve());
    let hits=0,total=0;const mult=window.ZERO_CASE_SKILLS?.gunMultiplier?.(SW.pendingSkillMode)||1,hitPlan=Array.from({length:shots},()=>{if(Math.random()>=chance)return 0;hits++;let raw=firearm.combat.playerDamage.min+Math.floor(Math.random()*(firearm.combat.playerDamage.max-firearm.combat.playerDamage.min+1));raw=Math.round(raw*mult);total+=raw;return raw;});
    const impactDelay=Math.max(28,Math.min(82,Math.round(Number(projectileMs||650)*.126)));
    const damageRhythm=Promise.all(hitPlan.map((raw,i)=>(async()=>{await sleep(i*interval+impactDelay);if(!raw)return;if(e.hp>0){const d=applyPlayerDamageToEnemy(e,raw,'gun');if(d>0){showDamagePopup(to,d);playHitSound();preserveViewport(()=>((window.renderCombat||render12)()));}}})()));
    for(let i=0;i<shots;i++){if(window.playMp5Sfx)window.playMp5Sfx('shot',.92);setTimeout(()=>{if(window.playMp5Sfx)window.playMp5Sfx('casing',.42,.94+i*.04);},330+i*115);if(i<shots-1)await sleep(interval);}await Promise.all([burstFx,damageRhythm]);
    preserveViewport(()=>((window.renderCombat||render12)()));clog(firearm.name+'：'+(hits>0?'命中 <b>'+e.name+'</b>，命中 <b>'+hits+' 發</b>，造成 <b>'+total+'</b> 傷害。':'未命中 <b>'+e.name+'</b>。'));
    if(e.hp<=0)window.zeroCaseQueueEnemyDeath?.(e);await sleep(HIT_PAUSE_MS);await sleep(RETURN_HOLD_MS);
  }
  async function cinematicFalBurst(e){
    if(!e)return;
    const firearm=window.ZERO_CASE_WEAPON_REGISTRY.get('fal'),from=Number(S.playerSlot||34),to=Number(e.slot||0),dist=shotgunDistance(from,to),chance=(window.ZERO_CASE_SKILLS?.gunHitChance?.(window.ZERO_CASE_WEAPON_REGISTRY.hitChance(firearm.id,dist,'player',S),e)??window.ZERO_CASE_WEAPON_REGISTRY.hitChance(firearm.id,dist,'player',S)),shots=Math.min(Number(firearm.combat.burstSize)||3,Math.max(0,Number(S.ammo)||0));
    const projectileMs=projectileDuration(from,to,PROJECTILE_MS,firearm.id);
    await sleep(ACTOR_HOLD_MS);if(!S.combat||S.hp<=0||e.hp<=0||shots<=0)return;
    S.ammo=Math.max(0,Number(S.ammo||0)-shots);storeCurrentWeaponAmmo();emitPlayerWeaponNoise(firearm.id,from,to);
    const interval=Number(firearm.combat.burstIntervalMs)||350,burstFx=(typeof window.playFalBurstFx==='function'?window.playFalBurstFx(from,to,shots,interval,projectileMs):Promise.resolve());
    let hits=0,total=0;const mult=window.ZERO_CASE_SKILLS?.gunMultiplier?.(SW.pendingSkillMode)||1,hitPlan=Array.from({length:shots},()=>{if(Math.random()>=chance)return 0;hits++;let raw=firearm.combat.playerDamage.min+Math.floor(Math.random()*(firearm.combat.playerDamage.max-firearm.combat.playerDamage.min+1));raw=Math.round(raw*mult);total+=raw;return raw;});
    const damageRhythm=Promise.all(hitPlan.map((raw,i)=>(async()=>{await sleep(i*interval+projectileMs);if(!raw)return;if(e.hp>0){const d=applyPlayerDamageToEnemy(e,raw,'gun');if(d>0){showDamagePopup(to,d);playHitSound();preserveViewport(()=>((window.renderCombat||render12)()));}}})()));
    for(let i=0;i<shots;i++){
      if(window.playFalSfx)window.playFalSfx('shot',.86);
      setTimeout(()=>{if(window.playFalSfx)window.playFalSfx('casing',.42,.94+i*.04);},260);
      if(i<shots-1)await sleep(interval);
    }
    await Promise.all([burstFx,damageRhythm]);
    preserveViewport(()=>((window.renderCombat||render12)()));
    clog(firearm.name+'：'+(hits>0?'命中 <b>'+e.name+'</b>，命中 <b>'+hits+' 發</b>，造成 <b>'+total+'</b> 傷害。':'未命中 <b>'+e.name+'</b>。'));
    if(e.hp<=0)window.zeroCaseQueueEnemyDeath?.(e);
    await sleep(HIT_PAUSE_MS);await sleep(RETURN_HOLD_MS);
  }
  async function cinematicModel500(e){
    if(!e)return;
    const firearm=window.ZERO_CASE_WEAPON_REGISTRY.get('sw_model500'),from=Number(S.playerSlot),to=Number(e.slot),targets=window.zeroCaseModel500Targets?.(e)||[];
    if(!targets.length)return;
    await sleep(ACTOR_HOLD_MS);
    if(!S.combat||S.hp<=0||e.hp<=0)return;
    S.ammo=Math.max(0,Number(S.ammo||0)-1);storeCurrentWeaponAmmo();
    emitPlayerWeaponNoise(firearm.id,from,to);window.playModel500Sfx?.('shot',.95);
    await window.playModel500ShotFx?.(from,to,projectileDuration(from,to,650,'sw_model500'));
    window.zeroCaseApplyModel500Hits?.(e);
    preserveViewport(()=>((window.renderCombat||render12)()));
    await sleep(HIT_PAUSE_MS);await sleep(RETURN_HOLD_MS);
  }

  async function cinematicModel70(e){
    if(!e||!window.zeroCaseIsWeaponAimed?.())return;
    const firearm=window.ZERO_CASE_WEAPON_REGISTRY.get('win_model70'),from=Number(S.playerSlot??34),to=Number(e.slot??0),dist=shotgunDistance(from,to),chance=(window.ZERO_CASE_SKILLS?.gunHitChance?.(window.ZERO_CASE_WEAPON_REGISTRY.hitChance(firearm.id,dist,'player',S),e)??window.ZERO_CASE_WEAPON_REGISTRY.hitChance(firearm.id,dist,'player',S));
    await sleep(ACTOR_HOLD_MS);const map=S.combatMap;await window.ZERO_CASE_MODEL70_EFFECTS?.prepare?.();if(!S.combat||S.hp<=0||e.hp<=0||S.combatMap!==map)return;
    S.ammo=Math.max(0,Number(S.ammo||0)-1);storeCurrentWeaponAmmo();emitPlayerWeaponNoise(firearm.id,from,to);window.playLocalSfx?.('oldHunterFire',1);
    try{await window.playModel70ShotFx?.(from,to,projectileDuration(from,to,620,'win_model70'));}catch(_){}
    if(!S.combat||S.hp<=0||S.combatMap!==map)return;
    if(Math.random()<chance){const raw=firearm.combat.playerDamage.min+Math.floor(Math.random()*(firearm.combat.playerDamage.max-firearm.combat.playerDamage.min+1)),d=applyPlayerDamageToEnemy(e,raw,'gun',{armorPiercing:true});if(d>0){showDamagePopup(to,d);playHitSound();window.playModel70ImpactFx?.(to);}clog(firearm.name+'：命中 <b>'+e.name+'</b>，造成 <b>'+d+'</b> 傷害。');}
    else{window.ZERO_CASE_MODEL70_EFFECTS?.miss?.(to);clog(firearm.name+'：未命中 <b>'+e.name+'</b>。');}
    preserveViewport(()=>((window.renderCombat||render12)()));await sleep(170);if(!S.combat||S.combatMap!==map)return;window.ZERO_CASE_MODEL70_EFFECTS?.recover?.(from,to);window.playLocalSfx?.('oldHunterBolt',.9,()=>window.playLocalSfx?.('model70Casing',.85));
    if(e.hp<=0)window.zeroCaseQueueEnemyDeath?.(e);
    await sleep(HIT_PAUSE_MS);await window.ZERO_CASE_MODEL70_EFFECTS?.settle?.();await sleep(RETURN_HOLD_MS);
  }

  async function cinematicCurrentGun(e){
    if(window.ZERO_CASE_WEAPON_REGISTRY.is(S.equipment?.firearm,'sw_model500'))return cinematicModel500(e);
    if(window.ZERO_CASE_WEAPON_REGISTRY.is(S.equipment?.firearm,'win_model70'))return cinematicModel70(e);
    if(isRemington870())return cinematicShotgun(e);
    if(isMp5())return cinematicMp5Burst(e);
    if(isFal())return cinematicFalBurst(e);
    return cinematicGun(e);
  }
  async function cinematicShotgun(e){
    if(!e)return;const firearm=window.ZERO_CASE_WEAPON_REGISTRY.get('remington870'),from=Number(S.playerSlot||34),to=Number(e.slot||0),dist=shotgunDistance(from,to),chance=(window.ZERO_CASE_SKILLS?.gunHitChance?.(window.ZERO_CASE_WEAPON_REGISTRY.hitChance(firearm.id,dist,'player',S),e)??window.ZERO_CASE_WEAPON_REGISTRY.hitChance(firearm.id,dist,'player',S)),pellets=firearm.combat.pellets;const projectileMs=projectileDuration(from,to,PROJECTILE_MS,firearm.id);await sleep(ACTOR_HOLD_MS);if(!S.combat||S.hp<=0||e.hp<=0)return;
    S.ammo=Math.max(0,Number(S.ammo||0)-1);storeCurrentWeaponAmmo();emitPlayerWeaponNoise(firearm.id,from,to);if(window.playShotgunSfx)window.playShotgunSfx('fire',1*(window.ZERO_CASE_NOISE?.actionVolume?.(from,window.ZERO_CASE_NOISE.playerWeaponNoise(e.weapon))??1));
    await playShotgunFx(from,to,projectileMs);
    const pelletDamages=[];for(let i=0;i<pellets;i++)if(Math.random()<chance)pelletDamages.push(firearm.combat.playerDamage.min+Math.floor(Math.random()*(firearm.combat.playerDamage.max-firearm.combat.playerDamage.min+1)));const hits=pelletDamages.length;let rawD=pelletDamages.reduce((sum,v)=>sum+v,0);rawD=Math.round(rawD*(window.ZERO_CASE_SKILLS?.gunMultiplier?.(SW.pendingSkillMode)||1));const d=applyPlayerDamageToEnemy(e,rawD,'shotgun');if(d>0)showDamagePopup(to,d);preserveViewport(()=>((window.renderCombat||render12)()));if(hits>0){clog(firearm.name+'：命中 <b>'+e.name+'</b>，命中 <b>'+hits+' 發</b>，造成 <b>'+d+'</b> 傷害。');playHitSound();}else clog(firearm.name+'：未命中 <b>'+e.name+'</b>。');
    if(e.hp<=0)window.zeroCaseQueueEnemyDeath?.(e);await sleep(HIT_PAUSE_MS);await sleep(RETURN_HOLD_MS);
  }
  function comboTargetValid(e){if(!e||Number(e.hp)<=0)return false;const a=window.gridRC?.(Number(S.playerSlot)),b=window.gridRC?.(Number(e.slot));const distance=a&&b?Math.max(Math.abs(a.r-b.r),Math.abs(a.c-b.c)):0;return distance>=1&&distance<=2&&!!window.ZERO_CASE_COMBAT_RULES?.lineClear?.(S.playerSlot,e.slot)&&!!targetIsGunValid(e);}
  async function selectCombatTarget(i){
    if(!S.combat||SW.busy||SW.turnOwner!=='player')return;const idx=Number(i),enemies=aliveEnemies(),e=enemies[idx];if(!e)return;const mode=SW.pendingAttack,skillMode=String(mode||'').startsWith('skill:')?String(mode).slice(6):'';
    
    if(mode==='melee'&&!targetIsMeleeValid(e)){clog('這名敵人不在近戰九宮格範圍內。');(window.renderCombat||render12)();return;}
    if(mode==='gun'&&!targetIsGunValid(e)){clog('這名敵人目前不能作為槍械目標。');(window.renderCombat||render12)();return;}
    if(skillMode==='mag_zero_range'){const firearm=weapon(S.equipment?.firearm),apCost=firearm?.combat?.requiresAim?2:1;if(!comboTargetValid(e)||!S.equipment?.melee||S.equipment.melee==='空手'||!firearm||firearm.enemyOnly||Number(S.ammo)<1||Number(S.stamina)<50||Number(S.actionPoints)<apCost||!window.ZERO_CASE_SKILLS?.ready?.('mag_zero_range')){clog('交錯攻勢條件不足：請檢查近戰路徑、槍械射線、裝備、彈藥、體力與行動值。');(window.renderCombat||render12)();return;}}
    if((skillMode==='liao_precision'||skillMode==='liao_rapid')&&!targetIsGunValid(e)){clog('這名敵人目前不能作為槍械目標。');(window.renderCombat||render12)();return;}
    if((mode==='gun'||(skillMode&&skillMode!=='mag_zero_range'))&&weapon(S.equipment?.firearm)?.combat?.requiresAim&&!window.zeroCaseIsWeaponAimed?.()){clog('必須先瞄準。');return;}
    const comboCost=skillMode==='mag_zero_range'?(weapon(S.equipment?.firearm)?.combat?.requiresAim?2:1):((mode==='gun'||mode==='melee')?(window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1):1);
    if((mode==='gun'||mode==='melee')&&Number(S.actionPoints)<comboCost){clog('目前行動值不足以完成武器操作。');(window.renderCombat||render12)();return;}
    if(skillMode==='mag_zero_range'){S.stamina-=50;window.ZERO_CASE_SKILLS.setCooldown('mag_zero_range');if(comboCost===2)S.aimedWeapon=weapon(S.equipment.firearm).id;}
    SW.activeTarget=idx;clearCombatMenus();SW.pendingAttack=null;SW.pendingSkillMode=skillMode;SW.busy=true;
    const presentation=window.ZERO_CASE_COMBAT?.beginPresentation?.();
    try{
    try{
      if(mode==='melee')await cinematicMelee(e);
      else if(mode==='gun')await cinematicCurrentGun(e);
      else if(skillMode==='mag_zero_range'){await cinematicMelee(e);if(e.hp>0)await cinematicCurrentGun(e);}
      else if(skillMode==='liao_precision'||skillMode==='liao_rapid'){if(Number(S.ammo||0)<=0)throw new Error('沒有可用彈藥');await cinematicCurrentGun(e);}
      else{SW.busy=false;(window.renderCombat||render12)();return;}
      if(!S.combat||S.hp<=0){SW.busy=false;(window.renderCombat||render12)();return;}
      if(window.zeroCaseWaitForCombatFloatSettled)await window.zeroCaseWaitForCombatFloatSettled();
      if(window.zeroCaseCommitEnemyDeathVisuals?.())preserveViewport(()=>((window.renderCombat||render12)()));
      if(mode==='melee'||skillMode==='mag_zero_range'){SW.pendingSkillMode='';SW.busy=false;window.zeroCaseOfferMaggieMove?.(comboCost);return;}
      if(!aliveEnemies().length){SW.pendingSkillMode='';SW.busy=false;window.zeroCaseEnterClearedBattlefield?.({consumeAction:skillMode!=='liao_rapid',cost:comboCost,announce:true});return;}
    }catch(err){console.error('[ZeroCase skill/attack]',err);clog('<span class="danger">技能無法完成：'+String(err.message||err)+'</span>');}
    SW.busy=false;const rapid=skillMode==='liao_rapid';SW.pendingSkillMode='';if(rapid){(window.renderCombat||render12)();return;}if(skillMode==='mag_zero_range'){window.zeroCaseOfferMaggieMove?.(comboCost);return;}window.zeroCaseCompletePlayerAction(comboCost);
    }finally{if(presentation)window.ZERO_CASE_COMBAT?.endPresentation?.(presentation);}
  }
  // v5.3.57：唯一的敵人 AI。所有移動、攻擊、鏡頭與回合節奏都從這裡進入。
  function aiCoord(n){return typeof window.gridRC==='function'?window.gridRC(Number(n)):null;}
  function aiSlot(r,c){return typeof window.gridSlot==='function'?window.gridSlot(r,c):null;}
  function aiDist(a,b){const A=aiCoord(a),B=aiCoord(b);return A&&B?Math.abs(A.r-B.r)+Math.abs(A.c-B.c):999;}
  function aiAdjacent(a,b){
    // 近戰判定採九宮格：上下左右＋四個斜角；不要求敵人先走到十字四方向。
    const A=aiCoord(a),B=aiCoord(b);
    if(!A||!B)return false;
    return Math.max(Math.abs(A.r-B.r),Math.abs(A.c-B.c))===1;
  }
  function aiBlocked(n){return !!(window.isBlocked12&&window.isBlocked12(n));}
  function aiAlive(){return Array.isArray(S.enemies)?S.enemies.filter(e=>e&&Number(e.hp)>0):[];}
  function aiSanitizePositions(){
    const player=Number(S.playerSlot);if(!player)return;
    const used=new Set([player]);
    for(const e of aiAlive()){
      const cur=Number(e.slot);
      if(cur!==player&&!used.has(cur)){used.add(cur);continue;}
      const p=aiCoord(player);if(!p)continue;
      const opts=[];
      for(const [dr,dc] of [[-1,0],[1,0],[0,-1],[0,1]]){
        const n=aiSlot(p.r+dr,p.c+dc);
        if(n&&!aiBlocked(n)&&!used.has(n))opts.push(n);
      }
      opts.sort((a,b)=>aiDist(a,player)-aiDist(b,player));
      if(opts[0]){e.slot=opts[0];used.add(opts[0]);}
    }
  }
  function aiStepOptions(e,from,occupied){
    const p=aiCoord(from),profile=window.ZERO_CASE_ENEMY_REGISTRY.profile(e),out=[];if(!p)return out;
    for(const [dr,dc] of [[-1,0],[1,0],[0,-1],[0,1]]){
      let n=aiSlot(p.r+dr,p.c+dc);if(!n)continue;
      if(!aiBlocked(n)){if(!occupied.has(Number(n)))out.push(n);continue;}
      if(!profile.vaultObstacles)continue;
      // 獵食者把連續障礙視為一次翻越：沿同方向找到第一個可落腳格。
      let r=p.r+dr,c=p.c+dc;
      while((n=aiSlot(r,c))&&aiBlocked(n)){r+=dr;c+=dc;}
      if(n&&!occupied.has(Number(n)))out.push(n);
    }
    return out;
  }
  function aiChooseStepToward(e,goal){
    const start=Number(e?.slot);goal=Number(goal);if(!start||!goal||start===goal)return null;
    const occupied=new Set(aiAlive().filter(x=>x!==e).map(x=>Number(x.slot))),q=[start],prev=new Map([[start,null]]);let qi=0;
    while(qi<q.length){const cur=q[qi++];if(cur===goal)break;for(const n of aiStepOptions(e,cur,occupied)){if(prev.has(n))continue;prev.set(n,cur);q.push(n);}}
    if(prev.has(goal)){let cur=goal;while(prev.get(cur)!==null&&prev.get(cur)!==start)cur=prev.get(cur);if(prev.get(cur)===start)return cur;}
    const opts=aiStepOptions(e,start,occupied);opts.sort((a,b)=>aiDist(a,goal)-aiDist(b,goal));return opts[0]||null;
  }
  function aiChooseStep(e){
    const start=Number(e?.slot),goal=Number(S.playerSlot);if(!start||!goal||start===goal)return null;
    const occupied=new Set(aiAlive().filter(x=>x!==e).map(x=>Number(x.slot)));
    const q=[start],prev=new Map([[start,null]]);let qi=0;
    while(qi<q.length){
      const cur=q[qi++];if(cur===goal)break;
      for(const n of aiStepOptions(e,cur,occupied)){
        if(prev.has(n))continue;
        if(Number(n)===goal){prev.set(n,cur);continue;}
        prev.set(n,cur);q.push(n);
      }
    }
    if(prev.has(goal)){
      let cur=goal;while(prev.get(cur)!==null&&prev.get(cur)!==start)cur=prev.get(cur);
      if(prev.get(cur)===start&&cur!==goal)return cur;
    }
    const opts=aiStepOptions(e,start,occupied).filter(n=>n!==goal);
    opts.sort((a,b)=>aiDist(a,goal)-aiDist(b,goal));return opts[0]||null;
  }
  function aiHumanCoverValue(slot){
    const p=aiCoord(slot),map=S.combatMap;if(!p||!map)return 0;let value=0;
    for(const [dr,dc] of [[-1,0],[1,0],[0,-1],[0,1]]){const n=aiSlot(p.r+dr,p.c+dc);if(!n)continue;if(map.walls?.has?.(n))value=Math.max(value,2);else if(map.cover?.has?.(n))value=Math.max(value,1);}
    return value;
  }
  function aiHumanCornerValue(slot){
    const p=aiCoord(slot),map=S.combatMap;if(!p||!map)return 0;
    const blocked=(dr,dc)=>{const n=aiSlot(p.r+dr,p.c+dc);return !n||map.walls?.has?.(n)||map.cover?.has?.(n);};
    const vertical=blocked(-1,0)||blocked(1,0),horizontal=blocked(0,-1)||blocked(0,1);
    return vertical&&horizontal?2:(vertical||horizontal?1:0);
  }
  function aiHumanRangedAllies(e){return aiAlive().filter(x=>x!==e&&window.ZERO_CASE_ENEMY_REGISTRY.profile(x).family==='human'&&!!weapon(x.weapon));}
  function aiHumanCanShootFrom(e,slot){const gun=weapon(e?.weapon),player=Number(S.playerSlot);return !!gun&&aiDist(slot,player)<=Number(gun.combat?.range||0)&&(!window.combatHasLineOfSight||window.combatHasLineOfSight(slot,player)!==false);}
  function aiHumanFirelineAllies(e){return aiHumanRangedAllies(e).filter(a=>aiHumanCanShootFrom(a,Number(a.slot)));}
  function aiHumanIsFlanker(e){return e?._humanSquadRole==='flanker';}
  function aiBuildHumanSquadPlan(){
    for(const chief of aiAlive()){if(window.ZERO_CASE_ENEMY_REGISTRY.profile(chief).globalRadio&&aiCanSeePlayer(chief)){aiRememberVisual(chief,S.playerSlot);aiShareHumanIntel(chief,S.playerSlot);clog('<b>梟首・號令</b>：對講機通報了你的位置，劫匪正在組織進攻。');}}
    const humans=aiAlive().filter(x=>window.ZERO_CASE_ENEMY_REGISTRY.profile(x).family==='human'),gunners=humans.filter(x=>!!weapon(x.weapon)),melee=humans.filter(x=>!weapon(x.weapon));
    for(const h of humans){h._humanSquadRole='solo';h._humanSquadPlanRound=Number(SW.round||1);h._humanFlankSide=0;}
    if(gunners.length){
      const anchor=gunners.find(x=>aiHumanCanShootFrom(x,Number(x.slot)))||gunners[0];anchor._humanSquadRole='anchor';
      const candidates=gunners.filter(x=>x!==anchor),flanker=candidates[0]||null;
      if(flanker){flanker._humanSquadRole='flanker';const P=aiCoord(S.playerSlot),A=aiCoord(anchor.slot);if(P&&A){const dr=A.r-P.r,dc=A.c-P.c;flanker._humanFlankSide=Math.abs(dr)>=Math.abs(dc)?(dc>=0?-1:1):(dr>=0?-1:1);}}
      for(const g of candidates){if(g!==flanker)g._humanSquadRole='support';}
      for(const m of melee)m._humanSquadRole='ambusher';
    }
    return {humans,gunners,melee};
  }
  function aiHumanSquadRole(e){return e?._humanSquadRole||'solo';}
  function aiHumanCrossfireValue(e,slot){
    const allies=aiHumanRangedAllies(e),P=aiCoord(S.playerSlot),C=aiCoord(slot);if(!allies.length||!P||!C)return 0;let value=0;
    for(const ally of allies){const A=aiCoord(ally.slot);if(!A)continue;value+=Math.min(3,aiDist(slot,ally.slot));const sr=Math.sign(C.r-P.r),sc=Math.sign(C.c-P.c),ar=Math.sign(A.r-P.r),ac=Math.sign(A.c-P.c);if((sr&&ar&&sr!==ar)||(sc&&ac&&sc!==ac))value+=3;}
    return value;
  }
  function aiHumanScore(e,slot){
    const profile=window.ZERO_CASE_ENEMY_REGISTRY.profile(e),t=profile.tactics;if(!t)return -Infinity;
    const player=Number(S.playerSlot),d=aiDist(slot,player),firearm=weapon(e.weapon),range=Number(firearm?.combat?.range||0);let score=0;
    const los=!window.combatHasLineOfSight||window.combatHasLineOfSight(slot,player)!==false;
    if(firearm){
      const min=Math.max(1,Number(t.preferredMin||1)),max=Math.max(min,Number(t.preferredMax||min));
      if(d<min)score-=(min-d)*14;else if(d>max)score-=(d-max)*5;else score+=18;
      if(d<=range&&los)score+=34;else if(d<=range)score-=10;
      if(window.ZERO_CASE_BASE?.isHighGround?.(S.combatMap,slot))score+=Number(t.highGroundWeight||0);
      const cover=aiHumanCoverValue(slot);score+=cover*Number(t.coverWeight||0);score+=aiHumanCrossfireValue(e,slot)*Number(t.crossfireWeight||0);
      if(aiHumanSquadRole(e)==='flanker'&&Number(e._humanFlankSide||0)){const P=aiCoord(player),C=aiCoord(slot);if(P&&C){const side=Number(e._humanFlankSide),dr=C.r-P.r,dc=C.c-P.c;score+=(Math.abs(dr)>=Math.abs(dc)?Math.sign(dc):Math.sign(dr))===side?12:-6;}}
      const reloading=e.reloading===true||Number(e.enemyAmmo||0)<=0;if(reloading){score+=cover*Number(t.reloadCoverWeight||0)+d*Number(t.reloadDistanceWeight||0);if(los)score-=8;}
      return score;
    }
    const rangedAlly=aiHumanRangedAllies(e).length>0,corner=aiHumanCornerValue(slot);
    if(aiAdjacent(slot,player))score+=80;
    if(rangedAlly){
      const min=Number(t.ambushMin||2),max=Number(t.ambushMax||4);if(d>=min&&d<=max)score+=18;else if(d>max)score-=(d-max)*3;
      score+=corner*Number(t.ambushCornerWeight||0);if(!los)score+=Number(t.ambushHiddenWeight||0);else if(d>1)score-=14;
    }else score-=d*4;
    return score;
  }
  function aiHumanReachable(e,maxDepth){
    const start=Number(e?.slot),occupied=new Set(aiAlive().filter(x=>x!==e).map(x=>Number(x.slot))),q=[start],depth=new Map([[start,0]]),first=new Map([[start,start]]);let qi=0;
    while(qi<q.length){const cur=q[qi++],d=depth.get(cur)||0;if(d>=maxDepth)continue;for(const n of aiStepOptions(e,cur,occupied)){if(Number(n)===Number(S.playerSlot)||depth.has(n))continue;depth.set(n,d+1);first.set(n,cur===start?n:first.get(cur));q.push(n);}}
    return q.map(slot=>({slot,depth:depth.get(slot)||0,first:first.get(slot)||slot}));
  }
  function aiChooseHumanTacticalStep(e){
    const profile=window.ZERO_CASE_ENEMY_REGISTRY.profile(e),t=profile.tactics,start=Number(e?.slot);if(!t||!start)return null;
    const firearm=weapon(e.weapon),player=Number(S.playerSlot),d=aiDist(start,player),los=!window.combatHasLineOfSight||window.combatHasLineOfSight(start,player)!==false;
    if(firearm){
      const range=Number(firearm.combat?.range||0),reloading=e.reloading===true||Number(e.enemyAmmo||0)<=0;
      // 小隊計畫優先保留火力：anchor/support 有槍線就射；只有被全隊指定的單一 flanker 才可能犧牲射擊換角度。
      const role=aiHumanSquadRole(e),flanker=!reloading&&role==='flanker',hasShot=!reloading&&d<=range&&los;
      if(hasShot||reloading)return null;
      const candidates=aiHumanReachable(e,Math.max(1,Number(t.searchDepth||4)));let best=null,bestScore=aiHumanScore(e,start);
      for(const c of candidates){if(c.slot===start)continue;const cd=aiDist(c.slot,player),clos=!window.combatHasLineOfSight||window.combatHasLineOfSight(c.slot,player)!==false;if(!reloading&&!(cd<=range&&clos))continue;const score=aiHumanScore(e,c.slot)-c.depth*2;if(score>bestScore+(hasShot?18:2)){best=c;bestScore=score;}}
      return best?best.first:null;
    }
    if(aiAdjacent(start,player))return null;
    if(!aiHumanRangedAllies(e).length)return null;
    const currentLos=!window.combatHasLineOfSight||window.combatHasLineOfSight(start,player)!==false,currentCorner=aiHumanCornerValue(start),ambMin=Number(t.ambushMin||2),ambMax=Number(t.ambushMax||4);
    // 已躲在轉角／遮蔽物後且玩家尚未貼身：保持埋伏，不再像感染體一樣追出去。
    if(!currentLos&&currentCorner>0&&d>=ambMin&&d<=ambMax)return -1;
    const candidates=aiHumanReachable(e,Math.max(1,Number(t.searchDepth||5)));let best=null,bestScore=aiHumanScore(e,start);
    for(const c of candidates){if(c.slot===start)continue;const cd=aiDist(c.slot,player),clos=!window.combatHasLineOfSight||window.combatHasLineOfSight(c.slot,player)!==false,corner=aiHumanCornerValue(c.slot);if(clos||corner<=0||cd<ambMin||cd>ambMax)continue;const score=aiHumanScore(e,c.slot)-c.depth*2;if(score>bestScore+4){best=c;bestScore=score;}}
    return best?best.first:null;
  }
  function aiInvestigationGoal(e,goal){const start=Number(e.slot),q=[start],seen=new Set(q);let best=start,bestDist=aiDist(start,goal);for(let i=0;i<q.length;i++){const cur=q[i];if(cur===Number(goal))return Number(goal);for(const n of aiStepOptions(e,cur,new Set())){if(seen.has(n))continue;seen.add(n);q.push(n);const d=aiDist(n,goal);if(d<bestDist){best=n;bestDist=d;}}}return best;}
  function aiDamage(e){const min=Number(e?.damageMin||12),max=Number(e?.damageMax||min);return min+Math.floor(Math.random()*(Math.max(0,max-min)+1));}
  function aiHurt(d,text,options){
    const trueDamage=options?.trueDamage===true;let n=Math.max(0,Number(d)||0);if(!trueDamage&&S.defenseMode==='guard')n=Math.ceil(n*.45);if(!trueDamage&&S.defenseMode==='cover')n=Math.ceil(n*.55);
    window.zeroCaseClearWeaponAim?.();
    const beforeHp=S.hp;S.hp=clamp(S.hp-n,0,S.maxHp);(window.renderCombat||render12)();window.ZERO_CASE_HP_FEEDBACK?.showDamageFrom?.(beforeHp);playPlayerHurtSound();clog(text.replace('{d}',String(n)));
    if(S.hp>0&&S.hp<=Math.ceil(S.maxHp*.2))playLowHpSound();return n;
  }
  function combatFirearmTargetName(slot){
    const n=Number(slot);
    if(n===Number(S.playerSlot)) return String(S.role?.name||'調查員');
    try{
      const pool=[];
      if(Array.isArray(S.enemies))pool.push(...S.enemies);
      if(Array.isArray(S.allies))pool.push(...S.allies);
      const hit=pool.find(a=>Number(a?.slot)===n&&Number(a?.hp??1)>0);
      if(hit&&hit.name)return String(hit.name);
    }catch(_){}
    return '目標';
  }
  async function prepareEnemyAttack(e,target){
    const map=S.combatMap,from=Number(e.slot),valid=()=>S.combat&&S.combatMap===map&&S.hp>0&&Number(e.hp)>0&&Number(e.slot)===from;
    if(!valid())return false;
    window.ZERO_CASE_COMBAT?.beginPresentation?.(e);
    if(window.ZERO_CASE_VISIBILITY?.revealAttacker)window.ZERO_CASE_VISIBILITY.revealAttacker(map,e);else window.ZERO_CASE_VISIBILITY?.revealHighGroundAttacker?.(map,e);
    (window.renderCombat||render12)();
    if(!valid())return false;
    await window.ZERO_CASE_CAMERA?.focusSlot?.(from,'attack',false);
    await sleep(320);if(!valid())return false;
    if(aiDist(from,target)<=4)window.ZERO_CASE_CAMERA?.focusAttack?.(from,target);
    return valid();
  }
  async function aiAttack(e){
    const mapAtStart=S.combatMap,from=Number(e.slot),to=Number(S.playerSlot),d=aiDist(from,to),targetName=combatFirearmTargetName(to),valid=()=>S.combat&&S.combatMap===mapAtStart&&S.hp>0&&Number(e.hp)>0&&Number(e.slot)===from&&Number(S.playerSlot)===to;await sleep(120);
    if(!valid())return;
    window.ZERO_CASE_SHOOTING_VISUALS?.face?.(from,to);
    const enemyProfile=window.ZERO_CASE_ENEMY_REGISTRY.profile(e),firearm=weapon(e.weapon),zombieMelee=window.ZERO_CASE_ENEMY_REGISTRY.isInfected(e)&&!firearm;
    if(firearm&&Number(e.enemyAmmo||0)<=0)e.reloading=true;
    if((!firearm||!e.reloading)&&(!await prepareEnemyAttack(e,to)||Number(S.playerSlot)!==to))return;
    if(!firearm&&Number(enemyProfile.rangedRange||0)>0){
      window.ZERO_CASE_VISIBILITY?.revealHighGroundAttacker?.(S.combatMap,e);
      const attackFx=playZombieMeleeFeedback(e,from,to);
      const dealt=aiHurt(aiDamage(e),'<b>'+String(e.name||'收割者')+'</b>以延伸肢體撕裂你，造成 <b>{d}</b> 傷害。');
      window.ZERO_CASE_STATUS?.applyAttackPollution?.(e,'ranged',true);
      if(dealt>0&&enemyProfile.guaranteedInjury)window.ZERO_CASE_STATUS?.forceRandomInjury?.();
      await attackFx;return;
    }
    if(zombieMelee||e.weapon==='knife'){
      window.ZERO_CASE_VISIBILITY?.revealHighGroundAttacker?.(S.combatMap,e);
      const reaction=window.ZERO_CASE_SKILLS?.beforeEnemyMelee?.(e);if(reaction?.dodged){clog('<b>本能反制</b>：麥琪閃避了 '+String(e.name||'敵人')+' 的近戰攻擊並立即反擊。');return;}
      let raw=aiDamage(e);const hadNegativeStatus=enemyProfile.doubleDamageVsNegativeStatus&&window.ZERO_CASE_STATUS?.hasNegativeStatus?.();if(hadNegativeStatus)raw*=2;if(S.character==='maggie'&&window.ZERO_CASE_SKILLS?.learned?.('mag_grit')&&S.hp<=S.maxHp*.4)raw=Math.ceil(raw*.85);if(enemyProfile.rage&&Number(e.hp)<=Math.ceil(Number(e.maxHp)*enemyProfile.rage.hpRatio))raw=Math.ceil(raw*enemyProfile.rage.damageMultiplier);if(enemyProfile.surge&&Math.random()<enemyProfile.surge.chance)raw=Math.ceil(raw*enemyProfile.surge.damageMultiplier);
      window.ZERO_CASE_NOISE?.emit?.({slot:from,kind:'melee',source:'enemy',actor:e,label:'搏鬥聲'});let attackFx;if(zombieMelee){attackFx=playZombieMeleeFeedback(e,from,to);}else{if(window.ZERO_CASE_NOISE?.canPlayAction?.(from,8)!==false)playEnemyMeleeSound(e);attackFx=window.playEnemyAttackPictureFx?.(e,'melee',to);playMeleeFx(from,to);}
      const dealt=aiHurt(raw,zombieMelee?'<b>'+String(e.name||'感染者')+'</b>近距離爪擊你，造成 <b>{d}</b> 傷害。':'<b>'+String(e.name||'割喉者')+'</b>以獵刀攻擊，造成 <b>{d}</b> 傷害。');
      window.ZERO_CASE_STATUS?.applyAttackPollution?.(e,'melee',true);
      if(dealt>0&&String(S.equipment?.melee||'')==='冠軍指虎'&&S.knuckleCounterReady!==true){S.knuckleCounterReady=true;clog('<span class="ok"><b>冠軍指虎・還擊</b>已準備：下一次指虎攻擊將連續揮出兩拳。</span>');}
      if(dealt>0&&Number(enemyProfile.onMeleeHitApPenalty||0)>0){S.nextTurnApPenalty=Math.max(Number(S.nextTurnApPenalty||0),Number(enemyProfile.onMeleeHitApPenalty));clog('<span class="warn">震盪重擊：你的下一回合行動值 -1（不可疊加）。</span>');}
      if(enemyProfile.onMeleeHit&&Math.random()<enemyProfile.onMeleeHit.bleedingChance){S.conditions=S.conditions||{};S.conditions.bleeding=enemyProfile.onMeleeHit.bleedingTurns;clog('傷口被撕裂，你開始流血。');}
      if(enemyProfile.regeneration&&Math.random()<enemyProfile.regeneration.chance){e.hp=clamp(e.hp+enemyProfile.regeneration.amount,0,e.maxHp);clog('<b>'+String(e.name||'敵人')+'</b>恢復 '+enemyProfile.regeneration.amount+' HP。');}
      await attackFx;return;
    }
    if(firearm?.id==='beretta92f'){
      if(Number(e.enemyAmmo||0)<=0)e.reloading=true;
      if(e.reloading||Number(e.enemyAmmo||0)<=0){e.enemyAmmo=firearm.enemy.reloadAmount;e.reloading=false;window.ZERO_CASE_NOISE?.emit?.({slot:from,kind:'reload',source:'enemy',actor:e,label:'裝填聲'});(window.ZERO_CASE_NOISE?.canPlayAction?.(from,4)!==false?playEnemyPistolReloadSound((window.ZERO_CASE_NOISE?.actionVolume?.(from,4)??1)):null);clog('<b>'+e.name+'</b>更換貝瑞塔彈匣。');return;}
      window.ZERO_CASE_NOISE?.emitWeapon?.(from,e.weapon,'enemy',e);window.ZERO_CASE_VISIBILITY?.revealHighGroundAttacker?.(S.combatMap,e);const map=S.combatMap;
      for(let shot=0;shot<Number(enemyProfile.shotsPerAttack||1)&&Number(e.enemyAmmo)>0&&S.combat&&S.combatMap===map&&S.hp>0;shot++){
        e.enemyAmmo--;e.reloading=e.enemyAmmo<=0;(window.ZERO_CASE_NOISE?.canPlayAction?.(from,window.ZERO_CASE_NOISE.playerWeaponNoise(e.weapon))!==false?playGunSound(window.ZERO_CASE_NOISE?.actionVolume?.(from,window.ZERO_CASE_NOISE.playerWeaponNoise(e.weapon))??1):null);const pictureFx=window.playEnemyAttackPictureFx?.(e,'fire',to);
        await playGunFx(from,to,projectileDuration(from,to,650,'beretta92f'),{spread:Number(enemyProfile.shotsPerAttack||1)>1?shot+1:0});await pictureFx;
        if(!valid())return;
        if(d>4)window.ZERO_CASE_CAMERA?.focusPlayer?.();
        if(Math.random()<window.ZERO_CASE_WEAPON_REGISTRY.hitChance(firearm.id,d,'enemy'))aiHurt(aiDamage(e),firearm.name+'：命中 <b>'+targetName+'</b>，造成 <b>{d}</b> 傷害。');else clog(firearm.name+'：未命中 <b>'+targetName+'</b>。');
      }
      return;
    }
    if(firearm?.id==='sw_model10'){
      if(Number(e.enemyAmmo||0)<=0)e.reloading=true;
      if(e.reloading||Number(e.enemyAmmo||0)<=0){e.enemyAmmo=firearm.enemy.reloadAmount;e.reloading=false;window.ZERO_CASE_NOISE?.emit?.({slot:from,kind:'reload',source:'enemy',actor:e,label:'裝填聲'});if(window.playLocalSfx)(window.ZERO_CASE_NOISE?.canPlayAction?.(from,4)!==false?window.playLocalSfx('model10Cock',.95*(window.ZERO_CASE_NOISE?.actionVolume?.(from,4)??1)):null);clog('<b>'+String(e.name||'快槍手')+'</b>重新裝填左輪。');return;}
      window.ZERO_CASE_NOISE?.emitWeapon?.(from,e.weapon,'enemy',e);window.ZERO_CASE_VISIBILITY?.revealHighGroundAttacker?.(S.combatMap,e);
      const fireOne=async(second=false)=>{
        if(!valid()||Number(e.enemyAmmo||0)<=0)return false;e.enemyAmmo--;if(e.enemyAmmo<=0)e.reloading=true;if(window.playLocalSfx)(window.ZERO_CASE_NOISE?.canPlayAction?.(from,window.ZERO_CASE_NOISE.playerWeaponNoise(e.weapon))!==false?window.playLocalSfx('model10Fire',1*(window.ZERO_CASE_NOISE?.actionVolume?.(from,window.ZERO_CASE_NOISE.playerWeaponNoise(e.weapon))??1)):null);
        const pictureFx=window.playEnemyAttackPictureFx?.(e,'fire',to);
        const ms=typeof window.projectileDuration==='function'?window.projectileDuration(from,to,760,'pistol'):650;await playGunFx(from,to,ms,{spread:Number(enemyProfile.quickDraw?.maxDistance||0)>=d&&(Number(e.enemyAmmo)>0||second)?(second?2:1):0});await pictureFx;
        if(!valid())return false;
        if(d>4)window.ZERO_CASE_CAMERA?.focusPlayer?.();
        const base=window.ZERO_CASE_WEAPON_REGISTRY.hitChance(firearm.id,d,'enemy'),chance=Math.max(0,base-(second?Number(enemyProfile.quickDraw?.secondShotPenalty||0):0));
        if(Math.random()<chance)aiHurt(aiDamage(e),firearm.name+'：命中 <b>'+targetName+'</b>，造成 <b>{d}</b> 傷害。');else clog(firearm.name+'：未命中 <b>'+targetName+'</b>。');return true;
      };
      if(!await fireOne(false))return;
      const canQuick=d<=Number(enemyProfile.quickDraw?.maxDistance||0)&&Number(e.enemyAmmo||0)>=1;
      if(canQuick){clog('<b>'+String(e.name||'快槍手')+'</b>發動快槍，立即補上第二發！');await fireOne(true);}
      return;
    }
    if(firearm?.id==='hr_topper88'){
      if(e.reloading||Number(e.enemyAmmo||0)<=0){e.enemyAmmo=firearm.enemy.reloadAmount;e.reloading=false;window.ZERO_CASE_NOISE?.emit?.({slot:from,kind:'reload',source:'enemy',actor:e,label:'裝填聲'});if(window.playShotgunSfx)(window.ZERO_CASE_NOISE?.canPlayAction?.(from,4)!==false?window.playShotgunSfx('cock',.9*(window.ZERO_CASE_NOISE?.actionVolume?.(from,4)??1)):null);clog('<b>'+String(e.name||'索命客')+'</b>重新裝填單管霰彈槍。');return;}
      window.ZERO_CASE_NOISE?.emitWeapon?.(from,e.weapon,'enemy',e);window.ZERO_CASE_VISIBILITY?.revealHighGroundAttacker?.(S.combatMap,e);e.enemyAmmo=0;e.reloading=true;const chance=window.ZERO_CASE_WEAPON_REGISTRY.hitChance(firearm.id,d,'enemy');let raw=0,hits=0;
      for(let i=0;i<firearm.combat.pellets;i++)if(Math.random()<chance){hits++;raw+=aiDamage(e);}if(window.playShotgunSfx)(window.ZERO_CASE_NOISE?.canPlayAction?.(from,window.ZERO_CASE_NOISE.playerWeaponNoise(e.weapon))!==false?window.playShotgunSfx('fire',1*(window.ZERO_CASE_NOISE?.actionVolume?.(from,window.ZERO_CASE_NOISE.playerWeaponNoise(e.weapon))??1)):null);
      const pictureFx=window.playEnemyAttackPictureFx?.(e,'fire',to);
      const ms=typeof window.projectileDuration==='function'?window.projectileDuration(from,to,760,'shotgun'):790;await playShotgunFx(from,to,ms);await pictureFx;
      if(!valid())return;
      if(d>4)window.ZERO_CASE_CAMERA?.focusPlayer?.();
      if(raw>0){const dealt=aiHurt(raw,firearm.name+'：命中 <b>'+targetName+'</b>，命中 <b>'+hits+' 發</b>，造成 <b>{d}</b> 傷害。');if(dealt>0&&Math.random()<Number(enemyProfile.injuryChance||0))window.ZERO_CASE_STATUS?.forceRandomInjury?.(Math.random(),String(e.name||'索命客')+'的霰彈');}else clog(firearm.name+'：未命中 <b>'+targetName+'</b>。');return;
    }
    if(firearm?.id==='win_model70'){
      if(e.reloading){e.enemyAmmo=Number(firearm.enemy.magCapacity||firearm.enemy.reloadAmount||5);e.reloading=false;window.ZERO_CASE_NOISE?.emit?.({slot:from,kind:'reload',source:'enemy',actor:e,label:'裝填聲'});if(window.playLocalSfx)(window.ZERO_CASE_NOISE?.canPlayAction?.(from,4)!==false?window.playLocalSfx('oldHunterBolt',.95*(window.ZERO_CASE_NOISE?.actionVolume?.(from,4)??1)):null);if(window.ZERO_CASE_VISIBILITY?.isCurrentlyVisible?.(S.combatMap,e.slot))clog('<b>'+String(e.name||'老獵人')+'</b>完成步槍裝填。');return;}
      window.ZERO_CASE_NOISE?.emitWeapon?.(from,e.weapon,'enemy',e);window.ZERO_CASE_VISIBILITY?.revealHighGroundAttacker?.(S.combatMap,e);e.enemyAmmo=Math.max(0,Number(e.enemyAmmo||0)-1);e.reloading=e.enemyAmmo<=0;if(window.playLocalSfx)(window.ZERO_CASE_NOISE?.canPlayAction?.(from,window.ZERO_CASE_NOISE.playerWeaponNoise(e.weapon))!==false?window.playLocalSfx('oldHunterFire',1*(window.ZERO_CASE_NOISE?.actionVolume?.(from,window.ZERO_CASE_NOISE.playerWeaponNoise(e.weapon))??1)):null);
      const pictureFx=window.playEnemyAttackPictureFx?.(e,'fire',to);
      const ms=typeof window.projectileDuration==='function'?window.projectileDuration(from,to,760,'pistol'):760;await playGunFx(from,to,ms);await pictureFx;if(!valid())return;if(d>4)window.ZERO_CASE_CAMERA?.focusPlayer?.();const chance=window.ZERO_CASE_WEAPON_REGISTRY.hitChance(firearm.id,d,'enemy');
      if(Math.random()<chance)aiHurt(aiDamage(e),firearm.name+'：命中 <b>'+targetName+'</b>，造成 <b>{d}</b> 傷害。',{trueDamage:firearm.combat?.armorPiercing===true});else clog(firearm.name+'：未命中 <b>'+targetName+'</b>。');
      return;
    }
  }
  function aiPerception(e){return window.ZERO_CASE_ENEMY_REGISTRY?.profile?.(e)?.perception||{};}
  function aiHasLos(from,to){return !window.combatHasLineOfSight||window.combatHasLineOfSight(Number(from),Number(to))!==false;}
  function aiCanSeePlayer(e){const p=aiPerception(e),range=Math.max(0,Number(p.visionRange||0));return range>0&&aiDist(Number(e.slot),Number(S.playerSlot))<=range&&aiHasLos(e.slot,S.playerSlot);}
  function aiClearSearch(e){if(!e)return;e._searchOriginSlot=0;e._searchStartedRound=0;e._searchTurnsRemaining=0;e._searchLastRound=0;e._searchRadius=0;e._searchVisited=null;}
  function aiRememberVisual(e,slot){aiClearSearch(e);e._heardNoiseSlot=0;e._lastKnownPlayerSlot=Number(slot);e._lastSeenPlayerRound=Number(SW.round||1);e._lastKnownSource='visual';}
  function aiShareHumanIntel(observer,slot){const p=aiPerception(observer),range=Math.max(0,Number(p.communicationRange||7)),round=Number(SW.round||1);let sent=0;for(const ally of aiAlive()){if(ally===observer||window.ZERO_CASE_ENEMY_REGISTRY.profile(ally).family!=='human'||(!window.ZERO_CASE_ENEMY_REGISTRY.profile(observer).globalRadio&&aiDist(observer.slot,ally.slot)>range))continue;aiClearSearch(ally);ally._heardNoiseSlot=0;ally._lastKnownPlayerSlot=Number(slot);ally._lastSeenPlayerRound=round;ally._lastKnownSource='radio';sent++;}if(sent&&window.ZERO_CASE_ENEMY_REGISTRY.profile(observer).globalRadio)window.ZERO_CASE_COMBAT_AUDIO_CUES?.radio?.(observer);}
  function aiFreshIntel(e){if(e._lastKnownPlayerSlot)return {slot:Number(e._lastKnownPlayerSlot),source:String(e._lastKnownSource||'visual')};if(e._heardNoiseSlot)return {slot:Number(e._heardNoiseSlot),source:'hearing'};return null;}
  function aiBeginSearch(e,origin){e._heardNoiseSlot=0;e._lastKnownPlayerSlot=0;const p=aiPerception(e),turns=Math.max(1,Number(p.searchTurns||3)),radius=Math.max(1,Number(p.searchRadius||1));e._searchOriginSlot=Number(origin);e._searchStartedRound=Number(SW.round||1)+1;e._searchTurnsRemaining=turns;e._searchLastRound=Number(SW.round||1);e._searchRadius=radius;e._searchVisited=[Number(e.slot)];}
  function aiSearchStep(e){const origin=Number(e?._searchOriginSlot||0);if(!origin)return null;const round=Number(SW.round||1),started=Number(e._searchStartedRound||round),turns=Math.max(1,Number(aiPerception(e).searchTurns||3));e._searchTurnsRemaining=Math.max(0,Math.min(turns,turns-Math.max(0,round-started)));e._searchLastRound=round;if(round-started>=turns){aiClearSearch(e);e._heardNoiseSlot=0;e._lastKnownPlayerSlot=0;return null;}const radius=Math.max(1,Number(e._searchRadius||aiPerception(e).searchRadius||1)),occupied=new Set(aiAlive().filter(x=>x!==e).map(x=>Number(x.slot))),visited=new Set(Array.isArray(e._searchVisited)?e._searchVisited.map(Number):[]),opts=aiStepOptions(e,Number(e.slot),occupied).filter(n=>aiDist(n,origin)<=radius&&Number(n)!==Number(S.playerSlot));if(!opts.length)return null;opts.sort((a,b)=>(visited.has(a)?1:0)-(visited.has(b)?1:0)||aiDist(b,origin)-aiDist(a,origin)||a-b);const next=opts[0];visited.add(Number(next));e._searchVisited=Array.from(visited);return next;}
  function clearHunterAim(e){if(!e)return;e._hunterAimRound=0;e._hunterAimSlot=0;(window.renderCombat||render12)();}
  function beginHunterAim(e){e._hunterAimRound=Number(SW.round||1);e._hunterAimSlot=Number(S.playerSlot);(window.renderCombat||render12)();}
  function artillerySlots(center){
    const c=Number(center||0),rc=window.gridRC?.(c);if(!rc)return [c].filter(Boolean);
    const out=[c],dirs=[[1,0],[-1,0],[0,1],[0,-1]];
    for(const [dr,dc] of dirs){const n=window.gridSlot?.(rc.r+dr,rc.c+dc);if(Number.isInteger(n)&&n>0&&!out.includes(n))out.push(n);}
    return out;
  }
  async function resolveArtillery(e,profile){
    const target=Number(e._artilleryTargetSlot||0);if(!target)return false;
    const map=S.combatMap;
    const blast=artillerySlots(target),released=Object.assign({_noiseActor:e},e);
    if(e.hp<=0)return false;
    if(!await prepareEnemyAttack(e,target))return false;
    await playZombieAttackFx(released,'throw',Number(released.slot));
    if(!S.combat||S.combatMap!==map||S.hp<=0)return false;
    window.ZERO_CASE_CAMERA?.focusArtillery?.(target,blast);
    e._artilleryTargetSlot=0;(window.renderCombat||render12)();await sleep(260);
    if(!S.combat||S.combatMap!==map||S.hp<=0)return false;
    let committed=false;
    const commitImpact=()=>{
      if(committed||!S.combat||S.combatMap!==map||S.hp<=0)return;committed=true;window.ZERO_CASE_NOISE?.emit?.({slot:target,kind:'impact',source:'environment',actor:e,label:'墜落聲'});
      clog('<b>'+String(e.name||'孵化者')+'</b>拋出的腐殖體墜落，腐殖迅速向周圍擴散！');
      if(blast.includes(Number(S.playerSlot))){const dealt=aiHurt(aiDamage(e),'腐殖擴散命中你，造成 <b>{d}</b> 傷害。');window.ZERO_CASE_STATUS?.applyAttackPollution?.(e,'artillery',true);if(dealt>0)window.ZERO_CASE_STATUS?.applyArtilleryDebuff?.(profile.artillery?.debuffChance??.35);(window.renderCombat||render12)();}
      else clog('<span class="ok">你已離開腐殖擴散區。</span>');
    };
    const attackFx=playZombieAttackFx(released,'fall',target,{spreadSlots:blast,onImpact:commitImpact});
    await attackFx;commitImpact();return true;
  }
  async function aiAction(e){
    const endPresentation=window.ZERO_CASE_COMBAT?.presentationScope?.(e);
    try{
    if(!e||!S.combat||S.hp<=0||Number(e.hp)<=0)return;
    aiSanitizePositions();
    const from=Number(e.slot),player=Number(S.playerSlot),d=aiDist(from,player),firearm=weapon(e.weapon),ranged=!!firearm;
    if(firearm&&(e.reloading===true||Number(e.enemyAmmo||0)<=0)){clearHunterAim(e);e.reloading=true;await aiAttack(e);return;}
    const profile=window.ZERO_CASE_ENEMY_REGISTRY.profile(e),perception=aiPerception(e),seesPlayer=aiCanSeePlayer(e);
    if(profile.molotov&&Number.isInteger(e._molotovTargetSlot)){
      const target=e._molotovTargetSlot,map=S.combatMap,released=Object.assign({_noiseActor:e},e);e._molotovTargetSlot=null;
      if(window.ZERO_CASE_TERRAIN?.canThrow?.(from,target)===false){(window.renderCombat||render12)();return;}
      if(!await prepareEnemyAttack(e,target))return;
      await window.ZERO_CASE_COMBAT_RUNTIME.playMolotovFx(released,target,()=>{if(S.combat&&S.combatMap===map&&S.hp>0)window.ZERO_CASE_COMBAT_RUNTIME.resolveMolotovImpact(released,target);});
      if(window.zeroCaseWaitForCombatFloatSettled)await window.zeroCaseWaitForCombatFloatSettled();return;
    }
    if(profile.artillery&&e._artilleryTargetSlot){await resolveArtillery(e,profile);if(window.zeroCaseWaitForCombatFloatSettled)await window.zeroCaseWaitForCombatFloatSettled();return;}
    // cinematic visibility remains player-owned: enemy perception must never reveal a hidden enemy through camera movement.
    const enemyVisible=!!window.ZERO_CASE_VISIBILITY?.isCurrentlyVisible?.(S.combatMap,from);
    await sleep(enemyVisible?320:90);if(!S.combat||S.hp<=0||e.hp<=0)return;

    if(seesPlayer){aiRememberVisual(e,player);if(profile.family==='human')aiShareHumanIntel(e,player);}

    if(profile.molotov){
      const reported=aiFreshIntel(e),seenRound=Number(e._lastSeenPlayerRound),round=Number(SW.round||1);
      // 同輪或上一輪的隊友目擊通報，照顧行動排序；舊記憶與聲響僅供原搜索流程。
      const freshReport=reported?.source==='radio'&&Number.isInteger(seenRound)&&seenRound>=round-1&&seenRound<=round;
      const intel=seesPlayer?{slot:player}:(freshReport?reported:null),goal=intel?Number(intel.slot):null;
      if(seesPlayer&&aiAdjacent(from,player)){await aiAttack(e);if(window.zeroCaseWaitForCombatFloatSettled)await window.zeroCaseWaitForCombatFloatSettled();return;}
      if(Number.isInteger(goal)&&aiDist(from,goal)<=profile.molotov.range&&window.ZERO_CASE_TERRAIN?.canThrow?.(from,goal)!==false){e._molotovTargetSlot=goal;clog('<span class="warn"><b>縱火客</b>瞄準了你的位置。</span>');(window.renderCombat||render12)();return;}
    }

    // Old Hunter: 8-tile acquisition/search, 7-tile confirmation. A confirmed shot always telegraphs for one enemy action first.
    if(e.weapon==='win_model70'){
      const confirmRange=Math.max(1,Number(perception.confirmRange||7)),confirmed=seesPlayer&&d<=confirmRange&&aiHasLos(from,player);
      if(e.reloading===true||Number(e.enemyAmmo||0)<=0){clearHunterAim(e);await aiAttack(e);if(window.zeroCaseWaitForCombatFloatSettled)await window.zeroCaseWaitForCombatFloatSettled();return;}
      if(Number(e._hunterAimRound||0)>0){
        const stillValid=confirmed&&d<=Number(firearm?.combat?.range||0);
        if(stillValid){clearHunterAim(e);await aiAttack(e);if(window.zeroCaseWaitForCombatFloatSettled)await window.zeroCaseWaitForCombatFloatSettled();return;}
        clearHunterAim(e);
      }
      if(confirmed&&e.reloading!==true&&Number(e.enemyAmmo||0)>0){beginHunterAim(e);return;}
    }

    // Without current visual confirmation, enemies may only act on remembered intel/noise; never on live S.playerSlot.
    if(!seesPlayer){
      const intel=aiFreshIntel(e),goal=intel?aiInvestigationGoal(e,Number(intel.slot)):0;
      if(intel&&from===goal){if(intel.source==='hearing')e._heardNoiseSlot=0;else e._lastKnownPlayerSlot=0;aiBeginSearch(e,from);return;}
      const investigate=intel?aiChooseStepToward(e,goal):aiSearchStep(e);if(!investigate)return;
      e._nextCombatStep=investigate;(window.renderCombat||render12)();await sleep(120);if(!S.combat||S.hp<=0||e.hp<=0)return;
      if(Number(investigate)!==player&&!aiAlive().some(x=>x!==e&&Number(x.slot)===Number(investigate))&&!aiBlocked(investigate)){window.ZERO_CASE_SHOOTING_VISUALS?.move?.(e,from,investigate);e.slot=investigate;window.ZERO_CASE_COMBAT_RUNTIME?.applyGroundFireEntry?.(e,from,investigate);e._nextCombatStep=0;e._movedCombatRound=Number(SW.round||1);if(window.ZERO_CASE_NOISE?.canPlayAction?.(e.slot,8,'movement')!==false)playStepSound(window.ZERO_CASE_NOISE?.actionVolume?.(e.slot,8,'movement')??1,e);window.ZERO_CASE_NOISE?.hiddenEnemyMovement?.(e);(window.renderCombat||render12)();await sleep(160);}else e._nextCombatStep=0;
      return;
    }

    if(profile.artillery&&d<=Number(profile.artillery.range||5)){
      e._artilleryTargetSlot=player;clog('<span class="danger">☣ <b>'+String(e.name||'孵化者')+'</b>鎖定了你的位置，準備投擲腐殖體。</span>');(window.renderCombat||render12)();return;
    }
    const canShoot=ranged&&d<=firearm.combat.range&&aiHasLos(from,player);
    const canSpecialRanged=!ranged&&Number(profile.rangedRange||0)>0&&d<=Number(profile.rangedRange)&&aiHasLos(from,player);
    const meleeRange=Math.max(1,Number(profile.meleeRange||1));
    const canMelee=!ranged&&(aiAdjacent(from,player)||(meleeRange>1&&d<=meleeRange));
    const humanTactical=profile.family==='human'?aiChooseHumanTacticalStep(e):null;
    if(humanTactical===-1)return;
    if(!humanTactical&&(canMelee||canShoot||canSpecialRanged)){await aiAttack(e);if(window.zeroCaseWaitForCombatFloatSettled)await window.zeroCaseWaitForCombatFloatSettled();return;}
    const next=humanTactical||aiChooseStep(e);if(!next){clog('<b>'+e.name+'</b>無法找到通往你的路。');return;}
    e._nextCombatStep=next;(window.renderCombat||render12)();await sleep(180);
    if(!S.combat||S.hp<=0||e.hp<=0)return;
    if(Number(next)===player||aiAlive().some(x=>x!==e&&Number(x.slot)===Number(next))||aiBlocked(next)){e._nextCombatStep=0;return;}
    window.ZERO_CASE_SHOOTING_VISUALS?.move?.(e,from,next);e.slot=next;window.ZERO_CASE_COMBAT_RUNTIME?.applyGroundFireEntry?.(e,from,next);e._nextCombatStep=0;e._movedCombatRound=Number(SW.round||1);if(window.ZERO_CASE_NOISE?.canPlayAction?.(e.slot,8,'movement')!==false)playStepSound(window.ZERO_CASE_NOISE?.actionVolume?.(e.slot,8,'movement')??1,e);window.ZERO_CASE_NOISE?.hiddenEnemyMovement?.(e);(window.renderCombat||render12)();await sleep(220);
    }finally{endPresentation?.();}
  }
  window.moveEnemyTowardPlayer=function(e){const n=aiChooseStep(e);if(!n)return false;e._nextCombatStep=n;return true;};
  window.__zeroCaseTerrainMoveEnemy=window.moveEnemyTowardPlayer;
  window.enemyAttack=aiAction;
  async function enemyTurn(){
    if(!S.combat||SW.busy)return;SW.busy=true;clearCombatMenus();SW.turnOwner='enemy';(window.renderCombat||render12)();
    window.ZERO_CASE_NOISE?.refreshPersistentSources?.();aiSanitizePositions();aiBuildHumanSquadPlan();
    const actingEnemies=aiAlive().slice();
    for(const [enemyIndex,e] of actingEnemies.entries()){
      if(!S.combat||S.hp<=0)break;e._movedCombatRound=0;e._nextCombatStep=0;
      const profile=window.ZERO_CASE_ENEMY_REGISTRY.profile(e);const actions=Math.max(1,Number(profile.actionsPerTurn||1),profile.bloodFrenzy?2:1);
      for(let action=0;action<actions;action++){
        if(action>0&&profile.bloodFrenzy&&Number(profile.actionsPerTurn||1)<2&&!window.ZERO_CASE_STATUS?.hasNegativeStatus?.())break;
        if(!S.combat||S.hp<=0||Number(e.hp)<=0)break;
        try{await aiAction(e);}catch(err){console.error('[ZeroCase canonical enemy AI]',err);clog('<span class="danger">敵人行動發生錯誤，已跳過。</span>');break;}
        (window.renderCombat||render12)();
      }
      const next=actingEnemies.slice(enemyIndex+1).find(actor=>Number(actor.hp)>0);
      if((!SW.cameraManual||(SW.cameraFocusSlot!=null&&SW.cameraMode!=='manual'))&&S.combat&&S.hp>0&&(!next||window.ZERO_CASE_VISIBILITY?.isCurrentlyVisible?.(S.combatMap,Number(next.slot))!==true))window.ZERO_CASE_CAMERA?.focusPlayer?.();
      (window.renderCombat||render12)();
    }
    S.defenseMode=null;if(S.hp<=0){SW.busy=false;(window.renderCombat||render12)();handlePlayerDeath();return;}if(!aiAlive().length){SW.busy=false;window.zeroCaseEnterClearedBattlefield?.({consumeAction:false,announce:true});return;}
    const statusEnd=window.ZERO_CASE_STATUS?.processEndOfRound?.()||{dead:false};
    (window.renderCombat||render12)();
    if(S.hp<=0||statusEnd.dead){SW.busy=false;handlePlayerDeath();return;}
    const apPenalty=Math.max(0,Number(S.nextTurnApPenalty||0));window.ZERO_CASE_PLAYER_ACTIONS.beginPlayerTurn(S);
    if(apPenalty>0)clog('<span class="warn">震盪仍在影響你：本回合行動值 -'+apPenalty+'。</span>');
    if(S.hp<=0){SW.busy=false;handlePlayerDeath();return;}
    window.ZERO_CASE_SKILLS?.beginPlayerTurn?.();SW.round=Number(SW.round||1)+1;SW.turnOwner='player';SW.busy=false;
    if((!SW.cameraManual||(SW.cameraFocusSlot!=null&&SW.cameraMode!=='manual'))&&window.__zeroCaseFocusPlayerCombat)await window.__zeroCaseFocusPlayerCombat();(window.renderCombat||render12)();
  }

  window.ZERO_CASE_SKILL_RUNTIME=Object.freeze({
    comboTargetValid,
    beginFreeMove:function(id){if(id!=='mag_pursuit'||!S.combat||SW.busy||SW.turnOwner!=='player'||window.ZERO_CASE_STATUS?.hasFootInjury())return false;const p=window.gridRC?.(Number(S.playerSlot));if(!p)return false;const slots=[[-1,0],[1,0],[0,-1],[0,1]].map(([dr,dc])=>window.gridSlot?.(p.r+dr,p.c+dc));if(!slots.some(slot=>slot&&!window.isBlocked12?.(slot)&&!aliveEnemies().some(e=>Number(e.slot)===slot)))return false;S.skillState.pursuitMovePending=true;SW.moveMode=true;return true;},
    hasEnemyWithin:function(range){return aiAlive().some(e=>aiDist(S.playerSlot,e.slot)<=Number(range));},
    beginTargeted:function(id){if(!S.combat||SW.busy||SW.turnOwner!=='player')return false;SW.pendingAttack='skill:'+id;clog('技能已就緒：請選擇目標。');(window.renderCombat||render12)();return {ok:true};},
    counterMelee:function(e){if(!e||Number(e.hp)<=0)return 0;let raw=18+Math.floor(Math.random()*13)+(S.role?.meleeBonus||0);const d=applyPlayerDamageToEnemy(e,raw,'melee');playPlayerMeleeSound();playMeleeFx(Number(S.playerSlot),Number(e.slot));if(d>0)showDamagePopup(Number(e.slot),d);clog('反擊命中 <b>'+e.name+'</b>，造成 <b>'+d+'</b> 傷害。');if(e.hp<=0)window.zeroCaseQueueEnemyDeath?.(e);return d;}
  });
  // 動畫攻擊與敵方回合只註冊 provider；公開入口由 combat-controller.js 統一轉送。
  window.ZERO_CASE_COMBAT_CINEMATIC=Object.freeze({selectCombatTarget,enemyTurn});

})();
