# ZeroCase v5.7.0 Enemy Perception／Faction Intelligence 更新稽核

- Parent：ZeroCase_v5.6.2.zip；Build 394；SHA-256 8351efeee177be2f9519c98f74b8072f65c67f58e77226497f25f4ba1fe504f7；186812010 bytes。
- 本版 Build：395。save schema 維持 14。
- 先修復 `scripts/test-v5.4.1-release-identity.js` 的歷史版本硬編碼漏洞，改為現行 Release Identity invariant；修復後重新執行 189 條母檔 baseline，全部 PASS、0 FAIL／0 SKIP，才開始功能修改。
- Enemy Registry profile.perception 成為九種敵人感知參數 owner。玩家 Fog 不再代理敵人視覺。
- 感染者：視野 3/4/3/4/3；hearing multiplier 1.35/1.50/1.20/1.40/1.50；非移動玩家噪音可造成一次性局部感染者騷動，但只傳遞原始聲源，不共享玩家即時座標。
- 人類：割喉者 5、快槍手 6、索命客 5、老獵人 8；7 格內通報 last-known player slot。失去視覺後只調查記憶位置，不以即時 S.playerSlot 作追蹤目標。
- 老獵人：8 格發現／搜索、7 格確認；有彈藥時先進 AIMING 並顯示固定警告 UI，下一次敵方行動重新驗證 LOS／7 格射程；失效即解除鎖定，成立才射擊。
- Android content:// 實際 UI、聲音壓力與完整遊戲流程：未測試，需使用者實機驗收。
- 差異稽核（相較 v5.6.2）：既有內容修改 74；新增 9；根目錄 4 個 v5.6.2 current metadata 均以相同 SHA 原樣歸檔至 history，實質刪除 0。
- 修改後驗證：CURRENT_HANDOFF 190/190 必要 Node 命令 PASS、0 FAIL／0 SKIP；280 個非 history JS 語法 PASS；runtime owner 5／53 PASS；standalone 82 modules 同步 PASS；版本一致性 PASS。
- 第一輪 ZIP 候選 fresh extract：完整 SHA、release gate、runtime owner、82 standalone、專項回歸與 190/190 接手必要命令全部 PASS，0 FAIL／0 SKIP；本結果寫回後重新封裝最終 ZIP。
