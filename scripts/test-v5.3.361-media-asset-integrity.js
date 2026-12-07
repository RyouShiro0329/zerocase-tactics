const zcExternal=require('./test-utils/external-source');
'use strict';
const fs=require('fs'),path=require('path'),zlib=require('zlib');
const root=path.resolve(__dirname,'..'); let checked=0; const failures=[];
function fail(src,msg){failures.push(`${src}: ${msg}`)}
function png(buf,src){try{if(buf.length<24||buf.subarray(0,8).toString('hex')!=='89504e470d0a1a0a')throw Error('PNG signature/length invalid');let p=8,id=[];let iend=false;while(p+12<=buf.length){let n=buf.readUInt32BE(p),t=buf.subarray(p+4,p+8).toString('ascii');if(p+12+n>buf.length)throw Error('PNG chunk truncated');if(t==='IDAT')id.push(buf.subarray(p+8,p+8+n));p+=12+n;if(t==='IEND'){iend=true;break}}if(!iend||!id.length)throw Error('PNG IEND/IDAT missing');zlib.inflateSync(Buffer.concat(id));checked++}catch(e){fail(src,e.message)}}
function jpeg(buf,src){if(buf.length<4||buf[0]!==0xff||buf[1]!==0xd8||buf[buf.length-2]!==0xff||buf[buf.length-1]!==0xd9)fail(src,'JPEG SOI/EOI invalid');else checked++}
function wav(buf,src){if(buf.length<44||buf.toString('ascii',0,4)!=='RIFF'||buf.toString('ascii',8,12)!=='WAVE')fail(src,'WAV RIFF/WAVE invalid');else checked++}
function mp3(buf,src){if(buf.length<4) return fail(src,'MP3 too short');let ok=buf.toString('ascii',0,3)==='ID3'||(buf[0]===0xff&&(buf[1]&0xe0)===0xe0);if(!ok)fail(src,'MP3 header invalid');else checked++}
function check(buf,ext,src){ext=ext.toLowerCase();if(buf.length>=8&&buf.subarray(0,8).toString('hex')==='89504e470d0a1a0a')png(buf,src);else if(buf.length>=2&&buf[0]===0xff&&buf[1]===0xd8)jpeg(buf,src);else if(ext==='.wav')wav(buf,src);else if(ext==='.mp3')mp3(buf,src);else if(ext==='.png'||ext==='.jpg'||ext==='.jpeg')fail(src,'image payload is neither PNG nor JPEG');else if(ext==='.svg'){let s=buf.toString('utf8');if(!/<svg[\s>]/i.test(s)||!/<\/svg>/i.test(s))fail(src,'SVG root invalid');else checked++}}
function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){if(['backups','history','.git'].includes(e.name))continue;let p=path.join(d,e.name);if(e.isDirectory())walk(p);else if(/\.(png|jpe?g|svg|wav|mp3)$/i.test(e.name))check(fs.readFileSync(p),path.extname(p),path.relative(root,p))}}
walk(root);
for(const rel of ['js']){let base=path.join(root,rel);(function scan(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){let p=path.join(d,e.name);if(e.isDirectory())scan(p);else if(e.name.endsWith('.js')){const rel=path.relative(root,p).split(path.sep).join('/'),library=JSON.parse(fs.readFileSync(path.join(root,'build/standalone-modules.json'),'utf8')).thirdParty?.find(v=>v.path===rel);if(library){const hash=require('crypto').createHash('sha256').update(fs.readFileSync(p)).digest('hex');if(hash!==library.sha256)fail(rel,'第三方引擎SHA不符');continue;}let s=fs.readFileSync(p,'utf8'),re=/data:(image\/(?:png|jpeg|jpg)|audio\/(?:mpeg|mp3|wav));base64,([A-Za-z0-9+/=]+)/g,m,n=0;while((m=re.exec(s))){n++;let b;try{b=Buffer.from(m[2],'base64');if(!b.length)throw Error('empty base64')}catch(e){fail(`${path.relative(root,p)}#data${n}`,`base64 ${e.message}`);continue}let mime=m[1];check(b,mime.includes('png')?'.png':mime.includes('jpeg')||mime.includes('jpg')?'.jpg':mime.includes('wav')?'.wav':'.mp3',`${path.relative(root,p)}#data${n}`)}}}})(base)}
if(failures.length){console.error('FAIL media asset integrity/autodiscovery');for(const x of failures)console.error(' - '+x);process.exit(1)}
console.log(`PASS media asset integrity/autodiscovery: ${checked} physical/embedded media payloads validated; future matching files/data URIs are auto-enrolled`);

// v5.3.361: Existing animation/media sequences may be repaired 1:1, but must not silently lose entries.
// Minimums are the verified v5.3.360 baseline; future additions remain automatically accepted and validated above.
const runtimeText=fs.readFileSync(path.join(root,'js/core/game-runtime.js'),'utf8');
function segment(startToken,endToken){const a=runtimeText.indexOf(startToken);if(a<0)throw new Error('missing sequence '+startToken);const b=endToken?runtimeText.indexOf(endToken,a+startToken.length):runtimeText.length;if(b<0)throw new Error('missing sequence boundary '+endToken);return runtimeText.slice(a,b)}
function imageCount(text){return zcExternal.mediaReferences(text).filter(m=>/\.(?:png|jpe?g)$/.test(m.path)).length}
const sequenceMinimums=[
 ['PLAYER_PORTRAITS',segment('const PLAYER_PORTRAITS=','const ZERO_CASE_VFX_PNG='),2],
 ['ZERO_CASE_VFX_PNG',segment('const ZERO_CASE_VFX_PNG=','const ZERO_CASE_SHOTGUN_VFX_V2='),24],
 ['ZERO_CASE_SHOTGUN_VFX_V2',segment('const ZERO_CASE_SHOTGUN_VFX_V2=','const ZERO_CASE_PISTOL_VFX='),17],
 ['ZERO_CASE_PISTOL_VFX',segment('const ZERO_CASE_PISTOL_VFX=','function playClawFx('),24],
 ['playClawFx.frames',segment('function playClawFx(','function playHitSound('),6]
];
for(const [name,text,min] of sequenceMinimums){const got=imageCount(text);if(got<min)fail(name,`sequence entry count dropped below v5.3.360 baseline: ${got} < ${min}`)}
if(failures.length){console.error('FAIL media sequence count guard');for(const x of failures)console.error(' - '+x);process.exit(1)}
console.log('PASS media sequence count guard: existing v5.3.360 media/animation sequences did not lose entries');
