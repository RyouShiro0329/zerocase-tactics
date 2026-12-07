# ZeroCase v5.3.209 — Breacher Armor Audit

## Base
- `ZeroCase_v5.3.208.zip`

## Requested change
- Keep Breacher HP 200, melee range 2, damage 50–60, one action per enemy turn, and non-stacking next-turn AP -1 shock.
- Replace firearm-only flat reduction 10 with three hardening charges.
- Each charge reduces one positive incoming damage event by 25%, then is consumed.
- Display remaining charges as shield-shaped UI indicators.

## Scope
- `js/enemies/enemy-registry.js`: canonical armor profile.
- `js/core/game-runtime.js`: canonical incoming-damage consumption.
- `js/terrain/terrain-assets.js`: shield indicator rendering/style.
- Current-version metadata/tests/standalone/handoff/hash records.
- No enemy art, weapon, visibility, LOS, map, medical, inventory, or skill value changes.

## Compatibility
- Internal ID remains `experiment`; existing spawn pools and saves remain compatible.
- `armorCharges` already exists on enemy runtime objects and is initialized from the canonical profile.

## Pre-package verification
- Base v5.3.208 internal SHA list/checksum passed before editing.
- Base runtime owner check passed: 5 event scopes, 30 critical APIs.
- Base standalone `--check` passed: 56 modules.
- Base regression suite v5.3.190–v5.3.208 passed.
- Post-change JS syntax passed.
- Post-change runtime owner check passed: 5 event scopes, 30 critical APIs.
- Post-change standalone `--check` passed: 56 modules.
- Post-change regressions v5.3.190–v5.3.209 passed (suite was split after tool timeout; every test completed successfully).
- Diff against v5.3.208: 3 files added before SHA records, 0 deleted; functional changes limited to enemy armor/damage consumption/shield UI plus current metadata/tests/docs.
- Real Android `content://`, physical mobile layout/touch, audio/animation timing, and full real-device combat remain untested.
