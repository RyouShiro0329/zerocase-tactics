#!/usr/bin/env node
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..'),read=file=>fs.readFileSync(path.join(root,file),'utf8');

const runtime=read('js/core/game-runtime.js');
assert(runtime.includes('window.S=S;'),'主狀態 S 未公開給跨模組使用');
assert(runtime.includes("window.ZERO_CASE_RENDERERS=Object.freeze({version:'5.3.191'"),'正式渲染契約不存在');
assert(runtime.includes('(window.renderInventory||renderInventory)();'),'背包開啟未走公開渲染入口');
assert(runtime.includes('(window.renderEquipment||renderEquipment)();'),'裝備介面未走公開渲染入口');
assert(runtime.includes('(window.renderStatus||renderStatus)();'),'狀態介面未走公開渲染入口');
assert(runtime.includes("if(used&&typeof window.renderInventory==='function')window.renderInventory();"),'使用道具後未同步背包格位');

const manifest=JSON.parse(read('build/standalone-modules.json')),modules=manifest.modules;
const gameAt=modules.indexOf('js/core/game-runtime.js'),visualAt=modules.indexOf('js/inventory/unified-item-visuals.js'),gridAt=modules.indexOf('js/inventory/inventory-grid.js');
assert(gameAt>=0&&visualAt>gameAt&&gridAt>visualAt,'渲染入口必須先於背包裝飾模組載入');
assert(read('js/inventory/unified-item-visuals.js').includes('const oldRenderInv=window.renderInventory;'),'道具圖示同步未接正式背包入口');
assert(read('js/inventory/inventory-grid.js').includes('const oldRender=window.renderInventory;'),'背包格位同步未接正式背包入口');
assert(!read('js/inventory/inventory-grid.js').includes('hookMedicalRender'),'醫療列與背包入口不得重複刷新同一格位');

const viewport={clientWidth:500,clientHeight:500,scrollLeft:0,scrollTop:0,scrollTo(o){this.scrollLeft=o.left;this.scrollTop=o.top;}},grid={clientWidth:1500,clientHeight:1500,scrollWidth:1500,scrollHeight:1500};
const ctx={console,Math,Number,Object,Array,Promise,performance:{now:()=>0},requestAnimationFrame:fn=>fn(1),
  document:{getElementById:id=>id==='gridViewport'?viewport:id==='grid'?grid:null},
  S:{playerSlot:77},SW:{playerSlot:13,cameraSlot:28,cameraManual:false},
  gridRC:s=>({r:Math.floor((Number(s)-1)/15),c:(Number(s)-1)%15}),gridSlot:(r,c)=>r*15+c+1};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(read('js/camera/camera-controller.js'),ctx,{filename:'camera-controller.js'});
assert.strictEqual(ctx.ZERO_CASE_CAMERA.focusPlayer(),true,'鏡頭無法讀取共享玩家位置');
assert.strictEqual(ctx.SW.cameraSlot,77,'鏡頭未聚焦到 S.playerSlot');

const terrain=read('js/terrain/terrain-assets.js'),skill=read('js/characters/maggie-skill-prototype.js');
assert(terrain.includes('if(!window.S?.combatMap)return true'),'地形模組未使用共享狀態契約');
assert(skill.includes('window.S&&S.spentSkills'),'技能模組未使用共享狀態契約');

// 舊存檔可能沒有 v5.3.130 後新增的狀態／醫療欄位，載入後必須補預設值。
const ids=new Map(),head={appendChild(n){if(n.id)ids.set(n.id,n);}};
const oldSaveCtx={console,Math,Number,Object,Array,String,Set,Map,S:{hp:90,maxHp:200},document:{head,body:{appendChild(){}},
  getElementById:id=>ids.get(id)||null,createElement:()=>({id:'',style:{},setAttribute(){},appendChild(){},querySelector(){return null;}}),
  addEventListener(){},querySelector(){return null;},querySelectorAll(){return[];}}};
oldSaveCtx.window=oldSaveCtx;vm.createContext(oldSaveCtx);vm.runInContext(read('js/status/status-system-v1.js'),oldSaveCtx,{filename:'status-system-v1.js'});
assert.deepStrictEqual(JSON.parse(JSON.stringify(oldSaveCtx.S.conditions)),{bleeding:0,bleedingStacks:0,handInjury:false,footInjury:false,torsoInjury:false,headInjury:false,headInjuryTurns:0,infection:0},'舊存檔狀態欄位未補齊');
assert.strictEqual(oldSaveCtx.S.bandages,2);assert.strictEqual(oldSaveCtx.S.splints,1);assert.strictEqual(oldSaveCtx.S.antibiotics,1);
console.log('v5.3.191 state contract OK: shared state, camera, renderer decorators, inventory refresh, old-save medical defaults');
