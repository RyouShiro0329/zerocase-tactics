# ZeroCase v5.7.5｜Old Hunter magazine / combat-log privacy / true damage / crosshair audit

- Parent: ZeroCase_v5.7.4.zip / Build 399 / SHA-256 f19fab17e0f7d99added52fb676414a59e63750078d5e11aa806388975976b93 / 187,107,374 bytes.
- Old Hunter Model 70 enemy magazine now uses the canonical 5-round capacity and a full reload fills all 5 rounds. Each shot consumes one round; reload begins only when empty. Player Model 70 reload rules are unchanged.
- Hidden enemy reload handling remains backend-only: the Old Hunter reload combat-log line is emitted only when the enemy slot is currently visible to the player. Hidden reload does not reveal identity or action.
- Model 70 armorPiercing metadata now reaches enemy-to-player damage as trueDamage. Current player has no armor layer; trueDamage bypasses existing guard/cover damage reduction. This release does not add armor HP, armor durability, mitigation state, save fields, or migration.
- Player white targeting crosshair keeps 1px thickness, overall reticle size, center gap and 2px center dot; only four arm lengths are shortened from 34% to 28%.
- Added direct regression: `node scripts/test-v5.7.5-oldhunter-magazine-privacy-true-damage.js`.
- Save schema remains 14.

## Validation
- Parent baseline before modification: 194/194 required handoff commands PASS, 0 FAIL / 0 SKIP; complete SHA, SHA-list checksum, version consistency, runtime owners 5/53 and standalone 82 PASS.
- Modified tree: 195/195 required handoff commands PASS, 0 FAIL / 0 SKIP; 285 non-history JavaScript syntax checks PASS; runtime owners 5/53, standalone 82 and version consistency PASS.
- Android content:// final crosshair appearance and live combat pacing: NOT TESTED in this environment; user device validation required.
