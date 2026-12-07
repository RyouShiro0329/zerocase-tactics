#!/usr/bin/env node
'use strict';
const fs=require('fs');
const s=fs.readFileSync('js/terrain/terrain-assets.js','utf8');
function ok(v,m){if(!v){console.error('FAIL v5.3.359: '+m);process.exit(1)}}
ok(s.includes('class="hotelFurnitureVisual"'), '家具需有獨立旋轉視覺層');
ok(s.includes("visualStyle=rot?' style=\"transform:rotate('+rot+'deg)\"':''"), '旋轉只能套在家具視覺層');
ok(s.includes('<span class="hotelObjectLabel">'+"'+names[kind]+'"+'</span>'), '名稱標籤需為獨立水平層');
ok(!s.includes("labelStyle=rot?' style=\"transform:rotate('+-rot+'deg)\"':''"), '不得再用反向旋轉補償標籤');
ok(s.includes('#combat .hotelFurnitureVisual{position:absolute;inset:0;transform-origin:center center;pointer-events:none;}'), '視覺層需以格子中心旋轉');
ok(s.includes("187:'sofa'")&&s.includes('187:90'), '187 沙發與 90 度 authored 角度需保留');
ok(s.includes("202:'luggage'"), '202 行李需保留');
console.log('PASS v5.3.359 旅館旋轉家具標籤獨立層');
