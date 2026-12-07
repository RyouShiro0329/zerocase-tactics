# v5.3.280 CURRENT_HANDOFF version-source gate audit

Mother: `ZeroCase_v5.3.279.zip`.

The top-level `CURRENT_HANDOFF.md` completeness command incorrectly referenced v5.3.278 while the formal release and preflight sources referenced v5.3.279. The existing version gate accepted the project because it searched the whole handoff for one current SHA reference and scanned stale versions only inside the preflight section.

This release makes the gate parse the top-level completeness field independently. The command must contain both current-version SHA list names and no stale SHA version. A new regression test runs the real checker against a valid temporary project, then changes only that field to the previous version and requires a non-zero result naming the field.

Save schema remains 9. No gameplay, values, map, asset, event owner, inventory, combat, medical, status, or save-data behavior is changed.

## Scope and preservation

- Baseline: 653 files, 149 JavaScript files, 67 standalone modules.
- Release after SHA documents: 658 files, 150 JavaScript files, 67 standalone modules.
- Added: `BUILD_VERSION_V5_3_280.txt`, this audit, `scripts/test-v5.3.280-version-handoff-scopes.js`, and the two v5.3.280 SHA documents.
- Deleted: none. All 653 baseline files remain present.
- Existing runtime, manifest, standalone, and regression-test changes outside the gate and documentation are formal-version synchronization from 5.3.279 to 5.3.280 only.

## Release verification

The release gate requires JavaScript syntax checking, runtime-owner checking, standalone synchronization, release-mode version consistency, all 78 handoff regression tests, both SHA-256 checks, full ZIP extraction, and repetition of the same checks from the extracted project. Android `content://`, mobile layout and touch, audio, animation, and the complete real-device game flow remain untested because this environment has no Android device.
