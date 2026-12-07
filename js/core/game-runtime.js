

const $=id=>document.getElementById(id);
const logObserver=new MutationObserver(()=>forceLogBottom());
if($("log")) logObserver.observe($("log"),{childList:true,subtree:true});
const combatLogObserver=new MutationObserver(()=>scrollLogsToBottom());
if($("combatLog")) combatLogObserver.observe($("combatLog"),{childList:true,subtree:true});

window.addEventListener("resize",()=>forceLogBottom());
document.addEventListener("visibilitychange",()=>{if(!document.hidden)forceLogBottom();});
const S={hp:200,maxHp:200,stamina:100,maxStamina:100,actionPoints:2,maxActionPoints:2,ammo:6,reserveAmmo:0,spareMagazines:0,magCapacity:15,med:1,place:"",time:23*60+47,room:"",visited:{},flags:{},enemy:null,combat:false,hidden:false,character:null,role:null,ownedItems:{},weaponAmmo:{pistol:{ammo:15,reserve:30,spareMagazines:2,magCapacity:15},mp5:{ammo:0,reserve:0,spareMagazines:0,magCapacity:30},fal:{ammo:0,reserve:0,spareMagazines:0,magCapacity:20},shotgun:{ammo:8,reserve:30,spareMagazines:0,magCapacity:8},model70:{ammo:0,reserve:0,spareMagazines:0,magCapacity:5}},conditions:{bleeding:0,bleedingStacks:0,handInjury:false,footInjury:false,torsoInjury:false,headInjury:false,headInjuryTurns:0,infection:0},bandages:2,splints:1,antibiotics:1,painkillers:0,traumaKits:0,painkillerTurns:0,knuckleCounterReady:false,equipment:{melee:"",firearm:"",head:"無",torso:"",hands:"無",feet:""},defenseMode:null,saveRibbons:3,playerSlot:13,enemiesDefeated:0,actionsTaken:0,investigations:0,combatLoot:[],level:20,skillPoints:19,spentSkills:{},skillCooldowns:{},skillState:{},regionState:{activeTheme:'',activeNode:'',nodes:{}},worldState:{flags:{},knownThemes:{},unlockedThemes:{},discoveredSecrets:{},changedNodes:{}}};
// v5.3.191：跨模組只能讀取這一個正式狀態物件；禁止各模組自行建立第二份 S。
window.S=S;
window.ZERO_CASE_COMBAT_PORTRAITS=Object.freeze({maggie:'assets/characters/maggie-combat.png'});
let selectedItem=null;
let activeTarget=0;
let encounterMode="encounter";
const PLAYER_PORTRAITS={"liao":"assets/extracted/images/game-runtime-001.png","maggie":"assets/extracted/images/game-runtime-002.png"};


function forceLogBottom(){
  const el=$("log");
  if(!el)return;
  requestAnimationFrame(()=>{
    el.scrollTop=el.scrollHeight;
    setTimeout(()=>{el.scrollTop=el.scrollHeight},30);
  });
}
function scrollLogsToBottom(){
  forceLogBottom();
  const b=$("combatLog");
  if(b) requestAnimationFrame(()=>{b.scrollTop=b.scrollHeight});
}
function log(t){const e=document.createElement("p");e.innerHTML=t;const box=$("log");box.appendChild(e);requestAnimationFrame(()=>{box.scrollTop=box.scrollHeight});setTimeout(()=>{box.scrollTop=box.scrollHeight},40)}
function clog(t){const e=document.createElement("p");e.innerHTML=t;$("combatLog").appendChild(e);$("combatLog").scrollTop=$("combatLog").scrollHeight}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function timeText(){
let h=Math.floor(S.time/60)%24,m=S.time%60;
return String(h).padStart(2,"0")+":"+String(m).padStart(2,"0");
}
const CHARACTERS={
liao:{name:"了白",title:"事件調查員",start:"terrain-test",place:"空白測試場",ammo:15,reserveAmmo:30,spareMagazines:2,magCapacity:15,meleeBonus:0,shootBonus:12,intro:"你是了白，專門處理異常事件。槍械是你最熟悉的工具。"},
maggie:{name:"麥琪",title:"律師",start:"hotel",place:"廢棄旅館 3 樓",ammo:15,reserveAmmo:30,spareMagazines:2,magCapacity:15,meleeBonus:0,shootBonus:0,intro:"麥琪是一名律師。工作之外，她對地下格鬥場有著異常的興趣，曾多次登台參與近身格鬥。「冠軍指虎」正是她在一次地下擂台賽中贏來的戰利品。"}
};
function chooseCharacter(id){
if(window.__zeroCaseTransitionLock && window.__zeroCaseCharacterPending!==id)return;
if(S.character)return;
const c=CHARACTERS[id];if(!c)return;
if(!window.__zeroCaseCharacterPending){
  window.__zeroCaseCharacterPending=id;
  if(window.showZeroCaseCharacterConfirm) window.showZeroCaseCharacterConfirm(id,c);
  return;
}
clearWeaponAim();S.character=id;S.level=20;S.skillPoints=19;S.spentSkills={};S.skillCooldowns={};S.skillState={};S.role=c;S.room=c.start;S.place=c.place;S.hp=200;S.maxHp=200;S.ammo=id==="maggie"?0:c.ammo;S.reserveAmmo=id==="maggie"?0:Number(c.reserveAmmo||0);S.spareMagazines=0;S.magCapacity=id==="maggie"?0:Number(c.magCapacity||15);S.time=23*60+47;
S.equipment={melee:id==="maggie"?"冠軍指虎":"野戰軍刀",firearm:id==="maggie"?"無":"貝瑞塔 92F",head:"無",torso:id==="liao"?"調查員外套":"律師外套",hands:"無",feet:"戰術靴"};S.ownedItems=id==="maggie"?{championKnuckles:1}:{fieldKnife:1,beretta92f:1};S.weaponAmmo={pistol:{ammo:id==="maggie"?0:15,reserve:id==="maggie"?0:30,spareMagazines:id==="maggie"?0:2,magCapacity:15},mp5:{ammo:0,reserve:0,spareMagazines:0,magCapacity:30},fal:{ammo:0,reserve:0,spareMagazines:0,magCapacity:20},shotgun:{ammo:0,reserve:0,spareMagazines:0,magCapacity:8},model500:{ammo:0,reserve:0,spareMagazines:0,magCapacity:5},model70:{ammo:0,reserve:0,spareMagazines:0,magCapacity:5}};S.conditions={bleeding:0,handInjury:false,footInjury:false,torsoInjury:false,headInjury:false,infection:0};S.med=id==="maggie"?0:1;S.bandages=id==="maggie"?3:2;S.splints=id==="maggie"?2:1;S.antibiotics=1;S.painkillers=id==="maggie"?1:0;S.traumaKits=0;S.medicalBags=[];S.traumaKitCharges=[];S.painkillerTurns=0;S.knuckleCounterReady=false;S.defenseMode=null;S.saveRibbons=id==="maggie"?0:3;S.combatLoot=[];syncCurrentWeaponAmmo();
$("characterSelect").style.display="none";$("app").style.display="none";
log("<span class='ok'>"+c.name+"｜"+c.title+"</span>："+c.intro);
log(id==="maggie"?"你在<span class='warn'>廢棄旅館三樓</span>醒來。先找到下樓的路，搜集能保命的物資。":"你進入<span class='warn'>空白測試場</span>。");
(async()=>{
  try{
    S.room=id==='maggie'?'hotel':'terrain-test';S.place=id==='maggie'?'廢棄旅館 3 樓':'空白測試場';
    if(id==='maggie'){if(!window.ZERO_CASE_REGIONS?.openNode?.('hotel_3f'))throw new Error('廢棄旅館三樓尚無法進入');}
    else await window.ZERO_CASE_TERRAIN.startCombat({testScene:true,enemyType:'none'});
    if(S.combat)return;
    $("app").style.display="block";render();
  }catch(err){
    console.error('[ZeroCase opening flow]',err);
    $("app").style.display="block";render();
    log("<span class='danger'>開場流程發生錯誤，已回到一般調查頁。</span>");
  }
})();
}
function showStart(){
if(S.character){$("characterSelect").style.display="none";$("app").style.display="block"}else{$("characterSelect").style.display="flex";$("app").style.display="none"}
}

document.body.classList.add("normalMode");
/* v5.3.325 — every firearm owns its loaded magazine state; weapons of the same
   caliber may point at one canonical reserve pool. This keeps Beretta and MP5 loaded
   rounds independent while both consume the same 9×19mm reserve. */
function weaponAmmoKey(name){
  return window.ZERO_CASE_WEAPON_REGISTRY?.ammoKey?.(name)||null;
}
function weaponReserveAmmoKey(name){
  return window.ZERO_CASE_WEAPON_REGISTRY?.reserveAmmoKey?.(name)||weaponAmmoKey(name);
}
function ensureWeaponAmmoPools(){
  if(!S.weaponAmmo||typeof S.weaponAmmo!=='object')S.weaponAmmo={};
  const keys=window.ZERO_CASE_WEAPON_REGISTRY?.playerAmmoPoolKeys?.()||['pistol','shotgun'];
  for(const key of keys){
    if(!S.weaponAmmo[key])S.weaponAmmo[key]=window.ZERO_CASE_WEAPON_REGISTRY.ammoPoolDefault(key);
    const p=S.weaponAmmo[key],defaults=window.ZERO_CASE_WEAPON_REGISTRY.ammoPoolDefault(key)||{ammo:0,reserve:0,spareMagazines:0,magCapacity:0};
    p.ammo=Math.max(0,Number(p.ammo)||0);
    p.reserve=Math.max(0,Number(p.reserve)||0);
    p.spareMagazines=Math.max(0,Number(p.spareMagazines)||0);
    p.magCapacity=Math.max(0,Number(p.magCapacity)||defaults.magCapacity);
  }
}
function storeCurrentWeaponAmmo(){
  ensureWeaponAmmoPools();
  const key=weaponAmmoKey(S.equipment?.firearm),reserveKey=weaponReserveAmmoKey(S.equipment?.firearm);
  if(!key||!reserveKey)return;
  const magazine=S.weaponAmmo[key],reservePool=S.weaponAmmo[reserveKey];
  magazine.ammo=Math.max(0,Number(S.ammo)||0);
  magazine.magCapacity=Math.max(0,Number(S.magCapacity)||window.ZERO_CASE_WEAPON_REGISTRY.ammoPoolDefault(key)?.magCapacity||0);
  reservePool.reserve=Math.max(0,Number(S.reserveAmmo)||0);
  if(reserveKey==='pistol')reservePool.spareMagazines=Math.floor(reservePool.reserve/15);
  else reservePool.spareMagazines=Math.max(0,Number(S.spareMagazines)||0);
}
function syncCurrentWeaponAmmo(){
  ensureWeaponAmmoPools();
  const firearm=S.equipment?.firearm,key=weaponAmmoKey(firearm),reserveKey=weaponReserveAmmoKey(firearm);
  if(!key||!reserveKey){S.ammo=0;S.reserveAmmo=0;S.spareMagazines=0;S.magCapacity=0;return;}
  const magazine=S.weaponAmmo[key],reservePool=S.weaponAmmo[reserveKey],weapon=window.ZERO_CASE_WEAPON_REGISTRY.resolve(firearm);
  S.ammo=Math.max(0,Number(magazine.ammo)||0);
  S.reserveAmmo=Math.max(0,Number(reservePool.reserve)||0);
  S.magCapacity=Math.max(0,Number(magazine.magCapacity)||window.ZERO_CASE_WEAPON_REGISTRY.ammoPoolDefault(key)?.magCapacity||0);
  S.spareMagazines=weapon?.ammo?.reloadMode==='magazine'?Math.floor(S.reserveAmmo/Math.max(1,S.magCapacity)):Math.max(0,Number(reservePool.spareMagazines)||0);
}
function currentAmmoKey(){return weaponAmmoKey(S.equipment?.firearm)||'pistol';}
function currentWeaponDefinition(){return window.ZERO_CASE_WEAPON_REGISTRY.resolve(S.equipment?.firearm)||window.ZERO_CASE_WEAPON_REGISTRY.get('beretta92f');}
function clearWeaponAim(){S.aimedWeapon=null;}
function isWeaponAimed(){const weapon=window.ZERO_CASE_WEAPON_REGISTRY.resolve(S.equipment?.firearm);return !!(S.combat&&weapon&&!weapon.enemyOnly&&S.aimedWeapon===weapon.id);}
function playerAim(){
  if(!S.combat||SW.busy||SW.turnOwner!=='player')return false;
  const weapon=window.ZERO_CASE_WEAPON_REGISTRY.resolve(S.equipment?.firearm),baseCost=Number(weapon?.combat?.aimCost||1),cost=window.ZERO_CASE_STATUS?.actionCost?.('weapon',baseCost)||baseCost;
  if(!weapon||weapon.enemyOnly)return false;
  if(isWeaponAimed()){clog('已完成瞄準。');return true;}
  if(Number.isFinite(Number(S.actionPoints))&&Number(S.actionPoints)<cost){clog('AP 不足');renderCombat();return false;}
  window.ZERO_CASE_PLAYER_ACTIONS.consume(S,cost);S.aimedWeapon=weapon.id;clearCombatMenus();clog('已瞄準：可使用槍械射擊選擇目標。');renderCombat();window.zeroCaseCompletePlayerAction?.(0);return true;
}
function currentAmmoLabel(){return currentWeaponDefinition().ammo.label;}
function currentAmmoDescription(){return currentWeaponDefinition().ammo.description;}
function syncCombatSurvivorName(){
  const name=String(S.role?.name||S.character||'調查員');
  document.querySelectorAll('#combat [data-zc-survivor-name]').forEach(node=>{node.textContent=name;});
}
function ensureCombatFloatLayer(){
  let layer=$('combatFloatLayer');
  if(!layer){layer=document.createElement('div');layer.id='combatFloatLayer';layer.setAttribute('aria-hidden','true');document.body.appendChild(layer);}
  Object.assign(layer.style,{position:'fixed',left:'0',top:'0',width:'100vw',height:'100vh',pointerEvents:'none',overflow:'visible',zIndex:'12050'});
  return layer;
}
let combatFloatSettleUntil=0;
const pendingEnemyDeathVisuals=new WeakSet();
function markEnemyDeathVisualPending(e){if(e&&Number(e.hp)<=0)pendingEnemyDeathVisuals.add(e);}
function combatVisualEnemies(){return Array.isArray(S.enemies)?S.enemies.filter(e=>e&&(Number(e.hp)>0||pendingEnemyDeathVisuals.has(e))):[];}
function commitEnemyDeathVisuals(){if(!Array.isArray(S.enemies))return false;let changed=false;for(const e of S.enemies){if(e&&pendingEnemyDeathVisuals.has(e)){markEnemyDefeated(e);pendingEnemyDeathVisuals.delete(e);changed=true;}}return changed;}
window.zeroCaseQueueEnemyDeath=markEnemyDeathVisualPending;
window.zeroCaseCombatVisualEnemies=combatVisualEnemies;
window.zeroCaseCommitEnemyDeathVisuals=commitEnemyDeathVisuals;
function markCombatFloatPending(duration){combatFloatSettleUntil=Math.max(combatFloatSettleUntil,Date.now()+Math.max(0,Number(duration)||0)+80);}
function waitForCombatFloatSettled(){const remaining=Math.max(0,combatFloatSettleUntil-Date.now());return remaining?new Promise(resolve=>setTimeout(resolve,remaining)):Promise.resolve();}
function spawnCombatFloat(text,x,y,color,duration=700,fontSize='1.55em'){
  const layer=ensureCombatFloatLayer();if(!layer)return null;
  markCombatFloatPending(duration);
  const fx=document.createElement('span');fx.className='zcCombatFloat';fx.textContent=String(text||'');
  Object.assign(fx.style,{position:'absolute',left:Number(x||0)+'px',top:Number(y||0)+'px',transform:'translate(-50%,-100%)',color:String(color||'#fff'),fontWeight:'900',fontSize,lineHeight:'1',whiteSpace:'nowrap',pointerEvents:'none',textShadow:'0 2px 3px #000,0 0 2px #000'});
  layer.appendChild(fx);
  const remove=()=>{if(fx&&fx.parentNode)fx.parentNode.removeChild(fx);};
  if(typeof fx.animate==='function'){const a=fx.animate([{transform:'translate(-50%,-100%)',opacity:1,offset:0},{transform:'translate(-50%,calc(-100% - 8px))',opacity:1,offset:.45},{transform:'translate(-50%,calc(-100% - 34px))',opacity:0,offset:1}],{duration,easing:'ease-out'});a.onfinish=remove;}
  setTimeout(remove,duration+80);
  return fx;
}
function showHpFeedback(delta){
  const value=Math.trunc(Number(delta)||0);if(!value)return false;
  const p=combatUnitHeadPoint(Number(S.playerSlot||SW.playerSlot||22),'.playerUnit');
  return !!spawnCombatFloat((value>0?'+':'-')+Math.abs(value),p.x,p.y-4,value>0?'#63d67a':'#ff5252',700,'1.55em');
}

function showHealFeedback(amount){return showHpFeedback(Math.max(0,Math.floor(Number(amount)||0)));}
function showPlayerDamageFeedback(beforeHp){
  const lost=Math.max(0,Math.floor(Number(beforeHp)||0)-Math.floor(Number(S.hp)||0));
  return lost?showHpFeedback(-lost):false;
}
window.ZERO_CASE_HP_FEEDBACK={showDelta:showHpFeedback,showDamageFrom:(beforeHp)=>showPlayerDamageFeedback(beforeHp),waitForSettled:waitForCombatFloatSettled};
window.zeroCaseWaitForCombatFloatSettled=waitForCombatFloatSettled;
function currentAmmoReserveText(){const def=currentWeaponDefinition(),reserve=Number(S.reserveAmmo||0);return '　'+def.ammo.reserveLabel+' '+reserve+' 發'+(def.ammo.reloadMode==='magazine'&&Number(S.spareMagazines||0)?'（備用彈匣 '+S.spareMagazines+' 個）':'');}

function render(){
const placeEl=$("placeTxt"),charEl=$("charTxt"),timeEl=$("timeTxt");if(placeEl)placeEl.textContent=S.place;if(charEl)charEl.textContent=S.role?(S.role.name+"｜"+S.role.title):"";if(timeEl)timeEl.textContent=timeText();renderLocation();
$("hpTxt").textContent=S.hp+"/"+S.maxHp;$("hpBar").style.width=(S.hp/S.maxHp*100)+"%";
$("staminaTxt").textContent=S.stamina+"/"+S.maxStamina;$("staminaBar").style.width=(S.stamina/S.maxStamina*100)+"%";
$("actionTxt").textContent=S.actionPoints+"/"+S.maxActionPoints;$("actionBar").style.width=(S.actionPoints/S.maxActionPoints*100)+"%";
$("ammoTxt").textContent=S.ammo+"/"+(S.magCapacity||15)+currentAmmoReserveText();$("ammoBar").style.width=(Math.max(0,Math.min(100,S.ammo/(S.magCapacity||15)*100)))+"%";const ammoInv=$("ammoInv");if(ammoInv)ammoInv.textContent=currentAmmoLabel()+"："+Number(S.reserveAmmo||0)+" 發（備用）";
const medInv=$("medInv"),saveRibbonInv=$("saveRibbonInv"),saveRibbonMain=$("saveRibbonMain");if(medInv)medInv.textContent=S.med;if(saveRibbonInv)saveRibbonInv.textContent=S.saveRibbons;if(saveRibbonMain)saveRibbonMain.textContent=S.saveRibbons;
const cHpEl=$("cHp"),cAmmoEl=$("cAmmo"),cStaminaEl=$("cStamina"),cActionEl=$("cAction");if(cHpEl)cHpEl.textContent=S.hp+"/"+S.maxHp;if(cAmmoEl)cAmmoEl.textContent=currentAmmoLabel()+"　"+S.ammo+"/"+(S.magCapacity||15)+currentAmmoReserveText();if(cStaminaEl)cStaminaEl.textContent=S.stamina+"/"+S.maxStamina;if(cActionEl)cActionEl.textContent=S.actionPoints+"/"+S.maxActionPoints;syncCombatSurvivorName();
if(selectedItem) (window.updateDetail||updateDetail)();
}
function spend(){S.time+=7;render()}
function beginClearedBattlefieldTurn(){
  if(!S.combat||S.hp<=0)return false;
  const statusEnd=window.ZERO_CASE_STATUS?.processEndOfRound?.()||{dead:false};
  renderCombat();if(statusEnd.dead||S.hp<=0){SW.busy=false;handlePlayerDeath();return false;}
  S.defenseMode=null;
  const penalty=Math.max(0,Number(S.nextTurnApPenalty||0));window.ZERO_CASE_PLAYER_ACTIONS.beginPlayerTurn(S);
  if(penalty)clog('<span class="warn">震盪仍在影響你：本回合行動值 -'+penalty+'。</span>');
  if(S.hp<=0){SW.busy=false;handlePlayerDeath();return false;}
  window.ZERO_CASE_SKILLS?.beginPlayerTurn?.();SW.round=Number(SW.round||1)+1;
  SW.turnOwner='player';SW.busy=false;SW.pendingAttack=null;clearCombatMenus();renderCombat();return true;
}
function enterClearedBattlefield(options={}){
  if(!S.combat||aliveEnemies().length)return false;
  const consumeAction=options.consumeAction!==false;
  if(consumeAction){const result=window.ZERO_CASE_PLAYER_ACTIONS.consume(S,Number(options.cost)||1);if(result.ended)window.ZERO_CASE_VISIBILITY?.clearAttackReveals?.(S.combatMap);if(result.ended&&!beginClearedBattlefieldTurn())return false;}
  else if(Number.isFinite(Number(S.actionPoints))&&Number(S.actionPoints)<=0&&!beginClearedBattlefieldTurn())return false;
  SW.turnOwner='player';SW.busy=false;SW.pendingAttack=null;SW.moveMode=false;clearCombatMenus();renderCombat();
  if(options.announce!==false){const count=Array.isArray(S.combatLoot)?S.combatLoot.length:0;clog('<span class="ok">四周都沒有了聲響。</span>');if(count)clog('地上還散落著一些物資。靠近後可使用「互動」拾取。');if(Number(S.combatMap?.escape||0)>0)clog('<span class="warn">準備離開時，必須站上撤離點後使用「互動」。</span>');}
  return true;
}
function completePlayerAction(cost=1){
  const result=cost===0?{ok:true,remaining:Number(S.actionPoints),ended:Number(S.actionPoints)===0}:window.ZERO_CASE_PLAYER_ACTIONS.consume(S,cost);
  if(result.ended)SW.moveMode=false;
  renderCombat();
  if(result.ended){window.ZERO_CASE_VISIBILITY?.clearAttackReveals?.(S.combatMap);if(!aliveEnemies().length)beginClearedBattlefieldTurn();else window.enemyTurn();}
  return result;
}
function finishMaggieAction(cost){if(!aliveEnemies().length)return enterClearedBattlefield({consumeAction:true,cost,announce:true});return completePlayerAction(cost);}
function zeroCaseTangleChoices(){const p=gridRC(Number(S.playerSlot)),directions=[[-1,0],[1,0],[0,-1],[0,1]];return directions.map(([dr,dc])=>gridSlot(p.r+dr,p.c+dc)).filter(slot=>slot&&!window.isBlocked12?.(slot)&&!aliveEnemies().some(e=>Number(e.slot)===slot));}
function zeroCaseOfferMaggieMove(cost){if(!window.ZERO_CASE_SKILLS?.hasTangleMove?.())return finishMaggieAction(cost);S.skillState.pendingActionCost=cost;SW.tangleBoardMove=false;if(window.ZERO_CASE_STATUS?.hasFootInjury()||!zeroCaseTangleChoices().length)return zeroCaseFinishMaggieMove();SW.busy=false;SW.moveMode=false;SW.pendingAttack=null;zeroCaseShowFreeMove('纏鬥');clog('纏鬥：可免費移動至相鄰合法格位，或略過位移。');renderCombat();return true;}
function zeroCaseShowFreeMove(label){const o=$('combatMenuOverlay'),title=$('combatMenuTitle'),box=$('combatMenuOptions');if(o&&title&&box){title.textContent=label+'：選擇免費位移';box.innerHTML=label==='纏鬥'?'<button type="button" data-combat-action="zeroCaseChooseTangleMove">位移</button><button type="button" data-combat-action="playerSkipFreeMove">略過位移</button>':'<button type="button" data-combat-action="move:up">上</button><button type="button" data-combat-action="move:down">下</button><button type="button" data-combat-action="move:left">左</button><button type="button" data-combat-action="move:right">右</button><button type="button" data-combat-action="playerSkipFreeMove">略過位移</button>';const back=o.querySelector('[data-combat-back]');if(back)back.style.display=label==='纏鬥'?'none':'';o.style.display='flex';o.setAttribute('aria-hidden','false');}}
function zeroCaseChooseTangleMove(){if(!S.skillState?.tanglePending||SW.tangleBoardMove||SW.busy||SW.turnOwner!=='player')return false;if(window.ZERO_CASE_STATUS?.hasFootInjury()||!zeroCaseTangleChoices().length)return zeroCaseFinishMaggieMove();SW.tangleBoardMove=true;SW.moveMode=true;clearCombatMenus();renderCombat();return true;}
function zeroCaseFinishMaggieMove(){const st=S.skillState||{},tangle=!!st.tanglePending,pursuit=!!st.pursuitMovePending;if(!tangle&&!pursuit)return false;const cost=Number(st.pendingActionCost||0);delete st.pendingActionCost;st.pursuitMovePending=false;if(tangle)window.ZERO_CASE_SKILLS?.finishTangleMove?.();SW.tangleBoardMove=false;SW.moveMode=false;clearCombatMenus();if(cost)return finishMaggieAction(cost);renderCombat();return true;}
function playerSkipFreeMove(){if(S.skillState?.tanglePending&&SW.tangleBoardMove)return false;return zeroCaseFinishMaggieMove();}
function playerCatchBreath(){
  if(!S.combat||SW.busy||SW.turnOwner!=='player')return false;
  const result=window.ZERO_CASE_PLAYER_ACTIONS.catchBreath(S);
  if(!result.ok){clog(result.reason==='full'?'體力已滿，無法使用喘息。':'沒有足夠的行動值。');renderCombat();return false;}
  clearCombatMenus();clog('你調整呼吸，恢復 <b>'+result.restored+'</b> 點體力。');renderCombat();if(result.ended){if(!aliveEnemies().length)beginClearedBattlefieldTurn();else window.enemyTurn();}return true;
}
function playerEndTurn(){
  if(!S.combat||SW.busy||SW.turnOwner!=='player')return false;
  clearCombatMenus();window.ZERO_CASE_PLAYER_ACTIONS.endPlayerTurn(S);window.ZERO_CASE_VISIBILITY?.clearAttackReveals?.(S.combatMap);clog('你提前結束本回合。');renderCombat();if(!aliveEnemies().length)beginClearedBattlefieldTurn();else window.enemyTurn();return true;
}

const ROOMS={
school:{name:"廢棄學校",desc:"荒廢的校舍沉在夜色裡。校門半開，教學大樓的窗戶幾乎全黑。",exits:[["schoolhall","進入教學大樓"],["schoolgym","前往體育館"]],invest:[["schoolgate","調查校門"],["notice","調查校園告示牌"],["office","調查警衛室"]]},
schoolhall:{name:"學校教學大樓",desc:"長廊兩側都是教室。某間教室裡傳來規律的金屬敲擊聲。",exits:[["school","返回校園"],["classroom","進入教室"],["schoolstairs","前往樓梯間"]],invest:[["locker","調查置物櫃"],["blood","調查地面痕跡"],["notice","調查公告欄"]]},
classroom:{name:"廢棄教室",desc:"桌椅凌亂地堆在一起，黑板上的最後一行字還沒有被擦掉。",exits:[["schoolhall","返回教學大樓"]],invest:[["blackboard","調查黑板"],["desk","調查講桌"],["locker","調查學生置物櫃"]]},
schoolstairs:{name:"學校樓梯間",desc:"樓梯向上延伸至三樓，向下則通往封鎖的地下儲藏室。",exits:[["schoolhall","返回教學大樓"],["schoolroof","上樓到頂層"],["schoolbasement","下地下室"]],invest:[["rail","調查扶手"],["notice","調查逃生告示"]]},
schoolgym:{name:"廢棄體育館",desc:"球場中央散落著幾顆破舊的球。看台後方有一道沒有關上的門。",exits:[["school","返回校園"],["gymstorage","進入器材室"]],invest:[["bleachers","調查看台"],["door","調查後門"]]},
gymstorage:{name:"體育館器材室",desc:"架上的器材蒙著厚灰，最裡面的鐵櫃卻像最近才被打開。",exits:[["schoolgym","返回體育館"]],invest:[["locker","調查鐵櫃"],["box","調查紙箱"]]},
schoolroof:{name:"學校頂層",desc:"風從破裂的窗戶灌入。遠處城市的燈光只剩零星幾點。",exits:[["schoolstairs","返回樓梯間"]],invest:[["window","調查窗戶"],["radio","調查舊天線"]]},
schoolbasement:{name:"學校地下儲藏室",desc:"地下室潮濕而狹窄，牆上掛著早已停用的校舍維修紀錄。",exits:[["schoolstairs","返回樓梯間"]],invest:[["generator","調查發電機"],["locker","調查置物櫃"],["blood","調查地面"]]},
hotel:{name:"旅館大廳",desc:"深夜的旅館幾乎沒有燈。櫃台後方的電腦仍亮著，電梯停在三樓。",exits:[["hotelhall","進入旅館走廊"],["hotelstairs","前往樓梯間"]],invest:[["desk","調查櫃台"],["bell","調查服務鈴"],["elevator","調查電梯"]]},
hotelhall:{name:"旅館走廊",desc:"厚重地毯吸收了腳步聲。房門一扇接著一扇，最深處那扇門留著縫隙。",exits:[["hotel","返回大廳"],["hotelroom","進入客房"],["hotelservice","進入服務通道"]],invest:[["doors","調查房門"],["carpet","調查地毯痕跡"],["window","調查窗戶"]]},
hotelservice:{name:"旅館服務通道",desc:"狹窄的服務通道連接客房後方與地下設備區。牆邊堆著清潔推車，盡頭有一扇通往地下室的鐵門。",exits:[["hotelhall","返回走廊"],["hotelbasement","進入地下室"]],invest:[["servicecart","調查清潔推車"],["door","調查地下鐵門"],["blood","調查地面痕跡"]]},
hotelroom:{name:"旅館客房",desc:"房間被翻得很亂，浴室的門沒有完全關上。",exits:[["hotelhall","返回走廊"]],invest:[["bed","調查床鋪"],["desk","調查書桌"],["bathroom","調查浴室"]]},
hotelstairs:{name:"旅館樓梯間",desc:"逃生樓梯只亮著一盞紅色指示燈。往上的門被撞出凹痕。",exits:[["hotel","返回大廳"],["hotelupper","上樓"],["hotelbasement","下地下室"]],invest:[["rail","調查扶手"],["door","調查防火門"]]},
hotelupper:{name:"旅館上層",desc:"這一層比大廳更加安靜。盡頭有一道通往屋頂的門。",exits:[["hotelstairs","返回樓梯間"],["hotelroof","前往屋頂"]],invest:[["roomdoor","調查半掩的房門"],["window","調查窗戶"]]},
hotelroof:{name:"旅館屋頂",desc:"風把水塔旁的鐵片吹得不停作響。城市像沉在黑海裡。",exits:[["hotelupper","返回上層"]],invest:[["water","調查水塔"],["radio","調查天線"]]},
hotelbasement:{name:"旅館地下室",desc:"鍋爐與洗衣設備仍有微弱運轉聲，最裡面有一扇鎖住的鐵門。",exits:[["hotelstairs","返回樓梯間"]],invest:[["generator","調查鍋爐"],["locker","調查置物櫃"],["door","調查鐵門"]]},
hotelback:{name:"旅館後門",desc:"後巷堆滿垃圾袋，服務通道通往地下區域。",exits:[["hotel","返回大廳"],["hotelbasement","進入服務通道"]],invest:[["door","調查後門"],["blood","調查地面"]]},
lobby:{name:"一樓大廳",desc:"護理站櫃檯、候診區與兩條走廊都還能通行。出口的大門已經鎖死。",exits:[["west","進入西翼"],["stairs","前往樓梯間"],["basement","前往地下室"]],invest:[["plant","調查花盆"],["desk","調查護理站櫃檯"],["wheelchair","調查輪椅"],["door","調查正門"]]},
west:{name:"西翼走廊",desc:"狹長的病房走廊。燈光忽明忽暗，幾間病房的門沒有完全關上。",exits:[["lobby","返回大廳"],["upstairs","上樓"],["ward","進入病房"]],invest:[["doors","調查病房門"],["nurse","調查牆上標示"],["blood","調查地面痕跡"]]},
stairs:{name:"樓梯間",desc:"混凝土樓梯通往二樓，下方則是通往地下室的防火門。",exits:[["lobby","返回大廳"],["upstairs","上樓"],["basement","下地下室"]],invest:[["rail","調查扶手"],["notice","調查逃生告示"],["door","調查防火門"]]},
upstairs:{name:"二樓走廊",desc:"二樓安靜得異常。遠處有一扇病房門半掩著。",exits:[["stairs","返回樓梯間"],["ward2","進入病房"],["roof","前往頂樓"]],invest:[["window","調查窗戶"],["roomdoor","調查半掩的房門"],["cabinet","調查醫療櫃"]]},
basement:{name:"地下室",desc:"潮濕的設備層與封鎖的實驗區，空氣裡有刺鼻的消毒水味。",exits:[["stairs","返回樓梯間"],["lab","進入實驗區"]],invest:[["generator","調查發電機"],["locker","調查置物櫃"],["blood","調查地面痕跡"]]},
ward:{name:"西翼病房",desc:"六張病床排列在昏暗的病房裡，其中一張床單上還留著新的褶皺。",exits:[["west","返回西翼"]],invest:[["bed","調查病床"],["cabinet","調查床頭櫃"],["window","調查窗戶"]]},
ward2:{name:"二樓病房",desc:"病房門後瀰漫著霉味，牆上掛著過期的住院名冊。",exits:[["upstairs","返回二樓走廊"]],invest:[["record","調查住院名冊"],["bed","調查病床"],["cabinet","調查藥櫃"]]},
lab:{name:"地下實驗區",desc:"厚重的玻璃窗後是一排空置的實驗艙，某些設備仍然通著電。",exits:[["basement","返回地下室"]],invest:[["tank","調查實驗艙"],["console","調查控制台"],["file","調查實驗紀錄"]]},
roof:{name:"頂樓",desc:"夜風從破損的水塔旁吹過，整座病棟在黑暗中沒有燈火。",exits:[["upstairs","返回二樓"]],invest:[["water","調查水塔"],["radio","調查舊天線"],["edge","調查屋頂邊緣"]]}
};
const INVESTIGATION_TEXT={
schoolgate:"校門的鎖已被撬開，但地面上的腳印只有進去的，沒有出來的。",notice:"告示牌上貼著一張失蹤人口通知，照片已經被撕掉。",office:"警衛室裡的監視器還在錄影，但畫面全部停在 23:41。",blackboard:"黑板上留下半句話：『如果聽見鐘聲，不要回頭。』",bleachers:"看台底下有一雙沾滿泥土的鞋。鞋帶還是溫的。",box:"紙箱裡只有舊球衣和一串沒有標籤的鑰匙。",bell:"服務鈴按下後，樓上傳來一次清脆的回鈴。",elevator:"電梯顯示三樓，但按鈕上的三樓燈已經壞了。",carpet:"地毯上有一道長長的拖痕，通往最深處的房門。",bathroom:"浴室鏡子上有人用手指寫過字，水氣散去後只剩模糊筆畫。",plant:"花盆裡的土被翻動過。你在底部找到一把生鏽的小鑰匙。",
desk:"櫃檯抽屜卡住了，裡面只有幾張乾掉的處方單。",
wheelchair:"輪椅的輪子還帶著水，有人不久前推過它。",
door:"正門的鎖沒有被破壞，是從另一側反鎖的。",
doors:"幾扇病房門上有抓痕，最深的痕跡集中在門把附近。",
nurse:"標示後方藏著一張泛黃的樓層平面圖。",
blood:"痕跡一路延伸到轉角，但在黑暗中消失了。",
rail:"扶手上有新鮮血跡，下面還黏著一小片布料。",
notice:"逃生告示被撕掉一半，只留下『地下…』幾個字。",
generator:"發電機仍有微弱電流。啟動它或許能恢復部分照明。",
locker:"置物櫃裡有幾枚空彈殼，沒有槍。",
window:"窗外一片漆黑，遠處偶爾能看見手電筒的光。",
roomdoor:"門沒有上鎖，門縫裡傳出很輕的金屬碰撞聲。",
cabinet:"醫療櫃大多已被搬空，只剩一個貼著紅十字的空瓶。",
bed:"床墊被割開過，裡面藏著一張寫滿日期的紙條。",
record:"名冊最後一頁停在今天，有人寫下：『不要去地下。』",
tank:"實驗艙玻璃內側有大片刮痕，像是裡面曾有東西醒來。",
console:"控制台仍顯示一個紅色警告：SUBJECT ACTIVE。",
file:"實驗紀錄提到三種分類：感染者、實驗體、倖存者。",
water:"水塔旁掛著一條濕掉的繩索，通往下方維修平台。",
radio:"舊天線偶爾發出雜訊，你似乎聽見有人呼叫。",
edge:"從這裡可以看見病棟另一側的緊急出口。",servicecart:"清潔推車上只剩幾瓶空的清潔劑。最底層壓著一張服務人員的工作表。"
};
function renderLocation(){
const r=ROOMS[S.room]||ROOMS.lobby, regionApi=window.ZERO_CASE_REGIONS,worldState=window.ZERO_CASE_WORLD_STATE;
$("placeTxt").textContent=r.name;
$("locationDescription").textContent="";
const all=new Map((regionApi?.worldThemes?.()||[]).filter(t=>Number.isInteger(Number(t.worldSlot))).map(t=>[Number(t.worldSlot),t]));
const landmarkBySlot=new Map((regionApi?.worldLandmarks?.()||[]).map(t=>[Number(t.worldSlot),t]));
const safehouse=window.ZERO_CASE_SAFEHOUSE_STATE?.ensure?.()?.discovered===true;const cells=[];for(let n=1;n<=100;n++){const t=all.get(n),known=t&&(worldState?.isKnown?.(t.id)??regionApi?.isKnown?.(t.id)),unlocked=t&&(worldState?.isUnlocked?.(t.id)??regionApi?.isUnlocked?.(t.id));if(t&&unlocked&&t.implemented===true){cells.push(`<button class="worldRegionCell unlocked" data-zc-action="enterRegion" data-zc-value="${t.id}" aria-label="進入${t.name}"><span>${t.name}</span></button>`);}else if(t&&known){cells.push(`<div class="worldRegionCell known locked" aria-label="${t.name}，路線未確立"><span>${t.name}</span><small>路線未確立</small></div>`);}else{const landmark=landmarkBySlot.get(n);if(safehouse&&landmark?.id==='safehouse')cells.push(`<button class="worldRegionCell unlocked safehouse" data-zc-action="${landmark.action}" aria-label="進入${landmark.name}"><span>${landmark.name}</span></button>`);else cells.push(`<div class="worldRegionCell" aria-hidden="true"></div>`);}}
$("navOptions").innerHTML=`<button type="button" class="navBtn zcTerrainTestEntry" data-zc-action="enterRegion" data-zc-value="test">進入空白測試場</button><div class="worldMapViewport" tabindex="0" aria-label="世界探索地圖，10乘10，共100格"><div class="worldMapGrid">${cells.join("")}</div></div>`;
/* v5.3.234：世界地圖只由 navOptions 負責；既有事件／調查面板保留給劇情與地圖內互動，不再被世界地圖渲染覆蓋。 */
}
const ROOM_FLOOR={
  school:1,schoolhall:1,classroom:1,schoolstairs:1,schoolgym:1,gymstorage:1,schoolroof:3,schoolbasement:0,
  hotel:1,hotelhall:1,hotelroom:1,hotelservice:1,hotelstairs:1,hotelupper:2,hotelroof:3,hotelbasement:0,hotelback:1,
  lobby:1,west:1,stairs:1,upstairs:2,basement:0,ward:1,ward2:2,lab:0,roof:3
};
function playFloorTransitionSound(fromRoom,toRoom){
  const from=ROOM_FLOOR[fromRoom],to=ROOM_FLOOR[toRoom];
  if(from==null||to==null||from===to)return;
  const key=to>from?"stairsUp":"stairsDown";
  // stairsDown will be supplied as a dedicated asset; until then use the
  // existing stair recording rather than accidentally playing a claw/attack SFX.
  try{
    if(window.playLocalSfx){
      if(window.__LOCAL_SFX && window.__LOCAL_SFX[key]) window.playLocalSfx(key,1);
      else if(key==="stairsDown" && window.__LOCAL_SFX && window.__LOCAL_SFX.stairsUp) window.playLocalSfx("stairsUp",1);
    }
  }catch(e){}
}
function moveTo(room){
  // Exploration actions must recover only phantom combat state; real combat remains protected.
  if(typeof window.__zeroCaseNormalizeExplorationCombatState==='function')window.__zeroCaseNormalizeExplorationCombatState();
  if(S.combat||!ROOMS[room])return;
  SW.dead=false;SW.busy=false;SW.turnOwner='player';SW.pendingAttack=null;
  const previousRoom=S.room;
spend();S.room=room;S.place=ROOMS[room].name;S.visited[room]=true;
playFloorTransitionSound(previousRoom,room);
log("你前往<span class='ok'>"+ROOMS[room].name+"</span>。"+ROOMS[room].desc);
$("investigationPanel").style.display="none";$("investigationPanel").setAttribute("aria-hidden","true");
let chance=room==="lab"?.5:room==="basement"?.42:room==="west"?.32:room==="upstairs"?.25:.16;
maybeEncounter(chance);render()
}
function toggleInvestigate(){
  if(S.combat)return;
  renderLocation();
  const map=document.querySelector('.worldMapViewport');
  if(map){
    if(!document.body.classList.contains('zcExplorationViewportMode'))map.scrollIntoView({block:'center',behavior:'smooth'});
    map.focus?.({preventScroll:true});
    if(window.ZERO_CASE_EXPLORATION_VIEWPORT?.sync)window.ZERO_CASE_EXPLORATION_VIEWPORT.sync();
    playUiOpenSound();
  }
}

function normalizeExplorationCombatState(){
  const combatEl=document.getElementById('combat');
  const appEl=document.getElementById('app');
  const combatVisible=!!combatEl && getComputedStyle(combatEl).display!=='none' && combatEl.getBoundingClientRect().height>0;
  const appVisible=!!appEl && getComputedStyle(appEl).display!=='none';
  // A failed/aborted 15×15 opening can leave S.combat=true while the combat page is hidden.
  // That phantom state used to make equipment buttons call enemyTurn() and made encounters look dead.
  if(S.combat && !combatVisible && appVisible){
    S.combat=false;clearWeaponAim();if(window.clearInfectionOnCombatEnd)window.clearInfectionOnCombatEnd(); S.enemies=[]; S.enemy=null; S.combatMap=null;
    SW.busy=false; SW.turnOwner='player'; SW.pendingAttack=null; SW.moveMode=false; SW.dead=false;
    window.__turnBannerActive=false; window.__encounterTransitionActive=false;
    document.body.classList.remove('combatMode','combatTurnLocked','turnLocked');
  }
}
window.__zeroCaseNormalizeExplorationCombatState=normalizeExplorationCombatState;
/* v5.3.46: restore the shared combat state/helpers that were accidentally lost during the enemy rebuild. */
const SW={busy:false,activeTarget:0,encounterMode:'encounter',playerSlot:13,turnOwner:'player',pendingAttack:null,spatialMode:null,spatialChoices:[],cameraSlot:28,cameraManual:false,round:1,cameraMode:'idle',dead:false,moveMode:false,cameraFocusSlot:null,cameraSettling:false,combatInitialFit:false};
window.SW=SW;
function setCombatVisible(on){
  clearCombatMenus();
  const combat=$("combat"),app=$("app"),scene=$("combatActionScene");
  if(on){syncCombatSurvivorName();if(scene)scene.style.display='none';if(app)app.style.display='none';if(combat)combat.style.display='block';document.body.classList.add('combatMode');}
  else{clearWeaponAim();window.ZERO_CASE_TERRAIN?.renderEnemyDirections?.(null,null,$('grid'));if(combat)combat.style.display='none';if(app)app.style.display='block';document.body.classList.remove('combatMode');}
}
function wait(ms){return new Promise(r=>setTimeout(r,ms));}
function aliveEnemies(){return Array.isArray(S.enemies)?S.enemies.filter(e=>e&&Number(e.hp)>0):[];}
function currentEnemy(){const a=aliveEnemies();return a[Math.max(0,Math.min(Number(SW.activeTarget||0),a.length-1))]||null;}

function investigate(key){
if(typeof window.__zeroCaseNormalizeExplorationCombatState==='function')window.__zeroCaseNormalizeExplorationCombatState();
S.investigations=(S.investigations||0)+1;try{if(window.playLocalSfx)window.playLocalSfx('investigateRummage',.7)}catch(e){}
if(S.combat)return;
SW.dead=false;SW.busy=false;SW.turnOwner='player';SW.pendingAttack=null;
$("investigationPanel").style.display="none";$("investigationPanel").setAttribute("aria-hidden","true");
spend();const text=INVESTIGATION_TEXT[key]||"你仔細檢查了一遍，沒有發現明顯線索。";
log("<span class='warn'>調查：</span>"+text);
if(key==="plant"&&!S.flags.plantKey){S.flags.plantKey=true;if(Number(S.reserveAmmo||0)>0)S.reserveAmmo++;else if(Number(S.ammo||0)<Number(S.magCapacity||15))S.ammo++;log("<span class='ok'>你在花盆底部找到一發 9×19mm 彈藥。</span>")}
if(key==="generator"&&!S.flags.generator){S.flags.generator=true;log("<span class='ok'>你確認發電機仍可運轉。</span>")}
if(key==="file")S.flags.file=true;
maybeEncounter(.12);render()
}
function act(type){
if(type==="investigate"){toggleInvestigate();return}
if(type==="hide"){if(S.combat)return;spend();S.hidden=true;log("你躲進陰影裡，暫時屏住呼吸。");render();return}
if(type==="search"){toggleInvestigate();return}
if(type==="west"){moveTo("west");return}
if(type==="basement"){moveTo("basement");return}
}
function maybeEncounter(chance){
  if(typeof window.__zeroCaseNormalizeExplorationCombatState==='function')window.__zeroCaseNormalizeExplorationCombatState();
  if(S.combat||SW.dead)return;
  const p=Number(S._encounterPity||0)+1;
  S._encounterPity=p;
  const roll=Math.random();
  if(roll>=Number(chance||0))return;
  S._encounterPity=0;
  const starter=window.startCombat;
  if(typeof starter!=='function'){
    console.error('[ZeroCase encounter] canonical combat controller is unavailable');
    log("<span class='danger'>遭遇啟動失敗：戰鬥控制器尚未就緒。</span>");
    return;
  }
  try{
    const result=starter();
    if(result&&typeof result.catch==='function'){
      result.catch(err=>{
        console.error('[ZeroCase encounter async]',err);
        if(S.combat && document.getElementById('combat') && getComputedStyle(document.getElementById('combat')).display==='none'){
          S.combat=false;clearWeaponAim();if(window.clearInfectionOnCombatEnd)window.clearInfectionOnCombatEnd();S.enemies=[];S.enemy=null;S.combatMap=null;
          SW.busy=false;SW.dead=false;SW.turnOwner='player';SW.pendingAttack=null;
          try{setCombatVisible(false);render();}catch(_){}
        }
        try{log("<span class='danger'>遭遇啟動失敗："+String(err&&err.message||err)+"。</span>");}catch(_){}
      });
    }
  }catch(err){
    console.error('[ZeroCase encounter]',err);
    S.combat=false;clearWeaponAim();if(window.clearInfectionOnCombatEnd)window.clearInfectionOnCombatEnd();S.enemies=[];S.enemy=null;S.combatMap=null;
    SW.busy=false;SW.dead=false;SW.turnOwner='player';SW.pendingAttack=null;
    try{log("<span class='danger'>遭遇啟動失敗："+String(err&&err.message||err)+"。</span>");render();}catch(_){}
  }
}

function enemySquadKeys(count,mode,type){
  return window.ZERO_CASE_ENEMY_REGISTRY.legacySquadKeys(count,mode,type);
}

function makeEnemy(key,slot){
  return window.ZERO_CASE_ENEMY_REGISTRY.create(key,slot);
}

function rollEnemyDamage(e){
  return window.ZERO_CASE_ENEMY_REGISTRY.rollDamage(e,Math.random());
}
function applyPlayerDamageToEnemy(e,rawDamage,kind,options={}){
  if(!e||Number(e.hp)<=0)return 0;
  let d=Math.max(0,Number(rawDamage)||0);
  const profile=window.ZERO_CASE_ENEMY_REGISTRY.profile(e);
  const armor=profile.armor;
  if(armor&&d>0&&Number(e.armorCharges||0)>0&&!options.armorPiercing){d=Math.ceil(d*Number(armor.damageMultiplier||1));e.armorCharges--;}
  e.hp=clamp(e.hp-d,0,e.maxHp);
  if(d>0&&kind==='melee'&&SW.turnOwner==='player')window.ZERO_CASE_SKILLS?.recordMeleeHit?.(e);
  if(d>0&&e.hp<=0)markEnemyDeathVisualPending(e);
  return d;
}
function markEnemyDefeated(e){
  if(!e||e._defeatedCounted)return;
  if(Number(e.hp)<=0){
    e._defeatedCounted=true;
    window.ZERO_CASE_SKILLS?.recordKill?.(e);
    playEnemyDeathSound();S.enemiesDefeated=(S.enemiesDefeated||0)+1;
    S.combatLoot=(S.combatLoot||[]).concat(makeCombatLoot(e));
    clog('<b>'+e.name+'</b>倒下了。');
  }
}



function targetIsMeleeValid(e){
  if(!e || Number(e.hp)<=0)return false;
  // 近戰攻擊範圍是以自身為中心的九宮格（含八個斜角），
  // 與移動的上下左右四方向規則完全分離。
  try{
    const rcFn=typeof window!=='undefined'&&typeof window.gridRC==='function'?window.gridRC:null;
    if(!rcFn)return false;
    const a=rcFn(Number(S.playerSlot||SW.playerSlot||22));
    const b=rcFn(Number(e.slot));
    if(!a||!b)return false;
    const dr=Math.abs(Number(a.r)-Number(b.r));
    const dc=Math.abs(Number(a.c)-Number(b.c));
    return Math.max(dr,dc)===1;
  }catch(_){return false;}
}
function targetIsGunValid(e){
  if(!e || Number(e.hp)<=0)return false;
  const from=Number(S.playerSlot||SW.playerSlot||22),to=Number(e.slot);
  const rules=typeof window!=='undefined'?window.ZERO_CASE_COMBAT_RULES:null;
  if(rules&&typeof rules.canShoot==='function')return rules.canShoot(from,to,S.equipment?.firearm||'');
  const distance=typeof manhattan==='function'?manhattan(from,to):Infinity;
  const range=window.ZERO_CASE_WEAPON_REGISTRY.range(S.equipment?.firearm||'pistol');
  const clear=typeof window.combatHasLineOfSight==='function'?window.combatHasLineOfSight(from,to):true;
  return distance<=range&&clear;
}
function clearCombatMenus(preserveSpatial=false){
  if(!preserveSpatial)SW.spatialMode=null;
  SW.spatialChoices=[];
  const o=$("combatMenuOverlay");
  if(o){o.style.display="none";o.setAttribute("aria-hidden","true");o.dataset.openMenu="";const back=o.querySelector('[data-combat-back]');if(back)back.style.display='';}
}
function closeCombatMenu(){
  if(S.skillState?.tanglePending||S.skillState?.pursuitMovePending)return;
  const spatial=!!SW.spatialMode;
  clearCombatMenus();
  if(spatial)renderCombat();
}
function toggleCombatMenu(menu){
  if(!S.combat||((SW.busy||SW.turnOwner!=="player")&&!window.ZERO_CASE_COMBAT?.canPlan?.())||S.skillState?.tanglePending||S.skillState?.pursuitMovePending)return;
  const o=$("combatMenuOverlay"), title=$("combatMenuTitle"), box=$("combatMenuOptions");
  if(o && o.style.display!=="none" && o.dataset.openMenu===String(menu)){
    clearCombatMenus();
    SW.pendingAttack=null; SW.moveMode=false;
    renderCombat();
    return;
  }
  const spatial=!!SW.spatialMode;clearCombatMenus();if(spatial)renderCombat();
  if(o){o.dataset.openMenu=String(menu);}
  SW.pendingAttack=null; SW.moveMode=false;
  if(!o||!title||!box)return;
  const maps={
    combat:{
      title:"戰鬥",
      options:[
        ["playerMelee","近戰攻擊"],
        ["playerGun","槍械射擊"],
        ...(window.ZERO_CASE_WEAPON_REGISTRY.resolve(S.equipment?.firearm)?[["playerAim",isWeaponAimed()?"已瞄準":"瞄準（消耗行動值 1）"]]:[])
      ]
    },
    skill:{
      title:"技能",
      options:[
        ["openCombatSkillTree","技能樹／成長"]
      ]
    },
    action:{
      title:"行動",
      options:[
        ["playerMoveMode","移動"],
        ["playerReload","換彈／填彈"],
        ["playerCatchBreath","喘息（體力 +20）"],
        ["playerEndTurn","提前結束回合"],
        ["playerInvestigate","調查"],
        ["playerInteract","互動"]
      ]
    },
    move:{
      title:"移動",
      options:[
        ["move:up","上"],
        ["move:down","下"],
        ["move:left","左"],
        ["move:right","右"]
      ]
    }
  };
  const m=maps[menu]||maps.combat;
  title.textContent=m.title;
  box.innerHTML=m.options.map(function(x){
    return '<button type="button" data-combat-action="'+x[0]+'"'+(x[0]==='playerGun'&&currentWeaponDefinition().combat?.requiresAim&&!isWeaponAimed()?' disabled':'')+'>'+x[1]+'</button>';
  }).join("");
  o.style.display="flex";
  o.setAttribute("aria-hidden","false");
}
function openCombatSkillTree(){
  if(!S.combat||SW.busy||SW.turnOwner!=="player")return;clearCombatMenus();
  const ids=S.character==='maggie'?['mag_pursuit','mag_zero_range','mag_counter','mag_breakthrough']:['liao_precision','liao_rapid','liao_brace'];
  const usable=ids.filter(id=>window.ZERO_CASE_SKILLS?.learned?.(id));
  const o=$("combatMenuOverlay"),title=$("combatMenuTitle"),box=$("combatMenuOptions");if(!o||!title||!box)return;title.textContent='技能';
  box.innerHTML=usable.length?usable.map(id=>{const n=window.ZERO_CASE_SKILL_REGISTRY.get(S.character,id),cd=window.ZERO_CASE_SKILLS.cooldown(id);return '<button type="button" data-combat-action="skill:'+id+'" '+(cd?'disabled':'')+'>'+n.name+(cd?'（冷卻 '+cd+'）':'')+'</button>';}).join(''):'<button type="button" disabled>尚未學習主動技能</button>';
  o.style.display='flex';o.setAttribute('aria-hidden','false');
}
function useCombatSkill(id){if(!S.combat||SW.busy||SW.turnOwner!=="player")return false;const beforeAp=Number(S.actionPoints);const r=window.ZERO_CASE_SKILLS?.activate?.(String(id||''));if(!r){clog('目前無法使用這個技能。');renderCombat();return false;}if(r.message)clog(r.message);renderCombat();if(Number(S.actionPoints)<beforeAp)completePlayerAction(0);return true;}

function playerMelee(){
  if(!S.combat||SW.busy||SW.turnOwner!=="player")return;
  if(Number.isFinite(Number(S.actionPoints))&&Number(S.actionPoints)<(window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1)){clog('手部重傷：目前行動值不足以完成武器操作。');return;}
  if(!S.equipment || !S.equipment.melee || S.equipment.melee==="空手"){
    clearCombatMenus();clog("目前沒有可用的近戰武器。");renderCombat();return;
  }
  if(!aliveEnemies().length){
    clearCombatMenus();clog("目前沒有可攻擊的目標。");renderCombat();return;
  }
  clearCombatMenus();
  SW.pendingAttack="melee";
  clog("已進入近戰目標選擇：請點擊主角周圍九宮格內的敵人。");
  renderCombat();
}
function openCombatInventory(){
  if(!S.combat||SW.busy||SW.turnOwner!=="player")return;
  openInventory();
}

function combatCameraCenterForSlot(slot){
  const p=gridRC(Number(slot)||33);
  const r=Math.max(3,Math.min(8,p.r));
  const c=Math.max(3,Math.min(13,p.c));
  return gridSlot(r,c);
}
function combatCameraSlots(centerSlot){
  const p=gridRC(combatCameraCenterForSlot(centerSlot));
  const slots=[];
  for(let r=p.r-1;r<=p.r+1;r++){
    for(let c=p.c-1;c<=p.c+1;c++){
      const slot=gridSlot(r,c);
      if(slot)slots.push(slot);
    }
  }
  return slots;
}
function followCombatCameraToPlayer(){
  SW.cameraSlot=combatCameraCenterForSlot(Number(S.playerSlot||SW.playerSlot||22));
  SW.cameraManual=false;
}
function focusCombatCameraToSlot(slot){
  // v5.3.32: attack/target selection must NEVER reposition the camera.
  // Camera movement is owned by the turn controller only.
  return false;
}
function panCombatCamera(dr,dc){
  const center=gridRC(combatCameraCenterForSlot(Number(SW.cameraSlot||S.playerSlot||22)));
  const nr=Math.max(1,Math.min(4,center.r+Number(dr||0)));
  const nc=Math.max(1,Math.min(4,center.c+Number(dc||0)));
  const next=gridSlot(nr,nc);
  if(next===SW.cameraSlot)return false;
  SW.cameraSlot=next;SW.cameraManual=true;renderCombat();return true;
}
const FALLBACK_HP_TICK_STEP=50;
const fallbackCombatHpUnitIds=new WeakMap();let fallbackCombatHpUnitSeq=0;
function fallbackCombatHpKey(unit,isPlayer=false){if(isPlayer)return 'player';if(!unit||typeof unit!=='object')return 'unit-unknown';if(!fallbackCombatHpUnitIds.has(unit))fallbackCombatHpUnitIds.set(unit,'enemy-'+(++fallbackCombatHpUnitSeq));return fallbackCombatHpUnitIds.get(unit);}
function fallbackCombatHpFactionClass(unit,isPlayer=false){const faction=String(unit?.faction||'').toLowerCase();if(isPlayer||['friendly','friend','ally','player'].includes(faction))return 'hpFactionFriendly';if(window.ZERO_CASE_ENEMY_REGISTRY?.isInfected?.(unit)||['infected','zombie','experiment'].includes(faction))return 'hpFactionZombie';return 'hpFactionHuman';}
function fallbackCombatHpPercent(hp,maxHp){return Math.max(0,Math.min(100,Number(hp||0)/Math.max(1,Number(maxHp||1))*100));}
function fallbackCombatHpTicks(maxHp){return '';}
function fallbackCombatHpMarkup(key,maxHp,extraClass=''){return '<div class="mini '+extraClass+'" data-hp-key="'+key+'"><i style="width:0%"></i>'+fallbackCombatHpTicks(maxHp)+'</div>';}
function fallbackCombatHpVisualPercent(bar){const fill=bar?.querySelector?.('i');if(!fill)return NaN;const bw=Number(bar.getBoundingClientRect?.().width||bar.clientWidth||0),fw=Number(fill.getBoundingClientRect?.().width||0);if(bw>0&&fw>=0)return Math.max(0,Math.min(100,fw/bw*100));const parsed=parseFloat(fill.style.width);return Number.isFinite(parsed)?parsed:NaN;}
function fallbackCaptureCombatHpBars(scope){const out=new Map();scope?.querySelectorAll?.('.mini[data-hp-key]').forEach(bar=>{const target=Number(bar.dataset.hpTarget);out.set(bar.dataset.hpKey,{target:Number.isFinite(target)?target:NaN,visual:fallbackCombatHpVisualPercent(bar)});});return out;}
let fallbackCombatHpAnimToken=0;
function fallbackSyncCombatHpBars(scope,targets,previous){for(const target of targets){const bar=scope?.querySelector?.('.mini[data-hp-key="'+target.key+'"]');if(!bar)continue;const fill=bar.querySelector('i');if(!fill)continue;const carry=previous?.get(target.key),ownPrevious=Number(bar.dataset.hpTarget),previousTarget=Number.isFinite(carry?.target)?carry.target:ownPrevious,current=Number.isFinite(carry?.visual)?carry.visual:fallbackCombatHpVisualPercent(bar),next=Math.max(0,Math.min(100,Number(target.percent)||0));if(!carry&&Number.isFinite(ownPrevious)&&Math.abs(next-ownPrevious)<.001)continue;bar.dataset.hpTarget=String(next);bar.classList.remove('hpAnimating');const continuingDrop=!!carry&&Number.isFinite(previousTarget)&&Math.abs(next-previousTarget)<.001&&Number.isFinite(current)&&current>next+.01,token=String(++fallbackCombatHpAnimToken);bar.dataset.hpAnimToken=token;if(Number.isFinite(previousTarget)&&(next<previousTarget||continuingDrop)){fill.style.width=(Number.isFinite(current)?current:previousTarget)+'%';void fill.offsetWidth;requestAnimationFrame(()=>{if(!bar.isConnected||bar.dataset.hpAnimToken!==token)return;bar.classList.add('hpAnimating');fill.style.width=next+'%';});}else fill.style.width=next+'%';}}
function renderCombat(){
  syncCombatSurvivorName();
  const grid=$("grid"); if(!grid)return;
  const viewport=$("gridViewport");
  const enemies=combatVisualEnemies();
  // 戰鬥地圖固定為完整 15×15，手機只用外層 viewport 顯示 5×5 視野。
  // 這樣不再重新產生 9 格，也不會因 3×3 grid 的剩餘空間造成巨大間距。
  const playerSlot=Number(S.playerSlot||SW.playerSlot||22);
  if(!SW.cameraSlot)followCombatCameraToPlayer();
  const previousHp=fallbackCaptureCombatHpBars(grid),hpTargets=[];
  let html='';
  for(let slot=1;slot<=36;slot++){
    const playerHere=playerSlot===slot;
    const occupants=enemies.map((e,i)=>({e,i})).filter(x=>Number(x.e.slot)===slot);
    let cell='<span class="num">'+slot+'</span>'+(window.ZERO_CASE_COMBAT_RUNTIME?.renderGroundFire?.(slot)||'');
    if(playerHere){
      const portrait=window.ZERO_CASE_COMBAT_PORTRAITS?.[S.character]||(typeof PLAYER_PORTRAITS!=='undefined'&&PLAYER_PORTRAITS[S.character])||'';
      const hpKey=fallbackCombatHpKey(S,true);hpTargets.push({key:hpKey,percent:fallbackCombatHpPercent(S.hp,S.maxHp||100)});
      cell+='<div class="combatUnit playerUnit hpFactionFriendly">'+(portrait?'<img src="'+portrait+'" alt="" style="transform:'+(window.ZERO_CASE_SHOOTING_VISUALS?.transform?.(S.playerSlot)||'scaleX(1)')+'">':'')+'<div class="unitName">'+(S.role?.name||'玩家')+'</div>'+fallbackCombatHpMarkup(hpKey,S.maxHp||100,'playerMini')+'</div>';
    }
    for(const x of occupants){
      const e=x.e, max=Number(e.maxHp||1), hp=Math.max(0,Number(e.hp)||0),hpKey=fallbackCombatHpKey(e);
      hpTargets.push({key:hpKey,percent:fallbackCombatHpPercent(hp,max)});
      const selected=x.i===SW.activeTarget;
      const targetable=!SW.pendingAttack || (SW.pendingAttack==='melee'?targetIsMeleeValid(e):SW.pendingAttack==='skill:mag_zero_range'?window.ZERO_CASE_SKILL_RUNTIME?.comboTargetValid?.(e):targetIsGunValid(e));
      cell+='<button type="button" class="combatUnit enemyUnit '+fallbackCombatHpFactionClass(e)+' '+((window.ZERO_CASE_ENEMY_REGISTRY.profile(e).gridClass||'')+' ')+(selected?'selectedEnemy ':'')+(targetable?'targetableEnemy':'invalidTarget')+(SW.pendingAttack==='gun'&&targetable?' gunTargetableEnemy':'' )+(SW.pendingAttack==='gun'&&targetable&&selected?' gunSelectedTarget':'')+'" data-combat-target="'+x.i+'">'+
        (e.image?'<img src="'+e.image+'" alt="" style="transform:'+(window.ZERO_CASE_SHOOTING_VISUALS?.transform?.(e.slot)||'scaleX(1)')+'">':'')+
        '<div class="unitName">'+e.name+'</div><div class="enemyTrait">'+(e.trait||'')+'</div>'+(Number(e.armorCharges||0)>0?'<div class="enemyArmorShields" aria-label="硬化護甲 '+Number(e.armorCharges||0)+' 層">'+Array.from({length:Number(e.armorCharges||0)},()=>'<i></i>').join('')+'</div>':'')+fallbackCombatHpMarkup(hpKey,max)+'</button>';
    }
    if(!playerHere&&!occupants.length)cell+='<span class="emptyCell">·</span>';
    const relPlayer=playerHere?' playerCell':'';
    const occupied=occupants.length?' occupied':'';
    html+='<div class="cell'+relPlayer+occupied+'" data-grid-slot="'+slot+'">'+cell+'</div>';
  }
  grid.innerHTML=html;
  window.ZERO_CASE_TERRAIN?.renderEnemyDirections?.(S,S.combatMap,grid);
  fallbackSyncCombatHpBars(grid,hpTargets,previousHp);
  grid.classList.toggle('targetModeMelee',SW.pendingAttack==='melee');
  grid.classList.toggle('targetModeGun',SW.pendingAttack==='gun');
  grid.classList.toggle('targetModeAimed',window.zeroCaseIsWeaponAimed?.()===true);
  const hint=$("gridViewportHint");
  if(hint){
    const center=Number(SW.cameraSlot||combatCameraCenterForSlot(playerSlot));
    hint.textContent='戰鬥視野 25 / 225　・　'+(SW.cameraManual?'手動視角':'視角跟隨玩家')+'　・　可滑動查看'+(window.ZERO_CASE_COMBAT?.plannedLabel?.()?'　・　'+window.ZERO_CASE_COMBAT.plannedLabel():'');
    hint.dataset.centerSlot=String(center);
  }
  const hp=$("cHp"),am=$("cAmmo"),stamina=$("cStamina"),action=$("cAction");
  if(hp)hp.textContent=S.hp+'/'+S.maxHp;
  if(am)am.textContent=currentAmmoLabel()+"　"+S.ammo+" / "+(S.magCapacity||15)+currentAmmoReserveText();
  if(stamina)stamina.textContent=S.stamina+'/'+S.maxStamina;
  if(action)action.textContent=S.actionPoints+'/'+S.maxActionPoints;
  // 先完成排版，再把可視 5×5 視窗定位到玩家/目前鏡頭中心。
  if(viewport) requestAnimationFrame(()=>positionCombatViewport(false));
  if(window.renderCombatStatuses)window.renderCombatStatuses();
  scrollLogsToBottom();
}

function positionCombatViewport(force){
  const vp=$("gridViewport"),grid=$("grid");if(!vp||!grid)return;
  grid.style.width='300%';grid.style.height='300%';grid.style.minWidth='300%';grid.style.minHeight='300%';
  grid.style.gridTemplateColumns='repeat(15,minmax(0,1fr))';grid.style.gridTemplateRows='repeat(15,minmax(0,1fr))';
  if(window.ZERO_CASE_CAMERA&&typeof window.ZERO_CASE_CAMERA.apply==='function'){
    if(!force && window.__zeroCaseCameraShouldHold&&window.__zeroCaseCameraShouldHold())return;
    window.ZERO_CASE_CAMERA.apply();
    return;
  }
  const target=Number(SW.cameraManual?SW.cameraSlot:(S.playerSlot||1));
  const p=gridRC(target),cellW=grid.clientWidth/15,cellH=grid.clientHeight/15;
  if(!p||!cellW||!cellH)return;
  const maxLeft=Math.max(0,grid.scrollWidth-vp.clientWidth),maxTop=Math.max(0,grid.scrollHeight-vp.clientHeight);
  vp.scrollLeft=Math.max(0,Math.min(maxLeft,(p.c-2)*cellW));
  vp.scrollTop=Math.max(0,Math.min(maxTop,(p.r-2)*cellH));
}

function selectCombatTarget(i){
  if(!S.combat||SW.busy||SW.turnOwner!=='player')return;
  const idx=Number(i),enemies=aliveEnemies(),e=enemies[idx];
  if(!e)return;
  const mode=SW.pendingAttack;
  if(mode==='melee' && !targetIsMeleeValid(e)){
    clog('這名敵人不在近戰十字範圍內。');
    renderCombat();
    return;
  }
  if(mode==='gun' && !targetIsGunValid(e)){
    clog('這名敵人目前不能作為槍械目標。');
    renderCombat();
    return;
  }
  SW.activeTarget=idx;
  clearCombatMenus();
  SW.pendingAttack=null;
  if(mode==='melee') return executeMeleeAttack(e);
  if(mode==='gun'){
    if(isRemington870()) return executeShotgunAttack(e);
    if(isMp5()) return executeMp5BurstAttack(e);
    if(isFal()) return executeFalBurstAttack(e);
    if(isModel500()) return executeModel500Attack(e);
    if(isModel70()) return executeModel70Attack(e);
    return executeGunAttack(e);
  }
  renderCombat();
}

function executeMeleeAttack(e){
  if(!e)return;
  if(!targetIsMeleeValid(e)){clog('這名敵人不在主角近戰九宮格範圍內。');renderCombat();return;}
  const championKnuckles=String(S.equipment?.melee||'')==='冠軍指虎';
  const counter=championKnuckles&&S.knuckleCounterReady===true;
  if(counter)S.knuckleCounterReady=false;
  const hits=counter?2:1;let total=0;
  for(let hit=0;hit<hits&&e.hp>0;hit++){
    let raw=(championKnuckles?30+Math.floor(Math.random()*11):18+Math.floor(Math.random()*13))+(S.role?.meleeBonus||0);
    const dealt=applyPlayerDamageToEnemy(e,raw,'melee');total+=dealt;focusCombatCameraToSlot(e.slot);playPlayerMeleeSound();playMeleeFx(Number(S.playerSlot||22),e.slot);if(dealt>0){showDamagePopup(e.slot,dealt);playHitSound();}
    if(counter)clog('<b>冠軍指虎・還擊　第 '+(hit+1)+' 拳</b>：對 <b>'+e.name+'</b> 造成 <b>'+dealt+'</b> 傷害。');
  }
  renderCombat();
  if(!counter)clog('你以近戰武器攻擊 <b>'+e.name+'</b>，造成 <b>'+total+'</b> 傷害。');
  if(e.hp<=0){playEnemyDeathSound();S.enemiesDefeated=(S.enemiesDefeated||0)+1;S.combatLoot=(S.combatLoot||[]).concat(makeCombatLoot(e));clog('<b>'+e.name+'</b>倒下了。');}
  zeroCaseOfferMaggieMove(window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1);
}


function isRemington870(){
  return window.ZERO_CASE_WEAPON_REGISTRY.is(S.equipment?.firearm,'remington870');
}
function isMp5(){
  return window.ZERO_CASE_WEAPON_REGISTRY.is(S.equipment?.firearm,'mp5');
}
function isModel500(){return window.ZERO_CASE_WEAPON_REGISTRY.is(S.equipment?.firearm,'sw_model500');}
function isModel70(){return window.ZERO_CASE_WEAPON_REGISTRY.is(S.equipment?.firearm,'win_model70');}
function isFal(){
  return window.ZERO_CASE_WEAPON_REGISTRY.is(S.equipment?.firearm,'fal');
}

function shotgunDistance(a,b){
  const fn=(typeof window!=='undefined'&&typeof window.gridRC==='function')?window.gridRC:gridRC;const A=fn(Number(a||8)),B=fn(Number(b||8));
  return Math.abs(A.r-B.r)+Math.abs(A.c-B.c);
}
function shotgunHitChance(dist,e){const chance=window.ZERO_CASE_WEAPON_REGISTRY.hitChance('remington870',dist,'player',S);return window.ZERO_CASE_SKILLS?.gunHitChance?.(chance,e)??chance;}

// FIREARM_PROJECTILE_SPEED_CONTRACT_V1: all firearm projectile animation timing is distance-proportional.
// `combat.projectileMs` is the visual travel time at that weapon's maximum range; closer shots scale down by tile distance.
// Keep this as the single timing owner so future player/enemy firearms do not reintroduce fixed near-range slow motion.
function firearmProjectileDuration(fromSlot,toSlot,weaponKind='generic',fallbackMs=760){
  try{
    const reg=window.ZERO_CASE_WEAPON_REGISTRY,weapon=reg&&typeof reg.resolve==='function'?reg.resolve(weaponKind):(reg&&typeof reg.get==='function'?reg.get(weaponKind):null);
    const dist=Math.max(1,shotgunDistance(fromSlot,toSlot));
    const range=Math.max(1,Number(weapon?.combat?.range)||dist);
    const maxRangeMs=Math.max(1,Number(weapon?.combat?.projectileMs)||Number(fallbackMs)||760);
    return Math.max(70,Math.round(maxRangeMs*Math.min(dist,range)/range));
  }catch(_){return Math.max(70,Number(fallbackMs)||760);}
}
window.firearmProjectileDuration=firearmProjectileDuration;

function executeShotgunAttack(e){
  if(!e)return;
  const from=Number(S.playerSlot||22),to=Number(e.slot||22),dist=shotgunDistance(from,to);
  const chance=shotgunHitChance(dist,e);
  const weapon=window.ZERO_CASE_WEAPON_REGISTRY.get('remington870');
  const pellets=weapon.combat.pellets;
  S.ammo=Math.max(0,Number(S.ammo||0)-1);
  storeCurrentWeaponAmmo();
  playShotgunFx(from,to,firearmProjectileDuration(from,to,'remington870',790));
  // 霰彈槍的 8 顆彈頭各自判定命中、各自擲傷害；不是整發共用一次傷害。
  // 每顆命中彈頭各自造成 19～35 傷害，最後把所有命中的彈頭傷害加總。
  const pelletDamages=[];
  for(let i=0;i<pellets;i++){
    if(Math.random()<chance) pelletDamages.push(weapon.combat.playerDamage.min+Math.floor(Math.random()*(weapon.combat.playerDamage.max-weapon.combat.playerDamage.min+1)));
  }
  const hits=pelletDamages.length;
  let d=pelletDamages.reduce((sum,v)=>sum+v,0);
  const appliedD=applyPlayerDamageToEnemy(e,d,'shotgun');
  focusCombatCameraToSlot(e.slot);
  d=appliedD;if(d>0) showDamagePopup(e.slot,d);
  renderCombat();
  if(hits>0){
    clog(weapon.name+'：'+(hits>0?'命中 <b>'+e.name+'</b>，命中 <b>'+hits+' 發</b>，造成 <b>'+d+'</b> 傷害。':'未命中 <b>'+e.name+'</b>。'));
    playHitSound();
  }else{
    clog(weapon.name+'：未命中。');
  }
  if(e.hp<=0){
    playEnemyDeathSound();S.enemiesDefeated=(S.enemiesDefeated||0)+1;
    S.combatLoot=(S.combatLoot||[]).concat(makeCombatLoot(e));
    clog('<b>'+e.name+'</b>倒下了。');
  }
  if(!aliveEnemies().length){enterClearedBattlefield({consumeAction:true,cost:window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1,announce:true});return}
  completePlayerAction(window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1);
}

function executeMp5BurstAttack(e){
  if(!e)return;
  const weapon=window.ZERO_CASE_WEAPON_REGISTRY.get('mp5'),shots=Math.min(Number(weapon.combat.burstSize)||5,Math.max(0,Number(S.ammo)||0));
  if(shots<=0)return;
  const from=Number(S.playerSlot||22),to=Number(e.slot),dist=shotgunDistance(from,to),chance=(window.ZERO_CASE_SKILLS?.gunHitChance?.(window.ZERO_CASE_WEAPON_REGISTRY.hitChance(weapon.id,dist,'player',S),e)??window.ZERO_CASE_WEAPON_REGISTRY.hitChance(weapon.id,dist,'player',S));
  S.ammo=Math.max(0,Number(S.ammo||0)-shots);storeCurrentWeaponAmmo();window.ZERO_CASE_REGIONS?.shatterWindowsOnShot?.(from,to,S.combatMap);focusCombatCameraToSlot(to);
  let hits=0,total=0;
  playMp5BurstFx(from,to,shots,Number(weapon.combat.burstIntervalMs||95),firearmProjectileDuration(from,to,weapon.id,weapon.combat.projectileMs));
  for(let i=0;i<shots;i++){
    setTimeout(()=>{if(window.playMp5Sfx)window.playMp5Sfx('shot',.92);},i*Number(weapon.combat.burstIntervalMs||95));
    setTimeout(()=>{if(window.playMp5Sfx)window.playMp5Sfx('casing',.42,.94+i*.04);},330+i*115);
    if(Math.random()>=chance)continue;
    hits++;
    const raw=weapon.combat.playerDamage.min+Math.floor(Math.random()*(weapon.combat.playerDamage.max-weapon.combat.playerDamage.min+1));
    total+=raw;
    if(e.hp>0){const d=applyPlayerDamageToEnemy(e,raw,'gun');if(d>0)showDamagePopup(to,d);}
  }
  renderCombat();
  clog(weapon.name+'：'+(hits>0?'命中 <b>'+e.name+'</b>，命中 <b>'+hits+' 發</b>，造成 <b>'+total+'</b> 傷害。':'未命中 <b>'+e.name+'</b>。'));
  if(hits>0)playHitSound();
  if(e.hp<=0){playEnemyDeathSound();S.enemiesDefeated=(S.enemiesDefeated||0)+1;S.combatLoot=(S.combatLoot||[]).concat(makeCombatLoot(e));clog('<b>'+e.name+'</b>倒下了。');}
  if(!aliveEnemies().length){enterClearedBattlefield({consumeAction:true,cost:window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1,announce:true});return}
  completePlayerAction(window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1);
}

function model500Targets(e){
  const from=Number(S.playerSlot),to=Number(e.slot),terrain=window.ZERO_CASE_TERRAIN;
  return window.ZERO_CASE_MODEL500_TRAJECTORY.targets(from,to,aliveEnemies(),window.gridRC,(origin,_target,cell)=>{
    const slot=window.gridSlot(cell.r,cell.c);return !!slot&&(!terrain?.lineClear||terrain.lineClear(origin,slot));
  },2);
}
function applyModel500Hits(e){
  const weapon=window.ZERO_CASE_WEAPON_REGISTRY.get('sw_model500'),targets=model500Targets(e),from=Number(S.playerSlot);
  let penetrated=false;
  for(const target of targets){
    const terminal=target===e,dist=shotgunDistance(from,target.slot),chance=(window.ZERO_CASE_SKILLS?.gunHitChance?.(window.ZERO_CASE_WEAPON_REGISTRY.hitChance(weapon.id,dist,'player',S),target)??window.ZERO_CASE_WEAPON_REGISTRY.hitChance(weapon.id,dist,'player',S));
    if(Math.random()>=chance){clog(terminal&&penetrated?'子彈穿透前方目標後，未命中後方目標 <b>'+e.name+'</b>。':weapon.name+'：未命中 <b>'+target.name+'</b>。');continue;}
    if(!terminal)penetrated=true;
    const raw=98+Math.floor(Math.random()*35),d=applyPlayerDamageToEnemy(target,raw,'gun');
    if(d>0){showDamagePopup(target.slot,d);playHitSound();}
    window.playModel500Impact?.(target.slot,terminal?(targets.length===1?'single':'terminal'):'penetration');
    clog(weapon.name+'：'+(terminal?'命中':'穿透命中')+' <b>'+target.name+'</b>，造成 <b>'+d+'</b> 傷害。');
    if(target.hp<=0)markEnemyDeathVisualPending(target);
  }
  renderCombat();return targets;
}
function executeModel500Attack(e){
  if(!e||!model500Targets(e).length)return;
  S.ammo=Math.max(0,Number(S.ammo||0)-1);storeCurrentWeaponAmmo();
  window.ZERO_CASE_REGIONS?.shatterWindowsOnShot?.(Number(S.playerSlot),Number(e.slot),S.combatMap);window.playModel500Sfx?.('shot',.95);window.playModel500ShotFx?.(Number(S.playerSlot),Number(e.slot),firearmProjectileDuration(S.playerSlot,e.slot,'sw_model500',650));
  applyModel500Hits(e);window.zeroCaseCommitEnemyDeathVisuals?.();renderCombat();
  if(!aliveEnemies().length){enterClearedBattlefield({consumeAction:true,cost:window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1,announce:true});return;}
  completePlayerAction(window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1);
}

async function executeModel70Attack(e){
  if(!e||!isWeaponAimed()||SW.busy)return;const map=S.combatMap;SW.busy=true;let ownsBusy=true;
  try{
  await window.ZERO_CASE_MODEL70_EFFECTS?.prepare?.();if(!S.combat||S.hp<=0||e.hp<=0||S.combatMap!==map)return;
  const weapon=window.ZERO_CASE_WEAPON_REGISTRY.get('win_model70'),from=Number(S.playerSlot??22),to=Number(e.slot),dist=shotgunDistance(from,to),chance=(window.ZERO_CASE_SKILLS?.gunHitChance?.(window.ZERO_CASE_WEAPON_REGISTRY.hitChance(weapon.id,dist,'player',S),e)??window.ZERO_CASE_WEAPON_REGISTRY.hitChance(weapon.id,dist,'player',S));
  S.ammo=Math.max(0,Number(S.ammo||0)-1);storeCurrentWeaponAmmo();focusCombatCameraToSlot(to);
  window.ZERO_CASE_REGIONS?.shatterWindowsOnShot?.(from,to,map);window.playLocalSfx?.('oldHunterFire',1);try{await window.playModel70ShotFx?.(from,to,firearmProjectileDuration(from,to,weapon.id,weapon.combat.projectileMs));}catch(_){}
  if(!S.combat||S.hp<=0||S.combatMap!==map)return;
  if(Math.random()<chance){const raw=weapon.combat.playerDamage.min+Math.floor(Math.random()*(weapon.combat.playerDamage.max-weapon.combat.playerDamage.min+1)),d=applyPlayerDamageToEnemy(e,raw,'gun',{armorPiercing:true});if(d>0){showDamagePopup(to,d);playHitSound();window.playModel70ImpactFx?.(to);}clog(weapon.name+'：命中 <b>'+e.name+'</b>，造成 <b>'+d+'</b> 傷害。');}
  else{window.ZERO_CASE_MODEL70_EFFECTS?.miss?.(to);clog(weapon.name+'：未命中 <b>'+e.name+'</b>。');}
  renderCombat();await new Promise(resolve=>setTimeout(resolve,170));if(!S.combat||S.combatMap!==map)return;
  window.ZERO_CASE_MODEL70_EFFECTS?.recover?.(from,to);window.playLocalSfx?.('oldHunterBolt',.9,()=>window.playLocalSfx?.('model70Casing',.85));
  if(e.hp<=0)window.zeroCaseQueueEnemyDeath?.(e);
  await window.ZERO_CASE_MODEL70_EFFECTS?.settle?.();await window.zeroCaseWaitForCombatFloatSettled?.();if(!S.combat||S.combatMap!==map)return;window.zeroCaseCommitEnemyDeathVisuals?.();SW.busy=false;ownsBusy=false;
  if(!aliveEnemies().length){enterClearedBattlefield({consumeAction:true,cost:window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1,announce:true});return;}completePlayerAction(window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1);
  }finally{if(ownsBusy&&S.combatMap===map)SW.busy=false;}
}

function executeGunAttack(e){
  if(!e)return;
  S.ammo=Math.max(0,Number(S.ammo||0)-1);
  storeCurrentWeaponAmmo();
  playGunSound();
  const weapon=window.ZERO_CASE_WEAPON_REGISTRY.get('beretta92f');
  let d=weapon.combat.playerDamage.min+Math.floor(Math.random()*(weapon.combat.playerDamage.max-weapon.combat.playerDamage.min+1));
  const chance=(window.ZERO_CASE_SKILLS?.gunHitChance?.(window.ZERO_CASE_WEAPON_REGISTRY.hitChance(weapon.id,shotgunDistance(Number(S.playerSlot||22),Number(e.slot)),'player',S),e)??window.ZERO_CASE_WEAPON_REGISTRY.hitChance(weapon.id,shotgunDistance(Number(S.playerSlot||22),Number(e.slot)),'player',S));
  const appliedD=Math.random()<chance?applyPlayerDamageToEnemy(e,d,'gun'):0;focusCombatCameraToSlot(e.slot);playGunFx(Number(S.playerSlot||22),e.slot,firearmProjectileDuration(Number(S.playerSlot||22),e.slot,'beretta92f',650));d=appliedD;if(d>0)showDamagePopup(e.slot,d);renderCombat();
  clog(weapon.name+'：'+(d>0?'命中 <b>'+e.name+'</b>，造成 <b>'+d+'</b> 傷害。':'未命中 <b>'+e.name+'</b>。'));
  if(e.hp<=0){playEnemyDeathSound();S.enemiesDefeated=(S.enemiesDefeated||0)+1;S.combatLoot=(S.combatLoot||[]).concat(makeCombatLoot(e));clog('<b>'+e.name+'</b>倒下了。');}
  if(!aliveEnemies().length){enterClearedBattlefield({consumeAction:true,cost:window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1,announce:true});return}
  completePlayerAction(window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1);
}

function executeFalBurstAttack(e){
  if(!e)return;
  const weapon=window.ZERO_CASE_WEAPON_REGISTRY.get('fal'),shots=Math.min(Number(weapon.combat.burstSize)||3,Math.max(0,Number(S.ammo)||0));
  if(shots<=0)return;
  const from=Number(S.playerSlot||22),to=Number(e.slot),dist=shotgunDistance(from,to),chance=(window.ZERO_CASE_SKILLS?.gunHitChance?.(window.ZERO_CASE_WEAPON_REGISTRY.hitChance(weapon.id,dist,'player',S),e)??window.ZERO_CASE_WEAPON_REGISTRY.hitChance(weapon.id,dist,'player',S));
  S.ammo=Math.max(0,Number(S.ammo||0)-shots);storeCurrentWeaponAmmo();window.ZERO_CASE_REGIONS?.shatterWindowsOnShot?.(from,to,S.combatMap);focusCombatCameraToSlot(to);
  let hits=0,total=0;
  for(let i=0;i<shots;i++){
    setTimeout(()=>{if(window.playFalSfx)window.playFalSfx('shot',.86);setTimeout(()=>{if(window.playFalSfx)window.playFalSfx('casing',.42,.94+i*.04);},260);Promise.resolve().then(()=>playFalShotFx(from,to,firearmProjectileDuration(from,to,weapon.id,weapon.combat.projectileMs),i+1)).catch(err=>{console.warn('[ZeroCase FAL VFX]',err);});},i*Number(weapon.combat.burstIntervalMs||350));
    if(Math.random()>=chance)continue;
    hits++;
    const raw=weapon.combat.playerDamage.min+Math.floor(Math.random()*(weapon.combat.playerDamage.max-weapon.combat.playerDamage.min+1));
    total+=raw;
    if(e.hp>0){const d=applyPlayerDamageToEnemy(e,raw,'gun');if(d>0)showDamagePopup(to,d);}
  }
  renderCombat();
  clog(weapon.name+'：'+(hits>0?'命中 <b>'+e.name+'</b>，命中 <b>'+hits+' 發</b>，造成 <b>'+total+'</b> 傷害。':'未命中 <b>'+e.name+'</b>。'));
  if(hits>0)playHitSound();
  if(e.hp<=0){playEnemyDeathSound();S.enemiesDefeated=(S.enemiesDefeated||0)+1;S.combatLoot=(S.combatLoot||[]).concat(makeCombatLoot(e));clog('<b>'+e.name+'</b>倒下了。');}
  if(!aliveEnemies().length){enterClearedBattlefield({consumeAction:true,cost:window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1,announce:true});return}
  completePlayerAction(window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1);
}

function playerGun(){
  if(!S.combat||SW.busy||SW.turnOwner!=='player')return;
  if(Number.isFinite(Number(S.actionPoints))&&Number(S.actionPoints)<(window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1)){clog('手部重傷：目前行動值不足以完成武器操作。');return;}
  if(currentWeaponDefinition().combat?.requiresAim&&!isWeaponAimed()){clog('必須先瞄準。');renderCombat();return;}
  if(!S.equipment || !S.equipment.firearm || S.equipment.firearm==='無'){
    clearCombatMenus();clog('目前沒有裝備槍械。');renderCombat();return;
  }
  if(Number(S.ammo||0)<=0){
    clearCombatMenus();clog('目前彈倉／彈倉沒有可用彈藥，請先換彈或填彈。');renderCombat();return;
  }
  if(!aliveEnemies().length){clearCombatMenus();clog('目前沒有可攻擊的目標。');renderCombat();return;}
  clearCombatMenus();SW.pendingAttack='gun';renderCombat();
}

function playerGuard(){
  if(!S.combat||SW.busy||SW.turnOwner!=='player')return;
  clearCombatMenus();S.defenseMode='guard';clog('你架起武器，準備承受接下來的近戰攻擊。');completePlayerAction();
}
function playerCover(){
  if(!S.combat||SW.busy||SW.turnOwner!=='player')return;
  clearCombatMenus();S.defenseMode='cover';clog('你尋找掩體，準備降低槍械造成的傷害。');completePlayerAction();
}

function playerReload(){
  if(!S.combat||SW.busy||SW.turnOwner!=='player')return false;
  if(Number.isFinite(Number(S.actionPoints))&&Number(S.actionPoints)<(window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1)){clog('手部重傷：目前行動值不足以完成裝填。');return false;}
  if(isRemington870()||isModel70()){
    const weapon=isModel70()?window.ZERO_CASE_WEAPON_REGISTRY.get('win_model70'):window.ZERO_CASE_WEAPON_REGISTRY.get('remington870'),cap=weapon.ammo.capacity;
    if(Number(S.ammo||0)>=cap){clog(weapon.name+' 的彈倉已滿。');return false}
    if(Number(S.reserveAmmo||0)<=0){clog('沒有可用的 '+weapon.ammo.label+'。');return false}
    clearCombatMenus();
    S.ammo=Math.min(cap,Number(S.ammo||0)+weapon.ammo.reloadAmount);
    S.reserveAmmo=Math.max(0,Number(S.reserveAmmo||0)-weapon.ammo.reloadAmount);
    if(isModel70())window.playLocalSfx?.('oldHunterBolt',.9);else if(window.playShotgunSfx)window.playShotgunSfx('cock',1);
    window.ZERO_CASE_NOISE?.emit?.({slot:S.playerSlot,kind:'reload',source:'player',label:'裝填聲'});clog('你將一發 <b>'+weapon.ammo.label+'</b>填入'+weapon.name+'。彈倉 <b>'+S.ammo+'/'+cap+'</b>，備用 <b>'+S.reserveAmmo+'</b> 發。');
    storeCurrentWeaponAmmo();renderCombat();completePlayerAction(window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1);return true;
  }
  if((S.equipment?.firearm||'無')==='無'){clog('目前沒有裝備槍械。');return false}
  const weapon=currentWeaponDefinition(),cap=Number(weapon?.ammo?.capacity||S.magCapacity||15),reserve=Number(S.reserveAmmo||0),revolver=isModel500(),reloadUnit=revolver?'彈輪':'彈匣';if(S.ammo>=cap){clog(weapon.name+' 已裝滿，不需要換彈。');return false}if(reserve<cap){clog('沒有裝滿的備用'+reloadUnit+'可供更換。');return false}clearCombatMenus();S.ammo=cap;S.magCapacity=cap;S.reserveAmmo=reserve-cap;S.spareMagazines=Math.floor(S.reserveAmmo/cap);storeCurrentWeaponAmmo();if(revolver){window.playModel500Sfx?.('eject',.6);setTimeout(()=>window.playModel500Sfx?.('reload',.9),230);}else if(isMp5()){if(window.playMp5Sfx)window.playMp5Sfx('reload',.9);}else if(isFal()){if(window.playFalSfx)window.playFalSfx('reload',.9);}else if(window.playLocalSfx)window.playLocalSfx('berettaLoad',.9);window.ZERO_CASE_NOISE?.emit?.({slot:S.playerSlot,kind:'reload',source:'player',label:'裝填聲'});clog(revolver?'你替'+weapon.name+'更換了一個滿裝彈輪：'+cap+' 發；原彈輪的餘彈不保留。剩餘備用彈藥 '+S.reserveAmmo+' 發。':'你替'+weapon.name+'更換了一個滿裝彈匣：'+cap+' 發；原彈匣的餘彈不保留。剩餘備用彈藥 '+S.reserveAmmo+' 發。');renderCombat();completePlayerAction(window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1);return true;
}
function combatEscapeZone(){
  if(!S.combatMap)return false;
  const goal=Number(S.combatMap.escape),pos=Number(S.playerSlot);
  if(!goal||!pos||typeof window.gridRC!=="function")return false;
  return pos===goal;
}
function persistentRegionActive(){return !!window.S?.regionState?.activeNode;}
function nearbyGroundLoot(){
 const pos=Number(S.playerSlot||0),a=typeof window.gridRC==='function'?window.gridRC(pos):null;if(!a)return [];
 return (S.combatLoot||[]).map((item,index)=>({item,index})).filter(x=>{const b=window.gridRC(Number(x.item.slot||0));return b&&Math.max(Math.abs(a.r-b.r),Math.abs(a.c-b.c))<=1;});
}
function collectNearbyGroundLoot(){
 const near=nearbyGroundLoot();if(!near.length)return false;let picked=0,blocked=0;
 for(const x of near.slice().reverse()){
  const result=addCombatLootItem(x.item);if(!result.ok){blocked++;continue;}
  picked+=result.added;if(result.complete)S.combatLoot.splice(x.index,1);else x.item.count=Math.max(0,Number(x.item.count||0)-result.added);
 }
 if(picked)clog('<span class="ok">你拾取了附近敵人留下的物資。</span>');
 if(blocked)clog('<span class="warn">部分物資因背包空間不足而留在原地。</span>');
 renderCombat();return picked>0||blocked>0;
}
function spatialInNine(slot){
 const a=typeof window.gridRC==='function'?window.gridRC(Number(S.playerSlot||0)):null,b=typeof window.gridRC==='function'?window.gridRC(Number(slot||0)):null;
 return !!(a&&b&&Math.max(Math.abs(a.r-b.r),Math.abs(a.c-b.c))<=1);
}
function investigationTargetsAt(slot){
 if(!spatialInNine(slot))return [];
 const rs=window.ZERO_CASE_REGIONS?.ensure?.(),rec=rs?.nodes?.[rs.activeNode];
 return (S.combatMap?.connectors||[]).filter(c=>{if(Number(c.slot)!==Number(slot))return false;const hiddenKnown=!!(c.hidden&&rec?.discoveredConnectors?.[String(c.slot)]);return c.kind==='investigation'||hiddenKnown;}).map(c=>({kind:'investigation',label:String(c.hidden?'？？？':(c.label||c.title||'調查目標')),connector:c}));
}
function interactionTargetsAt(slot){
 if(!spatialInNine(slot))return [];
 const out=[],door=window.ZERO_CASE_REGIONS?.doorAt?.(slot);if(door)out.push({kind:'door',label:String((window.ZERO_CASE_REGIONS?.doorIsOpen?.(door)?'關閉 ':'開啟 ')+(door.label||'客房門')),door});
 for(const c of (S.combatMap?.connectors||[]))if(Number(c.slot)===Number(slot)&&c.kind!=='investigation')out.push({kind:'connector',label:String(c.kind==='safehouseEscape'?'進入'+(c.destinationLabel||'舊倉庫'):(c.label||'連接點')),connector:c});
 if(Number(S.combatMap?.escape)===Number(slot))out.push({kind:'escape',label:'離開目前區域'});
 if((S.combatLoot||[]).some(x=>Number(x.slot||0)===Number(slot)))out.push({kind:'loot',label:'拾取地面物資'});
 return out;
}
function openSpatialChoiceMenu(mode,slot,targets){
 const o=$("combatMenuOverlay"),title=$("combatMenuTitle"),box=$("combatMenuOptions");if(!o||!title||!box)return false;
 SW.spatialChoices=targets.slice();title.textContent=(mode==='investigate'?'選擇調查目標':'選擇互動目標')+'・第 '+Number(slot)+' 格';
 box.innerHTML=targets.map((t,i)=>'<button type="button" data-spatial-choice="'+i+'">'+String(t.label||'目標')+'</button>').join('');
 o.style.display='flex';o.setAttribute('aria-hidden','false');o.dataset.openMenu='spatialChoice';return true;
}
function executeSpatialTarget(target){
 if(!target)return false;
 const keepMode=target.kind!=='escape'&&(target.kind!=='connector'||target.connector?.kind==='alarmDoor'||(target.connector?.locked&&!S.flags?.[target.connector.key]));
 clearCombatMenus(keepMode);
 if(target.kind==='investigation'){const c=target.connector;clog('<span class="ok">調查：'+String(c.hidden?'？？？':(c.label||'調查目標'))+'</span>');return c.hidden?!!window.ZERO_CASE_REGIONS?.investigateConnector?.(c):!!window.ZERO_CASE_REGIONS?.useConnector?.(c);}
 if(target.kind==='door'){clog('<span class="ok">互動：'+String(target.label)+'</span>');return !!window.ZERO_CASE_REGIONS?.toggleDoor?.(target.door);}
 if(target.kind==='connector'){clog('<span class="ok">互動：'+String(target.label)+'</span>');if(target.connector?.kind==='alarmDoor')return !!window.ZERO_CASE_NOISE?.triggerAlarm?.(target.connector);return !!window.ZERO_CASE_REGIONS?.useConnector?.(target.connector);}
 if(target.kind==='escape'){clog('<span class="ok">互動：你從撤離點離開目前區域。</span>');endCombat('escape');return true;}
 if(target.kind==='loot')return collectGroundLootAtSlot(target.slot);
 return false;
}
function collectGroundLootAtSlot(slot){
 const picks=(S.combatLoot||[]).map((item,index)=>({item,index})).filter(x=>Number(x.item.slot||0)===Number(slot));if(!picks.length)return false;let picked=0,blocked=0;
 for(const x of picks.slice().reverse()){const result=addCombatLootItem(x.item);if(!result.ok){blocked++;continue;}picked+=result.added;if(result.complete)S.combatLoot.splice(x.index,1);else x.item.count=Math.max(0,Number(x.item.count||0)-result.added);}
 if(picked)clog('<span class="ok">你拾取了指定位置的物資。</span>');if(blocked)clog('<span class="warn">部分物資因背包空間不足而留在原地。</span>');renderCombat();return picked>0||blocked>0;
}
function spatialSlotHasTarget(slot){return SW.spatialMode==='investigate'?investigationTargetsAt(slot).length>0:SW.spatialMode==='interact'?interactionTargetsAt(slot).length>0:false;}
function selectSpatialTarget(slot){
 if(!S.combat||SW.busy||SW.turnOwner!=='player'||!SW.spatialMode)return false;slot=Number(slot);if(!spatialInNine(slot)){clog('只能選擇玩家周圍九宮格內的目標。');renderCombat();return false;}
 const mode=SW.spatialMode,targets=mode==='investigate'?investigationTargetsAt(slot):interactionTargetsAt(slot);targets.forEach(t=>{if(t.kind==='loot')t.slot=slot;});
 if(!targets.length){clog(mode==='investigate'?'這一格沒有可調查的目標。':'這一格沒有可互動的目標。');renderCombat();return false;}
 if(targets.length>1)return openSpatialChoiceMenu(mode,slot,targets);
 return executeSpatialTarget(targets[0]);
}
function selectSpatialTargetChoice(index){const target=SW.spatialChoices?.[Number(index)];return executeSpatialTarget(target);}
function playerInvestigate(){
 if(!S.combat||SW.busy||SW.turnOwner!=="player")return false;clearCombatMenus();SW.pendingAttack=null;SW.moveMode=false;
 const pos=Number(S.playerSlot||0),a=typeof window.gridRC==='function'?window.gridRC(pos):null;let count=0;if(a)for(let r=a.r-1;r<=a.r+1;r++)for(let c=a.c-1;c<=a.c+1;c++){const slot=window.gridSlot?.(r,c);if(slot)count+=investigationTargetsAt(slot).length;}
 if(!count){SW.spatialMode=null;clog('周圍九宮格內沒有可調查的目標。');renderCombat();return false;}
 SW.spatialMode='investigate';clog('調查模式：請點擊玩家周圍九宮格內要調查的位置。');renderCombat();return true;
}
function playerInteract(){
 if(!S.combat||SW.busy||SW.turnOwner!=="player")return false;clearCombatMenus();SW.pendingAttack=null;SW.moveMode=false;
 const pos=Number(S.playerSlot||0),a=typeof window.gridRC==='function'?window.gridRC(pos):null;let count=0;if(a)for(let r=a.r-1;r<=a.r+1;r++)for(let c=a.c-1;c<=a.c+1;c++){const slot=window.gridSlot?.(r,c);if(slot)count+=interactionTargetsAt(slot).length;}
 if(!count){SW.spatialMode=null;clog('周圍九宮格內沒有可互動的目標。');renderCombat();return false;}
 SW.spatialMode='interact';clog('互動模式：請點擊玩家周圍九宮格內要互動的位置。');renderCombat();return true;
}
function playerRetreat(){return playerInteract();}

function playerMove(dir){
  if(!S.combat||SW.busy||SW.turnOwner!=='player')return;
  if(Number.isFinite(Number(S.actionPoints))&&Number(S.actionPoints)<(window.ZERO_CASE_STATUS?.actionCost?.('move',1)||1)){clog('腳部重傷：目前行動值不足以移動。');return;}
  if(S.skillState?.tanglePending&&!SW.tangleBoardMove)return;
  const P=gridRC(Number(S.playerSlot||22));
  const d={up:[-1,0],down:[1,0],left:[0,-1],right:[0,1]}[dir]; if(!d)return;
  const ns=gridSlot(P.r+d[0],P.c+d[1]);
  if(!ns){clog('那個方向沒有可走的格子。');return}if(window.isBlocked12?.(ns)){clog('那個格子被地形阻擋。');return}
  if(aliveEnemies().some(e=>Number(e.slot)===ns)){clog('那個格子被敵人佔據。');return}
  const special=!!(S.skillState?.tanglePending||S.skillState?.pursuitMovePending);S.playerSlot=ns;SW.playerSlot=ns;window.ZERO_CASE_COMBAT_RUNTIME?.applyGroundFireEntry?.('player',gridSlot(P.r,P.c),ns);if(S.hp<=0){renderCombat();handlePlayerDeath();return;}SW.cameraSlot=combatCameraCenterForSlot(ns);SW.cameraManual=false;playStepSound();window.ZERO_CASE_NOISE?.emit?.({slot:Number(S.playerSlot),intensity:2,kind:'movement',source:'player',label:'腳步聲'});clearCombatMenus();renderCombat();if(special)zeroCaseFinishMaggieMove();else if(S.skillState?.freeMove){S.skillState.freeMove=false;clog('突破：本次移動不消耗行動值。');}else{completePlayerAction(window.ZERO_CASE_STATUS?.actionCost?.('move',1)||1);if(S.combat&&S.hp>0&&!aliveEnemies().length){SW.moveMode=true;renderCombat();}}
}

function enterCombatMoveMode(){
  if(!S.combat||SW.busy||SW.turnOwner!=="player"||S.skillState?.tanglePending||S.skillState?.pursuitMovePending)return;
  clearCombatMenus();SW.pendingAttack=null;SW.moveMode=true;SW.cameraManual=false;SW.cameraSlot=combatCameraCenterForSlot(Number(S.playerSlot||1));
  if(typeof window.__zeroCaseFocusPlayerCombat==='function')window.__zeroCaseFocusPlayerCombat();
  (window.renderCombat||renderCombat)();
}
function playerMoveToSlot(ns){
  if(!S.combat||SW.busy||SW.turnOwner!=="player"||!SW.moveMode)return;
  if(Number.isFinite(Number(S.actionPoints))&&Number(S.actionPoints)<(window.ZERO_CASE_STATUS?.actionCost?.('move',1)||1)){clog('腳部重傷：目前行動值不足以移動。');return;}
  if(S.skillState?.tanglePending&&!SW.tangleBoardMove)return;
  const target=Number(ns),p=window.gridRC(Number(S.playerSlot||1)),q=window.gridRC(target);
  if(!q||!target)return;
  if(Math.abs(q.r-p.r)+Math.abs(q.c-p.c)!==1){clog('只能移動到主角上下左右相鄰的格子。');return;}
  if(window.isBlocked12(target)){clog('那個格子被地形阻擋。');return;}
  if(aliveEnemies().some(e=>Number(e.slot)===target)){clog('那個格子被敵人佔據。');return;}
  SW.moveMode=true;if(window.ZERO_CASE_CAMERA?.clearPin)window.ZERO_CASE_CAMERA.clearPin();S.playerSlot=target;SW.playerSlot=target;window.ZERO_CASE_COMBAT_RUNTIME?.applyGroundFireEntry?.('player',window.gridSlot(p.r,p.c),target);if(S.hp<=0){renderCombat();handlePlayerDeath();return;}SW.cameraSlot=combatCameraCenterForSlot(target);SW.cameraManual=false;
  playStepSound();window.ZERO_CASE_NOISE?.emit?.({slot:Number(S.playerSlot),intensity:2,kind:'movement',source:'player',label:'腳步聲'});clearCombatMenus();(window.renderCombat||renderCombat)();
  const regionConnector=window.ZERO_CASE_REGIONS?.connectorAt?.(target);if(regionConnector){const rs=window.ZERO_CASE_REGIONS?.ensure?.(),rec=rs?.nodes?.[rs.activeNode],hiddenInvestigated=!!rec?.investigatedConnectors?.[String(regionConnector.slot)];const hiddenNeedsInvestigation=regionConnector.hidden&&!hiddenInvestigated;const label=hiddenNeedsInvestigation?'？？？':(regionConnector.kind==='safehouseEscape'?'進入'+(regionConnector.destinationLabel||'舊倉庫'):(regionConnector.label||'連接點'));clog('<span class="ok">已抵達可'+(hiddenNeedsInvestigation||regionConnector.kind==='investigation'?'調查目標：':'互動點：')+String(label)+'</span>');}else if(S.combatMap&&target===S.combatMap.escape)clog('<span class="ok">已抵達可互動點：逃離</span>');
  if(S.skillState?.tanglePending||S.skillState?.pursuitMovePending)zeroCaseFinishMaggieMove();else if(S.skillState?.freeMove){S.skillState.freeMove=false;clog('突破：本次移動不消耗行動值。');}else{completePlayerAction(window.ZERO_CASE_STATUS?.actionCost?.('move',1)||1);if(S.combat&&S.hp>0&&!aliveEnemies().length){SW.moveMode=true;(window.renderCombat||renderCombat)();}}
}
function moveEnemyTowardPlayer(e){
  // v5.3.28：真正的 15×15 BFS 尋路。允許尋路經過主角格作為終點，但實際只執行第一個合法鄰格。
  // 每回合只走 1 格、只允許上下左右；不在這裡直接修改 e.slot，避免「先瞬移再還原」造成回合／動畫錯亂。
  if(!e||!S.combatMap)return false;
  const round=Number(SW.round||1);
  if(e._movedCombatRound===round)return false;
  const start=Number(e.slot),goal=Number(S.playerSlot);
  if(!start||!goal||start===goal)return false;
  const occupied=new Set(aliveEnemies().filter(x=>x!==e).map(x=>Number(x.slot)));
  const blocked=new Set([...(S.combatMap.walls||[]),...(S.combatMap.cover||[])]);
  const q=[start],prev=new Map([[start,null]]);let qi=0;
  while(qi<q.length){
    const cur=q[qi++];
    if(cur===goal)break;
    for(const n of neighbors(cur)){
      if(prev.has(n)||blocked.has(n)||occupied.has(n))continue;
      // 主角可以作為 BFS 終點，讓 AI 能繞障礙找到路；實際移動時不會踩入主角格。
      if(n===goal){prev.set(n,cur);continue;}
      prev.set(n,cur);q.push(n);
    }
  }
  let next=null;
  if(prev.has(goal)){
    let cur=goal;
    while(prev.get(cur)!==null && prev.get(cur)!==start){cur=prev.get(cur);}
    if(prev.get(cur)===start)next=cur;
  }
  // 沒有完整路徑時，才從合法鄰格挑最接近主角者；仍然只走一格。
  if(!next){
    const opts=neighbors(start).filter(n=>!blocked.has(n)&&!occupied.has(n)&&n!==goal);
    opts.sort((a,b)=>man(a,goal)-man(b,goal));
    next=opts[0]||null;
  }
  if(!next){e._nextCombatStep=0;e._movedCombatRound=round;return false;}
  const A=rc(start),B=rc(next);
  if(Math.abs(A.r-B.r)+Math.abs(A.c-B.c)!==1){e._nextCombatStep=0;e._movedCombatRound=round;return false;}
  e._nextCombatStep=next;
  return true;
}

function enemyAttack(e){
  // 人類敵人的移動、近戰、手槍與霰彈槍各自使用獨立音效與行為。
  const playerSlot=Number(S.playerSlot||22);
  const dist=manhattan(Number(e.slot||7),playerSlot);

  if(window.ZERO_CASE_ENEMY_REGISTRY.isLegacyRobber(e)){
    if(e.weapon==='knife'){
      if(targetIsMeleeValid(e)){
        let d=12+Math.floor(Math.random()*11); // 12–22
        if(S.defenseMode==='guard')d=Math.ceil(d*.45);
        clearWeaponAim();const beforeHp=S.hp;S.hp=clamp(S.hp-d,0,S.maxHp);showPlayerDamageFeedback(beforeHp);
        if(window.applyIncomingStatusEffects)window.applyIncomingStatusEffects(e,'melee',d);
        playPlayerHurtSound();
        if(window.playMeleeSfx)window.playMeleeSfx('knife',.95);
        playMeleeFx(Number(e.slot||7),playerSlot);
        
        clog('<b>搶匪</b>以小刀攻擊，造成 <b>'+d+'</b> 傷害。');
        if(S.hp>0&&S.hp<=Math.ceil(S.maxHp*.2))playLowHpSound();
      }else if(moveEnemyTowardPlayer(e)){
        playStepSound(1,e);
      }
      return;
    }

    const firearm=window.ZERO_CASE_WEAPON_REGISTRY.resolve(e.weapon);
    if(firearm?.id==='beretta92f'){
      const rules=window.ZERO_CASE_COMBAT_RULES;
      const canFire=firearm.id==='win_model70'?(dist<=firearm.combat.range&&(!window.combatHasLineOfSight||window.combatHasLineOfSight(Number(e.slot),playerSlot))):(rules&&typeof rules.canShoot==='function'?rules.canShoot(Number(e.slot),playerSlot,firearm.id):(dist<=firearm.combat.range&&(!window.combatHasLineOfSight||window.combatHasLineOfSight(Number(e.slot),playerSlot))));
      if(!canFire){if(moveEnemyTowardPlayer(e))playStepSound(1,e);return;}
      // 貝瑞塔使用 15 發彈匣；打空後，下一個敵人回合才進行換彈。
      if(Number(e.enemyAmmo||0)<=0){
        e.reloading=true;
      }
      if(e.reloading){
        e.enemyAmmo=firearm.enemy.reloadAmount;
        e.enemyMagCapacity=firearm.enemy.magCapacity;
        e.reloading=false;
        // 彈藥無限，但換彈本身必須消耗一個敵人回合。
        playEnemyPistolReloadSound();
        clog('<b>搶匪</b>更換了一個新的貝瑞塔 92F 彈匣。');
        return;
      }
      let d=firearm.combat.playerDamage.min+Math.floor(Math.random()*(firearm.combat.playerDamage.max-firearm.combat.playerDamage.min+1));
      window.ZERO_CASE_VISIBILITY?.revealHighGroundAttacker?.(S.combatMap,e);
      if(S.defenseMode==='cover')d=Math.ceil(d*.55);
      e.enemyAmmo=Math.max(0,Number(e.enemyAmmo)-1);
      if(e.enemyAmmo===0)e.reloading=true;
      clearWeaponAim();const beforeHp=S.hp;S.hp=clamp(S.hp-d,0,S.maxHp);showPlayerDamageFeedback(beforeHp);
      if(window.applyIncomingStatusEffects)window.applyIncomingStatusEffects(e,'firearm',d);
      playPlayerHurtSound();
      playGunSound();
      playGunFx(e.slot,playerSlot,firearmProjectileDuration(e.slot,playerSlot,firearm.id,firearm.combat.projectileMs));
      
      clog(firearm.name+'：'+(d>0?'命中，造成 <b>'+d+'</b> 傷害。':'未命中。'));
      if(S.hp>0&&S.hp<=Math.ceil(S.maxHp*.2))playLowHpSound();
      return;
    }

    if(firearm?.id==='remington870'){
      const rules=window.ZERO_CASE_COMBAT_RULES;
      const canFire=firearm.id==='win_model70'?(dist<=firearm.combat.range&&(!window.combatHasLineOfSight||window.combatHasLineOfSight(Number(e.slot),playerSlot))):(rules&&typeof rules.canShoot==='function'?rules.canShoot(Number(e.slot),playerSlot,firearm.id):(dist<=firearm.combat.range&&(!window.combatHasLineOfSight||window.combatHasLineOfSight(Number(e.slot),playerSlot))));
      if(!canFire){if(moveEnemyTowardPlayer(e))playStepSound(1,e);return;}
      if(e.reloading){
        e.enemyAmmo=firearm.enemy.reloadAmount;e.reloading=false;
        if(window.playShotgunSfx)window.playShotgunSfx('cock',.9);
        clog('<b>搶匪</b>重新裝填了一發 12號霰彈。');
        return;
      }
      // 870 only fires when loaded; one shot is consumed and the next enemy turn reloads it.
      // 敵方 870 同樣以 8 顆彈頭逐顆判定命中、逐顆擲 19～35 傷害，再加總。
      const chance=window.ZERO_CASE_WEAPON_REGISTRY.hitChance(firearm.id,dist,'fallbackEnemy');
      window.ZERO_CASE_VISIBILITY?.revealHighGroundAttacker?.(S.combatMap,e);
      const pelletDamages=[];
      for(let i=0;i<firearm.combat.pellets;i++){
        if(Math.random()<chance) pelletDamages.push(firearm.combat.playerDamage.min+Math.floor(Math.random()*(firearm.combat.playerDamage.max-firearm.combat.playerDamage.min+1)));
      }
      let d=pelletDamages.reduce((sum,v)=>sum+v,0);
      if(S.defenseMode==='cover'&&d>0)d=Math.ceil(d*.55);
      e.enemyAmmo=0;e.reloading=true;
      playPlayerHurtSound();
      if(window.playShotgunSfx)window.playShotgunSfx('fire',1);
      playShotgunFx(e.slot,playerSlot,firearmProjectileDuration(e.slot,playerSlot,firearm.id,firearm.combat.projectileMs));
      if(d>0){
        clearWeaponAim();const beforeHp=S.hp;S.hp=clamp(S.hp-d,0,S.maxHp);showPlayerDamageFeedback(beforeHp);
        if(window.applyIncomingStatusEffects)window.applyIncomingStatusEffects(e,'shotgun',d);
        
        clog(firearm.name+'：'+(d>0?'命中，命中 <b>'+pelletDamages.length+' 發</b>，造成 <b>'+d+'</b> 傷害。':'未命中。'));
      }else{
        clog(firearm.name+'：未命中。');
      }
      if(S.hp>0&&S.hp<=Math.ceil(S.maxHp*.2))playLowHpSound();
      return;
    }
  }

  const adjacent=targetIsMeleeValid(e);
  if(adjacent){
    window.ZERO_CASE_VISIBILITY?.revealHighGroundAttacker?.(S.combatMap,e);
    const fallbackDamage=window.ZERO_CASE_ENEMY_REGISTRY.profile(e).fallbackMeleeDamage;
    let d=fallbackDamage.min+Math.floor(Math.random()*(fallbackDamage.max-fallbackDamage.min+1));
    if(S.defenseMode==='guard')d=Math.ceil(d*.45);
    clearWeaponAim();const beforeHp=S.hp;S.hp=clamp(S.hp-d,0,S.maxHp);showPlayerDamageFeedback(beforeHp);if(window.applyIncomingStatusEffects)window.applyIncomingStatusEffects(e,'melee',d);playPlayerHurtSound();
    if(S.hp>0&&S.hp<=Math.ceil(S.maxHp*.2))playLowHpSound();
    if(isZombieFaction(e)){
      playZombieMeleeFeedback(e,Number(e.slot||7),S.playerSlot);
      
      clog('<b>'+e.name+'</b>發動「爪擊」，造成 <b>'+d+'</b> 傷害。');
    }else{
      playEnemyMeleeSound(e);playMeleeFx(Number(e.slot||7),S.playerSlot);
      clog('<b>實驗體</b>撲擊你，造成 <b>'+d+'</b> 傷害。');
    }
  }else if(moveEnemyTowardPlayer(e)){
    playStepSound(1,e);
    
  }
}
async function enemyTurn(){
  if(!S.combat||SW.busy)return;
  SW.busy=true;clearCombatMenus();SW.turnOwner='enemy';renderCombat();
  for(const e of aliveEnemies().slice()){
    if(!S.combat||S.hp<=0)break;
    await enemyAttack(e);renderCombat();await window.zeroCaseWaitForCombatFloatSettled?.();
  }
  S.defenseMode=null;
  if(!aliveEnemies().length){SW.busy=false;enterClearedBattlefield({consumeAction:false,announce:true});return}
  const statusEnd=window.processEndOfRoundStatuses?window.processEndOfRoundStatuses():{dead:false};
  if(S.hp<=0||statusEnd.dead){SW.busy=false;renderCombat();handlePlayerDeath();return}
  if(!aliveEnemies().length){SW.busy=false;enterClearedBattlefield({consumeAction:false,announce:true});return}
  window.ZERO_CASE_PLAYER_ACTIONS.beginPlayerTurn(S);if(S.hp<=0){SW.busy=false;handlePlayerDeath();return;}window.ZERO_CASE_SKILLS?.beginPlayerTurn?.();SW.round=Number(SW.round||1)+1;SW.turnOwner='player';SW.busy=false;renderCombat();
}

function showTurnBanner(text,enemy){
  return new Promise(resolve=>{
    let o=document.getElementById("turnEffectOverlay");
    const vp=document.getElementById("gridViewport");
    const section=vp?.closest(".combatGridSection")||document.getElementById("combat")||document.body;
    if(!o){
      o=document.createElement("div");
      o.id="turnEffectOverlay";
      o.className="turnEffectOverlay";
    }
    // Overlay 是戰棋區的兄弟層，不放進可滾動的 gridViewport，避免拖曳鏡頭時一起被捲走。
    if(o.parentElement!==section)section.appendChild(o);
    if(vp){
      const vr=vp.getBoundingClientRect(), sr=section.getBoundingClientRect();
      o.style.left=(vr.left-sr.left)+"px";
      o.style.top=(vr.top-sr.top)+"px";
      o.style.width=vr.width+"px";
      o.style.height=vr.height+"px";
    }else{
      o.style.left="0";o.style.top="0";o.style.width="100%";o.style.height="100%";
    }
    const stamp=Date.now();
    window.__turnBannerActive=true;
    document.body.classList.add("combatTurnLocked");
    o.dataset.bannerStamp=String(stamp);
    o.style.display="flex";
    o.setAttribute("aria-hidden","false");
    o.innerHTML='<div class="turnEffectText '+(enemy?'enemy':'player')+'">'+text+'</div>';

    setTimeout(()=>{
      if(o.dataset.bannerStamp===String(stamp)){
        o.style.display="none";
        o.setAttribute("aria-hidden","true");
        window.__turnBannerActive=false;
        document.body.classList.remove("combatTurnLocked");
        document.body.classList.remove("turnLocked");
        resolve();
      }
    },1500);
    setTimeout(()=>{
      if(o.dataset.bannerStamp===String(stamp)){
        o.style.display="none";
        o.setAttribute("aria-hidden","true");
        window.__turnBannerActive=false;
        document.body.classList.remove("combatTurnLocked");
        document.body.classList.remove("turnLocked");
        if(S.combat && SW.turnOwner==="player") SW.busy=false;
        resolve();
      }
    },1750);
  });
}


function encounterLabel(){
  const m=String(SW.encounterMode||'encounter');
  return m==='ambush'?'伏擊':(m==='sneak'?'偷襲':'遭遇');
}
function showEncounterTransition(){
  return new Promise(resolve=>{
    let o=$("encounterOverlay");
    if(!o){o=document.createElement('div');o.id='encounterOverlay';o.className='encounterOverlay';document.body.appendChild(o);}
    const mode=encounterLabel();
    const enemies=Array.isArray(S.enemies)?S.enemies.filter(Boolean):[];
    const rows=enemies.map(e=>{const def=window.ZERO_CASE_ENEMY_REGISTRY?.get?.(e.type)||e;const lore=String(def?.encounterLore||'來歷不明。');return `<div class="encounterEnemy">${e.image?`<img src="${e.image}" alt="">`:'<div></div>'}<div><div class="encounterEnemyName">${e.name||'未知敵人'}</div><div class="encounterEnemyMeta">「${lore}」</div></div></div>`;}).join('');
    o.innerHTML=`<div class="encounterCard" role="dialog" aria-modal="true" aria-label="${mode}"><div class="encounterKicker">ZeroCase / ENCOUNTER</div><h1 class="encounterTitle">${mode}</h1><div class="encounterSub">${enemies.length} 個敵對目標進入視線。確認目標後再進入戰鬥。</div><div class="encounterEnemies">${rows}</div><div class="encounterActions"><button type="button" class="encounterEnterBtn">進入戰鬥</button></div></div>`;
    o.style.display='flex';o.setAttribute('aria-hidden','false');
    window.__encounterTransitionActive=true;
    const btn=o.querySelector('.encounterEnterBtn');
    const enter=()=>{if(!window.__encounterTransitionActive)return;o.style.display='none';o.setAttribute('aria-hidden','true');window.__encounterTransitionActive=false;resolve();};
    if(btn){btn.addEventListener('click',enter,{once:true});setTimeout(()=>{try{btn.focus({preventScroll:true});}catch(_){btn.focus();}},0);}

  });
}

async function startCombat(){
  if(S.combat||SW.dead)return;
  SW.dead=false;
  const roll=Math.random();
  const key=window.ZERO_CASE_ENEMY_REGISTRY.legacyEncounterKey(roll);
  const modeRoll=Math.random();
  SW.encounterMode=modeRoll<.20?'sneak':modeRoll<.35?'ambush':'encounter';
  window.__zeroCaseCameraPinSlot=0;
  SW.playerSlot=34;S.playerSlot=34;SW.cameraSlot=28;SW.cameraManual=false;SW.combatInitialFit=true;window.__zeroCaseCameraHardLock=false;window.__zeroCaseCameraPinSlot=0;SW.cameraFocusSlot=null;SW.cameraSettling=false;S.combatLoot=[];S.nextTurnApPenalty=0;S.knuckleCounterReady=false;SW.turnOwner='player';SW.busy=true;SW.round=1;SW._noiseFeedbackKeys=new Set();SW._noiseFeedbackRound=0;SW._noiseFeedbackMap=null;SW.lastNoiseEvent=null;SW.playerFacing=null;SW.cameraMode='player';S.defenseMode=null;window.ZERO_CASE_PLAYER_ACTIONS.beginCombat(S);
  let slots;
  if(window.ZERO_CASE_ENEMY_REGISTRY.isLegacyRobber(key)){
    // 搶匪群固定 3～5 人，優先出現在棋盤上方兩排（1～12）；每格最多一名。
    const count=3+Math.floor(Math.random()*3);
    const pool=[1,2,3,4,5,6,7,8,9,10,11,12];
    for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
    slots=pool.slice(0,count);
  }else{
    slots=[16];
    if(SW.encounterMode==='ambush')slots=[16,21,23,28];
  }
  S.enemies=slots.map((slot,i)=>makeEnemy(key,slot));
  for(const boss of S.enemies.slice())window.ZERO_CASE_ENEMY_REGISTRY.reinforce(S,boss);
  SW.activeTarget=0;SW.pendingAttack=null;SW.moveMode=false;S.enemy=S.enemies[0];
  const logBox=$("combatLog");if(logBox)logBox.innerHTML='';
  // 戰鬥開始先顯示 2 秒遭遇過場，完成後才進入九宮格戰鬥介面。
  setCombatVisible(false);render();
  await showEncounterTransition();
  S.combat=true;
  window.ZERO_CASE_COMBAT_AUDIO_CUES?.opening?.();
  setCombatVisible(true);
  SW.turnOwner='player';
  SW.busy=false;
  renderCombat();
  if(SW.encounterMode==='sneak'){
    clog('<span class="danger">偷襲！</span>　敵人搶先行動一回合。');
    clog(S.enemies[0].name+'從黑暗中出現。');
    await window.enemyTurn();
  }else if(SW.encounterMode==='ambush'){
    clog('<span class="danger">伏擊！</span>　敵人已包圍你。');
    clog('你被迫留在包圍圈中央。');
    SW.busy=true;renderCombat();
    await showTurnBanner('第 '+Number(SW.round||1)+' 回合<br><span class="turnSub">你的行動</span>',false);
    SW.busy=false;SW.turnOwner='player';renderCombat();
  }else{
    clog('<span class="warn">遭遇</span>　你進入戰鬥。');
    clog(S.enemies[0].name+'從黑暗中出現。');
    SW.busy=true;renderCombat();
    await showTurnBanner('第 '+Number(SW.round||1)+' 回合<br><span class="turnSub">你的行動</span>',false);
    SW.busy=false;SW.turnOwner='player';renderCombat();
  }
}

function showDeathSummary(){
  let o=$("deathOverlay");
  if(!o){o=document.createElement('div');o.id='deathOverlay';o.className='deathOverlay';document.body.appendChild(o);}
  const explored=Object.keys(S.visited||{}).length;
  const defeated=Number(S.enemiesDefeated||0);
  const actions=Number(S.actionsTaken||0);
  o.innerHTML='<div class="deathCard"><div class="tinyLabel">ZeroCase / DEATH REPORT</div><h1>你已死亡</h1><p class="deathQuote">意識逐漸遠去……這次調查到此結束。</p><div class="deathStats"><div><span>角色</span><b>'+(S.role?.name||'—')+'</b></div><div><span>探索區域</span><b>'+explored+' 個</b></div><div><span>擊倒敵人</span><b>'+defeated+'</b></div><div><span>行動次數</span><b>'+actions+'</b></div><div><span>最終時間</span><b>'+timeText()+'</b></div></div><button id="deathReturnBtn">返回主選單</button></div>';
  o.style.display='flex';o.setAttribute('aria-hidden','false');
  const b=$("deathReturnBtn");if(b && b.dataset.zcBound!=='1'){b.dataset.zcBound='1';b.addEventListener('click',()=>returnToTitle());}
}
async function handlePlayerDeath(){
  if(SW.dead)return;
  SW.dead=true;
  S.combat=false;
  S.hp=0;
  clearCombatMenus();
  setCombatVisible(false);
  playPlayerDeathSound();
  log('<span class="danger">你倒下了。</span>');
  render();
  // 戰鬥失敗也要有完整的 1.5 秒結束過場，不直接跳死亡結算。
  SW.busy=true;
  SW.turnOwner='enemy';
  await showTurnBanner('戰鬥失敗',true);
  SW.busy=false;
  SW.turnOwner='player';
  showCombatResult('defeat');
}
function returnToTitle(){
  const o=$("deathOverlay");if(o){o.style.display='none';o.setAttribute('aria-hidden','true')}
  S.hp=200;S.maxHp=200;S.stamina=100;S.maxStamina=100;S.actionPoints=2;S.maxActionPoints=2;S.ammo=6;S.reserveAmmo=0;S.spareMagazines=0;S.magCapacity=15;S.med=1;S.place='';S.time=23*60+47;S.room='';S.visited={};S.flags={};S.enemy=null;S.enemies=[];S._encounterPity=0;S.combat=false;S.hidden=false;S.character=null;S.role=null;S.ownedItems={};S.conditions={bleeding:0,handInjury:false,footInjury:false,torsoInjury:false,headInjury:false,infection:0};S.bandages=2;S.splints=1;S.antibiotics=1;S.painkillers=0;S.traumaKits=0;S.medicalBags=[];S.traumaKitCharges=[];S.painkillerTurns=0;S.knuckleCounterReady=false;S.equipment={melee:'',firearm:'',head:'無',torso:'',hands:'無',feet:''};S.weaponAmmo={pistol:{ammo:15,reserve:30,spareMagazines:2,magCapacity:15},mp5:{ammo:0,reserve:0,spareMagazines:0,magCapacity:30},fal:{ammo:0,reserve:0,spareMagazines:0,magCapacity:20},shotgun:{ammo:8,reserve:30,spareMagazines:0,magCapacity:8},model70:{ammo:0,reserve:0,spareMagazines:0,magCapacity:5}};S.defenseMode=null;S.saveRibbons=3;S.playerSlot=34;SW.cameraSlot=28;SW.cameraManual=false;S.enemiesDefeated=0;S.actionsTaken=0;S.investigations=0;S.combatLoot=[];S.level=20;S.skillPoints=19;S.spentSkills={};S.skillCooldowns={};S.skillState={};S.nextTurnApPenalty=0;S.regionState={activeTheme:'',activeNode:'',nodes:{}};S.worldState={flags:{},knownThemes:{},unlockedThemes:{},discoveredSecrets:{},changedNodes:{}};SW.dead=false;SW.busy=false;SW.turnOwner='player';SW.pendingAttack=null;setCombatVisible(false);if($('app'))$('app').style.display='none';if($('characterSelect'))$('characterSelect').style.display='flex';playUiOpenSound();
}

async function endCombat(outcome){
  clearWeaponAim();
  // outcome: victory / defeat / escape
  if(outcome===true) outcome='victory';
  if(outcome===false) outcome='escape';
  if(outcome==='victory'){combatWin();return}
  if(outcome==='defeat'){handlePlayerDeath();return}
  if(outcome!=='escape') outcome='escape';
  if(!S.combat||SW.busy)return;
  SW.busy=true;
  SW.turnOwner='enemy';
  clearCombatMenus();
  clog('<span class="ok">你成功脫離戰鬥。</span>');
  await showTurnBanner('逃走',false);
  S.combat=false;
  if(window.clearInfectionOnCombatEnd)window.clearInfectionOnCombatEnd();
  const abandoned=Array.isArray(S.combatLoot)?S.combatLoot.length:0;if(abandoned)clog('<span class="warn">你撤離戰場，未拾取的地面物資留在原地。</span>');S.combatLoot=[];
  const restored=window.ZERO_CASE_PLAYER_ACTIONS.restoreVictory(S);if(restored)clog('戰鬥勝利，恢復 <b>'+restored+'</b> 點體力。');
  S.enemies=[];
  S.enemy=null;
  SW.busy=false;
  SW.turnOwner='player';
  clearCombatMenus();
  setCombatVisible(false);
  render();
  showCombatResult('escape');
}

function makeCombatLoot(enemy){
  const lootProfile=window.ZERO_CASE_ENEMY_REGISTRY.profile(enemy).loot;
  return window.ZERO_CASE_ITEM_REGISTRY.generateCombatLoot(enemy,lootProfile,Math.random).map(item=>Object.assign(item,{slot:Number(enemy?.slot||0)}));
}

function addCombatLootItem(item){
  if(!item)return {ok:false,reason:'invalid',added:0,complete:false};
  const slots=window.ZERO_CASE_INVENTORY_SLOTS;
  if(slots&&!slots.canAccept(S,item.type))return {ok:false,reason:'full',added:0,complete:false};
  ensureWeaponAmmoPools();
  const requested=Math.max(0,Number(item.count)||0);
  const added=window.ZERO_CASE_ITEM_REGISTRY.add(S,item.type,requested);
  if(added<=0)return {ok:false,reason:'unavailable',added:0,complete:false};
  syncCurrentWeaponAmmo();
  render();
  return {ok:true,reason:'',added,complete:added>=requested};
}
function combatLootIcon(item){return window.ZERO_CASE_ITEM_REGISTRY.iconSource(item?.type,{itemAssets:window.ZERO_CASE_ITEM_ASSETS,weaponAssets:window.ZERO_CASE_ASSETS});}
function combatLootRows(outcome,loot){
  if(outcome!=='victory'&&outcome!=='escape')return '<div class="lootDone danger">你已無法繼續戰鬥。</div>';
  if(!loot.length)return '<div class="lootDone">'+(outcome==='escape'?'本場沒有尚未拾取的戰利品。':'沒有可拾取的物品。')+'</div>';
  return loot.map((it,i)=>{
    const realSrc=combatLootIcon(it);
    const icon=realSrc?`<img src="${realSrc}" alt="" class="lootRealIcon">`:(it.icon||'•');
    return `<div class="lootRow"><div class="lootIcon">${icon}</div><div><div class="lootName">${it.name}</div><div class="lootCount">${it.count} 個／${it.desc||''}</div></div><button type="button" data-loot-index="${i}">拾取</button></div>`;
  }).join('');
}
function refreshCombatLootList(o,outcome){
  const loot=Array.isArray(S.combatLoot)?S.combatLoot:[],list=o.querySelector('.lootList'),status=o.querySelector('#lootStatus');
  if(list){const scrollTop=list.scrollTop;list.innerHTML=combatLootRows(outcome,loot);list.scrollTop=scrollTop;}
  if(status)status.textContent=loot.length?'還有 '+loot.length+' 項物品可以拾取。':'物資已全部拾取。';
}
function ensureCombatLootStyle(){
  if(document.getElementById('v5_3_200_combat_loot_layout'))return;
  const style=document.createElement('style');style.id='v5_3_200_combat_loot_layout';
  style.textContent='#combatResultOverlay .lootList{max-height:min(46vh,430px);overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;-webkit-overflow-scrolling:touch;padding-right:3px;scrollbar-gutter:stable}#combatResultOverlay .combatResultActions{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:9px;position:relative;z-index:2}#combatResultOverlay .combatResultActions button{width:100%;min-height:48px;padding:12px 8px;border-radius:8px;font-weight:700;letter-spacing:1px;touch-action:manipulation}#combatResultOverlay .combatResultInventory{background:#141915;border:1px solid #5d695b;color:#d9dfd2}@media(max-width:430px){#combatResultOverlay{align-items:stretch!important;padding:10px!important}#combatResultOverlay .combatResultCard{width:100%;max-height:calc(100dvh - 20px);padding:18px 12px}#combatResultOverlay .lootList{max-height:48dvh}#combatResultOverlay .combatResultActions{grid-template-columns:1fr}}';
  document.head.appendChild(style);
}
function showCombatResult(outcome='victory'){
  ensureCombatLootStyle();
  let o=$("combatResultOverlay");
  if(!o){o=document.createElement('div');o.id='combatResultOverlay';o.className='combatResultOverlay';document.body.appendChild(o);}
  const loot=(outcome==='victory'||outcome==='escape') && Array.isArray(S.combatLoot)?S.combatLoot:[];
  const cfg={victory:{title:'戰鬥勝利',sub:'敵人已倒下。你已完成戰場搜索並離開現場。',continueText:'繼續探索'},escape:{title:'成功逃離',sub:'你從撤離點附近成功脫離戰鬥。未拾取物資已留在戰場。',continueText:'繼續探索'},defeat:{title:'戰鬥失敗',sub:'你在戰鬥中倒下了。這次調查到此結束。',continueText:'查看死亡結算'}}[outcome]||{title:'戰鬥結束',sub:'戰鬥已結束。',continueText:'繼續探索'};
  const rows=combatLootRows(outcome,loot);
  const statusText=(outcome==='victory'||outcome==='escape')?(loot.length?'還有 '+loot.length+' 項物品可以拾取。':'沒有留下可用物資。'):'';
  const inventoryButton=(outcome==='victory'||outcome==='escape')?'<button class="combatResultInventory" type="button" data-loot-inventory>查看背包</button>':'';
  o.innerHTML=`<div class="combatResultCard"><div class="tinyLabel">ZeroCase / COMBAT REPORT</div><div class="combatResultTitle">${cfg.title}</div><div class="combatResultSub">${cfg.sub}</div><div class="lootList">${rows}</div><div id="lootStatus" class="lootDone">${statusText}</div><div class="combatResultActions">${inventoryButton}<button id="combatResultContinue" class="combatResultContinue" type="button">${cfg.continueText}</button></div></div>`;
  o.style.display='flex';o.setAttribute('aria-hidden','false');
  const closeResult=()=>{o.style.display='none';o.setAttribute('aria-hidden','true');};
  const leaveResult=()=>{S.combatLoot=[];closeResult();S.combat=false;clearWeaponAim();if(window.clearInfectionOnCombatEnd)window.clearInfectionOnCombatEnd();S.enemies=[];S.enemy=null;SW.busy=false;SW.turnOwner='player';clearCombatMenus();setCombatVisible(false);render();log(outcome==='escape'?'<span class="warn">你撤離了戰鬥，繼續探索。</span>':'<span class="warn">你放棄剩餘戰利品，繼續探索。</span>');};
  const finishDirect=()=>{closeResult();if(outcome==='defeat'){showDeathSummary();return;}S.combat=false;clearWeaponAim();if(window.clearInfectionOnCombatEnd)window.clearInfectionOnCombatEnd();S.enemies=[];S.enemy=null;SW.busy=false;SW.turnOwner='player';clearCombatMenus();setCombatVisible(false);render();log(outcome==='escape'?'<span class="warn">你撤離了戰鬥，繼續探索。</span>':'<span class="ok">你收起武器，繼續探索。</span>');};
  const openLeaveConfirm=()=>{
    if(o.querySelector('.zeroCaseLootConfirm'))return;
    const modal=document.createElement('div');modal.className='zeroCaseLootConfirm';
    modal.innerHTML='<div class="zeroCaseConfirmCard"><div class="tinyLabel">ZeroCase / NOTICE</div><div class="zeroCaseConfirmTitle">戰利品尚未拾取</div><div class="zeroCaseConfirmBody">仍有戰利品尚未拾取。\n如果現在離開，剩餘戰利品將會消失。\n\n確定要放棄剩餘戰利品並繼續探索嗎？</div><div class="zeroCaseConfirmActions"><button type="button" data-loot-cancel>取消</button><button type="button" data-loot-confirm>確定</button></div></div>';
    o.appendChild(modal);
  };
  o.__lootActions={outcome,openLeaveConfirm,finishDirect,leaveResult};
  if(!o.__lootControllerBound){
    o.__lootControllerBound=true;let lastPointer=0;
    const handle=function(ev){
      const t=ev.target&&ev.target.closest?ev.target.closest('[data-loot-index],[data-loot-inventory],[data-loot-cancel],[data-loot-confirm],#combatResultContinue'):null;if(!t)return;
      ev.preventDefault();ev.stopPropagation();if(ev.type==='pointerup')lastPointer=Date.now();
      const actions=o.__lootActions||{};const currentOutcome=actions.outcome||'victory';
      if(t.hasAttribute('data-loot-inventory')){const m=$("inventoryModal");if(!m)return;window.__zeroCaseInventoryInputBlockedUntil=Date.now()+650;m.dataset.zcLootReturn='true';delete m.dataset.zcReadOnly;o.style.display='none';o.setAttribute('aria-hidden','true');openInventory();return;}
      if(t.id==='combatResultContinue'){if((currentOutcome==='victory'||currentOutcome==='escape')&&Array.isArray(S.combatLoot)&&S.combatLoot.length)actions.openLeaveConfirm?.();else actions.finishDirect?.();return;}
      if(t.hasAttribute('data-loot-cancel')){const m=t.closest('.zeroCaseLootConfirm');if(m)m.remove();return;}
      if(t.hasAttribute('data-loot-confirm')){const m=t.closest('.zeroCaseLootConfirm');if(m)m.remove();actions.leaveResult?.();return;}
      const i=Number(t.dataset.lootIndex),item=S.combatLoot?.[i];if(!item)return;const result=addCombatLootItem(item);
      if(!result.ok){const status=o.querySelector('#lootStatus');if(status)status.textContent=result.reason==='full'?'背包已滿，請先整理出空格。':'這項物品目前無法收納。';return;}
      if(result.complete)S.combatLoot.splice(i,1);else item.count=Math.max(0,Number(item.count||0)-result.added);
      refreshCombatLootList(o,currentOutcome);
    };
    o.addEventListener('pointerup',handle,true);
    o.addEventListener('click',function(ev){if(Date.now()-lastPointer<600)return;handle(ev)},true);
  }
}

async function combatWin(){
  if(!S.combat||SW.busy||aliveEnemies().length)return;
  SW.busy=true;SW.turnOwner='enemy';clearCombatMenus();renderCombat();
  await showTurnBanner('戰鬥結束',false);
  const abandoned=Array.isArray(S.combatLoot)?S.combatLoot.length:0;if(abandoned)clog('<span class="warn">你離開已清理的戰場，未拾取的地面物資留在原地。</span>');S.combatLoot=[];
  if(window.clearInfectionOnCombatEnd)window.clearInfectionOnCombatEnd();
  S.enemies=[];S.enemy=null;SW.busy=false;SW.turnOwner='player';clearCombatMenus();setCombatVisible(false);render();showCombatResult('victory');
}

function renderInventory(){
  storeCurrentWeaponAmmo();
  const ammoRow=$("inventoryModal")?.querySelector?.('.item-row[data-zc-value="ammo"]');
  if(ammoRow){const ammoName=ammoRow.querySelector(".item-name");if(ammoName)ammoName.textContent=currentAmmoLabel();}
  if($("ammoInv"))$("ammoInv").textContent=currentAmmoLabel()+"："+Number(S.reserveAmmo||0)+" 發（備用）";
  if($("medInv"))$("medInv").textContent=S.med;
  if($("saveRibbonInv"))$("saveRibbonInv").textContent=S.saveRibbons;
  if($("saveRibbonMain"))$("saveRibbonMain").textContent=S.saveRibbons;
  if(window.ZERO_CASE_STATUS?.normalize)window.ZERO_CASE_STATUS.normalize();
  if(window.ZERO_CASE_STATUS?.renderSupplies)window.ZERO_CASE_STATUS.renderSupplies();
}
/* v3.38 inventory/UI sound safety: restore missing sound hooks without touching gameplay routing.
   Inventory has its own open/close hook; generic UI click is only the fallback for
   older UI functions that no longer have a dedicated asset. */
function playInventoryOpenSound(){
  try{ if(typeof window.playLocalSfx === "function") window.playLocalSfx("zipper",.82); }catch(e){}
}
function playInventoryCloseSound(){
  try{ if(typeof window.playGenericUiClick === "function") window.playGenericUiClick(); }catch(e){}
}
function playUiOpenSound(){
  try{ if(typeof window.playGenericUiClick === "function") window.playGenericUiClick(); }catch(e){}
}
function playUiCloseSound(){
  try{ if(typeof window.playGenericUiClick === "function") window.playGenericUiClick(); }catch(e){}
}
function playSaveSound(){
  try{ if(typeof window.playGenericUiClick === "function") window.playGenericUiClick(); }catch(e){}
}

function openInventory(){
  if(S.combat){clearCombatMenus();SW.pendingAttack=null;SW.moveMode=false;}
  const m=$("inventoryModal");if(!m)return;
  playInventoryOpenSound();
  m.style.display='block';
  m.setAttribute('aria-hidden','false');
  m.style.zIndex='5000';
  (window.renderInventory||renderInventory)();
}
function closeInventory(){const m=$("inventoryModal");const returnToLoot=m?.dataset.zcLootReturn==='true';if(m){playInventoryCloseSound();m.style.display='none';m.setAttribute('aria-hidden','true');delete m.dataset.zcLootReturn;delete m.dataset.zcReadOnly}selectedItem=null;if($("itemDetail"))$("itemDetail").style.display='none';if(returnToLoot){const o=$("combatResultOverlay");if(o){o.style.display='flex';o.setAttribute('aria-hidden','false')}}}
function modalBackdrop(e){if(e.target===e.currentTarget)closeInventory()}
function selectItem(type){
  selectedItem=type;const d=$("itemDetail");if(!d)return;
  const data=window.ZERO_CASE_ITEM_REGISTRY.detail(S,type);
  if(!data)return;
  $("itemDetail").style.display='block';$("detailName").textContent=data.name;$("detailCount").textContent=data.count;$("detailDesc").textContent=data.description;$("detailUse").textContent=data.useLabel;
  const detailImage=$("detailImage");
  const assetSrc=window.ZERO_CASE_ITEM_REGISTRY.iconSource(type,{detail:true,itemAssets:window.ZERO_CASE_ITEM_ASSETS,weaponAssets:window.ZERO_CASE_ASSETS,statusAssets:window.ZERO_CASE_STATUS_ASSETS});
  if(detailImage && assetSrc) detailImage.src=assetSrc;
}
function updateDetail(){if(selectedItem)(window.selectItem||selectItem)(selectedItem)}
function clearItemSelection(){selectedItem=null;if($("itemDetail"))$("itemDetail").style.display='none'}
function showItemExplanation(){if(!selectedItem)return;selectItem(selectedItem)}
function reloadInventoryFirearm(def){
  if(!def?.weaponId||window.ZERO_CASE_ITEM_REGISTRY.count(S,def.id||def.weaponId)<=0)return false;
  if(S.combat&&(SW.busy||SW.turnOwner!=='player'))return false;
  const cost=window.ZERO_CASE_STATUS?.actionCost?.('weapon',1)||1;
  if(S.combat&&Number(S.actionPoints)<cost){clog('目前行動值不足以完成裝填。');return false;}
  const weapon=window.ZERO_CASE_WEAPON_REGISTRY.get(def.weaponId),key=weapon?.ammo?.key;if(!weapon||!key)return false;
  if(S.combat&&aliveEnemies().length){
    if(!window.ZERO_CASE_WEAPON_REGISTRY.is(S.equipment?.firearm,def.weaponId)){log('<span class="warn">必須先裝備這把槍械才能在戰鬥中裝填。</span>');return false;}
    const reloaded=playerReload();if(reloaded)(window.closeInventory||closeInventory)();return reloaded===true;
  }
  ensureWeaponAmmoPools();const pool=S.weaponAmmo[key],reserveKey=window.ZERO_CASE_WEAPON_REGISTRY.reserveAmmoKey(def.weaponId)||key,reservePool=S.weaponAmmo[reserveKey],cap=Number(weapon.ammo.capacity)||0,reserve=Math.max(0,Number(reservePool.reserve)||0);
  if(Number(pool.ammo||0)>=cap||reserve<=0)return false;
  if(weapon.ammo.reloadMode==='magazine'){
    const reloadUnit=weapon.id==='sw_model500'?'彈輪':'彈匣';
    if(reserve<cap){log('<span class="warn">沒有裝滿的備用'+reloadUnit+'可供更換。</span>');return false;}
    pool.ammo=cap;pool.magCapacity=cap;reservePool.reserve=reserve-cap;if(reserveKey==='pistol')reservePool.spareMagazines=Math.floor(reservePool.reserve/15);
    if(weapon.id==='sw_model500'){window.playModel500Sfx?.('eject',.6);setTimeout(()=>window.playModel500Sfx?.('reload',.9),230);}else if(weapon.id==='mp5'){if(window.playMp5Sfx)window.playMp5Sfx('reload',.9);}else if(window.playLocalSfx)window.playLocalSfx('berettaLoad',.9);
    log('<span class="ok">你替'+weapon.name+'更換滿裝'+reloadUnit+'；原'+reloadUnit+'餘彈不保留。</span>');
  }else{
    const loaded=Math.min(cap-Math.max(0,Number(pool.ammo)||0),reserve);pool.ammo+=loaded;reservePool.reserve-=loaded;
    for(let i=0;i<loaded;i++)setTimeout(function(){if(weapon.id==='win_model70')window.playLocalSfx?.('oldHunterBolt',.9);else if(window.playShotgunSfx)window.playShotgunSfx('cock',1);},i*430);
    log('<span class="ok">你替'+weapon.name+'填入 '+loaded+' 發'+weapon.ammo.label+'。</span>');
  }
  syncCurrentWeaponAmmo();if(S.combat)completePlayerAction(cost);render();if(typeof window.renderInventory==='function')window.renderInventory();updateDetail();return true;
}
function useSelectedItem(){
  if(!selectedItem)return false;
  const def=window.ZERO_CASE_ITEM_REGISTRY.get(selectedItem);if(!def)return false;
  if(def.useKind==='save'){closeInventory();return saveGame()}
  if(def.useKind==='inspect'){showItemExplanation();return false}
  if(def.useKind==='firearm')return reloadInventoryFirearm(def);
  if(def.useKind==='treatment'){const used=window.useStatusTreatment?window.useStatusTreatment(selectedItem):false;if(used==='pending')return true;if(used){render();if(typeof window.renderInventory==='function')window.renderInventory();if(S.combat){closeInventory();completePlayerAction();}}else{showItemExplanation();}return !!used;}
  if(def.useKind==='painkiller'){if(window.ZERO_CASE_ITEM_REGISTRY.count(S,def.id)<=0)return false;window.ZERO_CASE_ITEM_REGISTRY.decrement(S,def.id);S.painkillerTurns=3;window.playMedicalUseSfx?.('bottleMedicine');log('<span class="ok">你服用止痛藥，重傷造成的行動限制暫時被壓制 3 回合。</span>');render();if(typeof window.renderInventory==='function')window.renderInventory();if(S.combat){closeInventory();completePlayerAction();}return true;}
  if(def.useKind==='resourceHeal'){if(window.ZERO_CASE_ITEM_REGISTRY.count(S,selectedItem)<=0||S.hp>=S.maxHp)return false;const remaining=window.ZERO_CASE_ITEM_REGISTRY.resourceRemaining(S,selectedItem),heal=Math.min(Math.max(0,S.maxHp-S.hp),def.maxHealPerUse,remaining);if(heal<=0)return false;window.ZERO_CASE_ITEM_REGISTRY.consumeResource(S,selectedItem,heal);S.hp=clamp(S.hp+heal,0,S.maxHp);window.playMedicalUseSfx?.('heal');(S.combat?clog:log)('<span class="ok">你使用'+def.name+'，恢復 '+heal+' 點生命。</span>');render();showHealFeedback(heal);if(typeof window.renderInventory==='function')window.renderInventory();if(S.combat){closeInventory();completePlayerAction();}return true;}
  let used=false;
  if(def.useKind==='heal'){
    if(S.med<=0||S.hp>=S.maxHp)return false;
    const beforeHp=Number(S.hp||0);window.ZERO_CASE_ITEM_REGISTRY.decrement(S,def.id);S.hp=clamp(beforeHp+def.effect.heal,0,S.maxHp);const healed=Math.max(0,S.hp-beforeHp);used=true;window.playMedicalUseSfx?.('heal');(S.combat?clog:log)('<span class="ok">你使用'+def.name+'，恢復 '+healed+' 點生命。</span>');render();showHealFeedback(healed);
  }
  render();
  if(used&&typeof window.renderInventory==='function')window.renderInventory();
  if(used&&S.combat){closeInventory();completePlayerAction()}
  return used;
}

function renderEquipment(){
  const e=S.equipment||{};for(const [id,key] of [['eqMelee','melee'],['eqFirearm','firearm'],['eqHead','head'],['eqTorso','torso'],['eqHands','hands'],['eqFeet','feet']])if($(id))$(id).textContent=e[key]||'無';
}
function equipmentChoices(){
  const owned=S.ownedItems||{};
  return {
    melee:S.character==='maggie'?['冠軍指虎','空手']:['野戰軍刀','空手'],
    firearm:window.ZERO_CASE_WEAPON_REGISTRY?.equipmentChoices?.(S.character,owned)||[...(owned.beretta92f?['貝瑞塔 92F']:[]),...(owned.mp5?['HK MP5 衝鋒槍']:[]),...(owned.remington870?['雷明頓 870']:[]),'無'],
    head:['無','防護頭盔'],
    torso:S.character==='liao'?['調查員外套','防彈背心','無']:['律師外套','防護背心','無'],
    hands:['無','防護手套'],
    feet:['戰術靴','工作靴','戰術褲','長褲','無']
  };
}
function openEquipment(){
  if(S.combat){clearCombatMenus();SW.pendingAttack=null;SW.moveMode=false;}
  playUiOpenSound();(window.renderEquipment||renderEquipment)();const m=$("equipmentModal");if(m)m.style.display='block'}
function closeEquipmentPicker(){const p=$("equipmentPickerModal");if(p){p.remove()}}
function closeEquipment(){closeEquipmentPicker();const m=$("equipmentModal");if(m){playUiCloseSound();m.style.display='none'}}
function changeEquipment(slot){
  const choices=equipmentChoices();
  const list=choices[slot]||['無'];
  const cur=S.equipment?.[slot]||'無';
  let p=$("equipmentPickerModal");
  if(p)p.remove();
  p=document.createElement('div');p.id='equipmentPickerModal';p.className='equipmentPickerModal';p.dataset.equipSlot=slot;
  const labels={melee:'近戰武器',firearm:'槍械',head:'頭部',torso:'軀幹',hands:'手部',feet:'腳部'};
  p.innerHTML='<div class="equipmentPickerCard"><div class="tinyLabel">EQUIPMENT / SELECT</div><h2>選擇'+(labels[slot]||'裝備')+'</h2><div class="equipmentPickerList">'+list.map(function(item){
    const active=item===cur?' current':'';
    return '<button type="button" class="equipmentChoice'+active+'" data-equip-choice="'+item.replace(/"/g,'&quot;')+'"><span>'+item+'</span>'+(item===cur?'<small>目前裝備</small>':'')+'</button>';
  }).join('')+'</div><button type="button" class="equipmentPickerCancel" data-equip-cancel>取消</button></div>';
  document.body.appendChild(p);
}
function confirmEquipmentChange(slot,next){
  if(typeof window.__zeroCaseNormalizeExplorationCombatState==='function')window.__zeroCaseNormalizeExplorationCombatState();
  if(S.combat && (SW.busy||SW.turnOwner!=='player'))return;
  const cur=S.equipment?.[slot]||'無';
  closeEquipmentPicker();
  if(next===cur)return;
  if(!S.equipment)S.equipment={};
  if(slot==='firearm'||slot==='melee')clearWeaponAim();
  if(slot==='firearm'){
    storeCurrentWeaponAmmo();
    S.equipment[slot]=next;
    if(weaponAmmoKey(next)){
      syncCurrentWeaponAmmo();
    }else{
      S.ammo=0;S.reserveAmmo=0;S.spareMagazines=0;S.magCapacity=0;
    }
  }else{
    S.equipment[slot]=next;
  }
  try{if(window.playEquipmentSwitchSfx)window.playEquipmentSwitchSfx(.72)}catch(e){}
  (window.renderEquipment||renderEquipment)();
  if(S.combat){
    clearCombatMenus();
    clog('你更換了 <b>'+next+'</b>。');
    closeEquipment();
    completePlayerAction();
  }
}

function renderStatus(){
  if(window.ZERO_CASE_STATUS?.renderStatusModal)window.ZERO_CASE_STATUS.renderStatusModal();
  if($("statusBasics"))$("statusBasics").innerHTML='生命：<b>'+S.hp+'/'+S.maxHp+'</b><br>體力：<b>'+S.stamina+'/'+S.maxStamina+'</b><br>行動值：<b>'+S.actionPoints+'/'+S.maxActionPoints+'</b><br>目前彈匣：<b>'+S.ammo+'/'+(S.magCapacity||15)+'</b><br>備用彈藥：<b>'+Number(S.reserveAmmo||0)+'</b>';
}

function openStatus(){
  if(S.combat){clearCombatMenus();SW.pendingAttack=null;SW.moveMode=false;}
  playUiOpenSound();(window.renderStatus||renderStatus)();const m=$("statusModal");if(m){m.classList.add('status-open');m.setAttribute('aria-hidden','false');m.style.display='flex'}}
function closeStatus(){const m=$("statusModal");if(m){playUiCloseSound();m.classList.remove('status-open');m.setAttribute('aria-hidden','true');m.style.display='none'}}

function saveGame(slot){
  if(!S.character){alert('請先選擇角色。');return false}
  if(S.combat){clog('戰鬥中無法存檔。');return false}
  if(Number(S.saveRibbons||0)<=0){log('<span class="danger">沒有存檔墨帶，無法保存進度。</span>');return false}
  const saveSystem=window.ZERO_CASE_SAVE_SYSTEM;
  if(!saveSystem){alert('存檔系統未載入，已停止存檔。');return false}
  storeCurrentWeaponAmmo();
  const snap=JSON.parse(JSON.stringify(S));snap.saveSchemaVersion=saveSystem.schemaVersion;snap.saveRibbons=Math.max(0,Number(S.saveRibbons)-1);
  try{saveSystem.save(snap,localStorage,slot==null?1:slot);}catch(err){console.error('[ZeroCase save failed]',err);alert(err?.message||'存檔失敗，未消耗存檔墨帶。');return false}
  playSaveSound();S.saveRibbons=snap.saveRibbons;log('<span class="ok">已使用 1 個存檔墨帶，進度已保存。</span>');render();return true;
}

function deleteSaveSlot(slot){
  const saveSystem=window.ZERO_CASE_SAVE_SYSTEM;if(!saveSystem)return false;
  const n=Number(slot),entry=saveSystem.list(localStorage).find(x=>x.slot===n);if(!entry?.ok)return false;
  if(!confirm('確定要刪除存檔 '+n+'？此操作無法復原。'))return false;
  try{saveSystem.remove(localStorage,n);window.ZERO_CASE_SAVE_SLOTS_UI?.refresh?.();return true}catch(err){alert(err?.message||'刪除存檔失敗。');return false}
}
function saveToSlot(slot){
  const n=Number(slot),entry=window.ZERO_CASE_SAVE_SYSTEM?.list?.(localStorage)?.find(x=>x.slot===n);
  if(entry?.ok&&!confirm('存檔 '+n+' 已有資料。確定消耗 1 個存檔墨帶並覆蓋？'))return false;
  const ok=saveGame(n);if(ok)window.ZERO_CASE_SAVE_SLOTS_UI?.refresh?.();return ok;
}
function loadFromSlot(slot){if(!confirm('確定讀取存檔 '+Number(slot)+'？目前尚未存檔的進度會遺失。'))return false;const ok=loadGame(Number(slot));if(ok)window.ZERO_CASE_SAVE_SLOTS_UI?.close?.();return ok;}
function loadGame(slot){
  const saveSystem=window.ZERO_CASE_SAVE_SYSTEM;if(!saveSystem){alert('存檔系統未載入，無法讀取。');return false}
  const result=saveSystem.load(localStorage,slot==null?1:slot);if(!result.ok){alert(result.message||'存檔資料損毀。');return false}
  try{const d=result.data;Object.assign(S,d);if(CHARACTERS[S.character])S.role=CHARACTERS[S.character];clearWeaponAim();if(window.normalizeStatusState)window.normalizeStatusState();if(window.ZERO_CASE_SKILLS)window.ZERO_CASE_SKILLS.normalize();S.ownedItems=S.ownedItems&&typeof S.ownedItems==='object'?S.ownedItems:{};S.equipment=S.equipment&&typeof S.equipment==='object'?S.equipment:{};if(S.equipment.torso==null)S.equipment.torso=S.equipment.chest||'無';if(S.equipment.hands==null)S.equipment.hands='無';if(S.equipment.feet==null)S.equipment.feet=S.equipment.legs||'無';ensureWeaponAmmoPools();syncCurrentWeaponAmmo();S.reserveAmmo=Number(S.reserveAmmo||0);S.spareMagazines=Number(S.spareMagazines||0);S.magCapacity=Number(S.magCapacity||15);if(S.character==='maggie'&&(!S.equipment||S.equipment.firearm==='無'||!S.equipment.firearm)){S.spareMagazines=0;S.reserveAmmo=30;S.magCapacity=8;S.equipment=S.equipment||{};S.equipment.firearm='雷明頓 870';S.equipment.melee='冠軍指虎';S.ownedItems.championKnuckles=1;S.ownedItems.beretta92f=1;S.ownedItems.remington870=1;if(Number(S.ammo||0)<=2){S.ammo=8;}}if(S.skillState){S.skillState.tanglePending=false;S.skillState.pursuitMovePending=false;S.skillState.magReadTarget=null;delete S.skillState.pendingActionCost;}S.combat=false;S.enemies=[];S.enemy=null;S.combatLoot=[];setCombatVisible(false);if($("characterSelect"))$("characterSelect").style.display='none';render();if(result.recovered)log('<span class="warn">主存檔無法讀取，已改用上一份自動備份。</span>');if(result.migrated)log('<span class="warn">舊存檔已在記憶體中轉換為新版格式；下次存檔時會正式寫入。</span>');log('<span class="ok">📂 已讀取存檔：'+(S.role?.name||S.character)+'</span>');return true}catch(e){console.error('[ZeroCase load apply failed]',e);alert('存檔內容無法套用。');return false}
}

// 初始狀態同步與事件紀錄自動捲到底。
if(typeof MutationObserver!=='undefined'){
  new MutationObserver(scrollLogsToBottom).observe($("log")||document.body,{childList:true,subtree:true});
  new MutationObserver(scrollLogsToBottom).observe($("combatLog")||document.body,{childList:true,subtree:true});
}
window.addEventListener('resize',scrollLogsToBottom);

/* ============================================================
   v3.51 — ROBBER ENEMY / AUDIO / LOOT
   這裡只提供目前戰鬥核心實際使用的 FX / SFX 介面。
   目的：任何視覺或音效缺失都不能中斷戰鬥邏輯。
   ============================================================ */
function ensureCombatFxLayer(){
  let fx=$("combatFx");
  if(!fx){
    fx=document.createElement("div");fx.id="combatFx";fx.className="combatFx";
    fx.setAttribute("aria-hidden","true");document.body.appendChild(fx);
  }
  return fx;
}
function combatFxPoint(slot){
  const n=Number(slot);
  const cell=document.querySelector('#grid .cell[data-grid-slot="'+n+'"]') || document.querySelector('#grid .cell:nth-child('+n+')');
  if(!cell){return {x:window.innerWidth/2,y:window.innerHeight/2};}
  const r=cell.getBoundingClientRect();
  return {x:r.left+r.width/2,y:r.top+r.height/2};
}
function combatFxCell(slot){
  const n=Number(slot);
  const cell=document.querySelector('#grid .cell[data-grid-slot="'+n+'"]') || document.querySelector('#grid .cell:nth-child('+n+')');
  return cell ? cell.getBoundingClientRect() : null;
}
function shootingVisualConfig(slot){
  const e=Number(slot)===Number(S.playerSlot)?null:(S.enemies||[]).find(e=>Number(e.slot)===Number(slot));
  const data={infected:'right',feral:'right',experiment:'right',harvester:'right',incubator:'left',pistol:'right',shotgun:'left',oldhunter:'right',knife:'right',arsonist:'right'};
  const original=e?.type==='infected'&&String(e.image||'').includes('female')?'left':data[e?.type];
  const cfg={facing:original||'right',directional:!!original};return {e,cfg,facing:e?e._facing||cfg.facing:cfg.facing};
}
function moveCombatPicture(actor,from,to){const a=window.gridRC?.(Number(from)),b=window.gridRC?.(Number(to));if(actor&&a&&b&&a.c!==b.c)Object.defineProperty(actor,'_facing',{value:b.c>a.c?'right':'left',writable:true,configurable:true,enumerable:false});}
function faceCombatPicture(from,to){
  const v=shootingVisualConfig(from);if(v.cfg.directional)moveCombatPicture(v.e,from,to);
  const img=document.querySelector?.('#grid .cell[data-grid-slot="'+Number(from)+'"] '+(v.e?'.enemyUnit img':'.playerUnit img'));
  if(img?.style)img.style.transform=shootingPictureTransform(from);return shootingVisualConfig(from).facing;
}
function shootingPictureTransform(slot){const v=shootingVisualConfig(slot);return !v.cfg.directional||v.facing===v.cfg.facing?'scaleX(1)':'scaleX(-1)';}
function shootingMuzzlePoint(from,to){
  faceCombatPicture(from,to);const v=shootingVisualConfig(from),cell=combatFxCell(from);
  if(v.e&&window.ZERO_CASE_VISIBILITY?.isCurrentlyVisible?.(S.combatMap,Number(from))===false)return null;
  return cell?{x:cell.left+cell.width/2,y:cell.top+cell.height/2}:null;
}
function shootingSpreadPoint(from,to,index,slot){
  if(!index)return {x:to.x,y:to.y};const rect=combatFxCell(slot)||{width:80,height:80},cell=Math.min(rect.width,rect.height),dx=to.x-from.x,dy=to.y-from.y,len=Math.hypot(dx,dy)||1;
  const offsets=[-.10,.10,-.06,.07,-.03],offset=offsets[(Math.max(1,index)-1)%offsets.length]*cell;
  return {x:to.x-dy/len*offset,y:to.y+dx/len*offset};
}
window.ZERO_CASE_SHOOTING_VISUALS=Object.freeze({owner:'js/core/game-runtime.js',face:faceCombatPicture,move:moveCombatPicture,transform:shootingPictureTransform,muzzle:shootingMuzzlePoint,spread:shootingSpreadPoint});

function spawnCombatFx(cls,x,y,styles,ttl){
  const fx=ensureCombatFxLayer();if(!fx)return null;
  const el=document.createElement('div');el.className='combatFx '+cls;
  el.style.left=Number(x||0)+'px';el.style.top=Number(y||0)+'px';
  if(styles)Object.assign(el.style,styles);
  fx.appendChild(el);
  setTimeout(()=>{if(el&&el.parentNode)el.parentNode.removeChild(el)},Number(ttl||500));
  return el;
}
function spawnCombatCellBurst(slot,cls,styles,ttl){
  const r=combatFxCell(slot);if(!r)return null;
  const fx=ensureCombatFxLayer();if(!fx)return null;
  const el=document.createElement('div');el.className='combatFx combatFxCellBurst '+cls;
  el.style.left=(r.left+r.width/2)+'px';el.style.top=(r.top+r.height/2)+'px';
  el.style.width=r.width+'px';el.style.height=r.height+'px';el.style.transform='translate(-50%,-50%)';
  if(styles)Object.assign(el.style,styles);
  fx.appendChild(el);
  setTimeout(()=>{if(el&&el.parentNode)el.parentNode.removeChild(el)},Number(ttl||520));
  return el;
}

function currentMeleeFxVariant(){
  const w=String((window.S&&S.equipment&&S.equipment.melee)||'空手');
  if(/趾虎|指虎|拳套/.test(w))return 'knuckle';
  if(/折刀|戰術刀|小刀|刀/.test(w))return 'blade';
  if(/消防斧|斧/.test(w))return 'axe';
  if(/伸縮棍|棍/.test(w))return 'baton';
  return 'fist';
}
/* ZERO_CASE_VFX_PNG_V1: weapon attack feedback rebuilt as embedded transparent PNG animations. */
const ZERO_CASE_VFX_PNG={"pistol":["assets/extracted/images/game-runtime-003.png","assets/extracted/images/game-runtime-004.png","assets/extracted/images/game-runtime-005.png","assets/extracted/images/game-runtime-006.png","assets/extracted/images/game-runtime-007.png","assets/extracted/images/game-runtime-008.png"],"shotgun":["assets/extracted/images/game-runtime-009.png","assets/extracted/images/game-runtime-009.png","assets/extracted/images/game-runtime-011.png","assets/extracted/images/game-runtime-012.png","assets/extracted/images/game-runtime-013.png","assets/extracted/images/game-runtime-014.png"],"blade":["assets/extracted/images/game-runtime-015.png","assets/extracted/images/game-runtime-016.png","assets/extracted/images/game-runtime-017.png","assets/extracted/images/game-runtime-017.png","assets/extracted/images/game-runtime-019.png","assets/extracted/images/game-runtime-019.png"],"knuckle":["assets/extracted/images/game-runtime-021.png","assets/extracted/images/game-runtime-021.png","assets/extracted/images/game-runtime-023.png","assets/extracted/images/game-runtime-024.png","assets/extracted/images/game-runtime-025.png","assets/extracted/images/game-runtime-026.png"]};
const ZERO_CASE_SHOTGUN_VFX_V2={"muzzle":["assets/extracted/images/game-runtime-027.png","assets/extracted/images/game-runtime-028.png","assets/extracted/images/game-runtime-029.png","assets/extracted/images/game-runtime-030.png","assets/extracted/images/game-runtime-031.png","assets/extracted/images/game-runtime-032.png"],"tracer":"assets/extracted/images/game-runtime-033.png","impact":["assets/extracted/images/game-runtime-034.png","assets/extracted/images/game-runtime-034.png","assets/extracted/images/game-runtime-036.png","assets/extracted/images/game-runtime-037.png","assets/extracted/images/game-runtime-037.png","assets/extracted/images/game-runtime-039.png"],"smoke":["assets/extracted/images/game-runtime-040.png","assets/extracted/images/game-runtime-041.png","assets/extracted/images/game-runtime-042.png","assets/extracted/images/game-runtime-043.png"]};
const ZERO_CASE_PISTOL_VFX={"pistol_muzzle":["assets/extracted/images/game-runtime-044.png","assets/extracted/images/game-runtime-045.png","assets/extracted/images/game-runtime-046.png","assets/extracted/images/game-runtime-047.png","assets/extracted/images/game-runtime-048.png","assets/extracted/images/game-runtime-049.png"],"pistol_bullet":["assets/extracted/images/game-runtime-050.png","assets/extracted/images/game-runtime-051.png","assets/extracted/images/game-runtime-052.png","assets/extracted/images/game-runtime-053.png","assets/extracted/images/game-runtime-054.png","assets/extracted/images/game-runtime-055.png"],"pistol_impact":["assets/extracted/images/game-runtime-056.png","assets/extracted/images/game-runtime-056.png","assets/extracted/images/game-runtime-058.png","assets/extracted/images/game-runtime-058.png","assets/extracted/images/game-runtime-060.png","assets/extracted/images/game-runtime-061.png"],"pistol_smoke":["assets/extracted/images/game-runtime-062.png","assets/extracted/images/game-runtime-062.png","assets/extracted/images/game-runtime-064.png","assets/extracted/images/game-runtime-065.png","assets/extracted/images/game-runtime-066.png","assets/extracted/images/game-runtime-067.png"]};
function zeroCaseSpriteElement(src,rect,scale=0.92){
  const img=document.createElement('img');img.className='zeroCaseVfxSprite';img.alt='';img.draggable=false;img.src=src;
  const size=Math.min(rect.width,rect.height)*Number(scale||.92);
  img.style.position='absolute';img.style.left=(rect.left+rect.width/2-size/2)+'px';img.style.top=(rect.top+rect.height/2-size/2)+'px';img.style.width=size+'px';img.style.height=size+'px';img.style.objectFit='contain';img.style.pointerEvents='none';img.style.zIndex='2010';img.style.mixBlendMode='screen';
  return img;
}
function playEmbeddedSpriteAtTarget(kind,targetSlot,frameMs=58,scale=.92){
  const frames=ZERO_CASE_VFX_PNG[kind];const rect=combatFxCell(targetSlot);const fx=ensureCombatFxLayer();
  if(!frames||!frames.length||!rect||!fx)return Promise.resolve();
  const img=zeroCaseSpriteElement(frames[0],rect,scale);fx.appendChild(img);
  let i=0;
  return new Promise(resolve=>{
    const tick=()=>{if(!img.parentNode){resolve();return;} if(i>=frames.length){img.remove();resolve();return;} img.src=frames[i++]; if(i<frames.length)window.setTimeout(tick,frameMs);else window.setTimeout(()=>{img.remove();resolve();},frameMs);};
    tick();
  });
}
function playMeleeFx(fromSlot,toSlot){
  const target=Number(toSlot||fromSlot);if(!combatFxCell(target))return;
  const variant=currentMeleeFxVariant();
  if(variant==='knuckle'){
    playEmbeddedSpriteAtTarget('knuckle',target,58,.90);return;
  }
  if(variant==='blade'){
    playEmbeddedSpriteAtTarget('blade',target,62,.90);return;
  }
  const burst=spawnCombatCellBurst(target,'fxMeleeBurst '+variant,null,500);if(!burst)return;
  const marks=variant==='axe'?['heavyA','heavyB']:variant==='baton'?['batonA','batonB']:['impactA','impactB'];
  marks.forEach((name,i)=>{const el=document.createElement('i');el.className='meleeMark '+name;el.style.animationDelay=(i*48)+'ms';burst.appendChild(el);});
  const core=document.createElement('i');core.className='meleeCore';burst.appendChild(core);
}
function playEmbeddedProjectileFx(kind,fromSlot,toSlot,duration){
  const frames=ZERO_CASE_VFX_PNG[kind];const fx=ensureCombatFxLayer();const from=combatFxPoint(fromSlot),to=combatFxPoint(toSlot);
  if(!frames||frames.length<6||!fx||!from||!to)return Promise.resolve();
  const dx=to.x-from.x,dy=to.y-from.y,len=Math.max(1,Math.hypot(dx,dy));
  const rect=combatFxCell(toSlot)||{left:to.x-32,top:to.y-32,width:64,height:64};
  const size=Math.min(rect.width,rect.height)*.88;
  const img=zeroCaseSpriteElement(frames[0],{left:from.x-1,top:from.y-1,width:2,height:2},1);img.style.width=size+'px';img.style.height=size+'px';img.style.left=(from.x-size/2)+'px';img.style.top=(from.y-size/2)+'px';fx.appendChild(img);
  const travelMs=Math.max(220,Math.min(520,Number(duration||420)*.58));
  const start=performance.now();
  return new Promise(resolve=>{
    const step=t=>{
      const q=Math.min(1,(t-start)/travelMs);
      const phase=q<.62?Math.floor(q/.205):4;
      const idx=Math.min(5,Math.max(0,phase));img.src=frames[idx];
      const tq=Math.min(1,q/.72);const x=from.x+dx*tq,y=from.y+dy*tq;img.style.left=(x-size/2)+'px';img.style.top=(y-size/2)+'px';
      if(q<1){requestAnimationFrame(step);return;}
      let i=4;
      const impact=()=>{if(!img.parentNode){resolve();return;} if(i>=frames.length){img.remove();resolve();return;} img.src=frames[i++];img.style.left=(to.x-size/2)+'px';img.style.top=(to.y-size/2)+'px';if(i<frames.length)window.setTimeout(impact,62);else window.setTimeout(()=>{img.remove();resolve();},62);};
      impact();
    };requestAnimationFrame(step);
  });
}
const ZERO_CASE_MP5_VFX=Object.freeze({
  projectile:'assets/vfx/mp5/mp5_projectile.png',
  muzzle:'assets/vfx/mp5/mp5_muzzle.png',
  impact:'assets/vfx/mp5/mp5_impact.png'
});
async function playMp5BurstFx(fromSlot,toSlot,shots=5,interval=95,duration=760){
  const count=Math.max(0,Math.min(5,Number(shots)||0));if(!count)return Promise.resolve();
  const fx=ensureCombatFxLayer(),from=window.ZERO_CASE_SHOOTING_VISUALS?window.ZERO_CASE_SHOOTING_VISUALS.muzzle(fromSlot,toSlot):combatFxPoint(fromSlot),to=combatFxPoint(toSlot);
  const sourceRect=combatFxCell(fromSlot);if(!fx||!from||!to||!sourceRect)return Promise.resolve();
  const cell=Math.min(sourceRect.width,sourceRect.height),baseDx=to.x-from.x,baseDy=to.y-from.y,baseLen=Math.max(1,Math.hypot(baseDx,baseDy)),perpX=-baseDy/baseLen,perpY=baseDx/baseLen;
  const lanes=[-.24,.18,-.10,.27,-.18];
  const fireOne=index=>new Promise(resolve=>window.setTimeout(()=>{
    const lane=lanes[index]*cell,spread=(Math.random()-.5)*cell*.58,forwardJitter=(Math.random()-.5)*cell*.10;
    const startX=from.x,startY=from.y;
    const targetX=to.x+perpX*spread+perpX*lane+(baseDx/baseLen)*forwardJitter,targetY=to.y+perpY*spread+perpY*lane+(baseDy/baseLen)*forwardJitter;
    const shotDx=targetX-startX,shotDy=targetY-startY,shotAngle=Math.atan2(shotDy,shotDx);
    const muzzleSize=cell*.62,muzzle=document.createElement('img');muzzle.className='zeroCaseVfxSprite zeroCaseMp5Muzzle';muzzle.alt='';muzzle.draggable=false;muzzle.src=ZERO_CASE_MP5_VFX.muzzle;Object.assign(muzzle.style,{position:'absolute',width:muzzleSize+'px',height:muzzleSize*.66+'px',left:startX+'px',top:(startY-muzzleSize*.33)+'px',objectFit:'contain',pointerEvents:'none',zIndex:'2017',mixBlendMode:'screen',transform:'rotate('+shotAngle+'rad)',transformOrigin:'0% 50%'});fx.appendChild(muzzle);window.setTimeout(()=>muzzle.remove(),56);
    const bw=Math.max(22,cell*.58),bh=bw*.375,bullet=document.createElement('img');bullet.className='zeroCaseVfxSprite zeroCaseMp5Bullet';bullet.alt='';bullet.draggable=false;bullet.src=ZERO_CASE_MP5_VFX.projectile;Object.assign(bullet.style,{position:'absolute',width:bw+'px',height:bh+'px',left:(startX-bw*.52)+'px',top:(startY-bh/2)+'px',objectFit:'contain',pointerEvents:'none',zIndex:'2019',transform:'rotate('+shotAngle+'rad)',transformOrigin:'50% 50%'});fx.appendChild(bullet);
    const travelMs=Math.max(28,Math.min(82,Math.round(Number(duration||650)*.126))),start=performance.now();
    const step=t=>{const q=Math.min(1,(t-start)/travelMs),x=startX+shotDx*q,y=startY+shotDy*q;bullet.style.left=(x-bw*.52)+'px';bullet.style.top=(y-bh/2)+'px';if(q<1){requestAnimationFrame(step);return;}bullet.remove();const size=cell*.4,impact=document.createElement('img');impact.className='zeroCaseVfxSprite zeroCaseMp5Impact';impact.alt='';impact.draggable=false;impact.src=ZERO_CASE_MP5_VFX.impact;Object.assign(impact.style,{position:'absolute',width:size+'px',height:size+'px',left:(targetX-size/2)+'px',top:(targetY-size/2)+'px',pointerEvents:'none',zIndex:'2018',mixBlendMode:'screen'});fx.appendChild(impact);window.setTimeout(()=>impact.remove(),60);resolve();};requestAnimationFrame(step);
  },index*Math.max(1,Number(interval)||95)));
  return Promise.all(Array.from({length:count},(_,i)=>fireOne(i)));
}
const ZERO_CASE_FAL_VFX=Object.freeze({
  muzzle:['assets/vfx/fal/fal_muzzle_1.png','assets/vfx/fal/fal_muzzle_2.png','assets/vfx/fal/fal_muzzle_3.png'],
  projectile:['assets/vfx/fal/fal_projectile_1.png','assets/vfx/fal/fal_projectile_2.png','assets/vfx/fal/fal_projectile_3.png'],
  impact:['assets/vfx/fal/fal_impact_1.png','assets/vfx/fal/fal_impact_2.png','assets/vfx/fal/fal_impact_3.png']
});
function playFalShotFx(fromSlot,toSlot,duration=760,shotIndex=1){
  const fx=ensureCombatFxLayer(),from=window.ZERO_CASE_SHOOTING_VISUALS?window.ZERO_CASE_SHOOTING_VISUALS.muzzle(fromSlot,toSlot):combatFxPoint(fromSlot),target=combatFxPoint(toSlot),to=from&&(window.ZERO_CASE_SHOOTING_VISUALS?.spread?.(from,target,shotIndex,toSlot)||target),sourceRect=combatFxCell(fromSlot),targetRect=combatFxCell(toSlot),V=ZERO_CASE_FAL_VFX;
  if(!fx||!from||!to||!sourceRect||!targetRect||!V)return Promise.resolve();
  const dx=to.x-from.x,dy=to.y-from.y,angle=Math.atan2(dy,dx),cell=Math.min(sourceRect.width,sourceRect.height);
  const animateFrames=(el,frames,stepMs,onDone)=>{let i=0;el.src=frames[0];const tick=()=>{i++;if(i>=frames.length){if(onDone)onDone();else el.remove();return}el.src=frames[i];setTimeout(tick,stepMs)};setTimeout(tick,stepMs)};
  const muzzleSize=cell*.82,muzzle=document.createElement('img');muzzle.className='zeroCaseVfxSprite zeroCaseFalMuzzle';muzzle.alt='';muzzle.draggable=false;Object.assign(muzzle.style,{position:'absolute',width:muzzleSize+'px',height:muzzleSize+'px',left:from.x+'px',top:(from.y-muzzleSize/2)+'px',objectFit:'contain',pointerEvents:'none',zIndex:'2021',mixBlendMode:'screen',transform:'rotate('+angle+'rad)',transformOrigin:'0% 50%'});fx.appendChild(muzzle);animateFrames(muzzle,V.muzzle,24);
  const pw=Math.max(26,cell*.72),ph=Math.max(12,pw*.34),projectile=document.createElement('img');projectile.className='zeroCaseVfxSprite zeroCaseFalProjectile';projectile.alt='';projectile.draggable=false;Object.assign(projectile.style,{position:'absolute',width:pw+'px',height:ph+'px',left:(from.x-pw*.5)+'px',top:(from.y-ph/2)+'px',objectFit:'contain',pointerEvents:'none',zIndex:'2022',mixBlendMode:'screen',transform:'rotate('+angle+'rad)',transformOrigin:'50% 50%'});fx.appendChild(projectile);animateFrames(projectile,V.projectile,Math.max(22,Math.round(duration/3)),()=>{});
  const start=performance.now();return new Promise(resolve=>{const step=now=>{const t=Math.min(1,(now-start)/Math.max(70,duration)),ease=1-Math.pow(1-t,2);projectile.style.left=(from.x+(to.x-from.x)*ease-pw*.5)+'px';projectile.style.top=(from.y+(to.y-from.y)*ease-ph/2)+'px';if(t<1){requestAnimationFrame(step);return}projectile.remove();const size=cell*.74,impact=document.createElement('img');impact.className='zeroCaseVfxSprite zeroCaseFalImpact';impact.alt='';impact.draggable=false;Object.assign(impact.style,{position:'absolute',width:size+'px',height:size+'px',left:(to.x-size/2)+'px',top:(to.y-size/2)+'px',objectFit:'contain',pointerEvents:'none',zIndex:'2023',mixBlendMode:'screen'});fx.appendChild(impact);animateFrames(impact,V.impact,32,()=>{impact.remove();resolve()});};requestAnimationFrame(step)});
}
async function playFalBurstFx(fromSlot,toSlot,shots=3,interval=125,duration=760){
  const tasks=[];for(let i=0;i<shots;i++){if(i>0)await new Promise(r=>setTimeout(r,interval));tasks.push(Promise.resolve().then(()=>playFalShotFx(fromSlot,toSlot,duration,i+1)).catch(err=>{console.warn('[ZeroCase FAL VFX]',err);}));}await Promise.all(tasks);
}
window.playFalBurstFx=playFalBurstFx;

async function playGunFx(fromSlot,toSlot,duration=760,options={}){
  window.ZERO_CASE_REGIONS?.shatterWindowsOnShot?.(fromSlot,toSlot,S.combatMap);
  const fx=ensureCombatFxLayer(),from=window.ZERO_CASE_SHOOTING_VISUALS?window.ZERO_CASE_SHOOTING_VISUALS.muzzle(fromSlot,toSlot):combatFxPoint(fromSlot),target=combatFxPoint(toSlot),to=from&&(window.ZERO_CASE_SHOOTING_VISUALS?.spread?.(from,target,options.spread,toSlot)||target),V=ZERO_CASE_PISTOL_VFX;
  const sourceRect=combatFxCell(fromSlot),targetRect=combatFxCell(toSlot);
  if(!fx||!from||!to||!sourceRect||!targetRect||!V)return Promise.resolve();
  const cell=Math.min(sourceRect.width,sourceRect.height);
  const dx=to.x-from.x,dy=to.y-from.y,len=Math.max(1,Math.hypot(dx,dy)),angle=Math.atan2(dy,dx);
  const cleanup=[];
  const addImg=(src,w,h,x,y,z=2010,cls='')=>{
    const img=document.createElement('img');img.className='zeroCaseVfxSprite zeroCasePistolVfx '+cls;img.alt='';img.draggable=false;img.src=src;
    img.style.position='absolute';img.style.width=w+'px';img.style.height=h+'px';img.style.left=x+'px';img.style.top=y+'px';img.style.objectFit='contain';img.style.pointerEvents='none';img.style.zIndex=String(z);img.style.mixBlendMode='screen';fx.appendChild(img);cleanup.push(img);return img;
  };
  const addCellClip=(src,size,z=2024,cls='')=>{
    const wrap=document.createElement('div');wrap.className='zeroCaseVfxCellClip '+cls;wrap.style.position='absolute';wrap.style.left=targetRect.left+'px';wrap.style.top=targetRect.top+'px';wrap.style.width=targetRect.width+'px';wrap.style.height=targetRect.height+'px';wrap.style.overflow='hidden';wrap.style.pointerEvents='none';wrap.style.zIndex=String(z);
    const img=document.createElement('img');img.className='zeroCaseVfxSprite zeroCasePistolVfx';img.alt='';img.draggable=false;img.src=src;img.style.position='absolute';img.style.width=size+'px';img.style.height=size+'px';img.style.left=((targetRect.width-size)/2)+'px';img.style.top=((targetRect.height-size)/2)+'px';img.style.objectFit='contain';img.style.pointerEvents='none';img.style.mixBlendMode='screen';wrap.appendChild(img);fx.appendChild(wrap);cleanup.push(wrap);return {wrap,img};
  };
  // ① 槍口火光：左側中心就是發射原點；固定在射手，不跟子彈飛行。
  const muzzleFrames=V.pistol_muzzle||[];
  let muzzle=null;
  if(muzzleFrames.length){
    const muzzleH=cell*.88,muzzleW=muzzleH*(muzzleFrames[0]?256/256:1);
    muzzle=addImg(muzzleFrames[0],muzzleW,muzzleH,from.x,from.y-muzzleH/2,2017,'zeroCasePistolMuzzle');
    muzzle.style.transform='rotate('+angle+'rad)';muzzle.style.transformOrigin='0% 50%';muzzle.style.filter='brightness(1.15) saturate(1.12)';
    const start=performance.now();let mi=0;
    const tick=()=>{if(!muzzle.parentNode)return;const q=Math.min(1,(performance.now()-start)/170);mi=Math.min(muzzleFrames.length-1,Math.floor(q*muzzleFrames.length));muzzle.src=muzzleFrames[mi];muzzle.style.opacity=String(q<.68?1:Math.max(0,(1-q)/.32));if(q<1)requestAnimationFrame(tick);};requestAnimationFrame(tick);
  }
  // ② 單發子彈：與槍口火光共用完全相同的發射原點，只移動彈丸本身。
  const bulletFrames=V.pistol_bullet||[];
  if(bulletFrames.length){
    const bw=cell*.92,bh=cell*.29;
    const bullet=addImg(bulletFrames[0],bw,bh,from.x-bw*.03,from.y-bh/2,2019,'zeroCasePistolBullet');
    bullet.style.transform='rotate('+angle+'rad)';bullet.style.transformOrigin='50% 50%';
    const travelMs=Math.max(70,Math.min(420,Number(duration||420)*.52));const start=performance.now();
    await new Promise(resolve=>{const step=t=>{const q=Math.min(1,(t-start)/travelMs);const frame=Math.min(bulletFrames.length-1,Math.floor(q*bulletFrames.length));bullet.src=bulletFrames[frame];const x=from.x+dx*q,y=from.y+dy*q;bullet.style.left=(x-bw*.03)+'px';bullet.style.top=(y-bh/2)+'px';if(q<1){requestAnimationFrame(step);return;}bullet.remove();resolve();};requestAnimationFrame(step);});
  }
  // ③ 命中：只在目標格內播放，避免貼圖溢出戰鬥格。
  const impacts=V.pistol_impact||[];
  if(impacts.length){
    const size=cell*1.14;const hit=addCellClip(impacts[0],size,2025,'zeroCasePistolImpact');let ii=0;
    await new Promise(resolve=>{const tick=()=>{if(!hit.img.parentNode){resolve();return;}if(ii>=impacts.length){hit.wrap.remove();resolve();return;}hit.img.src=impacts[ii++];setTimeout(tick,48);};tick();});
  }
  cleanup.forEach(el=>{if(el&&el.parentNode)el.parentNode.removeChild(el);});
}
function combatPortraitVisualCenter(slot){
  const n=Number(slot);
  const cell=document.querySelector('#grid .cell[data-grid-slot=\"'+n+'\"]') || document.querySelector('#grid .cell:nth-child('+n+')');
  if(!cell)return combatFxPoint(n);
  const unit=cell.querySelector('.combatUnit');
  const img=unit&&unit.querySelector('img');
  if(!img)return combatFxPoint(n);
  const r=img.getBoundingClientRect();
  if(!r.width||!r.height)return combatFxPoint(n);
  // 立繪的透明留白可能讓「圖片矩形中心」和「角色本體中心」不同。
  // 這裡以 PNG 的實際 alpha 可見範圍求中心，讓槍口火光從立繪本體正中央發出。
  try{
    if(!img.complete||!img.naturalWidth||!img.naturalHeight)return {x:r.left+r.width/2,y:r.top+r.height/2};
    const key=(img.currentSrc||img.src)+'|'+img.naturalWidth+'x'+img.naturalHeight;
    const cache=window.__zeroCasePortraitAlphaCenterCache||(window.__zeroCasePortraitAlphaCenterCache=new Map());
    let c=cache.get(key);
    if(!c){
      const cv=document.createElement('canvas');cv.width=img.naturalWidth;cv.height=img.naturalHeight;
      const ctx=cv.getContext('2d',{willReadFrequently:true});
      if(!ctx)return {x:r.left+r.width/2,y:r.top+r.height/2};
      ctx.clearRect(0,0,cv.width,cv.height);ctx.drawImage(img,0,0);
      const d=ctx.getImageData(0,0,cv.width,cv.height).data;
      let minX=cv.width,minY=cv.height,maxX=-1,maxY=-1;
      // 只抓真正可見像素；低於 24 alpha 視為透明，避免極淡陰影把中心拉偏。
      for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(d[(y*cv.width+x)*4+3]>24){if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y;}
      if(maxX<minX||maxY<minY)c={cx:cv.width/2,cy:cv.height/2};
      else c={cx:(minX+maxX)/2,cy:(minY+maxY)/2};
      cache.set(key,c);
    }
    // object-fit:contain；將原圖座標映射到實際顯示區域。
    const nw=img.naturalWidth,nh=img.naturalHeight,scale=Math.min(r.width/nw,r.height/nh),dw=nw*scale,dh=nh*scale;
    const ox=r.left+(r.width-dw)/2,oy=r.top+(r.height-dh)/2;
    return {x:ox+c.cx*scale,y:oy+c.cy*scale};
  }catch(_){return {x:r.left+r.width/2,y:r.top+r.height/2};}
}
async function playShotgunFx(fromSlot,toSlot,duration=980){
  window.ZERO_CASE_REGIONS?.shatterWindowsOnShot?.(fromSlot,toSlot,S.combatMap);
  const fx=ensureCombatFxLayer(),from=window.ZERO_CASE_SHOOTING_VISUALS?window.ZERO_CASE_SHOOTING_VISUALS.muzzle(fromSlot,toSlot):combatFxPoint(fromSlot),to=combatFxPoint(toSlot);
  const targetRect=combatFxCell(toSlot),sourceRect=combatFxCell(fromSlot),V=ZERO_CASE_SHOTGUN_VFX_V2;
  if(!fx||!from||!to||!targetRect||!sourceRect||!V)return Promise.resolve();
  const cell=Math.min(targetRect.width,targetRect.height);
  const muzzleSize=cell*1.12;
  const pelletW=cell*.34;
  const pelletH=cell*.10;
  const impactSize=cell*1.08;
  const smokeSize=cell*.98;
  const travelMs=Math.max(80,Math.min(460,Number(duration||420)*.52));
  const started=performance.now(),cleanup=[];
  const addImg=(src,w,h,x,y,z=2010,cls='')=>{
    const img=document.createElement('img');img.className='zeroCaseVfxSprite zeroCaseShotgunVfx '+cls;img.alt='';img.draggable=false;img.src=src;
    img.style.position='absolute';img.style.width=w+'px';img.style.height=h+'px';img.style.left=(x-w/2)+'px';img.style.top=(y-h/2)+'px';img.style.objectFit='contain';img.style.pointerEvents='none';img.style.zIndex=String(z);img.style.mixBlendMode='screen';fx.appendChild(img);cleanup.push(img);return img;
  };
  const addCellClippedImg=(src,w,h,rect,z=2022,cls='')=>{
    const wrap=document.createElement('div');wrap.className='zeroCaseVfxCellClip '+cls;wrap.style.position='absolute';wrap.style.left=rect.left+'px';wrap.style.top=rect.top+'px';wrap.style.width=rect.width+'px';wrap.style.height=rect.height+'px';wrap.style.overflow='hidden';wrap.style.pointerEvents='none';wrap.style.zIndex=String(z);
    const img=document.createElement('img');img.className='zeroCaseVfxSprite zeroCaseShotgunVfx';img.alt='';img.draggable=false;img.src=src;img.style.position='absolute';img.style.width=w+'px';img.style.height=h+'px';img.style.left=((rect.width-w)/2)+'px';img.style.top=((rect.height-h)/2)+'px';img.style.objectFit='contain';img.style.pointerEvents='none';img.style.mixBlendMode='screen';wrap.appendChild(img);fx.appendChild(wrap);cleanup.push(wrap);return {wrap,img};
  };
  // ① 槍口火光：只在射手格前方短暫播放；使用既有內嵌 PNG，避免外部圖片載入問題。
  const dx=to.x-from.x,dy=to.y-from.y,len=Math.max(1,Math.hypot(dx,dy)),ux=dx/len,uy=dy/len,angle=Math.atan2(dy,dx);
  const muzzleFrames=Array.isArray(V.muzzle)?V.muzzle.filter(Boolean):[];
  let muzzle=null;
  if(muzzleFrames.length){
    // 槍口火光與彈丸共用同一個「射手格中心 → 目標格中心」彈道軸線。
    // PNG 左側中心就是發射口：直接把它固定在射手格中心，不讓火光本體往前位移。
    // 彈丸從同一座標出發並位於更上層，因此火光可被彈丸自然遮住，形成真正的「從槍口射出」感。
    muzzle=addImg(muzzleFrames[0],muzzleSize,muzzleSize,from.x,from.y,2017,'zeroCaseShotgunMuzzle');
    muzzle.style.left=from.x+'px';muzzle.style.transform='rotate('+angle+'rad)';muzzle.style.transformOrigin='0% 50%';muzzle.style.filter='brightness(1.18) saturate(1.12)';
    const muzzleStart=performance.now();let mi=0;
    const muzzleTick=()=>{if(!muzzle.parentNode)return;const q=Math.min(1,(performance.now()-muzzleStart)/190);mi=Math.min(muzzleFrames.length-1,Math.floor(q*muzzleFrames.length));muzzle.src=muzzleFrames[mi];muzzle.style.opacity=String(q<.72?1:Math.max(0,(1-q)/.28));if(q<1)requestAnimationFrame(muzzleTick);};
    requestAnimationFrame(muzzleTick);
  }
  // ② 八顆獨立彈丸：放大一點，但仍各自沿獨立軌跡飛行。
  const px=-uy,py=ux,spread=[-.30,-.22,-.14,-.06,.06,.14,.22,.30];
  const pellets=spread.map((off,i)=>{
    const endX=to.x+px*off*cell,endY=to.y+py*off*cell,startX=from.x,startY=from.y;
    const img=addImg(V.tracer,pelletW,pelletH,startX,startY,2018,'zeroCaseShotgunPellet');
    const ang=Math.atan2(endY-startY,endX-startX);img.style.transform='translate(-50%,-50%) rotate('+ang+'rad)';img.style.transformOrigin='50% 50%';img.style.opacity=String(.94+i%3*.02);
    return {img,startX,startY,endX,endY,delay:i*9};
  });
  await new Promise(resolve=>{const step=t=>{const elapsed=t-started;let done=true;for(const p of pellets){const q=Math.max(0,Math.min(1,(elapsed-p.delay)/travelMs));if(q<1)done=false;const ease=q*q*(3-2*q),x=p.startX+(p.endX-p.startX)*ease,y=p.startY+(p.endY-p.startY)*ease;p.img.style.left=(x-pelletW/2)+'px';p.img.style.top=(y-pelletH/2)+'px';}if(!done)requestAnimationFrame(step);else resolve();};requestAnimationFrame(step);});
  // ③ 命中效果稍微放大，但裁切在目標框內。
  pellets.forEach(p=>{if(p.img.parentNode)p.img.remove();});
  let ii=0;const impactPack=addCellClippedImg(V.impact[0],impactSize,impactSize,targetRect,2022,'zeroCaseShotgunImpactClip');const impact=impactPack.img;
  const impactStart=performance.now(),impactMs=340;
  const impactTick=()=>{if(!impact.parentNode)return;const q=Math.min(1,(performance.now()-impactStart)/impactMs);ii=Math.min(V.impact.length-1,Math.floor(q*V.impact.length));impact.src=V.impact[ii];impact.style.opacity=String(q<.70?1:1-(q-.70)/.30);if(q<1)requestAnimationFrame(impactTick);};requestAnimationFrame(impactTick);
  await new Promise(r=>setTimeout(r,350));if(impactPack.wrap.parentNode)impactPack.wrap.remove();
  // ④ 目標格內殘煙。
  const smokePack=addCellClippedImg(V.smoke[0],smokeSize,smokeSize,targetRect,2016,'zeroCaseShotgunSmokeClip');const smoke=smokePack.img;let si=0;
  const smokeTick=()=>{if(!smoke.parentNode)return;smoke.src=V.smoke[Math.min(si,V.smoke.length-1)];smoke.style.opacity=String(Math.max(0,1-(si/(V.smoke.length+1))));si++;if(si<V.smoke.length)setTimeout(smokeTick,78);else setTimeout(()=>{if(smokePack.wrap.parentNode)smokePack.wrap.remove();},100);};smokeTick();
  setTimeout(()=>cleanup.forEach(el=>{if(el&&el.parentNode)el.remove();}),720);
}

function combatUnitHeadPoint(slot,unitSelector='.enemyUnit'){
  const n=Number(slot),cell=document.querySelector('#grid .cell[data-grid-slot="'+n+'"]') || document.querySelector('#grid .cell:nth-child('+n+')');
  if(!cell)return combatFxPoint(n);
  const unit=cell.querySelector(unitSelector)||cell.querySelector('.combatUnit'),img=unit&&unit.querySelector('img');
  if(!unit)return combatFxPoint(n);
  const r=(img||unit).getBoundingClientRect();
  if(!r.width||!r.height)return combatFxPoint(n);
  return {x:r.left+r.width/2,y:r.top};
}
function showDamagePopup(slot,damage){
  const n=Math.max(0,Math.round(Number(damage)||0));
  if(!n)return;
  const p=combatUnitHeadPoint(slot);
  spawnCombatFloat('-'+n,p.x,p.y-4,'#ff5252',700,'1.35em');
}
function playAttackBeamFx(fromSlot,toSlot,kind){
  const from=combatFxPoint(fromSlot),to=combatFxPoint(toSlot);
  const dx=to.x-from.x,dy=to.y-from.y,len=Math.max(1,Math.hypot(dx,dy)),ang=Math.atan2(dy,dx);
  const line=spawnCombatFx(kind==='claw'?'fxClawBeam':'fxAttackBeam',from.x,from.y,{width:len+'px',transformOrigin:'0 50%',transform:'rotate('+ang+'rad) scaleX(.03)'},360);
  if(line){
    const start=performance.now(),dur=230;
    const step=t=>{const q=Math.min(1,(t-start)/dur);line.style.opacity=String(q<.12?q/.12:1-q);line.style.transform='rotate('+ang+'rad) scaleX('+Math.max(.03,q)+')';if(q<1)requestAnimationFrame(step)};
    requestAnimationFrame(step);
  }
}
function playClawFx(fromSlot,toSlot){
  const target=Number(toSlot||fromSlot);const rect=combatFxCell(target);if(!rect)return;
  const burst=spawnCombatCellBurst(target,'fxZombieClawBurst',null,720);if(!burst)return;
  // v5.3.85：改成六張獨立透明 PNG 逐幀切換，避免 sprite-sheet 在手機瀏覽器上因背景定位而不顯示。
  const frames=['assets/extracted/images/game-runtime-068.png','assets/extracted/images/game-runtime-068.png','assets/extracted/images/game-runtime-070.png','assets/extracted/images/game-runtime-071.png','assets/extracted/images/game-runtime-071.png','assets/extracted/images/game-runtime-073.png'];
  const img=document.createElement('img');img.className='zombieClawSprite';img.alt='';img.draggable=false;img.src=frames[0];burst.appendChild(img);
  let i=0,stopped=false;
  const tick=()=>{
    if(stopped||!img.parentNode)return;
    if(i>=frames.length){stopped=true;return;}
    img.src=frames[i++];
    if(i<frames.length)window.setTimeout(tick,65); else window.setTimeout(()=>{stopped=true;},75);
  };
  window.setTimeout(tick,0);
}
// 一般 UI 按鈕不播放拾取／腳步音，避免所有點擊共用錯誤音效。
// 只有具體遊戲行為（移動、調查、拾取、攻擊、裝填等）才觸發對應音效。
function playUiSound(){}
function groundFireEntries(){
  return Array.isArray(S.combatMap?.groundFires)?S.combatMap.groundFires:[];
}
function hurtGroundFirePlayer(damage,label){
  const before=Number(S.hp)||0;S.hp=Math.max(0,before-Math.max(0,Number(damage)||0));
  if(before>S.hp){window.ZERO_CASE_HP_FEEDBACK?.showDamageFrom?.(before);playPlayerHurtSound();clog('<span class="danger">'+label+'，造成 <b>'+(before-S.hp)+'</b> 傷害。</span>');}
}
function damageGroundFireSlot(slot,damage,label){
  if(Number(S.playerSlot)===Number(slot))hurtGroundFirePlayer(damage,label);
  for(const e of aliveEnemies()){if(Number(e.slot)!==Number(slot))continue;e.hp=Math.max(0,Number(e.hp)-damage);clog('<b>'+e.name+'</b>被'+label+'灼傷，受到 <b>'+damage+'</b> 傷害。');markEnemyDefeated(e);}
}
function groundFireSlots(fire){
  const center=Number(fire.slot),map=S.combatMap,total=Number(map?.rows||6)*Number(map?.cols||6);
  if(!Number.isInteger(center)||center<0||center>total||Number(fire.turns)<=0)return [];
  const slots=[center],stage=fire.stage||(Number(fire.turns)===1?'cross':'single');
  if(stage==='cross'&&center>0){const cols=Number(map?.cols||6),row=Math.floor((center-1)/cols),col=(center-1)%cols,rows=Number(map?.rows||6);
    for(const [dr,dc] of [[-1,0],[1,0],[0,-1],[0,1]]){const rr=row+dr,cc=col+dc;if(rr>=0&&rr<rows&&cc>=0&&cc<cols)slots.push(rr*cols+cc+1);}}
  return slots;
}
function applyGroundFireEntry(unit,from,to){
  if(!S.combat||Number(from)===Number(to)||!groundFireEntries().some(f=>groundFireSlots(f).includes(Number(to))))return false;
  const damage=Number(window.ZERO_CASE_ENEMY_REGISTRY?.profile?.('arsonist')?.molotov?.tickDamage)||15;
  if(unit==='player'){if(S.hp<=0)return false;hurtGroundFirePlayer(damage,'踏入地面火焰');}
  else{if(!unit||Number(unit.hp)<=0)return false;unit.hp=Math.max(0,Number(unit.hp)-damage);clog('<b>'+unit.name+'</b>踏入地面火焰，受到 <b>'+damage+'</b> 傷害。');markEnemyDefeated(unit);}
  return true;
}
function resolveMolotovImpact(enemy,target){
  const map=S.combatMap,total=Number(map?.rows||6)*Number(map?.cols||6),slot=Number(target),p=window.ZERO_CASE_ENEMY_REGISTRY.profile(enemy).molotov;
  if(!S.combat||!map||!p||!Number.isInteger(slot)||slot<0||slot>total||S.hp<=0)return false;
  const damage=window.ZERO_CASE_ENEMY_REGISTRY.rollDamage(enemy);if(Number(S.playerSlot)===slot)window.zeroCaseClearWeaponAim?.();
  window.ZERO_CASE_NOISE?.emit?.({slot,kind:'impact',source:'environment',actor:enemy,label:'碎裂聲'});damageGroundFireSlot(slot,damage,'燃燒瓶');const previous=groundFireEntries().find(f=>Number(f.slot)===slot&&f.turns>0);
  const stage=previous&&(previous.stage==='cross'||(!previous.stage&&Number(previous.turns)===1))?'cross':'single';
  map.groundFires=groundFireEntries().filter(f=>Number(f.slot)!==slot);
  map.groundFires.push({slot,turns:p.turns,stage,bornRound:Number(SW.round||1),lastTickRound:Number(SW.round||1)});
  renderCombat();return true;
}
function processGroundFireRound(){
  if(!S.combat||!S.combatMap)return;
  const round=Number(SW.round||1),p=window.ZERO_CASE_ENEMY_REGISTRY?.profile?.('arsonist')?.molotov;if(!p)return;
  const burning=new Set();
  for(const fire of groundFireEntries()){
    if(fire.turns<=0||round<=Number(fire.bornRound)||round<=Number(fire.lastTickRound))continue;
    fire.lastTickRound=round;
    if(Number(fire.turns)===1){fire.turns=0;continue;}
    fire.stage='cross';fire.turns=1;for(const n of groundFireSlots(fire))burning.add(n);
  }
  S.combatMap.groundFires=groundFireEntries().filter(f=>f.turns>0);
  // 多個落點先取格位聯集；每個單位同一輪只承受一次地火傷害。
  for(const n of burning)damageGroundFireSlot(n,p.tickDamage,'地面火焰');
}
function molotovSpriteFrame(node,asset,frame){
  const f=Math.max(0,Math.min(7,Math.floor(frame)));Object.assign(node.style,{backgroundImage:'url("'+asset+'")',backgroundSize:'400% 200%',backgroundRepeat:'no-repeat',backgroundPosition:(f%4)*100/3+'% '+Math.floor(f/4)*100+'%'});
}
function renderGroundFire(slot){
  const n=Number(slot),burning=groundFireEntries().some(f=>groundFireSlots(f).includes(n)),warn=aliveEnemies().some(e=>Number.isInteger(e._molotovTargetSlot)&&e._molotovTargetSlot===n);
  if(!burning&&!warn)return '';
  if(!document.getElementById('zeroCaseGroundFireStyle')){const style=document.createElement('style');style.id='zeroCaseGroundFireStyle';style.textContent='.molotovWarning,.groundFire{position:absolute;inset:2px;pointer-events:none;z-index:3}.molotovWarning .molotovWarningIcon{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:clamp(18px,5vw,34px);height:clamp(18px,5vw,34px);color:#ff3948;fill:currentColor;filter:drop-shadow(0 1px 3px #000) drop-shadow(0 0 4px rgba(255,0,0,.9))}.groundFire{background-image:url("assets/vfx/molotov/fire-v5.10.1.png");background-size:400% 200%;background-repeat:no-repeat;animation:zcFireSprite .8s steps(1,end) infinite}@keyframes zcFireSprite{0%{background-position:0% 0%}12.5%{background-position:33.333333% 0%}25%{background-position:66.666667% 0%}37.5%{background-position:100% 0%}50%{background-position:0% 100%}62.5%{background-position:33.333333% 100%}75%{background-position:66.666667% 100%}87.5%{background-position:100% 100%}100%{background-position:0% 0%}}@keyframes zcFirePulse{to{opacity:.55}}';document.head.appendChild(style);}
  return (warn?'<div class="molotovWarning artilleryWarning artilleryCenter" aria-label="燃燒瓶落點警戒"><svg class="molotovWarningIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 1.5c.5 4-1 5.5-3 7.5-.7-1-1-2-1-3.5C5.5 9 4 12 4 15a8 8 0 0 0 16 0c0-4-2.5-7-6.5-13.5ZM12 21c-2.2 0-4-1.7-4-4 0-1.5 1-3 2.5-4.5 0 1.8.7 2.5 1.5 3.5 1.1-1.2 1.7-2.4 1.5-4.5C16 14 16 15.5 16 17a4 4 0 0 1-4 4Z" fill-rule="evenodd"/></svg></div>':'')+(burning?'<div class="groundFire" aria-label="地面火焰"></div>':'');
}
function playMolotovSound(phase,sourceSlot){
  try{
    if(window.combatAudioEnabled===false||typeof window.Audio!=='function')return null;
    const setting=localStorage.getItem('silent_ward_audio_volume'),value=setting===null||setting===''?1:Number(setting),master=Number.isFinite(value)?Math.max(0,Math.min(1,value)):1;if(!master)return null;
    const url=phase==='throw'?'assets/audio/molotov/throw-v5.10.2.wav':'assets/audio/molotov/impact-v5.10.3.wav',map=S.combatMap,a=new window.Audio(url);a.preload='auto';a.volume=master*(window.ZERO_CASE_NOISE?.actionVolume?.(Number(sourceSlot||S.playerSlot),phase==='throw'?4:10)??1);
    let stopped=false,timer=null;const stop=()=>{if(stopped)return;stopped=true;if(timer!==null)clearInterval(timer);try{a.pause();a.currentTime=0;}catch(_){}};
    a.addEventListener('ended',stop,{once:true});a.addEventListener('error',stop,{once:true});
    timer=setInterval(()=>{if(!S.combat||S.combatMap!==map||S.hp<=0||a.ended)stop();},100);
    let finished=false,startTimer=null;const start=Promise.resolve().then(()=>a.play()).then(()=>{if(stopped)return false;finished=true;if(startTimer!==null)clearTimeout(startTimer);return true;},()=>{finished=true;if(startTimer!==null)clearTimeout(startTimer);stop();return false;});
    const deadline=new Promise(resolve=>{startTimer=setTimeout(()=>{if(!finished){finished=true;stop();resolve(false);}},1200);});
    const started=Promise.race([start,deadline]);return {started,stop};
  }catch(_){return null;}
}
async function playMolotovFx(enemy,target,onImpact){
  const map=S.combatMap,from=Number(enemy.slot),valid=()=>S.combat&&S.combatMap===map&&S.hp>0;
  const nodes=[],sounds=[];let committed=false;
  const impact=()=>{if(valid()&&!committed){committed=true;onImpact?.();}};
  const rect=slot=>document.querySelector?.('#grid .cell[data-grid-slot="'+Number(slot)+'"]')?.getBoundingClientRect?.();
  const visible=slot=>window.ZERO_CASE_VISIBILITY?.isCurrentlyVisible?.(map,Number(slot))!==false;
  const point=(slot,v)=>{const r=rect(slot);return r&&v?{x:r.left+r.width/2-v.left,y:r.top+r.height/2-v.top,width:r.width,height:r.height}:null;};
  try{
    // 冷載入有限等待；圖片失敗不阻塞正式傷害與回合收尾。
    if(typeof window.Image==='function')await Promise.all(['assets/vfx/molotov/flight-v5.10.1.png','assets/vfx/molotov/impact-v5.10.1.png','assets/vfx/molotov/fire-v5.10.1.png'].map(path=>new Promise(resolve=>{const img=new window.Image();let done=false;const finish=()=>{if(done)return;done=true;img.onload=img.onerror=null;clearTimeout(timer);resolve();};const timer=setTimeout(finish,1200);img.onload=img.onerror=finish;img.src=path;if(img.complete&&img.naturalWidth>0)finish();})));
    if(!valid())return false;
    if(visible(from))window.ZERO_CASE_CAMERA?.focusSlot?.(from,'attack',false);
    window.ZERO_CASE_NOISE?.emit?.({slot:from,kind:'ignition',source:'enemy',actor:enemy,label:'點火聲'});const throwSound=window.ZERO_CASE_NOISE?.canPlayAction?.(from,4)!==false?playMolotovSound('throw',from):null;sounds.push(throwSound);if(throwSound?.started)await throwSound.started;
    // 確認混音1.1秒插入的呼嘯素材含約0.3秒低音量前導；離手對齊1.4秒可辨識起音。
    await new Promise(resolve=>setTimeout(resolve,1400));if(!valid())return false;
    const vp=document.getElementById('gridViewport'),vr=vp?.getBoundingClientRect?.();let layer=null,bottle=null;
    if(vr&&document.body&&rect(target)){
      layer=document.createElement('div');layer.className='molotovFlightLayer';Object.assign(layer.style,{position:'fixed',left:vr.left+'px',top:vr.top+'px',width:vr.width+'px',height:vr.height+'px',overflow:'hidden',pointerEvents:'none',zIndex:'999'});document.body.appendChild(layer);nodes.push(layer);
      bottle=document.createElement('div');bottle.className='molotovProjectile';Object.assign(bottle.style,{position:'absolute',transformOrigin:'50% 50%'});layer.appendChild(bottle);
    }
    // 已投出的物件以地圖／玩家生命為界，不再依施放者HP取消。每幀重取矩形避免運鏡與拖曳錯位。
    for(let frame=0;frame<=24&&valid();frame++){
      if(frame===12&&visible(target))window.ZERO_CASE_CAMERA?.focusArtillery?.(target,[target]);
      if(layer&&bottle){const v=vp.getBoundingClientRect(),a=point(from,v),b=point(target,v),t=frame/24;if(a&&b){const arc=Math.min(90,Math.max(30,Math.abs(b.x-a.x)*.25+Math.abs(b.y-a.y)*.2));const x=a.x+(b.x-a.x)*t,y=a.y+(b.y-a.y)*t-Math.sin(Math.PI*t)*arc;const angle=Math.atan2(b.y-a.y-Math.PI*arc*Math.cos(Math.PI*t),b.x-a.x)*180/Math.PI;Object.assign(layer.style,{left:v.left+'px',top:v.top+'px',width:v.width+'px',height:v.height+'px'});molotovSpriteFrame(bottle,'assets/vfx/molotov/flight-v5.10.1.png',Math.min(7,Math.floor(frame/3)));const sourceRC=window.gridRC?.(from),projectileSlot=sourceRC?window.gridSlot?.(Math.floor(sourceRC.r+.5+(y-a.y)/a.height),Math.floor(sourceRC.c+.5+(x-a.x)/a.width)):null;const projectileVisible=sourceRC?Number.isInteger(projectileSlot)&&visible(projectileSlot):visible(from)&&visible(target);const bottleSize=Math.max(16,Math.min(38,Math.round(Math.min(a.width,a.height)*.62)));Object.assign(bottle.style,{left:x+'px',top:y+'px',width:bottleSize+'px',height:bottleSize+'px',transform:'translate(-50%,-50%) rotate('+angle+'deg)',visibility:projectileVisible?'visible':'hidden'});}}
      await new Promise(resolve=>setTimeout(resolve,37.6));
    }
    if(!valid())return false;if(bottle)bottle.remove?.();if(visible(target))window.ZERO_CASE_CAMERA?.focusArtillery?.(target,[target]);
    const cell=document.querySelector?.('#grid .cell[data-grid-slot="'+Number(target)+'"]');let burst=null;
    if(cell&&visible(target)){burst=document.createElement('div');burst.className='molotovImpact';Object.assign(burst.style,{position:'absolute',pointerEvents:'none',zIndex:'6',overflow:'hidden'});(layer||cell).appendChild(burst);nodes.push(burst);}
    // 第三格已首次觸地：聲音實際啟動後才呈現碎裂，傷害保持第四格的一次正式結算。
    for(let frame=0;frame<8&&valid();frame++){if(frame===2){const impactSound=(window.ZERO_CASE_NOISE?.canPlayAction?.(target,10)!==false?playMolotovSound('impact',target):null);sounds.push(impactSound);if(impactSound?.started)await impactSound.started;if(!valid())return false;}if(burst){burst.style.visibility=visible(target)?'visible':'hidden';if(layer){const v=vp.getBoundingClientRect(),p=point(target,v);Object.assign(layer.style,{left:v.left+'px',top:v.top+'px',width:v.width+'px',height:v.height+'px'});if(p){const impactSize=Math.min(p.width,p.height)*.88;Object.assign(burst.style,{left:p.x-impactSize/2+'px',top:p.y-impactSize/2+'px',width:impactSize+'px',height:impactSize+'px'});}}else Object.assign(burst.style,{inset:'6%',width:'88%',height:'88%'});molotovSpriteFrame(burst,'assets/vfx/molotov/impact-v5.10.1.png',frame);}if(frame===3)impact();await new Promise(resolve=>setTimeout(resolve,70));}
    return committed;
  }finally{for(const node of nodes)node.remove?.();if(!valid())for(const sound of sounds)try{sound?.stop?.();}catch(_){} }
}

function playKeySound(){}
function playStepSound(gain=1,actor=null){try{if(actor&&window.ZERO_CASE_ENEMY_REGISTRY?.isInfected?.(actor)){window.ZERO_CASE_COMBAT_AUDIO_CUES?.step?.(actor,gain);return;}if(window.playLocalSfx)window.playLocalSfx('footstep',.55*gain)}catch(e){}}
function playGunSound(gain=1){try{if(window.playLocalSfx)window.playLocalSfx('berettaShot',.95*gain)}catch(e){}}
function playEnemyPistolReloadSound(gain=1){try{if(window.playLocalSfx)window.playLocalSfx('berettaLoad',.9*gain)}catch(e){}}
function playCombatTone(kind,volume){
  try{
    const C=window.AudioContext||window.webkitAudioContext;
    if(!C)return;
    window.__zeroCaseCombatAudioCtx=window.__zeroCaseCombatAudioCtx||new C();
    const ctx=window.__zeroCaseCombatAudioCtx;
    if(ctx.state==='suspended')ctx.resume().catch(()=>{});
    const now=ctx.currentTime;
    const gain=ctx.createGain();gain.connect(ctx.destination);
    gain.gain.setValueAtTime(0.0001,now);
    const osc=ctx.createOscillator();osc.connect(gain);
    const vol=Math.max(0.02,Math.min(0.22,Number(volume||0.12)));
    if(kind==='melee'){
      osc.type='sawtooth';osc.frequency.setValueAtTime(420,now);osc.frequency.exponentialRampToValueAtTime(155,now+0.13);
      gain.gain.exponentialRampToValueAtTime(vol,now+0.006);gain.gain.exponentialRampToValueAtTime(0.0001,now+0.15);osc.start(now);osc.stop(now+0.16);
    }else if(kind==='claw'){
      osc.type='sawtooth';osc.frequency.setValueAtTime(760,now);osc.frequency.exponentialRampToValueAtTime(235,now+0.17);
      gain.gain.exponentialRampToValueAtTime(vol,now+0.004);gain.gain.exponentialRampToValueAtTime(0.0001,now+0.19);osc.start(now);osc.stop(now+0.2);
    }else if(kind==='hit'){
      osc.type='triangle';osc.frequency.setValueAtTime(150,now);osc.frequency.exponentialRampToValueAtTime(65,now+0.12);
      gain.gain.exponentialRampToValueAtTime(vol,now+0.008);gain.gain.exponentialRampToValueAtTime(0.0001,now+0.14);osc.start(now);osc.stop(now+0.15);
    }else if(kind==='hurt'){
      osc.type='sawtooth';osc.frequency.setValueAtTime(115,now);osc.frequency.exponentialRampToValueAtTime(52,now+0.18);
      gain.gain.exponentialRampToValueAtTime(vol,now+0.01);gain.gain.exponentialRampToValueAtTime(0.0001,now+0.2);osc.start(now);osc.stop(now+0.21);
    }else{
      osc.type='sine';osc.frequency.setValueAtTime(70,now);osc.frequency.exponentialRampToValueAtTime(42,now+0.35);
      gain.gain.exponentialRampToValueAtTime(vol,now+0.02);gain.gain.exponentialRampToValueAtTime(0.0001,now+0.38);osc.start(now);osc.stop(now+0.4);
    }
  }catch(_){}
}
function playHitSound(){playCombatTone('hit',.10)}
function playPlayerHurtSound(){playCombatTone('hurt',.12)}
function playLowHpSound(){playCombatTone('low',.08)}
function playerMeleeSfxKey(){
  const w=String((S.equipment&&S.equipment.melee)||'空手');
  if(/趾虎|指虎|拳套/.test(w))return 'fist';
  if(/折刀|戰術刀|小刀|刀/.test(w))return 'knife';
  if(/伸縮棍|棍|消防斧|斧/.test(w))return 'knife';
  return 'fist';
}
function playPlayerMeleeSound(){try{if(window.playMeleeSfx)window.playMeleeSfx(playerMeleeSfxKey(),.95);}catch(_){}}
function isZombieFaction(e){
  return window.ZERO_CASE_ENEMY_REGISTRY.isInfected(e);
}
function playEnemyMeleeSound(e){try{if(window.playMeleeSfx)window.playMeleeSfx(isZombieFaction(e)?'claw':'knife',.95*(window.ZERO_CASE_NOISE?.actionVolume?.(Number(e.slot),8)??1));}catch(_){} }
function playClawSound(){
  // 殭屍／狂暴感染體只走專用 claw 音效；禁止落回 knife。
  try{
    const uri=window.__MELEE_SFX&&window.__MELEE_SFX.claw;
    if(!uri)return;
    window.__zeroCaseClawAudio=window.__zeroCaseClawAudio||new Audio(uri);
    const a=window.__zeroCaseClawAudio;a.pause();a.currentTime=0;a.volume=.82;
    const p=a.play();if(p&&p.catch)p.catch(()=>{});
  }catch(_){}
}
// v5.8.8 喪屍圖集播放：沿用既有 VFX owner，原始 PNG 位元組不變。
const ZERO_CASE_ZOMBIE_VFX = {
  "experiment":{"src":"assets/vfx/zombies/experiment.png","width":1448,"height":1086,"frameMs":60,"frames":[[0,0,376,351],[346,0,379,378],[678,3,422,400],[1087,7,361,401],[0,323,392,439],[357,357,389,420],[715,382,378,378],[1067,367,381,407],[0,736,404,350],[366,731,372,355],[709,738,411,348],[1099,761,349,325]],"masks":[[[0,0,346,5],[0,5,347,5],[0,10,348,5],[0,15,349,5],[0,20,348,13],[0,33,347,25],[0,58,346,52],[0,110,347,11],[0,121,348,11],[0,132,349,9],[0,141,350,7],[0,148,351,7],[0,155,352,4],[0,159,353,4],[0,163,354,4],[0,167,355,3],[0,170,356,4],[0,174,357,3],[0,177,358,2],[0,179,359,3],[0,182,360,2],[0,184,361,3],[0,187,362,2],[0,189,363,3],[0,192,364,2],[0,194,365,3],[0,197,366,2],[0,199,367,2],[0,201,368,3],[0,204,369,2],[0,206,370,2],[0,208,371,2],[0,210,372,3],[0,213,373,2],[0,215,374,2],[0,217,375,2],[0,219,376,4],[0,223,375,3],[0,226,374,3],[0,229,373,3],[0,232,372,3],[0,235,371,3],[0,238,370,3],[0,241,369,3],[0,244,368,3],[0,247,367,3],[0,250,366,4],[0,254,365,4],[0,258,364,4],[0,262,363,5],[0,267,362,5],[0,272,361,6],[0,278,360,7],[0,285,359,10],[0,295,358,11],[0,306,357,15],[0,321,356,1],[0,322,352,1],[0,323,349,1],[0,324,345,1],[0,325,341,1],[0,326,337,1],[0,327,334,1],[0,328,331,1],[0,329,328,1],[0,330,325,1],[0,331,322,1],[0,332,97,1],[99,332,221,1],[0,333,88,1],[100,333,217,1],[0,334,80,1],[102,334,212,1],[4,335,68,1],[104,335,207,1],[9,336,54,1],[106,336,203,1],[13,337,42,1],[107,337,200,1],[17,338,30,1],[109,338,196,1],[22,339,16,1],[111,339,191,1],[26,340,4,1],[113,340,187,1],[115,341,184,1],[116,342,181,1],[118,343,113,1],[236,343,59,1],[120,344,103,1],[251,344,42,1],[122,345,92,1],[258,345,33,1],[123,346,85,1],[264,346,25,1],[125,347,78,1],[269,347,19,1],[127,348,72,1],[272,348,14,1],[129,349,29,1],[189,349,5,1],[276,349,8,1],[131,350,4,1],[279,350,3,1]],[[0,0,338,1],[0,1,339,4],[1,5,338,1],[1,6,339,4],[2,10,338,5],[3,15,337,5],[2,20,338,13],[1,33,339,25],[0,58,340,12],[0,70,341,11],[0,81,342,7],[0,88,343,7],[0,95,344,7],[0,102,345,5],[0,107,346,3],[1,110,345,2],[1,112,346,5],[1,117,347,4],[2,121,347,3],[2,124,348,3],[2,127,349,4],[2,131,350,1],[3,132,349,1],[3,133,350,3],[3,136,351,3],[3,139,352,2],[4,141,352,2],[4,143,353,3],[4,146,354,2],[5,148,354,2],[5,150,355,2],[5,152,356,2],[5,154,357,1],[6,155,356,1],[6,156,357,2],[6,158,358,1],[7,159,357,1],[7,160,356,3],[8,163,355,1],[8,164,354,3],[9,167,353,3],[10,170,352,3],[10,173,351,1],[11,174,350,3],[12,177,349,2],[13,179,348,3],[14,182,347,2],[15,184,346,3],[16,187,345,2],[17,189,344,3],[18,192,343,2],[19,194,342,3],[20,197,342,2],[21,199,341,2],[22,201,340,1],[22,202,341,2],[23,204,340,2],[24,206,339,1],[24,207,340,1],[25,208,339,2],[26,210,338,2],[26,212,339,1],[27,213,338,2],[28,215,337,1],[28,216,338,1],[29,217,337,2],[30,219,336,1],[30,220,337,3],[29,223,339,3],[28,226,341,3],[27,229,343,3],[26,232,345,3],[25,235,347,3],[24,238,349,3],[23,241,351,2],[23,243,352,1],[22,244,353,2],[22,246,354,1],[21,247,355,1],[21,248,356,2],[20,250,358,2],[20,252,359,2],[19,254,360,2],[19,256,359,2],[18,258,359,2],[18,260,358,2],[17,262,359,1],[17,263,358,1],[17,264,357,1],[17,265,356,1],[17,266,355,1],[16,267,355,1],[16,268,354,1],[16,269,353,1],[16,270,352,1],[16,271,351,1],[15,272,351,1],[15,273,350,1],[15,274,349,2],[15,276,348,1],[15,277,347,1],[14,278,347,1],[14,279,346,2],[14,281,345,1],[14,282,344,2],[14,284,343,1],[13,285,343,2],[13,287,342,1],[13,288,341,2],[13,290,340,2],[13,292,339,2],[13,294,338,1],[12,295,338,2],[12,297,337,2],[12,299,336,2],[12,301,335,2],[12,303,334,2],[12,305,333,1],[11,306,334,2],[11,308,333,2],[11,310,332,3],[11,313,331,3],[11,316,330,3],[11,319,329,3],[12,322,327,1],[13,323,326,1],[14,324,325,1],[15,325,323,1],[16,326,322,1],[17,327,321,1],[18,328,319,1],[19,329,318,1],[20,330,317,1],[21,331,315,1],[22,332,314,1],[23,333,313,1],[24,334,312,1],[25,335,310,1],[26,336,309,1],[27,337,308,1],[28,338,307,1],[29,339,305,1],[30,340,304,1],[31,341,303,1],[32,342,302,1],[33,343,301,1],[34,344,299,1],[35,345,298,1],[36,346,297,2],[37,348,296,1],[38,349,295,1],[39,350,293,1],[40,351,292,2],[41,353,291,2],[42,355,290,2],[43,357,253,1],[326,357,6,1],[43,358,244,1],[44,359,234,1],[44,360,225,1],[45,361,198,1],[253,361,12,1],[45,362,193,1],[46,363,187,1],[46,364,183,1],[47,365,179,1],[47,366,177,1],[48,367,167,1],[50,368,157,1],[54,369,145,1],[57,370,136,1],[61,371,129,1],[65,372,121,1],[69,373,114,1],[73,374,107,1],[77,375,99,1],[81,376,77,1],[165,376,5,1],[85,377,23,1],[143,377,11,1]],[[7,0,395,1],[7,1,396,2],[8,3,395,2],[8,5,396,5],[8,10,397,5],[8,15,398,4],[8,19,399,5],[8,24,400,5],[8,29,401,4],[8,33,402,5],[8,38,403,5],[8,43,404,4],[8,47,405,5],[8,52,406,5],[8,57,407,4],[8,61,408,5],[8,66,409,1],[9,67,408,5],[9,72,407,6],[10,78,406,1],[10,79,405,6],[11,85,404,2],[11,87,403,5],[12,92,402,3],[12,95,401,4],[13,99,400,4],[13,103,399,1],[14,104,398,5],[15,109,397,2],[15,111,398,3],[16,114,397,4],[17,118,396,2],[17,120,397,1],[18,121,396,3],[19,124,395,4],[20,128,395,2],[21,130,394,3],[22,133,393,1],[22,134,394,2],[23,136,393,2],[24,138,392,1],[24,139,393,1],[25,140,392,3],[26,143,391,2],[27,145,389,2],[28,147,388,2],[29,149,387,2],[30,151,386,2],[31,153,385,1],[31,154,384,1],[32,155,383,2],[31,157,384,4],[30,161,385,5],[30,166,386,4],[29,170,387,7],[29,177,388,7],[29,184,389,2],[29,186,390,3],[29,189,391,5],[30,194,390,5],[31,199,389,5],[32,204,388,5],[33,209,387,4],[34,213,386,4],[35,217,385,3],[36,220,384,3],[37,223,383,3],[38,226,382,3],[39,229,381,3],[40,232,381,3],[41,235,380,3],[42,238,379,2],[43,240,378,3],[44,243,377,2],[45,245,376,2],[46,247,375,1],[46,248,374,1],[47,249,373,4],[46,253,373,2],[45,255,374,2],[44,257,375,1],[44,258,374,2],[43,260,375,1],[42,261,376,1],[41,262,377,1],[40,263,377,1],[39,264,378,1],[38,265,379,1],[37,266,380,1],[36,267,381,1],[35,268,382,1],[34,269,382,1],[33,270,383,1],[32,271,384,2],[31,273,385,1],[30,274,386,1],[29,275,387,1],[28,276,388,2],[27,278,389,1],[26,279,390,2],[25,281,391,1],[24,282,392,2],[23,284,393,1],[22,285,394,1],[22,286,395,1],[21,287,396,2],[20,289,397,2],[19,291,399,1],[18,292,400,2],[17,294,401,1],[17,295,402,1],[16,296,403,2],[15,298,404,1],[15,299,405,1],[14,300,406,2],[13,302,407,1],[13,303,408,2],[12,305,409,2],[11,307,410,1],[11,308,411,2],[10,310,411,3],[9,313,411,3],[8,316,412,1],[8,317,411,2],[7,319,412,1],[7,320,411,2],[6,322,412,2],[6,324,411,1],[5,325,412,3],[4,328,412,4],[3,332,413,1],[3,333,412,3],[2,336,413,1],[2,337,412,4],[1,341,413,1],[1,342,412,4],[1,346,411,1],[0,347,412,4],[0,351,411,4],[0,355,410,1],[1,356,409,1],[2,357,408,2],[3,359,407,1],[4,360,405,1],[6,361,403,1],[7,362,402,1],[8,363,401,1],[10,364,398,1],[11,365,397,1],[12,366,396,1],[14,367,394,1],[15,368,393,1],[17,369,389,1],[18,370,386,1],[20,371,382,1],[21,372,379,1],[22,373,376,1],[24,374,372,1],[25,375,370,1],[27,376,366,1],[28,377,364,1],[30,378,361,1],[31,379,357,1],[32,380,350,1],[34,381,343,1],[35,382,337,1],[37,383,193,1],[233,383,133,1],[38,384,187,1],[241,384,120,1],[40,385,181,1],[244,385,112,1],[41,386,74,1],[132,386,85,1],[247,386,103,1],[43,387,70,1],[144,387,34,1],[187,387,27,1],[250,387,68,1],[44,388,67,1],[154,388,14,1],[196,388,14,1],[261,388,53,1],[45,389,64,1],[203,389,4,1],[266,389,44,1],[47,390,60,1],[272,390,34,1],[47,391,57,1],[277,391,26,1],[48,392,54,1],[281,392,1,1],[49,393,51,1],[50,394,48,1],[52,395,44,1],[53,396,41,1],[54,397,37,1],[56,398,33,1],[57,399,25,1]],[[0,0,361,29],[1,29,360,5],[2,34,359,5],[3,39,358,4],[4,43,357,5],[5,48,356,5],[6,53,355,4],[7,57,354,5],[8,62,353,6],[7,68,354,7],[6,75,355,8],[5,83,356,8],[4,91,357,8],[3,99,358,8],[4,107,357,9],[5,116,356,8],[6,124,355,6],[7,130,354,5],[8,135,353,6],[7,141,354,9],[6,150,355,12],[7,162,354,11],[8,173,353,7],[9,180,352,2],[10,182,351,3],[11,185,350,43],[12,228,349,16],[11,244,350,5],[10,249,351,5],[9,254,352,5],[8,259,353,6],[7,265,354,17],[8,282,353,5],[9,287,352,4],[10,291,351,4],[11,295,350,4],[12,299,349,5],[13,304,348,2],[12,306,349,3],[11,309,350,4],[10,313,351,3],[9,316,352,4],[8,320,353,4],[7,324,354,5],[6,329,355,4],[5,333,356,5],[4,338,357,4],[3,342,358,5],[2,347,359,4],[1,351,360,5],[0,356,361,4],[0,360,180,1],[190,360,171,1],[0,361,178,1],[203,361,158,1],[0,362,177,1],[209,362,152,1],[0,363,175,1],[210,363,151,1],[0,364,174,1],[212,364,149,1],[0,365,172,1],[213,365,148,1],[3,366,168,1],[215,366,146,1],[5,367,164,1],[217,367,144,1],[8,368,93,1],[107,368,61,1],[218,368,143,1],[10,369,85,1],[109,369,57,1],[220,369,141,1],[13,370,75,1],[111,370,54,1],[222,370,139,1],[15,371,67,1],[114,371,49,1],[224,371,137,1],[21,372,54,1],[116,372,46,1],[226,372,29,1],[258,372,103,1],[41,373,27,1],[118,373,42,1],[260,373,101,1],[61,374,1,1],[120,374,38,1],[263,374,98,1],[125,375,31,1],[265,375,96,1],[133,376,21,1],[268,376,93,1],[140,377,13,1],[270,377,91,1],[150,378,1,1],[273,378,88,1],[274,379,87,1],[275,380,86,1],[276,381,85,1],[277,382,84,1],[279,383,82,1],[282,384,79,1],[286,385,75,1],[289,386,72,1],[292,387,69,1],[295,388,66,1],[299,389,62,1],[302,390,59,1],[306,391,55,1],[310,392,51,1],[314,393,47,1],[317,394,44,1],[321,395,40,1],[325,396,36,1],[329,397,32,1],[333,398,28,1],[336,399,25,1],[340,400,21,1]],[[349,0,10,1],[345,1,15,1],[341,2,20,1],[337,3,25,1],[334,4,29,1],[331,5,33,1],[328,6,37,1],[325,7,41,1],[322,8,45,1],[97,9,2,1],[320,9,48,1],[88,10,12,1],[317,10,52,1],[80,11,22,1],[314,11,56,1],[0,12,4,1],[72,12,32,1],[311,12,60,1],[0,13,9,1],[63,13,43,1],[309,13,63,1],[0,14,13,1],[55,14,52,1],[307,14,66,1],[0,15,17,1],[47,15,62,1],[305,15,69,1],[0,16,22,1],[38,16,73,1],[302,16,73,1],[0,17,26,1],[30,17,83,1],[300,17,76,1],[0,18,115,1],[299,18,78,1],[0,19,116,1],[297,19,81,1],[0,20,118,1],[231,20,5,1],[295,20,84,1],[0,21,120,1],[223,21,28,1],[293,21,87,1],[0,22,122,1],[214,22,44,1],[291,22,90,1],[0,23,123,1],[208,23,56,1],[289,23,93,1],[0,24,125,1],[203,24,66,1],[288,24,94,1],[0,25,127,1],[199,25,73,1],[286,25,97,1],[0,26,129,1],[158,26,31,1],[194,26,82,1],[284,26,100,1],[0,27,131,1],[135,27,144,1],[282,27,103,1],[0,28,386,2],[0,30,387,2],[0,32,388,2],[0,34,389,2],[0,36,390,2],[0,38,391,2],[0,40,392,15],[0,55,391,4],[0,59,390,3],[0,62,389,4],[0,66,388,3],[0,69,387,4],[0,73,386,3],[0,76,385,4],[0,80,384,3],[0,83,383,3],[0,86,382,4],[0,90,381,3],[0,93,380,3],[0,96,379,3],[0,99,378,1],[0,100,377,1],[0,101,376,1],[0,102,375,1],[0,103,374,16],[0,119,373,16],[0,135,372,10],[0,145,371,8],[0,153,370,8],[0,161,369,5],[0,166,368,4],[0,170,367,1],[0,171,366,1],[0,172,365,1],[0,173,364,1],[0,174,363,1],[0,175,362,1],[0,176,361,1],[0,177,360,1],[0,178,359,2],[0,180,358,1],[0,181,357,4],[0,185,358,2],[0,187,359,2],[0,189,360,1],[0,190,361,2],[0,192,362,2],[0,194,363,2],[0,196,364,1],[0,197,365,2],[0,199,366,2],[0,201,367,1],[0,202,368,2],[0,204,369,1],[0,205,370,2],[0,207,371,1],[0,208,372,2],[0,210,373,2],[0,212,374,1],[0,213,375,21],[0,234,374,3],[0,237,373,3],[0,240,372,1],[0,241,371,3],[0,244,370,2],[0,246,369,3],[0,249,368,1],[0,250,367,2],[0,252,366,1],[0,253,365,2],[0,255,364,1],[0,256,363,1],[0,257,362,2],[0,259,361,2],[0,261,360,5],[0,266,359,5],[0,271,358,12],[0,283,359,1],[0,284,360,2],[0,286,361,1],[0,287,362,1],[0,288,363,1],[0,289,364,1],[0,290,365,1],[0,291,366,1],[0,292,367,1],[0,293,368,4],[0,297,367,11],[0,308,366,8],[0,316,367,1],[0,317,368,2],[0,319,369,2],[0,321,370,1],[0,322,371,2],[0,324,372,1],[0,325,373,1],[0,326,374,1],[0,327,375,2],[0,329,376,2],[0,331,377,1],[0,332,378,2],[0,334,379,2],[0,336,380,2],[0,338,381,2],[0,340,382,2],[0,342,383,2],[0,344,384,2],[0,346,383,2],[0,348,382,3],[0,351,381,2],[0,353,380,2],[0,355,379,1],[0,356,378,2],[0,358,377,2],[0,360,376,2],[0,362,375,2],[0,364,374,2],[0,366,373,2],[0,368,372,2],[0,370,371,1],[0,371,370,2],[0,373,369,2],[0,375,368,2],[0,377,367,2],[0,379,366,1],[0,380,365,1],[0,381,366,3],[0,384,367,4],[0,388,368,3],[0,391,369,3],[0,394,370,4],[0,398,371,3],[0,401,372,3],[0,404,373,4],[0,408,374,3],[0,411,375,2],[0,413,232,1],[237,413,138,1],[0,414,230,1],[240,414,136,1],[0,415,155,1],[157,415,72,1],[243,415,133,1],[0,416,136,1],[160,416,67,1],[246,416,130,1],[0,417,77,1],[101,417,14,1],[164,417,62,1],[248,417,128,1],[0,418,74,1],[167,418,57,1],[253,418,124,1],[0,419,72,1],[170,419,53,1],[262,419,115,1],[0,420,69,1],[173,420,48,1],[270,420,107,1],[0,421,67,1],[176,421,44,1],[276,421,102,1],[0,422,64,1],[180,422,38,1],[281,422,97,1],[0,423,62,1],[183,423,34,1],[287,423,7,1],[298,423,80,1],[0,424,59,1],[186,424,30,1],[300,424,79,1],[0,425,57,1],[190,425,24,1],[303,425,76,1],[0,426,54,1],[194,426,19,1],[305,426,74,1],[0,427,52,1],[197,427,14,1],[308,427,71,1],[0,428,49,1],[200,428,8,1],[310,428,70,1],[0,429,47,1],[313,429,67,1],[0,430,44,1],[315,430,65,1],[0,431,31,1],[317,431,64,1],[0,432,1,1],[320,432,61,1],[322,433,59,1],[325,434,57,1],[327,435,54,1],[330,436,50,1],[332,437,48,1],[336,438,29,1]],[[285,0,30,1],[276,1,45,1],[267,2,55,1],[258,3,65,1],[232,4,10,1],[254,4,69,1],[227,5,97,1],[222,6,103,1],[218,7,109,1],[215,8,113,1],[213,9,116,1],[204,10,127,1],[37,11,2,1],[196,11,136,1],[37,12,6,1],[188,12,145,1],[37,13,9,1],[182,13,153,1],[36,14,14,1],[179,14,157,1],[36,15,18,1],[175,15,163,1],[36,16,22,1],[172,16,167,1],[35,17,27,1],[169,17,172,1],[35,18,31,1],[165,18,177,1],[35,19,35,1],[147,19,7,1],[159,19,184,1],[35,20,39,1],[97,20,35,1],[143,20,202,1],[34,21,312,1],[34,22,314,1],[34,23,315,1],[34,24,317,1],[33,25,319,1],[33,26,320,1],[33,27,322,1],[32,28,324,1],[32,29,326,1],[32,30,327,1],[32,31,329,1],[31,32,331,1],[31,33,333,1],[31,34,334,1],[30,35,336,1],[30,36,338,2],[30,38,339,1],[29,39,341,1],[29,40,342,1],[29,41,344,1],[28,42,346,1],[28,43,347,1],[28,44,349,1],[28,45,350,1],[27,46,352,3],[26,49,353,3],[25,52,354,2],[25,54,353,2],[24,56,354,3],[23,59,355,3],[22,62,356,3],[21,65,357,1],[20,66,358,1],[19,67,359,1],[18,68,360,1],[17,69,361,11],[17,80,360,5],[16,85,361,1],[16,86,360,3],[16,89,359,3],[16,92,358,3],[16,95,357,3],[16,98,356,3],[15,101,356,3],[15,104,355,3],[15,107,354,2],[15,109,353,2],[14,111,354,1],[14,112,353,3],[14,115,352,2],[14,117,351,2],[13,119,352,1],[13,120,351,3],[13,123,350,2],[13,125,349,2],[12,127,350,1],[12,128,349,2],[12,130,348,2],[11,132,349,1],[11,133,348,2],[11,135,347,1],[10,136,348,1],[9,137,349,1],[8,138,350,1],[7,139,351,1],[6,140,352,1],[5,141,353,1],[4,142,355,1],[3,143,356,1],[2,144,357,2],[1,146,358,1],[0,147,359,4],[1,151,358,1],[1,152,359,1],[2,153,358,2],[3,155,357,1],[4,156,356,2],[5,158,355,2],[6,160,355,2],[7,162,354,1],[8,163,353,2],[9,165,352,1],[9,166,353,1],[10,167,352,1],[11,168,351,2],[12,170,350,1],[13,171,349,2],[14,173,349,1],[15,174,348,2],[16,176,347,2],[17,178,346,1],[18,179,345,1],[18,180,346,1],[18,181,347,2],[18,183,348,5],[18,188,347,6],[18,194,346,5],[18,199,345,1],[17,200,346,3],[16,203,347,1],[16,204,348,1],[16,205,349,1],[15,206,350,1],[14,207,352,1],[14,208,353,2],[13,210,355,1],[13,211,356,1],[12,212,358,1],[12,213,360,2],[11,215,362,1],[10,216,364,2],[9,218,366,1],[8,219,367,1],[8,220,368,1],[7,221,370,1],[6,222,371,1],[5,223,372,1],[5,224,373,1],[4,225,374,1],[4,226,375,1],[3,227,376,5],[2,232,377,5],[1,237,377,4],[1,241,376,3],[1,244,375,1],[1,245,374,1],[1,246,373,2],[1,248,372,1],[2,249,370,1],[3,250,368,1],[3,251,367,1],[4,252,365,1],[5,253,363,1],[6,254,361,1],[7,255,359,1],[8,256,358,1],[9,257,356,1],[10,258,355,1],[11,259,354,1],[11,260,353,3],[10,263,354,1],[10,264,353,4],[10,268,352,3],[10,271,353,1],[10,272,354,1],[10,273,355,1],[9,274,356,1],[9,275,357,1],[9,276,358,1],[9,277,359,2],[9,279,360,3],[10,282,359,1],[11,283,358,1],[11,284,359,1],[12,285,358,2],[13,287,358,1],[14,288,357,2],[15,290,356,1],[16,291,355,1],[17,292,355,1],[18,293,354,2],[19,295,353,2],[20,297,352,1],[21,298,351,2],[22,300,351,2],[23,302,350,2],[24,304,349,2],[25,306,348,2],[26,308,348,2],[27,310,347,2],[26,312,348,2],[25,314,349,3],[24,317,350,2],[23,319,352,2],[22,321,353,1],[21,322,354,2],[20,324,355,2],[19,326,356,2],[18,328,358,1],[18,329,359,1],[17,330,361,1],[17,331,362,1],[16,332,365,1],[16,333,366,1],[15,334,367,1],[15,335,368,1],[14,336,369,1],[13,337,370,2],[12,339,371,1],[12,340,372,1],[11,341,373,2],[10,343,374,2],[9,345,375,1],[8,346,377,1],[9,347,376,3],[10,350,375,2],[10,352,376,2],[11,354,375,3],[12,357,375,3],[13,360,374,4],[14,364,374,3],[15,367,373,3],[16,370,372,1],[16,371,373,3],[17,374,181,1],[202,374,187,1],[17,375,177,1],[203,375,186,1],[17,376,174,1],[205,376,184,1],[18,377,171,1],[206,377,183,1],[18,378,168,1],[207,378,182,1],[18,379,112,1],[136,379,47,1],[208,379,181,1],[19,380,106,1],[137,380,43,1],[210,380,179,1],[19,381,100,1],[139,381,38,1],[211,381,178,1],[19,382,96,1],[141,382,33,1],[212,382,177,1],[19,383,91,1],[142,383,29,1],[214,383,175,1],[20,384,85,1],[144,384,24,1],[215,384,174,1],[20,385,80,1],[145,385,20,1],[216,385,38,1],[256,385,133,1],[20,386,37,1],[64,386,31,1],[147,386,14,1],[217,386,32,1],[259,386,130,1],[21,387,34,1],[78,387,13,1],[148,387,10,1],[219,387,25,1],[261,387,128,1],[21,388,32,1],[150,388,4,1],[220,388,17,1],[264,388,125,1],[21,389,29,1],[221,389,9,1],[266,389,123,1],[22,390,26,1],[269,390,120,1],[22,391,24,1],[271,391,118,1],[22,392,22,1],[274,392,115,1],[22,393,19,1],[277,393,112,1],[23,394,16,1],[279,394,110,1],[23,395,14,1],[311,395,78,1],[23,396,11,1],[312,396,77,1],[24,397,8,1],[313,397,76,1],[24,398,6,1],[314,398,75,1],[24,399,3,1],[316,399,73,1],[317,400,72,1],[318,401,71,1],[319,402,70,1],[320,403,69,1],[321,404,68,1],[323,405,65,1],[324,406,63,1],[325,407,60,1],[326,408,58,1],[327,409,56,1],[328,410,53,1],[329,411,51,1],[331,412,47,1],[332,413,45,1],[333,414,42,1],[336,415,37,1],[339,416,33,1],[342,417,28,1],[345,418,23,1],[348,419,18,1]],[[351,0,2,1],[345,1,8,1],[340,2,13,1],[335,3,18,1],[193,4,3,1],[329,4,24,1],[188,5,16,1],[324,5,29,1],[184,6,23,1],[319,6,34,1],[78,7,17,1],[180,7,30,1],[313,7,40,1],[76,8,31,1],[141,8,9,1],[177,8,36,1],[281,8,72,1],[74,9,43,1],[131,9,28,1],[173,9,51,1],[277,9,76,1],[72,10,94,1],[170,10,59,1],[273,10,80,1],[70,11,165,1],[269,11,84,1],[67,12,173,1],[266,12,87,1],[65,13,179,1],[245,13,108,1],[63,14,290,1],[61,15,292,1],[59,16,294,1],[57,17,296,1],[54,18,299,1],[52,19,301,1],[45,20,308,1],[21,21,332,8],[20,29,333,26],[19,55,334,6],[18,61,335,3],[17,64,336,3],[16,67,337,3],[15,70,338,3],[14,73,339,3],[13,76,340,1],[13,77,339,2],[12,79,340,3],[11,82,341,2],[10,84,342,3],[9,87,343,3],[8,90,344,2],[7,92,345,3],[6,95,347,3],[5,98,349,2],[4,100,350,2],[4,102,351,1],[3,103,352,2],[2,105,353,1],[2,106,354,2],[1,108,355,2],[0,110,357,6],[0,116,358,1],[1,117,357,5],[1,122,358,5],[2,127,357,1],[2,128,358,7],[3,135,357,1],[3,136,358,5],[4,141,357,5],[4,146,358,1],[4,147,359,1],[5,148,358,1],[5,149,359,6],[6,155,358,1],[7,156,357,2],[8,158,356,5],[7,163,357,2],[7,165,356,4],[6,169,357,5],[5,174,358,5],[6,179,357,1],[7,180,356,2],[8,182,355,1],[9,183,354,2],[10,185,353,1],[11,186,352,1],[12,187,351,1],[14,188,349,1],[14,189,351,1],[15,190,351,1],[16,191,352,1],[16,192,353,1],[17,193,353,2],[18,195,352,1],[19,196,352,2],[19,198,353,1],[20,199,352,1],[20,200,353,1],[21,201,352,1],[21,202,353,2],[21,204,354,2],[21,206,355,6],[20,212,357,2],[20,214,356,1],[20,215,355,1],[19,216,355,1],[19,217,354,1],[19,218,353,1],[18,219,353,1],[17,220,353,1],[16,221,353,2],[15,223,353,1],[14,224,353,1],[13,225,353,1],[12,226,353,1],[11,227,353,1],[10,228,353,1],[9,229,353,1],[8,230,353,2],[7,232,354,3],[6,235,355,4],[5,239,356,2],[5,241,355,2],[4,243,356,3],[5,246,355,1],[6,247,354,1],[7,248,352,2],[8,250,351,1],[9,251,349,1],[10,252,348,2],[11,254,346,4],[11,258,345,1],[12,259,344,2],[12,261,343,1],[13,262,342,2],[13,264,343,2],[13,266,344,1],[14,267,343,1],[14,268,344,3],[14,271,345,2],[14,273,346,2],[15,275,346,2],[15,277,347,6],[16,283,346,11],[17,294,345,9],[18,303,344,1],[19,304,343,1],[20,305,342,1],[21,306,341,1],[23,307,339,1],[24,308,338,2],[25,310,337,2],[25,312,338,3],[26,315,337,1],[26,316,338,3],[26,319,339,2],[27,321,338,1],[27,322,339,4],[27,326,340,1],[28,327,339,2],[28,329,340,3],[29,332,340,3],[29,335,341,3],[29,338,342,1],[30,339,341,3],[30,342,342,3],[30,345,343,1],[31,346,342,2],[31,348,343,2],[31,350,344,2],[31,352,345,2],[32,354,345,2],[32,356,186,1],[221,356,157,1],[32,357,69,1],[108,357,103,1],[222,357,156,1],[32,358,66,1],[111,358,61,1],[183,358,21,1],[224,358,154,1],[32,359,63,1],[114,359,56,1],[192,359,4,1],[226,359,149,1],[32,360,62,1],[117,360,51,1],[228,360,144,1],[32,361,60,1],[119,361,46,1],[229,361,139,1],[33,362,57,1],[122,362,41,1],[231,362,133,1],[33,363,55,1],[125,363,36,1],[233,363,128,1],[33,364,53,1],[128,364,32,1],[235,364,122,1],[33,365,51,1],[131,365,27,1],[236,365,118,1],[33,366,49,1],[134,366,23,1],[238,366,112,1],[33,367,47,1],[137,367,18,1],[240,367,106,1],[33,368,45,1],[140,368,13,1],[242,368,10,1],[255,368,36,1],[302,368,41,1],[33,369,43,1],[143,369,4,1],[243,369,5,1],[305,369,34,1],[33,370,41,1],[308,370,28,1],[34,371,39,1],[311,371,21,1],[34,372,37,1],[314,372,14,1],[34,373,35,1],[318,373,6,1],[34,374,33,1],[34,375,31,1],[34,376,30,1],[34,377,28,1]],[[200,0,10,1],[198,1,25,1],[197,2,32,1],[195,3,35,1],[194,4,38,1],[17,5,3,1],[192,5,41,1],[15,6,8,1],[191,6,44,1],[13,7,12,1],[189,7,48,1],[11,8,17,1],[121,8,6,1],[188,8,50,1],[9,9,21,1],[115,9,14,1],[186,9,54,1],[7,10,26,1],[108,10,23,1],[185,10,57,1],[6,11,29,1],[102,11,32,1],[183,11,61,1],[4,12,37,1],[95,12,41,1],[182,12,64,1],[275,12,3,1],[3,13,58,1],[88,13,50,1],[180,13,100,1],[2,14,79,1],[82,14,58,1],[178,14,105,1],[1,15,144,1],[176,15,109,1],[1,16,152,1],[174,16,114,1],[1,17,159,1],[173,17,117,1],[1,18,169,1],[171,18,122,1],[1,19,293,1],[1,20,294,1],[1,21,295,1],[1,22,296,1],[1,23,298,1],[1,24,301,1],[1,25,305,1],[1,26,308,1],[1,27,311,1],[1,28,314,1],[1,29,318,1],[1,30,321,1],[1,31,325,1],[1,32,329,1],[1,33,333,1],[1,34,336,1],[1,35,340,1],[1,36,344,1],[1,37,348,1],[1,38,352,1],[1,39,355,1],[1,40,359,1],[1,41,363,1],[1,42,367,1],[1,43,371,1],[1,44,376,1],[1,45,380,47],[0,92,381,18],[1,110,380,3],[2,113,379,4],[3,117,378,4],[4,121,377,4],[5,125,376,6],[6,131,375,6],[7,137,374,6],[8,143,373,8],[9,151,372,10],[10,161,371,1],[11,162,370,2],[12,164,369,16],[11,180,370,24],[13,204,368,1],[14,205,367,1],[16,206,365,1],[17,207,364,1],[18,208,363,3],[19,211,362,2],[20,213,361,2],[21,215,360,2],[22,217,359,2],[23,219,358,2],[24,221,357,6],[25,227,356,2],[24,229,357,1],[23,230,358,1],[22,231,359,1],[21,232,360,1],[20,233,361,1],[19,234,362,1],[18,235,363,1],[17,236,364,2],[16,238,365,1],[15,239,366,1],[14,240,367,1],[13,241,368,1],[12,242,369,1],[11,243,370,1],[10,244,371,1],[9,245,372,11],[8,256,373,7],[7,263,374,3],[6,266,375,3],[5,269,376,4],[4,273,377,3],[3,276,378,3],[4,279,377,2],[5,281,376,2],[6,283,375,3],[7,286,374,2],[8,288,373,2],[9,290,372,2],[10,292,371,35],[11,327,370,4],[12,331,369,3],[13,334,368,3],[14,337,367,4],[15,341,366,3],[16,344,365,3],[17,347,364,3],[18,350,363,3],[19,353,362,4],[20,357,361,3],[21,360,360,3],[22,363,359,2],[23,365,358,2],[24,367,357,2],[25,369,356,2],[26,371,355,2],[27,373,354,1],[28,374,353,1],[30,375,351,1],[32,376,349,1],[33,377,348,1],[35,378,346,1],[36,379,345,1],[38,380,343,1],[39,381,342,1],[40,382,341,1],[41,383,340,1],[43,384,338,1],[44,385,337,1],[45,386,336,1],[46,387,335,1],[47,388,334,1],[48,389,333,1],[50,390,331,1],[51,391,330,1],[52,392,329,1],[53,393,4,1],[60,393,135,1],[200,393,54,1],[256,393,125,1],[68,394,123,1],[213,394,28,1],[265,394,116,1],[76,395,103,1],[267,395,114,1],[84,396,83,1],[268,396,113,1],[91,397,65,1],[269,397,112,1],[98,398,52,1],[271,398,110,1],[105,399,43,1],[272,399,109,1],[112,400,35,1],[273,400,108,1],[119,401,26,1],[279,401,102,1],[128,402,15,1],[285,402,12,1],[345,402,36,1],[136,403,5,1],[353,403,28,1],[362,404,19,1],[371,405,10,1],[378,406,3,1]],[[232,0,5,1],[230,1,10,1],[155,2,2,1],[229,2,14,1],[136,3,24,1],[227,3,19,1],[77,4,24,1],[115,4,49,1],[226,4,22,1],[74,5,93,1],[224,5,29,1],[72,6,98,1],[223,6,39,1],[69,7,104,1],[221,7,49,1],[67,8,109,1],[220,8,56,1],[64,9,116,1],[218,9,63,1],[62,10,121,1],[217,10,70,1],[294,10,4,1],[59,11,127,1],[216,11,84,1],[57,12,133,1],[214,12,89,1],[54,13,140,1],[213,13,92,1],[52,14,145,1],[211,14,97,1],[49,15,151,1],[208,15,102,1],[47,16,266,1],[44,17,271,1],[31,18,286,1],[1,19,319,1],[0,20,322,1],[0,21,325,1],[0,22,327,1],[0,23,330,1],[0,24,332,1],[0,25,336,1],[365,25,15,1],[0,26,342,1],[348,26,32,1],[0,27,380,1],[0,28,381,5],[0,33,382,5],[0,38,383,5],[0,43,384,4],[0,47,385,3],[0,50,386,2],[0,52,387,3],[0,55,388,2],[0,57,389,3],[0,60,390,1],[0,61,389,3],[0,64,388,2],[0,66,387,2],[0,68,386,2],[0,70,385,2],[0,72,384,2],[0,74,383,2],[0,76,382,2],[0,78,381,2],[0,80,380,2],[0,82,379,2],[0,84,378,2],[0,86,377,2],[0,88,376,2],[0,90,375,2],[0,92,374,2],[0,94,373,2],[0,96,372,3],[0,99,371,7],[0,106,370,6],[0,112,369,4],[0,116,368,5],[0,121,367,1],[0,122,368,2],[0,124,369,2],[0,126,370,2],[0,128,371,1],[0,129,372,2],[0,131,373,2],[0,133,374,2],[0,135,375,2],[0,137,376,2],[0,139,377,1],[0,140,378,1],[0,141,379,2],[0,143,380,5],[0,148,379,4],[0,152,378,5],[0,157,377,4],[0,161,376,2],[0,163,375,1],[0,164,373,1],[0,165,371,1],[0,166,369,1],[0,167,367,1],[0,168,366,7],[0,175,367,2],[0,177,369,1],[0,178,370,1],[0,179,371,1],[0,180,373,1],[0,181,375,1],[0,182,376,2],[0,184,377,1],[0,185,378,1],[0,186,379,1],[0,187,380,1],[0,188,381,1],[0,189,382,1],[0,190,383,1],[0,191,384,2],[0,193,385,2],[0,195,384,2],[0,197,383,2],[0,199,382,2],[0,201,383,7],[0,208,384,4],[0,212,385,5],[0,217,386,4],[0,221,387,3],[0,224,388,2],[0,226,389,2],[0,228,390,1],[0,229,391,2],[0,231,392,2],[0,233,393,4],[0,237,392,2],[0,239,391,3],[0,242,390,3],[0,245,389,3],[0,248,388,3],[0,251,387,2],[0,253,386,3],[0,256,385,7],[0,263,386,8],[0,271,387,6],[0,277,388,5],[0,282,389,5],[0,287,390,4],[0,291,391,4],[0,295,392,4],[0,299,393,5],[0,304,394,5],[0,309,395,4],[0,313,396,5],[0,318,397,4],[0,322,398,4],[0,326,399,4],[0,330,400,4],[0,334,401,4],[0,338,402,4],[0,342,403,4],[0,346,404,4]],[[189,0,4,1],[185,1,9,1],[182,2,14,1],[180,3,17,1],[177,4,21,1],[121,5,6,1],[174,5,25,1],[116,6,12,1],[171,6,30,1],[110,7,20,1],[168,7,34,1],[106,8,26,1],[165,8,38,1],[101,9,32,1],[162,9,43,1],[96,10,39,1],[159,10,47,1],[91,11,45,1],[156,11,51,1],[245,11,2,1],[48,12,7,1],[86,12,52,1],[152,12,56,1],[240,12,10,1],[46,13,23,1],[82,13,57,1],[149,13,61,1],[235,13,17,1],[44,14,97,1],[145,14,66,1],[228,14,27,1],[41,15,171,1],[221,15,36,1],[39,16,221,1],[37,17,225,1],[35,18,230,1],[32,19,236,1],[30,20,240,1],[28,21,274,1],[25,22,278,1],[23,23,281,1],[21,24,284,1],[18,25,289,1],[16,26,292,1],[15,27,294,1],[14,28,296,1],[14,29,297,1],[14,30,298,1],[14,31,300,1],[14,32,301,1],[15,33,301,1],[15,34,302,1],[15,35,303,1],[15,36,304,1],[15,37,305,1],[16,38,306,1],[16,39,307,1],[16,40,308,1],[16,41,311,1],[16,42,314,1],[17,43,316,1],[17,44,319,1],[17,45,322,1],[17,46,325,1],[17,47,337,1],[18,48,337,4],[19,52,337,3],[20,55,337,2],[21,57,336,1],[21,58,337,2],[22,60,336,2],[23,62,336,3],[24,65,335,1],[23,66,337,3],[22,69,338,1],[22,70,339,1],[21,71,340,2],[20,73,341,1],[20,74,342,1],[19,75,343,2],[18,77,344,1],[18,78,345,1],[17,79,346,2],[16,81,348,2],[15,83,349,2],[14,85,351,2],[13,87,352,1],[13,88,353,1],[12,89,354,2],[11,91,355,1],[11,92,356,1],[10,93,357,2],[9,95,359,2],[8,97,360,2],[7,99,362,2],[6,101,363,1],[6,102,364,2],[5,104,365,1],[5,105,366,3],[5,108,367,3],[4,111,368,5],[4,116,367,1],[3,117,368,4],[2,121,369,5],[1,126,370,1],[2,127,369,2],[3,129,368,2],[4,131,367,2],[5,133,365,1],[6,134,364,1],[6,135,363,1],[7,136,362,2],[8,138,360,2],[9,140,359,1],[9,141,358,1],[10,142,357,1],[10,143,356,1],[11,144,355,1],[12,145,354,1],[13,146,352,2],[14,148,351,1],[14,149,352,4],[13,153,354,4],[12,157,355,2],[12,159,356,3],[11,162,357,3],[11,165,356,1],[10,166,357,1],[10,167,356,1],[9,168,356,1],[7,169,358,1],[5,170,359,1],[3,171,360,1],[1,172,362,1],[0,173,363,2],[0,175,362,3],[0,178,361,2],[1,180,360,2],[3,182,357,1],[4,183,356,1],[5,184,355,1],[7,185,352,1],[9,186,350,1],[10,187,349,1],[10,188,348,1],[11,189,347,1],[12,190,346,1],[13,191,344,1],[14,192,343,1],[15,193,342,1],[16,194,341,1],[17,195,339,1],[18,196,338,2],[19,198,338,1],[19,199,339,1],[18,200,341,2],[17,202,343,1],[17,203,344,1],[16,204,345,1],[16,205,346,1],[17,206,346,1],[17,207,347,1],[17,208,348,2],[17,210,349,1],[17,211,350,1],[17,212,351,1],[18,213,350,1],[18,214,351,3],[19,217,351,4],[19,221,352,1],[20,222,351,4],[21,226,350,3],[22,229,349,2],[23,231,348,1],[23,232,347,1],[24,233,346,1],[25,234,345,2],[26,236,344,2],[27,238,343,1],[27,239,342,3],[26,242,343,2],[25,244,344,1],[25,245,343,2],[24,247,344,3],[23,250,344,3],[22,253,345,2],[22,255,344,1],[21,256,345,2],[20,258,346,1],[20,259,345,2],[19,261,345,2],[19,263,344,2],[19,265,343,3],[20,268,342,1],[20,269,341,5],[20,274,340,2],[21,276,339,2],[21,278,338,4],[22,282,337,1],[22,283,336,4],[23,287,335,1],[23,288,334,4],[24,292,333,1],[24,293,332,3],[25,296,331,2],[25,298,330,2],[26,300,329,3],[26,303,328,1],[27,304,327,3],[27,307,326,2],[28,309,325,3],[28,312,324,2],[29,314,323,3],[29,317,322,1],[30,318,321,4],[30,322,320,1],[31,323,319,4],[32,327,317,4],[33,331,316,1],[33,332,315,3],[34,335,314,2],[34,337,313,2],[35,339,312,2],[35,341,311,2],[36,343,310,2],[36,345,309,2],[37,347,308,3],[37,350,307,1],[38,351,306,3],[38,354,305,1]],[[224,0,3,1],[107,1,7,1],[217,1,11,1],[104,2,13,1],[178,2,11,1],[210,2,20,1],[101,3,19,1],[176,3,22,1],[202,3,30,1],[381,3,5,1],[100,4,23,1],[174,4,60,1],[378,4,10,1],[98,5,27,1],[171,5,64,1],[374,5,16,1],[96,6,32,1],[169,6,68,1],[370,6,21,1],[94,7,37,1],[167,7,72,1],[367,7,26,1],[92,8,42,1],[166,8,75,1],[363,8,31,1],[90,9,47,1],[164,9,78,1],[360,9,36,1],[88,10,52,1],[163,10,81,1],[356,10,41,1],[86,11,57,1],[161,11,85,1],[352,11,46,1],[84,12,62,1],[159,12,89,1],[258,12,3,1],[297,12,11,1],[349,12,50,1],[82,13,67,1],[153,13,96,1],[254,13,57,1],[345,13,56,1],[80,14,234,1],[342,14,60,1],[79,15,238,1],[338,15,65,1],[77,16,243,1],[334,16,70,1],[75,17,249,1],[330,17,75,1],[73,18,333,1],[71,19,337,1],[70,20,339,1],[68,21,342,1],[39,22,372,1],[37,23,374,1],[36,24,375,1],[35,25,376,1],[33,26,378,1],[32,27,379,1],[31,28,380,1],[29,29,382,1],[28,30,383,1],[26,31,385,1],[25,32,386,1],[23,33,388,1],[21,34,390,1],[20,35,391,1],[18,36,393,1],[16,37,395,1],[14,38,397,1],[12,39,399,1],[11,40,400,1],[12,41,398,3],[12,44,397,1],[13,45,396,3],[14,48,394,3],[15,51,392,4],[16,55,390,3],[16,58,389,1],[17,59,388,2],[17,61,387,2],[18,63,386,1],[18,64,385,3],[19,67,383,3],[19,70,382,1],[20,71,381,2],[20,73,380,1],[21,74,379,1],[21,75,378,3],[22,78,376,3],[23,81,374,3],[23,84,373,1],[24,85,372,2],[24,87,371,1],[25,88,370,1],[25,89,369,3],[26,92,367,3],[27,95,365,3],[28,98,364,3],[29,101,363,4],[29,105,362,4],[28,109,363,17],[27,126,364,2],[26,128,364,3],[25,131,365,2],[25,133,364,1],[24,134,365,2],[23,136,366,3],[22,139,368,1],[22,140,369,2],[23,142,369,2],[23,144,370,2],[24,146,370,2],[24,148,371,4],[25,152,370,6],[24,158,371,2],[23,160,372,1],[22,161,373,2],[21,163,374,1],[20,164,375,4],[19,168,376,3],[18,171,377,3],[18,174,376,1],[17,175,377,3],[16,178,378,3],[15,181,379,3],[14,184,380,1],[14,185,379,3],[13,188,380,3],[14,191,379,1],[15,192,378,1],[16,193,377,2],[17,195,376,1],[18,196,375,2],[19,198,374,1],[20,199,373,1],[21,200,372,1],[22,201,371,1],[22,202,370,1],[23,203,369,1],[24,204,368,1],[25,205,367,2],[26,207,366,3],[27,210,365,4],[28,214,364,5],[28,219,363,6],[27,225,364,7],[26,232,365,6],[25,238,366,5],[24,243,367,5],[23,248,369,4],[22,252,370,1],[22,253,371,1],[21,254,372,2],[20,256,373,2],[19,258,374,1],[19,259,375,3],[18,262,376,2],[18,264,377,3],[17,267,378,3],[17,270,379,1],[16,271,380,2],[16,273,381,2],[16,275,382,1],[15,276,383,1],[15,277,384,2],[15,279,385,2],[14,281,387,4],[14,285,388,1],[13,286,389,5],[12,291,390,3],[12,294,391,2],[11,296,392,4],[10,300,393,3],[10,303,394,2],[9,305,395,5],[8,310,396,2],[8,312,397,3],[7,315,398,5],[6,320,399,2],[6,322,400,3],[5,325,401,5],[4,330,402,1],[4,331,403,3],[3,334,404,1],[3,335,405,3],[2,338,406,2],[2,340,407,3],[1,343,408,2],[1,345,409,2],[0,347,410,1]],[[22,0,14,1],[159,0,22,1],[209,0,24,1],[22,1,22,1],[147,1,88,1],[22,2,30,1],[135,2,101,1],[21,3,38,1],[124,3,113,1],[21,4,45,1],[118,4,121,1],[21,5,52,1],[116,5,124,1],[21,6,59,1],[115,6,126,1],[21,7,66,1],[113,7,134,1],[21,8,75,1],[111,8,142,1],[265,8,48,1],[21,9,83,1],[109,9,212,1],[21,10,309,1],[21,11,318,1],[21,12,325,1],[21,13,328,5],[20,18,329,3],[19,21,330,4],[18,25,331,3],[17,28,332,4],[16,32,333,3],[15,35,334,3],[14,38,335,3],[13,41,336,3],[12,44,337,3],[11,47,338,3],[10,50,339,2],[9,52,340,3],[8,55,341,3],[7,58,342,3],[6,61,343,3],[5,64,344,2],[4,66,345,3],[3,69,346,3],[2,72,347,10],[1,82,348,23],[0,105,349,12],[1,117,348,2],[2,119,347,2],[3,121,346,2],[4,123,345,2],[5,125,344,26],[4,151,345,11],[3,162,346,17],[2,179,347,17],[1,196,348,29],[2,225,347,5],[3,230,346,6],[4,236,345,5],[5,241,344,6],[6,247,343,3],[7,250,342,2],[8,252,341,2],[9,254,340,2],[10,256,339,2],[11,258,338,4],[12,262,337,9],[13,271,336,9],[14,280,335,9],[15,289,334,10],[16,299,333,9],[17,308,332,4],[18,312,331,5],[19,317,330,5],[20,322,329,3]]],"visibleBounds":[[91,128,216,176],[70,106,260,226],[62,72,314,288],[54,45,271,307],[10,63,347,335],[18,44,347,312],[19,33,339,301],[17,30,354,327],[14,33,357,273],[1,33,348,269],[37,27,331,265],[28,39,276,182]]},
  "harvester":{"src":"assets/vfx/zombies/harvester.png","width":1448,"height":1086,"frameMs":60,"frames":[[9,0,401,349],[323,17,433,378],[715,47,399,342],[1090,19,358,384],[0,356,394,398],[363,364,390,412],[689,325,424,449],[1084,372,364,400],[0,725,396,361],[367,716,399,370],[727,730,399,356],[1093,767,355,319]],"masks":[[[0,0,375,18],[0,18,376,16],[0,34,377,15],[0,49,378,11],[0,60,379,9],[0,69,380,8],[0,77,381,6],[0,83,382,6],[0,89,383,6],[0,95,384,6],[0,101,385,5],[0,106,386,6],[0,112,387,5],[0,117,388,5],[0,122,389,5],[0,127,390,5],[0,132,391,5],[0,137,392,4],[0,141,393,5],[0,146,394,4],[0,150,395,5],[0,155,396,4],[0,159,397,4],[0,163,398,4],[0,167,399,4],[0,171,400,4],[0,175,401,34],[0,209,400,2],[0,211,399,1],[0,212,398,2],[0,214,397,1],[0,215,396,1],[0,216,395,2],[0,218,394,1],[0,219,393,2],[0,221,392,1],[0,222,391,1],[0,223,390,2],[0,225,389,1],[0,226,388,2],[0,228,387,1],[0,229,386,2],[0,231,385,1],[0,232,384,1],[0,233,383,1],[0,234,382,2],[0,236,381,1],[0,237,380,1],[0,238,379,1],[0,239,378,2],[0,241,377,1],[0,242,376,1],[0,243,375,2],[0,245,374,1],[0,246,373,1],[0,247,372,1],[0,248,371,1],[0,249,370,1],[0,250,369,1],[0,251,368,1],[0,252,367,1],[0,253,366,1],[0,254,365,1],[0,255,364,1],[0,256,363,1],[0,257,362,1],[0,258,361,1],[0,259,360,1],[0,260,359,1],[0,261,358,1],[0,262,357,1],[0,263,356,1],[0,264,355,1],[0,265,354,2],[0,267,353,1],[0,268,352,1],[0,269,351,1],[0,270,350,1],[0,271,349,1],[0,272,348,1],[0,273,347,1],[0,274,346,1],[0,275,345,1],[0,276,344,1],[0,277,343,1],[0,278,342,1],[0,279,341,1],[0,280,339,1],[0,281,338,1],[0,282,337,1],[0,283,336,1],[0,284,335,1],[0,285,334,1],[0,286,333,1],[0,287,332,1],[0,288,330,1],[0,289,329,1],[0,290,328,1],[0,291,327,1],[0,292,326,1],[0,293,325,1],[0,294,323,1],[0,295,322,1],[0,296,321,1],[0,297,320,1],[0,298,319,1],[0,299,318,1],[0,300,317,2],[0,302,316,1],[0,303,315,1],[0,304,314,1],[0,305,313,1],[0,306,312,1],[0,307,311,2],[0,309,310,1],[0,310,309,1],[0,311,308,1],[0,312,307,2],[0,314,306,1],[0,315,305,1],[0,316,304,2],[0,318,303,1],[0,319,302,1],[0,320,301,2],[0,322,300,1],[0,323,299,1],[0,324,298,1],[0,325,297,2],[0,327,296,1],[0,328,295,2],[0,330,294,1],[0,331,293,2],[0,333,292,1],[0,334,291,2],[0,336,290,2],[0,338,289,2],[0,340,288,2],[0,342,287,1],[0,343,286,1],[0,344,239,1],[260,344,24,1],[0,345,217,1],[279,345,1,1],[0,346,213,1],[0,347,208,1],[0,348,204,1]],[[61,0,371,1],[62,1,370,10],[62,11,369,6],[63,17,368,11],[63,28,367,4],[64,32,366,11],[65,43,365,5],[65,48,366,4],[66,52,365,3],[66,55,366,5],[67,60,365,1],[67,61,366,5],[68,66,365,6],[69,72,364,6],[70,78,363,6],[71,84,362,5],[72,89,361,6],[73,95,360,5],[74,100,359,5],[75,105,358,5],[76,110,357,5],[77,115,356,5],[78,120,355,4],[79,124,354,5],[80,129,353,4],[81,133,352,5],[82,138,351,4],[83,142,350,4],[84,146,349,4],[85,150,348,4],[86,154,347,4],[87,158,346,4],[88,162,345,4],[89,166,344,4],[90,170,343,4],[91,174,342,2],[92,176,341,3],[93,179,340,3],[92,182,341,2],[91,184,342,2],[90,186,343,2],[89,188,344,1],[88,189,345,2],[87,191,346,1],[86,192,347,2],[85,194,348,1],[84,195,349,1],[84,196,333,1],[432,196,1,1],[83,197,332,1],[82,198,331,1],[81,199,331,1],[81,200,330,1],[80,201,330,1],[79,202,330,2],[78,204,330,1],[77,205,330,1],[76,206,330,1],[76,207,329,1],[75,208,329,1],[74,209,330,1],[74,210,329,1],[73,211,328,1],[72,212,328,1],[72,213,327,1],[71,214,327,1],[70,215,329,1],[69,216,330,1],[68,217,332,2],[67,219,334,1],[66,220,336,1],[65,221,337,1],[64,222,339,1],[64,223,340,1],[63,224,341,1],[62,225,343,1],[61,226,344,1],[61,227,345,1],[60,228,347,1],[59,229,348,1],[58,230,350,1],[57,231,352,1],[56,232,353,1],[55,233,355,1],[54,234,356,1],[53,235,358,1],[52,236,360,1],[51,237,361,1],[50,238,363,1],[49,239,365,1],[48,240,366,1],[47,241,368,1],[46,242,369,1],[45,243,371,1],[44,244,373,1],[43,245,374,1],[42,246,376,1],[41,247,378,1],[40,248,379,1],[40,249,380,1],[39,250,381,1],[38,251,383,1],[37,252,385,1],[36,253,386,1],[35,254,388,1],[34,255,390,1],[33,256,391,1],[32,257,393,1],[31,258,394,1],[30,259,396,1],[29,260,398,1],[28,261,399,1],[27,262,401,1],[25,263,404,1],[24,264,405,1],[23,265,407,1],[22,266,408,1],[21,267,410,1],[20,268,410,1],[19,269,410,1],[18,270,409,1],[16,271,410,1],[15,272,409,1],[14,273,409,1],[13,274,409,1],[12,275,408,1],[11,276,408,1],[9,277,408,1],[8,278,408,1],[7,279,407,1],[6,280,407,1],[5,281,406,1],[4,282,406,1],[3,283,405,1],[3,284,403,1],[2,285,403,1],[1,286,402,1],[0,287,400,1],[0,288,398,1],[0,289,395,1],[0,290,392,1],[0,291,391,1],[0,292,390,1],[0,293,389,1],[0,294,387,2],[0,296,386,1],[0,297,384,1],[0,298,383,1],[0,299,382,1],[0,300,381,1],[0,301,380,1],[0,302,379,1],[0,303,378,1],[0,304,377,1],[0,305,376,1],[0,306,375,1],[0,307,374,1],[0,308,373,1],[0,309,372,1],[0,310,371,1],[0,311,370,1],[0,312,369,1],[0,313,368,1],[0,314,367,1],[0,315,366,1],[0,316,365,1],[0,317,364,1],[0,318,363,1],[0,319,362,1],[0,320,361,1],[0,321,360,1],[0,322,359,1],[0,323,358,1],[0,324,357,2],[0,326,356,1],[0,327,355,1],[0,328,354,2],[0,330,353,1],[0,331,352,1],[0,332,351,2],[0,334,350,1],[0,335,349,2],[0,337,239,1],[240,337,108,1],[0,338,236,1],[241,338,107,1],[0,339,232,1],[243,339,104,1],[0,340,228,1],[245,340,100,1],[0,341,224,1],[247,341,96,1],[0,342,220,1],[249,342,92,1],[0,343,216,1],[251,343,88,1],[0,344,212,1],[253,344,84,1],[0,345,210,1],[255,345,80,1],[0,346,206,1],[257,346,76,1],[0,347,204,1],[260,347,71,1],[0,348,202,1],[263,348,66,1],[0,349,160,1],[173,349,26,1],[265,349,62,1],[0,350,157,1],[182,350,14,1],[267,350,58,1],[0,351,154,1],[189,351,5,1],[270,351,54,1],[0,352,153,1],[273,352,49,1],[0,353,151,1],[276,353,45,1],[0,354,149,1],[281,354,38,1],[0,355,147,1],[289,355,25,1],[0,356,145,1],[0,357,143,1],[0,358,141,1],[0,359,140,2],[0,361,139,1],[1,362,137,1],[2,363,135,1],[3,364,133,1],[4,365,130,1],[5,366,126,1],[6,367,123,1],[6,368,120,1],[7,369,117,1],[8,370,113,1],[9,371,110,1],[10,372,106,1],[11,373,103,1],[12,374,100,1],[13,375,96,1],[14,376,93,1],[15,377,89,1]],[[38,0,361,18],[39,18,360,7],[40,25,359,6],[41,31,358,6],[42,37,357,6],[43,43,356,6],[44,49,355,7],[45,56,354,6],[46,62,353,6],[47,68,352,5],[48,73,351,5],[49,78,350,5],[50,83,349,4],[51,87,348,4],[52,91,347,4],[53,95,346,3],[54,98,345,3],[55,101,344,3],[56,104,343,2],[57,106,342,2],[58,108,341,2],[59,110,340,1],[60,111,339,1],[61,112,338,1],[62,113,337,1],[63,114,336,1],[64,115,335,1],[65,116,334,1],[66,117,333,2],[67,119,332,1],[68,120,331,1],[69,121,330,1],[70,122,329,1],[71,123,328,1],[72,124,327,1],[73,125,326,1],[74,126,325,2],[75,128,324,1],[76,129,323,1],[77,130,322,1],[78,131,321,1],[79,132,320,1],[80,133,319,1],[81,134,318,1],[82,135,316,1],[83,136,313,1],[84,137,311,1],[85,138,309,1],[86,139,307,1],[87,140,305,1],[88,141,303,1],[89,142,301,1],[90,143,299,1],[91,144,297,1],[92,145,295,1],[93,146,293,1],[94,147,291,1],[95,148,290,1],[96,149,288,1],[97,150,286,1],[98,151,285,1],[99,152,284,1],[100,153,283,1],[101,154,282,1],[102,155,281,1],[103,156,280,1],[104,157,279,1],[104,158,280,2],[103,160,281,1],[102,161,282,1],[101,162,283,2],[100,164,284,1],[99,165,284,1],[25,166,15,1],[98,166,285,1],[23,167,29,1],[21,168,43,1],[97,167,286,2],[20,169,56,1],[96,169,286,1],[19,170,69,1],[95,170,287,1],[18,171,364,1],[17,172,365,2],[16,174,365,1],[15,175,366,1],[14,176,367,1],[13,177,368,1],[12,178,369,2],[11,180,371,1],[9,181,373,1],[8,182,374,1],[7,183,375,1],[6,184,376,1],[7,185,374,2],[8,187,373,2],[9,189,372,1],[10,190,371,2],[11,192,370,1],[12,193,369,2],[13,195,368,2],[14,197,367,1],[15,198,366,2],[16,200,365,1],[17,201,364,2],[18,203,363,2],[19,205,362,1],[20,206,361,2],[21,208,361,1],[22,209,360,2],[23,211,360,2],[24,213,360,1],[25,214,359,2],[26,216,359,1],[27,217,358,1],[27,218,359,1],[28,219,359,1],[28,220,360,1],[29,221,359,1],[30,222,359,2],[31,224,358,1],[32,225,358,2],[33,227,358,2],[34,229,357,1],[35,230,357,2],[36,232,357,1],[37,233,356,2],[38,235,355,2],[39,237,354,1],[38,238,355,1],[37,239,355,1],[35,240,357,1],[34,241,358,1],[32,242,360,1],[31,243,361,1],[30,244,361,1],[28,245,363,1],[27,246,364,1],[25,247,366,1],[24,248,367,1],[22,249,368,1],[21,250,368,1],[19,251,370,1],[18,252,370,1],[16,253,371,1],[14,254,372,1],[13,255,372,1],[11,256,373,1],[8,257,375,1],[6,258,376,1],[3,259,378,1],[0,260,381,1],[0,261,380,1],[0,262,379,1],[0,263,378,1],[0,264,377,2],[0,266,376,1],[0,267,375,1],[0,268,374,2],[0,270,373,1],[0,271,372,1],[0,272,371,2],[0,274,370,1],[0,275,369,2],[0,277,368,1],[1,278,367,1],[1,279,366,1],[2,280,365,1],[2,281,364,1],[3,282,362,1],[4,283,361,1],[4,284,360,1],[5,285,358,1],[5,286,357,1],[6,287,355,1],[6,288,354,1],[7,289,353,1],[7,290,352,1],[8,291,350,2],[9,293,348,1],[10,294,347,1],[10,295,346,1],[11,296,344,2],[12,298,342,1],[12,299,341,1],[13,300,340,1],[13,301,339,1],[14,302,337,2],[15,304,335,1],[16,305,334,1],[16,306,333,1],[17,307,331,2],[18,309,19,1],[38,309,309,1],[18,310,18,1],[39,310,308,1],[19,311,16,2],[40,311,306,2],[20,313,13,1],[41,313,304,1],[20,314,12,1],[42,314,303,1],[21,315,10,1],[22,316,7,1],[43,315,301,2],[22,317,5,1],[44,317,299,1],[45,318,298,1],[45,319,297,1],[46,320,296,1],[46,321,295,1],[47,322,294,1],[48,323,293,2],[49,325,291,2],[50,327,283,1],[51,328,275,1],[51,329,269,1],[52,330,131,1],[185,330,129,1],[52,331,128,1],[187,331,122,1],[53,332,71,1],[128,332,46,1],[190,332,80,1],[274,332,31,1],[54,333,68,1],[134,333,31,1],[192,333,56,1],[280,333,22,1],[54,334,65,1],[139,334,23,1],[194,334,47,1],[285,334,13,1],[55,335,62,1],[196,335,42,1],[290,335,5,1],[55,336,58,1],[199,336,36,1],[56,337,53,1],[202,337,31,1],[57,338,48,1],[206,338,25,1],[57,339,45,1],[209,339,19,1],[58,340,41,1],[214,340,12,1],[58,341,38,1],[221,341,3,1]],[[27,0,331,9],[28,9,330,12],[29,21,329,13],[30,34,328,9],[31,43,327,7],[32,50,326,8],[33,58,325,7],[34,65,324,4],[35,69,323,5],[36,74,322,4],[37,78,321,3],[38,81,320,2],[39,83,319,1],[40,84,318,2],[41,86,317,2],[42,88,316,1],[43,89,315,2],[44,91,314,2],[45,93,313,1],[46,94,312,2],[47,96,311,2],[48,98,310,1],[49,99,309,2],[50,101,308,2],[51,103,307,1],[52,104,306,2],[53,106,305,2],[54,108,304,1],[55,109,303,2],[56,111,302,1],[57,112,301,1],[58,113,300,2],[57,115,301,2],[56,117,302,2],[55,119,303,2],[54,121,304,2],[53,123,305,2],[52,125,306,2],[51,127,307,2],[50,129,308,2],[49,131,309,2],[48,133,310,2],[47,135,311,2],[46,137,312,2],[45,139,313,2],[44,141,314,2],[43,143,315,2],[42,145,316,2],[41,147,317,3],[40,150,318,1],[39,151,319,1],[38,152,320,1],[36,153,322,1],[35,154,323,1],[33,155,325,1],[32,156,326,1],[30,157,328,1],[29,158,329,1],[28,159,330,1],[27,160,331,1],[25,161,333,1],[24,162,334,1],[23,163,335,1],[21,164,337,1],[20,165,338,1],[19,166,339,1],[18,167,340,1],[17,168,341,1],[16,169,342,1],[15,170,343,1],[14,171,344,1],[13,172,345,1],[12,173,346,1],[11,174,347,1],[10,175,348,2],[9,177,349,1],[8,178,350,8],[9,186,349,7],[8,193,350,4],[7,197,351,5],[6,202,352,6],[7,208,351,5],[6,213,352,23],[7,236,351,3],[8,239,350,2],[9,241,349,3],[10,244,348,2],[11,246,347,1],[12,247,346,1],[13,248,345,2],[14,250,344,3],[15,253,343,2],[16,255,342,3],[17,258,341,2],[18,260,340,7],[17,267,341,5],[16,272,342,5],[15,277,343,1],[14,278,344,2],[13,280,345,1],[12,281,346,1],[11,282,347,1],[10,283,348,1],[9,284,349,1],[8,285,350,1],[7,286,351,1],[6,287,352,2],[5,289,353,1],[4,290,354,1],[3,291,355,1],[2,292,356,2],[1,294,357,1],[0,295,358,56],[0,351,279,1],[293,351,65,1],[0,352,270,1],[298,352,60,1],[0,353,260,1],[299,353,59,1],[0,354,251,1],[0,355,249,1],[300,354,58,2],[0,356,247,1],[301,356,57,1],[0,357,246,1],[0,358,245,1],[302,357,56,2],[0,359,244,1],[304,359,54,1],[0,360,242,1],[305,360,53,1],[0,361,109,1],[112,361,129,1],[306,361,52,1],[0,362,106,1],[113,362,127,1],[308,362,50,1],[0,363,104,1],[114,363,125,1],[309,363,49,1],[0,364,101,1],[116,364,62,1],[181,364,57,1],[311,364,47,1],[0,365,99,1],[117,365,58,1],[183,365,54,1],[312,365,46,1],[0,366,96,1],[118,366,55,1],[185,366,51,1],[314,366,44,1],[0,367,93,1],[120,367,50,1],[188,367,47,1],[315,367,43,1],[0,368,90,1],[121,368,47,1],[190,368,44,1],[317,368,41,1],[0,369,88,1],[123,369,44,1],[193,369,41,1],[318,369,40,1],[0,370,85,1],[124,370,41,1],[196,370,37,1],[320,370,38,1],[0,371,82,1],[126,371,37,1],[198,371,34,1],[321,371,37,1],[0,372,79,1],[128,372,34,1],[202,372,29,1],[323,372,35,1],[0,373,77,1],[130,373,30,1],[206,373,25,1],[325,373,33,1],[131,374,28,1],[210,374,13,1],[326,374,32,1],[0,374,75,2],[132,375,25,1],[328,375,30,1],[0,376,74,1],[134,376,21,1],[330,376,28,1],[0,377,73,1],[136,377,17,1],[332,377,26,1],[137,378,15,1],[334,378,24,1],[0,378,72,2],[139,379,11,1],[336,379,22,1],[0,380,70,1],[140,380,9,1],[338,380,20,1],[0,381,62,1],[142,381,5,1],[340,381,18,1],[0,382,53,1],[143,382,3,1],[342,382,16,1],[0,383,49,1],[144,383,1,1],[345,383,13,1]],[[124,0,181,1],[122,1,184,1],[120,2,187,1],[117,3,190,1],[115,4,193,1],[113,5,196,1],[111,6,199,1],[109,7,202,1],[108,8,203,1],[107,9,205,1],[106,10,207,1],[105,11,209,1],[104,12,211,1],[103,13,213,1],[102,14,214,1],[96,15,221,1],[86,16,232,1],[78,17,241,1],[71,18,249,1],[69,19,252,1],[67,20,254,1],[65,21,257,1],[63,22,260,1],[60,23,264,1],[58,24,267,1],[55,25,271,1],[53,26,274,1],[49,27,279,1],[45,28,284,1],[42,29,287,1],[38,30,292,1],[35,31,296,1],[32,32,300,1],[28,33,305,1],[25,34,309,1],[22,35,313,1],[18,36,318,1],[15,37,322,1],[11,38,327,1],[7,39,332,1],[3,40,337,1],[0,41,341,1],[0,42,342,1],[0,43,344,1],[0,44,346,1],[0,45,348,1],[0,46,350,1],[0,47,352,1],[0,48,354,1],[0,49,356,1],[0,50,358,1],[0,51,360,1],[0,52,362,1],[0,53,364,1],[0,54,367,1],[0,55,370,1],[0,56,375,1],[0,57,380,1],[0,58,384,1],[0,59,389,3],[0,62,390,3],[0,65,391,2],[0,67,392,3],[0,70,393,10],[0,80,394,78],[0,158,365,1],[370,158,24,1],[373,159,21,1],[375,160,17,1],[377,161,14,1],[378,162,11,1],[380,163,8,1],[381,164,6,1],[382,165,3,1],[383,166,1,1],[0,159,363,14],[0,173,364,2],[0,175,365,2],[0,177,366,1],[0,178,367,2],[0,180,368,1],[0,181,369,1],[0,182,370,2],[0,184,371,1],[0,185,372,1],[0,186,371,4],[0,190,370,3],[0,193,371,3],[0,196,372,2],[0,198,373,3],[0,201,374,2],[0,203,375,2],[0,205,376,1],[0,206,377,2],[0,208,378,1],[0,209,379,2],[0,211,380,1],[0,212,381,2],[0,214,382,2],[0,216,383,6],[0,222,382,19],[0,241,381,3],[0,244,380,14],[0,258,381,3],[0,261,382,4],[0,265,383,2],[0,267,384,3],[0,270,385,2],[0,272,386,3],[0,275,387,2],[0,277,388,1],[0,278,389,4],[0,282,388,3],[0,285,387,4],[0,289,386,3],[0,292,385,2],[0,294,384,2],[0,296,383,4],[0,300,382,2],[0,302,381,3],[0,305,380,3],[0,308,379,3],[0,311,378,19],[0,330,379,4],[0,334,380,2],[0,336,381,3],[0,339,382,2],[0,341,383,2],[0,343,384,2],[0,345,385,1],[0,346,386,2],[0,348,387,1],[0,349,388,2],[0,351,389,2],[0,353,390,1],[0,354,391,5],[0,359,267,1],[272,359,119,1],[0,360,265,1],[273,360,118,1],[0,361,264,1],[274,361,117,1],[0,362,262,1],[276,362,114,1],[0,363,261,1],[277,363,113,1],[0,364,260,1],[278,364,112,1],[0,365,258,1],[279,365,111,1],[0,366,257,1],[280,366,110,1],[0,367,255,1],[281,367,109,1],[0,368,254,1],[283,368,107,1],[0,369,253,1],[284,369,106,1],[0,370,251,1],[285,370,104,1],[0,371,250,1],[286,371,103,1],[0,372,248,1],[287,372,102,1],[0,373,247,1],[289,373,100,1],[0,374,245,1],[290,374,99,1],[0,375,244,1],[291,375,98,1],[0,376,242,1],[292,376,97,1],[0,377,241,1],[293,377,96,1],[0,378,239,1],[294,378,94,1],[0,379,238,1],[295,379,93,1],[0,380,16,1],[21,380,151,1],[182,380,54,1],[296,380,92,1],[0,381,14,1],[25,381,141,1],[185,381,50,1],[298,381,90,1],[0,382,12,1],[28,382,92,1],[139,382,17,1],[193,382,40,1],[299,382,89,1],[0,383,10,1],[32,383,83,1],[140,383,9,1],[200,383,32,1],[301,383,87,1],[0,384,8,1],[45,384,66,1],[206,384,24,1],[303,384,85,1],[0,385,6,1],[58,385,49,1],[218,385,11,1],[305,385,83,1],[0,386,4,1],[72,386,31,1],[221,386,7,1],[307,386,80,1],[0,387,2,1],[86,387,13,1],[225,387,1,1],[309,387,78,1],[311,388,76,1],[313,389,74,1],[315,390,72,1],[317,391,70,1],[319,392,68,1],[321,393,65,1],[323,394,63,1],[325,395,61,1],[327,396,59,1],[329,397,57,1]],[[164,0,56,1],[291,0,23,1],[162,1,61,1],[289,1,26,1],[120,2,13,1],[159,2,66,1],[287,2,28,1],[117,3,25,1],[156,3,71,1],[285,3,31,1],[114,4,35,1],[154,4,76,1],[284,4,33,1],[113,5,120,1],[282,5,36,1],[111,6,125,1],[281,6,38,1],[109,7,132,1],[279,7,41,1],[107,8,142,1],[274,8,47,1],[105,9,217,1],[103,10,220,1],[101,11,223,1],[100,12,225,2],[99,14,227,1],[98,15,229,1],[97,16,231,1],[96,17,233,1],[94,18,236,1],[91,19,240,1],[89,20,243,1],[86,21,247,1],[84,22,250,1],[81,23,253,1],[79,24,256,1],[76,25,260,1],[74,26,263,1],[72,27,266,1],[69,28,270,1],[67,29,273,1],[64,30,277,1],[62,31,280,1],[59,32,284,1],[56,33,288,1],[54,34,291,1],[51,35,295,1],[48,36,299,1],[46,37,302,1],[43,38,306,1],[41,39,309,1],[38,40,313,1],[35,41,317,1],[34,42,319,1],[33,43,321,1],[32,44,323,1],[31,45,325,1],[30,46,327,1],[29,47,329,1],[28,48,331,1],[27,49,333,1],[26,50,335,1],[26,51,336,1],[26,52,340,1],[26,53,343,1],[27,54,344,1],[27,55,345,2],[28,57,344,2],[29,59,342,3],[30,62,341,10],[31,72,340,7],[31,79,339,8],[32,87,338,1],[33,88,337,2],[34,90,336,2],[35,92,335,2],[36,94,334,2],[37,96,333,2],[38,98,332,1],[39,99,331,2],[40,101,330,2],[41,103,329,2],[42,105,328,2],[43,107,327,2],[44,109,326,1],[45,110,325,2],[46,112,324,1],[46,113,325,1],[47,114,324,2],[48,116,323,2],[49,118,322,2],[50,120,322,1],[51,121,322,1],[51,122,323,1],[52,123,322,2],[53,125,321,2],[54,127,320,2],[55,129,319,2],[56,131,318,1],[55,132,319,1],[54,133,321,1],[53,134,322,1],[52,135,323,1],[51,136,324,1],[50,137,326,1],[48,138,328,1],[47,139,329,1],[46,140,331,1],[45,141,332,1],[43,142,334,1],[42,143,336,1],[40,144,338,1],[39,145,339,1],[38,146,341,1],[36,147,343,1],[35,148,345,1],[33,149,347,1],[2,150,5,1],[32,150,349,1],[0,151,10,1],[31,151,350,1],[0,152,12,1],[29,152,352,1],[0,153,14,1],[28,153,354,1],[0,154,15,1],[26,154,356,1],[0,155,17,1],[25,155,358,1],[0,156,18,1],[24,156,360,1],[0,157,19,1],[22,157,362,1],[0,158,20,1],[21,158,364,1],[0,159,386,1],[0,160,387,1],[0,161,389,1],[0,162,390,2],[0,164,389,1],[1,165,388,1],[1,166,387,1],[2,167,386,2],[3,169,384,1],[4,170,383,1],[4,171,382,1],[5,172,381,1],[6,173,380,1],[7,174,378,2],[8,176,377,1],[9,177,375,1],[8,178,376,4],[7,182,377,1],[7,183,376,2],[8,185,375,2],[8,187,374,1],[9,188,373,2],[10,190,372,3],[11,193,371,2],[12,195,369,2],[13,197,368,1],[14,198,367,2],[15,200,366,1],[16,201,364,2],[17,203,363,1],[18,204,362,2],[19,206,360,1],[19,207,361,1],[20,208,360,6],[19,214,361,5],[19,219,360,2],[19,221,359,2],[19,223,358,3],[19,226,357,3],[19,229,356,4],[18,233,356,3],[17,236,357,1],[17,237,356,4],[17,241,355,8],[17,249,356,1],[18,250,355,3],[19,253,354,2],[19,255,353,2],[20,257,352,2],[21,259,351,3],[22,262,351,2],[23,264,350,2],[23,266,351,1],[24,267,350,2],[25,269,350,1],[26,270,349,1],[26,271,350,2],[26,273,351,1],[25,274,352,1],[25,275,351,2],[24,277,352,1],[24,278,351,3],[23,281,351,3],[22,284,351,2],[21,286,352,1],[21,287,351,1],[20,288,352,2],[20,290,351,2],[19,292,351,1],[19,293,350,1],[18,294,350,1],[18,295,349,1],[18,296,348,1],[17,297,348,1],[17,298,347,1],[17,299,345,1],[16,300,345,1],[16,301,344,1],[16,302,342,1],[15,303,342,1],[15,304,341,6],[15,310,342,5],[15,315,343,4],[15,319,344,2],[15,321,345,1],[16,322,344,2],[16,324,345,1],[16,325,346,1],[17,326,345,1],[17,327,346,1],[18,328,346,1],[18,329,347,1],[18,330,348,1],[19,331,348,1],[19,332,349,1],[20,333,348,1],[20,334,349,1],[21,335,348,1],[21,336,349,1],[22,337,348,1],[23,338,348,2],[24,340,348,1],[25,341,347,1],[25,342,348,1],[26,343,347,1],[26,344,348,1],[27,345,348,1],[28,346,347,1],[28,347,348,1],[28,348,160,1],[196,348,181,1],[28,349,149,1],[200,349,177,1],[28,350,147,1],[203,350,38,1],[242,350,136,1],[28,351,145,1],[206,351,29,1],[245,351,134,1],[28,352,144,1],[209,352,20,1],[248,352,132,1],[28,353,142,1],[212,353,11,1],[251,353,129,1],[27,354,141,1],[216,354,1,1],[254,354,127,1],[27,355,139,1],[258,355,124,1],[27,356,137,1],[261,356,122,1],[27,357,135,1],[264,357,120,1],[27,358,134,1],[267,358,118,1],[27,359,132,1],[271,359,114,1],[27,360,131,1],[274,360,112,1],[27,361,129,1],[277,361,110,1],[26,362,129,1],[280,362,108,1],[26,363,128,1],[284,363,105,1],[26,364,127,1],[287,364,102,1],[26,365,126,1],[291,365,99,1],[26,366,125,1],[294,366,96,1],[26,367,124,1],[295,367,95,1],[26,368,123,1],[26,369,121,1],[296,368,94,2],[25,370,121,1],[25,371,120,1],[297,370,93,2],[25,372,119,1],[25,373,118,1],[298,372,92,2],[25,374,117,1],[299,374,91,1],[25,375,116,1],[301,375,89,1],[25,376,70,1],[99,376,41,1],[302,376,88,1],[25,377,66,1],[303,377,87,1],[24,378,64,1],[304,378,86,1],[24,379,60,1],[306,379,84,1],[24,380,56,1],[307,380,83,1],[24,381,51,1],[308,381,82,1],[24,382,46,1],[309,382,81,1],[24,383,41,1],[310,383,80,1],[24,384,37,1],[311,384,79,1],[23,385,33,1],[312,385,78,1],[23,386,28,1],[314,386,76,1],[23,387,23,1],[315,387,75,1],[23,388,16,1],[316,388,74,1],[23,389,10,1],[317,389,73,1],[23,390,3,1],[318,390,72,1],[319,391,71,1],[321,392,69,1],[322,393,68,1],[323,394,67,1],[324,395,66,1],[325,396,65,1],[327,397,63,1],[328,398,62,1],[329,399,61,1],[330,400,60,1],[331,401,59,1],[333,402,57,1],[334,403,56,1],[335,404,55,1],[336,405,54,1],[338,406,51,1],[339,407,49,1],[340,408,46,1],[341,409,43,1],[343,410,40,1],[344,411,37,1]],[[7,0,20,1],[6,1,21,1],[5,2,23,1],[4,3,24,1],[3,4,26,1],[2,5,28,1],[1,6,29,1],[0,7,31,2],[0,9,32,2],[0,11,33,2],[0,13,34,2],[0,15,35,1],[0,16,36,2],[0,18,37,2],[0,20,38,2],[0,22,39,2],[0,24,40,2],[0,26,41,1],[0,27,42,2],[0,29,43,2],[63,31,1,1],[0,31,44,2],[62,32,3,1],[0,33,45,2],[61,33,5,2],[59,35,8,1],[0,35,46,2],[58,36,10,1],[0,37,47,1],[57,37,12,1],[55,38,14,1],[0,38,48,2],[53,39,17,1],[0,40,71,2],[0,42,72,2],[0,44,73,1],[0,45,74,2],[0,47,75,2],[0,49,76,1],[359,49,8,1],[352,50,16,1],[0,50,77,2],[346,51,22,1],[209,52,2,1],[340,52,29,1],[0,52,78,2],[206,53,7,1],[335,53,35,1],[1,54,78,1],[150,54,4,1],[200,54,16,1],[296,54,4,1],[331,54,40,1],[2,55,78,1],[148,55,12,1],[191,55,27,1],[274,55,32,1],[328,55,44,1],[3,56,77,1],[145,56,20,1],[188,56,32,1],[267,56,44,1],[324,56,48,1],[4,57,77,1],[143,57,79,1],[264,57,52,1],[321,57,52,1],[5,58,76,1],[139,58,86,1],[261,58,113,1],[6,59,76,1],[135,59,93,1],[259,59,116,1],[7,60,76,1],[131,60,101,1],[257,60,118,1],[8,61,75,1],[128,61,107,1],[254,61,122,1],[8,62,76,1],[125,62,115,1],[252,62,125,1],[9,63,75,1],[122,63,125,1],[250,63,128,1],[10,64,75,1],[120,64,259,1],[11,65,75,1],[117,65,262,1],[12,66,74,1],[114,66,266,1],[13,67,73,1],[112,67,269,1],[14,68,73,1],[109,68,273,1],[15,69,72,1],[107,69,276,1],[16,70,71,1],[104,70,280,1],[17,71,70,1],[101,71,285,1],[18,72,69,1],[98,72,290,1],[19,73,69,1],[95,73,295,1],[20,74,68,1],[92,74,300,1],[21,75,67,1],[89,75,305,1],[22,76,374,1],[23,77,375,1],[24,78,376,1],[25,79,377,1],[26,80,379,1],[27,81,380,1],[28,82,381,1],[29,83,383,1],[30,84,384,1],[31,85,385,1],[32,86,387,1],[33,87,386,1],[34,88,385,1],[35,89,384,1],[36,90,383,1],[40,91,379,1],[43,92,377,1],[45,93,375,1],[46,94,374,4],[45,98,375,8],[45,106,376,8],[45,114,377,4],[44,118,378,4],[44,122,379,7],[44,129,380,23],[45,152,379,5],[45,157,377,1],[45,158,376,1],[46,159,374,1],[47,160,372,1],[48,161,370,1],[48,162,369,1],[48,163,368,1],[48,164,367,1],[48,165,366,1],[48,166,365,1],[48,167,364,1],[48,168,363,1],[48,169,362,1],[48,170,361,1],[48,171,360,1],[49,172,358,1],[49,173,357,1],[49,174,356,1],[49,175,355,1],[50,176,353,1],[50,177,352,1],[50,178,351,1],[51,179,349,1],[51,180,348,1],[51,181,347,1],[52,182,345,1],[52,183,346,1],[52,184,347,1],[53,185,347,1],[53,186,348,1],[54,187,348,1],[54,188,349,1],[55,189,348,1],[55,190,349,1],[55,191,350,1],[56,192,350,1],[56,193,351,1],[57,194,351,1],[58,195,351,1],[58,196,352,1],[59,197,351,1],[60,198,351,1],[61,199,351,1],[63,200,350,1],[64,201,350,2],[63,203,352,1],[63,204,353,1],[62,205,355,2],[62,207,356,1],[61,208,358,1],[61,209,359,1],[60,210,360,1],[60,211,361,1],[60,212,362,1],[59,213,364,1],[59,214,365,2],[58,216,366,2],[58,218,365,2],[58,220,364,1],[58,221,363,1],[57,222,363,1],[57,223,362,1],[57,224,361,2],[56,226,361,2],[56,228,360,2],[56,230,359,2],[56,232,358,2],[55,234,358,2],[55,236,357,2],[55,238,355,1],[55,239,354,1],[54,240,353,1],[54,241,352,1],[54,242,351,1],[54,243,350,1],[54,244,348,1],[53,245,348,1],[54,246,346,1],[54,247,345,1],[54,248,344,2],[54,250,343,6],[54,256,342,2],[53,258,343,2],[52,260,344,2],[51,262,345,3],[50,265,345,3],[49,268,346,4],[48,272,347,4],[47,276,348,4],[46,280,349,8],[47,288,348,6],[46,294,349,2],[46,296,350,2],[46,298,351,2],[46,300,352,1],[47,301,351,1],[47,302,352,3],[48,305,351,3],[49,308,350,2],[50,310,349,2],[51,312,348,2],[50,314,349,3],[49,317,350,1],[49,318,351,2],[48,320,352,1],[48,321,353,2],[47,323,354,2],[47,325,355,1],[46,326,356,2],[46,328,357,1],[45,329,358,1],[45,330,359,1],[44,331,360,1],[43,332,361,1],[42,333,363,1],[41,334,364,1],[40,335,366,1],[39,336,367,1],[38,337,368,1],[36,338,371,1],[35,339,373,1],[34,340,374,1],[32,341,377,1],[31,342,378,1],[30,343,380,1],[30,344,381,2],[30,346,382,1],[30,347,383,1],[30,348,384,1],[31,349,384,2],[31,351,385,1],[31,352,386,1],[31,353,387,1],[32,354,387,1],[32,355,388,1],[32,356,389,1],[32,357,390,1],[33,358,389,2],[34,360,388,2],[34,362,389,1],[35,363,388,1],[36,364,387,2],[37,366,387,1],[38,367,386,1],[39,368,385,1],[40,369,384,1],[41,370,383,1],[42,371,382,2],[43,373,381,2],[44,375,380,2],[45,377,379,2],[46,379,378,2],[47,381,377,2],[48,383,376,1],[49,384,375,2],[50,386,374,1],[51,387,373,2],[52,389,372,1],[53,390,371,1],[54,391,370,2],[55,393,369,1],[56,394,368,1],[57,395,367,1],[58,396,366,1],[59,397,365,2],[60,399,364,1],[61,400,363,1],[62,401,362,1],[63,402,361,1],[63,403,257,1],[327,403,97,1],[64,404,247,1],[329,404,95,1],[65,405,237,1],[331,405,93,1],[66,406,227,1],[332,406,92,1],[67,407,220,1],[334,407,90,1],[68,408,218,1],[335,408,89,1],[68,409,217,1],[337,409,87,1],[69,410,215,1],[338,410,86,1],[70,411,213,1],[339,411,85,1],[71,412,211,1],[340,412,84,1],[72,413,43,1],[125,413,156,1],[341,413,83,1],[72,414,34,1],[128,414,152,1],[343,414,81,1],[73,415,31,1],[131,415,147,1],[344,415,80,1],[74,416,28,1],[134,416,143,1],[345,416,79,1],[75,417,25,1],[138,417,138,1],[346,417,78,1],[76,418,23,1],[141,418,134,1],[347,418,77,1],[76,419,21,1],[144,419,130,1],[77,420,18,1],[147,420,126,1],[348,419,76,2],[78,421,16,1],[151,421,121,1],[349,421,75,1],[79,422,13,1],[182,422,2,1],[199,422,72,1],[350,422,74,1],[80,423,10,1],[201,423,69,1],[351,423,73,1],[80,424,9,1],[205,424,64,1],[352,424,72,1],[81,425,6,1],[211,425,57,1],[353,425,71,1],[82,426,3,1],[219,426,48,1],[83,427,1,1],[226,427,40,1],[354,426,70,2],[234,428,31,1],[356,428,68,1],[249,429,6,1],[358,429,66,1],[360,430,64,1],[362,431,62,1],[364,432,60,1],[366,433,58,1],[368,434,56,1],[371,435,53,1],[373,436,51,1],[375,437,49,1],[377,438,47,1],[379,439,45,1],[381,440,43,1],[384,441,40,1],[386,442,38,1],[388,443,36,1],[391,444,33,1],[393,445,31,1],[395,446,29,1],[398,447,26,1],[400,448,24,1]],[[266,0,39,1],[257,1,49,1],[255,2,51,1],[253,3,54,1],[252,4,56,1],[251,5,57,1],[250,6,60,1],[248,7,63,1],[115,8,3,1],[247,8,65,1],[112,9,7,1],[246,9,68,1],[110,10,10,1],[245,10,70,1],[107,11,15,1],[184,11,3,1],[244,11,73,1],[105,12,18,1],[181,12,8,1],[243,12,75,1],[102,13,22,1],[179,13,12,1],[242,13,78,1],[99,14,27,1],[176,14,18,1],[241,14,80,1],[96,15,31,1],[174,15,22,1],[240,15,83,1],[94,16,35,1],[173,16,26,1],[240,16,84,1],[91,17,39,1],[171,17,31,1],[239,17,87,1],[88,18,44,1],[169,18,35,1],[238,18,89,1],[85,19,49,1],[168,19,40,1],[237,19,92,1],[83,20,53,1],[166,20,46,1],[237,20,94,1],[81,21,56,1],[165,21,51,1],[229,21,103,1],[81,22,57,1],[163,22,171,1],[80,23,60,1],[161,23,175,1],[79,24,63,1],[159,24,179,1],[78,25,65,1],[158,25,182,1],[78,26,67,1],[156,26,186,1],[76,27,70,1],[155,27,189,1],[68,28,80,1],[153,28,193,1],[59,29,90,1],[152,29,196,1],[55,30,95,1],[151,30,200,1],[52,31,301,1],[49,32,306,1],[45,33,312,1],[42,34,318,1],[39,35,323,1],[35,36,329,1],[32,37,332,1],[28,38,336,1],[25,39,339,1],[24,40,340,5],[25,45,339,14],[26,59,338,8],[27,67,337,8],[28,75,336,7],[29,82,335,11],[30,93,334,10],[31,103,333,5],[30,108,334,1],[29,109,335,1],[27,110,337,1],[26,111,338,1],[25,112,339,1],[24,113,340,1],[23,114,341,1],[22,115,342,1],[21,116,343,1],[20,117,344,1],[19,118,345,1],[18,119,346,1],[17,120,347,1],[16,121,348,1],[15,122,349,1],[14,123,350,1],[13,124,351,1],[12,125,352,1],[11,126,353,1],[10,127,354,1],[9,128,355,1],[8,129,356,1],[7,130,357,1],[6,131,358,1],[5,132,359,1],[4,133,360,1],[3,134,361,1],[2,135,362,1],[3,136,361,1],[4,137,360,1],[5,138,359,1],[6,139,358,1],[7,140,357,1],[8,141,356,2],[9,143,355,1],[10,144,354,1],[11,145,353,1],[12,146,352,1],[13,147,351,1],[14,148,350,1],[15,149,349,2],[16,151,348,1],[17,152,347,1],[18,153,346,1],[19,154,345,2],[20,156,344,1],[21,157,343,1],[22,158,342,2],[23,160,341,1],[24,161,340,1],[25,162,339,2],[26,164,338,1],[27,165,337,1],[28,166,336,1],[29,167,335,1],[30,168,334,2],[29,170,335,1],[28,171,336,2],[27,173,337,1],[26,174,338,1],[25,175,339,1],[24,176,340,1],[23,177,341,2],[22,179,342,2],[21,181,343,2],[20,183,344,2],[19,185,345,2],[18,187,346,2],[17,189,347,2],[15,191,349,1],[14,192,350,1],[12,193,352,1],[11,194,353,1],[10,195,354,1],[9,196,355,1],[7,197,357,1],[6,198,358,1],[5,199,359,1],[4,200,360,1],[3,201,361,2],[2,203,362,6],[1,209,363,9],[0,218,364,31],[1,249,363,2],[2,251,362,2],[3,253,361,2],[4,255,360,16],[5,271,359,3],[6,274,358,4],[7,278,357,3],[8,281,356,2],[9,283,355,3],[10,286,354,2],[11,288,353,3],[12,291,352,1],[13,292,351,2],[14,294,350,2],[15,296,349,1],[16,297,348,2],[17,299,347,1],[18,300,346,1],[19,301,345,1],[20,302,344,2],[21,304,343,1],[22,305,342,1],[23,306,341,1],[24,307,340,1],[25,308,339,1],[26,309,338,1],[27,310,337,5],[28,315,336,4],[29,319,335,6],[30,325,334,5],[31,330,333,3],[32,333,332,3],[33,336,331,2],[34,338,330,2],[35,340,329,3],[36,343,328,2],[37,345,327,2],[38,347,326,2],[39,349,325,3],[40,352,324,2],[41,354,323,2],[42,356,322,2],[43,358,321,2],[44,360,320,2],[45,362,319,2],[46,364,318,2],[47,366,317,3],[48,369,316,2],[49,371,315,2],[50,373,314,2],[51,375,313,3],[52,378,312,2],[53,380,311,2],[54,382,310,2],[55,384,309,2],[56,386,308,3],[57,389,307,1],[57,390,31,1],[101,390,263,1],[58,391,27,1],[108,391,256,1],[58,392,25,1],[116,392,248,1],[59,393,21,1],[124,393,240,1],[59,394,19,1],[130,394,26,1],[176,394,43,1],[227,394,137,1],[60,395,15,1],[136,395,8,1],[187,395,27,1],[231,395,133,1],[60,396,13,1],[195,396,14,1],[235,396,129,1],[61,397,9,1],[202,397,1,1],[239,397,63,1],[306,397,58,1],[61,398,7,1],[244,398,53,1],[315,398,49,1],[61,399,4,1],[248,399,44,1],[324,399,40,1]],[[253,0,31,1],[251,1,34,1],[250,2,36,1],[248,3,39,1],[247,4,42,1],[245,5,45,1],[244,6,47,1],[242,7,50,1],[241,8,52,1],[239,9,55,1],[238,10,57,1],[16,11,5,1],[172,11,10,1],[236,11,60,1],[14,12,11,1],[166,12,19,1],[235,12,63,1],[12,13,16,1],[120,13,19,1],[156,13,37,1],[233,13,66,1],[10,14,22,1],[115,14,25,1],[149,14,51,1],[232,14,69,1],[8,15,37,1],[111,15,95,1],[230,15,73,1],[6,16,52,1],[107,16,111,1],[229,16,76,1],[4,17,68,1],[103,17,118,1],[228,17,79,1],[2,18,84,1],[99,18,126,1],[226,18,83,1],[0,19,311,1],[0,20,313,1],[0,21,315,1],[0,22,317,1],[0,23,319,1],[0,24,321,1],[0,25,323,1],[0,26,325,1],[0,27,327,1],[0,28,329,1],[0,29,331,1],[0,30,333,1],[0,31,335,1],[0,32,337,1],[0,33,339,1],[0,34,341,1],[343,34,8,1],[0,35,357,1],[0,36,362,1],[0,37,368,1],[0,38,373,1],[0,39,376,2],[0,41,377,4],[0,45,378,4],[0,49,379,4],[0,53,380,8],[0,61,379,9],[0,70,378,6],[0,76,377,7],[0,83,376,6],[0,89,375,7],[0,96,374,5],[0,101,373,5],[0,106,372,4],[0,110,371,2],[0,112,370,3],[0,115,369,3],[0,118,368,3],[0,121,369,2],[0,123,370,2],[0,125,371,2],[0,127,372,3],[0,130,373,2],[0,132,374,2],[0,134,375,3],[0,137,376,2],[0,139,377,2],[0,141,378,1],[0,142,379,2],[0,144,380,2],[0,146,381,2],[0,148,382,1],[0,149,383,2],[0,151,384,1],[0,152,385,2],[0,154,386,1],[0,155,387,1],[0,156,388,1],[0,157,389,2],[0,159,390,2],[0,161,389,4],[0,165,388,8],[0,173,387,5],[0,178,386,3],[0,181,385,6],[0,187,384,12],[0,199,383,5],[0,204,381,1],[0,205,379,1],[0,206,378,1],[0,207,376,1],[0,208,374,1],[0,209,373,1],[0,210,372,1],[0,211,371,1],[0,212,370,1],[0,213,369,1],[0,214,368,1],[0,215,367,1],[0,216,366,1],[0,217,365,2],[0,219,364,1],[0,220,363,2],[0,222,362,2],[0,224,361,2],[0,226,360,2],[0,228,359,5],[0,233,358,5],[0,238,359,7],[0,245,360,6],[0,251,361,3],[0,254,362,4],[0,258,363,4],[0,262,364,4],[0,266,365,3],[0,269,366,4],[0,273,367,4],[0,277,368,4],[0,281,369,3],[0,284,370,3],[0,287,371,2],[0,289,372,2],[0,291,373,2],[0,293,374,2],[0,295,375,2],[0,297,376,1],[0,298,377,2],[0,300,378,2],[0,302,379,2],[0,304,380,2],[0,306,381,2],[0,308,382,2],[0,310,383,2],[0,312,384,2],[0,314,385,1],[0,315,386,2],[0,317,387,2],[0,319,388,2],[0,321,389,1],[0,322,390,2],[0,324,391,2],[0,326,392,2],[0,328,393,1],[0,329,394,2],[0,331,395,2],[0,333,396,28]],[[168,0,37,1],[225,0,19,1],[166,1,42,1],[219,1,28,1],[164,2,48,1],[213,2,37,1],[162,3,92,1],[160,4,97,1],[158,5,102,1],[157,6,106,1],[155,7,112,1],[154,8,116,1],[152,9,121,1],[151,10,125,1],[150,11,130,1],[149,12,134,1],[148,13,139,1],[147,14,143,1],[146,15,145,1],[145,16,147,1],[143,17,149,1],[142,18,151,1],[141,19,152,1],[140,20,154,1],[139,21,155,1],[138,22,157,1],[137,23,160,1],[91,24,4,1],[136,24,162,1],[87,25,212,1],[84,26,216,1],[80,27,222,1],[76,28,227,1],[71,29,233,1],[66,30,239,1],[61,31,245,1],[57,32,250,1],[52,33,256,1],[47,34,263,1],[42,35,269,1],[35,36,277,1],[29,37,284,1],[22,38,292,1],[18,39,297,1],[17,40,300,1],[16,41,302,1],[15,42,304,1],[14,43,306,1],[13,44,308,1],[12,45,311,1],[10,46,314,1],[9,47,316,1],[9,48,317,1],[9,49,318,1],[10,50,319,1],[10,51,320,1],[10,52,321,1],[10,53,322,1],[11,54,323,1],[11,55,324,1],[11,56,325,1],[11,57,326,1],[12,58,327,1],[12,59,328,1],[12,60,329,1],[12,61,330,1],[13,62,330,1],[13,63,332,1],[13,64,334,1],[13,65,337,1],[13,66,341,1],[13,67,345,1],[13,68,347,2],[12,70,348,9],[11,79,349,6],[10,85,350,7],[9,92,351,6],[8,98,352,3],[8,101,351,4],[7,105,352,5],[6,110,353,5],[5,115,354,2],[5,117,355,2],[4,119,356,1],[4,120,357,1],[3,121,358,2],[3,123,359,1],[2,124,360,1],[2,125,361,2],[1,127,362,1],[1,128,363,2],[2,130,362,1],[2,131,363,1],[3,132,362,1],[3,133,363,1],[4,134,362,2],[5,136,362,2],[5,138,363,1],[6,139,362,2],[7,141,362,2],[8,143,362,2],[8,145,363,1],[9,146,362,1],[9,147,363,1],[10,148,362,1],[10,149,363,1],[11,150,362,1],[12,151,361,1],[12,152,362,1],[13,153,361,1],[13,154,362,1],[14,155,361,1],[14,156,362,1],[15,157,361,1],[16,158,361,1],[16,159,362,1],[17,160,361,1],[18,161,361,2],[19,163,361,1],[20,164,361,1],[21,165,360,1],[22,166,360,2],[23,168,360,1],[23,169,361,1],[22,170,362,1],[22,171,363,2],[22,173,364,1],[21,174,365,1],[21,175,366,1],[21,176,367,2],[21,178,368,2],[21,180,369,2],[20,182,370,1],[20,183,369,3],[20,186,368,1],[19,187,369,1],[19,188,368,2],[18,190,369,1],[18,191,368,2],[18,193,367,3],[17,196,368,1],[17,197,369,4],[17,201,370,3],[17,204,371,4],[16,208,373,3],[16,211,374,2],[14,213,376,1],[12,214,378,1],[11,215,380,1],[9,216,382,1],[7,217,384,1],[6,218,385,1],[5,219,387,1],[4,220,388,1],[3,221,389,1],[2,222,391,1],[1,223,392,1],[0,224,393,2],[0,226,394,3],[0,229,395,4],[0,233,396,4],[0,237,397,4],[0,241,398,4],[0,245,399,41],[1,286,398,4],[2,290,397,3],[3,293,396,3],[4,296,395,2],[5,298,394,2],[6,300,393,2],[7,302,392,2],[8,304,391,2],[9,306,390,1],[10,307,389,2],[11,309,388,2],[12,311,387,2],[13,313,386,2],[14,315,385,2],[15,317,384,2],[16,319,383,2],[17,321,382,2],[18,323,381,1],[19,324,380,2],[20,326,379,2],[21,328,378,2],[22,330,377,1],[23,331,376,2],[24,333,375,2],[25,335,374,2],[26,337,373,1],[27,338,372,2],[28,340,371,2],[29,342,370,2],[30,344,369,4],[31,348,368,6],[32,354,367,5],[33,359,366,11]],[[264,0,29,1],[255,1,39,1],[249,2,47,1],[248,3,49,1],[247,4,52,1],[246,5,54,1],[245,6,56,1],[244,7,58,1],[77,8,10,1],[243,8,60,1],[68,9,22,1],[242,9,63,1],[66,10,27,1],[240,10,66,1],[64,11,32,1],[239,11,68,1],[62,12,38,1],[238,12,70,1],[61,13,42,1],[237,13,72,1],[59,14,47,1],[236,14,74,1],[57,15,52,1],[235,15,75,1],[56,16,57,1],[234,16,77,1],[54,17,90,1],[146,17,15,1],[233,17,79,1],[52,18,111,1],[232,18,81,1],[51,19,116,1],[231,19,83,1],[49,20,124,1],[230,20,85,1],[47,21,134,1],[229,21,87,1],[46,22,142,1],[228,22,88,1],[44,23,152,1],[227,23,91,1],[43,24,168,1],[217,24,103,1],[42,25,280,1],[41,26,283,1],[40,27,286,1],[39,28,289,1],[38,29,292,1],[37,30,296,1],[36,31,299,1],[35,32,302,1],[34,33,305,1],[33,34,308,1],[32,35,311,1],[31,36,315,1],[29,37,319,1],[28,38,322,1],[26,39,327,1],[25,40,330,1],[24,41,333,1],[22,42,338,1],[20,43,342,1],[19,44,345,1],[17,45,350,1],[16,46,353,1],[14,47,358,1],[12,48,362,1],[10,49,366,1],[8,50,371,1],[6,51,375,1],[4,52,380,1],[2,53,384,1],[0,54,389,1],[0,55,391,1],[0,56,394,1],[0,57,396,1],[0,58,399,28],[0,86,398,1],[0,87,397,1],[0,88,396,1],[0,89,395,1],[0,90,394,1],[0,91,393,1],[0,92,392,1],[0,93,391,1],[0,94,390,1],[0,95,388,1],[0,96,387,1],[0,97,386,1],[0,98,385,1],[0,99,384,1],[0,100,383,1],[0,101,382,1],[0,102,381,1],[0,103,380,1],[0,104,378,1],[0,105,377,1],[1,106,375,1],[1,107,374,1],[1,108,373,1],[2,109,371,1],[2,110,370,1],[3,111,368,1],[3,112,367,2],[4,114,365,3],[5,117,363,2],[6,119,362,1],[6,120,361,2],[7,122,359,2],[8,124,358,1],[8,125,357,2],[9,127,355,2],[10,129,354,1],[10,130,353,1],[11,131,352,2],[12,133,351,2],[13,135,350,2],[13,137,349,1],[14,138,348,2],[15,140,347,2],[16,142,346,2],[17,144,345,1],[18,145,344,2],[19,147,343,1],[19,148,342,1],[20,149,341,1],[21,150,340,2],[22,152,339,2],[23,154,338,1],[24,155,337,2],[25,157,336,1],[25,158,337,1],[26,159,336,1],[26,160,337,1],[27,161,336,1],[28,162,335,1],[28,163,336,1],[29,164,335,1],[29,165,336,1],[30,166,335,1],[30,167,336,2],[29,169,337,1],[29,170,338,2],[28,172,340,2],[27,174,341,1],[27,175,342,2],[26,177,344,2],[25,179,346,2],[25,181,347,2],[26,183,346,1],[26,184,347,2],[26,186,348,1],[27,187,347,1],[27,188,348,2],[28,190,348,2],[28,192,349,2],[29,194,349,3],[30,197,349,4],[31,201,348,3],[31,204,349,1],[32,205,348,3],[33,208,347,1],[33,209,348,1],[33,210,349,2],[34,212,349,3],[35,215,348,2],[35,217,347,2],[36,219,346,4],[37,223,345,4],[38,227,344,4],[39,231,343,2],[39,233,342,2],[40,235,341,4],[41,239,340,5],[42,244,339,3],[42,247,338,1],[43,248,337,5],[44,253,336,6],[44,259,335,8],[43,267,336,4],[43,271,337,4],[43,275,338,4],[42,279,340,5],[42,284,341,3],[42,287,342,2],[43,289,341,2],[43,291,342,3],[43,294,343,3],[44,297,343,4],[44,301,344,3],[44,304,345,1],[45,305,344,3],[45,308,345,4],[45,312,346,1],[46,313,345,2],[46,315,346,4],[46,319,347,1],[47,320,346,2],[47,322,347,4],[47,326,348,2],[48,328,347,1],[48,329,348,4],[48,333,349,1],[49,334,348,3],[49,337,349,3],[50,340,349,2],[49,342,350,6],[48,348,351,5],[47,353,352,3]],[[66,0,61,1],[135,0,43,1],[205,0,17,1],[64,1,122,1],[200,1,26,1],[61,2,132,1],[194,2,36,1],[293,2,4,1],[59,3,176,1],[288,3,18,1],[56,4,183,1],[283,4,32,1],[54,5,189,1],[277,5,47,1],[52,6,194,1],[273,6,59,1],[51,7,199,1],[268,7,73,1],[51,8,203,1],[262,8,88,1],[50,9,305,1],[49,10,306,1],[48,11,307,1],[47,12,308,1],[46,13,309,1],[45,14,310,1],[44,15,311,1],[43,16,312,1],[42,17,313,1],[41,18,314,1],[40,19,315,1],[39,20,316,1],[38,21,317,1],[37,22,318,4],[36,26,319,8],[35,34,320,7],[34,41,321,7],[33,48,322,1],[32,49,323,1],[31,50,324,1],[30,51,325,1],[29,52,326,1],[28,53,327,1],[27,54,328,1],[26,55,329,1],[25,56,330,1],[24,57,331,1],[22,58,333,1],[21,59,334,1],[20,60,335,1],[19,61,336,1],[18,62,337,1],[17,63,338,1],[16,64,339,1],[15,65,340,1],[14,66,341,1],[12,67,343,1],[11,68,344,1],[10,69,345,1],[9,70,346,1],[8,71,347,1],[7,72,348,1],[6,73,349,1],[5,74,350,1],[4,75,351,2],[3,77,352,3],[2,80,353,3],[1,83,354,2],[0,85,355,48],[1,133,354,2],[2,135,353,3],[3,138,352,2],[4,140,351,2],[5,142,350,2],[6,144,349,3],[7,147,348,2],[8,149,347,2],[9,151,346,2],[10,153,345,2],[11,155,344,2],[12,157,343,3],[13,160,342,7],[14,167,341,5],[15,172,340,1],[16,173,339,2],[17,175,338,5],[16,180,339,16],[15,196,340,14],[14,210,341,12],[13,222,342,12],[14,234,341,4],[15,238,340,4],[16,242,339,5],[17,247,338,3],[18,250,337,4],[19,254,336,3],[20,257,335,3],[21,260,334,4],[22,264,333,3],[23,267,332,4],[24,271,331,4],[25,275,330,3],[26,278,329,4],[27,282,328,3],[28,285,327,4],[29,289,326,3],[30,292,325,4],[31,296,324,4],[32,300,323,3],[33,303,322,3],[34,306,321,4],[35,310,320,7],[36,317,319,2]]],"visibleBounds":[[26,151,289,185],[43,86,378,248],[11,8,368,308],[15,36,330,338],[8,24,378,338],[1,33,372,323],[39,40,364,357],[17,21,337,314],[37,27,323,302],[3,40,345,288],[36,57,310,245],[28,59,285,158]]},
  "feral":{"src":"assets/vfx/zombies/feral.png","width":1774,"height":887,"frameMs":60,"frames":[[0,9,522,442],[398,8,519,468],[864,22,454,476],[1271,16,503,501],[0,420,534,467],[443,406,486,481],[868,421,487,466],[1295,469,479,418]],"masks":[[[0,0,445,6],[0,6,446,10],[0,16,447,7],[0,23,448,7],[0,30,449,5],[0,35,450,6],[0,41,451,5],[0,46,452,4],[0,50,453,4],[0,54,454,2],[0,56,455,3],[0,59,456,2],[0,61,457,3],[0,64,458,2],[0,66,459,2],[0,68,460,3],[0,71,461,2],[0,73,462,3],[0,76,463,2],[0,78,464,3],[0,81,465,2],[0,83,466,2],[0,85,467,3],[0,88,468,2],[0,90,469,2],[0,92,470,2],[0,94,471,3],[0,97,472,2],[0,99,473,2],[0,101,474,2],[0,103,475,2],[0,105,476,2],[0,107,477,2],[0,109,478,2],[0,111,479,1],[0,112,480,2],[0,114,481,2],[0,116,482,2],[0,118,483,1],[0,119,484,2],[0,121,485,2],[0,123,486,1],[0,124,487,2],[0,126,488,1],[0,127,489,2],[0,129,490,1],[0,130,491,1],[0,131,492,1],[0,132,493,1],[0,133,494,2],[0,135,495,2],[0,137,496,1],[0,138,497,2],[0,140,498,1],[0,141,499,2],[0,143,500,2],[0,145,501,1],[0,146,502,2],[0,148,503,1],[0,149,504,2],[0,151,505,1],[0,152,506,1],[0,153,507,2],[0,155,508,2],[0,157,509,3],[0,160,510,3],[0,163,511,2],[0,165,512,3],[0,168,513,3],[0,171,514,3],[0,174,515,2],[0,176,516,3],[0,179,517,2],[0,181,518,3],[0,184,519,2],[0,186,520,3],[0,189,521,2],[0,191,522,68],[0,259,521,2],[0,261,520,3],[0,264,519,2],[0,266,518,2],[0,268,517,2],[0,270,516,2],[0,272,515,3],[0,275,514,2],[0,277,513,2],[0,279,512,2],[0,281,511,2],[0,283,510,2],[0,285,509,3],[0,288,508,2],[0,290,507,2],[0,292,506,2],[0,294,505,2],[0,296,504,2],[0,298,503,2],[0,300,502,2],[0,302,501,2],[0,304,500,6],[0,310,499,9],[0,319,498,3],[0,322,497,2],[0,324,496,2],[0,326,495,1],[0,327,494,1],[0,328,493,1],[0,329,492,1],[0,330,491,1],[0,331,489,1],[0,332,488,1],[0,333,487,1],[0,334,486,1],[0,335,484,1],[0,336,483,1],[0,337,482,1],[0,338,481,1],[0,339,479,1],[0,340,478,1],[0,341,477,1],[0,342,476,1],[0,343,474,1],[0,344,473,1],[0,345,472,1],[0,346,470,1],[0,347,469,1],[0,348,467,1],[0,349,466,1],[0,350,464,1],[0,351,463,1],[0,352,461,1],[0,353,460,1],[0,354,459,1],[0,355,457,1],[0,356,455,1],[0,357,452,1],[0,358,449,1],[0,359,445,1],[0,360,442,1],[0,361,440,1],[0,362,438,1],[0,363,436,1],[0,364,434,1],[0,365,433,1],[0,366,430,1],[0,367,428,1],[0,368,427,1],[0,369,426,1],[0,370,425,1],[0,371,424,2],[0,373,423,1],[0,374,422,1],[0,375,421,2],[0,377,420,1],[0,378,419,1],[0,379,418,2],[0,381,417,1],[0,382,416,1],[0,383,415,1],[0,384,414,2],[0,386,413,1],[0,387,412,1],[0,388,411,2],[0,390,410,1],[0,391,409,1],[0,392,408,1],[0,393,407,2],[0,395,406,1],[0,396,405,1],[0,397,404,2],[0,399,403,1],[0,400,402,1],[0,401,401,1],[0,402,400,2],[0,404,399,1],[0,405,311,1],[313,405,85,1],[0,406,308,1],[317,406,80,1],[0,407,306,1],[322,407,74,1],[0,408,304,1],[327,408,69,1],[0,409,301,1],[332,409,63,1],[0,410,299,1],[336,410,58,1],[0,411,296,1],[341,411,52,1],[0,412,294,1],[347,412,45,1],[0,413,292,1],[353,413,38,1],[0,414,235,1],[252,414,37,1],[361,414,30,1],[0,415,228,1],[259,415,28,1],[370,415,20,1],[0,416,222,1],[266,416,19,1],[379,416,10,1],[0,417,181,1],[186,417,32,1],[269,417,14,1],[382,417,6,1],[0,418,176,1],[189,418,25,1],[274,418,6,1],[385,418,2,1],[0,419,172,1],[191,419,20,1],[0,420,167,1],[193,420,14,1],[0,421,163,1],[196,421,8,1],[0,422,158,1],[198,422,3,1],[0,423,153,1],[0,424,149,1],[0,425,144,1],[0,426,139,1],[0,427,138,1],[0,428,136,1],[0,429,135,1],[0,430,134,1],[0,431,133,1],[0,432,132,1],[0,433,131,1],[0,434,130,1],[0,435,129,1],[0,436,128,1],[2,437,50,1],[67,437,60,1],[10,438,5,1],[77,438,49,1],[80,439,40,1],[84,440,26,1],[88,441,15,1]],[[47,0,415,4],[47,4,416,3],[48,7,415,3],[48,10,416,7],[49,17,416,6],[49,23,417,1],[50,24,416,5],[50,29,417,2],[51,31,416,5],[52,36,415,4],[52,40,414,2],[53,42,413,5],[54,47,412,1],[54,48,411,3],[55,51,410,4],[56,55,408,2],[57,57,407,3],[58,60,406,2],[59,62,405,1],[59,63,404,2],[60,65,403,2],[61,67,402,2],[62,69,401,1],[62,70,400,2],[63,72,399,2],[64,74,398,3],[65,77,397,2],[66,79,396,2],[66,81,397,1],[67,82,396,2],[68,84,395,2],[69,86,394,3],[70,89,394,2],[71,91,393,2],[72,93,392,2],[73,95,391,1],[73,96,392,2],[74,98,391,2],[75,100,390,2],[76,102,389,2],[77,104,389,2],[78,106,388,2],[79,108,387,2],[80,110,386,1],[80,111,387,1],[81,112,386,1],[82,113,385,2],[83,115,384,2],[84,117,383,1],[84,118,384,1],[85,119,383,1],[86,120,382,2],[87,122,381,2],[88,124,380,1],[89,125,380,2],[90,127,379,1],[91,128,378,2],[92,130,377,1],[93,131,376,1],[94,132,376,1],[95,133,375,1],[96,134,374,2],[97,136,373,2],[98,138,372,1],[99,139,372,2],[100,141,371,1],[101,142,370,2],[102,144,369,2],[103,146,368,1],[104,147,368,2],[105,149,367,1],[106,150,366,1],[106,151,367,1],[107,152,366,1],[108,153,365,1],[109,154,365,2],[110,156,364,1],[110,157,365,1],[111,158,364,2],[111,160,365,1],[112,161,364,3],[113,164,364,2],[114,166,363,1],[114,167,364,2],[115,169,363,1],[115,170,364,2],[116,172,363,1],[116,173,364,2],[117,175,364,1],[117,176,365,1],[118,177,365,1],[118,178,366,2],[119,180,366,1],[119,181,367,1],[120,182,367,1],[120,183,368,2],[121,185,368,1],[121,186,369,1],[122,187,369,1],[122,188,370,1],[122,189,371,1],[123,190,371,1],[123,191,372,1],[124,192,372,1],[124,193,373,1],[125,194,374,1],[125,195,375,1],[126,196,375,1],[127,197,375,1],[127,198,376,1],[128,199,376,1],[129,200,376,1],[129,201,377,1],[130,202,377,1],[131,203,378,1],[131,204,379,1],[132,205,379,1],[133,206,379,1],[134,207,380,1],[134,208,381,1],[135,209,381,1],[136,210,381,1],[136,211,382,1],[137,212,382,1],[138,213,381,1],[139,214,380,2],[140,216,379,1],[141,217,378,1],[142,218,377,2],[143,220,376,1],[144,221,375,3],[143,224,376,2],[142,226,377,1],[141,227,378,2],[140,229,379,2],[139,231,380,1],[138,232,381,2],[137,234,382,2],[136,236,383,2],[135,238,384,1],[134,239,385,2],[133,241,386,2],[132,243,387,1],[131,244,388,2],[130,246,389,2],[129,248,390,2],[128,250,391,2],[127,252,392,2],[126,254,393,2],[125,256,394,2],[124,258,395,2],[123,260,396,2],[122,262,397,3],[121,265,398,2],[120,267,399,1],[120,268,398,1],[119,269,399,2],[118,271,399,2],[117,273,400,1],[117,274,399,2],[116,276,400,1],[116,277,399,1],[115,278,400,2],[114,280,400,2],[113,282,401,1],[113,283,400,1],[112,284,401,2],[111,286,401,3],[110,289,401,2],[109,291,402,1],[109,292,401,1],[108,293,402,2],[107,295,402,2],[106,297,402,2],[105,299,403,1],[105,300,402,1],[104,301,403,2],[103,303,403,2],[102,305,404,1],[102,306,403,3],[102,309,404,2],[101,311,405,1],[101,312,406,4],[101,316,407,3],[101,319,408,1],[100,320,409,2],[100,322,410,1],[99,323,411,2],[98,325,412,2],[97,327,412,1],[96,328,412,1],[95,329,412,1],[94,330,412,1],[93,331,412,1],[91,332,413,1],[90,333,413,1],[89,334,413,1],[88,335,414,1],[86,336,415,1],[85,337,415,1],[84,338,416,1],[83,339,416,1],[81,340,417,1],[80,341,417,1],[79,342,417,1],[78,343,418,1],[76,344,419,1],[75,345,419,1],[74,346,419,1],[72,347,420,1],[71,348,421,1],[69,349,422,1],[68,350,422,1],[66,351,424,1],[65,352,424,1],[63,353,425,1],[62,354,426,1],[61,355,426,1],[59,356,428,1],[57,357,429,1],[54,358,432,1],[51,359,435,1],[47,360,439,1],[44,361,441,1],[42,362,443,1],[40,363,444,1],[38,364,446,1],[36,365,448,1],[35,366,448,1],[32,367,451,1],[30,368,453,1],[29,369,453,1],[28,370,454,1],[27,371,455,1],[26,372,456,2],[25,374,457,1],[24,375,458,1],[23,376,459,2],[22,378,460,1],[21,379,461,1],[20,380,462,1],[20,381,463,1],[19,382,464,1],[18,383,465,1],[17,384,467,1],[16,385,468,1],[16,386,469,1],[15,387,470,1],[14,388,471,1],[13,389,473,2],[12,391,474,1],[11,392,476,1],[10,393,333,1],[355,393,132,1],[9,394,330,1],[363,394,124,1],[9,395,327,1],[371,395,117,1],[8,396,324,1],[376,396,112,1],[7,397,322,1],[378,397,111,1],[6,398,319,1],[379,398,111,1],[6,399,315,1],[381,399,109,1],[5,400,313,1],[382,400,109,1],[4,401,312,1],[383,401,108,1],[3,402,311,1],[384,402,108,1],[2,403,310,1],[386,403,107,1],[2,404,309,1],[387,404,106,1],[1,405,308,1],[388,405,106,1],[0,406,307,1],[389,406,106,1],[0,407,306,1],[391,407,105,1],[0,408,304,1],[392,408,104,1],[0,409,302,1],[393,409,104,1],[0,410,301,1],[393,410,105,1],[0,411,299,1],[394,411,105,1],[0,412,297,1],[395,412,105,1],[0,413,296,1],[396,413,105,1],[0,414,294,1],[397,414,105,1],[0,415,251,1],[258,415,34,1],[398,415,105,1],[0,416,249,1],[267,416,24,1],[399,416,105,1],[0,417,245,1],[400,417,105,1],[0,418,240,1],[401,418,105,1],[0,419,231,1],[402,419,105,1],[0,420,225,1],[403,420,105,1],[0,421,214,1],[403,421,106,1],[0,422,204,1],[404,422,106,1],[0,423,193,1],[405,423,106,1],[0,424,185,1],[406,424,106,1],[0,425,178,1],[407,425,106,1],[0,426,177,1],[408,426,106,1],[0,427,176,1],[409,427,106,1],[0,428,174,1],[410,428,106,1],[0,429,173,1],[0,430,172,1],[411,429,106,2],[0,431,171,1],[412,431,105,1],[0,432,169,1],[413,432,105,1],[0,433,168,1],[414,433,104,1],[0,434,167,1],[415,434,104,1],[0,435,166,1],[416,435,103,1],[0,436,165,1],[0,437,163,1],[417,436,102,2],[0,438,158,1],[418,438,101,1],[1,439,152,1],[419,439,100,1],[1,440,143,1],[420,440,99,1],[2,441,135,1],[421,441,98,1],[3,442,125,1],[422,442,97,1],[3,443,122,1],[423,443,96,1],[4,444,118,1],[424,444,95,1],[5,445,114,1],[5,446,111,1],[425,445,94,2],[6,447,107,1],[426,447,93,1],[7,448,103,1],[427,448,92,1],[8,449,99,1],[428,449,91,1],[8,450,96,1],[429,450,90,1],[9,451,91,1],[430,451,88,1],[10,452,87,1],[431,452,86,1],[13,453,79,1],[432,453,83,1],[15,454,71,1],[433,454,81,1],[18,455,60,1],[434,455,78,1],[20,456,44,1],[434,456,76,1],[23,457,38,1],[435,457,74,1],[25,458,33,1],[436,458,71,1],[28,459,26,1],[437,459,69,1],[30,460,21,1],[438,460,66,1],[32,461,16,1],[439,461,63,1],[35,462,11,1],[440,462,61,1],[37,463,6,1],[441,463,58,1],[442,464,55,1],[443,465,53,1],[444,466,50,1],[445,467,47,1]],[[0,0,405,1],[0,1,406,14],[1,15,406,11],[0,26,407,2],[0,28,408,9],[0,37,409,5],[0,42,410,5],[0,47,411,5],[0,52,412,4],[0,56,413,4],[0,60,414,4],[0,64,415,4],[0,68,416,3],[0,71,417,2],[0,73,418,1],[0,74,419,2],[0,76,420,2],[0,78,421,2],[0,80,422,1],[0,81,423,2],[0,83,424,2],[0,85,425,1],[0,86,426,2],[0,88,427,2],[0,90,428,2],[0,92,429,1],[0,93,430,2],[0,95,431,1],[0,96,432,1],[1,97,431,1],[1,98,432,2],[1,100,433,1],[1,101,434,2],[1,103,435,1],[2,104,435,2],[2,106,436,1],[2,107,437,2],[2,109,438,2],[3,111,438,1],[3,112,439,2],[3,114,440,1],[3,115,441,2],[3,117,442,1],[4,118,442,2],[4,120,443,1],[4,121,444,1],[4,122,445,1],[4,123,446,1],[4,124,447,1],[5,125,448,1],[5,126,449,7],[6,133,448,3],[6,136,447,1],[7,137,446,2],[7,139,445,1],[8,140,444,2],[8,142,443,1],[9,143,442,2],[9,145,441,1],[10,146,440,3],[10,149,439,1],[11,150,438,2],[11,152,437,1],[12,153,436,1],[12,154,435,2],[13,156,434,2],[13,158,433,1],[14,159,432,2],[15,161,430,1],[16,162,429,1],[17,163,428,1],[18,164,426,2],[19,166,425,1],[20,167,424,1],[21,168,422,1],[22,169,421,2],[23,171,419,1],[24,172,418,1],[25,173,417,1],[26,174,415,1],[27,175,414,1],[28,176,413,1],[29,177,412,1],[30,178,410,1],[31,179,409,1],[33,180,407,1],[34,181,406,1],[35,182,405,1],[36,183,404,1],[37,184,403,1],[38,185,402,1],[39,186,401,1],[40,187,400,1],[41,188,400,1],[43,189,398,1],[44,190,397,1],[45,191,396,1],[46,192,395,1],[48,193,393,1],[49,194,392,1],[50,195,391,1],[51,196,390,1],[52,197,389,1],[53,198,388,1],[54,199,387,1],[55,200,387,2],[56,202,386,1],[57,203,386,2],[58,205,386,1],[59,206,385,1],[59,207,386,1],[60,208,386,1],[61,209,385,1],[61,210,386,1],[62,211,385,1],[63,212,385,2],[64,214,385,1],[65,215,384,1],[65,216,385,1],[66,217,384,1],[65,218,386,2],[64,220,388,1],[64,221,389,2],[63,223,391,3],[62,226,392,2],[61,228,393,3],[60,231,394,3],[59,234,395,2],[58,236,396,3],[57,239,397,2],[56,241,398,3],[55,244,399,3],[54,247,400,3],[53,250,401,4],[52,254,402,3],[51,257,403,3],[50,260,404,3],[49,263,405,3],[48,266,406,3],[47,269,407,3],[46,272,408,3],[45,275,409,3],[44,278,410,3],[43,281,411,2],[42,283,412,3],[41,286,413,3],[40,289,414,3],[39,292,415,3],[40,295,414,3],[41,298,413,4],[42,302,412,3],[43,305,411,3],[44,308,410,5],[43,313,411,1],[42,314,412,1],[41,315,413,1],[40,316,414,1],[39,317,415,1],[38,318,416,1],[37,319,417,1],[36,320,418,2],[35,322,419,1],[34,323,420,2],[33,325,421,1],[32,326,422,1],[31,327,423,1],[30,328,424,2],[29,330,425,1],[28,331,426,1],[27,332,427,1],[26,333,428,2],[25,335,429,1],[24,336,430,2],[23,338,431,1],[22,339,432,2],[21,341,433,2],[20,343,434,4],[19,347,435,2],[18,349,436,3],[17,352,437,3],[16,355,438,12],[17,367,437,3],[18,370,436,2],[19,372,435,3],[20,375,434,3],[21,378,433,3],[22,381,432,2],[23,383,431,1],[24,384,430,2],[25,386,429,2],[26,388,427,1],[27,389,426,2],[28,391,425,1],[29,392,424,1],[30,393,423,2],[31,395,422,1],[32,396,421,1],[33,397,420,1],[34,398,419,1],[35,399,131,1],[176,399,277,1],[36,400,126,1],[185,400,268,1],[37,401,122,1],[192,401,261,1],[38,402,117,1],[201,402,33,1],[238,402,215,1],[39,403,112,1],[212,403,14,1],[239,403,214,1],[40,404,107,1],[241,404,212,1],[41,405,102,1],[242,405,211,1],[42,406,98,1],[243,406,210,1],[43,407,94,1],[244,407,209,1],[44,408,90,1],[245,408,208,1],[45,409,86,1],[246,409,207,1],[46,410,82,1],[247,410,206,1],[47,411,78,1],[249,411,205,1],[48,412,74,1],[250,412,204,1],[49,413,70,1],[251,413,203,1],[50,414,67,1],[253,414,201,1],[51,415,65,1],[254,415,200,1],[51,416,64,1],[255,416,199,1],[51,417,62,1],[257,417,197,1],[52,418,60,1],[258,418,196,1],[52,419,59,1],[260,419,194,1],[53,420,57,1],[261,420,193,1],[53,421,56,1],[262,421,192,1],[53,422,55,1],[264,422,190,1],[54,423,53,1],[265,423,189,1],[54,424,52,1],[267,424,187,1],[55,425,50,1],[268,425,186,1],[55,426,49,1],[269,426,185,1],[55,427,48,1],[271,427,183,1],[56,428,45,1],[272,428,182,1],[56,429,44,1],[274,429,180,1],[57,430,42,1],[275,430,179,1],[57,431,41,1],[276,431,178,1],[58,432,39,1],[278,432,176,1],[58,433,32,1],[279,433,175,1],[71,434,7,1],[281,434,173,1],[282,435,172,1],[284,436,170,1],[285,437,169,1],[287,438,167,1],[288,439,166,1],[290,440,67,1],[361,440,93,1],[291,441,63,1],[362,441,92,1],[293,442,58,1],[364,442,90,1],[295,443,53,1],[366,443,88,1],[296,444,49,1],[368,444,86,1],[298,445,44,1],[370,445,84,1],[300,446,39,1],[371,446,83,1],[301,447,34,1],[373,447,81,1],[303,448,29,1],[375,448,79,1],[304,449,25,1],[377,449,77,1],[306,450,20,1],[379,450,75,1],[308,451,15,1],[380,451,74,1],[310,452,10,1],[382,452,72,1],[312,453,5,1],[384,453,70,1],[386,454,68,1],[388,455,66,1],[389,456,65,1],[391,457,63,1],[393,458,61,1],[395,459,59,1],[397,460,57,1],[398,461,56,1],[400,462,54,1],[402,463,52,1],[404,464,50,1],[405,465,48,1],[407,466,44,1],[409,467,41,1],[411,468,38,1],[413,469,34,1],[414,470,32,1],[416,471,29,1],[418,472,26,1],[420,473,22,1],[422,474,19,1],[423,475,17,1]],[[0,0,503,34],[1,34,502,9],[2,43,501,5],[3,48,500,5],[4,53,499,5],[5,58,498,4],[6,62,497,4],[7,66,496,4],[8,70,495,4],[9,74,494,3],[10,77,493,2],[11,79,492,1],[12,80,491,2],[13,82,490,2],[14,84,489,2],[15,86,488,1],[16,87,487,2],[17,89,486,2],[18,91,485,1],[19,92,484,2],[20,94,483,2],[21,96,482,2],[22,98,481,1],[23,99,480,2],[24,101,479,1],[25,102,478,2],[26,104,477,2],[27,106,476,1],[28,107,475,2],[29,109,474,1],[30,110,473,2],[31,112,472,1],[32,113,471,2],[33,115,470,2],[34,117,469,1],[35,118,468,2],[36,120,467,1],[37,121,466,2],[38,123,465,1],[39,124,464,2],[40,126,463,1],[41,127,462,1],[42,128,461,1],[43,129,460,1],[44,130,459,1],[46,131,457,1],[47,132,456,1],[48,133,455,1],[49,134,454,1],[48,135,455,3],[47,138,456,4],[46,142,457,3],[45,145,458,3],[44,148,459,3],[43,151,460,4],[42,155,461,3],[41,158,462,2],[40,160,463,4],[39,164,464,3],[38,167,465,3],[37,170,466,4],[36,174,467,3],[35,177,468,3],[34,180,469,4],[33,184,470,10],[34,194,469,12],[35,206,468,3],[36,209,467,2],[37,211,466,2],[38,213,465,1],[39,214,464,2],[40,216,463,2],[41,218,462,2],[42,220,461,2],[43,222,460,2],[44,224,459,2],[45,226,458,1],[46,227,457,2],[47,229,456,2],[48,231,455,2],[49,233,454,2],[50,235,453,2],[51,237,452,2],[52,239,451,1],[53,240,450,2],[54,242,449,2],[55,244,448,1],[56,245,447,2],[55,247,448,3],[54,250,449,2],[53,252,450,3],[52,255,451,2],[51,257,452,3],[50,260,453,2],[49,262,454,2],[48,264,455,3],[47,267,456,3],[48,270,455,4],[49,274,454,4],[50,278,453,4],[51,282,452,3],[52,285,451,4],[53,289,450,4],[54,293,449,7],[53,300,450,2],[52,302,451,2],[51,304,452,3],[50,307,453,3],[49,310,454,2],[48,312,455,3],[47,315,456,19],[48,334,455,2],[49,336,454,2],[50,338,453,1],[51,339,452,2],[52,341,451,2],[53,343,450,5],[52,348,451,5],[51,353,452,10],[52,363,451,12],[53,375,450,2],[52,377,451,3],[51,380,452,2],[50,382,453,3],[49,385,454,2],[48,387,455,4],[47,391,456,3],[46,394,457,23],[47,417,456,12],[48,429,455,11],[49,440,454,7],[49,447,54,1],[109,447,394,1],[49,448,50,1],[113,448,390,1],[49,449,46,1],[117,449,386,1],[49,450,43,1],[122,450,381,1],[50,451,39,1],[126,451,377,1],[50,452,37,1],[130,452,373,1],[50,453,35,1],[135,453,368,1],[50,454,32,1],[139,454,14,1],[162,454,341,1],[50,455,30,1],[144,455,1,1],[164,455,339,1],[50,456,27,1],[166,456,337,1],[50,457,25,1],[168,457,335,1],[50,458,22,1],[169,458,334,1],[50,459,20,1],[171,459,332,1],[50,460,17,1],[173,460,183,1],[359,460,144,1],[50,461,15,1],[174,461,139,1],[364,461,139,1],[50,462,12,1],[176,462,110,1],[371,462,132,1],[51,463,9,1],[178,463,100,1],[378,463,125,1],[51,464,7,1],[180,464,96,1],[385,464,118,1],[51,465,4,1],[185,465,90,1],[392,465,111,1],[51,466,2,1],[192,466,81,1],[394,466,109,1],[199,467,73,1],[395,467,108,1],[206,468,65,1],[396,468,107,1],[214,469,55,1],[397,469,106,1],[221,470,47,1],[398,470,105,1],[232,471,35,1],[400,471,103,1],[242,472,24,1],[401,472,102,1],[253,473,11,1],[402,473,101,1],[403,474,100,1],[404,475,99,1],[405,476,98,1],[406,477,97,1],[407,478,96,1],[408,479,95,1],[410,480,93,1],[411,481,92,1],[412,482,91,1],[413,483,90,1],[414,484,89,1],[415,485,88,1],[416,486,87,1],[418,487,85,1],[419,488,84,1],[420,489,83,1],[421,490,82,1],[422,491,81,1],[423,492,80,1],[424,493,79,1],[426,494,77,1],[427,495,76,1],[428,496,75,1],[429,497,74,1],[430,498,73,1],[431,499,72,1],[479,500,24,1]],[[296,0,45,1],[294,1,53,1],[292,2,61,1],[235,3,17,1],[289,3,72,1],[228,4,31,1],[287,4,83,1],[222,5,44,1],[285,5,94,1],[181,6,5,1],[218,6,51,1],[283,6,99,1],[176,7,13,1],[214,7,60,1],[280,7,105,1],[172,8,19,1],[211,8,176,1],[167,9,26,1],[207,9,181,1],[163,10,33,1],[204,10,184,1],[158,11,40,1],[201,11,188,1],[153,12,236,1],[149,13,241,1],[144,14,247,1],[139,15,252,1],[138,16,254,1],[136,17,256,1],[135,18,258,1],[134,19,260,1],[133,20,261,1],[132,21,263,1],[131,22,264,1],[130,23,266,1],[129,24,268,1],[128,25,269,1],[0,26,2,1],[52,26,15,1],[127,26,271,1],[0,27,10,1],[15,27,62,1],[126,27,273,1],[0,28,80,1],[120,28,279,1],[0,29,84,1],[110,29,290,1],[0,30,88,1],[103,30,298,1],[0,31,401,1],[0,32,402,1],[0,33,403,2],[0,35,404,1],[0,36,405,1],[0,37,406,2],[0,39,407,1],[0,40,408,1],[0,41,411,1],[0,42,413,1],[0,43,416,1],[0,44,418,1],[0,45,421,1],[0,46,423,1],[0,47,426,1],[0,48,428,1],[0,49,430,1],[0,50,433,1],[0,51,435,1],[0,52,438,6],[0,58,439,9],[0,67,440,10],[0,77,441,11],[0,88,442,21],[0,109,441,10],[0,119,440,1],[0,120,442,1],[0,121,443,1],[0,122,444,1],[0,123,445,1],[0,124,446,1],[0,125,447,1],[0,126,448,2],[0,128,449,1],[0,129,450,1],[0,130,451,1],[0,131,452,1],[0,132,453,1],[0,133,454,1],[0,134,455,1],[0,135,456,1],[0,136,457,6],[0,142,456,6],[0,148,455,4],[0,152,454,4],[0,156,453,4],[0,160,452,2],[0,162,451,3],[0,165,450,2],[0,167,449,1],[0,168,448,2],[0,170,447,1],[0,171,446,2],[0,173,445,2],[0,175,444,1],[0,176,443,2],[0,178,444,1],[0,179,445,2],[0,181,446,1],[0,182,447,2],[0,184,448,2],[0,186,449,2],[0,188,450,3],[0,191,451,5],[0,196,452,5],[0,201,453,4],[0,205,454,1],[0,206,453,13],[0,219,454,1],[0,220,455,1],[0,221,457,1],[0,222,458,1],[0,223,460,1],[0,224,461,1],[0,225,463,1],[0,226,464,1],[0,227,466,1],[0,228,467,1],[0,229,469,1],[0,230,471,1],[0,231,472,1],[0,232,474,1],[0,233,475,8],[0,241,476,8],[0,249,477,4],[0,253,478,5],[0,258,479,4],[0,262,480,3],[0,265,481,3],[0,268,482,4],[0,272,483,3],[0,275,484,4],[0,279,485,3],[0,282,486,2],[0,284,485,1],[0,285,484,1],[0,286,483,1],[0,287,482,1],[0,288,480,1],[0,289,479,1],[0,290,477,1],[0,291,476,1],[0,292,474,1],[0,293,472,1],[0,294,470,1],[0,295,468,1],[0,296,467,1],[0,297,465,1],[0,298,464,1],[0,299,462,1],[0,300,461,1],[0,301,459,1],[0,302,457,1],[0,303,456,1],[0,304,454,1],[0,305,453,3],[0,308,452,3],[0,311,451,3],[0,314,450,3],[0,317,449,3],[0,320,448,12],[0,332,449,7],[0,339,450,3],[0,342,451,3],[0,345,452,3],[0,348,453,2],[0,350,454,2],[0,352,455,2],[0,354,456,2],[0,356,457,1],[0,357,458,1],[0,358,459,2],[0,360,460,1],[0,361,461,1],[0,362,462,1],[0,363,463,1],[0,364,464,2],[0,366,465,1],[0,367,466,1],[0,368,467,1],[0,369,468,1],[0,370,469,1],[0,371,471,1],[0,372,472,1],[0,373,473,1],[0,374,474,1],[0,375,476,1],[0,376,477,1],[0,377,478,1],[0,378,479,1],[0,379,480,1],[0,380,482,1],[0,381,483,1],[0,382,485,1],[0,383,486,1],[0,384,488,1],[0,385,490,1],[0,386,492,1],[0,387,494,1],[0,388,495,1],[0,389,496,1],[0,390,497,1],[0,391,498,1],[0,392,499,1],[0,393,500,1],[0,394,501,1],[0,395,502,1],[0,396,503,1],[0,397,504,1],[0,398,505,1],[0,399,506,1],[0,400,507,1],[0,401,508,1],[0,402,509,1],[0,403,510,1],[0,404,511,1],[0,405,512,1],[0,406,513,1],[0,407,514,1],[0,408,515,1],[0,409,516,1],[0,410,517,1],[0,411,518,1],[0,412,519,1],[0,413,520,1],[0,414,522,1],[0,415,523,1],[0,416,524,1],[0,417,525,1],[0,418,526,1],[0,419,527,1],[0,420,528,1],[0,421,529,1],[0,422,530,1],[0,423,531,4],[0,427,532,6],[0,433,533,6],[0,439,534,28]],[[280,0,54,1],[276,1,60,1],[273,2,64,1],[271,3,67,1],[269,4,70,1],[267,5,74,1],[266,6,76,1],[264,7,79,1],[262,8,82,1],[261,9,85,1],[259,10,88,1],[257,11,91,1],[256,12,92,1],[254,13,95,1],[252,14,98,1],[251,15,100,1],[249,16,103,1],[206,17,7,1],[247,17,106,1],[204,18,18,1],[246,18,108,1],[200,19,155,1],[195,20,161,1],[186,21,171,1],[180,22,178,1],[169,23,189,1],[159,24,200,1],[148,25,212,1],[140,26,221,1],[133,27,229,1],[132,28,231,1],[131,29,233,1],[129,30,236,1],[128,31,238,1],[127,32,239,1],[126,33,241,1],[124,34,244,1],[123,35,246,1],[122,36,248,1],[121,37,250,1],[120,38,252,1],[118,39,254,1],[113,40,260,1],[108,41,266,1],[99,42,276,1],[92,43,284,1],[83,44,294,1],[80,45,298,1],[77,46,302,1],[74,47,306,1],[71,48,309,1],[68,49,313,1],[65,50,317,1],[62,51,321,1],[59,52,325,1],[55,53,330,1],[52,54,334,1],[47,55,340,1],[41,56,347,1],[33,57,356,1],[19,58,370,1],[16,59,374,1],[13,60,378,1],[9,61,383,1],[6,62,387,1],[3,63,391,1],[1,64,394,1],[0,65,396,1],[0,66,397,1],[0,67,398,1],[0,68,399,1],[0,69,400,1],[0,70,401,1],[0,71,402,1],[0,72,403,1],[0,73,404,1],[0,74,405,1],[0,75,406,1],[0,76,407,1],[0,77,408,1],[0,78,409,1],[0,79,410,1],[0,80,411,1],[0,81,412,1],[0,82,413,1],[0,83,414,1],[0,84,416,1],[0,85,417,1],[0,86,418,2],[0,88,419,3],[0,91,420,4],[0,95,421,3],[0,98,422,3],[0,101,423,3],[0,104,424,4],[0,108,425,2],[0,110,426,3],[0,113,427,2],[0,115,428,2],[0,117,429,2],[0,119,430,3],[0,122,431,2],[0,124,432,2],[0,126,433,2],[0,128,434,2],[0,130,435,3],[0,133,436,2],[0,135,437,1],[1,136,436,1],[2,137,436,1],[3,138,435,1],[4,139,435,1],[5,140,434,2],[6,142,434,1],[7,143,433,1],[8,144,433,1],[9,145,432,1],[10,146,432,1],[11,147,431,1],[12,148,431,1],[13,149,430,1],[14,150,430,2],[14,152,431,2],[14,154,432,2],[13,156,433,1],[13,157,434,2],[13,159,435,2],[13,161,436,1],[12,162,437,1],[12,163,438,2],[12,165,439,1],[11,166,440,1],[11,167,441,3],[10,170,443,2],[10,172,444,2],[9,174,446,2],[8,176,448,2],[8,178,449,1],[7,179,450,1],[7,180,451,1],[6,181,452,1],[5,182,454,1],[5,183,453,1],[4,184,453,1],[3,185,453,2],[2,187,454,2],[1,189,454,1],[0,190,455,2],[1,192,454,1],[2,193,452,2],[3,195,451,1],[4,196,450,1],[4,197,449,1],[5,198,448,2],[6,200,446,2],[7,202,445,2],[7,204,444,1],[8,205,443,2],[8,207,442,3],[9,210,440,3],[9,213,441,2],[10,215,440,2],[10,217,441,2],[11,219,440,1],[10,220,442,4],[10,224,443,4],[10,228,444,5],[11,233,443,1],[12,234,442,1],[14,235,440,1],[15,236,439,1],[17,237,437,1],[18,238,435,1],[20,239,433,1],[21,240,432,1],[23,241,430,1],[24,242,429,1],[26,243,427,1],[28,244,425,1],[29,245,423,1],[31,246,421,1],[32,247,420,3],[32,250,419,5],[33,255,418,1],[33,256,417,4],[33,260,418,1],[33,261,420,1],[33,262,422,1],[34,263,423,1],[34,264,426,1],[34,265,428,1],[34,266,430,1],[35,267,432,1],[35,268,436,1],[35,269,442,1],[35,270,450,2],[36,272,449,1],[36,273,450,3],[37,276,449,3],[38,279,448,3],[39,282,447,4],[40,286,446,3],[41,289,445,4],[42,293,444,3],[43,296,443,2],[42,298,444,1],[41,299,445,1],[40,300,446,1],[39,301,447,1],[37,302,449,1],[36,303,450,1],[34,304,452,1],[33,305,453,1],[31,306,455,1],[29,307,457,1],[27,308,459,1],[25,309,461,1],[24,310,462,1],[22,311,464,1],[21,312,465,1],[19,313,467,1],[18,314,468,1],[16,315,470,1],[14,316,472,1],[13,317,473,1],[11,318,475,1],[10,319,475,2],[10,321,474,1],[9,322,475,1],[9,323,474,2],[8,325,475,1],[8,326,474,2],[7,328,475,2],[7,330,474,1],[6,331,475,3],[5,334,475,3],[5,337,474,3],[5,340,473,4],[5,344,472,2],[6,346,470,1],[6,347,469,1],[6,348,467,1],[6,349,466,1],[6,350,464,1],[6,351,463,1],[6,352,460,1],[7,353,456,1],[7,354,453,1],[7,355,450,1],[8,356,447,1],[8,357,444,1],[8,358,442,1],[9,359,439,1],[9,360,437,1],[9,361,435,1],[10,362,433,1],[10,363,431,1],[11,364,427,1],[11,365,425,1],[12,366,421,1],[12,367,419,1],[13,368,415,1],[13,369,412,1],[14,370,409,1],[15,371,408,1],[16,372,407,2],[17,374,406,1],[18,375,404,1],[19,376,403,1],[20,377,402,1],[21,378,401,2],[22,380,400,1],[23,381,399,1],[24,382,398,1],[25,383,397,1],[26,384,396,1],[28,385,393,1],[29,386,392,1],[30,387,391,1],[31,388,390,1],[33,389,388,1],[34,390,387,1],[35,391,386,1],[36,392,386,1],[37,393,385,1],[39,394,383,1],[40,395,382,1],[42,396,380,1],[43,397,379,1],[45,398,377,1],[47,399,375,1],[49,400,373,1],[51,401,371,1],[52,402,371,1],[53,403,370,1],[54,404,369,1],[55,405,368,1],[56,406,368,1],[57,407,367,1],[58,408,366,1],[59,409,365,1],[60,410,365,1],[61,411,364,1],[62,412,364,1],[63,413,364,1],[64,414,363,1],[65,415,363,1],[66,416,363,1],[67,417,362,1],[68,418,362,1],[69,419,361,1],[70,420,361,1],[71,421,361,1],[72,422,360,1],[73,423,360,1],[74,424,360,1],[75,425,359,1],[76,426,359,1],[77,427,359,1],[79,428,357,1],[80,429,357,1],[81,430,357,1],[82,431,356,1],[83,432,356,1],[84,433,356,1],[85,434,356,1],[86,435,355,1],[87,436,355,1],[88,437,355,1],[88,438,356,1],[88,439,357,1],[88,440,358,1],[89,441,358,2],[89,443,359,1],[89,444,360,1],[89,445,361,1],[89,446,362,1],[90,447,362,1],[90,448,363,1],[90,449,364,2],[90,451,365,1],[90,452,366,1],[91,453,366,1],[91,454,367,1],[91,455,368,1],[91,456,369,2],[92,458,369,1],[92,459,370,1],[92,460,371,1],[92,461,372,2],[93,463,372,1],[93,464,373,1],[93,465,374,1],[93,466,375,2],[94,468,375,1],[94,469,376,1],[94,470,377,2],[95,472,377,1],[95,473,378,1],[95,474,379,1],[95,475,380,2],[96,477,380,1],[96,478,381,1],[96,479,382,1],[96,480,383,1]],[[162,0,10,1],[158,1,23,1],[155,2,33,1],[151,3,46,1],[230,3,4,1],[147,4,61,1],[222,4,13,1],[143,5,94,1],[139,6,99,1],[136,7,103,1],[133,8,107,1],[130,9,111,1],[127,10,115,1],[124,11,119,1],[121,12,124,1],[118,13,128,1],[115,14,132,1],[113,15,136,1],[112,16,138,1],[111,17,140,1],[109,18,144,1],[108,19,146,1],[107,20,149,1],[106,21,151,1],[105,22,153,1],[104,23,156,1],[103,24,158,1],[102,25,161,1],[101,26,163,1],[100,27,165,1],[99,28,168,1],[97,29,171,1],[96,30,174,1],[95,31,176,1],[94,32,178,1],[93,33,181,1],[86,34,189,1],[53,35,14,1],[74,35,203,1],[52,36,226,1],[50,37,230,1],[48,38,233,1],[47,39,236,1],[45,40,239,1],[44,41,242,1],[353,41,4,1],[42,42,245,1],[350,42,8,1],[40,43,249,1],[347,43,13,1],[39,44,252,1],[344,44,18,1],[37,45,255,1],[341,45,23,1],[36,46,258,1],[338,46,28,1],[34,47,262,1],[335,47,32,1],[32,48,265,1],[331,48,38,1],[31,49,268,1],[328,49,43,1],[29,50,271,1],[325,50,48,1],[27,51,275,1],[322,51,53,1],[26,52,278,1],[319,52,57,1],[24,53,282,1],[316,53,62,1],[22,54,286,1],[313,54,67,1],[21,55,361,1],[19,56,365,1],[17,57,368,1],[15,58,372,1],[13,59,376,1],[12,60,379,1],[10,61,383,1],[8,62,386,1],[6,63,390,1],[5,64,393,1],[3,65,397,1],[1,66,400,1],[0,67,403,1],[0,68,405,1],[0,69,407,1],[0,70,409,1],[0,71,410,1],[0,72,412,1],[0,73,414,1],[0,74,416,1],[0,75,418,1],[0,76,419,1],[0,77,422,1],[0,78,425,1],[0,79,428,1],[0,80,431,2],[0,82,432,3],[0,85,433,2],[0,87,434,3],[0,90,435,3],[0,93,436,2],[1,95,436,3],[2,98,436,2],[3,100,435,1],[3,101,436,1],[4,102,435,2],[5,104,434,2],[5,106,433,1],[6,107,432,2],[7,109,431,1],[7,110,430,1],[8,111,429,2],[9,113,428,1],[9,114,427,1],[10,115,426,3],[11,118,424,2],[12,120,423,1],[12,121,422,1],[13,122,421,2],[14,124,420,1],[14,125,419,2],[15,127,418,2],[16,129,417,1],[16,130,416,1],[17,131,415,2],[18,133,414,1],[18,134,413,1],[19,135,412,2],[20,137,411,2],[21,139,409,3],[22,142,408,2],[23,144,406,2],[24,146,405,2],[25,148,403,2],[26,150,402,2],[27,152,401,1],[27,153,400,2],[28,155,399,2],[29,157,398,2],[30,159,397,1],[30,160,396,1],[31,161,395,2],[32,163,394,2],[33,165,393,2],[34,167,391,1],[33,168,392,1],[32,169,393,1],[31,170,394,3],[31,173,393,1],[30,174,394,2],[30,176,395,1],[30,177,396,1],[29,178,398,1],[29,179,399,1],[29,180,400,1],[29,181,402,1],[28,182,404,1],[28,183,405,1],[28,184,406,1],[27,185,408,1],[27,186,410,1],[27,187,411,1],[27,188,412,1],[26,189,414,1],[26,190,416,1],[26,191,417,1],[25,192,419,1],[25,193,421,1],[25,194,422,1],[24,195,424,3],[25,198,423,4],[26,202,422,1],[26,203,423,2],[27,205,422,3],[27,208,423,1],[28,209,422,3],[28,212,423,1],[29,213,422,2],[29,215,423,3],[29,218,424,2],[29,220,425,2],[29,222,426,1],[28,223,427,1],[28,224,428,2],[28,226,429,2],[28,228,430,2],[27,230,432,1],[27,231,433,2],[27,233,434,2],[26,235,436,1],[26,236,437,1],[26,237,438,1],[26,238,439,2],[26,240,440,1],[25,241,442,1],[25,242,443,2],[25,244,444,1],[26,245,444,1],[28,246,443,1],[30,247,441,1],[32,248,440,1],[35,249,438,1],[37,250,437,1],[39,251,436,1],[42,252,434,1],[46,253,431,1],[52,254,426,1],[60,255,419,1],[60,256,420,1],[60,257,421,1],[61,258,421,1],[61,259,422,1],[61,260,423,1],[62,261,423,1],[62,262,424,1],[62,263,425,2],[63,265,424,1],[63,266,423,3],[64,269,422,4],[64,273,421,1],[65,274,420,2],[65,276,419,2],[66,278,418,3],[67,281,417,3],[68,284,415,3],[69,287,414,2],[68,289,415,1],[67,290,416,2],[66,292,417,2],[65,294,418,2],[64,296,418,2],[63,298,419,1],[62,299,420,2],[61,301,421,3],[60,304,422,1],[60,305,421,1],[59,306,422,2],[58,308,423,3],[57,311,424,4],[56,315,424,4],[55,319,425,3],[54,322,426,3],[53,325,426,2],[53,327,425,2],[52,329,425,2],[51,331,425,1],[50,332,426,1],[48,333,427,1],[47,334,428,1],[45,335,429,1],[44,336,430,1],[41,337,433,1],[38,338,435,1],[35,339,438,1],[32,340,440,1],[30,341,442,1],[27,342,444,1],[25,343,446,1],[23,344,448,1],[21,345,449,1],[19,346,452,1],[18,347,453,1],[16,348,455,1],[13,349,458,1],[11,350,460,1],[8,351,462,1],[6,352,464,1],[3,353,466,1],[0,354,469,1],[0,355,468,2],[0,357,467,2],[0,359,466,2],[0,361,465,2],[0,363,464,2],[0,365,463,2],[0,367,462,2],[0,369,461,2],[0,371,460,2],[0,373,459,2],[0,375,458,3],[0,378,457,3],[0,381,456,3],[0,384,455,3],[0,387,454,3],[0,390,453,3],[0,393,452,4],[1,397,450,1],[2,398,449,2],[3,400,448,1],[4,401,446,2],[5,403,445,2],[6,405,443,1],[7,406,442,2],[8,408,440,1],[9,409,439,2],[10,411,438,1],[11,412,437,2],[12,414,437,1],[13,415,436,2],[14,417,435,1],[15,418,435,1],[16,419,434,2],[17,421,433,1],[18,422,432,1],[19,423,432,1],[20,424,431,1],[21,425,430,1],[22,426,429,2],[23,428,429,1],[24,429,428,1],[25,430,427,1],[26,431,426,1],[27,432,426,1],[28,433,425,1],[29,434,424,2],[30,436,424,1],[31,437,423,1],[32,438,422,1],[33,439,421,1],[34,440,420,1],[35,441,420,2],[36,443,419,1],[37,444,418,1],[38,445,418,1],[39,446,417,2],[40,448,416,1],[41,449,416,1],[42,450,415,1],[43,451,414,2],[44,453,414,1],[45,454,413,1],[46,455,412,2],[47,457,411,1],[48,458,411,1],[49,459,410,1],[50,460,409,2],[51,462,409,1],[52,463,408,1],[53,464,407,1],[54,465,406,1]],[[61,0,50,1],[58,1,57,1],[129,1,9,1],[56,2,64,1],[121,2,19,1],[53,3,89,1],[51,4,93,1],[48,5,97,1],[46,6,101,1],[43,7,106,1],[332,7,3,1],[41,8,109,1],[289,8,51,1],[38,9,114,1],[262,9,85,1],[36,10,118,1],[254,10,100,1],[34,11,122,1],[252,11,109,1],[31,12,130,1],[251,12,117,1],[29,13,139,1],[249,13,121,1],[27,14,148,1],[248,14,123,1],[25,15,157,1],[247,15,125,1],[24,16,166,1],[245,16,128,1],[23,17,174,1],[244,17,130,1],[22,18,186,1],[243,18,133,1],[20,19,198,1],[242,19,135,1],[19,20,210,1],[240,20,138,1],[18,21,361,1],[16,22,364,1],[15,23,366,1],[14,24,368,1],[13,25,370,1],[11,26,373,1],[10,27,376,1],[9,28,378,1],[7,29,381,1],[6,30,383,1],[5,31,385,1],[4,32,387,1],[4,33,388,1],[5,34,389,1],[5,35,390,1],[5,36,391,1],[6,37,391,1],[6,38,392,1],[7,39,392,1],[7,40,393,1],[7,41,395,1],[8,42,395,1],[8,43,396,1],[8,44,397,1],[9,45,397,1],[9,46,398,1],[10,47,445,1],[10,48,469,2],[11,50,468,3],[12,53,467,5],[11,58,468,4],[10,62,469,4],[9,66,470,4],[8,70,471,3],[7,73,472,4],[6,77,473,5],[5,82,474,4],[4,86,475,5],[3,91,476,5],[2,96,477,4],[1,100,478,5],[0,105,479,26],[1,131,478,1],[2,132,477,1],[4,133,475,1],[5,134,474,1],[6,135,473,1],[7,136,472,1],[8,137,471,1],[10,138,469,1],[11,139,468,1],[12,140,467,1],[13,141,466,1],[15,142,464,1],[16,143,463,1],[17,144,462,1],[19,145,460,1],[20,146,459,1],[21,147,458,8],[22,155,457,5],[23,160,456,4],[24,164,455,3],[25,167,454,3],[26,170,453,2],[27,172,452,2],[28,174,451,2],[29,176,450,2],[30,178,449,2],[31,180,448,2],[32,182,447,1],[33,183,446,2],[34,185,445,2],[35,187,444,1],[36,188,443,1],[37,189,442,1],[38,190,441,2],[39,192,440,1],[40,193,439,1],[41,194,438,2],[42,196,437,1],[43,197,436,1],[44,198,435,2],[45,200,434,1],[46,201,433,1],[47,202,432,1],[48,203,431,1],[49,204,430,1],[50,205,429,1],[51,206,428,1],[52,207,427,1],[53,208,426,1],[54,209,425,1],[55,210,424,1],[56,211,423,1],[57,212,422,1],[58,213,421,1],[59,214,420,1],[60,215,419,3],[59,218,420,7],[58,225,421,3],[57,228,422,8],[56,236,423,12],[55,248,424,9],[54,257,425,10],[53,267,426,10],[52,277,427,2],[51,279,428,2],[50,281,429,2],[49,283,430,2],[48,285,431,2],[47,287,432,3],[46,290,433,2],[45,292,434,2],[44,294,435,3],[43,297,436,1],[44,298,435,5],[43,303,436,2],[42,305,437,2],[41,307,438,2],[40,309,439,2],[39,311,440,2],[38,313,441,2],[37,315,442,2],[36,317,443,2],[35,319,444,2],[34,321,445,2],[33,323,446,2],[32,325,447,2],[31,327,448,3],[30,330,449,3],[29,333,450,3],[28,336,451,3],[27,339,452,3],[26,342,453,3],[25,345,454,4],[24,349,455,4],[23,353,456,4],[22,357,457,3],[21,360,458,6],[22,366,457,4],[23,370,456,5],[24,375,455,5],[25,380,454,4],[26,384,453,4],[27,388,452,5],[28,393,451,4],[29,397,450,4],[30,401,449,4],[31,405,448,5],[32,410,447,4],[33,414,446,4]]],"visibleBounds":[[27,39,451,364],[47,62,441,354],[26,15,410,387],[62,8,418,408],[19,36,435,406],[21,64,445,383],[31,62,411,371],[36,49,421,321]]},
  "infected":{"src":"assets/vfx/zombies/infected.png","width":1536,"height":1024,"frameMs":60,"frames":[[23,80,489,385],[487,52,538,466],[995,39,517,477],[19,547,509,421],[505,514,520,460],[1056,566,457,401]],"masks":[[[0,0,398,1],[0,1,399,2],[0,3,400,2],[0,5,401,1],[0,6,402,2],[0,8,403,2],[0,10,404,2],[0,12,405,2],[0,14,406,2],[0,16,407,3],[0,19,408,2],[0,21,409,2],[0,23,410,2],[0,25,411,2],[0,27,412,2],[0,29,413,2],[0,31,414,2],[0,33,415,3],[0,36,416,2],[0,38,417,2],[0,40,418,2],[0,42,419,2],[0,44,420,2],[0,46,421,2],[0,48,422,2],[0,50,423,2],[0,52,424,2],[0,54,425,2],[0,56,426,2],[0,58,427,2],[0,60,428,2],[0,62,429,2],[0,64,430,2],[0,66,431,2],[0,68,432,2],[0,70,433,2],[0,72,434,2],[0,74,435,2],[0,76,436,2],[0,78,437,3],[0,81,438,2],[0,83,439,1],[0,84,440,1],[0,85,441,1],[0,86,442,1],[0,87,443,1],[0,88,442,9],[0,97,441,8],[0,105,440,11],[0,116,439,10],[0,126,438,15],[0,141,437,15],[0,156,438,11],[0,167,439,4],[0,171,440,3],[0,174,441,3],[0,177,442,2],[0,179,443,2],[0,181,444,1],[0,182,445,1],[0,183,446,2],[0,185,447,1],[0,186,448,1],[0,187,449,2],[0,189,450,1],[0,190,451,2],[0,192,452,1],[0,193,453,1],[0,194,454,2],[0,196,455,1],[0,197,456,1],[0,198,457,1],[0,199,458,2],[0,201,459,1],[0,202,460,1],[0,203,462,1],[0,204,463,1],[0,205,464,1],[0,206,466,1],[0,207,467,1],[0,208,468,1],[0,209,470,1],[0,210,471,1],[0,211,472,3],[0,214,473,2],[0,216,475,1],[0,217,477,1],[0,218,478,1],[0,219,480,1],[0,220,482,1],[0,221,484,1],[0,222,486,1],[0,223,488,1],[0,224,489,156],[0,380,90,1],[94,380,395,1],[0,381,88,1],[98,381,391,1],[0,382,85,1],[103,382,386,1],[0,383,83,1],[108,383,381,1],[0,384,81,1],[113,384,376,1]],[[0,0,538,11],[0,11,537,4],[0,15,536,3],[0,18,535,4],[0,22,534,4],[0,26,533,4],[0,30,532,4],[0,34,531,3],[0,37,530,4],[0,41,529,4],[0,45,528,4],[0,49,527,3],[0,52,526,4],[0,56,525,3],[0,59,524,4],[0,63,523,4],[0,67,522,3],[0,70,521,1],[0,71,520,2],[0,73,519,2],[0,75,518,1],[0,76,517,2],[0,78,516,1],[0,79,515,2],[0,81,514,1],[0,82,443,1],[457,82,55,1],[472,83,38,1],[0,83,444,2],[487,84,18,1],[0,85,445,2],[0,87,446,3],[0,90,447,2],[0,92,448,3],[0,95,449,2],[0,97,450,2],[0,99,451,1],[0,100,452,1],[0,101,460,1],[0,102,468,1],[0,103,476,1],[0,104,484,1],[0,105,490,1],[0,106,496,1],[0,107,502,1],[0,108,507,1],[0,109,509,2],[0,111,510,3],[0,114,509,3],[0,117,508,2],[0,119,507,1],[509,119,8,1],[0,120,518,1],[0,121,519,1],[0,122,520,2],[0,124,521,2],[0,126,522,2],[0,128,523,2],[0,130,524,2],[0,132,525,2],[0,134,526,1],[0,135,525,2],[0,137,524,2],[0,139,523,2],[0,141,522,2],[0,143,521,1],[0,144,520,2],[0,146,519,2],[0,148,518,2],[0,150,517,2],[0,152,516,1],[0,153,515,2],[0,155,514,2],[0,157,513,1],[0,158,511,1],[0,159,510,1],[0,160,508,1],[0,161,506,1],[0,162,505,1],[0,163,503,1],[0,164,501,1],[0,165,499,1],[0,166,498,1],[0,167,496,1],[0,168,494,1],[0,169,492,1],[0,170,491,1],[0,171,489,1],[0,172,487,1],[0,173,485,1],[0,174,484,1],[0,175,482,1],[0,176,483,2],[0,178,484,2],[0,180,485,2],[0,182,486,2],[0,184,487,2],[0,186,488,2],[0,188,489,2],[0,190,490,1],[0,191,491,2],[0,193,492,1],[0,194,493,2],[0,196,494,2],[0,198,495,2],[0,200,496,2],[0,202,497,2],[0,204,498,2],[0,206,499,2],[0,208,500,2],[0,210,501,2],[0,212,502,2],[0,214,503,2],[0,216,504,2],[0,218,505,1],[0,219,506,1],[0,220,508,1],[0,221,511,1],[0,222,513,1],[0,223,515,1],[0,224,517,1],[0,225,519,1],[0,226,522,1],[0,227,524,1],[0,228,527,1],[0,229,529,1],[0,230,531,1],[0,231,533,1],[0,232,534,1],[0,233,535,1],[2,234,535,1],[3,235,535,1],[4,236,534,1],[6,237,532,1],[7,238,531,1],[8,239,530,3],[9,242,529,2],[11,244,527,1],[13,245,525,1],[14,246,524,1],[16,247,522,1],[18,248,520,1],[20,249,518,1],[22,250,516,1],[24,251,514,1],[26,252,512,1],[28,253,510,1],[30,254,508,1],[32,255,506,1],[34,256,504,1],[36,257,502,1],[38,258,500,1],[40,259,498,1],[41,260,497,1],[42,261,496,47],[43,308,495,10],[44,318,494,10],[43,328,495,17],[42,345,496,15],[41,360,497,15],[40,375,498,5],[41,380,497,5],[42,385,496,5],[43,390,495,5],[44,395,494,5],[45,400,493,4],[46,404,492,11],[47,415,491,7],[48,422,490,4],[48,426,123,1],[175,426,363,1],[48,427,65,1],[195,427,343,1],[48,428,62,1],[197,428,341,1],[49,429,57,1],[199,429,339,1],[49,430,53,1],[201,430,337,1],[49,431,50,1],[203,431,335,1],[49,432,46,1],[207,432,331,1],[51,433,41,1],[211,433,327,1],[58,434,30,1],[215,434,323,1],[67,435,18,1],[218,435,320,1],[75,436,6,1],[222,436,316,1],[226,437,312,1],[230,438,308,1],[232,439,306,1],[235,440,303,1],[238,441,300,1],[240,442,298,1],[243,443,295,1],[246,444,292,1],[249,445,289,1],[251,446,287,1],[255,447,283,1],[258,448,280,1],[260,449,278,1],[263,450,275,1],[264,451,274,1],[266,452,272,1],[267,453,271,1],[269,454,269,1],[270,455,268,1],[272,456,266,1],[273,457,265,1],[277,458,261,1],[281,459,257,1],[286,460,164,1],[461,460,77,1],[297,461,151,1],[308,462,138,1],[462,461,76,2],[319,463,124,1],[327,464,114,1],[334,465,105,1],[463,463,75,3]],[[32,0,485,1],[33,1,484,2],[34,3,483,6],[33,9,484,3],[32,12,485,4],[31,16,486,4],[30,20,487,4],[29,24,488,4],[28,28,489,3],[27,31,490,4],[26,35,491,4],[25,39,492,4],[24,43,493,4],[23,47,494,3],[22,50,495,4],[21,54,496,4],[20,58,497,4],[19,62,498,3],[18,65,499,4],[17,69,500,3],[16,72,501,4],[15,76,502,4],[14,80,503,3],[13,83,504,1],[12,84,505,2],[11,86,506,2],[10,88,507,1],[9,89,508,2],[8,91,509,1],[7,92,510,2],[6,94,511,1],[4,95,513,1],[2,96,515,1],[0,97,517,25],[1,122,516,2],[2,124,515,3],[1,127,516,3],[0,130,517,2],[0,132,1,1],[9,132,508,1],[10,133,507,1],[11,134,506,1],[12,135,505,2],[13,137,504,2],[14,139,503,2],[15,141,502,2],[16,143,501,2],[17,145,500,2],[18,147,499,1],[17,148,500,2],[16,150,501,2],[15,152,502,2],[14,154,503,2],[13,156,504,1],[12,157,505,2],[11,159,506,2],[10,161,507,2],[9,163,508,2],[8,165,509,1],[7,166,510,2],[6,168,511,2],[5,170,512,1],[3,171,514,1],[2,172,515,1],[0,173,517,61],[3,234,514,1],[5,235,512,1],[7,236,510,1],[9,237,508,1],[11,238,506,1],[14,239,503,1],[16,240,501,1],[19,241,498,1],[21,242,496,1],[23,243,494,1],[25,244,492,1],[26,245,491,1],[27,246,490,1],[29,247,488,1],[30,248,487,1],[32,249,485,1],[33,250,484,1],[34,251,483,1],[36,252,481,1],[37,253,480,1],[39,254,478,1],[40,255,477,1],[42,256,475,1],[43,257,474,1],[45,258,472,1],[47,259,470,1],[48,260,469,1],[50,261,467,1],[51,262,466,1],[53,263,464,1],[54,264,463,1],[56,265,461,1],[58,266,459,1],[60,267,457,10],[61,277,456,14],[62,291,455,11],[63,302,454,7],[64,309,453,4],[63,313,454,3],[62,316,455,2],[61,318,456,3],[60,321,457,3],[59,324,458,2],[58,326,459,3],[57,329,460,6],[56,335,461,5],[55,340,462,5],[54,345,463,5],[53,350,464,6],[52,356,465,7],[53,363,464,3],[54,366,463,4],[55,370,462,3],[56,373,461,3],[57,376,460,3],[58,379,459,3],[59,382,458,4],[60,386,457,3],[61,389,456,3],[62,392,455,4],[63,396,454,3],[64,399,453,3],[65,402,452,2],[66,404,451,1],[67,405,450,2],[68,407,449,1],[69,408,448,2],[70,410,447,1],[71,411,446,2],[72,413,445,1],[73,414,444,2],[74,416,443,1],[75,417,442,2],[76,419,441,1],[77,420,440,2],[78,422,439,1],[79,423,438,2],[80,425,437,3],[81,428,436,4],[82,432,435,4],[83,436,434,3],[84,439,433,4],[85,443,432,4],[86,447,431,3],[87,450,430,4],[88,454,429,3],[89,457,428,3],[90,460,427,1],[93,461,424,1],[97,462,420,1],[100,463,417,1],[104,464,413,1],[107,465,410,1],[119,466,398,1],[138,467,379,1],[140,468,377,1],[142,469,375,1],[144,470,373,1],[146,471,371,1],[148,472,115,1],[264,472,253,1],[150,473,107,1],[267,473,250,1],[153,474,97,1],[269,474,248,1],[155,475,89,1],[271,475,246,1],[157,476,82,1],[274,476,243,1]],[[0,0,444,2],[0,2,445,6],[0,8,446,5],[0,13,447,6],[0,19,448,5],[0,24,449,6],[0,30,450,6],[0,36,451,6],[0,42,452,7],[0,49,453,5],[0,54,454,3],[0,57,455,4],[0,61,456,3],[0,64,457,4],[0,68,458,3],[0,71,459,4],[0,75,460,3],[0,78,461,4],[0,82,462,3],[0,85,463,3],[0,88,464,3],[0,91,465,3],[0,94,466,3],[0,97,467,3],[0,100,468,1],[0,101,469,1],[0,102,470,1],[0,103,471,1],[0,104,472,1],[0,105,473,1],[0,106,474,1],[0,107,475,1],[0,108,476,1],[0,109,477,1],[0,110,478,1],[0,111,479,2],[0,113,480,1],[0,114,481,1],[0,115,482,1],[0,116,483,1],[0,117,484,1],[0,118,485,1],[0,119,486,1],[0,120,487,1],[0,121,488,1],[0,122,489,1],[0,123,490,1],[0,124,491,1],[0,125,492,2],[0,127,493,9],[0,136,492,32],[0,168,493,2],[0,170,492,2],[0,172,491,2],[0,174,490,1],[0,175,489,2],[0,177,488,1],[0,178,487,2],[0,180,486,1],[0,181,485,2],[0,183,484,1],[0,184,483,2],[0,186,482,2],[0,188,481,2],[0,190,480,1],[0,191,479,2],[0,193,478,2],[0,195,477,4],[0,199,478,1],[0,200,479,2],[0,202,480,1],[0,203,481,2],[0,205,482,1],[0,206,483,2],[0,208,484,3],[0,211,485,5],[0,216,484,3],[0,219,485,1],[0,220,489,1],[0,221,491,1],[0,222,492,1],[0,223,493,1],[0,224,495,1],[0,225,497,1],[0,226,498,1],[0,227,500,1],[0,228,501,1],[0,229,502,1],[0,230,503,1],[0,231,504,1],[0,232,509,189]],[[0,0,290,1],[428,0,16,1],[0,1,301,1],[425,1,20,1],[0,2,309,1],[423,2,22,1],[0,3,316,1],[421,3,24,1],[0,4,321,1],[419,4,26,1],[0,5,322,1],[417,5,28,1],[0,6,323,1],[415,6,30,1],[0,7,324,1],[413,7,32,1],[0,8,325,1],[411,8,33,1],[0,9,327,1],[409,9,35,1],[0,10,328,1],[408,10,36,1],[0,11,329,1],[406,11,38,1],[0,12,330,1],[404,12,40,1],[0,13,331,1],[402,13,42,1],[0,14,332,1],[400,14,43,1],[0,15,333,1],[398,15,45,1],[0,16,335,1],[396,16,47,1],[0,17,336,1],[394,17,49,1],[0,18,337,1],[393,18,50,1],[0,19,338,1],[391,19,52,1],[0,20,339,1],[389,20,53,1],[0,21,340,1],[387,21,55,1],[0,22,341,1],[0,23,342,1],[386,22,56,2],[0,24,343,1],[385,24,57,1],[0,25,345,1],[384,25,58,1],[0,26,346,1],[384,26,57,1],[0,27,347,1],[383,27,58,1],[0,28,348,1],[382,28,59,1],[0,29,349,1],[0,30,350,1],[381,29,60,2],[0,31,351,1],[380,31,61,1],[0,32,353,1],[0,33,354,1],[379,32,61,2],[0,34,355,1],[378,34,62,1],[0,35,357,1],[377,35,63,1],[0,36,360,1],[377,36,62,1],[0,37,363,1],[376,37,63,1],[0,38,365,1],[375,38,64,1],[0,39,368,1],[0,40,370,1],[374,39,65,2],[0,41,438,4],[0,45,437,5],[0,50,436,4],[0,54,435,5],[0,59,434,4],[0,63,433,5],[0,68,432,2],[0,70,435,1],[0,71,439,1],[0,72,444,1],[0,73,449,1],[0,74,453,1],[0,75,458,1],[0,76,462,1],[0,77,467,1],[0,78,471,1],[0,79,476,1],[0,80,480,1],[0,81,487,3],[0,84,488,3],[0,87,489,2],[0,89,490,3],[0,92,491,3],[0,95,492,3],[0,98,493,3],[0,101,494,3],[0,104,495,2],[0,106,496,3],[0,109,497,2],[0,111,498,3],[0,114,499,2],[0,116,500,3],[0,119,501,2],[0,121,502,3],[0,124,503,2],[0,126,504,3],[0,129,505,3],[0,132,506,2],[0,134,507,3],[0,137,508,3],[0,140,509,2],[0,142,510,4],[0,146,511,5],[0,151,512,2],[1,153,511,1],[2,154,510,1],[3,155,510,1],[4,156,509,1],[5,157,508,1],[6,158,507,2],[7,160,506,2],[7,162,507,4],[7,166,508,3],[6,169,509,1],[6,170,510,4],[6,174,511,4],[6,178,512,4],[6,182,513,3],[6,185,514,16],[7,201,513,2],[6,203,514,2],[5,205,515,2],[4,207,516,1],[3,208,517,2],[2,210,518,1],[1,211,519,2],[0,213,520,40],[3,253,517,1],[5,254,515,1],[6,255,514,1],[7,256,513,1],[9,257,511,1],[11,258,509,1],[12,259,508,1],[14,260,506,1],[15,261,505,1],[16,262,504,1],[17,263,503,1],[18,264,502,1],[24,265,496,1],[40,266,480,3],[41,269,479,5],[42,274,478,2],[43,276,477,3],[44,279,476,2],[45,281,475,2],[46,283,474,3],[47,286,473,2],[48,288,472,3],[49,291,471,2],[50,293,470,2],[51,295,469,2],[52,297,468,2],[53,299,467,2],[54,301,466,2],[55,303,465,2],[56,305,464,2],[57,307,463,2],[58,309,462,2],[59,311,461,2],[60,313,460,2],[61,315,459,2],[62,317,458,2],[63,319,457,2],[64,321,456,1],[65,322,455,2],[66,324,454,2],[67,326,453,2],[68,328,452,1],[67,329,453,4],[66,333,454,3],[65,336,455,3],[64,339,456,3],[63,342,457,3],[62,345,458,2],[61,347,459,1],[62,348,458,4],[63,352,457,4],[64,356,456,4],[65,360,455,4],[66,364,454,4],[67,368,453,4],[68,372,452,4],[69,376,451,4],[70,380,450,4],[71,384,449,5],[72,389,448,3],[73,392,447,3],[74,395,446,3],[75,398,445,3],[76,401,444,3],[77,404,443,3],[78,407,442,2],[79,409,441,2],[80,411,440,2],[81,413,439,3],[82,416,438,2],[83,418,437,2],[84,420,436,2],[85,422,435,3],[86,425,434,2],[87,427,433,2],[88,429,432,3],[89,432,431,2],[90,434,430,2],[91,436,429,3],[92,439,428,2],[93,441,427,3],[94,444,426,2],[95,446,425,2],[96,448,424,3],[97,451,423,2],[98,453,422,3],[99,456,421,2],[100,458,420,2]],[[0,0,340,1],[0,1,341,1],[0,2,343,1],[0,3,345,1],[0,4,347,1],[0,5,349,1],[0,6,351,1],[0,7,353,1],[0,8,354,1],[0,9,356,1],[0,10,358,1],[0,11,360,1],[0,12,362,1],[370,12,7,1],[0,13,364,1],[366,13,14,1],[0,14,384,1],[0,15,387,1],[0,16,391,1],[0,17,394,1],[0,18,398,1],[0,19,402,1],[0,20,406,1],[0,21,410,1],[0,22,414,1],[0,23,417,1],[0,24,421,1],[0,25,425,1],[0,26,429,1],[0,27,433,1],[0,28,437,1],[0,29,441,1],[0,30,444,1],[0,31,448,1],[0,32,452,1],[0,33,456,1],[0,34,457,239],[1,273,456,3],[2,276,455,2],[4,278,453,15],[3,293,454,24],[4,317,453,9],[5,326,452,9],[6,335,451,4],[7,339,450,3],[8,342,449,4],[9,346,448,5],[10,351,447,4],[11,355,446,5],[12,360,445,4],[13,364,444,5],[14,369,443,5],[15,374,442,4],[16,378,441,5],[17,383,440,5],[18,388,439,4],[19,392,438,2],[20,394,437,1],[21,395,436,1],[22,396,435,2],[23,398,434,1],[24,399,433,1],[25,400,432,1]]],"visibleBounds":[[1,2,486,382],[0,1,538,465],[0,1,517,476],[3,0,505,420],[0,0,520,457],[1,0,452,401]]},
  "incubator_throw":{"src":"assets/vfx/zombies/incubator.png","width":1448,"height":1086,"frameMs":70,"frames":[[11,168,253,225],[260,113,277,288],[526,48,270,344],[786,10,226,381],[1038,16,224,375],[1233,5,207,360]],"masks":[[[0,0,253,83],[0,83,252,1],[0,84,251,1],[0,85,249,1],[0,86,248,1],[0,87,247,1],[0,88,246,2],[0,90,245,2],[0,92,244,1],[0,93,243,2],[0,95,242,2],[0,97,241,1],[0,98,240,2],[0,100,239,2],[0,102,238,2],[0,104,237,3],[0,107,236,1],[0,108,237,3],[0,111,238,3],[0,114,239,3],[0,117,240,4],[0,121,241,4],[0,125,242,3],[0,128,243,3],[0,131,244,3],[0,134,245,2],[0,136,246,2],[0,138,247,2],[0,140,248,4],[0,144,247,2],[0,146,246,2],[0,148,245,1],[0,149,244,1],[0,150,243,2],[0,152,242,1],[0,153,241,2],[0,155,240,2],[0,157,239,2],[0,159,238,3],[0,162,237,2],[0,164,236,3],[0,167,235,3],[0,170,234,2],[0,172,233,3],[0,175,232,2],[0,177,231,1],[0,178,230,3],[0,181,229,2],[0,183,228,2],[0,185,227,17],[0,202,226,3],[0,205,225,3],[0,208,224,3],[0,211,223,3],[0,214,222,4],[0,218,221,6],[0,224,220,1]],[[13,0,246,1],[13,1,247,4],[13,5,248,2],[13,7,249,2],[13,9,250,1],[13,10,251,1],[13,11,252,2],[13,13,253,1],[13,14,254,2],[13,16,255,1],[13,17,256,1],[13,18,257,2],[13,20,258,1],[13,21,259,1],[12,22,260,14],[12,36,259,3],[12,39,260,5],[12,44,261,5],[12,49,262,4],[12,53,263,3],[13,56,262,3],[14,59,261,2],[14,61,262,1],[15,62,261,2],[15,64,262,1],[16,65,261,2],[17,67,260,4],[18,71,259,3],[19,74,258,3],[20,77,257,3],[21,80,256,3],[22,83,255,3],[23,86,254,3],[24,89,253,4],[25,93,252,2],[24,95,253,2],[23,97,254,1],[22,98,255,2],[21,100,256,2],[20,102,257,2],[19,104,258,2],[18,106,259,2],[17,108,260,2],[16,110,261,3],[15,113,262,2],[14,115,263,3],[13,118,264,3],[12,121,265,4],[11,125,266,3],[11,128,265,2],[10,130,266,1],[10,131,265,3],[9,134,266,1],[7,135,267,1],[6,136,268,1],[4,137,270,1],[3,138,271,1],[2,139,272,1],[0,140,274,12],[0,152,275,7],[0,159,276,3],[0,162,277,16],[0,178,276,2],[0,180,275,1],[0,181,274,1],[0,182,273,2],[0,184,272,1],[0,185,271,2],[0,187,270,1],[0,188,269,1],[0,189,268,2],[0,191,267,2],[0,193,266,14],[0,207,265,4],[0,211,264,5],[0,216,263,2],[0,218,262,3],[0,221,261,2],[0,223,260,3],[0,226,259,2],[0,228,258,3],[0,231,257,2],[0,233,256,2],[0,235,255,7],[0,242,256,4],[0,246,257,4],[0,250,258,2],[0,252,265,1],[0,253,270,1],[0,254,271,1],[0,255,272,2],[0,257,273,3],[0,260,274,3],[0,263,275,1],[0,264,276,2],[0,266,277,2],[0,268,276,1],[0,269,275,2],[0,271,273,1],[0,272,271,1],[0,273,250,2],[0,275,249,2],[0,277,248,2],[0,279,247,3],[0,282,246,2],[0,284,245,2],[0,286,244,2]],[[0,0,270,79],[1,79,269,2],[2,81,268,1],[3,82,267,1],[4,83,266,2],[5,85,265,1],[6,86,264,15],[5,101,265,3],[6,104,264,5],[7,109,263,5],[8,114,262,4],[9,118,261,8],[10,126,260,3],[11,129,259,9],[12,138,258,10],[12,148,257,2],[12,150,256,2],[12,152,255,2],[12,154,254,6],[11,160,256,6],[12,166,255,9],[12,175,256,5],[12,180,257,5],[12,185,258,4],[11,189,259,4],[10,193,260,3],[9,196,261,4],[8,200,262,14],[8,214,261,3],[9,217,259,4],[9,221,258,3],[10,224,256,3],[11,227,254,3],[12,230,253,1],[12,231,252,2],[13,233,251,2],[14,235,250,1],[14,236,249,1],[13,237,250,4],[12,241,251,1],[11,242,251,1],[10,243,252,2],[9,245,253,1],[8,246,253,1],[7,247,254,2],[6,249,255,1],[5,250,256,1],[5,251,255,1],[4,252,256,1],[3,253,257,1],[2,254,258,2],[1,256,259,1],[1,257,258,1],[0,258,259,2],[0,260,258,1],[0,261,257,1],[0,262,255,1],[0,263,253,1],[0,264,251,1],[0,265,249,1],[0,266,247,1],[0,267,245,1],[0,268,243,1],[0,269,240,1],[0,270,238,1],[0,271,236,1],[0,272,234,1],[0,273,231,1],[0,274,229,1],[0,275,227,8],[0,283,226,7],[0,290,225,5],[0,295,224,5],[0,300,223,5],[0,305,222,5],[0,310,221,5],[0,315,220,3],[4,318,216,1],[5,319,215,1],[6,320,213,2],[7,322,212,2],[7,324,211,1],[8,325,210,3],[9,328,209,1],[10,329,207,2],[11,331,206,2],[10,333,207,1],[9,334,207,2],[7,336,209,1],[5,337,211,1],[0,338,215,5],[0,343,214,1]],[[49,0,177,2],[50,2,176,10],[51,12,175,29],[52,41,174,4],[53,45,173,6],[54,51,172,7],[55,58,171,2],[54,60,172,5],[53,65,173,6],[52,71,174,6],[51,77,175,6],[50,83,176,7],[49,90,177,7],[48,97,178,3],[47,100,179,2],[46,102,180,1],[45,103,181,2],[44,105,182,1],[43,106,183,2],[42,108,184,1],[41,109,185,2],[40,111,186,2],[39,113,187,2],[38,115,188,3],[37,118,189,2],[36,120,190,2],[35,122,191,3],[34,125,192,3],[33,128,193,3],[32,131,194,3],[31,134,195,2],[30,136,196,3],[29,139,197,4],[28,143,198,3],[27,146,199,2],[26,148,200,3],[25,151,201,3],[24,154,202,2],[23,156,203,3],[22,159,204,3],[21,162,205,4],[20,166,206,6],[19,172,207,3],[18,175,208,1],[17,176,209,1],[16,177,210,1],[15,178,211,2],[14,180,212,1],[13,181,213,1],[12,182,214,1],[11,183,215,2],[10,185,216,1],[9,186,217,2],[8,188,218,2],[7,190,219,2],[6,192,220,6],[7,198,219,15],[8,213,218,5],[9,218,217,5],[10,223,216,5],[11,228,215,5],[12,233,214,2],[12,235,213,1],[12,236,211,2],[12,238,210,1],[11,239,211,1],[11,240,210,1],[10,241,211,1],[11,242,209,2],[11,244,208,2],[11,246,207,2],[11,248,206,1],[10,249,206,2],[10,251,205,1],[9,252,206,1],[9,253,205,2],[8,255,205,2],[8,257,204,2],[7,259,204,2],[7,261,203,1],[6,262,203,2],[6,264,202,1],[5,265,203,1],[5,266,202,2],[5,268,201,1],[4,269,202,1],[4,270,201,1],[4,271,200,2],[4,273,199,1],[3,274,200,1],[3,275,199,2],[3,277,198,1],[3,278,197,2],[2,280,197,2],[2,282,196,2],[1,284,196,1],[1,285,195,4],[0,289,195,10],[0,299,196,2],[0,301,195,9],[0,310,194,3],[0,313,193,4],[0,317,192,4],[0,321,191,4],[0,325,190,3],[0,328,189,4],[0,332,188,12],[0,344,189,18],[0,362,188,1],[0,363,186,1],[0,364,184,1],[0,365,182,1],[0,366,180,1],[0,367,178,1],[0,368,176,1],[0,369,174,1],[0,370,173,1],[0,371,171,1],[0,372,169,1],[0,373,167,1],[0,374,165,1],[0,375,163,1],[0,376,161,1],[0,377,160,1],[0,378,158,1],[0,379,156,1],[0,380,154,1]],[[45,0,179,1],[44,1,180,1],[43,2,181,2],[42,4,182,1],[41,5,183,2],[40,7,184,2],[39,9,185,1],[38,10,186,2],[37,12,187,3],[36,15,188,3],[35,18,189,3],[34,21,190,2],[33,23,191,3],[32,26,192,4],[31,30,193,3],[30,33,194,3],[29,36,195,3],[28,39,196,2],[28,41,194,1],[27,42,194,1],[27,43,192,1],[27,44,190,1],[26,45,190,1],[26,46,189,1],[26,47,187,1],[26,48,186,1],[25,49,186,1],[25,50,185,1],[25,51,184,1],[24,52,185,1],[24,53,184,1],[24,54,183,1],[23,55,184,1],[23,56,183,3],[22,59,183,3],[21,62,184,4],[20,66,185,1],[20,67,184,1],[20,68,183,1],[20,69,182,1],[19,70,182,1],[19,71,181,1],[19,72,180,1],[18,73,180,2],[18,75,178,1],[17,76,179,1],[17,77,178,2],[16,79,179,3],[15,82,179,3],[14,85,180,1],[14,86,179,3],[13,89,179,3],[13,92,178,1],[12,93,179,2],[12,95,178,2],[11,97,179,2],[11,99,178,3],[12,102,176,2],[13,104,175,3],[14,107,175,2],[15,109,174,2],[16,111,173,3],[17,114,172,2],[18,116,171,2],[19,118,170,3],[20,121,170,3],[20,124,171,3],[20,127,172,1],[19,128,173,1],[19,129,174,1],[19,130,175,2],[19,132,176,1],[19,133,177,1],[18,134,178,1],[18,135,179,1],[18,136,180,1],[18,137,181,1],[17,138,183,1],[17,139,184,1],[17,140,185,1],[17,141,186,1],[17,142,187,1],[16,143,189,1],[16,144,190,1],[16,145,191,1],[16,146,192,1],[16,147,194,1],[16,148,195,1],[15,149,197,1],[15,150,198,1],[15,151,200,1],[15,152,201,1],[15,153,202,1],[15,154,204,1],[14,155,206,1],[14,156,207,1],[14,157,208,1],[14,158,210,2],[13,160,211,3],[13,163,210,3],[12,166,211,6],[13,172,210,5],[13,177,209,1],[14,178,208,2],[14,180,207,2],[14,182,206,1],[15,183,205,1],[15,184,204,2],[15,186,203,3],[15,189,202,1],[16,190,201,1],[15,191,201,2],[15,193,200,1],[14,194,201,2],[13,196,201,1],[12,197,202,2],[11,199,202,1],[10,200,202,1],[9,201,202,1],[8,202,202,1],[7,203,202,1],[6,204,202,1],[6,205,201,1],[5,206,201,1],[4,207,201,1],[3,208,201,1],[2,209,201,1],[1,210,201,1],[0,211,201,1],[0,212,200,1],[0,213,199,1],[0,214,198,1],[0,215,197,1],[0,216,196,1],[0,217,195,1],[0,218,194,1],[0,219,193,1],[0,220,192,1],[0,221,191,1],[0,222,190,1],[0,223,189,1],[0,224,188,1],[0,225,187,1],[0,226,186,3],[0,229,185,4],[0,233,184,3],[0,236,185,1],[0,237,186,1],[0,238,187,1],[0,239,188,1],[0,240,189,1],[0,241,191,1],[0,242,192,1],[0,243,193,1],[0,244,194,1],[0,245,195,1],[0,246,196,1],[0,247,197,1],[0,248,198,1],[0,249,199,1],[0,250,200,1],[0,251,201,1],[0,252,202,1],[0,253,203,1],[0,254,204,1],[0,255,205,1],[0,256,206,1],[0,257,207,1],[0,258,208,1],[0,259,209,1],[0,260,210,1],[0,261,211,1],[0,262,212,1],[0,263,213,1],[0,264,214,1],[0,265,216,2],[0,267,217,1],[0,268,218,1],[0,269,219,1],[0,270,220,1],[0,271,221,1],[0,272,222,1],[0,273,223,1],[0,274,224,25],[0,299,223,1],[0,300,222,1],[0,301,220,1],[0,302,219,1],[0,303,218,1],[0,304,216,1],[0,305,214,1],[0,306,213,1],[0,307,212,1],[0,308,213,9],[0,317,214,1],[0,318,213,4],[0,322,212,3],[0,325,214,1],[0,326,215,1],[0,327,217,1],[0,328,219,1],[0,329,221,1],[0,330,222,1],[0,331,224,44]],[[72,0,135,30],[73,30,134,3],[72,33,135,1],[69,34,138,1],[67,35,140,1],[64,36,143,1],[62,37,145,1],[59,38,148,1],[57,39,150,1],[55,40,152,1],[52,41,155,1],[50,42,157,1],[47,43,160,1],[45,44,162,1],[42,45,165,1],[40,46,167,1],[38,47,169,1],[35,48,172,1],[33,49,174,1],[31,50,176,1],[29,51,178,1],[27,52,180,1],[26,53,181,1],[24,54,183,1],[22,55,185,1],[21,56,186,1],[20,57,187,1],[18,58,189,1],[17,59,190,1],[16,60,191,1],[15,61,192,1],[14,62,193,2],[13,64,194,1],[12,65,195,2],[11,67,196,3],[10,70,197,8],[9,78,198,1],[8,79,199,1],[7,80,200,1],[6,81,201,1],[5,82,202,1],[4,83,203,1],[3,84,204,2],[1,86,206,2],[0,88,207,56],[1,144,206,2],[2,146,205,1],[3,147,204,1],[4,148,203,1],[5,149,202,1],[6,150,201,1],[7,151,200,1],[8,152,199,1],[9,153,198,1],[10,154,197,1],[11,155,196,1],[12,156,195,1],[13,157,194,1],[15,158,192,1],[16,159,191,1],[17,160,190,1],[18,161,189,1],[20,162,187,1],[21,163,186,1],[22,164,185,1],[24,165,183,1],[25,166,182,1],[26,167,181,1],[27,168,180,1],[29,169,178,5],[28,174,179,14],[27,188,180,3],[26,191,181,2],[25,193,182,2],[24,195,183,2],[23,197,184,3],[22,200,185,2],[21,202,186,2],[20,204,187,3],[19,207,188,3],[18,210,189,1],[17,211,190,1],[16,212,191,1],[15,213,192,1],[14,214,193,1],[13,215,194,1],[12,216,195,1],[11,217,196,1],[10,218,197,1],[9,219,198,1],[8,220,199,1],[7,221,200,1],[6,222,201,1],[5,223,202,1],[4,224,203,1],[3,225,204,1],[2,226,205,1],[1,227,206,1],[0,228,207,29],[1,257,206,1],[2,258,205,1],[3,259,204,1],[4,260,203,1],[5,261,202,1],[6,262,201,1],[7,263,200,1],[8,264,199,1],[9,265,198,1],[10,266,197,1],[11,267,196,1],[12,268,195,1],[13,269,194,1],[14,270,193,1],[15,271,192,1],[16,272,191,1],[17,273,190,1],[18,274,189,1],[19,275,188,1],[21,276,186,2],[22,278,185,1],[23,279,184,1],[24,280,183,1],[25,281,182,1],[26,282,181,1],[27,283,180,1],[28,284,179,1],[29,285,178,1],[30,286,177,2],[31,288,176,1],[32,289,175,2],[33,291,174,2],[34,293,173,2],[35,295,172,2],[36,297,171,1],[35,298,172,2],[34,300,173,2],[33,302,174,1],[32,303,175,2],[31,305,176,2],[30,307,177,2],[29,309,178,1],[28,310,179,1],[27,311,180,1],[25,312,182,1],[24,313,183,1],[23,314,184,1],[21,315,186,1],[19,316,188,1],[18,317,189,1],[17,318,190,1],[18,319,189,9],[19,328,188,1],[18,329,189,4],[17,333,190,3],[19,336,188,1],[20,337,187,1],[22,338,185,1],[24,339,183,1],[26,340,181,1],[27,341,180,1],[29,342,178,1],[31,343,176,1],[33,344,174,1],[34,345,173,1],[35,346,172,2],[34,348,173,3],[33,351,174,5],[32,356,175,4]]],"visibleBounds":[[1,0,251,225],[0,1,276,286],[6,0,264,342],[0,1,226,377],[1,0,220,373],[1,1,205,359]]},
  "incubator_fall":{"src":"assets/vfx/zombies/incubator.png","width":1448,"height":1086,"frameMs":60,"frames":[[155,433,80,150],[496,422,129,203],[796,423,203,228],[1091,422,346,238],[17,632,331,247],[369,652,374,229],[739,667,355,222],[1097,709,340,161],[14,904,353,165],[388,941,333,127],[754,946,319,116],[1104,955,317,106]],"masks":[[[0,0,80,150]],[[0,0,129,203]],[[11,0,192,1],[8,1,195,1],[6,2,197,1],[3,3,200,1],[0,4,203,223],[0,227,201,1]],[[62,0,284,1],[61,1,285,1],[60,2,286,1],[59,3,287,2],[58,5,288,1],[57,6,289,1],[56,7,290,1],[55,8,291,2],[54,10,292,1],[53,11,293,1],[52,12,294,1],[51,13,295,2],[50,15,296,1],[49,16,297,1],[48,17,298,1],[46,18,300,1],[44,19,302,1],[42,20,304,1],[39,21,307,1],[37,22,309,1],[34,23,312,1],[31,24,315,1],[14,25,332,1],[6,26,340,1],[0,27,346,211]],[[0,0,331,247]],[[21,0,352,4],[20,4,353,3],[19,7,354,3],[18,10,355,1],[17,11,356,2],[16,13,358,1],[15,14,359,2],[14,16,360,2],[13,18,361,1],[12,19,362,2],[11,21,363,1],[10,22,364,2],[9,24,365,2],[8,26,366,1],[7,27,367,2],[6,29,368,1],[5,30,369,5],[4,35,370,6],[3,41,371,5],[2,46,372,4],[1,50,373,5],[0,55,374,4],[0,59,373,3],[0,62,372,3],[0,65,371,3],[0,68,370,3],[0,71,369,3],[0,74,368,3],[0,77,367,3],[0,80,366,3],[0,83,365,3],[0,86,364,3],[0,89,363,1],[0,90,364,5],[0,95,365,4],[0,99,366,2],[0,101,367,1],[0,102,368,2],[0,104,369,1],[0,105,370,1],[0,106,371,1],[0,107,372,1],[0,108,373,1],[0,109,374,46],[0,155,373,2],[0,157,372,1],[0,158,371,1],[0,159,370,6],[0,165,369,1],[0,166,368,1],[0,167,367,1],[0,168,366,2],[0,170,365,6],[0,176,364,5],[0,181,363,3],[0,184,362,2],[0,186,361,2],[0,188,360,3],[0,191,359,2],[0,193,358,1],[0,194,357,2],[0,196,356,1],[0,197,355,1],[0,198,356,2],[0,200,357,2],[0,202,358,2],[0,204,359,2],[0,206,360,2],[0,208,361,2],[0,210,362,2],[0,212,363,1],[0,213,364,2],[0,215,365,2],[0,217,366,1],[0,218,367,2],[0,220,368,2],[0,222,369,2],[0,224,370,2],[0,226,371,1],[0,227,372,2]],[[4,0,86,1],[181,0,152,1],[4,1,89,1],[179,1,155,1],[4,2,92,1],[178,2,158,1],[4,3,94,1],[176,3,162,1],[4,4,96,1],[175,4,164,1],[4,5,99,1],[173,5,167,1],[4,6,102,1],[172,6,169,1],[4,7,104,1],[171,7,170,1],[4,8,106,1],[170,8,172,1],[5,9,107,1],[169,9,174,1],[5,10,109,1],[167,10,177,1],[5,11,111,1],[166,11,179,1],[6,12,111,1],[165,12,181,1],[6,13,113,1],[164,13,183,1],[6,14,115,1],[163,14,185,1],[7,15,115,1],[162,15,187,1],[7,16,117,1],[160,16,189,1],[7,17,119,1],[159,17,191,1],[8,18,124,1],[152,18,199,1],[8,19,131,1],[146,19,206,1],[8,20,345,1],[9,21,344,1],[9,22,345,1],[9,23,346,1],[10,24,345,1],[9,25,346,3],[8,28,347,3],[7,31,348,4],[6,35,349,3],[5,38,350,3],[4,41,351,3],[3,44,352,3],[2,47,353,3],[1,50,354,3],[0,53,355,38],[1,91,354,1],[2,92,353,1],[3,93,352,1],[4,94,351,1],[5,95,350,1],[6,96,349,1],[7,97,348,1],[8,98,347,1],[9,99,346,1],[10,100,345,1],[11,101,344,1],[12,102,343,2],[13,104,342,3],[14,107,341,3],[15,110,340,2],[16,112,339,3],[17,115,338,2],[18,117,337,2],[19,119,336,4],[18,123,337,1],[17,124,338,1],[16,125,339,1],[15,126,340,2],[14,128,341,1],[13,129,342,1],[12,130,343,1],[11,131,344,1],[10,132,345,1],[9,133,346,1],[8,134,347,1],[7,135,348,1],[6,136,349,1],[5,137,350,2],[4,139,351,1],[3,140,352,1],[3,141,351,1],[2,142,352,1],[1,143,353,1],[0,144,354,1],[0,145,353,6],[0,151,352,6],[0,157,351,5],[0,162,352,2],[0,164,353,1],[0,165,354,3],[0,168,353,2],[0,170,352,2],[0,172,351,2],[0,174,350,3],[0,177,349,1],[0,178,348,2],[0,180,347,2],[0,182,346,2],[0,184,345,2],[0,186,344,3],[0,189,343,2],[0,191,342,3],[0,194,341,3],[0,197,340,3],[0,200,339,3],[0,203,338,3],[0,206,337,3],[0,209,336,2],[1,211,335,1],[2,212,333,2],[3,214,331,1],[3,215,332,1],[4,216,331,2],[5,218,330,1],[5,219,331,1],[6,220,330,2]],[[18,0,322,1],[17,1,323,6],[18,7,322,6],[19,13,321,11],[18,24,322,8],[17,32,323,10],[16,42,324,11],[15,53,325,11],[14,64,326,10],[13,74,327,1],[12,75,328,1],[11,76,329,1],[10,77,330,2],[9,79,331,1],[8,80,332,1],[7,81,333,1],[6,82,334,2],[5,84,335,1],[4,85,336,1],[3,86,337,2],[1,88,339,1],[0,89,340,72]],[[162,0,79,1],[161,1,90,1],[85,2,13,1],[160,2,100,1],[81,3,20,1],[159,3,108,1],[278,3,5,1],[352,3,1,1],[77,4,26,1],[152,4,132,1],[348,4,5,1],[73,5,33,1],[140,5,146,1],[287,5,66,1],[70,6,39,1],[127,6,226,1],[67,7,47,1],[116,7,237,1],[57,8,296,1],[51,9,302,1],[49,10,304,1],[46,11,307,1],[0,12,6,1],[44,12,309,1],[0,13,28,1],[40,13,313,1],[0,14,353,151]],[[0,0,333,127]],[[0,0,319,116]],[[0,0,317,106]]],"visibleBounds":[[2,8,78,141],[0,1,129,201],[1,5,202,223],[2,9,343,229],[0,1,331,245],[1,0,373,228],[0,1,355,220],[0,1,340,160],[0,2,352,163],[1,1,332,125],[1,1,313,114],[0,0,317,105]]}
};
const zeroCaseZombieSheetLoads=new Map();
// 已定案音效原速時軸；其他喪屍保持原幀停留，全部圖集幀保留。
const ZERO_CASE_ZOMBIE_ATTACK_TIMING={
  infected:{frames:[60,60,60,60,60,60],motion:[[0,0,0,1],[60,-.3,-2,.97],[120,1,3,1.04],[180,.7,2,1.02],[360,0,0,1]]},
  feral:{frames:[60,60,60,60,60,60,60,60],motion:[[0,0,0,1],[80,-.45,-3,.95],[160,1.2,4,1.07],[240,.8,2,1.03],[480,0,0,1]]},
  harvester:{frames:[60,60,60,60,60,60,60,60,60,60,60,60],motion:[[0,0,0,1],[120,-.4,-4,.96],[240,1,5,1.05],[360,.7,3,1.03],[720,0,0,1]]},
  experiment:{sound:'experimentAttack',frames:[160,160,160,100,50,50,100,120,150,160,200,220],impact:630,
    motion:[[0,0,0,1],[350,-.5,-2,.96],[480,-.5,-2,.96],[630,1,3,1.05],[710,1,3,1.05],[950,-.15,-1,.99],[1150,0,0,1],[1630,0,0,1]]},
  incubator_throw:{sound:'incubatorThrow',frames:[550,650,600,200,220,280],
    motion:[[0,0,0,1],[450,-.35,-2,.97],[800,.4,2,1.02],[1500,.1,0,1],[1800,-.6,-3,.96],[2000,1,3,1.05],[2100,1,3,1.05],[2360,0,0,1],[2500,0,0,1]]},
  incubator_fall:{sound:'incubatorFall',frames:[30,30,30,70,100,120,140,160,200,280,380,400],impact:140}
};
function zombieAttackPictureMotion(enemy,phase,targetSlot,timing,beforeHp,animations){
  // 不支援 Web Animations 的瀏覽器仍完整播放圖集與音效，不寫入永久樣式。
  if(typeof window.Element?.prototype?.animate!=='function')return animations;
  const from=Number(enemy?.slot||0),aim=phase==='throw'?Number(enemy?._artilleryTargetSlot||targetSlot):Number(targetSlot),sourceCell=combatFxCell(from),targetCell=combatFxCell(aim);
  const sourceVisible=window.ZERO_CASE_VISIBILITY?.isCurrentlyVisible?.(S.combatMap,from)!==false;
  if(timing.motion&&sourceCell&&targetCell&&sourceVisible){
    window.ZERO_CASE_SHOOTING_VISUALS?.face?.(from,aim);
    const picture=document.querySelector?.('#grid .cell[data-grid-slot="'+from+'"] .enemyUnit img');
    if(picture?.animate){
      const dx=targetCell.left+targetCell.width/2-sourceCell.left-sourceCell.width/2,dy=targetCell.top+targetCell.height/2-sourceCell.top-sourceCell.height/2;
      const distance=Math.hypot(dx,dy)||1,reach=Math.min(12,sourceCell.width*.18,sourceCell.height*.18),duration=timing.frames.reduce((a,b)=>a+b,0);
      const keys=timing.motion.map(([ms,push,turn,scale])=>({offset:ms/duration,translate:(dx/distance*reach*push)+'px '+(dy/distance*reach*push)+'px',rotate:turn+'deg',scale:String(scale)}));
      animations.push(picture.animate(keys,{duration,easing:'linear',fill:'none'}));
    }
  }
  // 受擊只作視覺回彈；真正HP／五格十字命中仍由原AI擁有。
  if(timing.impact&&Number(S.hp)<beforeHp){
    let inBlast=Number(targetSlot)===Number(S.playerSlot);
    if(phase==='fall'&&!inBlast){const a=window.gridRC?.(Number(targetSlot)),b=window.gridRC?.(Number(S.playerSlot));inBlast=!!a&&!!b&&Math.abs(a.r-b.r)+Math.abs(a.c-b.c)<=1;}
    const cell=inBlast?combatFxCell(Number(S.playerSlot)):null,picture=cell?document.querySelector?.('#grid .cell[data-grid-slot="'+Number(S.playerSlot)+'"] .playerUnit img'):null;
    if(picture?.animate){const kick=Math.min(6,cell.height*.08);animations.push(picture.animate([
      {offset:0,translate:'0px 0px',rotate:'0deg',scale:'1'},
      {offset:.2,translate:'0px '+kick+'px',rotate:'-2deg',scale:'.97'},
      {offset:.4,translate:'0px '+kick+'px',rotate:'-2deg',scale:'.97'},
      {offset:1,translate:'0px 0px',rotate:'0deg',scale:'1'}
    ],{duration:300,delay:timing.impact,easing:'ease-out',fill:'none'}));}
  }
  return animations;
}
let zeroCaseZombieClipSerial=0;
function loadZombieVfxSheet(src){
  if(zeroCaseZombieSheetLoads.has(src))return zeroCaseZombieSheetLoads.get(src);
  const pending=new Promise(resolve=>{
    let done=false,timer;const img=new Image();
    const finish=ok=>{if(done)return;done=true;clearTimeout(timer);img.onload=null;img.onerror=null;resolve(ok);};
    timer=setTimeout(()=>finish(false),1500);
    img.onload=()=>finish(Number(img.naturalWidth)>0);img.onerror=()=>finish(false);img.src=src;
  });
  zeroCaseZombieSheetLoads.set(src,pending);
  pending.then(ok=>{if(!ok&&zeroCaseZombieSheetLoads.get(src)===pending)zeroCaseZombieSheetLoads.delete(src);});
  return pending;
}
function zombieVfxAnchor(enemy,phase,slot,rect){
  const center={x:rect.width/2,y:rect.height/2};
  if(String(enemy?.type)!=='incubator'||phase!=='throw')return center;
  const picture=document.querySelector?.('#grid .cell[data-grid-slot="'+slot+'"] .enemyUnit img');
  const body=picture?.getBoundingClientRect();if(!body||!(body.width>0&&body.height>0))return center;
  const x=body.left+body.width/2-rect.left,y=body.top+body.height/2-rect.top;
  return x>0&&x<rect.width&&y>0&&y<rect.height?{x,y}:center;
}
function zombieVfxDirection(from,to){
  const a=combatFxCell(Number(from)),b=combatFxCell(Number(to));if(!a||!b)return 0;
  const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2;
  return dx||dy?Math.atan2(dy,dx)*180/Math.PI:0;
}
async function playEnemyAttackPictureFx(enemy,phase,targetSlot){
  const animations=[],map=S.combatMap;let timer=null;window.ZERO_CASE_SHOOTING_VISUALS?.face?.(Number(enemy?.slot),Number(targetSlot));
  const cleanup=()=>{clearTimeout(timer);for(const a of animations){try{a.cancel();}catch(_){}}};
  try{
    if(!S.combat||window.ZERO_CASE_VISIBILITY?.isCurrentlyVisible?.(map,Number(enemy?.slot))===false)return;
    const throwing=enemy?.type==='arsonist'&&phase==='throw',melee=phase==='melee',duration=throwing?500:melee?360:({pistol:300,shotgun:360,oldhunter:420}[String(enemy?.type)]||300);
    const motion=throwing?[[0,0,0,1],[170,-.65,-12,.97],[270,-.5,-8,.98],[330,1.35,9,1.04],[430,.4,3,1.01],[500,0,0,1]]:melee?[[0,0,0,1],[60,-.35,-3,.96],[120,1,5,1.05],[200,.65,2,1.02],[duration,0,0,1]]:
      [[0,0,0,1],[35,-(enemy?.type==='shotgun'?1:.7),-3,.97],[90,-.4,-1,.99],[duration,0,0,1]];
    zombieAttackPictureMotion(enemy,phase,targetSlot,{frames:[duration],motion},Number(S.hp),animations);
    if(!animations.length)return;
    await new Promise(resolve=>{let elapsed=0;const tick=()=>{if(!S.combat||S.combatMap!==map||!combatFxCell(Number(enemy?.slot))||window.ZERO_CASE_VISIBILITY?.isCurrentlyVisible?.(map,Number(enemy?.slot))===false||elapsed>=duration){resolve();return;}const step=Math.min(30,duration-elapsed);elapsed+=step;timer=setTimeout(tick,step);};tick();});
  }catch(_){}finally{cleanup();}
}
window.playEnemyAttackPictureFx=playEnemyAttackPictureFx;
async function playZombieAttackFx(enemy,phase,targetSlot,options={}){
  let outer=null,timer=null,impactTimer=null,finish=null,sound=null,animations=[];
  const surfaces=[],group=options.group||{cancelled:false};
  const beforeHp=Number(S.hp);
  const cleanup=()=>{if(!options.spreadChild)group.cancelled=true;clearTimeout(timer);clearTimeout(impactTimer);for(const animation of animations){try{animation.cancel();}catch(_){}}try{sound?.stop?.();}catch(_){}for(const surface of surfaces)surface.outer.remove();outer?.remove();};
  try{
    const type=String(enemy?.type||''),key=type==='incubator'?'incubator_'+phase:type;
    const cfg=ZERO_CASE_ZOMBIE_VFX[key],slot=Number(type==='incubator'&&phase==='throw'?(enemy?.slot||targetSlot):targetSlot),map=S.combatMap,throwTarget=Number(enemy?._artilleryTargetSlot||targetSlot);
    // 正式AI傳入相同傷害十字；已鎖定腐殖演出不依賴命中或玩家目前視野。
    const completeFall=type==='incubator'&&phase==='fall'&&(Array.isArray(options.spreadSlots)||options.spreadChild);
    const visible=()=>completeFall||slot===Number(S.playerSlot)||window.ZERO_CASE_VISIBILITY?.isCurrentlyVisible?.(map,slot)!==false;
    if(!cfg||!S.combat||!combatFxCell(slot)||!visible())return;
    if(!await loadZombieVfxSheet(cfg.src)||!S.combat||S.combatMap!==map||!visible())return;
    const layer=ensureCombatFxLayer();if(!layer)return;
    outer=document.createElement('div');outer.className='zeroCaseZombieVfx';outer.dataset.phase=phase;outer.dataset.slot=String(slot);
    Object.assign(outer.style,{position:'absolute',overflow:'hidden',pointerEvents:'none',zIndex:'2010'});
    const frame=document.createElement('div'),img=document.createElement('img');img.src=cfg.src;img.alt='';img.draggable=false;
    Object.assign(frame.style,{position:'absolute',overflow:'hidden',pointerEvents:'none'});
    Object.assign(img.style,{position:'absolute',maxWidth:'none',maxHeight:'none',pointerEvents:'none'});
    frame.appendChild(img);outer.appendChild(frame);
    // 原圖各幀間距不規則；以內容歸屬遮罩隔離相鄰幀，不修改原始 PNG。
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('width','0');svg.setAttribute('height','0');svg.setAttribute('aria-hidden','true');svg.style.position='absolute';
    const defs=document.createElementNS('http://www.w3.org/2000/svg','defs'),clips=[];
    const clipPrefix='zcZombieClip'+(++zeroCaseZombieClipSerial)+'_';
    cfg.frames.forEach((f,i)=>{
      const clip=document.createElementNS('http://www.w3.org/2000/svg','clipPath'),path=document.createElementNS('http://www.w3.org/2000/svg','path'),id=clipPrefix+i;
      clip.setAttribute('id',id);clip.setAttribute('clipPathUnits','objectBoundingBox');
      path.setAttribute('d',cfg.masks[i].map(([x,y,w,h])=>{const nx=x/f[2],ny=y/f[3],ex=(x+w)/f[2],ey=(y+h)/f[3];return 'M'+nx+' '+ny+'H'+ex+'V'+ey+'H'+nx+'Z';}).join(''));
      clip.appendChild(path);defs.appendChild(clip);clips.push(id);
    });
    svg.appendChild(defs);outer.appendChild(svg);layer.appendChild(outer);
    if(options.clawSound&&typeof playClawSound==='function')playClawSound();
    surfaces.push({slot,outer,frame,img});
    // 同一正式十字共用一條時軸及同一次繪製，鏡頭移動時五格一同更新。
    if(completeFall&&!options.spreadChild){
      for(const neighbor of [...new Set(options.spreadSlots.map(Number))]){
        if(neighbor===slot||!combatFxCell(neighbor))continue;
        const childOuter=document.createElement('div'),childFrame=document.createElement('div'),childImg=document.createElement('img');
        childOuter.className=outer.className;childOuter.dataset.phase=phase;childOuter.dataset.slot=String(neighbor);
        Object.assign(childOuter.style,{position:'absolute',overflow:'hidden',pointerEvents:'none',zIndex:'2010'});
        Object.assign(childFrame.style,{position:'absolute',overflow:'hidden',pointerEvents:'none'});
        Object.assign(childImg.style,{position:'absolute',maxWidth:'none',maxHeight:'none',pointerEvents:'none'});
        childImg.src=cfg.src;childImg.alt='';childImg.draggable=false;
        childFrame.appendChild(childImg);childOuter.appendChild(childFrame);layer.appendChild(childOuter);
        surfaces.push({slot:neighbor,outer:childOuter,frame:childFrame,img:childImg});
      }
    }
    const drawFrame=(index,descent)=>{
      for(const surface of surfaces){
      const {slot,outer,frame,img}=surface;
      const r=combatFxCell(slot);if(!r){outer.style.display='none';continue;}outer.style.display='block';
      const [x,y,w,h]=cfg.frames[index],[vx,vy,vw,vh]=cfg.visibleBounds[index],anchor=zombieVfxAnchor(enemy,phase,slot,r);
      // 對齊可見主體中心，逐幀放大；透明留白由既有單格外框裁切。
      const availableW=2*Math.min(anchor.x,r.width-anchor.x),availableH=2*Math.min(anchor.y,r.height-anchor.y);
      // 原投擲素材由左下往右上約60度；地面擴散固定0度，不能沿鄰格方向立起。
      const angle=type==='experiment'?zombieVfxDirection(enemy?.slot,slot):type==='incubator'&&phase==='throw'?zombieVfxDirection(enemy?.slot,throwTarget)+60:0;
      const radians=angle*Math.PI/180,c=Math.abs(Math.cos(radians)),s=Math.abs(Math.sin(radians));
      let scale=Math.min(availableW*.98/(vw*c+vh*s),availableH*.98/(vw*s+vh*c));
      if(!(scale>0)){outer.style.display='none';continue;}
      const falling=type==='incubator'&&phase==='fall'&&index<3;
      const drop=falling?(descent??(-.4*Math.pow(1-index/3,2))):0,pad=falling?r.height*2:0,top=r.top-pad,height=r.height+pad;
      if(falling)scale=Math.min(r.width*.35/vw,r.height*.45/vh);
      Object.assign(outer.style,{left:r.left+'px',top:top+'px',width:r.width+'px',height:height+'px'});
      const viewport=document.getElementById('gridViewport')?.getBoundingClientRect();
      outer.style.clipPath=viewport?'inset('+[Math.max(0,viewport.top-top),Math.max(0,r.left+r.width-viewport.right),Math.max(0,top+height-viewport.bottom),Math.max(0,viewport.left-r.left)].map(n=>n+'px').join(' ')+')':'none';
      Object.assign(frame.style,{left:anchor.x-(vx+vw/2)*scale+'px',top:anchor.y+pad+drop*r.height-(vy+vh/2)*scale+'px',width:w*scale+'px',height:h*scale+'px'});
      frame.style.transformOrigin=((vx+vw/2)*scale)+'px '+((vy+vh/2)*scale)+'px';frame.style.rotate=angle+'deg';
      Object.assign(img.style,{width:cfg.width*scale+'px',height:cfg.height*scale+'px',left:-x*scale+'px',top:-y*scale+'px'});
      frame.style.clipPath='url(#'+clips[index]+')';outer.dataset.frame=String(index);outer.dataset.drop=String(drop);
      }
      return !!combatFxCell(slot);
    };
    // 先跨格下降360ms，再沿原聲音的90ms無聲頭段接地；PCM與原幀時長保持。
    if(type==='incubator'&&phase==='fall'&&!options.spreadChild){
      const ready=await new Promise(resolve=>{let elapsed=0;const descend=()=>{
        try{
          if(!S.combat||S.combatMap!==map||group.cancelled||!outer.parentNode||!visible()||!drawFrame(0,-1.8+1.4*Math.pow(elapsed/360,2))){resolve(false);return;}
          if(elapsed>=360){resolve(true);return;}
          elapsed+=30;timer=setTimeout(descend,30);
        }catch(_){resolve(false);}
      };descend();});
      if(!ready){cleanup();return;}
    }
    const timing=ZERO_CASE_ZOMBIE_ATTACK_TIMING[key];
    if(timing&&!options.spreadChild){
      if(timing.sound&&window.ZERO_CASE_NOISE?.canPlayAction?.(slot,phase==='fall'?10:8)!==false)sound=window.playLocalSfx?.(timing.sound,window.ZERO_CASE_NOISE?.actionVolume?.(slot,phase==='fall'?10:8)??1,null,true);
      if(sound?.started){
        const started=await new Promise(resolve=>{
          let done=false;const settle=ok=>{if(done)return;done=true;clearTimeout(timer);resolve(ok);};
          timer=setTimeout(()=>settle(false),1200);sound.started.then(settle,()=>settle(false));
        });
        if(!started)sound.stop?.();
      }
      if(!S.combat||S.combatMap!==map||!combatFxCell(slot)||!visible()){cleanup();return;}
      zombieAttackPictureMotion(enemy,phase,targetSlot,timing,beforeHp,animations);
    }
    await new Promise(resolve=>{
      finish=()=>{cleanup();resolve();};let index=options.spreadChild?3:0;
      const tick=()=>{
        try{
          const r=combatFxCell(slot);
          if(!S.combat||S.combatMap!==map||group.cancelled||!outer.parentNode||!r||!visible()||index>=cfg.frames.length){finish();return;}
          if(!drawFrame(index)){finish();return;}
          if(type==='incubator'&&phase==='fall'&&index===3&&!options.spreadChild&&typeof options.onImpact==='function'){
            impactTimer=setTimeout(()=>{if(!S.combat||S.combatMap!==map||group.cancelled)return;options.onImpact();zombieAttackPictureMotion(enemy,phase,targetSlot,{frames:timing?.frames||[300],impact:1},beforeHp,animations);},120);
          }
          const frameMs=timing?.frames[index]??cfg.frameMs;index++;timer=setTimeout(tick,frameMs);
        }catch(_){finish();}
      };
      tick();
    });
  }catch(_){if(finish)finish();else cleanup();}
}
// v5.8.8 喪屍圖集結束
function playZombieMeleeFeedback(e,fromSlot,toSlot){
  // 所有喪屍陣營近戰統一由這個入口處理，未來新增 faction 只需進入 isZombieFaction()。
  return playZombieAttackFx(e,'attack',Number(toSlot||fromSlot),{clawSound:String(e?.type)!=='experiment'});
}
function playEnemyDeathSound(){try{if(window.playDeathSfx)window.playDeathSfx();else if(window.playEnemyDeathSound&&window.playEnemyDeathSound!==playEnemyDeathSound)window.playEnemyDeathSound();}catch(_){}}
function openAudioSettings(){const m=$("audioSettingsModal");if(m)m.style.display='block'}
function closeAudioSettings(){const m=$("audioSettingsModal");if(m)m.style.display='none'}
function setGameAudioVolume(v){const n=Math.max(0,Math.min(200,Number(v)||0));localStorage.setItem('silent_ward_audio_volume',String(n/100));const r=$("audioVolumeRange");if(r)r.value=n}
function refreshSettingsSaveCount(){const el=$("settingsSaveRibbon");if(el)el.textContent=String(Number(S.saveRibbons||0))}

// 戰鬥核心的舊實作只作為 provider；公開入口統一由 combat-controller.js 擁有。
window.ZERO_CASE_COMBAT_RUNTIME=Object.freeze({renderCombat,startCombat,selectCombatTarget,playerMove,targetIsGunValid,groundFireSlots,applyGroundFireEntry,resolveMolotovImpact,processGroundFireRound,renderGroundFire,playMolotovFx,combatHasLineOfSight:function(){return true;},enemyTurn});
window.toggleCombatMenu=toggleCombatMenu;window.closeCombatMenu=closeCombatMenu;
window.playerMelee=playerMelee;window.playerGun=playerGun;window.playerAim=playerAim;window.zeroCaseClearWeaponAim=clearWeaponAim;window.zeroCaseApplyModel500Hits=applyModel500Hits;window.zeroCaseModel500Targets=model500Targets;window.zeroCaseIsWeaponAimed=isWeaponAimed;window.playerReload=playerReload;window.playerGuard=playerGuard;window.playerCover=playerCover;window.playerInvestigate=playerInvestigate;window.playerInteract=playerInteract;window.selectSpatialTarget=selectSpatialTarget;window.selectSpatialTargetChoice=selectSpatialTargetChoice;window.spatialSlotHasTarget=spatialSlotHasTarget;window.playerRetreat=playerRetreat;
window.playerCatchBreath=playerCatchBreath;window.playerEndTurn=playerEndTurn;window.zeroCaseCompletePlayerAction=completePlayerAction;window.zeroCaseEnterClearedBattlefield=enterClearedBattlefield;
window.zeroCaseOfferMaggieMove=zeroCaseOfferMaggieMove;window.zeroCaseFinishMaggieMove=zeroCaseFinishMaggieMove;window.zeroCaseShowFreeMove=zeroCaseShowFreeMove;window.zeroCaseChooseTangleMove=zeroCaseChooseTangleMove;window.playerSkipFreeMove=playerSkipFreeMove;
window.openCombatInventory=openCombatInventory;window.openInventory=openInventory;window.closeInventory=closeInventory;window.modalBackdrop=modalBackdrop;window.selectItem=selectItem;window.updateDetail=updateDetail;window.clearItemSelection=clearItemSelection;window.showItemExplanation=showItemExplanation;window.useSelectedItem=useSelectedItem;
if(typeof shoot==="function")window.shoot=shoot;if(typeof knifeAttack==="function")window.knifeAttack=knifeAttack;window.openEquipment=openEquipment;window.closeEquipment=closeEquipment;window.changeEquipment=changeEquipment;window.openStatus=openStatus;window.closeStatus=closeStatus;window.saveGame=saveGame;window.loadGame=loadGame;window.saveToSlot=saveToSlot;window.loadFromSlot=loadFromSlot;window.deleteSaveSlot=deleteSaveSlot;
// 正式渲染契約：裝飾模組只能包裝這些公開入口，遊戲內部也必須走相同入口。
window.renderGameState=render;window.renderInventory=renderInventory;window.renderEquipment=renderEquipment;window.renderStatus=renderStatus;
window.ZERO_CASE_RENDERERS=Object.freeze({version:'5.3.191',game:render,inventory:renderInventory,equipment:renderEquipment,status:renderStatus});
/* v3.55 — 三大介面隔離：初始／探索／戰鬥。
   每個介面只管理自己的輸入，不再由 document 全域攔截戰鬥按鈕。
*/
(function installScreenControllers(){
  function bindCharacterScreen(){}
function bindExplorationScreen(){}
function bindCombatScreen(){}
function init(){ if(window.ZERO_CASE_MODULAR && typeof window.ZERO_CASE_MODULAR==='object') return; }
window.ZERO_CASE_REGISTER_INIT(init);
window.useCombatSkill=useCombatSkill;
window.ZERO_CASE_SCREENS={character:'characterSelect',exploration:'app',combat:'combat',version:'4.0'};
})();

// Character / exploration / combat input ownership is centralized in ZERO_CASE_SCREENS above.
