#!/usr/bin/env node
const zcExternal=require('./test-utils/external-source');
'use strict';
const fs=require('fs');
const assert=require('assert');
const {spawnSync}=require('child_process');

const html=zcExternal.readFile('index.html','utf8');
const asset=zcExternal.readFile('assets/exploration/world-map-satellite.png');
const match=html.match(/\.worldMapGrid\{[^}]*background-image:[^}]*url\('(assets\/[^']+)'\)/);
assert(match,'standalone world map must contain one embedded PNG payload');
const embedded=zcExternal.mediaBuffer(match[1]);
assert(asset.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])),'formal world map asset must be a true PNG');
assert.strictEqual(asset.readUInt32BE(16),1536,'formal city map width must remain 1536 pixels');
assert.strictEqual(asset.readUInt32BE(20),1536,'formal city map height must remain 1536 pixels');
assert(asset.equals(embedded),'standalone embedded city map bytes must exactly equal the formal asset');

const checked=spawnSync(process.execPath,['scripts/build-standalone.js','--check'],{encoding:'utf8'});
assert.strictEqual(checked.status,0,(checked.stderr||checked.stdout||'standalone check failed').trim());
assert((checked.stdout||'').includes('85 個外部模組'),'standalone check must verify all 82 modules');
console.log('v5.3.282 city map asset/standalone byte sync OK');
