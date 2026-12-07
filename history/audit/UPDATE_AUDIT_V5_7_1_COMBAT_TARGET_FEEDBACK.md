# ZeroCase v5.7.1｜瞄準回饋／老獵人預裝填／玩家 HP 即時同步

- 唯一母檔：`ZeroCase_v5.7.0.zip`，SHA-256 `673e7234eb8d852ec146ab7736bb163279f409ec055669c85089f6ab14db77b9`，186,882,741 bytes；Parent v5.7.0 / Build 395。
- 玩家槍械瞄準敵人沿用既有瞄準鏡幾何，但改為黑色；老獵人 AIMING 時在玩家角色身上套用同幾何紅色瞄準鏡。移除大型固定「遭到老獵人瞄準」警告與重複戰鬥訊息。
- 老獵人瞄準標記只在 AIMING 且目前仍有 7 格內 LOS 時顯示；玩家移入阻斷射線的掩體或離開有效距離後，下次 render 即消失，AI 下一次行動正式清除失效鎖定。
- 老獵人 Model 70 若處於 reloading／無可射擊彈藥，敵方行動優先完成裝填，再進行後續瞄準／戰術流程；不等鎖定玩家後才臨時裝填。
- 玩家受到敵方傷害時，在 canonical HP commit 後立即 render HP 數字與血條，再進行受傷浮字、音效與後續 phase；不建立假 HP 或第二 owner。
- Save schema 14、武器傷害／射程、Enemy Perception 數值與其他敵人平衡不變。
- 新增直接回歸：`node scripts/test-v5.7.1-combat-target-feedback.js`；v5.7.0 Enemy Perception 回歸依合法 UI 需求更新為驗證 AIMING state，而不再要求已移除的大型警告文字。
- Android `content://` 的瞄準鏡實際像素、掩體後即時消失觀感、玩家受傷動畫同步與老獵人完整操作節奏仍需使用者實機驗收。

## 發布前驗證
- CURRENT_HANDOFF 接手必要命令：191/191 PASS，0 FAIL／0 SKIP。
- 非 history JavaScript：281/281 `node --check` PASS。
- Runtime owners：5 event scopes／53 critical APIs PASS；standalone：82 modules，由正式 builder 重新生成。
- 差異稽核：73 個既有檔案修改（包含正式版本同步與測試 current-version assertions）、4 個 v5.7.0 metadata 同位元組移入 history、5 個本版正式新增，零實質刪除。
- Android `content://` 實際瞄準鏡像素、掩體解除鎖定觀感、HP 動畫同步與完整老獵人節奏：未測試。
