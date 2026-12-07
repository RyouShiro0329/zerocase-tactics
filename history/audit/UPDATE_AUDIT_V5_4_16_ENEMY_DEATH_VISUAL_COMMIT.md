# v5.4.16 更新稽核｜敵人死亡視覺延後提交與動態血條

- 功能修改：`js/core/game-runtime.js`、`js/combat/cinematic-camera.js`。
- 致死 HP 即時寫入；render 以 transient WeakSet 暫留死亡敵人圖標，因此血條可在命中時同步降至 0，而圖標直到浮字／cinematic settle 後才移除。
- 新增 `scripts/test-v5.4.16-enemy-death-visual-commit.js`。
- 不新增 save 欄位；save schema 維持 14。
- 封裝前：CURRENT_HANDOFF 接手必要 Node 命令 183/183 通過；JS 語法 272、runtime owner 5/53、standalone 81、版本一致性與完整 SHA 通過。
- Android `content://`、手機實際浮字／血條／死亡圖標節奏與完整遊戲流程：未測試。
