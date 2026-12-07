# 《零號病例》全區域關聯框架實作計畫

> 執行人員：必須依序使用 `superpowers:executing-plans` 逐項執行；每個正式 ZIP 完成驗證與持久保存後，才可成為下一個版本的母檔。步驟使用核取方塊記錄。

**目標：** 先驗證並保護旅館／街區／安全屋既有流程，再建立全地區單一關聯資料契約，以及供電、排水、供水的安全、可測試條件框架；不新增任何未完成地圖的可玩內容。

**架構：** `region-system.js` 保留世界地圖格位和節點 owner，`world-state.js` 保留玩家狀態與事件 owner，新增唯讀的關聯 metadata provider；UI 只讀取可進入資格。每個階段獨立升版封裝，從同一完整母檔驗證後再進入下一階段。

**技術：** 離線 HTML＋原生 JavaScript／Node 測試；15×15 戰棋、10×10 世界圖、5×5 手機視窗。

**規格：** `docs/superpowers/specs/2026-09-25-zerocase-world-links-design.md`（本計畫附屬規格；執行前從已保存規格核對內容）。

## 共通限制

- 起點為持久保存且已重新取得驗證的 `ZeroCase_v5.3.299.zip`，ZIP SHA-256：`fc8bd2a4796e8ef8fe8565d0242be9b71e91f8405375bd0aba695bddb61888d7`，174,955,113 位元組，持久識別 `libfile_460b7acf12dc8191a99137585bbf201d`。
- 每版開始前必須重新解壓當次正式完整 ZIP，讀 `DEVELOPMENT_RULES.md`、`CURRENT_HANDOFF.md`、`ARCHITECTURE.md`、最近版稽核及世界設計文件；驗證 ZIP 版本、SHA 清單與校驗、發布版版本一致性、owner、standalone，完整執行交接文件全部基準測試。任何異常停止修改。首版預期起點：772 檔、172 JS、70 standalone 模組、97 項交接測試；下一版只依剛交付的正式 ZIP 自身數據確認，不複製舊數字。
- 不修改敵人、物品、醫療、負面狀態、戰鬥數值、角色玩法、地圖素材或既有存檔 schema，除非測試證明本次功能要求必須處理，並先向使用者確認玩法歧義。
- 每版最終交付 `ZeroCase_v5.3.xxx.zip` 完整母檔，不刪既有檔案；更新 BUILD_VERSION、CURRENT_HANDOFF、正式 manifest、owners、相關架構／開發規則、稽核與兩個 SHA 文件，standalone 只能由 `node scripts/build-standalone.js` 產生。正式 ZIP 本身不放進內部 SHA 清單。
- 發布前比較逐檔 SHA 差異並列出預期／非預期；驗證全部 JS 與 standalone 內嵌腳本語法、ID／事件 owner、路徑與回歸；ZIP 重新解壓後依 `CURRENT_HANDOFF.md` 重跑全部必要測試。保存後重新取得保存檔，核對大小、ZIP SHA、解壓、index 大小、70 模組／當版正式模組數、內部 SHA 及全部必要測試。未經 Android 實機測試不得聲稱手機實測。
- 本工作區沒有 git repository；不得把未封裝目錄視為正式接續母檔。若後續接入 git，才對每個完成的正式 ZIP 版本建立對應 commit。

## 審查焦點

1. 舊存檔曾預留 `fire_station:true`，但沒有場景：世界圖不得畫可點按鈕；仍保留原始狀態供未來版本讀取。（任務 1）
2. 已知但未解鎖的地區與完全未知的地區：前者淡色不可點，後者不洩漏名稱。（任務 1、2）
3. `hotel → district → safehouse → world map → district` 往返後敵人、調查、格位與鏡頭狀態不得遺失或重複領取。（任務 1）
4. 供水 true、排水 false，或排水 true、供電 false：不得自動補造事件或啟用入口；保留原資料、回報相依錯誤。（任務 3）
5. 任一規劃事件／下水道候選 ID 有了 metadata，但場景尚未實作：不得觸發獎勵、輸入事件、地圖顯示或跨圖。（任務 2、3）

---

### 任務 1：v5.3.300 既有路線查核與未完成地區進入保護

**檔案：** 修改 `js/core/game-runtime.js` 的 `renderLocation()`、必要時 `js/exploration/region-system.js` 的 `enter()` 與 `js/core/modular-core-v4.js` 的 `enterRegion`，新增 `scripts/test-v5.3.300-world-entry-gate.js`。如果測試證明沒有其他缺陷，不改與旅館／街區路線無關的程式。正式發布 metadata 文件按共通限制同步。

**介面：** 消費 `ZERO_CASE_REGIONS.worldThemes()` 與 `ZERO_CASE_WORLD_STATE.isKnown/isUnlocked`；正式世界圖按鈕另需 `theme.implemented===true` 及合法 `theme.entry`。現有 `ZERO_CASE_REGIONS.enter(id)` 仍是唯一區域進入入口。

- [ ] **驗證本版母檔（唯讀）**。執行以下命令並解析 `CURRENT_HANDOFF.md` 的完整測試段；不得略過失敗：

```bash
sha256sum -c SHA256SUMS_v5.3.299.txt.sha256
sha256sum -c SHA256SUMS_v5.3.299.txt
node scripts/check-version-consistency.js --release
node scripts/check-runtime-owners.js
node scripts/build-standalone.js --check
```

- [ ] **寫失敗的可進入／隱藏測試**。以 `vm` 載入正式 `world-state.js`、`region-system.js`，模擬 `S.worldState.unlockedThemes.fire_station=true`，確認 `enter('fire_station')===false` 且 `renderLocation()` 產出的世界圖不包含 `data-zc-value="fire_station"`；另測未知地區不產生其名稱、已知但未實作可顯示不可點文字、hotel/district 按鈕仍存在。測試不得只比對靜態程式片段。

```js
assert.strictEqual(regions.enter('fire_station'), false);
assert(!worldMapHtml.includes('data-zc-value="fire_station"'));
assert(worldMapHtml.includes('data-zc-value="hotel"'));
```

- [ ] **執行測試確認現狀失敗**：

```bash
node scripts/test-v5.3.300-world-entry-gate.js
```

- [ ] **最小修正**：在世界圖產生可點按鈕的分支要求 `implemented===true` 與入口存在；尚未實作但已知者使用既有淡色不可點分支。若 `enter()` 已拒絕未實作區域，不重寫進入流程；若 input owner 在失敗後仍隱藏 UI，才對 `enterRegion` 回傳處理做針對性修正。

```js
if (t && unlocked && t.implemented === true && t.entry) {
  // 沿用現有的正式 enterRegion button 模板。
} else if (t && known) {
  // 沿用現有的淡色且不可點模板。
}
```

- [ ] **路線與存檔回歸**：以 `scripts/test-v5.3.229-persistent-regions.js`、`230-interaction-connectors.js`、`271-district-exploration.js`、`273-safehouse-street-escape.js` 及新測試執行旅館出口、街區街道／街廓、安全屋、再次進入；加一個固定亂數種子與 BFS 檢查每個已實作節點入口可達、敵人不占障礙／不重疊。既有實作沒有錯誤時，測試只記錄結果，不改地圖規則。

```bash
node scripts/test-v5.3.300-world-entry-gate.js
node scripts/test-v5.3.229-persistent-regions.js
node scripts/test-v5.3.273-safehouse-street-escape.js
```

- [ ] **交付 v5.3.300 完整 ZIP**。將此任務與其規格／計畫文件納入完整專案；按共通發布程序更新 metadata、生成 index、跑全套交接測試、差異及 SHA、封裝並保存後重新取得驗證。記錄實際修改檔案與已實測／未測試項目。

### 任務 2：v5.3.301 全區域唯讀關聯 registry

**檔案：** 新增 `js/world/world-links.js`（單一關聯資料 owner）及 `scripts/test-v5.3.301-world-links.js`；修改 `build/standalone-modules.json` 加入新模組，`js/exploration/region-system.js` 僅新增必要的正式 metadata API 接入；`WORLD_DESIGN.md`、`WORLD_STATE_CONTRACT.md`、`ARCHITECTURE.md` 與發布 metadata 依範圍更新。不得新增第二個世界狀態 owner 或改 `worldSlot`。

**介面：** `ZERO_CASE_WORLD_LINKS={version,owner,regions,links,events,gates,getRegion,getLink,getGate,validate}` 為唯讀資料 API；消費 canonical `ZERO_CASE_REGIONS.worldThemes()` 作 ID／格位一致性驗證。`getGate(id)` 只提供定義，不切圖、不顯示 UI、不修改 `S`。已知／可前往與事件實際寫入仍歸 World State。

- [ ] **先寫失敗測試**：對照設計規格列出全部 17 個旅行區域與安全屋地標、16 個地面格位、地下研究所無地面格；檢查 metadata ID 唯一、所有端點存在、所有使用的旗標有唯一 owner、世界圖格位不變；旅館／街區資料實作、其餘未完成；關聯資料載入後 `JSON.stringify(S.worldState)` 不變。

```js
assert.deepStrictEqual(links.regions.hotel.worldSlot, 22);
assert.deepStrictEqual(links.regions.water_treatment.worldSlot, 69);
assert.strictEqual(links.regions.underground_lab.worldSlot, undefined);
assert.strictEqual(links.validate().length, 0);
assert.strictEqual(JSON.stringify(S.worldState), before);
```

- [ ] **執行測試取得缺少 registry 的失敗結果**：

```bash
node scripts/test-v5.3.301-world-links.js
```

- [ ] **建立資料 owner**：用 `Object.freeze` 定義完整地區／邊／事件／入口 ID 與 `implemented`；其中 `city_power_restored`、`water_drainage_restored`、`water_supply_restored` 有來源、先決條件與消費端清單，廣播站／體育館／淨水廠列在正式規格中的角色。所有未實作區域的 gate 標記 `implemented:false`，不建立新圖、掉落或觸控事件。`validate()` 不接受未知端點、重複 ID、缺少條件參照或地面格位衝突。

```js
const EVENTS=Object.freeze({
 city_power_restored:{source:'power_plant',requires:[],active:false},
 water_drainage_restored:{source:'water_treatment',requires:['city_power_restored'],active:false},
 water_supply_restored:{source:'water_treatment',requires:['water_drainage_restored'],active:false}
});
```

- [ ] **測試先通過後，執行全套回歸**。額外確認 registry 尚未寫 `S`，世界圖／旅館／街區、醫療與負面狀態、存讀檔仍維持既有行為；模組載入順序在 region consumer 前，standalone 內含且只含一次新模組。

```bash
node scripts/test-v5.3.301-world-links.js
node scripts/check-runtime-owners.js
node scripts/build-standalone.js --check
```

- [ ] **交付 v5.3.301 完整 ZIP**：依共通發布程序完成完整稽核與保存後重取驗證；新增模組與本版測試列入永久交接測試與 SHA。

### 任務 3：v5.3.302 公共事件、相依檢查與條件解析

**檔案：** 修改 `js/world/world-state.js`，以本 owner 新增 `completeWorldEvent(id,source)`、`canUseGate(id,context)`、`validateWorldDependencies()`；消費唯讀 `ZERO_CASE_WORLD_LINKS`，不把世界狀態複製到 region；修改 `build/standalone-modules.json` 的載入順序（若 v5.3.301 已滿足則維持不動），加入 `scripts/test-v5.3.302-world-events.js` 與正式 metadata。存檔無資料格式修改時 schema 保持 9。

**介面：** `completeWorldEvent(id,source)` 只接受 registry 中 active 且來源與呼叫者一致的事件；false→true 才返回 `{changed:true}`。本版三項規劃事件尚無可玩場景，`active:false`，外部正常流程不可完成；測試可用隔離的資料注入驗證引擎而不得公開開發捷徑。`canUseGate` 回傳 `{allowed,reason}`，並先檢查地區／connector `implemented`；`validateWorldDependencies` 對矛盾狀態回報錯誤，不靜默篡改玩家存檔。

- [ ] **先寫失敗測試**：舊存檔未含排水／供水旗標時預設 false 且保留已知／解鎖／已調查資訊；未供電不得完成排水，未排水不得完成供水；錯誤 source、重複事件、未知 event、規劃 gate 不得成功；矛盾存檔保留原值且受影響的 gate 拒絕；已實作的旅館與街區維持可重訪。

```js
assert.strictEqual(world.getFlag('water_drainage_restored'), false);
assert.deepStrictEqual(world.completeWorldEvent('water_drainage_restored','water_treatment'), {changed:false,reason:'inactive'});
assert.strictEqual(world.canUseGate('sewer_street_outlet',{}).allowed, false);
assert(world.validateWorldDependencies().length >= 0);
```

- [ ] **執行測試取得新 API 尚不存在的失敗結果**：

```bash
node scripts/test-v5.3.302-world-events.js
```

- [ ] **新增旗標與狀態判定**：只在 `FLAG_DEFAULTS` 補 `water_drainage_restored:false`、`water_supply_restored:false`；事件完成時先用 registry 及 owner 執行 source、active、prerequisite、idempotence 檢查，再寫入一項 flag。存檔相依矛盾只標示驗證錯誤並阻止相關 gate，不自動升格世界進度。對已實作但沒有正式 gate metadata 的既有旅館／街區入口沿用既有行為，避免回歸。

```js
const FLAG_DEFAULTS=Object.freeze({
 city_power_restored:false,
 fire_rescue_route_open:false,
 port_logistics_access:false,
 sterilization_camp_discovered:false,
 sterilization_base_access:false,
 final_lab_location_known:false,
 water_drainage_restored:false,
 water_supply_restored:false
});
```

- [ ] **測試新舊存檔與回訪**：schema 9 新存檔、v5.3.299 舊存檔、缺新欄位舊檔、預留地區解鎖資料、損毀存檔均驗證；當前沒有可觸發的發電廠與淨水廠場景，避免透過測試 hook 把規劃事件帶入正式遊戲。醫療與負面狀態、戰鬥、移動、AI、射程、射線、地圖 reachability 回歸照基準完整執行。

```bash
node scripts/test-v5.3.302-world-events.js
node scripts/test-v5.3.193-save-system.js
node scripts/test-v5.3.271-district-exploration.js
```

- [ ] **交付 v5.3.302 完整 ZIP**：依共通發布程序完成完整稽核、SHA、解壓／保存後重驗；在 handoff 記明世界關聯已定義但後續場景仍屬規劃，不宣稱已實際可玩。

## 自我檢查紀錄

- 規格中的全部地區、廣播站／體育館、三階段淨水廠、已知／解鎖／實作三層、旅行語意、穩定入口 ID、事件順序、舊存檔、手機限制均對應任務 1～3。
- 逐版僅一個可獨立驗證範圍；每版前一個完整 ZIP 經保存後重取才成為下一版基準。正式發布的版本 metadata、SHA、交接測試是每版的共同必要步驟。
- `active:false` 的規劃事件只作契約定義，後續正式地圖版由使用者核准玩法後才改 active 並建立互動；資料關聯不等於玩家可玩的區域。
