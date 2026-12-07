# ZeroCase v5.3.287 更新稽核：安全屋快速轉移橫條

- 正式基準：ZeroCase_v5.3.286.zip
- 正式版本：ZeroCase_v5.3.287
- 範圍：安全屋物資管理的快速轉移觸控介面。

## 修改
- 背包物品格右上角小圓箭頭改為底部完整寬度「快速存入」。
- 儲物箱物品格改為底部完整寬度「快速領出」。
- 圖片區保留點擊開啟詳情；快速轉移橫條與詳情點擊區分離。
- 數量角標上移，避免與底部橫條重疊。
- 隨身醫療快速存入同步採用底部橫條。
- 雙格武器沿用既有 footprint，橫條自然跨完整雙格寬度。

## 未變更
- 背包 20 格、儲物箱 40 格、物品 footprint、數量、拖曳交換、自動整理、醫療效果、戰鬥、探索與 save schema 9 均未改動。
- `js/safehouse/safehouse-controller.js` 仍只負責安全屋顯示／互動；實際數量 owner 維持原模組。

## 驗證
- 新增 `scripts/test-v5.3.287-safehouse-quick-transfer-bars.js`。
- 發布前執行完整 CURRENT_HANDOFF 回歸、JS syntax、runtime owners、standalone sync、版本一致性、SHA-256 與保存後 ZIP 解壓重驗。
