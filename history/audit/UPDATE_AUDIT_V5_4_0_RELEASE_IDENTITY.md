# ZeroCase v5.4.0 更新稽核｜Release Identity／語意版本／Build

- 唯一母檔：`ZeroCase_v5.3.371.zip`
- 母檔 SHA-256：`b91d181ae192eca3fcb0ee7692574e8e4157d328ea4a741c6418e2b096154f94`
- 母檔大小：180,077,770 bytes
- 本版：Version `5.4.0`／Build `372`。
- 新增 `RELEASE_IDENTITY.json`，以機器可讀資料鎖定 current version/build/released_at/timezone 與直接 parent version/build/ZIP/SHA-256/size。
- `scripts/check-version-consistency.js` 改為一般 x.y.z 驗證，不再硬編碼 `5.3.xxx`；父版以 identity 與實體 ZIP 為準，handoff 必須與其一致。
- 發布時間使用 `Asia/Taipei` 與含 `+08:00` 的 ISO 8601 秒級時間。
- 正式 ZIP 自身 SHA-256 不放入 ZIP 內 identity；由外部 delivery manifest 保存，避免循環雜湊。
- 版本政策：PATCH＝修正／小調整；MINOR＝完整新系統／大型功能階段；MAJOR＝重大架構世代；Build 每次正式發布 +1。既有歷史版本不重編。
- 遊戲玩法、save schema 14、醫療、背包、戰鬥、地圖、素材、runtime owner 均未變更。
- 新增專項：`node scripts/test-v5.4.0-release-identity.js`；既有版本一致性／handoff scope 測試同步改為從 identity 取得目前版本。
