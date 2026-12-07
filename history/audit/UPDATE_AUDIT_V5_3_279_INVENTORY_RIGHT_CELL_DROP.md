# v5.3.279 Inventory right-cell drop anchor audit

Mother: `ZeroCase_v5.3.278.zip`.

Scope is limited to the reported inventory drag defect: a horizontal two-slot item dropped on the right cell of a row now normalizes that touched cell to the only legal two-slot anchor for the row before the existing move/exchange transaction runs. This applies to empty destinations and destinations occupied by one-slot items. Left-cell behavior and existing multi-item exchange logic remain unchanged.

Also corrects the authorized stale historical CURRENT_HANDOFF v5.3.261 regression reference from the nonexistent `test-v5.3.261-player-centered-viewport.js` to the existing `test-v5.3.261-player-centered-zero-based-camera.js`.

Save schema remains 9. No inventory capacity, item footprint, item counts, combat, exploration, safehouse storage, or map progression rules are changed. Android `content://` and physical touch drag behavior require device verification.
