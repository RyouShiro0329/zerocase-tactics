# v5.3.132 Status UI Audit

## Baseline
- Baseline: supplied `zero_case_v5_3_131.zip`.
- The supplied v5.3.131 tree is treated as the only development baseline.
- No game re-generation, module consolidation, or unrelated file replacement was performed.

## Requested change
- The Status button must show all four official conditions even when the player currently has none.
- Each condition can be selected individually to view its details.
- Active conditions show their current state and remaining turns where applicable.

## UI behavior
- 🩸 流血 — always listed; active state shows remaining turns.
- 🖐️ 手部重傷 — always listed; active state shows currently affected; no automatic turn countdown.
- 🦵 腳部重傷 — always listed; active state shows currently affected; no automatic turn countdown.
- ☣️ 感染 — always listed; active state shows remaining turns.
- Selecting any condition shows trigger, effect, treatment, and whether it is currently active.
- The four existing PNG assets are reused unchanged.

## Files intentionally modified
- `js/status/status-system-v1.js` — status reference/detail UI and status metadata.
- `index.html` — synchronized bundled copy of the status module.
- `STANDALONE_RUNTIME_BUILD.md` — version/build note.
- `UPDATE_AUDIT_V5_3_132_STATUS_UI.md` — this audit.
- `SHA256SUMS_v5.3.132.txt`
- `SHA256SUMS_v5.3.132.txt.sha256`
- `SHA256_STANDALONE_INDEX_v5.3.132.txt`

No existing JS module was deleted, merged, or replaced outside the two explicitly listed status UI files.

## Validation
- `js/status/status-system-v1.js` passes `node --check`.
- The bundled status module in `index.html` was synchronized from the same source file.
- All four official status assets remain present and unchanged from v5.3.131.
- File-tree differential against v5.3.131: no files removed; no unrelated JS files changed.
