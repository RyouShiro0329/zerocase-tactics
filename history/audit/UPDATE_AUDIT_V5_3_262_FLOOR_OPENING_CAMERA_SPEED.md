# ZeroCase v5.3.262 — Floor Opening Camera / Speed

- Floor connector transitions continue through `openNode()`, so every newly entered floor runs `runRegionOpeningCamera()` once.
- Opening camera outbound glide changed from 1250 ms to 1450 ms.
- Return glide changed from 820 ms to 1000 ms.
- Player input remains locked until the opening camera finishes and recenters.
- Added regression test `scripts/test-v5.3.262-floor-opening-camera-speed.js`.
