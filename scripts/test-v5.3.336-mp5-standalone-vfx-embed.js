const zcExternal=require('./test-utils/external-source');
const fs=require('fs'),assert=require('assert');
const html=zcExternal.readFile('index.html','utf8');
const builder=zcExternal.readFile('scripts/build-standalone.js','utf8');
for(const rel of ['assets/vfx/mp5/mp5_projectile.png','assets/vfx/mp5/mp5_muzzle.png']){
  assert(builder.includes('build/external-assets.json')&&zcExternal.containsMedia(html,zcExternal.mediaBuffer(rel)),'standalone builder must own MP5 VFX embedding: '+rel);
  assert(html.includes("'"+rel+"'"),'standalone must not retain bare MP5 VFX runtime path: '+rel);
}
const mp5Start=html.indexOf('const ZERO_CASE_MP5_VFX=');
assert(mp5Start>=0,'standalone MP5 VFX mapping missing');
const mp5=html.slice(mp5Start,mp5Start+20000);
assert(zcExternal.mediaReferences(mp5).filter(m=>m.path.endsWith('.png')).length>=2,'both MP5 VFX PNG assets must be embedded as data URIs');
console.log('v5.3.359 MP5 standalone VFX embedding: PASS');
