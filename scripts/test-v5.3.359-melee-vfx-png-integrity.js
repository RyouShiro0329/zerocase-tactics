const zcExternal=require('./test-utils/external-source');
'use strict';
const fs=require('fs'),assert=require('assert'),zlib=require('zlib');
const src=fs.readFileSync('js/core/game-runtime.js','utf8');
const start=src.indexOf('const ZERO_CASE_VFX_PNG='),end=src.indexOf('function zeroCaseSpriteElement',start);
assert(start>=0&&end>start,'VFX registry missing');
const block=src.slice(start,end);
function frames(key,nextKey){const a=block.indexOf('\"'+key+'\":['),b=nextKey?block.indexOf('],\"'+nextKey+'\"',a):block.indexOf(']};',a);assert(a>=0&&b>a,key+' frames missing');return zcExternal.mediaReferences(block.slice(a,b)).filter(m=>m.path.endsWith('.png')).map(m=>m.bytes);}
function validatePng(buf,label){assert(buf.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])),label+' bad PNG signature');let off=8,idat=[],iend=false;while(off+12<=buf.length){const len=buf.readUInt32BE(off),type=buf.toString('ascii',off+4,off+8),dataStart=off+8,dataEnd=dataStart+len,chunkEnd=dataEnd+4;assert(chunkEnd<=buf.length,label+' truncated '+type+' chunk');if(type==='IDAT')idat.push(buf.subarray(dataStart,dataEnd));if(type==='IEND'){iend=true;break;}off=chunkEnd;}assert(iend,label+' missing IEND');assert(idat.length,label+' missing IDAT');assert.doesNotThrow(()=>zlib.inflateSync(Buffer.concat(idat)),label+' broken IDAT stream');}
const blade=frames('blade','knuckle'),knuckle=frames('knuckle',null);assert.strictEqual(blade.length,6);assert.strictEqual(knuckle.length,6);blade.forEach((b,i)=>validatePng(b,'blade '+i));knuckle.forEach((b,i)=>validatePng(b,'knuckle '+i));
console.log('PASS v5.3.359 melee VFX PNG integrity: blade/knuckle 12 frames decodable');
