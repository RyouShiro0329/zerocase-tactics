#!/usr/bin/env node
const zcExternal=require('./test-utils/external-source');
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.resolve(__dirname,'..');
const entries={ammo_9x19:'assets/ammo/9x19mm.jpg',ammo_500_sw:'assets/ammo/500-sw-magnum.jpg',ammo_12_gauge:'assets/ammo/12-gauge.jpg',ammo_762x51_nato:'assets/ammo/7.62x51-nato.jpg',ammo_308_win:'assets/ammo/308-winchester.jpg'};
const context={window:{}};vm.createContext(context);vm.runInContext(zcExternal.readFile(path.join(root,'js/weapons/ammo-visual-assets.js'),'utf8'),context);
for(const [key,rel] of Object.entries(entries)){
  if(context.window.ZERO_CASE_AMMO_VISUAL_ASSETS?.[key]!==rel)throw new Error('mapping mismatch: '+key);
  const buf=zcExternal.readFile(path.join(root,rel));if(buf[0]!==0xff||buf[1]!==0xd8)throw new Error('not JPEG: '+rel);
  const uri='data:image/jpeg;base64,'+buf.toString('base64');const html=zcExternal.readFile(path.join(root,'index.html'),'utf8');
  if(!zcExternal.containsMedia(html,buf))throw new Error('standalone bytes missing: '+rel);if(!html.includes(rel))throw new Error('external path leaked into standalone: '+rel);
}
const item=zcExternal.readFile(path.join(root,'js/inventory/item-assets-v2.js'),'utf8');
if(!item.includes('ammo_9x19')||!item.includes('ammo_12_gauge'))throw new Error('item ammo mapping missing');
const rem=zcExternal.readFile(path.join(root,'js/weapons/remington-870-assets.js'),'utf8');
if(!(rem.includes("ammoImage: 'assets/ammo/12-gauge.jpg'")||rem.includes('ZERO_CASE_AMMO_VISUAL_ASSETS?.ammo_12_gauge')))throw new Error('Remington ammo mapping missing');
console.log('v5.3.298 ammunition visual assets OK');
