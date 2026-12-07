const fs=require('fs');
function ok(v,m){if(!v)throw new Error(m)}
const unified=fs.readFileSync('js/inventory/unified-item-visuals.js','utf8');
const registry=fs.readFileSync('js/items/item-registry.js','utf8');
const rem=fs.readFileSync('js/weapons/remington-870-assets.js','utf8');
const legacy=fs.readFileSync('js/inventory/item-assets-v1-legacy.js','utf8');
ok(!unified.includes('SHELL_ICON'),'legacy SHELL_ICON still present');
ok(!unified.includes('ammoImage)||'),'unified visuals still prefer Remington ammoImage');
ok(unified.includes("ammoAsset('ammo_12_gauge')")&&unified.includes("ammoAsset('ammo_9x19')"),'unified ammo owner missing');
ok(registry.includes("ammoVisualKey:'ammo_9x19'")&&registry.includes("ammoVisualKey:'ammo_12_gauge'"),'registry ammo visual keys missing');
ok(!registry.includes("preferredWeaponAsset:'remington870.ammoImage'"),'shell still owned by Remington asset');
ok(registry.includes('ZERO_CASE_AMMO_VISUAL_ASSETS?.[def.ammoVisualKey]'),'registry does not resolve canonical ammo owner');
ok(rem.includes('ZERO_CASE_AMMO_VISUAL_ASSETS?.ammo_12_gauge'),'Remington renderer bridge not canonical');
ok(!legacy.includes('SHELL_ICON'),'legacy item assets contains shell icon owner');
console.log('v5.3.298 ammo visual owner OK');
