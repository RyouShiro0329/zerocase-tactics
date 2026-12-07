# v5.3.131 Status UI Audit

## Baseline
- Baseline is the supplied v5.3.130 corrected ZIP.
- No re-generation of the game or module consolidation was performed.

## Changes only
- `js/terrain/terrain-assets.js`: replaced the compact combat status text with the four official status icons. Bleeding and infection show their remaining turns as small counters; hand/foot injuries use the icon alone.
- `js/status/status-system-v1.js`: fixed status-state access so it reads the existing game state; kept the status system isolated; removed the duplicate secondary combat status panel; status modal remains individually clickable for details.
- `index.html`: synchronized the bundled copies of those two source modules.
- Reused the four existing PNG assets without generating new artwork.

## Official icons
- `assets/status/bleeding.png`
- `assets/status/hand-injury.png`
- `assets/status/foot-injury.png`
- `assets/status/infection.png`

## Validation
- Modified JS source files pass `node --check`.
- Every inline JavaScript block in `index.html` passes `node --check`.
- All four status PNGs are RGBA and retain transparent pixels.
- Source file tree compared with the baseline: no files removed or merged; only the two intended JS modules plus generated audit/build metadata and the bundled `index.html` changed.
