# v5.3.299 醫療道具基準測試來源修正

- 正式母檔：ZeroCase_v5.3.298.zip。
- `scripts/test-v5.3.296-medical-items.js` 移除對 `/mnt/data/` 原始上傳圖片的固定路徑依賴；逐一驗證完整 ZIP 內三張正式 JPEG 完整標頭／結尾、道具定義及掉落規則，並核對 standalone 內嵌資料與正式圖片的位元組一致。
- 三張正式圖片位元組、醫療效果、掉落率、存檔格式、地圖與玩法均不修改。
- 同步升版 metadata、owner 健康檢查與依賴目前版本的回歸測試斷言；standalone 由正式模組重新產生。
- Android content://、手機操作、音效與實際遊戲流程：未測試。

- 發布驗證：97／97 項交接回歸測試、172 個 JS 語法、owner 與 70 模組 standalone 同步通過。
