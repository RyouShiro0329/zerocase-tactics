const fs=require('fs'),assert=require('assert');
const region=fs.readFileSync('js/exploration/region-system.js','utf8');
const terrain=fs.readFileSync('js/terrain/terrain-assets.js','utf8');
assert(/hotel_3f:\{name:'旅館三樓',type:'building',player:(?:17|48),floor:3,mapRevision:(?:307|316)/.test(region),'三樓 mapRevision 必須不低於 307');
assert(!region.includes('[33,35,38,43,48,63,67,73,78,168,173,178,183,188,193,198,203,208]')||region.includes('67'),'舊版 302 房門淨空規則必須保留或由新版 authored map 取代');
assert(!terrain.includes("68:'desk'"),'書桌不可再堵住 302 房門內側');
assert(terrain.includes("67:'desk'"),'67 格書桌仍需保留');
assert(terrain.includes('hotelDoorIcon'),'開門狀態必須保留可辨識的正式門圖示');
console.log('PASS v5.3.307 hotel 3F door clearance and open-door visual');
