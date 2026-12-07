const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');

function runtime(){
  const state={ownedItems:{remington870:1,beretta92f:1},weaponAmmo:{pistol:{reserve:12},shotgun:{reserve:6}},med:2,saveRibbons:1,bandages:3,splints:0,antibiotics:0,equipment:{firearm:'貝瑞塔 92F',melee:'空手'},storageState:{items:{},slots:[]}};
  const context={console,window:{S:state,ZERO_CASE_REGISTER_INIT(){}},document:{querySelector(){return null},getElementById(){return null},addEventListener(){},body:{appendChild(){}},head:{appendChild(){}}},CSS:{escape:String},S:state};
  context.window.window=context.window;context.window.document=context.document;context.window.CSS=context.CSS;
  vm.createContext(context);
  vm.runInContext(read('js/items/item-registry.js'),context,{filename:'item-registry.js'});
  vm.runInContext(read('js/inventory/inventory-grid.js'),context,{filename:'inventory-grid.js'});
  vm.runInContext(read('js/safehouse/storage-state.js'),context,{filename:'storage-state.js'});
  return {context,state};
}

{
  const {context,state}=runtime(),slots=context.window.ZERO_CASE_INVENTORY_SLOTS;
  assert.equal(typeof slots.sort,'function','背包 owner 必須提供自動整理 API');
  assert.equal(typeof slots.slotSnapshot,'function','安全屋背包必須讀取正式背包格位快照');
  slots.sort(state);
  assert.deepStrictEqual(Array.from(slots.slotSnapshot(state)).slice(0,9),['remington870','@remington870','pistol','ammo9','shell','med#0','bandage#0','save',null],'背包須依武器、彈藥、醫療、其他排序並壓縮空位，並讓醫療處置依新規則占格');
  assert.equal(slots.moveSafehouseSlot(2,10,state),true,'安全屋整理模式必須可把物品拖到指定空格');
  assert.equal(Array.from(slots.safehouseSlotSnapshot(state))[10],'pistol','手動拖曳後物品必須留在玩家指定格，不得自行緊縮到其他位置');
}

{
  const {context,state}=runtime(),storage=context.window.ZERO_CASE_STORAGE;
  storage.deposit('save',1,state,10);storage.deposit('med',2,state,15);storage.deposit('ammo9',12,state,20);storage.deposit('pistol',1,state,25);
  assert.equal(typeof storage.sort,'function','儲物箱 owner 必須提供自動整理 API');
  storage.sort(state);
  assert.deepStrictEqual(Array.from(storage.slotSnapshot(state)).slice(0,5),['pistol','ammo9','med','save',null],'儲物箱須依武器、彈藥、醫療、其他排序並壓縮空位');
}

{
  const {context,state}=runtime();let deposited=0;
  context.window.ZERO_CASE_SAFEHOUSE_STATE={ensure:()=>({discovered:true})};
  context.window.ZERO_CASE_STORAGE={canStore:()=>true,count:()=>0,deposit:()=>{deposited++;return 1},withdraw:()=>0};
  context.window.ZERO_CASE_ITEM_REGISTRY={inventoryIds:()=>[],count:()=>1,get:()=>({name:'測試物品'})};
  vm.runInContext(read('js/safehouse/safehouse-controller.js'),context,{filename:'safehouse-controller.js'});
  assert.equal(context.window.ZERO_CASE_SAFEHOUSE.storageAction('deposit:save:all'),false,'安全屋介面關閉時不得操作儲物箱');
  assert.equal(deposited,0,'安全屋外不得改動儲物資料');
}

{
  const safe=read('js/safehouse/safehouse-controller.js');
  assert(safe.includes('zcStorageTabs'),'安全屋儲物介面必須提供背包／儲物箱分頁');
  assert(safe.includes('zcStorageSummary'),'安全屋儲物介面必須顯示已用與剩餘格數');
  assert(safe.includes('zcStorageDetail'),'點選物品後必須顯示物品資訊與轉移操作');
  assert(safe.includes('zcBagUnslotted')&&safe.includes("unslotted.innerHTML=''"),'舊的不占格醫療區必須停用，醫療處置改走正式背包格');
  assert(safe.includes('quick-deposit')&&safe.includes('quick-withdraw'),'物品格角落必須提供整批快速轉移');
  assert(safe.includes('sort-bag')&&safe.includes('sort-storage'),'背包與儲物箱必須可各自自動整理');
  assert(safe.includes('is-arranging'),'整理模式必須同時顯示背包與儲物箱');
}

{
  const runtimeSource=read('js/core/game-runtime.js');
  const start=runtimeSource.indexOf('function renderLocation(){'),end=runtimeSource.indexOf('\nconst ROOM_FLOOR=',start);
  assert(start>=0&&end>start,'找不到世界地圖 renderer');
  const nodes={placeTxt:{textContent:''},locationDescription:{textContent:''},navOptions:{innerHTML:''}};
  const regionApi={worldThemes:()=>[],worldLandmarks:()=>[]};
  const context={ROOMS:{lobby:{name:'大廳'}},S:{room:'lobby'},window:{ZERO_CASE_REGIONS:regionApi,ZERO_CASE_WORLD_STATE:{},ZERO_CASE_SAFEHOUSE_STATE:{ensure:()=>({discovered:false})}},$:id=>nodes[id]};
  vm.createContext(context);vm.runInContext(runtimeSource.slice(start,end)+'\nrenderLocation();',context);
  assert.equal(nodes.locationDescription.textContent,'','世界地圖不得直接解說未知、鎖定或解鎖規則');
}

console.log('PASS v5.3.282 safehouse storage mobile UI / sort / safehouse-only gate / implicit map discovery');
