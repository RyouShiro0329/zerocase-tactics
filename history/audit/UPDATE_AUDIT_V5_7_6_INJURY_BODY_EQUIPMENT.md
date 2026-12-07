# ZeroCase v5.7.6 Update Audit — Injury / Body Equipment

- Parent: ZeroCase_v5.7.5.zip / Build 400 / SHA-256 50a42761bea7792cf01f847a2e964f703f5e169e4a5af91bec178a586ee120dd / 187175821 bytes.
- Unified HP retained; no per-limb HP introduced.
- Injury locations expanded to hand, foot, torso, head. Hand/foot hard disables are replaced by +1 AP action-cost penalties; painkiller suppresses those penalties while active.
- Torso injury reinforces bleeding; head injury reduces player vision by 2 and player ranged accuracy by 15 percentage points. Enemy perception is unchanged.
- Body equipment UI/data uses head, torso, hands, feet. Weapons remain separate. No armor mitigation/durability system is implemented.
- Save schema 15 migrates old chest/legs equipment into torso/feet defaults and initializes torso/head injury fields.
- Android content://, real-device touch/layout, and full gameplay remain not tested in this environment.

## Verification
- CURRENT_HANDOFF required commands: 196/196 PASS, 0 FAIL, 0 SKIP.
- Non-history JS syntax: 286/286 PASS.
- Runtime owner: 5 event scopes / 53 critical APIs PASS.
- Standalone: 82 modules synchronized PASS.
- Version consistency: v5.7.6 / Build 401 PASS.
- Existing-file diff: 71 modified; 4 previous current metadata files moved byte-identically into history; 9 added; substantive deletion 0.
- Android `content://`, touch layout, and full real-device gameplay: NOT TESTED.
