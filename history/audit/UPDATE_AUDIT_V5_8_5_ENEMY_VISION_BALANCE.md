# ZeroCase v5.8.5 更新稽核｜敵人視野平衡

## 母檔
- ZeroCase_v5.8.4.zip / Version 5.8.4 / Build 411
- SHA-256: d80b215f671c1ec2a42ec79c48a103c49deadca8cd1e02581f9dc9f0f63a9330
- Size: 102,292,024 bytes
- 修改前 CURRENT_HANDOFF 必要命令：207/207 PASS；完整 SHA、版本、owner、external-http baseline PASS。

## 修改
- 只調整 Enemy Registry canonical `profile.perception.visionRange`：感染者 4、獵食者 6、巨噬者 4、收割者 6、孵化者 7、割喉者 6、快槍手 8、索命客 7、老獵人 10。
- LOS、hearingMultiplier、memoryTurns、agitationRange、communicationRange、武器射程、攻擊傷害、AI 決策流程與 Save schema 16 不變。
- 孵化者 artillery range 維持 5；實際 AoE 維持 `artillerySlots()` 的中心＋上／下／左／右五格十字，延遲結算與 debuffChance 0.70 不變。
- `scripts/test-v5.7.0-enemy-perception.js` 只同步本次合法變更的九個視野期望值；新增 `scripts/test-v5.8.5-enemy-vision-balance.js` 鎖定新視野與孵化者十字 AoE 不變。

## 驗證
- 修改前 baseline：207/207 PASS。
- 修改後工作樹：CURRENT_HANDOFF 必要命令 208/208 PASS；299/299 非 history JS 語法 PASS；runtime owner 5/53 PASS；external-http 82 modules／71 CSS／237 media PASS。
- 差異：母檔 1,663 檔；1,606 個母檔路徑位元組不變、53 個既有路徑為功能／版本同步預期修改；v5.8.4 四份 current metadata 原 bytes 歸檔後由 v5.8.5 current metadata 取代，實質內容刪除 0；新增 v5.8.5 專項測試。
- 候選 ZIP fresh extract：完整 SHA、版本閘門、runtime owner、external-http、299/299 非 history JS 語法與 208/208 必要回歸全部 PASS。寫回此結果後重新封裝最終 ZIP，並對最終 ZIP 再做保存後驗證。
- 實際瀏覽器／手機戰鬥節奏、敵人接敵體感與完整人工遊玩：未測試。
