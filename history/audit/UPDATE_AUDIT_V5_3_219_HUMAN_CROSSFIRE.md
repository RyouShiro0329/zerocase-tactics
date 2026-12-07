# UPDATE AUDIT — v5.3.219 人類交叉火力／側翼協同

- 基準：ZeroCase_v5.3.218；394 files / 89 JS / 56 standalone modules。
- 保留 v5.3.218 已實戰成功的近戰轉角伏擊。
- 多名持槍人類同時具備射線時，依敵人既有行動順序保留第一名為壓制錨點；後續槍手才可評估側翼換位，避免全隊一起移動。
- 側翼槍手只有在有限深度搜尋中找到明顯更高價值、仍可射擊的交叉射角時，才犧牲當回合射擊換位；否則維持原地開火。
- 提高 pistol / shotgun 的 crossfire 權重，不改射程、傷害、命中、HP、彈藥或換彈規則。
- 不恢復 v5.3.217 低血量逃跑；感染體五種 AI 完全不改。
- 功能修改：`js/enemies/enemy-registry.js`、`js/combat/cinematic-camera.js`；同步 runtime/standalone/version docs/tests。
- 未實測：Android content://、手機觸控、完整實機多人類交叉火力／側翼節奏與長時間平衡。
