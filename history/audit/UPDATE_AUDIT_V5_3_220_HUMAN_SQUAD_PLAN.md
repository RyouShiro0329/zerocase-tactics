# v5.3.220 Human Squad Plan Audit

- Base: ZeroCase_v5.3.219.
- Canonical AI owner remains `js/combat/cinematic-camera.js`.
- Human enemies build one shared short-lived plan at the start of the enemy turn.
- Roles: one fireline anchor, at most one flanker, remaining ranged humans are support fire, melee humans are ambushers when gunners exist.
- Anchor/support gunners with a valid shot fire immediately.
- The single flanker may give up an existing shot only for a substantially better reachable firing angle; threshold is intentionally high to preserve attack pressure.
- Existing v5.3.218 melee corner ambush behavior remains intact.
- No changes to HP, damage, accuracy, weapon range, ammunition, infected AI, or save schema.
- Squad fields are transient runtime fields and are rebuilt each enemy turn.
