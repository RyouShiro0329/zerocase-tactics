# v5.3.275 update audit

Mother: ZeroCase_v5.3.274.zip

Scope:
- All discovered non-investigation connectors render as 「逃離」; destination/action text appears only after the player reaches the connector.
- Hidden connectors do not reveal themselves through unseen fog; once actually discovered they persist as 「？？？」.
- Add ZERO_CASE_MEMO persistent owner and safehouse memo UI for discovered blocked/hidden locations; resolved records remain marked.
- Hotel 1F locked basement route is the first hidden/memo-enabled connector.
- Hostile arrival cue is generic by enemy faction: zombie drag sounds, human footsteps, both when mixed.
- Safehouse 20-slot bag is rendered as a compact horizontal 10×2 strip using the same slot scale as storage; normal inventory UI is unchanged.
- Save schema 8 -> 9 for memoState.

Validation target:
- Baseline v5.3.274: 72/72 CURRENT_HANDOFF tests passed before modification.
- v5.3.275: 73 CURRENT_HANDOFF tests expected after adding the new regression.
- Runtime owners: 41 critical APIs.
- Standalone modules: 67.
- Pre/post file diff: base 627 files; working release 633 files including new SHA pair; 58 existing files changed, 6 added, 0 deleted.
