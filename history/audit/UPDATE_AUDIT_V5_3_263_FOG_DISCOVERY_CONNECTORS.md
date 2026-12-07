# ZeroCase v5.3.263 — 迷霧探索物件／隱藏出口顯示修正

## 問題
未探索迷霧中的調查物件與隱藏區域連接點可能先顯示標籤，破壞探索感。

## 修改
- `js/terrain/terrain-assets.js`：動態 connector UI 只有在該格已被發現（vision state 不為 `unseen`）後才建立。
- 調查物件：未探索時不顯示；首次看見後才顯示，之後在已探索區域保留已知資訊。
- 隱藏出口／隱藏 connector：未探索時不顯示 action label；玩家實際探索到該格後才顯示。
- 公開樓梯／一般公開 connector 的既有 visibility 規則不變。

## 回歸
新增 `scripts/test-v5.3.263-fog-hidden-discovery.js`。
