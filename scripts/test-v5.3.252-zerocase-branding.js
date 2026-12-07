const zcExternal=require('./test-utils/external-source');
const fs=require('fs');
const assert=require('assert');
const files=['index.html','js/core/game-runtime.js','js/inventory/unified-item-visuals.js'];
for(const file of files){
  const s=zcExternal.readFile(file,'utf8');
  assert(!/SILENT\s+WARD/i.test(s),`${file} 不得再顯示舊品牌 SILENT WARD`);
}
const html=zcExternal.readFile('index.html','utf8');
assert(html.includes('zcMapTransitionKicker">ZeroCase<'), '地圖過場英文品牌必須為 ZeroCase');
assert(html.includes('ZeroCase / PROLOGUE'), '序章品牌必須統一為 ZeroCase');
assert(html.includes('ZeroCase｜文字生存恐怖'), '主介面英文品牌必須統一為 ZeroCase');
console.log('v5.3.266 ZeroCase branding regression OK');
