# UPDATE AUDIT — v5.3.217 人類戰術 AI 第二階段

- 基準：ZeroCase_v5.3.216。
- 基準 384 files / 87 JS / 56 standalone modules；ZIP SHA-256 `0155cf5709a0fb2ff4386e7f457d29fe88ef946fa177e9233e57432021200bb3`，內部 SHA 驗證通過。
- 基準 runtime owner 5 event scopes / 30 critical APIs、standalone 56 modules 通過；v5.3.190～v5.3.216 回歸拆批執行全部通過。
- 持槍人類換彈時會提高掩體與拉開距離的評分；相鄰格明顯更安全時先移動，否則沿用既有原地換彈。
- 持槍人類 HP <=35% 時提高距離與掩體評分，允許向更安全的相鄰格撤步。
- 不改人類 HP、傷害、命中、武器、彈藥容量／換彈量；持刀者不新增撤退；感染體五種 AI 完全不改。
- 不新增存檔欄位，不新增治療、逃離、跨多格戰術尋路或團隊協同。
- 功能修改：`js/enemies/enemy-registry.js`、`js/combat/cinematic-camera.js`；`index.html` 由 standalone builder 同步。
- 版本／契約同步：module manifest、runtime health、runtime owners、standalone manifest、ARCHITECTURE、CURRENT_HANDOFF。
- 新增：本 audit、BUILD_VERSION、`scripts/test-v5.3.217-human-survival.js`、本版 SHA 文件；既有檔案刪除 0。
- 完成後：389 files / 88 JS / 56 standalone modules；既有檔案刪除 0。
- 未實測：Android content://、手機觸控、完整實戰動畫／音效與長時間 AI 平衡。
