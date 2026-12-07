# ZeroCase v5.3.338 更新稽核｜FAL 正式戰鬥 owner 與指定音效

- 正式母檔：`ZeroCase_v5.3.337.zip`。
- 實機回報確認：畫面雖裝備 FN FAL，但 canonical `js/combat/cinematic-camera.js` 的槍械分流只辨識雷明頓 870／MP5，其餘一律落入 `cinematicGun()`；該函式固定讀取 `beretta92f`，因此 FAL 被實際判定成貝瑞塔 92F。這是本版的根因修正。
- 新增 `cinematicFalBurst()`：固定讀取 Weapon Registry 的 FAL 三連發、58～72／發、1～8 格命中率、125ms cadence，三發各自獨立命中與傷害；彈匣剩 2／1 發時只射 2／1 發。
- 新增 `cinematicCurrentGun()` 作為 canonical cinematic 槍械分流，普通槍擊與既有槍械技能都會明確辨識 FAL，不再依賴「其他槍械 = 貝瑞塔」fallback。
- fallback `js/core/game-runtime.js` 的 FAL 分支維持獨立三連發，並改用 FAL 專用音效。
- 使用者指定原始音檔完整保留：`assets/audio/player/fal-shot.mp3` SHA-256 `600e63d5969c35cf3439a28f8ded40b092dd1318a7af56b6fee03467deb9cd23`；`assets/audio/player/fal-reload.wav` SHA-256 `f402a64af570cb02df3676b9baab613a4de424e5671e458109d8c9ef73a7a423`。
- 新增 `js/audio/fal-sfx.js`：兩個音效以 data URI 內嵌，FAL 每一發依 125ms 實際 firing cadence 各自播放槍聲；整匣換彈改播 FAL 指定換彈聲，不再播 Beretta 換彈聲。
- standalone 模組 76 → 77，FAL 音效 module 直接被 bundled，避免 Android `content://` 外部音訊路徑問題。
- FAL 槍枝／彈藥圖片、20 發彈匣、40 發測試備彈、麥琪開局裝備、2×1 占格、其他武器／敵人數值均不變。
- 新增回歸：`node scripts/test-v5.3.338-fal-cinematic-audio.js`。
- 發布前驗證：handoff 134/134 PASS；JS 語法 218/218 PASS；runtime owner 5/47 PASS；standalone 77 modules sync PASS；版本一致性 PASS。
- Android `content://` 的實際音量、尾音重疊與三連發聽感仍需使用者實機驗收。
