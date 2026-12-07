#!/usr/bin/env node
const zcExternal=require('./test-utils/external-source');
'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.resolve(__dirname,'..');
const assets={beretta92f:'assets/weapons/beretta-92f.jpg',mp5:'assets/weapons/mp5.jpg',fal:'assets/weapons/fal.jpg',sw500:'assets/weapons/sw-500.jpg',win_model70:'assets/weapons/winchester-model-70.jpg'};
const map=zcExternal.readFile(path.join(root,'js/weapons/weapon-visual-assets.js'),'utf8');
const item=zcExternal.readFile(path.join(root,'js/inventory/item-assets-v2.js'),'utf8');
const html=zcExternal.readFile(path.join(root,'index.html'),'utf8');
for(const [key,rel] of Object.entries(assets)){
  const bytes=zcExternal.readFile(path.join(root,rel)); assert(bytes[0]===0xff&&bytes[1]===0xd8,rel+' must be JPEG');
  assert(map.includes(key+":'"+rel+"'"),key+' mapping missing');
  const uri='data:image/jpeg;base64,'+bytes.toString('base64'); assert(zcExternal.containsMedia(html,bytes),key+' standalone bytes missing');
  assert(html.includes(rel),key+' external path leaked into standalone');
}
assert(item.includes("pistol:'assets/weapons/beretta-92f.jpg'"),'Beretta item visual not replaced');
console.log('v5.3.291 firearm visual assets: PASS');
