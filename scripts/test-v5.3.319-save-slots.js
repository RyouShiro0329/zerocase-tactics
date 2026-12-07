#!/usr/bin/env node
'use strict';const fs=require('fs'),assert=require('assert');const r=p=>fs.readFileSync(p,'utf8');
const save=r('js/save/save-system.js'),ui=r('js/save/save-slots-ui.js'),runtime=r('js/core/game-runtime.js'),input=r('js/characters/character-selection-input.js'),core=r('js/core/modular-core-v4.js'),manifest=JSON.parse(r('build/standalone-modules.json'));
assert(save.includes('const SLOT_COUNT=5'));assert(save.includes("savedAt:new Date().toISOString()"));assert(ui.includes("timeZone:'Asia/Taipei'"));assert(ui.includes('現實存檔時間：'));assert(ui.includes('等級：'));assert(ui.includes('位置：'));assert(ui.includes('覆蓋'));assert(ui.includes('刪除'));
assert(runtime.includes("confirm('存檔 '+n+' 已有資料。確定消耗 1 個存檔墨帶並覆蓋？')"));assert(runtime.includes("confirm('確定要刪除存檔 '+n+'？此操作無法復原。')"));assert(core.includes("case 'saveSettings': call('playKeySound'); call('closeAudioSettings'); call('openSaveManager','save')"));assert(input.includes("window.openSaveManager?.('load')"));assert(manifest.modules.includes('js/save/save-slots-ui.js'));assert.strictEqual(manifest.version,'5.12.1');
console.log('PASS v5.3.359 five-slot save manager UI and overwrite ribbon rule');
