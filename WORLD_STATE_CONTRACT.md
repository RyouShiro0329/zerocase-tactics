# ZeroCase 世界狀態契約

版本：v5.3.265（runtime 契約已落地）

## 1. 目的
本文件定義未來跨區域進度的單一資料語言。區域不得各自私建「供電已恢復」「基地已找到」等重複旗標；正式實作時必須由**單一 owner**保存與修改世界狀態，區域模組只讀取公開 API。

正式 owner：`js/world/world-state.js`；公開 API 為 `ZERO_CASE_WORLD_STATE`。其他模組不得建立第二套同義世界狀態。

## 2. 狀態分類
### 世界級 flags
| flag | 初始 | 意義 |
|---|---:|---|
| `city_power_restored` | false | 城市部分主電網已恢復 |
| `fire_rescue_route_open` | false | 已利用消防救援工具打通第一條關鍵障礙路線 |
| `port_logistics_access` | false | 港口主要物流／貨櫃操作區已可進入 |
| `sterilization_camp_discovered` | false | 已從環境／情報確認滅菌部隊營地位置 |
| `sterilization_base_access` | false | 已取得進入滅菌部隊基地的條件 |
| `final_lab_location_known` | false | 玩家已理解最終地下研究所的位置／入口關係 |

### 建議的能力／持有條件
這類條件優先由道具、權限或能力 Registry 判定，不要全部塞成 boolean：
- `rescue_breaching_tool`：消防破拆工具。
- `power_plant_access`：發電廠權限／員工證等。
- `industrial_fuse`：工業保險絲或等價維修件。
- `generator_fuel`：啟動所需燃料資源。
- `sterilization_clearance`：滅菌部隊門禁／權限。
- `lab_access_credential`：研究所最終權限。

## 3. 區域解鎖原則
區域「已知」「可前往」「已探索」是三件不同的事，不得用同一旗標混用。

建議資料概念：
```js
worldState = {
  flags: {},
  knownThemes: [],
  unlockedThemes: [],
  discoveredSecrets: [],
  changedNodes: {}
}
```

- `knownThemes`：玩家知道地點存在，可在情報／世界圖以適當方式呈現。
- `unlockedThemes`：玩家目前真的能前往。
- `discoveredSecrets`：已實際發現的隱藏入口／秘密，不得因離開視野消失。
- `changedNodes`：世界事件造成的區域持久化變化，例如門已開、障礙已清除。

正式實作需評估與現有 `S.regionState.unlockedThemes` 的遷移／相容方式，不得直接破壞舊存檔。

## 4. 狀態寫入規則
- 世界旗標只能透過 owner API 寫入，例如未來的 `setFlag()`／`unlockTheme()`／`discoverSecret()`。
- `region-system.js`、探索 UI、戰鬥模組不得直接複製世界進度邏輯。
- 同一事件重複觸發必須 idempotent；已恢復供電再次操作不能重複發獎勵或重播一次性事件。
- 世界狀態改變後，區域重新進入時由資料決定新配置，不用臨時 DOM patch 假裝改變。

## 5. 供電契約
`city_power_restored === true` 代表「城市部分主電網恢復」，不代表每一台設備自動正常。

各區可再有自己的持久化設備狀態，例如：
- `hospital_b2_elevator_enabled`
- `police_evidence_door_enabled`
- `mall_parking_shutter_enabled`
- `port_crane_enabled`

但這些狀態必須由「供電 + 該設備自己的條件」導出或由單一世界 owner 記錄；不得各區自行創造另一個 `power_restored` 同義旗標。

## 6. 隱藏資訊契約
- `hidden` connector／investigation 在 unseen 迷霧不得渲染標籤或物件情報。
- 「世界已知」不等於「玩家看見格子」；兩者要分開。
- `final_lab_location_known === false` 時，旅館／學校的研究所相關結構可以作為普通環境存在，但不得直接命名為「研究所入口」。
- 真相揭露後可改變描述／互動選項，而不是憑空生成原本不存在的入口。

## 7. 事件依賴範例
```text
取得 rescue_breaching_tool
→ 回街區處理障礙
→ fire_rescue_route_open = true
→ 新路線／設施可達

取得發電廠條件
→ 完成啟動事件
→ city_power_restored = true
→ 醫院／警局／購物中心／港口重新計算可互動設備

農場／港口／軍方文件累積線索
→ sterilization_camp_discovered = true
→ 營地成為已知且可解鎖的世界主題

營地取得基地情報／權限
→ sterilization_base_access = true
→ 基地可前往

基地取得研究所資料
→ final_lab_location_known = true
→ 旅館／學校既有秘密結構取得新的描述與終盤互動
```

## 8. 存檔與版本規則
- v5.3.265 已將 save schema 提升為 5，並提供舊存檔 migration。
- 舊存檔不得因缺少新 flags 而損壞；缺失值使用契約預設。
- 已探索／已開門／已清敵等既有 `regionState` 內容必須保留。
- v5.3.265 起 worldState 已納入正式存檔。

## 9. UI 規則
- 世界圖不得提前顯示未解鎖區域名稱、鎖頭或「你還不能去」提示，沿用目前探索哲學。
- 解鎖應盡量透過劇情、環境、地圖資訊自然呈現。
- 需要某工具時，優先描述障礙本身；只有角色已取得相關知識時才提供更明確提示。
- 世界狀態改變時可以有一次性敘事／音效回饋，但 UI 不得成為世界狀態 owner。

## 10. 第一階段實作邊界
下一階段建議只實作：世界狀態 owner 骨架、舊 `unlockedThemes` 相容層，以及街區 ↔ 消防局的第一個跨區域解鎖循環。不要一次把十四個區域全部寫入 runtime。

## v5.3.301 全區關聯資料契約
- 17 個地區的關聯、廣播站與體育館線索、淨水廠三階段規劃由 `ZERO_CASE_WORLD_LINKS` 提供唯讀資料。
- `worldSlot` 仍由 Region System 獨占；世界進度與旗標由 World State 獨占；所有尚無 authored map 的地區保持不可進入。

## v5.3.302 三階段公共事件
- `ZERO_CASE_WORLD_STATE` 對 `water_drainage_restored`、`water_supply_restored` 提供預設 false，並驗證供電→排水→供水相依；規劃事件未啟用，不能由現行遊戲取得。
- 一般 `setFlag()` 不可跳過兩個淨水廠事件，正式完成時須由唯一事件 API 驗證來源、前置與重複呼叫。
- 規劃 gate 必須明確具備已實作場景、世界條件、已發現及區域自身條件才可通行；矛盾存檔保留原值且阻止受影響入口。

## v5.3.303 世界事件寫入與入口保護
`city_power_restored`、`water_drainage_restored`、`water_supply_restored` 不接受通用 `setFlag` 寫入或回退；正式完成介面為 `completeWorldEvent(id, source)`，檢查事件啟用、來源和相依。`canUseGate` 必須同時確認 gate、其正式地區均已實作，無法辨識的條件拒絕通行；目前沒有新場景控制器消費預留 gate。
