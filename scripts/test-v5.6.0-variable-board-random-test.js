#!/usr/bin/env node
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
function el(){return {style:{},dataset:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},querySelector(){return null},querySelectorAll(){return[]},setAttribute(){},addEventListener(){}}}
const document={head:el(),body:el(),getElementById(){return null},createElement(){return el()},querySelector(){return null},querySelectorAll(){return[]},addEventListener(){}};
const ctx={console,Math,Set,Map,Object,Array,Number,String,Promise,setTimeout,clearTimeout,document,requestAnimationFrame:f=>f()};ctx.window=ctx;ctx.S={equipment:{firearm:'貝瑞塔 92F'},combatMap:null,enemies:[],playerSlot:1};ctx.SW={round:1};ctx.ZERO_CASE_REGISTER_INIT=f=>f();ctx.enterCombatMoveMode=()=>{};ctx.playerMoveToSlot=()=>{};ctx.moveEnemyTowardPlayer=()=>false;vm.createContext(ctx);
vm.runInContext(read('js/weapons/weapon-registry.js'),ctx);vm.runInContext(read('js/terrain/sterilization-base.js'),ctx);vm.runInContext(read('js/terrain/terrain-assets.js'),ctx);
for(let i=0;i<100;i++){const map=ctx.ZERO_CASE_TERRAIN.generateMap('mixed',{rows:20,cols:20});assert.equal(map.rows,40);assert.equal(map.cols,40);assert.equal(ctx.ZERO_CASE_TERRAIN.total(map),1600);ctx.S.combatMap=map;assert.deepEqual({...ctx.gridRC(1600)},{r:39,c:39});assert.equal(ctx.gridSlot(39,39),1600);assert(map.player>=1&&map.player<=1600);assert(map.escape>=1&&map.escape<=1600);assert(ctx.ZERO_CASE_TERRAIN.enemySlots(map,10).length,10);ctx.S.combatMap=null;}
const visibilitySrc=read('js/combat/visibility-system.js'),noiseSrc=read('js/combat/noise-system.js'),cameraSrc=read('js/camera/camera-controller.js'),quick=read('js/dev/quick-test.js'),terrain=read('js/terrain/terrain-assets.js');
assert(terrain.includes("RANDOM_ROWS=40,RANDOM_COLS=40"));assert(terrain.includes("setProperty('grid-template-columns','repeat('+d.cols"));assert(cameraSrc.includes("ZERO_CASE_TERRAIN?.dimensions"));assert(visibilitySrc.includes("ZERO_CASE_TERRAIN?.dimensions"));assert(noiseSrc.includes("ZERO_CASE_TERRAIN?.dimensions"));assert(quick.includes("startCombat({rows:40,cols:40,type:'test'})"));assert(quick.includes('快速測試：40×40 空白測試場'));
console.log('PASS v5.6.1 variable board / 20x20 random quick test');
