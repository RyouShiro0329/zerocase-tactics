#!/usr/bin/env node
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..'),read=file=>fs.readFileSync(path.join(root,file),'utf8');
const apis=['renderCombat','startCombat','selectCombatTarget','playerMove','targetIsGunValid','combatHasLineOfSight','enemyTurn'];
const controller='js/combat/combat-controller.js';
function listJs(dir){const out=[];for(const item of fs.readdirSync(dir,{withFileTypes:true})){const full=path.join(dir,item.name);if(item.isDirectory())out.push(...listJs(full));else if(item.isFile()&&item.name.endsWith('.js'))out.push(path.relative(root,full).replaceAll(path.sep,'/'));}return out.sort();}
const files=listJs(path.join(root,'js')),sources=Object.fromEntries(files.map(file=>[file,read(file)]));
for(const api of apis){
  const escaped=api.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),assignment=new RegExp('window\\.'+escaped+'(?![A-Za-z0-9_$])\\s*=(?!=)');
  const owners=files.filter(file=>assignment.test(sources[file]||''));
  assert.deepStrictEqual(owners,[controller],api+' 必須只有 combat-controller 可指派，實際：'+owners.join(', '));
}
assert(sources['js/core/game-runtime.js'].includes('window.ZERO_CASE_COMBAT_RUNTIME=Object.freeze'),'runtime provider 未註冊');
assert(sources['js/terrain/terrain-assets.js'].includes('renderCombat:render12,startCombat:start12'),'地形 provider 未註冊');
assert(sources['js/combat/cinematic-camera.js'].includes('window.ZERO_CASE_COMBAT_CINEMATIC=Object.freeze({selectCombatTarget,enemyTurn})'),'cinematic provider 未註冊');
assert(!sources['js/combat/combat-map-pan.js'].includes('window.renderCombat='),'地圖拖曳模組不得包裝戰鬥公開入口');

const calls=[],ctx={console,Error,Object,String};ctx.window=ctx;
ctx.ZERO_CASE_COMBAT_RUNTIME={renderCombat:()=>calls.push('runtime-render'),startCombat:()=>calls.push('runtime-start'),selectCombatTarget:()=>calls.push('runtime-select'),playerMove:()=>calls.push('runtime-move'),targetIsGunValid:()=>false,combatHasLineOfSight:()=>true,enemyTurn:()=>calls.push('runtime-enemy')};
ctx.ZERO_CASE_TERRAIN={renderCombat:()=>calls.push('terrain-render'),startCombat:()=>calls.push('terrain-start'),playerMove:()=>calls.push('terrain-move'),targetIsGunValid:()=>true,combatHasLineOfSight:()=>false};
ctx.ZERO_CASE_COMBAT_CINEMATIC={selectCombatTarget:()=>calls.push('cinematic-select'),enemyTurn:()=>calls.push('cinematic-enemy')};
ctx.ZERO_CASE_COMBAT_PAN={afterRender:()=>calls.push('pan-after')};
vm.createContext(ctx);vm.runInContext(read(controller),ctx,{filename:controller});
ctx.renderCombat();ctx.startCombat();ctx.selectCombatTarget();ctx.playerMove();assert.strictEqual(ctx.targetIsGunValid(),true);assert.strictEqual(ctx.combatHasLineOfSight(),false);ctx.enemyTurn();
assert.deepStrictEqual(calls,['terrain-render','pan-after','terrain-start','cinematic-select','terrain-move','cinematic-enemy'],'controller provider 路由錯誤');
assert.strictEqual(ctx.ZERO_CASE_COMBAT.owner,controller);
ctx.ZERO_CASE_TERRAIN={};ctx.ZERO_CASE_COMBAT_CINEMATIC={};calls.length=0;ctx.renderCombat();ctx.selectCombatTarget();ctx.enemyTurn();
assert.deepStrictEqual(calls,['runtime-render','pan-after','runtime-select','runtime-enemy'],'runtime fallback 路由錯誤');

const owners=JSON.parse(read('build/runtime-owners.json'));
for(const api of apis)assert.strictEqual(owners.criticalApis[api],controller,api+' 未加入 owner 發布閘門');
const handoff=read('CURRENT_HANDOFF.md'),rules=read('DEVELOPMENT_RULES.md');
assert(handoff.includes('node scripts/test-v5.3.192-combat-owner.js'),'交接檔缺少本版測試命令');
assert(rules.includes('對話紀錄、聊天記憶與暫存工作目錄都不是母檔依據'),'跨模式接續守則缺失');
console.log('v5.3.192 combat owner OK: 7 public APIs, provider routing, fallback, handoff gate');
