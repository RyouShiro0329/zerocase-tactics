# ZeroCase v5.3.327 MP5 Audio Audit

- Base: ZeroCase_v5.3.326.zip
- Scope: MP5 audio only; no firearm balance, inventory footprint, save schema, combat rules, or other weapon SFX changes.
- Added user-supplied SMG shot and HK MP5 reload sources under `assets/audio/player/mp5/`.
- Derived `9mm-casing.mp3` solely from the existing embedded Beretta shot source, using the isolated late metallic transient with high-pass/fades; Beretta source remains unchanged.
- Added `js/audio/mp5-sfx.js` as MP5 audio owner. Burst overlays one shot per projectile at the existing 95ms cadence and schedules three low-volume casing drops after firing. MP5 combat/inventory reload uses the supplied reload SFX.
- Standalone manifest includes the new module; embedded audio keeps standalone/content:// behavior independent of external asset fetches.
- Required regression: `node scripts/test-v5.3.327-mp5-audio.js` plus all CURRENT_HANDOFF commands.
