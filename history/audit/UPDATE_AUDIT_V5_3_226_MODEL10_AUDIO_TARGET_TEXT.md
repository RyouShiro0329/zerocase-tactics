# ZeroCase v5.3.226 更新稽核

基準：ZeroCase_v5.3.225.zip

- 槍械目標選擇提示改為「選擇射程內的敵人進行攻擊」。
- 快槍手 Model 10 使用獨立左輪單發槍聲；快槍第二發同樣使用 Model 10 專用聲。
- Model 10 裝填使用獨立左輪機械／擊鎚音效，不再共用貝瑞塔換彈音效。
- 保存使用者提供的兩個 MP3 source asset，並透過既有 local SFX registry 內嵌至 standalone。
- 不修改武器數值、命中、AI 決策或存檔 schema。
- 因 standalone 新增 1 個正式音效模組（56→57），同步既有 manifest/count 回歸契約；因 Enemy Registry 版本為發布一致性契約，同步 runtime health 與既有測試的 current-version expectation，未改 Registry 玩法資料。
