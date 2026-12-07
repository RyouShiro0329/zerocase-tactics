# 鏡頭修正開發紀錄

本次以使用者上傳 v5.8.12／Build 419 為唯一母檔；完整基準驗證後才修改。使用者於 2026-10-08 授權實作先前討論的鏡頭方案。

## 根因與修改

敵方 AI 在可見敵人行動前只置中來源，沒有在收割者三格攻擊時兼顧玩家。孵化者已鎖定落點的分支直接執行落地，沒有先把鏡頭切回落點。

鏡頭控制器增加既有物件方法，以正式格位、實際 viewport 尺寸、角色與圖片的 getBoundingClientRect 計算同框範圍，含浮字上方空間。畫面能容納就保持目前鏡頭；不能容納則取景玩家。幾何運算只屬呈現，不寫角色格位或視野資料。

敵方攻擊在既有特效與 HP 提交之前消費鏡頭 API；孵化者以同一固定落點與傷害十字取景，接原 260 毫秒等待及原完整下降／擴散演出，等待中若場景失效則取消。單位演出等待完成後，下一單位不可見時回玩家；不更改攻擊判定、行動數或回合順序。

## owner 與資料流

camera-controller.js：唯一鏡頭位置與暫態鎖定 owner，既有 ZERO_CASE_CAMERA 物件新增 focusAttack／focusArtillery，原 API 相容。cinematic-camera.js：原敵人 AI／攻擊／鎖定落點及演出排序 owner，只呼叫鏡頭方法。Terrain：原格位、地形及渲染資料源。Visibility：原玩家視野 owner。game-runtime.js：原 HP 浮字與 VFX owner，檔案原位元組保持。

依原模組 manifest 同步順序載入，無新 runtime 模組。鏡頭鎖定阻止 render 的 apply 自動置中覆蓋取景；原玩家移動 clearPin／recenterPlayer 及回合結束回玩家維持。

## 測試範圍

直接回歸實際載入母檔的 Enemy Registry、Weapon Registry、Camera Controller 及完整 Cinematic provider，以模擬 viewport／DOM／音效及可控制的演出 Promise 驗證真實鏡頭座標、傷害時機、視野、原落點與等待。測試不取代瀏覽器繪製或 Android 實機驗收。

涵蓋 15×15、20×20、12×18 全部合法三格方向、不同格寬高、角色本體超出單格、遠距回玩家、隱藏敵人、投擲與落地、邊界十字、已離開範圍、立即 HP、render 鎖定、取消、缺少 viewport 與幾何例外，以及下一敵人隱藏時回鏡。未修改母檔負向證據與本次全部命令輸出記錄在 validation.json。

## 存檔與限制

不新增持久欄位、不升 Save schema 16、不改新／舊存檔格式。發布仍執行全部存檔與相容回歸。

地圖最上緣無法捲到地圖外，下降前段超出 viewport 的部分沿原裁切規則呈現；全部合法十字格仍入鏡。人工瀏覽器聲畫、Android／觸控及完整人工遊玩未測試；沒有實體裝置或可執行瀏覽器。發布必須依最終 ZIP 及保存後重取 ZIP 的內容完成驗證。

補充：浮字取景使用既有 1.55em、頭頂 -4px 與上飄 34px 的完整行程，以實際 computed font size 計算；12／16／28px 直接回歸通過。上方三格空間不足時優先取景受擊玩家。浮字未結束不得切下一位可見敵人的永久回歸亦通過。
