const assert=require('assert'),fs=require('fs'),vm=require('vm');
const registry=fs.readFileSync('js/enemies/enemy-registry.js','utf8');
const ctx={window:{},console};vm.createContext(ctx);vm.runInContext(registry,ctx);const api=ctx.window.ZERO_CASE_ENEMY_REGISTRY;
assert.strictEqual(api.version,'5.12.1');
for(const id of ['knife','pistol','shotgun']){assert.strictEqual(api.profile(id).family,'human');assert(api.profile(id).tactics);}
assert.strictEqual(api.profile('pistol').tactics.preferredMin,4);assert.strictEqual(api.profile('pistol').tactics.preferredMax,5);
assert.strictEqual(api.profile('shotgun').tactics.preferredMin,2);assert.strictEqual(api.profile('shotgun').tactics.preferredMax,4);
for(const id of ['infected','feral','experiment','harvester','incubator'])assert.strictEqual(api.profile(id).tactics,undefined);
const ai=fs.readFileSync('js/combat/cinematic-camera.js','utf8');
for(const token of ['function aiHumanCoverValue','function aiHumanScore','function aiChooseHumanTacticalStep',"profile.family==='human'?aiChooseHumanTacticalStep(e):null"])assert(ai.includes(token),token);
console.log('v5.3.216 human tactics regression: PASS');
