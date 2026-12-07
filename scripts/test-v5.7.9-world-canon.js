#!/usr/bin/env node
'use strict';
const fs=require('fs');
const assert=(v,m)=>{if(!v)throw new Error(m);};
const world=fs.readFileSync('WORLD_DESIGN.md','utf8');
const rules=fs.readFileSync('DEVELOPMENT_RULES.md','utf8');
const handoff=fs.readFileSync('CURRENT_HANDOFF.md','utf8');
for(const term of [
  'Asclepius Regenerative Corporation','ARC','EDEN','Asclepius Containment & Response Unit',
  '阿斯克勒庇俄斯封鎖暨應變部隊','零號病例','水平傳播','腐殖床','普通感染者','獵食者','巨噬者','收割者','孵化者'
]) assert(world.includes(term),`WORLD_DESIGN 缺少正式世界觀詞彙：${term}`);
assert(world.includes('感染者身上的異變，本質上是永遠沒有收到停止命令的治療'), '缺少 EDEN 核心失控定調');
assert(world.includes('第一期')&&world.includes('第二期'), '缺少 ARC 兩期研究因果');
assert(world.includes('ARCADIA')&&world.includes('未定'), '未保留城市名稱未定狀態');
assert(rules.includes('v5.7.9 背景世界觀正式定調契約'), 'DEVELOPMENT_RULES 缺少世界觀契約');
assert(handoff.includes('ZeroCase v5.7.9｜背景世界觀正式定調'), 'CURRENT_HANDOFF 缺少 v5.7.9 交接摘要');
console.log('v5.7.9 world canon regression OK');
