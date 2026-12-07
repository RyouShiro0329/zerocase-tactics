# ZeroCase v5.3.329 更新稽核

- 母版：ZeroCase_v5.3.328.zip
- 範圍：修正 MP5 三連發在目標已被前一發擊倒後，後續命中擲骰仍被計入「命中發數」但沒有傷害結算的紀錄不一致。
- 修改：`js/core/game-runtime.js`、`js/combat/cinematic-camera.js` 皆在增加 `hits` 前檢查目標仍存活；耗彈、三次射擊聲光、命中率、39–51/發、死亡與掉落流程不變。
- 新增回歸：`scripts/test-v5.3.329-mp5-hit-accounting.js`。
- 無存檔 schema 變更、無資產變更、無刪除既有檔案。
