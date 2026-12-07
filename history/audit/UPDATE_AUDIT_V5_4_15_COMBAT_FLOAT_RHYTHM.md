# ZeroCase v5.4.15 更新稽核

- 基準：ZeroCase_v5.4.14.zip / Build 386 / SHA-256 dc9400c882a343b20680d2cc6d4f8d0c40f3257dcc5248e7a9741f00ae97294e / 186,279,123 bytes。
- 浮字：玩家回血、玩家受傷、敵人受傷全部統一 1200ms；頭頂 anchor、字級、顏色、上飄淡出不變。
- 多段：MP5 與 FAL 依各發 projectile/impact cadence 逐發套用實際傷害並立即顯示浮字；不再 burst 完成後集中補顯示。
- 霰彈：本版維持 pellet 聚合為單一總傷害浮字，不改既有 shotgun 結算。
- 保留：傷害、命中率、彈藥、AP、AI、技能、武器資料與 save schema 14。
- 直接回歸：scripts/test-v5.4.15-combat-float-rhythm.js。
- Android content://、手機實際連發命中與浮字節奏：未測試。

- 封裝前驗證：182/182 接手必要 Node 命令、JS 語法、runtime owner、81 standalone、版本一致性與完整 SHA 通過。
