# ZeroCase v5.3.345 更新稽核｜槍械投射物等速距離契約

- 正式母檔：`ZeroCase_v5.3.344.zip`。
- 根因：舊 `projectileDuration()` 將近距離投射物強制限制在 540ms 以上，且手槍／霰彈 VFX 另有 150／180ms 下限，造成近距離明顯慢動作。
- 新增共用 `firearmProjectileDuration()`：每把槍的 `combat.projectileMs` 定義為最大射程的視覺飛行時間，依實際格距／武器射程線性縮放；最短 70ms。
- cinematic 玩家槍械與持槍敵人統一委派此 owner；fallback 玩家 Beretta、MP5、FAL、Remington 870 與持槍敵人 Beretta／Remington 同步套用。
- MP5、FAL、手槍、霰彈 VFX 的局部最低時間同步降低，避免再次蓋掉共用距離比例。
- 未改傷害、命中率、射程、彈藥、FAL 350ms 三連發、槍聲或 7.62 彈殼聲。
- 未來新增槍械必須由 Weapon Registry 提供 `combat.range` 與 `combat.projectileMs`，並使用共用 timing owner，不得新增固定近距離飛行時間。
- 新增 `node scripts/test-v5.3.345-firearm-projectile-speed-contract.js`。
