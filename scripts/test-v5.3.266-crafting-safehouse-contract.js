'use strict';
const assert=require('assert'),fs=require('fs');
const contract=fs.readFileSync('CRAFTING_SAFEHOUSE_CONTRACT.md','utf8');
const handoff=fs.readFileSync('CURRENT_HANDOFF.md','utf8');
const gate=fs.readFileSync('scripts/check-version-consistency.js','utf8');
for(const text of ['旅館屬序章，不開放完整製作系統','gunpowder','metal_parts','chemicals','cloth','electronics','fuel','city_power_restored','本版不變更 save schema 5'])assert(contract.includes(text),text);
assert(gate.includes('接手前必做 SHA-256 版本不同步'));
assert(handoff.includes('SHA256SUMS_v5.12.1.txt.sha256'));
console.log('PASS v5.3.359 crafting/safehouse contract + release gate');
