# ZeroCase v5.3.295 更新稽核：存檔墨帶資產

- 基準：ZeroCase_v5.3.294
- 修改：以使用者提供 JPEG 替換存檔墨帶正式資產。
- 新增：assets/items/save-ribbon.jpg。
- 正式來源：js/inventory/item-assets-v2.js 的 ribbon 映射。
- standalone：scripts/build-standalone.js 從相同 PNG bytes 內嵌 data URI。
- 舊資產處理：正式 item asset source 與重建後 standalone 不再含舊 ribbon WebP data URI。
- 玩法、數值、存檔 schema：不變。
