const zcExternal=require('./test-utils/external-source');
const assert=require('assert'),fs=require('fs'),vm=require('vm');
const code=fs.readFileSync('js/enemies/enemy-registry.js','utf8'),ctx={window:{},console};vm.createContext(ctx);vm.runInContext(code,ctx);const api=ctx.window.ZERO_CASE_ENEMY_REGISTRY,e=api.create('incubator',1),p=api.profile('incubator');
assert.strictEqual(api.version,'5.12.1');assert.strictEqual(e.name,'孵化者');assert.strictEqual(e.hp,50);assert.strictEqual(e.damageMin,10);assert.strictEqual(e.damageMax,20);assert(zcExternal.isImage(e.image));assert.strictEqual(p.gridClass,'incubatorUnit');assert.strictEqual(p.artillery.range,5);assert.strictEqual(p.artillery.radius,1);assert.strictEqual(p.artillery.debuffChance,.35);
const ai=fs.readFileSync('js/combat/cinematic-camera.js','utf8');assert(ai.includes('準備投擲腐殖體'));assert(ai.includes('腐殖迅速向周圍擴散'));assert(ai.includes('腐殖擴散命中你'));assert(ai.includes('你已離開腐殖擴散區'));assert(!ai.includes('砲擊命中你'));
const status=fs.readFileSync('js/status/status-system-v1.js','utf8');assert(status.includes('飛散的變異組織造成軀幹重傷，你開始流血'));assert(status.includes('腐植命中'));
const terrain=fs.readFileSync('js/terrain/terrain-assets.js','utf8');assert(terrain.includes('腐殖擴散警戒'));assert(terrain.includes('incubatorUnit img'));assert(fs.existsSync('assets/enemies/incubator/incubator.png'));
console.log('v5.3.215 incubator asset/text regression: PASS');
