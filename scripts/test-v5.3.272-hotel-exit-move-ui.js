#!/usr/bin/env node
'use strict';
const fs=require('fs'),assert=require('assert'),vm=require('vm');
const region=fs.readFileSync('js/exploration/region-system.js','utf8');
const terrain=fs.readFileSync('js/terrain/terrain-assets.js','utf8');
assert(!terrain.includes('<span class="moveCrossIcon">＋</span><span class="moveTargetLabel">移動</span>'),'移動 UI 不得保留＋圖示');
assert(terrain.includes('<span class="moveTargetLabel">移動</span>'),'移動 UI 必須保留移動文字');
console.log('通過：移動提示保留文字、沒有多餘加號；40×40可達性另由新專項驗證');
