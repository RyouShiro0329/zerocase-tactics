#!/usr/bin/env node
'use strict';
const fs=require('fs'),assert=require('assert');
const safe=fs.readFileSync('js/safehouse/safehouse-controller.js','utf8');
const core=fs.readFileSync('js/core/modular-core-v4.js','utf8');
const manifest=JSON.parse(fs.readFileSync('build/standalone-modules.json','utf8'));
assert(!safe.includes('zcArrangeToggle'),'安全屋物資管理不應再保留整理模式按鈕或其專用樣式／文字切換');
assert(safe.includes('data-zc-value="tab:bag"')&&safe.includes('data-zc-value="tab:storage"'),'背包／儲物箱分頁必須保留');
assert(safe.includes('data-zc-value="sort-bag"')&&safe.includes('data-zc-value="sort-storage"'),'整理背包／整理儲物箱必須保留');
assert(safe.includes('quick-deposit')&&safe.includes('quick-withdraw'),'快速存入／領出必須保留');
const route="case 'saveSettings': call('playKeySound'); call('closeAudioSettings'); call('openSaveManager','save'); break;";
assert(core.includes(route),'設定頁按存檔必須先關閉設定，再開啟存檔管理');
assert.strictEqual(core.indexOf("call('closeAudioSettings')",core.indexOf("case 'saveSettings'"))<core.indexOf("call('openSaveManager','save')",core.indexOf("case 'saveSettings'")),true,'關閉設定必須先於開啟存檔管理');
assert.strictEqual(manifest.version,'5.12.1');
assert.strictEqual(manifest.modules.length,85);
console.log('PASS v5.3.324 safehouse arrange button removed + settings save closes settings first');
