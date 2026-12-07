#!/usr/bin/env node
'use strict';
const fs=require('fs');
const runtime=fs.readFileSync('js/core/game-runtime.js','utf8'),terrain=fs.readFileSync('js/terrain/terrain-assets.js','utf8');
const assert=(v,m)=>{if(!v)throw new Error(m)};
assert(!runtime.includes("terminal?'終端命中':'穿透命中'"),'Model 500 終端目標不得顯示「終端命中」');
assert(runtime.includes("terminal?'命中':'穿透命中'"),'Model 500 一般命中需沿用一般槍械「命中」措辭，穿透目標保留穿透資訊');
assert(runtime.includes("reloadUnit=revolver?'彈輪':'彈匣'"),'戰鬥換彈必須依 Model 500 使用彈輪語意');
assert(runtime.includes("weapon.id==='sw_model500'?'彈輪':'彈匣'"),'背包換彈必須依 Model 500 使用彈輪語意');
assert(terrain.includes("loadedLabel=revolver?'彈輪':'彈倉'"),'戰鬥狀態 Model 500 已裝彈容器必須顯示彈輪');
assert(terrain.includes("spareLabel=revolver?'備用彈輪':'備用彈匣'"),'戰鬥狀態 Model 500 備用容器必須顯示備用彈輪');
assert(terrain.includes("window.ZERO_CASE_WEAPON_REGISTRY?.is?.(firearm,'sw_model500')"),'左輪文字判斷必須綁定 Weapon Registry 身分，不得全域改寫其他槍械');
console.log('v5.3.359 Model 500 revolver terminology regression OK');
