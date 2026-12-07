const fs=require('fs');
const assert=require('assert');
const src=fs.readFileSync('js/core/runtime-health.js','utf8');
assert(src.includes("['版本化存檔系統'"),'runtime health must keep versioned save-system dependency gate');
assert(!/schemaVersion\s*===\s*13/.test(src),'runtime health must not reject current save schema 14 by requiring stale schema 13');
assert(/schemaVersion/.test(src),'runtime health must still validate save schema presence');
assert(/typeof window\.ZERO_CASE_SAVE_SYSTEM\?\.save==='function'/.test(src),'runtime health must validate save API');
assert(/typeof window\.ZERO_CASE_SAVE_SYSTEM\?\.load==='function'/.test(src),'runtime health must validate load API');
console.log('v5.4.7 runtime health save-schema regression OK');
