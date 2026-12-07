const assert=require('assert');
const fs=require('fs');
const vm=require('vm');

const root=require('path').resolve(__dirname,'..');
const context={window:{}};
context.window.window=context.window;
vm.createContext(context);
for(const file of ['js/weapons/weapon-registry.js','js/enemies/enemy-registry.js']){
  vm.runInContext(fs.readFileSync(require('path').join(root,file),'utf8'),context,{filename:file});
}

const api=context.window.ZERO_CASE_ENEMY_REGISTRY;
assert(api,'敵人 Registry 未建立');
assert.strictEqual(api.version,'5.12.1');
assert.strictEqual(api.owner,'js/enemies/enemy-registry.js');
assert.deepStrictEqual(Object.keys(api.definitions),['infected','feral','experiment','harvester','incubator','knife','pistol','shotgun','owlchief','arsonist','oldhunter']);

const expected={
  infected:{name:'感染者',hp:100,damageMin:20,damageMax:30,faction:'infected'},
  feral:{name:'獵食者',hp:80,damageMin:40,damageMax:50,faction:'infected'},
  experiment:{name:'巨噬者',hp:500,damageMin:50,damageMax:60,faction:'experiment'},
  harvester:{name:'收割者',hp:150,damageMin:25,damageMax:35,faction:'infected'},
  incubator:{name:'孵化者',hp:50,damageMin:10,damageMax:20,faction:'infected'},
  knife:{name:'割喉者',hp:80,damageMin:30,damageMax:40,faction:'human',weapon:'knife'},
  pistol:{name:'快槍手',hp:50,damageMin:30,damageMax:40,faction:'human',weapon:'sw_model10'},
  shotgun:{name:'索命客',hp:90,damageMin:12,damageMax:18,faction:'human',weapon:'hr_topper88'},
  oldhunter:{name:'老獵人',hp:50,damageMin:50,damageMax:60,faction:'human',weapon:'win_model70'}
};
for(const [id,values] of Object.entries(expected)){
  const def=api.get(id);
  for(const [key,value] of Object.entries(values))assert.strictEqual(def[key],value,`${id}.${key} 數值改變`);
  assert(Object.isFrozen(def),`${id} 定義必須唯讀`);
}
assert(Object.isFrozen(api.profiles.feral),'獵食者能力設定必須唯讀');

const experiment=api.create('experiment',88);
assert.strictEqual(experiment.type,'experiment');
assert.strictEqual(experiment.slot,88);
assert.strictEqual(experiment.hp,500);
assert.strictEqual(experiment.armorCharges,3);
const pistol=api.create('pistol',19);
assert.strictEqual(pistol.enemyAmmo,6);
assert.strictEqual(pistol.enemyMagCapacity,6);
const shotgun=api.create('shotgun',20);
assert.strictEqual(shotgun.enemyAmmo,1);
assert.strictEqual(shotgun.enemyMagCapacity,1);
const legacyUnknown=api.create('robber',7);
assert.strictEqual(legacyUnknown.type,'robber');
assert.strictEqual(legacyUnknown.name,'感染者');

assert.strictEqual(api.rollDamage({damageMin:20,damageMax:30},0),20);
assert.strictEqual(api.rollDamage({damageMin:20,damageMax:30},.999999),30);
assert.strictEqual(api.chooseSquadFaction(.749999),'zombie');
assert.strictEqual(api.chooseSquadFaction(.75),'human');
assert.deepStrictEqual(JSON.parse(JSON.stringify(api.squadKeys('zombie',5,0))),['infected','feral','experiment','harvester','incubator']);
assert.deepStrictEqual(JSON.parse(JSON.stringify(api.squadKeys('human',5,.34))),['shotgun','oldhunter','arsonist','owlchief','knife']);
assert.deepStrictEqual(JSON.parse(JSON.stringify(api.legacySquadKeys(5,'ambush',''))),['knife','infected','feral','pistol','shotgun']);
assert.strictEqual(api.legacyEncounterKey(.57),'infected');
assert.strictEqual(api.legacyEncounterKey(.58),'robber');
assert.strictEqual(api.legacyEncounterKey(.82),'experiment');
assert.strictEqual(api.isLegacyRobber({type:'robber'}),true);
assert.strictEqual(api.isInfected({type:'experiment',faction:'experiment'}),true);
assert.strictEqual(api.canInfect({type:'experiment',faction:'experiment'}),false);
assert.strictEqual(api.canInfect({type:'feral',faction:'infected'}),true);
assert.strictEqual(api.canInfect({type:'infected',faction:'infected'}),false);
assert.strictEqual(api.profile('infected').infectionCarrier,false);
assert.strictEqual(api.profile('feral').actionsPerTurn,2);
assert.strictEqual(api.profile('feral').vaultObstacles,true);
assert.strictEqual(api.profile('feral').gridClass,'predatorUnit');
assert.strictEqual(api.profile('experiment').meleeRange,2);
assert.strictEqual(api.profile('experiment').armor.charges,3);
assert.strictEqual(api.profile('experiment').armor.damageMultiplier,.70);
assert.strictEqual(api.profile('experiment').onMeleeHitApPenalty,1);
assert.strictEqual(api.profile('pistol').quickDraw.secondShotPenalty,.15);
assert.strictEqual(api.profile('shotgun').injuryChance,.25);
assert.strictEqual(api.profile('oldhunter').quickReloadChance,.35);

const runtime=fs.readFileSync(require('path').join(root,'js/core/game-runtime.js'),'utf8');
const terrain=fs.readFileSync(require('path').join(root,'js/terrain/terrain-assets.js'),'utf8');
const cinematic=fs.readFileSync(require('path').join(root,'js/combat/cinematic-camera.js'),'utf8');
const status=fs.readFileSync(require('path').join(root,'js/status/status-system-v1.js'),'utf8');
assert(!runtime.includes('const ENEMY_TYPES='),'runtime 不得再擁有敵人定義');
assert(runtime.includes('ZERO_CASE_ENEMY_REGISTRY.create(key,slot)'),'敵人建立必須經過 Registry');
assert(!runtime.includes("e.type==='robber'")&&!runtime.includes("e.type==='experiment'")&&!runtime.includes("key==='robber'"),'runtime 不得再以敵人 ID 寫死生成或能力');
assert(terrain.includes('ZERO_CASE_ENEMY_REGISTRY.squadKeys'),'地形生成池必須經過 Registry');
assert(!terrain.includes("['infected','feral','experiment']"),'地形不得保留敵人生成池副本');
assert(cinematic.includes('ZERO_CASE_ENEMY_REGISTRY.profile(e)'),'敵方特殊能力必須查詢 Registry');
assert(!cinematic.includes("e.type==='feral'")&&!cinematic.includes("e.type==='experiment'")&&!cinematic.includes("e.type==='infected'"),'AI 不得再以敵人 ID 寫死特殊能力');
assert(status.includes('ZERO_CASE_ENEMY_REGISTRY.isInfected'),'感染判定必須查詢 Registry');

const standalone=JSON.parse(fs.readFileSync(require('path').join(root,'build/standalone-modules.json'),'utf8'));
const moduleManifest=fs.readFileSync(require('path').join(root,'js/core/module-manifest.js'),'utf8');
assert.strictEqual(standalone.version,moduleManifest.match(/version:'([^']+)'/)?.[1]);
assert(standalone.modules.indexOf('js/enemies/enemy-registry.js')<standalone.modules.indexOf('js/core/game-runtime.js'),'敵人 Registry 必須先於 runtime 載入');
assert.strictEqual(standalone.modules.length,Number(moduleManifest.match(/expectedStandaloneModules:(\d+)/)?.[1]));
const owners=JSON.parse(fs.readFileSync(require('path').join(root,'build/runtime-owners.json'),'utf8'));
assert.strictEqual(owners.criticalApis.ZERO_CASE_ENEMY_REGISTRY,'js/enemies/enemy-registry.js');
assert.strictEqual(owners.criticalApis.ZERO_CASE_ENEMIES,'js/enemies/enemy-registry.js');

console.log('v5.3.195 enemy registry OK: definitions, stats, profiles, spawn pools, classification, load order, owner');
