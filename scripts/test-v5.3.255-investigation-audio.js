const assert=require('assert'),fs=require('fs');
const runtime=fs.readFileSync('js/core/game-runtime.js','utf8');
const sfx=fs.readFileSync('js/audio/local-sfx-registry.js','utf8');
assert(runtime.includes("playLocalSfx('investigateRummage',.7)"),'investigation must use rummage SFX');
assert(!runtime.includes("playLocalSfx('drawerOpen',.7)"),'investigation must not use drawer SFX');
assert(sfx.includes('investigateRummage:'),'rummage asset must be registered');
assert(!/if\(\/調查\|抽屜\|翻找\/\.test\(label\)\) playLocalSfx\("drawerOpen"/.test(sfx),'generic 調查 click must not trigger drawer sound');
console.log('v5.3.266 investigation audio regression OK');
