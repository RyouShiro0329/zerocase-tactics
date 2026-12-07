# ZeroCase v5.7.7 Update Audit — Bleeding / Concussion / Stack UI

- Parent: ZeroCase_v5.7.6.zip / Build 401 / SHA-256 948aff95c12642b305e5906be87f96c3758cdb5a7b8773e811ca114e10e9d8ef / 187246217 bytes.
- Bleeding uses 5 fixed turns and I–V stacks; each stack deals 8 HP per round. Re-trigger increments one stack up to V and refreshes to 5 turns.
- Bandage clears all bleeding turns/stacks and torso injury. Natural bleeding expiry also clears the associated torso injury.
- Head injury is a 3-round concussion; re-trigger refreshes to 3 rather than stacking. Expiry clears the head injury.
- Stack UI uses a shared Roman-numeral formatter; duration remains Arabic numerals.
- Ordinary incoming damage no longer has an independent 15% bleeding roll; torso injury is the body-injury bleeding source. Explicit special bleeding sources retain access to the same stack pipeline.
- Save schema 16 migrates v15 bleeding to stack I and existing head injury to 3 concussion turns.
- Android content://, real-device UI, and full gameplay remain NOT TESTED in this environment.

## Verification
- CURRENT_HANDOFF required commands: 197/197 PASS, 0 FAIL, 0 SKIP.
- Non-history JS syntax: 287/287 PASS.
- Runtime owner: 5 event scopes / 53 critical APIs PASS.
- Standalone: 82 modules synchronized PASS.
- Version consistency: v5.7.7 / Build 402 PASS.
- Existing-file diff: 68 modified; 4 previous current metadata files moved byte-identically into history; 9 added; substantive deletion 0.
- Android `content://`, touch layout, and full real-device gameplay: NOT TESTED.
