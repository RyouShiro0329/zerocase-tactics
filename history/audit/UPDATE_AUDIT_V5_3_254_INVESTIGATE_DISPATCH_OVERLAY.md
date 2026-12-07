# ZeroCase v5.3.257 更新稽核

## 修正
- 修正戰鬥行動選單「調查」按鈕未被 modular-core-v4 分派，造成按下無反應。
- 調查／區域連接點 UI 圖層由 7 降為 3，角色單位維持 z-index 5，因此重疊時不再遮住人物。
- 保留未調查暗金、調查後灰色，以及調查相鄰格／互動同格的既有規則。

## 回歸測試
- `scripts/test-v5.3.257-investigate-dispatch-overlay.js`
