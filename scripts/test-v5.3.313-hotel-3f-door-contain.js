#!/usr/bin/env node
'use strict';
const fs=require('fs'),path=require('path');const root=path.resolve(__dirname,'..');
const s=fs.readFileSync(path.join(root,'js/terrain/terrain-assets.js'),'utf8');
for(const x of ['top:50%;width:100%;height:100%','object-fit:contain','object-position:center center','#combat .hotel-door-open .hotelDoorIcon{left:50%;top:50%;width:100%;height:100%;}']) if(!s.includes(x)) throw new Error('door contain missing: '+x);
if(/hotelDoorIcon\{[^}]*width:(?:80|82)%/.test(s)) throw new Error('stale reduced door size');
console.log('v5.3.314 hotel door contain OK');
