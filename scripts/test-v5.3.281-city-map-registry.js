#!/usr/bin/env node
const zcExternal=require('./test-utils/external-source');
'use strict';
const fs=require('fs');
const vm=require('vm');
const assert=require('assert');

global.window=global;
window.S={
  regionState:{activeTheme:'',activeNode:'',nodes:{},layoutVersion:231,unlockedThemes:{hotel:true}},
  worldState:{flags:{},knownThemes:{hotel:true,fire_station:true},unlockedThemes:{hotel:true},discoveredSecrets:{},changedNodes:{}}
};
window.gridRC=slot=>({r:Math.ceil(slot/15),c:(slot-1)%15+1});
vm.runInThisContext(zcExternal.readFile('js/world/world-state.js','utf8'));
vm.runInThisContext(zcExternal.readFile('js/exploration/region-system.js','utf8'));

const expected=Object.freeze({
  emergency_broadcast:1,
  sterilization_base:9,
  sterilization_camp:20,
  hotel:22,
  stadium_shelter:33,
  district:36,
  abandoned_school:38,
  fire_station:42,
  shopping_mall:44,
  hospital:49,
  farm:52,
  police_station:56,
  weapon_shop:57,
  water_treatment:69,
  port:72,
  power_plant:88
});

const themes=ZERO_CASE_REGIONS.worldThemes();
const byId=Object.fromEntries(themes.map(theme=>[theme.id,theme]));
assert.deepStrictEqual(
  Object.fromEntries(Object.keys(expected).map(id=>[id,byId[id]&&byId[id].worldSlot])),
  expected,
  'surface location IDs must use the approved entrance slots'
);
const surface=themes.filter(theme=>Object.prototype.hasOwnProperty.call(theme,'worldSlot'));
assert(surface.every(theme=>Number.isInteger(theme.worldSlot)&&theme.worldSlot>=1&&theme.worldSlot<=100),'surface slots must be integers from 1 to 100');
assert.strictEqual(new Set(surface.map(theme=>theme.worldSlot)).size,surface.length,'surface slots must be unique');
assert(byId.underground_lab&&!Object.prototype.hasOwnProperty.call(byId.underground_lab,'worldSlot'),'underground lab must not expose a surface slot');

const landmarks=ZERO_CASE_REGIONS.worldLandmarks();
assert.deepStrictEqual(landmarks,[{id:'safehouse',name:'安全屋',worldSlot:55,action:'openSafehouse'}],'safehouse marker metadata must have one canonical slot owner');
assert.strictEqual(ZERO_CASE_REGIONS.isKnown('fire_station'),true,'known locked location must be observable');
assert.strictEqual(ZERO_CASE_REGIONS.isUnlocked('fire_station'),false,'known locked location must remain locked');
assert.strictEqual(ZERO_CASE_REGIONS.unlock('fire_station'),true,'canonical unlock API must unlock a known location');
assert.strictEqual(ZERO_CASE_REGIONS.isUnlocked('fire_station'),true,'unlocked state must be observable');

const runtime=zcExternal.readFile('js/core/game-runtime.js','utf8');
const html=zcExternal.readFile('index.html','utf8');
assert(runtime.includes('regionApi?.worldThemes?.()'),'renderer must consume all canonical surface definitions');
assert(runtime.includes('regionApi?.worldLandmarks?.()'),'renderer must consume canonical safehouse marker metadata');
assert(runtime.includes("worldState?.isKnown?.(t.id)"),'renderer must distinguish known locations');
assert(runtime.includes("worldState?.isUnlocked?.(t.id)"),'renderer must distinguish unlocked locations');
assert(runtime.includes('class="worldRegionCell known locked"'),'known locked locations must render as non-action markers');
assert(!runtime.includes('safehouse&&n===35'),'renderer must not retain the former hardcoded safehouse slot');
assert(runtime.includes('data-zc-action="enterRegion"'),'unlocked locations must retain canonical delegated actions');
assert(html.includes('.worldRegionCell.known.locked{'),'known locked markers must have a dedicated pale style');
assert(html.includes('.worldRegionCell.known.locked small{'),'known locked markers must visibly explain that the route is unavailable');
assert(html.includes('button.worldRegionCell.unlocked{'),'unlocked locations must retain button-only styling');
assert(html.includes('grid-template-columns:repeat(10,1fr)!important'),'world map must remain a 10-column grid');
assert(html.includes('.worldMapGrid{width:200%!important;height:200%!important'),'mobile viewport must continue to expose 5×5 of a 10×10 map');

console.log('v5.3.282 city map registry/state rendering OK');
