#!/usr/bin/env node
const zcExternal=require('./test-utils/external-source');
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..');
const read=file=>zcExternal.readFile(path.join(root,file),'utf8');

function element(id=''){
  return {id,style:{},dataset:{},className:'',innerHTML:'',children:[],attributes:{},
    setAttribute(k,v){this.attributes[k]=String(v);},
    appendChild(n){this.children.push(n);n.parentNode=this;},
    insertBefore(n){this.children.push(n);n.parentNode=this;},
    querySelector(){return null;},querySelectorAll(){return[];},
    addEventListener(){},contains(){return true;},closest(){return null;},
    classList:{add(){},remove(){},toggle(){},contains(){return false;}}
  };
}

function loadBaseAndTerrain(){
  const ids=new Map(),head=element('head');
  const document={head,body:element('body'),
    getElementById:id=>ids.get(id)||null,
    createElement:()=>{const n=element();const oldAppend=head.appendChild.bind(head);head.appendChild=x=>{oldAppend(x);if(x.id)ids.set(x.id,x);};return n;},
    querySelector(){return null;},querySelectorAll(){return[];},addEventListener(){}
  };
  const ctx={console,Math,Set,Map,Object,Array,Number,String,Promise,setTimeout,clearTimeout,document,requestAnimationFrame:fn=>fn()};
  ctx.window=ctx;ctx.S={equipment:{firearm:'貝瑞塔 92F'}};ctx.SW={};ctx.ZERO_CASE_REGISTER_INIT=fn=>fn();
  ctx.enterCombatMoveMode=()=>{};ctx.playerMoveToSlot=()=>{};ctx.moveEnemyTowardPlayer=()=>false;
  vm.createContext(ctx);
  vm.runInContext(read('js/weapons/weapon-registry.js'),ctx,{filename:'weapon-registry.js'});
  vm.runInContext(read('js/terrain/sterilization-base.js'),ctx,{filename:'sterilization-base.js'});
  vm.runInContext(read('js/terrain/terrain-assets.js'),ctx,{filename:'terrain-assets.js'});
  return ctx;
}

function connected(map,start){
  const blocked=new Set([...map.walls,...map.cover]),seen=new Set([start]),q=[start];
  for(let i=0;i<q.length;i++){
    const s=q[i],r=Math.floor((s-1)/map.cols),c=(s-1)%map.cols;
    for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const rr=r+dr,cc=c+dc,n=rr>=0&&rr<map.rows&&cc>=0&&cc<map.cols?rr*map.cols+cc+1:0;
      if(n&&!blocked.has(n)&&!seen.has(n)){seen.add(n);q.push(n);}
    }
  }
  return seen;
}

function testTerrain(){
  const ctx=loadBaseAndTerrain(),types=['test'];
  let count=0;
  for(const type of types)for(let i=0;i<150;i++){
    const map=ctx.ZERO_CASE_TERRAIN.generateMap(type);assert.equal(map.rows,40);assert.equal(map.cols,40);assert.equal(map.walls.size,0);assert.equal(map.cover.size,0);
    const walkable=[];for(let s=1;s<=1600;s++)if(!map.walls.has(s)&&!map.cover.has(s))walkable.push(s);
    assert.strictEqual(connected(map,walkable[0]).size,walkable.length,'walkable cells disconnected');
    assert.strictEqual(ctx.ZERO_CASE_TERRAIN.enemySlots(map,10).length,10,'cannot place ten enemies');
    count++;
  }
  const wallMap={walls:new Set([113]),highGround:new Set(),baseTiles:new Map()};
  assert.strictEqual(ctx.ZERO_CASE_BASE.lineClear(wallMap,111,115),false,'wall must stop a shot');
  wallMap.highGround.add(111);
  assert.strictEqual(ctx.ZERO_CASE_BASE.lineClear(wallMap,111,115),true,'tower endpoint must ignore terrain');
  assert.strictEqual(ctx.ZERO_CASE_BASE.lineClear(wallMap,115,111),true,'ground unit must be able to return fire at tower');
  ctx.S.combatMap=wallMap;
  assert.strictEqual(ctx.ZERO_CASE_COMBAT_RULES.weaponRange('貝瑞塔 92F'),5);
  assert.strictEqual(ctx.ZERO_CASE_COMBAT_RULES.weaponRange('雷明頓 870'),4);
  assert.strictEqual(ctx.ZERO_CASE_COMBAT_RULES.canShoot(1,6,'pistol'),true,'pistol range five');
  assert.strictEqual(ctx.ZERO_CASE_COMBAT_RULES.canShoot(1,7,'pistol'),false,'pistol range limit');
  assert.strictEqual(ctx.ZERO_CASE_COMBAT_RULES.canShoot(1,5,'shotgun'),true,'shotgun range four');
  assert.strictEqual(ctx.ZERO_CASE_COMBAT_RULES.canShoot(1,6,'shotgun'),false,'shotgun range limit');
  const terrain=read('js/terrain/terrain-assets.js');
  const runtime=read('js/core/game-runtime.js');
  assert(terrain.includes('grid.__zeroCaseMapRef!==S.combatMap'),'static grid cache missing');
  assert(terrain.includes('layer.__zeroCaseHTML!==result.html'),'dynamic-cell write cache missing');
  assert(runtime.includes("rules.canShoot(Number(e.slot),playerSlot,firearm.id)"),'enemy firearms must use shared registry and shooting rules');
  return count;
}

function testStatus(){
  const nodes=new Map();
  const register=n=>{if(n.id)nodes.set(n.id,n);return n;};
  const modal=register(element('statusModal')),list=register(element('conditionList')),listParent=element('statusParent');
  list.parentNode=listParent;listParent.insertBefore=n=>{n.parentNode=listParent;register(n);};
  modal.querySelector=()=>listParent;
  const itemList=element('itemList'),itemParent=element('itemParent');itemList.parentNode=itemParent;
  itemParent.insertBefore=n=>{n.parentNode=itemParent;register(n);};
  const document={head:element('head'),body:element('body'),getElementById:id=>nodes.get(id)||null,
    createElement:()=>element(),addEventListener(){},querySelector(sel){return sel==='#inventoryModal .item-list'?itemList:null;},querySelectorAll(){return[];}};
  document.head.appendChild=n=>register(n);
  const ctx={console,Math,Set,Map,Object,Array,Number,String,document,S:{hp:120,maxHp:200,bandages:2,splints:2,antibiotics:2,conditions:{bleeding:4,handInjury:true,footInjury:true,infection:6}}};
  ctx.window=ctx;vm.createContext(ctx);vm.runInContext(read('js/items/item-registry.js'),ctx,{filename:'item-registry.js'});vm.runInContext(read('js/status/status-system-v1.js'),ctx,{filename:'status-system-v1.js'});
  const api=ctx.ZERO_CASE_STATUS;assert(api,'status API missing');
  assert.strictEqual(api.activeList().length,4,'four active negative statuses must render');
  api.renderStatusModal();const keys=[...list.innerHTML.matchAll(/data-status-key="([^"]+)"/g)].map(m=>m[1]);assert.strictEqual(keys.filter(k=>k!=='aim').length,6,'原六種狀態必須完整保留');assert.strictEqual(keys.filter(k=>k==='aim').length,1,'瞄準可預先查看且不得重複');assert(list.innerHTML.includes('尚未瞄準'));
  api.renderSupplies();const supply=nodes.get('statusSupplyBox');assert(supply,'medical panel missing');
  assert.strictEqual((supply.innerHTML.match(/class="statusSupplyRow"/g)||[]).length,4,'medical panel must contain four treatment rows');
  assert.strictEqual(api.useTreatment('bandage'),true);assert.strictEqual(ctx.S.conditions.bleeding,0);assert.strictEqual(ctx.S.bandages,1);
}

function testOwnersAndStandalone(){
  const config=JSON.parse(read('build/standalone-modules.json'));
  assert(!config.modules.includes('js/exploration/exploration-input.js'),'duplicate exploration input bundled');
  const html=read('index.html');
  for(const file of config.modules)assert(html.includes('src="'+file+'?v='+config.version+'"'),'standalone missing '+file);
  assert(!html.includes('src="js/exploration/exploration-input.js"'),'legacy input present in standalone');
  const modular=read('js/core/modular-core-v4.js'),character=read('js/characters/character-selection-input.js');
  assert(modular.includes("eventOwners:{exploration:OWNER,combat:OWNER,modals:OWNER}"));
  assert(character.includes("if(ev.type==='click'&&Date.now()-lastPointerAt<600)return"),'pointer/click dedupe missing');

  const app=element('app'),characterRoot=element('characterSelect'),docListeners={};
  for(const node of [app,characterRoot]){node.listeners={};node.addEventListener=(type,fn)=>{node.listeners[type]=fn;};}
  const ids=new Map([['app',app],['characterSelect',characterRoot]]),document={
    documentElement:{dataset:{}},body:element('body'),getElementById:id=>ids.get(id)||null,
    querySelectorAll(){return[];},createElement:()=>element(),addEventListener:(type,fn)=>{docListeners[type]=fn;}
  };
  let statusCalls=0,characterCalls=0;
  const ctx={console,document,performance:{now:()=>1000},Date,Math,Object,Array,Number,String,
    openStatus:()=>{statusCalls++;},chooseCharacter:()=>{characterCalls++;}};
  ctx.window=ctx;ctx.ZERO_CASE_REGISTER_INIT=fn=>fn();
  vm.createContext(ctx);vm.runInContext(modular,ctx,{filename:'modular-core-v4.js'});vm.runInContext(character,ctx,{filename:'character-selection-input.js'});
  const statusButton={dataset:{zcAction:'openStatus'},closest:sel=>sel==='[data-zc-action]'?statusButton:null};
  const event={target:statusButton,preventDefault(){},stopPropagation(){}};
  app.listeners.click(event);assert.strictEqual(statusCalls,1,'one status tap must call one route');
  const card={dataset:{characterId:'liao'},closest:sel=>sel==='[data-character-id]'?card:null};
  const pointer={type:'pointerup',target:card,preventDefault(){},stopPropagation(){},stopImmediatePropagation(){}};
  const click={...pointer,type:'click'};
  characterRoot.listeners.pointerup(pointer);characterRoot.listeners.click(click);
  assert.strictEqual(characterCalls,1,'pointerup plus click must choose one character once');
}

const maps=testTerrain();testStatus();testOwnersAndStandalone();
console.log('v5.3.190 regressions OK: '+maps+' fixed test maps, terrain/range, status/medical, owner/standalone gates');
