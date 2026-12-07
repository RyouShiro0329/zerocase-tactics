# ZeroCase v5.3.337｜FN FAL 完整数值與測試配置

本版只針對 FAL 正式化與麥琪測試配置。

## 正式規格
- FN FAL 戰鬥步槍／7.62×51mm NATO。
- 20 發彈匣，整匣更換。
- 固定三連發；彈匣不足時射出剩餘 2／1 發。
- 每發獨立命中、獨立傷害。
- 每發 65±7，即 58～72 傷害。
- 射程 8 格；命中率 90%／88%／84%／82%／76%／64%／52%／42%。
- burst cadence 125ms。
- 背包 footprint 2×1 橫向。

## 正式素材
- 槍枝：`assets/weapons/fal.jpg`。
- 彈藥：`assets/ammo/7.62x51-nato.jpg`。
- standalone builder 既有武器／彈藥 JPEG 內嵌清單已涵蓋兩者；本版測試鎖定不可移除。

## 麥琪測試配置
- 新遊戲背包持有 FAL。
- 新遊戲開局直接裝備 FAL。
- FAL 槍內 20 發，備用 40 發。
- 不透過舊存檔 fallback 強制贈送 FAL，避免污染既有存檔。
