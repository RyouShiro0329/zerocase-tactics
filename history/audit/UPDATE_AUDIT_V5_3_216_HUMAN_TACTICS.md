# UPDATE AUDIT — v5.3.216 人類戰術 AI 第一階段

- 基準：ZeroCase_v5.3.215。
- 只調整既有人類敵人（knife / pistol / shotgun）的決策；感染體五種 AI、數值與能力不變。
- 人類 profile 新增 tactics：依武器偏好距離、鄰近掩體與高處評估目前格與相鄰合法格。
- 若相鄰位置的戰術分數明顯較高，人類會優先換位而不是立刻攻擊；若目前位置已足夠有利，則保留位置攻擊。
- 手槍偏好 4～5 格並高度重視高處；霰彈偏好 1～2 格；持刀者仍以近身為主，只給低權重的掩體／高處偏好。
- 不新增命中率、傷害、HP、AP、裝備或特殊能力；不讓 AI 讀取玩家未公開資訊。
- 本階段尚未加入跨多格尋找最佳掩體、團隊側翼、撤退、治療或主動逃離。
- 預期／實際功能修改：`js/enemies/enemy-registry.js`、`js/combat/cinematic-camera.js`；`index.html` 由 standalone builder 同步。
- 版本／契約同步：`js/core/module-manifest.js`、`js/core/runtime-health.js`、`build/runtime-owners.json`、`build/standalone-modules.json`、既有 Enemy Registry 版本契約測試、ARCHITECTURE／CURRENT_HANDOFF。
- 新增：本 audit、BUILD_VERSION、`scripts/test-v5.3.216-human-tactics.js` 與本版 SHA 文件；刪除既有檔案 0。
