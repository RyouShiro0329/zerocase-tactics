const fs=require('fs');
const src=fs.readFileSync('js/terrain/terrain-assets.js','utf8');
function ok(v,m){if(!v)throw new Error(m)}
ok(/#combat \.hotelDoorIcon\{[^}]*object-fit:contain!important;[^}]*object-position:center center!important;/s.test(src),'房門 contain 必須以 !important 優先於 terrainArt img 的 fill 規則');
ok(/#combat \.hotel-door-open \.hotelDoorIcon\{[^}]*width:100%;height:100%;/s.test(src),'開門顯示盒必須完整使用格位');
console.log('PASS v5.3.314 hotel door contain priority');
