const fs=require('fs');
function ok(v,m){if(!v)throw new Error(m)}
const s=fs.readFileSync('js/safehouse/safehouse-controller.js','utf8');
const r=fs.readFileSync('js/core/modular-core-v4.js','utf8');
ok(s.includes("const VERSION='5.3.324'"),'safehouse version');
ok(!s.includes('<section class="zcMemo"'),'duplicate inline memo removed');
ok(!s.includes('class="zcSafehouseClose"'),'bottom city-map button removed');
ok(s.includes("['地圖桌','已建立｜返回城市地圖選擇已知區域','closeSafehouse']"),'map desk is city-map entry');
ok(s.includes("['備忘錄','已建立｜保存已調查的地點、文件與線索','openSafehouseMemo']"),'memo card is memo entry');
ok(s.includes('grid-column:${col}/span ${width};grid-row:${row}'),'footprint uses explicit grid geometry');
ok(s.includes("if(String(id).startsWith('@'))return ''"),'continuation DOM suppressed');
ok(s.includes('zcSlotFallback'),'fallback text constrained');
ok(r.includes("case 'openSafehouseMemo'"),'memo route exists');
ok(r.includes('#zeroCaseSafehousePanel'),'safehouse participates in modal event owner');
console.log('v5.3.277 safehouse layout/map desk regression OK');
