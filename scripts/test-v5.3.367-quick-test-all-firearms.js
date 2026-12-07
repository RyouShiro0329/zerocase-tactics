const fs=require('fs'),vm=require('vm'),assert=require('assert');
const ctx={console,Math,document:{getElementById:()=>({style:{}})},window:{S:{},ZERO_CASE_REGISTER_INIT:()=>{},setCombatVisible:()=>{},ZERO_CASE_TERRAIN:{startCombat:async()=>{ctx.window.S.combat=true;}}}};
vm.createContext(ctx);
for(const file of ['js/weapons/weapon-registry.js','js/items/item-registry.js','js/dev/quick-test.js'])vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file});
(async()=>{
 const W=ctx.window.ZERO_CASE_WEAPON_REGISTRY,I=ctx.window.ZERO_CASE_ITEM_REGISTRY;
 assert(await ctx.window.ZERO_CASE_QUICK_TEST.launch('model70-random-combat'));
 const s=ctx.window.S,firearms=Object.values(W.definitions).filter(w=>I.definitions&&Object.values(I.definitions).some(d=>d.category==='firearm'&&d.weaponId===w.id));
 assert.equal(firearms.length,6,'正式槍械數量有變時請重新檢查快速測試配裝');
 for(const w of firearms){
  const item=Object.values(I.definitions).find(d=>d.category==='firearm'&&d.weaponId===w.id);
  assert.equal(I.count(s,item.id),1,`${w.name} 必須在麥琪測試背包內`);
  const pool=s.weaponAmmo[w.ammo.key];assert(pool&&pool.ammo>0,`${w.name} 須有裝填彈藥可供測試`);
  const reserve=s.weaponAmmo[w.ammo.reserveKey||w.ammo.key];assert(reserve&&reserve.reserve>0,`${w.name} 須有備彈可供測試`);
 }
 assert.equal(s.equipment.firearm,'Model 70');assert.equal(s.ammo,5);assert.equal(s.reserveAmmo,25);assert.equal(I.count(s,'championKnuckles'),1);
 const ids=I.inventoryIds().filter(id=>I.count(s,id)>0),occupied=ids.reduce((n,id)=>n+(I.get(id).footprint?.width||1),0);
 assert(occupied<=20,`快速測試背包不得超過 20 格：${occupied}`);
 console.log('v5.4.7 麥琪快速測試六把槍、彈藥與背包容量：通過');
})().catch(e=>{console.error(e);process.exitCode=1;});
