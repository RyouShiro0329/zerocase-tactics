# v5.3.130 Status System Audit

## Baseline
- v5.3.129 standalone ZIP is the only code baseline.
- Existing files are preserved; no existing JS module was deleted or replaced wholesale.

## Whitelist
- `js/core/game-runtime.js` — status hooks, restrictions, treatment item routing.
- `js/status/status-system-v1.js` — isolated status subsystem.
- `assets/status/*.png` — four status icons.
- `index.html` — bundled mirror of source modules only.
- version/audit/hash files.

## Rules implemented
- 🩸 Bleeding: 15% on damaging hits; -8 HP at round end; 5 rounds; re-trigger refreshes to 5; bandage clears.
- 🦴 Hand injury: ordinary 5%, firearm 15%, elite 25%, boss 35%; blocks weapon attacks; splint clears.
- 🦵 Foot injury: same rates; blocks movement; splint clears.
- ☣️ Infection: zombie faction only; current ordinary zombie rate 8%; 10-round countdown; no stacking/refresh; antibiotic clears; any normal combat exit clears infection only.
- Bleeding and limb injuries persist between battles until treated. All conditions and treatment counts are included in saves.

## UI
- Combat status panel is a dedicated block under the survivor loadout, not an overlay/absolute layer.
- Status button shows active conditions as individual clickable rows and displays detailed effect + remaining turns.
- Inventory dynamically adds bandage, splint and antibiotic treatment entries.

## Differential check
- Existing JS changed: `js/core/game-runtime.js` only.
- New JS: `js/status/status-system-v1.js` only.
- New assets: four status PNGs.
- No existing JS files deleted.
