# ZeroCase v5.3.208 Update Audit — Breacher

Base: `ZeroCase_v5.3.207.zip`

## Requested change
- Replace `experiment` / 硬化實驗體 with 「破城者」 while preserving internal ID compatibility.
- HP 200; melee damage 50–60; melee reach 2; one normal AI action per enemy turn.
- Hardened tissue: firearm/shotgun damage is reduced by a flat 10 per resolved hit/attack; melee damage is unchanged.
- Concussive heavy strike: a damaging melee hit causes the player's next turn AP to be reduced by 1; repeated hits before that turn do not stack.
- Replace visual asset with the user-provided PNG and render the Breacher icon at full combat-cell size.

## Functional files
- `js/enemies/enemy-registry.js`
- `js/core/game-runtime.js`
- `js/combat/cinematic-camera.js`
- `js/terrain/terrain-assets.js`
- `assets/enemies/experiment/breacher.png`

## Compatibility
- `experiment` ID and spawn-pool positions are retained.
- No weapon, infected, predator, map, LOS, inventory, medical, skill, or save schema changes.
- `nextTurnApPenalty` is transient-compatible: old saves without it read as 0; combat start resets it to 0.

## Verification target
- SHA-256 list/checksum, JS syntax, runtime owner, standalone sync, v5.3.190–v5.3.208 regressions, final ZIP re-extract.
- Android `content://`, real mobile rendering/touch, audio/animation timing, and full real-device combat remain untested.

## Pre-package verification result
- All source/test JavaScript syntax checks passed.
- Runtime owner check passed: 5 event scopes, 30 critical APIs.
- Standalone `--check` passed: 56 synchronized modules.
- Regression suite v5.3.190 through v5.3.208 passed.
- Expected final count after SHA files: 342 files, 79 JavaScript files, 56 standalone modules; deletion count 0.
