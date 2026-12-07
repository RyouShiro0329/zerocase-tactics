#!/usr/bin/env node
const zcExternal=require('./test-utils/external-source');
'use strict';
const assert=require('assert'),crypto=require('crypto'),fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.resolve(__dirname,'..'),read=name=>fs.readFileSync(path.join(root,name),'utf8');
const asset=fs.readFileSync(path.join(root,'assets/audio/player/model70-casing.wav'));
assert.strictEqual(crypto.createHash('sha256').update(asset).digest('hex'),'a03d377323bfd1ad2f3d453ebcf78e016aa5b2588655e793a6687a38d559f4ab','正式彈殼聲須與使用者原始 WAV 一致');
assert.strictEqual(asset.toString('ascii',0,4),'RIFF');assert.strictEqual(asset.toString('ascii',8,12),'WAVE');
const source=read('js/audio/local-sfx-registry.js'),camera=read('js/combat/cinematic-camera.js'),runtime=read('js/core/game-runtime.js');
const created=[],started=[];
class FakeAudio{
  constructor(uri){this.uri=uri;this.listeners={};created.push(this);}
  addEventListener(type,callback){this.listeners[type]=callback;}
  play(){started.push(this.uri);return Promise.resolve();}
  end(){this.listeners.ended?.();}
}
const context={window:{},document:{addEventListener(){}},Audio:FakeAudio};context.window.window=context.window;
vm.createContext(context);vm.runInContext(source,context,{filename:'local-sfx-registry.js'});
const bolt=context.window.__LOCAL_SFX.oldHunterBolt,casing=context.window.__LOCAL_SFX.model70Casing;
assert.strictEqual(typeof casing,'string','彈殼聲須由既有 Local SFX owner 註冊');
assert(casing==='assets/audio/player/model70-casing.wav','standalone 須內嵌 WAV');
assert.deepStrictEqual(zcExternal.mediaBuffer(casing),asset,'內嵌音效與原檔位元組須一致');
context.window.playLocalSfx('oldHunterBolt',.9,()=>context.window.playLocalSfx('model70Casing',.85));
assert.strictEqual(started.length,1,'拉栓開始時不得提早播放彈殼聲');
assert.strictEqual(started[0],bolt);
created[0].end();assert.strictEqual(started.length,2,'拉栓結束後才播放彈殼聲');assert.strictEqual(started[1],casing);
context.window.playLocalSfx('oldHunterBolt',.9);assert.strictEqual(started.length,3);
created.at(-1).end();assert.strictEqual(started.length,3,'單純拉栓／填彈不得觸發彈殼聲');
assert(camera.includes("window.playLocalSfx?.('oldHunterBolt',.9,()=>window.playLocalSfx?.('model70Casing',.85))"),'正式 Model 70 射擊須在拉栓結束後接續彈殼聲');
assert(runtime.includes("window.playLocalSfx?.('oldHunterBolt',.9,()=>window.playLocalSfx?.('model70Casing',.85))"),'fallback 射擊須沿用相同順序');
assert(!camera.includes("playLocalSfx?.('oldHunterBolt',.95,()=>"),'老獵人不得誤用玩家彈殼聲');
console.log('v5.4.7 Model 70 彈殼聲素材與拉栓後播放順序：通過');
