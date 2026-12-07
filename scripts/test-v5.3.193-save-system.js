#!/usr/bin/env node
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..'),read=file=>fs.readFileSync(path.join(root,file),'utf8');
function memoryStorage(initial={}){const map=new Map(Object.entries(initial).map(([k,v])=>[k,String(v)]));return {getItem:k=>map.has(k)?map.get(k):null,setItem:(k,v)=>map.set(k,String(v)),removeItem:k=>map.delete(k),dump:k=>map.get(k)};}
const ctx={console,JSON,Object,Array,Number,String,Date,Error};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(read('js/save/save-system.js'),ctx);const api=ctx.ZERO_CASE_SAVE_SYSTEM;
assert.strictEqual(api.schemaVersion,17);assert.strictEqual(api.slotCount,5);assert.strictEqual(api.legacyKeys.primary,'silent_ward_save');
const legacy={character:'liao',hp:120,maxHp:200,fear:87,battery:4,maxBattery:30,cells:2,saveRibbons:2,level:7,place:'旅館',role:{name:'廖文傑'},equipment:{firearm:'9mm 手槍'},weaponAmmo:{},conditions:{},visited:{},flags:{}};
const store=memoryStorage({silent_ward_save:JSON.stringify(legacy)}),legacyLoad=api.load(store,1);assert(legacyLoad.ok&&legacyLoad.migrated);assert.strictEqual(legacyLoad.data.hp,120);assert.strictEqual(store.dump('silent_ward_save'),JSON.stringify(legacy));
const first=api.save({...legacy,hp:130,saveRibbons:1},store,1);assert(first.ok&&first.backupCreated);assert(store.dump('zero_case_save_slot_1'));assert.strictEqual(store.dump('zero_case_save_slot_1_backup'),JSON.stringify(legacy));
api.save({...legacy,hp:140,saveRibbons:0},store,1);const prior=JSON.parse(store.dump('zero_case_save_slot_1_backup'));assert.strictEqual(prior.hp,130);
api.save({...legacy,character:'maggie',role:{name:'麥琪'},hp:88,level:11},store,2);assert.strictEqual(api.load(store,2).data.hp,88);assert.strictEqual(api.load(store,1).data.hp,140);assert.strictEqual(api.list(store).length,5);assert.strictEqual(api.list(store)[1].summary.character,'麥琪');assert.strictEqual(api.list(store)[1].summary.level,11);assert(api.list(store)[1].summary.savedAt);
api.remove(store,2);assert.strictEqual(api.load(store,2).code,'missing');assert.strictEqual(api.load(store,1).ok,true);
store.setItem('zero_case_save_slot_1','{broken-json');const recovered=api.load(store,1);assert(recovered.ok&&recovered.recovered);assert.strictEqual(recovered.data.hp,130);
const runtime=read('js/core/game-runtime.js');assert(runtime.includes('saveSystem.save(snap,localStorage,slot==null?1:slot)'));assert(runtime.indexOf('saveSystem.save(snap,localStorage,slot==null?1:slot)')<runtime.indexOf('S.saveRibbons=snap.saveRibbons'));assert(runtime.includes('function deleteSaveSlot(slot)'));assert(runtime.includes('function loadFromSlot(slot)'));
const manifest=JSON.parse(read('build/standalone-modules.json'));assert(manifest.modules.indexOf('js/save/save-system.js')<manifest.modules.indexOf('js/save/save-slots-ui.js'));assert(manifest.modules.indexOf('js/save/save-slots-ui.js')<manifest.modules.indexOf('js/core/game-runtime.js'));assert.strictEqual(manifest.modules.length,85);
console.log('PASS v5.3.324 save system: five slots, legacy migration, per-slot backup, delete and independent data');
