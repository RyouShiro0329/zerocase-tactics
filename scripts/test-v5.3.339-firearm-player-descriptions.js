#!/usr/bin/env node
'use strict';
const assert=require('assert'),fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.resolve(__dirname,'..'),src=fs.readFileSync(path.join(root,'js/items/item-registry.js'),'utf8');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(src,ctx);
const R=ctx.window.ZERO_CASE_ITEM_REGISTRY;
const expected={
 pistol:'使用 9×19mm 彈藥，15 發彈匣；每次射擊一發，採整匣更換。',
 mp5:'使用 9×19mm 彈藥，30 發彈匣；固定以五連發射擊，採整匣更換。',
 fal:'使用 7.62×51mm NATO 彈藥，20 發彈匣；固定三連發，採整匣更換。',
 remington870:'使用 12 號霰彈，8 發管式彈倉；每次射擊一發，在戰鬥中逐發裝填。',
 win_model70:'使用 .308 Winchester，5 發內置彈倉；栓動射擊，射擊前必須瞄準，戰鬥中逐發裝填。'
};
for(const [id,desc] of Object.entries(expected)) assert.strictEqual(R.get(id).description,desc,id+' 玩家說明不符規範');
const forbidden=['傷害','命中率','獨立判定','ms','射程','衰減','公式'];
for(const id of Object.keys(expected)) for(const word of forbidden) assert(!R.get(id).description.includes(word),id+' 玩家說明洩漏內部資料: '+word);
const weapons=fs.readFileSync(path.join(root,'js/weapons/weapon-registry.js'),'utf8');
for(const token of ['playerDamage:{min:30,max:40}','playerDamage:{min:29,max:41}','playerDamage:{min:58,max:72}','playerDamage:{min:19,max:35}','playerHitChance','burstIntervalMs:95','burstIntervalMs:350','combat:{range:']) assert(weapons.includes(token),'Weapon Registry 內部戰鬥資料不得移除: '+token);
console.log('PASS v5.3.359 firearm player descriptions: only ammo/capacity/fire mode/reload mode are exposed; combat internals retained');
