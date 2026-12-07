# ZeroCase v5.3.212 — 巨噬者高血量坦克調整

- 基準：ZeroCase_v5.3.211.zip；基準 ZIP SHA-256：8f0aca5245f4a2514af9b47eac936f41a2b9285e89ffe83347091baaf86cd84d。
- 基準：357 檔／82 JS／56 standalone；內部 SHA、runtime owner、standalone 與 v5.3.190～v5.3.211 回歸通過。
- 巨噬者 HP/maxHp：200 → 500。
- 三層硬化護甲：50% → 30% 減傷（damageMultiplier 0.50 → 0.70）。
- 每次完整有效傷害仍只消耗一盾；不改 damage owner。
- 保留 50～60 傷害、2 格近戰、每回合 1 行動、震盪 AP -1、盾牌 UI、AI、生成池與 experiment 相容 ID。
- 感染者、獵食者、武器、霰彈、LOS、高地、背包、醫療、技能、存檔 schema 均未改。
- 新增 scripts/test-v5.3.212-devourer-tank.js、BUILD_VERSION_V5_3_212.txt、本稽核與本版 SHA 文件；既有檔案刪除 0。
- 未實測：Android content://、手機觸控／動畫／音效、完整實機戰鬥平衡。
