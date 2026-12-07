# v5.3.167 Inventory Detail Popup / Discard Audit

## Base
- v5.3.166 complete project.
- Scope is inventory UI and inventory item action routing only.

## Requested changes
1. Do not darken the inventory screen further when the item detail popup opens.
2. Add a `丟棄` button to the item detail popup.
3. Keep the existing `使用` action.
4. Discard one unit from the selected stack; when the stack reaches zero, return that inventory slot to an empty slot.
5. Keep item order/slot placement intact.

## Expected modified files
- `index.html`
- `js/inventory/inventory-grid.js`
- `js/core/modular-core-v4.js`
- `BUILD_VERSION_V5_3_167.txt`
- `UPDATE_AUDIT_V5_3_167_INVENTORY_DISCARD_POPUP.md`
- `SHA256SUMS_v5.3.167.txt`
- `SHA256SUMS_v5.3.167.txt.sha256`

## Actual runtime-content changes
- `index.html`: item-detail `丟棄` button, bundled inventory module update, bundled modal route, removal of the extra detail dimming layer, two-column detail actions.
- `js/inventory/inventory-grid.js`: discard action, stack decrement, empty-slot restoration, popup refresh/close, weapon ammo-pool synchronization.
- `js/core/modular-core-v4.js`: `discardSelectedItem` route entry.

## Regression scope
- Combat grid, combat responsive layout, combat status panel, turn/action banner, movement cells, exploration/investigation page, and equipment/settings UI were not intentionally modified.
- No files were deleted.
