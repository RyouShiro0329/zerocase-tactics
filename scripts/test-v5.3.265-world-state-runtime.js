const assert=require('assert'),fs=require('fs'),vm=require('vm');
const path='js/world/world-state.js';assert(fs.existsSync(path),'world-state owner missing');
const code=fs.readFileSync(path,'utf8');const ctx={window:{S:{regionState:{unlockedThemes:{hotel:true,district:true}}}},console};vm.createContext(ctx);vm.runInContext(code,ctx);
const W=ctx.window.ZERO_CASE_WORLD_STATE;assert(W,'API missing');assert.equal(W.version,'5.3.282');assert.equal(W.owner,path);
const s=W.ensure();assert.equal(s.flags.city_power_restored,false);assert.equal(s.knownThemes.hotel,true);assert.equal(s.unlockedThemes.hotel,true);assert.equal(s.unlockedThemes.district,true);assert.strictEqual(ctx.window.S.regionState.unlockedThemes,s.unlockedThemes,'legacy unlockedThemes must share canonical object');
assert.equal(W.setFlag('city_power_restored',true),false,'event flag must use canonical completion');assert.equal(W.getFlag('city_power_restored'),false);assert.equal(W.setFlag('city_power_restored',true),false,'event flag remains protected');
assert.equal(W.knowTheme('fire_station'),true);assert.equal(W.unlockTheme('fire_station'),true);assert.equal(W.isKnown('fire_station'),true);assert.equal(W.isUnlocked('fire_station'),true);assert.equal(W.discoverSecret('hotel_lab_access'),true);assert.equal(W.discoverSecret('hotel_lab_access'),false);assert.equal(W.setNodeChange('district_blockade',{cleared:true}),true);assert.equal(W.getNodeChange('district_blockade').cleared,true);
const save=fs.readFileSync('js/save/save-system.js','utf8');assert(save.includes('const CURRENT_SCHEMA=17'),'save schema must be 6');assert(save.includes('worldState'),'save migration must add worldState');
console.log('PASS v5.3.266 world state runtime');
