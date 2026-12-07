# ZeroCase v5.3.328 更新稽核

- 母檔：ZeroCase_v5.3.327.zip。
- 門音效：使用使用者提供的 `door-open-close-45475.mp3`，依中段靜音拆為開門／關門兩段，接入 `Region System.toggleDoor` 成功事件；門口被占用而無法關門時不播放關門聲。
- MP5 視覺：統一武器視覺 owner 明確解析 `mp5` 至既有 `assets/weapons/mp5.jpg`。
- MP5 傷害：每發 39～51（45±6），三連發仍逐發獨立命中／傷害。
- 複數命中紀錄：MP5 主戰鬥與 fallback 均沿用霰彈格式「命中 X 發」，移除 X/Y 命中分數顯示。
- 不改射程、命中率、彈匣、備彈共享、LOS、高地、重傷限制、三連發節奏、存檔 schema。
- standalone 新增 `js/audio/door-sfx.js`，模組 75 → 76。
