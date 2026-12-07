# ZeroCase v5.8.10｜巨噬者／孵化者音效與圖片攻擊演出

本次唯一母檔：ZeroCase_v5.8.9.zip，Version5.8.9／Build416，112194288 bytes，SHA-256 c2ee64dd450ce085c9fb2735547e535c603d8c7ef5e7536807cb4974540b7d56。正式Version5.8.10／Build417／Parent5.8.9。重新驗證完整身份、SHA1704筆／自身、ZIP、owner／HTTP、212必要baseline與303JS語法全部通過，才建立本次白名單及正式修改。

## 主要修改
巨噬者使用低吼加強v2的1.63秒原速混音，480ms重擊開始、630ms聲音強峰對齊圖片前衝與受擊回彈。孵化者使用認可混音的前2.5秒作為施放；1800ms濕拉、2000ms甩出；原速1.85秒肉聲於下一回合另播，前加90ms無聲下降、140ms強峰回彈，沒有降低音效速度。
原PNG、六段圖集全部幀／遮罩／visibleBounds保留，只調整這三段每幀停留。Web Animations個別translate／rotate／scale演出靜態圖片的蓄力、前衝、短停頓、回彈；不覆寫原transform、格位或永久樣式。音效開始Promise作為動畫起點；拒絕／1200ms逾時、載入失敗、戰鬥取消、地圖切換有限清理，不阻斷AI。
沿Local SFX與game-runtime VFX owner；canonical cinematic-camera.js原位元組不變。傷害、狀態、射程、LOS、固定十字落點／五格AoE／分回合、Save schema16不變；82runtime模組／71CSS／5事件owner／53 public API不變，第四可選同步參數保留既有前三參數相容。收割者與其他角色演出不變。
保留四份使用者原始素材、新增三份正式WAV，來源、作者、授權與修改記錄見THIRD_PARTY_AUDIO_CREDITS.md。既有全部素材原位元組保持。

## 測試與差異
新的直接回歸先在母檔因缺少專用音效實際失敗；實作後驗證聲畫冷載入、每段原速時序、圖片動作、視野、拒絕／逾時與取消清理、WAV有效訊號／格式／無聲下降。開發時直接測試亦抓出一般敵人幀索引未前進及施放方向為零，修正後通過；未修改正確測試配合錯誤實作。前版VFX與原圖可見範圍兩項直接回歸全部通過，測試原位元組保留。
55份既有檔案白名單，其中runtime實作只有game-runtime.js與local-sfx-registry.js，其餘為來源manifest、授權、正式紀錄、版本與版本斷言同步。15新增檔案；前版四份metadata原位元組歸檔。實質刪除0、白名單外變更0。完整數字與最終封裝前結果見docs/zombie-audio-v5.8.10/validation.json。

## 發布閘門與限制
完整必要回歸、全JS語法、白名單、版本／身份／SHA與自身／owner／HTTP通過後，僅由正式packager產生完整ZIP，再從最終ZIP新解壓、保存後重取驗證才交付。最終ZIP大小與SHA只於交付回報計算，不能寫回自身造成循環。
真實瀏覽器聲畫觀感、實體Android／觸控與完整人工遊玩：未測試，環境沒有可執行瀏覽器或實體裝置。靜態圖片動作為整張圖演出，不含獨立肢體骨架；不支援Web Animations時仍保留完整圖集與聲音。

## 封裝前實際驗證結果
- 213／213必要命令與304／304JS語法全部通過（共517）；失敗0，必要命令未測試0。
- 版本5.8.10／Build417／Parent5.8.9身份一致；5事件owner／53critical API、82runtime JS／71CSS／249媒體與HTTP相對資產一致性通過。
- 55既有檔修改、15新增、4份前版metadata原位元組歸檔；1721完整檔案、1719 SHA項目；白名單外0、意外遺失0、實質刪除0。38既有測試只同步版本字串，測試標準／其他斷言未改。
- 原PNG／全部六段圖集配置、全部既有資產與canonical AI原位元組保留；Save／Item／Weapon／Enemy Registry與Runtime Health除版本同步外內容完全相同。新／舊／缺欄位／異常存檔沿原完整必要回歸通過。
- 已認可巨噬者WAV原bytes相同；孵化者施放PCM等於合成試聽前2.5秒、落下去除90ms新增無聲後等於原速v2 PCM；沒有音高或速度改動。
- 真實瀏覽器聲畫觀感、實體Android／觸控與完整人工遊玩仍未測試，原因同上。最終ZIP由正式packager重新解壓全驗，保存後重新取得ZIP再驗證完成才能交付。
