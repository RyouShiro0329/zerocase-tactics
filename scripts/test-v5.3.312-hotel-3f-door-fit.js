#!/usr/bin/env node
'use strict';
const fs=require('fs'),path=require('path'); const root=path.resolve(__dirname,'..');
const s=fs.readFileSync(path.join(root,'js/terrain/terrain-assets.js'),'utf8');
for(const x of ['top:50%;width:100%;height:100%','object-fit:contain!important','object-position:center center!important']) if(!s.includes(x)) throw new Error('current door fit missing: '+x);
if(/hotelDoorIcon\{[^}]*width:(?:80|82)%/.test(s)) throw new Error('stale v5.3.312 reduced door size revived');
console.log('v5.3.312 legacy door-fit regression compatible with current 100% contain rule');
