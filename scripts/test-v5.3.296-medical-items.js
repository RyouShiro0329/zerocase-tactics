const zcExternal=require('./test-utils/external-source');
'use strict';
const fs=require('fs'),assert=require('assert'),crypto=require('crypto'),vm=require('vm');
const root=process.cwd();
const assetMap=['assets/items/first-aid-dressing.png','assets/items/painkiller.jpg','assets/items/trauma-kit.jpg'];
for(const rel of assetMap){const a=zcExternal.readFile(rel),png=a.length>=8&&a.subarray(0,8).equals(Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a])),jpeg=a.length>4&&a[0]===0xff&&a[1]===0xd8&&a[a.length-2]===0xff&&a[a.length-1]===0xd9;assert(png||jpeg,rel+' not a complete PNG/JPEG');}
const ctx={window:{ZERO_CASE_WEAPON_REGISTRY:{resolve:()=>null,get:()=>null}},console};vm.createContext(ctx);vm.runInContext(zcExternal.readFile('js/items/item-registry.js','utf8'),ctx);const R=ctx.window.ZERO_CASE_ITEM_REGISTRY;
assert.strictEqual(R.version,'5.12.1');assert.strictEqual(R.get('med').name,'急救敷料包');assert.strictEqual(R.get('painkiller').stateKey,'painkillers');assert.strictEqual(R.get('traumaKit').useKind,'resourceHeal');assert.strictEqual(R.get('traumaKit').resourceMax,400);assert.strictEqual(R.get('traumaKit').maxHealPerUse,100);assert.strictEqual(R.get('medicalBag').resourceMax,120);assert.strictEqual(R.get('medicalBag').maxHealPerUse,60);
let seq=[.9,.1],i=0;let loot=R.generateCombatLoot({},'infected',()=>seq[i++]??.9);assert(loot.some(x=>x.type==='painkiller'&&x.count===1));
seq=[.9,.9,.01];i=0;loot=R.generateCombatLoot({},'experiment',()=>seq[i++]??.9);assert(loot.some(x=>x.type==='traumaKit'&&x.count===1));
const status=zcExternal.readFile('js/status/status-system-v1.js','utf8'),runtime=zcExternal.readFile('js/core/game-runtime.js','utf8'),html=zcExternal.readFile('index.html','utf8');
assert(status.includes('state.painkillerTurns=Math.max(0,Number(state.painkillerTurns)-1)'));assert(status.includes('&&!painkillerActive()'));
assert(runtime.includes('S.painkillerTurns=3'));assert(runtime.includes("def.useKind==='resourceHeal'"));assert(runtime.includes("你使用'+def.name+'，恢復 '+healed+' 點生命。"));
for(const rel of assetMap){assert(html.includes(rel),rel+' not embedded in standalone');const bytes=zcExternal.readFile(rel),mime=rel.endsWith('.png')?'png':'jpeg',uri='data:image/'+mime+';base64,'+bytes.toString('base64');assert(zcExternal.containsMedia(html,bytes),rel+' exact standalone bytes missing');}
console.log('PASS v5.3.324 medical items '+assetMap.map(p=>crypto.createHash('sha256').update(zcExternal.readFile(p)).digest('hex').slice(0,12)).join(' '));
