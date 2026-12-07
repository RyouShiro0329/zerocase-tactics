'use strict';
const fs=require('fs');
const assert=require('assert');
const terrain=fs.readFileSync('js/terrain/terrain-assets.js','utf8');
const runtime=fs.readFileSync('js/core/game-runtime.js','utf8');
const css=fs.readFileSync('css/zero-case-064.css','utf8');

function must(text,re,msg){assert(re.test(text),msg);}

must(terrain,/function combatHpFactionClass\(/,'terrain 必須有單一血條陣營分類 helper');
must(terrain,/hpFactionFriendly/,'terrain 必須輸出友軍血條 class');
must(terrain,/hpFactionZombie/,'terrain 必須輸出喪屍血條 class');
must(terrain,/hpFactionHuman/,'terrain 必須輸出敵對人類血條 class');
must(terrain,/ZERO_CASE_ENEMY_REGISTRY\?\.isInfected\?\.\(unit\)/,'感染者分類必須沿用 Enemy Registry isInfected owner');
assert(/function combatHpTicks\(maxHp\)\{\s*return '';\s*\}/.test(terrain),'血條依現行需求不輸出刻度');
must(terrain,/function combatHpTicks\(/,'terrain 保留相容刻度 helper，現行回傳空字串');
must(terrain,/function syncCombatHpBar\(/,'terrain 必須有血條視覺同步 helper');
must(terrain,/requestAnimationFrame\(\(\)=>\{/,'扣血動畫必須在下一 frame 啟動，保留舊視覺寬度');
must(terrain,/bar\.dataset\.hpTarget/,'血條必須保存上次目標值，避免另建 gameplay HP owner');
must(terrain,/next<previousTarget/,'只有扣血方向才啟動慢速動畫');
must(terrain,/!carry&&Number\.isFinite\(ownPrevious\).*return/,'相同 HP 的重複 render 不得中斷正在進行的扣血動畫');
must(terrain,/continuingDrop/,'DOM 重建時必須從當下視覺寬度續播既有扣血動畫');
must(terrain,/class="combatUnit playerUnit hpFactionFriendly/,'玩家必須歸友軍藍色');
must(terrain,/combatHpFactionClass\(e\)/,'敵方單位必須依 faction／感染判斷血條顏色');
assert(!/playerMini"><i style="width:/.test(terrain),'terrain 不得再把玩家真實 HP 直接寫成會重建的 inline width');

must(runtime,/function fallbackCombatHpFactionClass\(/,'fallback renderer 必須同步血條陣營分類');
must(runtime,/function fallbackCombatHpTicks\(/,'fallback 保留相容刻度 helper，現行不輸出刻度');
must(runtime,/function fallbackSyncCombatHpBars\(/,'fallback renderer 必須同步扣血動畫');
must(runtime,/hpFactionFriendly/,'fallback 玩家必須為友軍色');
must(runtime,/hpFactionZombie/,'fallback 必須支援喪屍色');
must(runtime,/hpFactionHuman/,'fallback 必須支援敵對人類原色');

must(css,/#combat \.grid \.combatUnit\.hpFactionFriendly \.mini i\{background:#628ac0!important;\}/,'友軍血條必須為藍色 #628ac0');
must(css,/#combat \.grid \.combatUnit\.hpFactionZombie \.mini i\{background:#d65454!important;\}/,'喪屍血條必須為紅色 #d65454');
must(css,/#combat \.grid \.combatUnit\.hpFactionHuman \.mini i\{background:#cfcfc8!important;\}/,'敵對人類血條必須沿用玩家原色 #cfcfc8');
must(css,/\.mini\.hpAnimating i\{transition:width \.55s ease-out!important;\}/,'扣血動畫必須使用 0.55 秒 ease-out');
assert(/function fallbackCombatHpTicks\(maxHp\)\{return '';\}/.test(runtime),'備援血條依現行需求不輸出刻度');
assert(!terrain.includes('class="hpTick"')&&!runtime.includes('class="hpTick"'),'兩條正式渲染均不得建立刻度DOM');

console.log('PASS v5.8.3 三陣營血條色／扣血動畫／無血量刻度');
