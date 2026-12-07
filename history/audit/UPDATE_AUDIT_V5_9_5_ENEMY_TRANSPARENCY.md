# ZeroCase v5.9.5｜全部敵人圖示真透明
- 本次唯一正式母檔：ZeroCase_v5.9.4.zip，Version 5.9.4／Build 425，119505895 位元組；ZIP SHA-256：15fcfc36ac96dffa25572460a9c85e8ec7a90d620b293c585b5de7aaf245e392。正式 Version 5.9.5／Build 426／Parent 5.9.4 Build 425。
- 九種敵人共十張外觀（感染者男女各一張）新增真正 RGBA 透明 PNG。使用者已明確授權程式去背；只調整黑色背景及相鄰邊緣 Alpha，原尺寸、主體位置、RGB 像素與角色造型保持。全部原始圖檔及原 HTTP JPEG 媒體完整保留；不使用圖片生成結果。
- Enemy Registry 維持唯一敵人資料與圖片對應 owner；只替換 image／imageVariants 路徑。遭遇卡、正式棋盤、fallback 與既有圖片動作共同消費 e.image；不新增事件 owner、public API 或執行模組。圖片製作腳本不進入 HTTP runtime。
- 82 個外部 JS 模組、71 份 CSS、原載入順序及 HTTP 入口保持；資產 manifest 保留原 249 份媒體，加入十張 PNG 成為 259 份。Save schema 17 保持；Region 存檔保存敵人種類／HP／位置，載入由 Registry 重建圖片，不保存舊圖片 URL。玩法、傷害、AP、AI、地圖、音效、攻擊圖集與 CSS 不改。
- 本次母檔實際完整 SHA 1799 筆及清單自身、221 條必要命令、312 份非歷史 JS 語法、Release Identity／Version／Build／Parent、owner、82 模組／71 CSS／249 媒體 HTTP 結構及 ZIP UTF-8／CRC 驗證通過；沒有必要命令跳過。
- 修改前完整檔案與 SHA 快照已保存；白名單、基準實際結果及修正前實際失敗見 docs/transparency-v5.9.5/。新版只授權 52 個既有檔修改、27 個新增檔，四份舊發布 metadata 原位元組歸檔；沒有刪除正式內容。
- 新必要命令：node scripts/test-v5.9.5-enemy-transparency.js。直接回歸實際解碼十張 PNG、驗證真 Alpha／完整尺寸／RGB 完全一致／角落透明／不透明主體、九種實例與感染者男女外觀選擇、正式清單及既有 consumer。先於唯讀母檔重現舊 JPEG 不透明，修改後同一測試通過。
- 完成前必跑全部必要命令、新舊存檔回歸、全部非歷史 JS 語法、版本／Identity／owner／HTTP、白名單差異、SHA 與自身；正式 packager 封裝與候選 ZIP 新解壓全驗，再對最終正式 ZIP 新位置解壓及保存後重取完整驗證。實際執行結果見 validation.json；有發布阻斷不得交付。
- 人工瀏覽器畫面與聲畫、手機版面／觸控／長按／拖放／地圖拖曳、實體 Android 及完整人工遊玩：未測試；本環境無實體 Android 裝置，未完成上述人工驗收。RGBA 預覽及自動回歸不代替實機驗收。

## 發布身份
- 正式發布時間：2026-10-09T04:17:02+08:00（台灣時間）。
- 白名單逐檔差異及實際必要驗證記錄，以本版 docs/transparency-v5.9.5/diff-audit.json 與 validation.json 為準。

## v5.9.5 本次實際來源驗證
- 222／222 條必要命令通過；313／313 份非歷史 JavaScript 語法通過；必要命令失敗與未測試均為 0。既有新／舊存檔、缺欄位與異常資料、五槽／匯出匯入、全部敵人與圖片動作、污染／回合、鏡頭／VFX、HTTP、owner 及載入順序沿必要回歸實際重新驗證。
- 十張 RGBA 完整解碼、原尺寸、RGB 每個像素完全一致、透明角落及不透明主體、九種實例／男女外觀與正式媒體引用通過。背景及一像素相鄰邊緣只改 Alpha；去背腳本完整保留，PNG 先在記憶體完整編碼與解碼，再寫檔並重新解碼。獵食者首次輸出曾截斷於 IDAT，已由同一母檔原圖重新完整編碼，未修改或忽略任何解碼測試。
- 來源共 1824 檔／1822 筆正式 SHA（另含清單與自身校驗檔）；52 份既有修改、27 份新增、四份母版 metadata 原 bytes 歸檔；實質刪除、白名單外修改／新增及意外遺失均 0。43 份 JS 僅現行版本字串同步；Enemy Registry 另同步十張正式圖源。345 份原素材與 CSS 原 bytes 保留。
- 原武器／敵人數值、Save schema 17、5 個事件 owner／55 個 critical API、82 個 HTTP 模組／71 份 CSS 與載入順序保持；資產清單新增十張，259 份媒體全部核對大小、SHA 及 HTTP 路徑。沒有新增 gameplay owner、公開 API、事件或存檔欄位。
- 原始圖在深色背景的極暗邊緣不能由色值完全判斷前景語意；本版採低亮度中性色連通背景與有限邊緣 Alpha，並人工檢視棋盤底預覽。手機實際縮放／細髮及暗色輪廓仍需實機驗收，不以預覽冒充手機通過。
- 正式 packager、最終 ZIP 新位置解壓、保存後重取／ZIP 大小及 SHA 一致性與全部必要回歸必須在交付前實際完成，結果於 ZIP 外部交付回報；當前 ZIP SHA 不寫回自身。
