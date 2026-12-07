/* ZeroCase v5.7.11 — schema 12 adds an independent MP5 loaded-magazine pool while preserving shared 9×19mm reserve. */
(function(){
  'use strict';
  const CURRENT_SCHEMA=17;
  const GAME_VERSION='5.12.1';
  const SLOT_COUNT=5;
  const EXPORT_FORMAT='zero-case-save';
  const EXPORT_FORMAT_VERSION=1;
  const EXPORT_PACKAGE_TYPE='slot';
  const EXPORT_INTEGRITY='fnv1a32-utf16';
  const LEGACY_KEYS=Object.freeze({primary:'silent_ward_save',backup:'silent_ward_save_backup'});
  const slotKey=slot=>'zero_case_save_slot_'+slot;
  const backupKey=slot=>'zero_case_save_slot_'+slot+'_backup';
  const normalizeSlot=slot=>{slot=Number(slot);if(!Number.isInteger(slot)||slot<1||slot>SLOT_COUNT)throw failure('invalid_slot','存檔槽位不存在。');return slot;};
  const isObject=value=>!!value&&typeof value==='object'&&!Array.isArray(value);
  const clone=value=>JSON.parse(JSON.stringify(value));
  function failure(code,message,cause){const err=new Error(message);err.code=code;if(cause)err.cause=cause;return err;}
  function canonical(value){
    if(value===null)return 'null';
    if(Array.isArray(value))return '['+value.map(canonical).join(',')+']';
    if(isObject(value))return '{'+Object.keys(value).sort().map(key=>JSON.stringify(key)+':'+canonical(value[key])).join(',')+'}';
    if(typeof value==='string'||typeof value==='boolean')return JSON.stringify(value);
    if(typeof value==='number'&&Number.isFinite(value))return JSON.stringify(value);
    throw failure('invalid_export_value','匯出資料包含無法保存的值。');
  }
  function checksumValue(value){
    const text=canonical(value);let hash=0x811c9dc5;
    for(let i=0;i<text.length;i++){
      const code=text.charCodeAt(i);
      hash^=code&255;hash=Math.imul(hash,0x01000193)>>>0;
      hash^=(code>>>8)&255;hash=Math.imul(hash,0x01000193)>>>0;
    }
    return hash.toString(16).padStart(8,'0');
  }
  function migrate(value){
    if(!isObject(value))throw failure('invalid_root','存檔根資料不是物件。');
    const data=clone(value),rawVersion=data.saveSchemaVersion==null?0:Number(data.saveSchemaVersion);
    if(!Number.isInteger(rawVersion)||rawVersion<0)throw failure('invalid_schema','存檔版本格式錯誤。');
    if(rawVersion>CURRENT_SCHEMA)throw failure('future_schema','存檔版本比目前遊戲更新。');
    const meta=isObject(data.saveMeta)?data.saveMeta:{};
    if(rawVersion<2){
      data.stamina=100;data.maxStamina=100;data.actionPoints=2;data.maxActionPoints=2;
      delete data.fear;delete data.battery;delete data.maxBattery;delete data.cells;
      data.saveSchemaVersion=2;
      data.saveMeta=Object.assign({},meta,{schemaVersion:2,migratedFrom:rawVersion});
    }else{
      data.maxStamina=Math.max(1,Number(data.maxStamina)||100);data.stamina=Math.max(0,Math.min(data.maxStamina,Number(data.stamina)||0));
      data.maxActionPoints=Math.max(1,Number(data.maxActionPoints)||2);data.actionPoints=Math.max(0,Math.min(data.maxActionPoints,Number(data.actionPoints)||0));
      delete data.fear;delete data.battery;delete data.maxBattery;delete data.cells;
      data.saveMeta=Object.assign({},meta,{schemaVersion:2});
    }
    if(Number(data.saveSchemaVersion)<3){
      const firearm=String(data.equipment?.firearm||''),maggie=data.character==='maggie';
      data.ownedItems=maggie?{championKnuckles:1,beretta92f:1,remington870:1}:{fieldKnife:1,beretta92f:1};
      if(/870|霰彈槍/i.test(firearm))data.ownedItems.remington870=1;
      if(/貝瑞塔|9mm|手槍/i.test(firearm))data.ownedItems.beretta92f=1;
      data.equipment=isObject(data.equipment)?data.equipment:{};
      if(maggie&&/趾虎|指虎|戰術折刀|消防斧/.test(String(data.equipment.melee||'')))data.equipment.melee='冠軍指虎';
      if(!maggie&&/伸縮棍|戰術刀/.test(String(data.equipment.melee||'')))data.equipment.melee='野戰軍刀';
      data.saveSchemaVersion=3;data.saveMeta=Object.assign({},data.saveMeta,{schemaVersion:3,migratedFrom:rawVersion});
    }
    if(Number(data.saveSchemaVersion)<4){data.regionState={activeTheme:'',activeNode:'',nodes:{}};data.saveSchemaVersion=4;data.saveMeta=Object.assign({},data.saveMeta,{schemaVersion:4,migratedFrom:rawVersion});}
    if(Number(data.saveSchemaVersion)<5){const legacyUnlocks=isObject(data.regionState?.unlockedThemes)?clone(data.regionState.unlockedThemes):{hotel:true};legacyUnlocks.hotel=true;data.worldState={flags:{city_power_restored:false,fire_rescue_route_open:false,port_logistics_access:false,sterilization_camp_discovered:false,sterilization_base_access:false,final_lab_location_known:false},knownThemes:Object.assign({hotel:true},legacyUnlocks),unlockedThemes:legacyUnlocks,discoveredSecrets:{},changedNodes:{}};data.regionState=isObject(data.regionState)?data.regionState:{activeTheme:'',activeNode:'',nodes:{}};data.regionState.unlockedThemes=data.worldState.unlockedThemes;data.saveSchemaVersion=5;data.saveMeta=Object.assign({},data.saveMeta,{schemaVersion:5,migratedFrom:rawVersion});}
    if(Number(data.saveSchemaVersion)<6){data.materials={gunpowder:0,metal_parts:0,chemicals:0,cloth:0,electronics:0,fuel:0};data.recipeState={unlocked:{}};data.safehouseState={discovered:false,workbenchLevel:0,equipment:{workbench:false,medical:false,mapTable:false,intelWall:false,power:false}};data.saveSchemaVersion=6;data.saveMeta=Object.assign({},data.saveMeta,{schemaVersion:6,migratedFrom:rawVersion});}
    if(Number(data.saveSchemaVersion)<7){data.storageState={items:{ammo9:0,shell:0,med:0,save:0,bandage:0,splint:0,antibiotic:0}};data.saveSchemaVersion=7;data.saveMeta=Object.assign({},data.saveMeta,{schemaVersion:7,migratedFrom:rawVersion});}
    if(Number(data.saveSchemaVersion)<8){data.storageState=isObject(data.storageState)?data.storageState:{items:{}};data.storageState.slots=Array(40).fill(null);const ids=['ammo9','shell','med','save','bandage','splint','antibiotic'];for(const id of ids){if(Number(data.storageState.items?.[id])>0){const n=data.storageState.slots.indexOf(null);if(n>=0)data.storageState.slots[n]=id;}}data.saveSchemaVersion=8;data.saveMeta=Object.assign({},data.saveMeta,{schemaVersion:8,migratedFrom:rawVersion});}
    if(Number(data.saveSchemaVersion)<9){data.memoState={entries:{}};data.saveSchemaVersion=9;data.saveMeta=Object.assign({},data.saveMeta,{schemaVersion:9,migratedFrom:rawVersion});}
    if(Number(data.saveSchemaVersion)<10){data.safehouseState=isObject(data.safehouseState)?data.safehouseState:{discovered:false,workbenchLevel:0,equipment:{}};data.safehouseState.keyEquipment=isObject(data.safehouseState.keyEquipment)?data.safehouseState.keyEquipment:{recovered:{},installed:{}};data.safehouseState.keyEquipment.recovered=isObject(data.safehouseState.keyEquipment.recovered)?data.safehouseState.keyEquipment.recovered:{};data.safehouseState.keyEquipment.installed=isObject(data.safehouseState.keyEquipment.installed)?data.safehouseState.keyEquipment.installed:{};data.saveSchemaVersion=10;data.saveMeta=Object.assign({},data.saveMeta,{schemaVersion:10,migratedFrom:rawVersion});}
    if(Number(data.saveSchemaVersion)<11){data.safehouseState=isObject(data.safehouseState)?data.safehouseState:{discovered:false,workbenchLevel:0,equipment:{}};data.safehouseState.keyEquipment=isObject(data.safehouseState.keyEquipment)?data.safehouseState.keyEquipment:{recovered:{},installed:{}};data.safehouseState.keyEquipment.carried=isObject(data.safehouseState.keyEquipment.carried)?data.safehouseState.keyEquipment.carried:{};data.safehouseState.keyEquipment.recovered=isObject(data.safehouseState.keyEquipment.recovered)?data.safehouseState.keyEquipment.recovered:{};data.safehouseState.keyEquipment.installed=isObject(data.safehouseState.keyEquipment.installed)?data.safehouseState.keyEquipment.installed:{};data.saveSchemaVersion=11;data.saveMeta=Object.assign({},data.saveMeta,{schemaVersion:11,migratedFrom:rawVersion});}
    if(Number(data.saveSchemaVersion)<12){data.weaponAmmo=isObject(data.weaponAmmo)?data.weaponAmmo:{};if(!isObject(data.weaponAmmo.mp5))data.weaponAmmo.mp5={ammo:0,reserve:0,spareMagazines:0,magCapacity:30};else{data.weaponAmmo.mp5.ammo=Math.max(0,Number(data.weaponAmmo.mp5.ammo)||0);data.weaponAmmo.mp5.reserve=0;data.weaponAmmo.mp5.spareMagazines=0;data.weaponAmmo.mp5.magCapacity=30;}data.saveSchemaVersion=12;data.saveMeta=Object.assign({},data.saveMeta,{schemaVersion:12,migratedFrom:rawVersion});}
    if(Number(data.saveSchemaVersion)<13){data.weaponAmmo=isObject(data.weaponAmmo)?data.weaponAmmo:{};if(!isObject(data.weaponAmmo.model500))data.weaponAmmo.model500={ammo:0,reserve:0,spareMagazines:0,magCapacity:5};data.saveSchemaVersion=13;data.saveMeta=Object.assign({},data.saveMeta,{schemaVersion:13,migratedFrom:rawVersion});}
    if(Number(data.saveSchemaVersion)<14){const oldTrauma=Math.max(0,Math.floor(Number(data.traumaKits)||0));data.medicalBags=Array.isArray(data.medicalBags)?data.medicalBags.map(v=>Math.max(1,Math.min(120,Number(v)||120))):[];data.traumaKitCharges=Array.isArray(data.traumaKitCharges)?data.traumaKitCharges.map(v=>Math.max(1,Math.min(400,Number(v)||400))):Array(oldTrauma).fill(400);data.traumaKits=0;data.storageState=isObject(data.storageState)?data.storageState:{items:{},slots:[]};data.storageState.resourceCharges=isObject(data.storageState.resourceCharges)?data.storageState.resourceCharges:{medicalBag:[],traumaKit:[]};data.storageState.resourceCharges.medicalBag=Array.isArray(data.storageState.resourceCharges.medicalBag)?data.storageState.resourceCharges.medicalBag:[];data.storageState.resourceCharges.traumaKit=Array.isArray(data.storageState.resourceCharges.traumaKit)?data.storageState.resourceCharges.traumaKit:Array(Math.max(0,Number(data.storageState.items?.traumaKit)||0)).fill(400);data.saveSchemaVersion=14;data.saveMeta=Object.assign({},data.saveMeta,{schemaVersion:14,migratedFrom:rawVersion});}
    if(Number(data.saveSchemaVersion)<15){data.conditions=isObject(data.conditions)?data.conditions:{};data.conditions.torsoInjury=!!data.conditions.torsoInjury;data.conditions.headInjury=!!data.conditions.headInjury;data.equipment=isObject(data.equipment)?data.equipment:{};if(data.equipment.torso==null)data.equipment.torso=data.equipment.chest||'無';if(data.equipment.hands==null)data.equipment.hands='無';if(data.equipment.feet==null)data.equipment.feet=data.equipment.legs||'無';data.saveSchemaVersion=15;data.saveMeta=Object.assign({},data.saveMeta,{schemaVersion:15,migratedFrom:rawVersion});}
    if(Number(data.saveSchemaVersion)<16){data.conditions=isObject(data.conditions)?data.conditions:{};const oldBleeding=Math.max(0,Math.floor(Number(data.conditions.bleeding)||0));data.conditions.bleeding=Math.min(5,oldBleeding);data.conditions.bleedingStacks=oldBleeding>0?1:0;data.conditions.headInjury=!!data.conditions.headInjury;data.conditions.headInjuryTurns=data.conditions.headInjury?3:0;data.saveSchemaVersion=16;data.saveMeta=Object.assign({},data.saveMeta,{schemaVersion:16,migratedFrom:rawVersion});}
    if(Number(data.saveSchemaVersion)<17){data.conditions=isObject(data.conditions)?data.conditions:{};data.conditions.infection=0;data.saveSchemaVersion=17;data.saveMeta=Object.assign({},data.saveMeta,{schemaVersion:17,migratedFrom:rawVersion});}
    if(isObject(data.conditions)&&!Object.prototype.hasOwnProperty.call(data.conditions,'infection'))data.conditions.infection=0;
    // 新劫匪與地面火焰是schema17內向後相容的可選欄位；異常資料不能靜默變成合法。
    const normalizeNewMap=map=>{
      if(!isObject(map))return;if(map.groundFires==null)map.groundFires=[];
      if(!Array.isArray(map.groundFires))throw failure('invalid_ground_fire','地面火焰格式錯誤。');
      const total=(Number(map.rows)||15)*(Number(map.cols)||15),seen=new Set();
      for(const f of map.groundFires){if(!isObject(f)||!Number.isInteger(f.slot)||f.slot<0||f.slot>total||seen.has(f.slot)||!Number.isInteger(f.turns)||f.turns<0||f.turns>2||!Number.isInteger(f.bornRound)||f.bornRound<0||!Number.isInteger(f.lastTickRound)||f.lastTickRound<0)throw failure('invalid_ground_fire','地面火焰資料損毀。');if(f.stage==null)f.stage=f.turns===1?'cross':'single';if(!['single','cross'].includes(f.stage))throw failure('invalid_ground_fire','地面火焰階段資料損毀。');seen.add(f.slot);}
    };
    const normalizeNewEnemy=(e,map)=>{
      if(!isObject(e)||!['owlchief','arsonist'].includes(e.type||e.key))return;
      const total=isObject(map)?(Number(map.rows)||15)*(Number(map.cols)||15):Infinity;
      if(e.slot!=null&&(!Number.isInteger(e.slot)||e.slot<0||e.slot>total))throw failure('invalid_raider','劫匪格位資料錯誤。');
      if(e.enemyAmmo!=null&&(!Number.isInteger(e.enemyAmmo)||e.enemyAmmo<0))throw failure('invalid_raider','劫匪彈量資料錯誤。');
      if(e.hp!=null&&(!Number.isFinite(e.hp)||e.hp<0))throw failure('invalid_raider','劫匪生命資料錯誤。');
      if(e._reinforcementsSpawned==null)e._reinforcementsSpawned=false;
      if(typeof e._reinforcementsSpawned!=='boolean')throw failure('invalid_raider','劫匪增援旗標格式錯誤。');
      if(e._molotovTargetSlot==null)e._molotovTargetSlot=null;
      if(e._molotovTargetSlot!==null&&(!Number.isInteger(e._molotovTargetSlot)||e._molotovTargetSlot<0||e._molotovTargetSlot>total))throw failure('invalid_raider','燃燒瓶目標格格式錯誤。');
    };
    normalizeNewMap(data.combatMap);if(Array.isArray(data.enemies))data.enemies.forEach(e=>normalizeNewEnemy(e,data.combatMap));
    for(const rec of Object.values(isObject(data.regionState?.nodes)?data.regionState.nodes:{})){if(!isObject(rec))continue;normalizeNewMap(rec.map);if(Array.isArray(rec.enemies))rec.enemies.forEach(e=>normalizeNewEnemy(e,rec.map));}
    data.saveSchemaVersion=CURRENT_SCHEMA;data.saveMeta=Object.assign({},data.saveMeta,{schemaVersion:CURRENT_SCHEMA});
    return {data,from:rawVersion,to:CURRENT_SCHEMA,migrated:rawVersion!==CURRENT_SCHEMA};
  }
  function validate(data){
    const errors=[];
    if(!isObject(data))return ['存檔根資料不是物件。'];
    if(typeof data.character!=='string'||!data.character.trim())errors.push('缺少角色資料。');
    for(const key of ['role','equipment','ownedItems','weaponAmmo','conditions','visited','flags','regionState','materials','recipeState','safehouseState','storageState','memoState'])if(data[key]!=null&&!isObject(data[key]))errors.push(key+' 格式錯誤。');
    for(const key of ['hp','maxHp','stamina','maxStamina','actionPoints','maxActionPoints','ammo','saveRibbons'])if(data[key]!=null&&!Number.isFinite(Number(data[key])))errors.push(key+' 不是有效數值。');
    for(const key of ['fear','battery','maxBattery','cells'])if(Object.prototype.hasOwnProperty.call(data,key))errors.push(key+' 是已停用欄位。');
    if(data.safehouseState?.keyEquipment!=null&&!isObject(data.safehouseState.keyEquipment))errors.push('safehouseState.keyEquipment 格式錯誤。');
    if(data.safehouseState?.keyEquipment?.carried!=null&&!isObject(data.safehouseState.keyEquipment.carried))errors.push('safehouseState.keyEquipment.carried 格式錯誤。');
    if(data.safehouseState?.keyEquipment?.recovered!=null&&!isObject(data.safehouseState.keyEquipment.recovered))errors.push('safehouseState.keyEquipment.recovered 格式錯誤。');
    if(data.safehouseState?.keyEquipment?.installed!=null&&!isObject(data.safehouseState.keyEquipment.installed))errors.push('safehouseState.keyEquipment.installed 格式錯誤。');
    if(isObject(data.conditions)&&Object.prototype.hasOwnProperty.call(data.conditions,'infection')&&(!Number.isInteger(data.conditions.infection)||data.conditions.infection<0||data.conditions.infection>100))errors.push('污染值必須是 0～100 的整數。');
    if(Number(data.saveSchemaVersion)!==CURRENT_SCHEMA)errors.push('存檔 schema 版本不相容。');
    return errors;
  }
  function parse(raw,source){
    if(raw==null||raw==='')return {ok:false,source,code:'missing',message:'沒有存檔。'};
    try{
      const migrated=migrate(JSON.parse(raw)),errors=validate(migrated.data);
      if(errors.length)return {ok:false,source,code:'invalid_data',message:errors.join(' ')};
      return Object.assign({ok:true,source},migrated);
    }catch(err){return {ok:false,source,code:err.code||'corrupt_json',message:err.message||'存檔資料損毀。'};}
  }
  function prepare(snapshot){
    const migrated=migrate(snapshot),data=migrated.data;
    data.saveSchemaVersion=CURRENT_SCHEMA;
    data.saveMeta=Object.assign({},data.saveMeta,{schemaVersion:CURRENT_SCHEMA,gameVersion:GAME_VERSION,savedAt:new Date().toISOString()});
    const errors=validate(data);if(errors.length)throw failure('invalid_data',errors.join(' '));
    return data;
  }
  function readRaw(storage,slot,backup){
    slot=normalizeSlot(slot);
    const raw=storage.getItem(backup?backupKey(slot):slotKey(slot));
    if(raw!=null&&raw!=='')return raw;
    if(slot===1)return storage.getItem(backup?LEGACY_KEYS.backup:LEGACY_KEYS.primary);
    return null;
  }
  function save(snapshot,storage,slot){
    storage=storage||window.localStorage;slot=normalizeSlot(slot==null?1:slot);
    if(!storage||typeof storage.getItem!=='function'||typeof storage.setItem!=='function')throw failure('storage_unavailable','找不到可用的存檔空間。');
    const data=prepare(snapshot),serialized=JSON.stringify(data),previous=readRaw(storage,slot,false);
    data.saveMeta=Object.assign({},data.saveMeta,{slot});
    const finalSerialized=JSON.stringify(data);
    if(previous){
      const inspected=parse(previous,'slot'+slot);
      if(inspected.code==='future_schema')throw failure('newer_save_exists','現有存檔來自更新版本，已停止覆寫。');
      if(inspected.ok)storage.setItem(backupKey(slot),previous);
    }
    storage.setItem(slotKey(slot),finalSerialized);
    return {ok:true,data,slot,backupCreated:!!previous&&parse(previous,'slot'+slot).ok};
  }
  function load(storage,slot){
    storage=storage||window.localStorage;slot=normalizeSlot(slot==null?1:slot);
    if(!storage||typeof storage.getItem!=='function')return {ok:false,code:'storage_unavailable',message:'找不到可用的存檔空間。',attempts:[]};
    const attempts=[];
    try{
      for(const source of ['primary','backup']){
        const result=parse(readRaw(storage,slot,source==='backup'),'slot'+slot+'-'+source);attempts.push(result);
        if(result.ok)return Object.assign({},result,{slot,recovered:source==='backup',attempts});
      }
    }catch(err){return {ok:false,code:'storage_error',message:err.message||'無法讀取存檔空間。',attempts};}
    const found=attempts.some(item=>item.code!=='missing');
    return {ok:false,code:found?'invalid_save':'missing',message:found?'此槽位的存檔與備份都無法讀取。':'此槽位沒有存檔。',attempts};
  }
  function remove(storage,slot){
    storage=storage||window.localStorage;slot=normalizeSlot(slot);
    if(!storage||typeof storage.removeItem!=='function')throw failure('storage_unavailable','找不到可用的存檔空間。');
    storage.removeItem(slotKey(slot));storage.removeItem(backupKey(slot));
    if(slot===1){storage.removeItem(LEGACY_KEYS.primary);storage.removeItem(LEGACY_KEYS.backup);}
    return {ok:true,slot};
  }
  function summary(data,slot,recovered){
    const meta=data.saveMeta||{};
    return {slot,character:data.role?.name||data.character||'未知',level:Number(data.level||1),place:data.place||data.room||'未知地點',savedAt:meta.savedAt||'',gameVersion:meta.gameVersion||'',recovered:!!recovered};
  }
  function list(storage){
    storage=storage||window.localStorage;
    const slots=[];for(let slot=1;slot<=SLOT_COUNT;slot++){const result=load(storage,slot);slots.push(result.ok?{ok:true,slot,summary:summary(result.data,slot,result.recovered)}:{ok:false,slot,code:result.code,message:result.message});}return slots;
  }
  function exportFileName(sum,slot){
    const who=String(sum.character||'角色').replace(/[\\/:*?"<>|\s]+/g,'_').slice(0,32)||'角色';
    const stamp=String(sum.savedAt||new Date().toISOString()).replace(/\.\d{3}Z$/,'Z').replace(/[-:]/g,'').replace('T','_').replace('Z','');
    return 'ZeroCase_Save_Slot'+slot+'_'+who+'_'+stamp+'.zcsave';
  }
  function createExport(storage,slot){
    storage=storage||window.localStorage;slot=normalizeSlot(slot);
    const loaded=load(storage,slot);if(!loaded.ok)throw failure(loaded.code||'missing',loaded.message||'此槽位沒有可匯出的存檔。');
    const data=clone(loaded.data),sum=summary(data,slot,loaded.recovered);
    const body={format:EXPORT_FORMAT,exportFormatVersion:EXPORT_FORMAT_VERSION,packageType:EXPORT_PACKAGE_TYPE,exportedAt:new Date().toISOString(),exporterGameVersion:GAME_VERSION,saveSchemaVersion:Number(data.saveSchemaVersion),slotMetadata:{sourceSlot:slot,character:sum.character,level:sum.level,place:sum.place,savedAt:sum.savedAt,gameVersion:sum.gameVersion,recovered:sum.recovered},saveData:data};
    const container=Object.assign({},body,{integrity:{algorithm:EXPORT_INTEGRITY,value:checksumValue(body)}});
    return {ok:true,slot,summary:sum,container,text:JSON.stringify(container,null,2),fileName:exportFileName(sum,slot)};
  }
  function inspectImport(raw){
    if(typeof raw!=='string'||!raw.trim())throw failure('empty_import','匯入檔案是空的。');
    let container;try{container=JSON.parse(raw);}catch(err){throw failure('invalid_export_json','匯入檔不是有效的 ZeroCase 存檔檔案。',err);}
    if(!isObject(container)||container.format!==EXPORT_FORMAT)throw failure('invalid_export_format','這不是 ZeroCase 匯出存檔。');
    const formatVersion=Number(container.exportFormatVersion);
    if(!Number.isInteger(formatVersion)||formatVersion<1)throw failure('invalid_export_version','匯出格式版本無效。');
    if(formatVersion>EXPORT_FORMAT_VERSION)throw failure('future_export_format','此匯出檔來自更新版本的 ZeroCase，請使用更新版遊戲匯入。');
    if(container.packageType!==EXPORT_PACKAGE_TYPE)throw failure('unsupported_export_type','目前版本不支援這種 ZeroCase 匯出封裝。');
    if(!isObject(container.integrity)||container.integrity.algorithm!==EXPORT_INTEGRITY||typeof container.integrity.value!=='string')throw failure('invalid_integrity','匯出檔缺少可辨識的完整性校驗。');
    const body=clone(container);delete body.integrity;
    if(checksumValue(body)!==container.integrity.value.toLowerCase())throw failure('integrity_mismatch','匯出檔完整性校驗失敗，檔案可能已損毀或被修改。');
    if(typeof container.exportedAt!=='string'||Number.isNaN(Date.parse(container.exportedAt)))throw failure('invalid_export_metadata','匯出時間格式無效。');
    if(!isObject(container.slotMetadata)||!isObject(container.saveData))throw failure('invalid_export_data','匯出檔缺少存檔資料。');
    const declaredSchema=Number(container.saveSchemaVersion),rawSchema=container.saveData.saveSchemaVersion==null?0:Number(container.saveData.saveSchemaVersion);
    if(!Number.isInteger(declaredSchema)||declaredSchema!==rawSchema)throw failure('schema_metadata_mismatch','匯出檔的 schema 標記與實際存檔不一致。');
    const migrated=migrate(container.saveData),errors=validate(migrated.data);if(errors.length)throw failure('invalid_data',errors.join(' '));
    const sourceSlot=Number(container.slotMetadata.sourceSlot),slot=Number.isInteger(sourceSlot)&&sourceSlot>=1&&sourceSlot<=SLOT_COUNT?sourceSlot:1;
    return {ok:true,format:EXPORT_FORMAT,exportFormatVersion:formatVersion,exportedAt:container.exportedAt,exporterGameVersion:String(container.exporterGameVersion||''),data:migrated.data,migrated:migrated.migrated,from:migrated.from,to:migrated.to,summary:summary(migrated.data,slot,!!container.slotMetadata.recovered)};
  }
  function importToSlot(raw,storage,slot){
    storage=storage||window.localStorage;slot=normalizeSlot(slot);
    if(!storage||typeof storage.getItem!=='function'||typeof storage.setItem!=='function')throw failure('storage_unavailable','找不到可用的存檔空間。');
    const inspected=inspectImport(raw),data=clone(inspected.data),previous=readRaw(storage,slot,false);
    if(previous){
      const prior=parse(previous,'slot'+slot);
      if(prior.code==='future_schema')throw failure('newer_save_exists','現有存檔來自更新版本，已停止匯入覆寫。');
      if(prior.ok)storage.setItem(backupKey(slot),previous);
    }
    data.saveMeta=Object.assign({},data.saveMeta,{slot,importedAt:new Date().toISOString(),importedByGameVersion:GAME_VERSION,importFormatVersion:inspected.exportFormatVersion});
    storage.setItem(slotKey(slot),JSON.stringify(data));
    return {ok:true,data,slot,backupCreated:!!previous&&parse(previous,'slot'+slot).ok,sourceSummary:inspected.summary,exportedAt:inspected.exportedAt,migrated:inspected.migrated};
  }
  window.ZERO_CASE_SAVE_SYSTEM=Object.freeze({version:'5.12.1',schemaVersion:CURRENT_SCHEMA,gameVersion:GAME_VERSION,slotCount:SLOT_COUNT,exportFormat:EXPORT_FORMAT,exportFormatVersion:EXPORT_FORMAT_VERSION,exportIntegrity:EXPORT_INTEGRITY,legacyKeys:LEGACY_KEYS,migrate,validate,prepare,save,load,remove,list,createExport,inspectImport,importToSlot});
})();
