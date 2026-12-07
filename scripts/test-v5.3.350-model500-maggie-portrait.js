#!/usr/bin/env node
const zcExternal=require('./test-utils/external-source');
'use strict';
const fs=require('fs');
const runtime=fs.readFileSync('js/core/game-runtime.js','utf8'),fx=fs.readFileSync('js/weapons/model500-effects.js','utf8');
const m=runtime.match(/"maggie":"(assets\/[^\"]+)/);if(!m)throw new Error('Maggie portrait missing');
const png=zcExternal.mediaBuffer(m[1]);if(png.length<100000)throw new Error('Maggie portrait unexpectedly small');
if(png[25]!==6)throw new Error('Maggie portrait must be RGBA PNG with true alpha');
for(const x of ["a.size*.82","a.size*.72","p.size*.74"])if(!fx.includes(x))throw new Error('Model 500 FAL-scale contract missing: '+x);
if(!fx.includes("version:'5.7.5'"))throw new Error('Model 500 effect version mismatch');
console.log('v5.3.359 Model 500 FAL-scale + Maggie alpha portrait regression OK');
