# v5.3.260 — Zero-based camera center correction

## Root cause
The 15×15 terrain helpers expose `gridRC()` as zero-based coordinates (`0..14`), but the combat camera centering formula treated those coordinates as one-based and used `(c - 3)` / `(r - 3)`. This shifts the 5×5 viewport one cell up and left, leaving the player in visible row 4 / column 4 instead of row 3 / column 3.

## Fix
- Canonical camera controller now uses `(c - 2)` / `(r - 2)` for a five-cell viewport.
- Terrain and legacy runtime fallback centering use the same zero-based formula.
- Manual pan camera state conversion now remains zero-based.
- Terrain camera center clamp corrected to zero-based interior coordinates `2..12`.
- Added failing-first regression `test-v5.3.260-player-centered-zero-based-camera.js`.

## Expected behavior
Away from world edges, after each legal player move the player occupies the exact center cell of the visible 5×5 viewport (row 3, column 3). Near map edges the viewport clamps naturally.
