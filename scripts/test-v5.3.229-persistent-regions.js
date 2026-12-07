'use strict';
const assert=require('assert'),c=require('./test-utils/test-scene')(),R=c.ZERO_CASE_REGIONS;
assert.equal(R.version,'5.12.1');assert.equal(R.themes()[0].name,'空白測試場');assert(R.enter('test'));assert.equal(c.S.regionState.activeNode,'terrain_test');assert.equal(c.S.combatMap.rows,40);assert.equal(c.S.enemies.length,0);c.S.combatMap.groundFires=[{slot:1,turns:1,stage:'cross'}];R.snapshotCurrent();assert.equal(c.__prepareNode('terrain_test').map.groundFires[0].turns,1);assert.equal(R.enter('hotel'),false);console.log('通過：唯一測試場入口與區域快照保存');
