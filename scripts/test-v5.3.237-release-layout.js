const zcExternal=require('./test-utils/external-source');
const assert=require('assert'),fs=require('fs');
const html=zcExternal.readFile('index.html','utf8'),handoff=zcExternal.readFile('CURRENT_HANDOFF.md','utf8'),checker=zcExternal.readFile('scripts/check-version-consistency.js','utf8');
assert(html.includes('class="worldMapViewport"'),'world map viewport missing');
assert(handoff.includes('目前版本：`ZeroCase_v5.12.1`'),'handoff current version');
assert(handoff.includes('SHA256SUMS_v5.12.1.txt.sha256'),'handoff sha command');
assert(checker.includes("CURRENT_HANDOFF.md SHA-256 驗證命令版本不同步"),'handoff SHA release gate missing');
assert(checker.includes("--target-zip="),'target ZIP release gate missing');
console.log('v5.4.7 release/layout regression OK');
