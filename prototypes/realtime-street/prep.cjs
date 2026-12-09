// 從舊版遊戲取出：道具/武器資料、圖示（縮成 webp）、音效（轉成小 mp3）
const fs=require('fs'),path=require('path'),{execSync}=require('child_process');process.chdir(__dirname);
const T=process.env.ZT||path.resolve(__dirname,'../..')+'/', Z=process.env.ZZ||path.resolve(__dirname,'extra')+'/';
const window={};global.window=window;
for(const f of ['js/weapons/ammo-visual-assets.js','js/weapons/weapon-visual-assets.js','js/inventory/item-assets-v1-legacy.js','js/inventory/item-assets-v2.js','js/weapons/weapon-registry.js','js/items/item-registry.js'])new Function('window',fs.readFileSync(T+f,'utf8'))(window);
const R=window.ZERO_CASE_ITEM_REGISTRY,WR=window.ZERO_CASE_WEAPON_REGISTRY;
const IDS=['win_model70','pistol','mp5','fal','sw_model500','remington870','championKnuckles','fieldKnife','ammo308','ammo9','ammo762','ammo500','shell','med','bandage','painkiller','splint','antibiotic','cloth','gunpowder','metal_parts','chemicals','electronics','fuel'];
const EXTRA_ICON={remington870:'assets/weapons/remington-870.jpg',fieldKnife:''};
fs.mkdirSync('out/assets/icons',{recursive:true});fs.mkdirSync('out/assets/sfx',{recursive:true});
const items={};
for(const id of IDS){const d=R.get(id);let src=EXTRA_ICON[id]??R.iconSource(id,{itemAssets:window.ZERO_CASE_ITEM_ASSETS,weaponAssets:{}});
 let icon='';if(src&&fs.existsSync(T+src)){icon='assets/icons/'+id+'.webp';const w=(d.footprint?.width||1)*160;execSync(`convert "${T+src}" -resize ${w}x160 -quality 78 "out/${icon}"`);}
 const wpn=d.weaponId?WR.get(d.weaponId):null;
 items[id]={id,name:d.name,cat:d.category,w:d.footprint?.width||1,stack:d.maxStack||(d.category==='ammunition'?999:d.category==='material'?99:1),desc:d.description||'',use:d.useLabel||'',weaponId:d.weaponId||null,ammoLabel:wpn?.ammo?.label||'',icon};}
const S={
 m70_fire:T+'assets/audio/enemies/oldhunter/oldhunter_rifle_fire.mp3',m70_bolt:T+'assets/audio/enemies/oldhunter/oldhunter_bolt_load.mp3',casing:T+'assets/audio/player/model70-casing.wav',
 pistol_fire:T+'assets/extracted/audio/beretta-shot-sfx-001.mp3',pistol_reload:T+'assets/extracted/audio/beretta-reload-sfx-001.mp3',
 mp5_fire:T+'assets/audio/player/mp5/mp5-shot.mp3',mp5_reload:T+'assets/audio/player/mp5/mp5-reload.mp3',casing9:T+'assets/audio/player/mp5/9mm-casing.mp3',
 fal_fire:T+'assets/audio/player/fal-shot.mp3',fal_reload:T+'assets/audio/player/fal-reload.wav',
 m500_fire:T+'assets/audio/player/model500/shot.wav',m500_reload:T+'assets/audio/player/model500/reload.wav',
 sg_fire:T+'assets/extracted/audio/shotgun-sfx-001.mp3',sg_pump:T+'assets/extracted/audio/shotgun-sfx-002.mp3',sg_shell:Z+'sfx/sgshell.mp3',
 rev_fire:T+'assets/audio/enemies/quickdraw/model10_revolver_fire.mp3',
 fist:T+'assets/extracted/audio/melee-sfx-001.mp3',claw:T+'assets/extracted/audio/melee-sfx-002.mp3',knife:T+'assets/extracted/audio/melee-sfx-003.mp3',
 door_open:T+'assets/audio/door-open.mp3',door_close:T+'assets/audio/door-close.mp3',
 step:T+'assets/extracted/audio/local-sfx-registry-006.mp3',zstep:T+'assets/audio/enemies/zombies/footstep-v5.10.9.wav',
 pickup:T+'assets/extracted/audio/local-sfx-registry-008.mp3',zipper:T+'assets/extracted/audio/local-sfx-registry-005.mp3',rummage:T+'assets/extracted/audio/local-sfx-registry-003.mp3',
 equip:T+'assets/audio/ui/equipment-switch.wav',heal:T+'assets/audio/medical/heal-use.wav',pill:T+'assets/audio/medical/bottle-medicine-use.wav',click:T+'assets/extracted/audio/ui-click-sfx-001.wav',
 bite:T+'assets/audio/enemies/zombies/source/423010__ogsoundfx__monster-bite-on-armor-wav.wav',headshot:T+'assets/audio/enemies/zombies/source/470586__silverillusionist__headshot-2.wav',flesh:T+'assets/audio/enemies/zombies/source/641040__magnuswaker__gross-impact.wav',
 dryfire:Z+'sfx/dryfire.mp3',rain:Z+'sfx/rain_outdoor_loop.ogg',stairs:T+'assets/extracted/audio/local-sfx-registry-004.mp3'};
const sfx={};let tot=0;
for(const[k,src]of Object.entries(S)){const o='out/assets/sfx/'+k+'.mp3';if(!fs.existsSync(o))execSync(`ffmpeg -loglevel error -y -i "${src}" -ac 1 -ar 44100 -b:a ${k==='rain'?'64k':'96k'} "${o}"`);sfx[k]='assets/sfx/'+k+'.mp3';tot+=fs.statSync(o).size;}
fs.writeFileSync('src/gamedata.json',JSON.stringify({items,sfx}));
const isz=fs.readdirSync('out/assets/icons').reduce((a,f)=>a+fs.statSync('out/assets/icons/'+f).size,0);
console.log('items',Object.keys(items).length,'icons',(isz/1024|0)+'KB','sfx',Object.keys(sfx).length,(tot/1024|0)+'KB',Object.values(items).filter(i=>!i.icon).map(i=>i.id));
