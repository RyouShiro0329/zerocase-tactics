'use strict';
// 直接執行正式 owner；DOM、聲畫與等待以測試替身隔離，不替換扣點或傷勢邏輯。
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const root=path.resolve(process.argv.find(a=>a.startsWith('--root='))?.slice(7)||process.cwd());
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const runtime=read('js/core/game-runtime.js'),terrain=read('js/terrain/terrain-assets.js');
const results=[];
async function test(name,fn){try{await fn();results.push({項目:name,結果:'通過'});console.log('通過：'+name);}catch(e){results.push({項目:name,結果:'失敗',原因:e.message});console.error('失敗：'+name+'／'+e.message);}}
function context(options={}){
  const c={console,setTimeout(fn){fn();return 0;},requestAnimationFrame(fn){fn();},Math:Object.assign(Object.create(Math),{random:()=>0})};c.window=c;
  c.document={getElementById:()=>null,querySelector:()=>null,createElement:()=>({style:{},appendChild(){},setAttribute(){}}),head:{appendChild(){}},addEventListener(){}};
  c.S={combat:true,hp:200,maxHp:200,stamina:100,maxStamina:100,actionPoints:4,maxActionPoints:4,ammo:30,playerSlot:34,equipment:{melee:'刀',firearm:'beretta92f'},role:{meleeBonus:0},conditions:{handInjury:!!options.hand,footInjury:!!options.foot},painkillerTurns:options.pain||0,skillState:{},enemies:[{slot:35,hp:options.kill?1:2000,maxHp:2000,name:'測試敵人'}],combatMap:{escape:100,environment:'normal'},combatLoot:[]};
  c.SW={turnOwner:'player',busy:false,pendingAttack:null,round:1};c.calls=[];c.enemyTurn=()=>{c.calls.push('敵方回合');};
  for(const f of ['clearCombatMenus','clog','render12','renderCombat','playPlayerMeleeSound','playMeleeFx','showDamagePopup','playHitSound','playEnemyDeathSound','storeCurrentWeaponAmmo','playGunSound','playStepSound','zeroCaseClearWeaponAim','clearWeaponAim','handlePlayerDeath'])c[f]=()=>{};
  c.$=()=>null;c.aliveEnemies=()=>c.S.enemies.filter(e=>e.hp>0);c.targetIsMeleeValid=()=>true;c.targetIsGunValid=()=>true;c.shotgunDistance=()=>1;c.playGunFx=async()=>{};
  c.isRemington870=()=>false;c.isMp5=()=>false;c.isFal=()=>false;c.gridRC=n=>({r:Math.floor((n-1)/15),c:(n-1)%15});c.gridSlot=(r,col)=>r>=0&&col>=0&&r<15&&col<15?r*15+col+1:null;
  c.ZERO_CASE_SKILLS={beginPlayerTurn(){},hasTangleMove:()=>!!c.S.skillState.tanglePending,finishTangleMove(){c.S.skillState.tanglePending=false;},gunMultiplier:()=>1};
  c.applyPlayerDamageToEnemy=(e,d)=>{e.hp=Math.max(0,e.hp-d);return d;};
  vm.createContext(c);
  for(const f of ['js/weapons/weapon-registry.js','js/status/status-system-v1.js','js/combat/player-action-system.js'])vm.runInContext(read(f),c,{filename:f});
  vm.runInContext(runtime.slice(runtime.indexOf('function beginClearedBattlefieldTurn('),runtime.indexOf('function playerCatchBreath(')),c);
  c.zeroCaseCompletePlayerAction=c.completePlayerAction;c.zeroCaseEnterClearedBattlefield=c.enterClearedBattlefield;
  vm.runInContext(read('js/combat/cinematic-camera.js'),c,{filename:'cinematic-camera.js'});
  return c;
}
async function attack(c,mode){c.SW.pendingAttack=mode;await c.ZERO_CASE_COMBAT_CINEMATIC.selectCombatTarget(0);}
function moveContext(options={}){
  const c=context(options);c.S.enemies=[{slot:100,hp:100}];c.rc=c.gridRC;c.slot=c.gridSlot;c.isBlocked=()=>false;c.cameraCenter=n=>n;
  c.ZERO_CASE_REGIONS={connectorAt:()=>null};c.ZERO_CASE_CAMERA={clearPin(){},recenterPlayer(){}};
  vm.runInContext(terrain.slice(terrain.indexOf('function terrainPlayerMove('),terrain.indexOf('\n',terrain.indexOf('function terrainPlayerMove('))),c);
  return c;
}
async function main(){
  for(const mode of ['gun','melee']){
    await test('手重傷首次及第二次'+(mode==='gun'?'開槍':'近戰')+'皆扣2點',async()=>{const c=context({hand:true});await attack(c,mode);assert.equal(c.S.actionPoints,2,'首次應由4扣到2');assert.equal(c.S.actionsTaken,1);await attack(c,mode);assert.equal(c.S.actionPoints,0,'第二次應由2扣到0');assert.equal(c.S.actionsTaken,2);assert.equal(c.calls.length,1);});
    await test('手重傷僅剩1點時拒絕'+(mode==='gun'?'開槍':'近戰'),async()=>{const c=context({hand:true});c.S.actionPoints=1;const hp=c.S.enemies[0].hp,ammo=c.S.ammo;await attack(c,mode);assert.equal(c.S.enemies[0].hp,hp,'不得先攻擊再扣點失敗');assert.equal(c.S.ammo,ammo);assert.equal(c.S.actionPoints,1);assert.equal(c.SW.busy,false);});
    for(const options of [{},{hand:true,pain:2},{foot:true}])await test('普通'+mode+'成本保持1點／'+JSON.stringify(options),async()=>{const c=context(options);await attack(c,mode);assert.equal(c.S.actionPoints,3);});
    await test('手重傷'+mode+'擊殺最後敵人仍扣2點',async()=>{const c=context({hand:true,kill:true});await attack(c,mode);assert.equal(c.S.actionPoints,2);assert.equal(c.S.actionsTaken,1);assert.equal(c.calls.length,0);});
  }
  await test('手重傷近戰纏鬥略過位移後只扣一次2點',async()=>{const c=context({hand:true});c.S.skillState.tanglePending=true;await attack(c,'melee');assert.equal(c.S.actionPoints,4);assert.equal(c.S.skillState.pendingActionCost,2);c.playerSkipFreeMove();assert.equal(c.S.actionPoints,2);assert.equal(c.S.actionsTaken,1);c.playerSkipFreeMove();assert.equal(c.S.actionPoints,2);});
  await test('腳重傷首次及第二次一般移動皆扣2點',()=>{const c=moveContext({foot:true});c.terrainPlayerMove('down');assert.equal(c.S.playerSlot,49);assert.equal(c.S.actionPoints,2);c.terrainPlayerMove('down');assert.equal(c.S.playerSlot,64);assert.equal(c.S.actionPoints,0);assert.equal(c.S.actionsTaken,2);});
  await test('腳重傷僅剩1點拒絕移動且位置不變',()=>{const c=moveContext({foot:true});c.S.actionPoints=1;c.terrainPlayerMove('down');assert.equal(c.S.playerSlot,34);assert.equal(c.S.actionPoints,1);});
  for(const options of [{},{foot:true,pain:2},{hand:true}])await test('一般移動保持1點／'+JSON.stringify(options),()=>{const c=moveContext(options);c.terrainPlayerMove('down');assert.equal(c.S.playerSlot,49);assert.equal(c.S.actionPoints,3);});
  await test('腳重傷障礙格不移動不扣點',()=>{const c=moveContext({foot:true});c.isBlocked=()=>true;c.terrainPlayerMove('down');assert.equal(c.S.playerSlot,34);assert.equal(c.S.actionPoints,4);});
  for(const [source,start,end,prefix] of [[terrain,'function combatHpTicks(','function combatHpVisualPercent(','combatHp'],[runtime,'function fallbackCombatHpTicks(','function fallbackCombatHpVisualPercent(','fallbackCombatHp']]){
    await test(prefix+'各種最大血量均不產生刻度',()=>{const c={};vm.createContext(c);vm.runInContext('const HP_TICK_STEP=50,FALLBACK_HP_TICK_STEP=50;'+source.slice(source.indexOf(start),source.indexOf(end)),c);for(const max of [1,49,50,100,200,450,1000]){const html=c[prefix+'Markup']('player',max,'playerMini');assert(!html.includes('hpTick'),'最大血量'+max+'仍輸出刻度');assert(html.includes('data-hp-key="player"'));assert(html.includes('<i style="width:0%"></i>'));}});
  }
  await test('備援普通近戰首次按手傷扣2點',()=>{const c=context({hand:true});c.focusCombatCameraToSlot=()=>{};c.makeCombatLoot=()=>[];vm.runInContext(runtime.slice(runtime.indexOf('function executeMeleeAttack('),runtime.indexOf('function isRemington870(')),c);c.executeMeleeAttack(c.S.enemies[0]);assert.equal(c.S.actionPoints,2,'備援近戰仍扣1點');assert.equal(c.S.actionsTaken,1);});
  console.log(JSON.stringify({測試結果:results},null,2));if(results.some(r=>r.結果==='失敗'))process.exitCode=1;
}
main().catch(e=>{console.error(e);process.exitCode=1;});
