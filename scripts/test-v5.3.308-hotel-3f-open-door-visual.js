'use strict';
const fs=require('fs'),assert=require('assert');
const terrain=fs.readFileSync('js/terrain/terrain-assets.js','utf8');
const region=fs.readFileSync('js/exploration/region-system.js','utf8');
assert(region.includes("hotel_3f:{name:'旅館三樓',type:'building',player:17,floor:3,mapRevision:307"),'本版只改開門視覺，不得重建三樓地圖');
assert(terrain.includes('hotelDoorIcon'),'開門狀態必須保留可辨識的正式門圖示');
assert(terrain.includes("open=!m.walls.has(s)"),'門的視覺狀態仍須由正式 walls owner 決定');
console.log('PASS v5.3.314 hotel 3F open-door visual');
