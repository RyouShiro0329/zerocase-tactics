# ZeroCase v5.3.342 更新稽核｜FAL 彈殼聲與 175ms cadence

基準：ZeroCase_v5.3.341.zip。

功能修改：FAL `burstIntervalMs` 125 → 175；fallback／cinematic 每發加入一次既有金屬彈殼聲。彈殼 data URI 與既有 MP5 casing 完全相同，不新增音訊資產。FAL 三連發數量、傷害、命中率、射程、20 發彈匣、耗彈、VFX、LOS、高地與存檔不變。

新增回歸：`scripts/test-v5.3.342-fal-casing-cadence.js`。刪除檔案：0。Android content:// 實際音效與節奏：未測試。
