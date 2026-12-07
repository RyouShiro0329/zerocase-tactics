# v5.3.281 完整城市地圖／格位與狀態顯示稽核

## 正式基準

- 母檔：`ZeroCase_v5.3.280.zip`
- 母檔 ZIP SHA-256：`0287cb015f5f5fb290c5f5b3320a1dc02d3ffc2b78004235e1a7162b494b85e7`
- 母檔 ZIP 位元組大小：`172618533`
- 母檔解壓後：658 個檔案／150 個 JS／67 個 standalone 模組。
- 修改前內部 SHA、版本一致性、runtime owner、standalone 同步、全部 JS 語法與 78 個基準回歸測試均通過。

## 本版範圍

- 使用使用者核准的 1536×1536 白天地圖完整替換正式世界探索底圖；不裁切、不生成第二張替代圖。
- 世界地圖維持 10×10／100 格；手機 viewport 維持 5×5。
- `ZERO_CASE_REGIONS` 保持區域 ID、名稱與 `worldSlot` 的唯一 owner；地點落在核准的設施／入口／聯外道路格。
- 未知地點不建立可見或可讀名稱；已知未解鎖顯示淡色、不可點的「路線未確立」標記；已解鎖才建立正式 delegated-action 按鈕。
- 地下研究所不使用地面 `worldSlot`；安全屋透過同一 owner 的 landmark metadata 使用格位 55，不建立第二個旅行區域。
- `scripts/build-standalone.js` 同步正式 PNG、marker CSS 與 67 個 JS 模組；`index.html` 內嵌 PNG 必須與資產位元組完全一致。
- save schema 維持 9；不改戰鬥、背包、裝備、醫療、負面狀態、移動、AI、射程、射線、數值或區域內戰棋地圖。

## 核准格位

| ID | 名稱 | worldSlot |
|---|---|---:|
| `emergency_broadcast` | 緊急廣播站 | 1 |
| `sterilization_base` | 滅菌部隊基地 | 9 |
| `sterilization_camp` | 滅菌部隊營地 | 20 |
| `hotel` | 旅館 | 22 |
| `stadium_shelter` | 體育館避難中心 | 33 |
| `district` | 街區 | 36 |
| `abandoned_school` | 廢棄學校 | 38 |
| `fire_station` | 消防局 | 42 |
| `shopping_mall` | 購物中心 | 44 |
| `hospital` | 醫院 | 49 |
| `farm` | 農場 | 52 |
| `safehouse` | 安全屋標記 | 55 |
| `police_station` | 警察局 | 56 |
| `weapon_shop` | 武器店 | 57 |
| `water_treatment` | 淨水廠 | 69 |
| `port` | 港口 | 72 |
| `power_plant` | 火力發電廠 | 88 |

## 檔案與驗證

- 完成本版 SHA 文件後：666 個檔案／152 個 JS／67 個 standalone 模組。
- 與 v5.3.280 逐檔比較：595 個既有檔案不變、63 個既有檔案為預期修改、8 個新增檔案、0 個刪除檔案；未發現非預期差異。
- 封裝前：152 個 JS 語法、67 個 standalone 內嵌模組語法、80 個回歸測試、runtime owner、版本一致性、standalone 同步、正式 PNG／內嵌 PNG 位元組一致性均通過。
- 核准來源圖轉換成正式 PNG 前後的解碼像素差異為 0；尺寸維持 1536×1536，沒有裁切。
- world renderer 與 `enterRegion` action owner 唯一；靜態相對路徑無缺檔；重複 ID 掃描未較 v5.3.280 增加。
- ZIP 自身 SHA-256、位元組大小與保存後重新取得驗證結果記錄於正式交付回報。
- Android `content://`、手機實際版面、觸控點擊／拖曳、音效、動畫與完整實機遊戲流程：本環境未測試。
