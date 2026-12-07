#!/usr/bin/env node
'use strict';
const fs=require('fs');
const assert=(v,m)=>{if(!v)throw new Error(m);};
const world=fs.readFileSync('WORLD_DESIGN.md','utf8');
const rules=fs.readFileSync('DEVELOPMENT_RULES.md','utf8');
const arch=fs.readFileSync('ARCHITECTURE.md','utf8');
const handoff=fs.readFileSync('CURRENT_HANDOFF.md','utf8');
for(const term of [
  '2038','Day 0','公曆','植物內生共生微生物','endophytic symbiont','多重負回饋調控網路',
  '腐植體','腐殖床','2018','2021','2022','2023～2029','2030～2032','2034','2035','2037',
  'near-future biothriller','AI','自動化實驗室','類器官','器官晶片'
]) assert(world.includes(term),`WORLD_DESIGN 缺少 v5.7.11 正式定調：${term}`);
assert(world.includes('Day 0 定義為麥琪本篇故事／玩家正式開始操作的那一天'), 'Day 0 定義缺失');
assert(world.includes('不取消安全驗證、臨床試驗或監管'), 'AI／生技研發邊界缺失');
assert(world.includes('第一條實際離體傳播鏈的具體人物與暴露事件仍保留待後續定案'), '第一條離體傳播鏈未保留未定');
assert(world.includes('2038 年 Day 0 的精確月／日與季節'), 'Day 0 精確日期未保留未定');
assert(world.includes('ARCADIA／阿卡迪亞') && world.includes('未定'), 'ARCADIA 未定狀態遺失');
assert(rules.includes('v5.7.11 2038 近未來／EDEN 生物學／正式年表契約'), 'DEVELOPMENT_RULES 缺少 v5.7.11 契約');
assert(arch.includes('v5.7.11 World Canon Timeline／Biology Owner'), 'ARCHITECTURE 缺少 v5.7.11 owner 註記');
assert(handoff.includes('ZeroCase v5.7.11｜2038 近未來／EDEN 生物學／正式年表補完'), 'CURRENT_HANDOFF 缺少 v5.7.11 摘要');
console.log('v5.7.11 near-future world timeline regression OK');
