#!/usr/bin/env node
'use strict';
const assert=require('assert');
const fs=require('fs');
const vm=require('vm');
const runtime=fs.readFileSync('js/core/game-runtime.js','utf8');
const source=runtime.slice(runtime.indexOf('function completePlayerAction('),runtime.indexOf('function playerCatchBreath('))+'\n'+runtime.slice(runtime.indexOf('function clearCombatMenus('),runtime.indexOf('function toggleCombatMenu('))+'\n'+runtime.slice(runtime.indexOf('function playerMove(dir)'),runtime.indexOf('function moveEnemyTowardPlayer('));
function scene(blocked=()=>false){
  const back={style:{}},overlay={style:{display:'none'},dataset:{},setAttribute(k,v){this[k]=v},querySelector(){return back}},title={},box={innerHTML:''};
  const nodes={combatMenuOverlay:overlay,combatMenuTitle:title,combatMenuOptions:box};
  const c={console,S:{combat:true,playerSlot:34,skillState:{tanglePending:true},actionPoints:1,combatMap:{}},SW:{busy:true,turnOwner:'player',moveMode:false},$:(id)=>nodes[id],aliveEnemies:()=>[{slot:70,hp:100}],gridRC:n=>({r:Math.floor((n-1)/15),c:(n-1)%15}),gridSlot:(r,col)=>r>=0&&col>=0&&r<15&&col<15?r*15+col+1:null,isBlocked12:blocked,clog:()=>{},renderCombat:()=>{},playStepSound:()=>{},clearWeaponAim:()=>{},combatCameraCenterForSlot:n=>n,requestAnimationFrame:fn=>fn()};
  c.window=c;c.ZERO_CASE_STATUS={hasFootInjury:()=>false};c.ZERO_CASE_SKILLS={hasTangleMove:()=>c.S.skillState.tanglePending,finishTangleMove:()=>{c.S.skillState.tanglePending=false}};c.ZERO_CASE_PLAYER_ACTIONS={canAct:s=>s.actionPoints>0,consume(s,cost){s.actionPoints-=cost;return {ended:s.actionPoints<=0}}};c.ZERO_CASE_VISIBILITY={clearAttackReveals:()=>{}};c.enemyTurn=()=>{};c.ZERO_CASE_REGIONS={connectorAt:()=>null};
  vm.createContext(c);vm.runInContext(source,c);return {c,overlay,back,box};
}
{
  const {c,overlay,back,box}=scene();
  c.zeroCaseOfferMaggieMove(1);
  assert.match(box.innerHTML,/data-combat-action="zeroCaseChooseTangleMove"/,'先提供棋盤位移入口');
  assert.match(box.innerHTML,/略過位移/);
  assert.doesNotMatch(box.innerHTML,/move:(up|down|left|right)/,'纏鬥視窗不再列方向');
  assert.equal(back.style.display,'none','選擇時隱藏返回');
  assert.equal(c.S.actionPoints,1,'選擇前不扣 AP');
  c.playerMoveToSlot(35);
  assert.equal(c.S.playerSlot,34,'沒有選位移前不可直接移動');
  c.closeCombatMenu();
  assert.equal(overlay.style.display,'flex','返回鍵不能關閉待選視窗');
  c.zeroCaseChooseTangleMove();
  assert.equal(overlay.style.display,'none','選位移後回棋盤');
  assert.equal(c.SW.moveMode,true,'棋盤進入點格模式');
  assert.equal(c.S.actionPoints,1,'選位移後仍不扣 AP');
  c.playerSkipFreeMove();
  assert.equal(c.S.actionPoints,1,'已選位移就不能略過');
  c.playerMoveToSlot(35);
  assert.equal(c.S.playerSlot,35);
  assert.equal(c.S.actionPoints,0,'合法移動後才結算原攻擊 AP');
  assert.equal(c.S.skillState.tanglePending,false);
  assert.equal(back.style.display,'','完成後返回鍵恢復');
}
{
  const {c,overlay}=scene();c.zeroCaseOfferMaggieMove(1);c.playerSkipFreeMove();
  assert.equal(c.S.actionPoints,0,'最初選略過可結算');
  assert.equal(overlay.style.display,'none');
}
{
  const {c,overlay}=scene(()=>true);c.zeroCaseOfferMaggieMove(1);
  assert.equal(c.S.actionPoints,0,'四周無合法格時自動略過');
  assert.equal(c.S.skillState.tanglePending,false);
  assert.equal(overlay.style.display,'none');
}
{
  const {c,overlay}=scene();const handlers={};
  const root={dataset:{},addEventListener(type,fn){handlers[type]=fn},contains:()=>true};
  c.document={getElementById:id=>id==='combat'?root:id==='combatFx'?{}:null,querySelectorAll:()=>[],documentElement:{dataset:{}},addEventListener:()=>{}};
  c.performance={now:()=>0};c.ZERO_CASE_REGISTER_INIT=fn=>fn();
  vm.runInContext(fs.readFileSync('js/core/modular-core-v4.js','utf8'),c);
  function click(dataset){const target={dataset,closest:selector=>selector==='button'?target:null};handlers.click({target,preventDefault(){},stopPropagation(){}});}
  c.zeroCaseOfferMaggieMove(1);
  click({combatMenu:'combat'});assert.equal(overlay.style.display,'flex','待選時底部戰鬥入口不可開啟');
  click({combatAction:'zeroCaseChooseTangleMove'});assert.equal(c.SW.moveMode,true);
  click({combatAction:'playerSkipFreeMove'});assert.equal(c.S.actionPoints,1,'棋盤選格階段略過無效');
  click({combatAction:'playerMelee'});assert.equal(c.S.actionPoints,1,'棋盤選格階段攻擊無效');
  click({combatMoveTarget:'35'});assert.equal(c.S.playerSlot,35);
  assert.equal(c.S.actionPoints,0,'棋盤輸入完成後才扣 AP');
}
{
  const {c,box}=scene();c.S.skillState.tanglePending=false;c.zeroCaseShowFreeMove('趁勝追擊');
  assert.match(box.innerHTML,/move:up/,'趁勝追擊原方向操作保留');
}
console.log('纏鬥視窗、棋盤強制位移、略過及無合法格：通過');
