# ZeroCase v5.3.261 — Region Opening Escape Camera

- Restored the opening camera sweep for authored/persistent region maps.
- On region entry, input is temporarily locked, camera starts centered on the player, travels to the nearest non-investigation region connector (or map escape when present), holds briefly, then returns and recenters on the player.
- Investigation connectors are never selected as the cinematic escape target.
- Camera failure is non-fatal and always releases player input.
- Regression: `scripts/test-v5.3.261-region-opening-escape-camera.js`.
