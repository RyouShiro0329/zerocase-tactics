const assert=require('assert'),fs=require('fs'),vm=require('vm');
const registry=fs.readFileSync('js/enemies/enemy-registry.js','utf8');const ctx={window:{},console};vm.createContext(ctx);vm.runInContext(registry,ctx);const api=ctx.window.ZERO_CASE_ENEMY_REGISTRY;
assert.strictEqual(api.version,'5.12.1');
for(const id of ['pistol','shotgun']){const t=api.profile(id).tactics;assert(t.reloadCoverWeight>0);assert.strictEqual(t.woundedRetreatHpRatio,undefined);assert.strictEqual(t.woundedDistanceWeight,undefined);}
const ai=fs.readFileSync('js/combat/cinematic-camera.js','utf8');assert(!ai.includes('woundedRetreatHpRatio'));assert(!ai.includes('woundedDistanceWeight'));assert(ai.includes('const reloading=e.reloading===true||Number(e.enemyAmmo||0)<=0'));
console.log('v5.3.222 human survival regression: PASS (superseded wounded retreat removed in v5.3.222)');
