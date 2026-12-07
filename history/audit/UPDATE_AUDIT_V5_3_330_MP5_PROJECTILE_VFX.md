# ZeroCase v5.3.330 Update Audit — MP5 Projectile VFX

- Mother: ZeroCase_v5.3.329.zip / SHA-256 83ddcaa339503661509787645c2c6b872a6e8c8984f21e7448927670f5b5038d.
- Scope: MP5 visual projectile count only.
- Added dedicated `playMp5BurstFx()` so one burst creates exactly `shots` visible bullet elements and matching muzzle flashes at registry-owned burst cadence.
- Removed MP5 use of three overlapping full `playGunFx()` sequences in cinematic and fallback paths.
- Preserved damage, hit accounting, ammo consumption, SFX/casing cadence, LOS/range/high-ground/hand-injury and save schema.
- Added `scripts/test-v5.3.330-mp5-projectile-vfx.js`.
- Device/mobile visual timing remains untested in this environment.
