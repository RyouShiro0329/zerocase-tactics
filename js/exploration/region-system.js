/* ZeroCase v5.12.1 — region progress owner, playable three-floor hotel and preserved test scene. */
(function(){'use strict';
const VERSION='5.12.1';
const TEST_NODE=Object.freeze({id:'terrain_test',name:'空白測試場',type:'test',player:821,rows:40,cols:40,connectors:[],doors:[],enemies:[],mapRevision:450});
const THEMES=Object.freeze({test:{id:'test',name:'空白測試場',entry:'terrain_test',nodes:{terrain_test:TEST_NODE}}});
function hotelObjectGeometry(o,cols=20){
 const front=new Set(['nightstand','wardrobe','desk','chair','sofa','table','cabinet','counter','cart','toilet','sink','fridge','shelf','luggage']);
 const angle=o.direction!==undefined?(o.direction-(front.has(o.kind)?180:0)+360)%360:Number(o.rotation)||0;
 const points=[];if(o.direction===undefined){const swap=angle===90||angle===270;for(let y=0;y<(swap?o.w:o.h);y++)for(let x=0;x<(swap?o.h:o.w);x++)points.push({x,y});}
 else{const axis=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]][angle/45],across=[-axis[1],axis[0]];for(let j=0;j<o.h;j++)for(let i=0;i<o.w;i++)points.push({x:i*axis[0]+j*across[0],y:i*axis[1]+j*across[1]});}
 const minX=Math.min(...points.map(p=>p.x)),minY=Math.min(...points.map(p=>p.y)),rows=new Map(),footprint=[];
 for(const p of points){const x=p.x-minX,y=p.y-minY;if(!rows.has(y))rows.set(y,[]);rows.get(y).push(x);}for(const [y,xs]of [...rows].sort((a,b)=>a[0]-b[0]))for(let x=Math.min(...xs);x<=Math.max(...xs);x++)footprint.push({x,y});
 const cells=footprint.map(p=>({x:o.x+p.x,y:o.y+p.y})),w=Math.max(...footprint.map(p=>p.x))+1,h=Math.max(...footprint.map(p=>p.y))+1;
 const upright=o.direction!==undefined&&!['blood','body','rubble','document','ammo','medical','shower','stairs','spawn','enemy','investigation','trigger','note'].includes(o.kind);
 let turn=((angle+90)%180+180)%180-90,r=turn*Math.PI/180,sin=Math.sin(r),cos=Math.max(.15,Math.cos(r)),a=cos,b=sin,c=-sin*.1,d=1;
 if(o.h>o.w){a=1;b=sin*.1;c=-sin;d=cos;}else if(o.h===o.w&&o.h>1){c=-sin;d=cos;}
 const visual=o.direction!==undefined?(upright?{w,h,rotation:0}:{w:o.w,h:o.h,rotation:angle}):o.visualRotation!==undefined?{w:o.w,h:o.h,rotation:o.visualRotation}:o.visualFacing==='front'?{w,h,rotation:0}:{w:o.w,h:o.h,rotation:angle};
 return {cells,slots:cells.map(p=>(p.y-1)*cols+p.x),w,h,angle,upright,visual,projection:{a,b,c,d}};
}
function hotelObjectSlots(o,cols){return hotelObjectGeometry(o,cols).slots;}
const WORLD_THEMES=Object.freeze({
 emergency_broadcast:{id:'emergency_broadcast',name:'緊急廣播站',worldSlot:1,implemented:false},
 sterilization_base:{id:'sterilization_base',name:'滅菌部隊基地',worldSlot:9,implemented:false},
 sterilization_camp:{id:'sterilization_camp',name:'滅菌部隊營地',worldSlot:20,implemented:false},
 hotel:{id:'hotel',name:'旅館',worldSlot:22,implemented:false},
 stadium_shelter:{id:'stadium_shelter',name:'體育館避難中心',worldSlot:33,implemented:false},
 district:{id:'district',name:'街區',worldSlot:36,implemented:false},
 abandoned_school:{id:'abandoned_school',name:'廢棄學校',worldSlot:38,implemented:false},
 fire_station:{id:'fire_station',name:'消防局',worldSlot:42,implemented:false},
 shopping_mall:{id:'shopping_mall',name:'購物中心',worldSlot:44,implemented:false},
 hospital:{id:'hospital',name:'醫院',worldSlot:49,implemented:false},
 farm:{id:'farm',name:'農場',worldSlot:52,implemented:false},
 police_station:{id:'police_station',name:'警察局',worldSlot:56,implemented:false},
 weapon_shop:{id:'weapon_shop',name:'武器店',worldSlot:57,implemented:false},
 water_treatment:{id:'water_treatment',name:'淨水廠',worldSlot:69,implemented:false},
 port:{id:'port',name:'港口',worldSlot:72,implemented:false},
 power_plant:{id:'power_plant',name:'火力發電廠',worldSlot:88,implemented:false},
 underground_lab:{id:'underground_lab',name:'地下研究所',implemented:false}
});
const WORLD_LANDMARKS=Object.freeze({safehouse:Object.freeze({id:'safehouse',name:'安全屋',worldSlot:55,action:'openSafehouse'})});
function ensure(){const S=window.S;if(!S)return null;
 if(!S.regionState||typeof S.regionState!=='object')S.regionState={activeTheme:'',activeNode:'',nodes:{},layoutVersion:450,unlockedThemes:{test:true}};
 if(!S.regionState.nodes||typeof S.regionState.nodes!=='object')S.regionState.nodes={};
 if(!S.regionState.unlockedThemes||typeof S.regionState.unlockedThemes!=='object')S.regionState.unlockedThemes={};
 return S.regionState;
}
function hotelFloor(id){return (window.ZERO_CASE_HOTEL_LAYOUT?.floors||[]).find(f=>f.id===id)||null;}
function hotelSlot(x,y,cols){return (Number(y)-1)*cols+Number(x);}
function hotelDef(f){if(!f)return null;return {id:f.id,name:f.name,type:'hotel',floor:Number(f.id.slice(-2,-1))||Number(f.id.match(/([123])f$/)?.[1])||0,rows:f.rows,cols:f.cols,player:0,connectors:[],enemies:[],doors:f.objects.filter(o=>o.kind==='door'&&!o.locked).map(o=>({slot:hotelSlot(o.x,o.y,f.cols),label:o.name,id:o.id})),mapRevision:452};}
function nodeDef(id){return id==='terrain_test'?TEST_NODE:hotelDef(hotelFloor(id));}
function buildHotelMap(f){
 const walls=new Set(),cover=new Set(),windows=new Set(),connectors=[];const cols=f.cols,rows=f.rows;let player=0,escape=0;
 f.tiles.forEach((t,i)=>{if(t==='wall'||t==='window'||t==='void')walls.add(i+1);if(t==='window')windows.add(i+1);});
 for(const o of f.objects){
   const g=hotelObjectGeometry(o,cols);if(g.cells.some(p=>p.x<1||p.y<1||p.x>cols||p.y>rows))throw new Error('旅館物件越界：'+o.id);
   const anchor=hotelSlot(o.x,o.y,cols),i=o.interaction||{};
   if(o.kind==='spawn'){if(o.name.includes('麥琪'))player=anchor;else if(!player)player=anchor;continue;}
   if(o.kind==='enemy')continue;
   if(o.kind==='exit'){connectors.push({id:o.id,slot:anchor,kind:o.variant==='streetExit'?'streetExit':'hotelExit',label:o.name});escape=0;continue;}
   if(o.kind==='stairs'){
     const to=String(o.targetFloor||''),entry=hotelSlot(o.arrivalX,o.arrivalY,cols);
     if(!hotelFloor(to)||!Number.isInteger(entry)||entry<1||entry>rows*cols)throw new Error('旅館樓梯目標不完整：'+o.id);
     connectors.push({id:o.id,slot:anchor,kind:'stairs',label:o.name,to,entry,anchor});continue;
   }
   if(o.kind==='door'){
     if(o.locked){walls.add(anchor);if(i.enabled&&i.text)connectors.push({id:i.id||o.id,slot:anchor,kind:'investigation',label:o.name,text:i.text,rewards:[],locked:false,hidden:false,anchor});}
     else if(o.state!=='open')walls.add(anchor);
     continue;
   }
   if(o.blocksLOS)for(const slot of g.slots)walls.add(slot);
   if(o.blocksMove)for(const slot of g.slots)cover.add(slot);
   if(i.enabled&&i.id&&i.text){const reward=(i.rewards||[]).find(x=>x.kind==='beretta92f_loaded');connectors.push({id:i.id,slot:anchor,anchor,kind:'investigation',label:o.name,title:o.name,text:i.text,rewards:(i.rewards||[]).filter(x=>x.kind!=='beretta92f_loaded'),reward:reward?{kind:'beretta92f_loaded',reserveAmmo:Number(reward.reserveAmmo||0)}:undefined});}
 }
 // Ground walls and furniture are distinct. Doors are openable even if the blueprint marks a doorway wall.
 if(!player)throw new Error('旅館樓層沒有起點：'+f.id);
 if(walls.has(player)||cover.has(player))throw new Error('旅館起點受到阻擋：'+f.id);
 return {type:'hotel',hotelFloorId:f.id,hotelPainted:true,rows,cols,mapRevision:452,player,escape,environment:'normal',groundFires:[],walls,cover,windows,brokenWindows:new Set(),connectors,buildings:new Set(),vehicles:new Set(),barriers:new Set(),pathA:null,pathB:null};
}
function serializeMap(map){return {hotelFloorId:map.hotelFloorId||'',hotelPainted:!!map.hotelPainted,groundFires:(map.groundFires||[]).map(f=>Object.assign({},f)),type:map.type,environment:map.environment==='polluted'?'polluted':'normal',rows:Number(map.rows||15),cols:Number(map.cols||15),player:map.player,escape:map.escape,mapRevision:Number(map.mapRevision||0),walls:[...(map.walls||[])],cover:[...(map.cover||[])],brokenWindows:[...(map.brokenWindows||[])],connectors:(map.connectors||[]).map(x=>Object.assign({},x))};}
function hydrateMap(raw){const floor=hotelFloor(raw.hotelFloorId),windows=new Set();if(floor&&raw.hotelPainted)floor.tiles.forEach((t,i)=>{if(t==='window')windows.add(i+1);});const brokenWindows=new Set((Array.isArray(raw.brokenWindows)?raw.brokenWindows:[]).filter(n=>Number.isInteger(n)&&windows.has(n)));return {hotelFloorId:raw.hotelFloorId||'',hotelPainted:!!raw.hotelPainted,groundFires:(raw.groundFires||[]).map(f=>Object.assign({},f,{bornRound:Math.max(0,Number(window.SW?.round||1)-1),lastTickRound:Math.max(0,Number(window.SW?.round||1)-1)})),type:raw.type||'building',environment:raw.environment==='polluted'?'polluted':'normal',rows:Number(raw.rows||15),cols:Number(raw.cols||15),player:Number(raw.player)||198,escape:Number(raw.escape)||0,mapRevision:Number(raw.mapRevision||0),walls:new Set(raw.walls||[]),cover:new Set(raw.cover||[]),windows,brokenWindows,connectors:(raw.connectors||[]).map(x=>Object.assign({},x)),pathA:null,pathB:null};}
// A window remains movement-blocking even after glass breaks; ballistic and vision owners treat this geometry separately.
function shatterWindowsOnShot(from,to,map=window.S?.combatMap){
 if(!map||map!==window.S?.combatMap||!map.hotelPainted||!map.windows?.size)return 0;
 const cols=Number(map.cols),rows=Number(map.rows),a=Number(from),b=Number(to);
 if(!Number.isInteger(a)||!Number.isInteger(b)||a<1||b<1||a>cols*rows||b>cols*rows||a===b)return 0;
 const ax=(a-1)%cols,ay=Math.floor((a-1)/cols),bx=(b-1)%cols,by=Math.floor((b-1)/cols),steps=Math.max(Math.abs(bx-ax),Math.abs(by-ay));
 if(!map.brokenWindows)map.brokenWindows=new Set();let changed=0;
 for(let i=1;i<steps;i++){
   const x=Math.round(ax+(bx-ax)*i/steps),y=Math.round(ay+(by-ay)*i/steps),slot=y*cols+x+1;
   if(map.windows.has(slot)&&!map.brokenWindows.has(slot)){map.brokenWindows.add(slot);changed++;}
 }
 if(changed){snapshotCurrent();window.ZERO_CASE_PHASER_TERRAIN?.sync?.();window.clog?.('<span class="warn">槍聲震碎了 '+changed+' 扇窗戶的玻璃。</span>');}
 return changed;
}
function legalRespawnSlots(map,entry,count){const occupied=new Set(),out=[];for(let s=1;s<=Number(map.rows||15)*Number(map.cols||15);s++){if(map.walls.has(s)||map.cover.has(s)||(map.connectors||[]).some(c=>Number(c.slot)===s))continue;const cols=Number(map.cols||15),a={r:Math.ceil(s/cols),c:(s-1)%cols+1},b={r:Math.ceil(entry/cols),c:(entry-1)%cols+1};if(Math.abs(a.r-b.r)+Math.abs(a.c-b.c)<=3)continue;out.push(s);}for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out.slice(0,count);}
function snapshotCurrent(){const S=window.S,st=ensure();if(!S||!st?.activeNode||!nodeDef(st.activeNode)||!['test','hotel'].includes(S.combatMap?.type))return;const rec=st.nodes[st.activeNode]||(st.nodes[st.activeNode]={});rec.map=serializeMap(S.combatMap);rec.enemies=(S.enemies||[]).map(e=>({key:e.type||e.id||e.enemyType||'',hp:Number(e.hp)||0,maxHp:Number(e.maxHp)||0,slot:Number(e.slot)||0,faction:e.faction||'',...window.ZERO_CASE_ENEMY_REGISTRY?.snapshotRaider?.(e)}));rec.investigated=rec.investigated||{};rec.visited=true;}
function prepareNode(id,entryOverride){const S=window.S,st=ensure(),def=nodeDef(id);if(!S||!st||!def)return null;
 const rec=st.nodes[id]||(st.nodes[id]={});
 const f=hotelFloor(id),previous=f?rec.map?.type==='hotel'&&rec.map.hotelFloorId===id&&rec.map.rows===f.rows&&rec.map.cols===f.cols:rec.map?.type==='test'&&rec.map.rows===40&&rec.map.cols===40;
 const map=previous?hydrateMap(rec.map):f?buildHotelMap(f):window.ZERO_CASE_TERRAIN.generateMap('test');
 const entry=Number(entryOverride);if(Number.isInteger(entry)&&entry>=1&&entry<=map.rows*map.cols&&!map.walls.has(entry)&&!map.cover.has(entry))map.player=entry;
 const originalEnemies=previous?(rec.enemies||[]):(f?.objects||[]).filter(o=>o.kind==='enemy').map(o=>({key:o.enemyId||'infected',slot:hotelSlot(o.x,o.y,f.cols),hp:null}));
 const enemies=originalEnemies.map(old=>{const e=window.makeEnemy?.(old.key,old.slot);if(!e)return null;window.ZERO_CASE_ENEMY_REGISTRY?.restoreRaider?.(e,old);if(old.hp!==null&&old.hp!==undefined)e.hp=Math.max(0,Number(old.hp)||0);return e;}).filter(Boolean);
 st.activeTheme=f?(f.theme||'hotel'):'test';st.activeNode=id;rec.visited=true;rec.map=serializeMap(map);
 return {map,enemies,def};
}
function activateTestMap(map){const st=ensure();if(!st||map?.type!=='test'||map.rows!==40||map.cols!==40)return false;st.activeTheme='test';st.activeNode='terrain_test';if(!st.nodes.terrain_test)st.nodes.terrain_test={};return true;}
function enter(themeId='test'){return themeId==='district'?openNode('district_street'):themeId==='hotel'?openNode('hotel_3f'):themeId==='test'?openNode('terrain_test'):false;}
function arrivalCue(def,enemies){if(!Array.isArray(enemies))return '';const alive=enemies.filter(e=>Number(e?.hp)>0);if(!alive.length)return '';const hasZombie=alive.some(e=>String(e?.faction||'').toLowerCase()==='zombie'),hasHuman=alive.some(e=>String(e?.faction||'').toLowerCase()==='human');const z='附近傳來斷斷續續的拖行聲，黑暗裡似乎有東西在移動。',h='附近傳來斷斷續續的腳步聲，黑暗裡似乎有人在移動。';return hasZombie&&hasHuman?z+' '+h:hasHuman?h:z;}
function showMapTransition(label,done){let o=document.getElementById('zeroCaseMapTransition');if(!o){o=document.createElement('div');o.id='zeroCaseMapTransition';o.innerHTML='<div class="zcMapTransitionInner"><div class="zcMapTransitionKicker">ZeroCase</div><div class="zcMapTransitionTitle"></div></div>';document.body.appendChild(o);}const t=o.querySelector('.zcMapTransitionTitle');if(t)t.textContent=String(label||'移動中');o.classList.add('is-active');setTimeout(()=>{try{done&&done();}finally{setTimeout(()=>o.classList.remove('is-active'),360);}},420);}
function openingCameraTarget(map,player){
 const escape=Number(map?.escape||0);if(escape>0)return escape;
 const connectors=(map?.connectors||[]).filter(c=>c.kind!=='investigation'&&!c.hidden&&Number(c.slot)>0);if(!connectors.length)return 0;
 const origin=window.gridRC?.(Number(player));if(!origin)return Number(connectors[0].slot)||0;
 connectors.sort((a,b)=>{const A=window.gridRC?.(Number(a.slot)),B=window.gridRC?.(Number(b.slot));const da=A?Math.abs(A.r-origin.r)+Math.abs(A.c-origin.c):999,db=B?Math.abs(B.r-origin.r)+Math.abs(B.c-origin.c):999;return da-db;});
 return Number(connectors[0].slot)||0;
}
function runRegionOpeningCamera(map,player){
 const target=openingCameraTarget(map,player);if(!target||target===Number(player))return Promise.resolve(false);
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 return (async()=>{try{
   await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
   window.ZERO_CASE_CAMERA?.recenterPlayer?.();await wait(260);
   if(window.__zeroCaseTravelCamera)await window.__zeroCaseTravelCamera(player,target,1450);await wait(520);
   if(window.__zeroCaseTravelCamera)await window.__zeroCaseTravelCamera(target,player,1000);
   window.ZERO_CASE_CAMERA?.recenterPlayer?.();return true;
 }catch(err){console.error('[ZeroCase region opening camera]',err);window.ZERO_CASE_CAMERA?.recenterPlayer?.();return false;}})();
}
function openNode(id,entry,options={}){const S=window.S,st=ensure();if(!S||!st||!nodeDef(id))return false;const continuing=!!S.combat||options.continueTurn===true;if(S.combatMap)snapshotCurrent();const prepared=prepareNode(id,entry);if(!prepared)return false;S.combatMap=prepared.map;S.playerSlot=prepared.map.player;S.enemies=prepared.enemies;for(const boss of S.enemies.slice())window.ZERO_CASE_ENEMY_REGISTRY?.reinforce?.(S,boss);S.enemy=S.enemies[0]||null;S.combatLoot=[];S.combat=true;if(!continuing)window.ZERO_CASE_PLAYER_ACTIONS?.beginCombat?.(S);if(S.hp<=0){window.handlePlayerDeath?.();return false;}if(window.SW){window.SW.playerSlot=S.playerSlot;window.SW.turnOwner='player';window.SW.busy=true;if(!continuing){window.SW.round=1;for(const fire of S.combatMap.groundFires||[]){fire.bornRound=0;fire.lastTickRound=0;}}window.SW.moveMode=false;}window.ZERO_CASE_VISIBILITY?.reset?.(S.combatMap);const log=document.getElementById('combatLog');if(log)log.innerHTML='';const cue=arrivalCue(prepared.def,S.enemies);if(cue)window.clog?.('<span class="danger">'+cue+'</span>');window.setCombatVisible?.(true);window.renderCombat?.();runRegionOpeningCamera(S.combatMap,S.playerSlot).finally(()=>{if(window.SW&&S.combat&&window.SW.turnOwner==='player')window.SW.busy=false;window.ZERO_CASE_CAMERA?.recenterPlayer?.();window.renderCombat?.();});return true;}
function connectorAt(slot){const map=window.S?.combatMap;return map?.connectors?.find(c=>Number(c.slot)===Number(slot))||null;}

function doorAt(slot){const def=nodeDef(ensure()?.activeNode);return (def?.doors||[]).find(d=>Number(d.slot)===Number(slot))||null;}
function adjacentDoor(slot){const a=window.gridRC?window.gridRC(Number(slot)):null;if(!a)return null;return (nodeDef(ensure()?.activeNode)?.doors||[]).find(d=>{const b=window.gridRC(Number(d.slot));return b&&Math.abs(a.r-b.r)+Math.abs(a.c-b.c)===1;})||null;}
function doorIsOpen(door){return !!door&&!!window.S?.combatMap&&!window.S.combatMap.walls.has(Number(door.slot));}
function toggleDoor(door){const S=window.S,st=ensure();if(!door||!S?.combatMap||!st?.activeNode)return false;const slot=Number(door.slot),open=doorIsOpen(door);if(open){if(Number(S.playerSlot)===slot||(S.enemies||[]).some(e=>Number(e.hp)>0&&Number(e.slot)===slot)){window.clog?.('<span class="warn">門口有人，現在無法關門。</span>');return true;}S.combatMap.walls.add(slot);window.playDoorSfx?.('close',.78);window.clog?.('<span class="ok">你關上了 '+String(door.label||'客房門')+'。</span>');}else{S.combatMap.walls.delete(slot);window.playDoorSfx?.('open',.78);window.clog?.('<span class="ok">你打開了 '+String(door.label||'客房門')+'。</span>');}snapshotCurrent();window.ZERO_CASE_VISIBILITY?.snapshot?.(S,S.combatMap);const grid=document.getElementById('grid');if(grid)grid.__zeroCaseMapRef=null;window.renderCombat?.();return true;}
function playRegionFloorTransitionSound(toId){const st=ensure(),from=nodeDef(st?.activeNode),to=nodeDef(toId);if(from?.floor==null||to?.floor==null||Number(from.floor)===Number(to.floor))return false;try{if(window.playLocalSfx&&window.__LOCAL_SFX?.stairsUp){window.playLocalSfx('stairsUp',1);return true;}}catch(e){}return false;}
function investigateConnector(c){const S=window.S,st=ensure();if(!c||!S||!st?.activeNode)return false;const rec=st.nodes[st.activeNode]||(st.nodes[st.activeNode]={});rec.investigatedConnectors=rec.investigatedConnectors||{};rec.investigatedConnectors[String(c.slot)]=true;const title=String(c.investigationTitle||'無法通過的地點'),text=String(c.investigationText||c.memoText||'這裡目前無法通過，現場似乎留有能判斷原因的線索。');window.ZERO_CASE_MEMO?.discoverConnector?.(c,nodeDef(st.activeNode)?.name,S);window.clog?.('<span class="warn">調查：</span>'+text);if(typeof window.showZeroCaseNarrative==='function')window.showZeroCaseNarrative({kicker:'ZeroCase / INVESTIGATION',title,body:[text],buttonLabel:'收起結果'});window.renderCombat?.();return true;}
function investigationRecordKey(c){const list=window.S?.combatMap?.connectors||[],slot=Number(c?.slot||0),same=list.filter(x=>Number(x.slot)===slot&&x.kind==='investigation'),index=Math.max(0,same.indexOf(c));return String(c?.id||c?.investigationId||(index?slot+'#'+(index+1):slot));}
function investigationComplete(c,rec){const key=String(c?.id||c?.investigationId||c?.slot);if(!rec?.investigated?.[key])return false;const claims=rec.investigationClaims?.[key]||{};return investigationRewardEntries(c,window.S,claims).every(e=>!!claims[e.key]);}
function investigationRewardIcon(itemId){return window.ZERO_CASE_ITEM_REGISTRY?.iconSource?.(itemId,{itemAssets:window.ZERO_CASE_ITEM_ASSETS,weaponAssets:window.ZERO_CASE_ASSETS})||'';}
function investigationRewardEntries(c,S,claims={}){
 const r=c?.reward,items=window.ZERO_CASE_ITEM_REGISTRY,out=[];
 if(c?.materialSource){const source=window.ZERO_CASE_MATERIAL_SOURCES?.get?.(c.materialSource);for(const [id,count] of Object.entries(source?.yield||{})){const def=items?.get?.(id);out.push({key:'material:'+id,itemId:id,name:def?.name||id,count:Number(count)||0,desc:def?.description||'',kind:'material'});}}
 for(const reward of c?.rewards||[]){const id=String(reward.kind||''),count=Math.max(0,Number(reward.quantity)||0),def=items?.get?.(id);if(!def||!count)continue;out.push({key:'json:'+id,itemId:id,name:def.name||id,count,desc:def.description||'',kind:'item'});}
 if(!r)return out.filter(x=>x.count>0&&x.name);
 if(r.kind==='beretta92f_loaded'){
   const pistol=items?.get?.('pistol'),already=!!claims['beretta-loaded-ammo']||(items?.count?.(S,'pistol')>0&&!claims['beretta92f']);
   if(already)out.push({key:'beretta-loaded-ammo',itemId:'ammo9',name:'9×19mm 彈藥',count:15,desc:'從已持有的貝瑞塔 92F 彈匣取出的彈藥。',kind:'item'});
   else out.push({key:'beretta92f',itemId:'pistol',name:pistol?.name||'貝瑞塔 92F',count:1,desc:'彈匣已裝滿 15 發。',kind:'beretta-loaded'});
   const extra=Math.max(0,Number(r.reserveAmmo||0));if(extra)out.push({key:'beretta-reserve',itemId:'ammo9',name:'9×19mm 彈藥',count:extra,desc:'調查點留下的備用手槍彈。',kind:'item'});
 }else if(r.kind==='weapon_loaded'){
   const def=items?.get?.(r.itemId),weapon=window.ZERO_CASE_WEAPON_REGISTRY?.get?.(r.weaponId);out.push({key:'weapon:'+r.itemId,itemId:String(r.itemId||''),name:def?.name||weapon?.name||String(r.itemId||''),count:1,desc:'彈匣已裝填 '+Math.max(0,Number(r.loaded)||0)+' 發。',kind:'weapon-loaded',weaponId:String(r.weaponId||''),loaded:Math.max(0,Number(r.loaded)||0)});
 }else if(r.kind==='key_equipment_carry'){
   const def=window.ZERO_CASE_SAFEHOUSE_UPGRADE_REGISTRY?.get?.(r.id);out.push({key:'key-equipment:'+r.id,itemId:'',name:def?.name||String(r.id||''),count:1,desc:'關鍵設備；拾取後需帶回安全屋。',kind:'key-equipment',equipmentId:String(r.id||'')});
 }
 return out.filter(x=>x.count>0&&x.name);
}
function claimInvestigationRewardEntry(entry,S){
 const items=window.ZERO_CASE_ITEM_REGISTRY;if(!entry||!S)return {ok:false,reason:'invalid'};
 if(entry.kind==='material'||entry.kind==='item'){
   if(entry.itemId&&window.ZERO_CASE_INVENTORY_SLOTS&&!window.ZERO_CASE_INVENTORY_SLOTS.canAccept(S,entry.itemId))return {ok:false,reason:'full'};
   const added=items?.add?.(S,entry.itemId,entry.count)||0;return {ok:added>0,reason:added>0?'':'unavailable',label:entry.name+(entry.count>1?' × '+added:'')};
 }
 if(entry.kind==='beretta-loaded'){
   if(items?.count?.(S,'pistol')>0)return {ok:false,reason:'owned'};
   if(window.ZERO_CASE_INVENTORY_SLOTS&&!window.ZERO_CASE_INVENTORY_SLOTS.canAccept(S,'pistol'))return {ok:false,reason:'full'};
   if((items?.add?.(S,'pistol',1)||0)<=0)return {ok:false,reason:'unavailable'};
   S.weaponAmmo=S.weaponAmmo&&typeof S.weaponAmmo==='object'?S.weaponAmmo:{};const p=S.weaponAmmo.pistol&&typeof S.weaponAmmo.pistol==='object'?S.weaponAmmo.pistol:(S.weaponAmmo.pistol={ammo:0,reserve:0,spareMagazines:0,magCapacity:15});p.magCapacity=15;p.ammo=15;return {ok:true,label:'貝瑞塔 92F（彈匣 15 發）'};
 }
 if(entry.kind==='weapon-loaded'){
   if(items?.count?.(S,entry.itemId)>0)return {ok:false,reason:'owned'};
   if(window.ZERO_CASE_INVENTORY_SLOTS&&!window.ZERO_CASE_INVENTORY_SLOTS.canAccept(S,entry.itemId))return {ok:false,reason:'full'};
   const weapon=window.ZERO_CASE_WEAPON_REGISTRY?.get?.(entry.weaponId);if(!weapon||(items?.add?.(S,entry.itemId,1)||0)<=0)return {ok:false,reason:'unavailable'};
   S.weaponAmmo=S.weaponAmmo&&typeof S.weaponAmmo==='object'?S.weaponAmmo:{};const key=weapon.ammo.key,base=window.ZERO_CASE_WEAPON_REGISTRY.ammoPoolDefault(key)||{ammo:0,reserve:0,spareMagazines:0,magCapacity:weapon.ammo.capacity};const pool=S.weaponAmmo[key]&&typeof S.weaponAmmo[key]==='object'?S.weaponAmmo[key]:(S.weaponAmmo[key]=Object.assign({},base));pool.magCapacity=Number(weapon.ammo.capacity)||0;pool.ammo=Math.min(pool.magCapacity,entry.loaded);return {ok:true,label:weapon.name+'（彈匣 '+pool.ammo+' 發）'};
 }
 if(entry.kind==='key-equipment'){
   const ok=window.ZERO_CASE_SAFEHOUSE_STATE?.carryKeyEquipment?.(entry.equipmentId,S);return {ok:!!ok,reason:ok?'':'unavailable',label:entry.name+'（攜帶中）'};
 }
 return {ok:false,reason:'unsupported'};
}
function ensureInvestigationLootStyle(){if(!document?.createElement||!document?.head?.appendChild)return false;if(document.getElementById('zeroCaseInvestigationLootStyle'))return true;const st=document.createElement('style');st.id='zeroCaseInvestigationLootStyle';st.textContent='.zcInvestigationLoot{background:radial-gradient(circle at 50% 42%,rgba(28,29,25,.34),rgba(0,0,0,.97) 62%);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}.zcInvestigationLoot .encounterCard{max-width:600px;text-align:left;background:linear-gradient(145deg,#171816,#070807);color:#ddd8ce}.zcInvestigationLoot .encounterTitle{text-align:center;font-size:clamp(30px,9vw,44px);letter-spacing:4px}.zcInvestigationLootText{color:#c8c3b8;font-size:14px;line-height:1.8;margin:0 0 16px}.zcInvestigationLootList{display:grid;gap:9px;max-height:42dvh;overflow:auto}.zcInvestigationLootRow{display:grid;grid-template-columns:58px minmax(0,1fr) 86px;align-items:center;gap:10px;border:1px solid #4e5149;background:#111410;padding:9px}.zcInvestigationLootIcon{width:54px;height:54px;display:grid;place-items:center;background:#090a09;border:1px solid #353932}.zcInvestigationLootIcon img{max-width:92%;max-height:92%;object-fit:contain}.zcInvestigationLootName{font-weight:700;color:#e1dccf}.zcInvestigationLootDesc{font-size:12px;color:#9e9b91;line-height:1.45;margin-top:3px}.zcInvestigationLootRow button{min-height:42px;border:1px solid #777469;border-radius:7px;background:#24251f;color:#eee7d8;font-weight:800;letter-spacing:1px;cursor:pointer}.zcInvestigationLootRow button:active{transform:translateY(1px)}.zcInvestigationLootRow button:disabled{background:#151612;color:#77776f;border-color:#41423b;cursor:default;opacity:.72}.zcInvestigationLootStatus{min-height:20px;color:#c9b879;font-size:12px;margin-top:10px}.zcInvestigationLoot .encounterActions{margin-top:14px}@media(max-width:430px){.zcInvestigationLoot .encounterCard{width:calc(100% - 20px);padding:18px 14px}.zcInvestigationLootRow{grid-template-columns:50px minmax(0,1fr) 72px}.zcInvestigationLootIcon{width:46px;height:46px}}';document.head.appendChild(st);return true;}
function showInvestigationLoot(c,title,text,entries,claims,onComplete){
 if(!ensureInvestigationLootStyle())return false;let overlay=document.getElementById('zeroCaseInvestigationLootOverlay');if(!overlay){overlay=document.createElement('div');overlay.id='zeroCaseInvestigationLootOverlay';overlay.className='encounterOverlay zcInvestigationLoot';overlay.setAttribute('aria-hidden','true');document.body.appendChild(overlay);}
 const esc=v=>String(v??'').replace(/[&<>\"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[ch]));
 const render=()=>{const pending=entries.filter(e=>!claims[e.key]);const rows=entries.map((e,i)=>{const got=!!claims[e.key],src=e.itemId?investigationRewardIcon(e.itemId):'';return '<div class="zcInvestigationLootRow" data-investigation-loot-row="'+i+'"><div class="zcInvestigationLootIcon">'+(src?'<img src="'+src+'" alt="">':'◆')+'</div><div><div class="zcInvestigationLootName">'+esc(e.name)+(e.count>1?' × '+e.count:'')+'</div><div class="zcInvestigationLootDesc">'+esc(e.desc||'')+'</div></div><button type="button" data-investigation-loot="'+i+'" '+(got?'disabled':'')+'>'+(got?'已拾取':'拾取')+'</button></div>';}).join('');overlay.innerHTML='<div class="encounterCard" role="dialog" aria-modal="true"><div class="encounterKicker">ZeroCase / INVESTIGATION</div><h1 class="encounterTitle">'+esc(title)+'</h1><p class="zcInvestigationLootText">'+esc(text)+'</p><div class="zcInvestigationLootList">'+rows+'</div><div class="zcInvestigationLootStatus">'+(pending.length?'還有 '+pending.length+' 項物品可以拾取。':'物品已全部拾取。')+'</div><div class="encounterActions"><button type="button" class="encounterEnterBtn" data-investigation-close="1">'+(pending.length?'稍後再拿':'收起結果')+'</button></div></div>';};
 render();overlay.style.display='flex';overlay.setAttribute('aria-hidden','false');
 if(!overlay.__zcInvestigationBound){overlay.__zcInvestigationBound=true;overlay.addEventListener('click',ev=>{const btn=ev.target?.closest?.('[data-investigation-loot],[data-investigation-close]');if(!btn)return;ev.preventDefault();ev.stopPropagation();if(btn.hasAttribute('data-investigation-close')){overlay.style.display='none';overlay.setAttribute('aria-hidden','true');return;}const i=Number(btn.dataset.investigationLoot),entry=overlay.__zcEntries?.[i];if(!entry||overlay.__zcClaims?.[entry.key])return;const result=claimInvestigationRewardEntry(entry,window.S);if(!result.ok){const status=overlay.querySelector('.zcInvestigationLootStatus');if(status)status.textContent=result.reason==='full'?'背包已滿，請先整理出空格。':result.reason==='owned'?'這項物品已經持有。':'這項物品目前無法拾取。';return;}overlay.__zcClaims[entry.key]=true;try{if(window.playLocalSfx)window.playLocalSfx('itemPickup',1);}catch(e){}window.clog?.('<span class="ok">拾取：'+result.label+'。</span>');overlay.__zcOnComplete?.();window.renderCombat?.();btn.disabled=true;btn.textContent='已拾取';const pending=overlay.__zcEntries.filter(e=>!overlay.__zcClaims[e.key]);const status=overlay.querySelector('.zcInvestigationLootStatus');if(status)status.textContent=pending.length?'還有 '+pending.length+' 項物品可以拾取。':'物品已全部拾取。';const close=overlay.querySelector('[data-investigation-close]');if(close)close.textContent=pending.length?'稍後再拿':'收起結果';});}
 overlay.__zcEntries=entries;overlay.__zcClaims=claims;overlay.__zcOnComplete=onComplete;overlay.__zcRender=render;
}
function useConnector(c){const S=window.S;if(!c||!S)return false;if(c.kind!=='investigation'&&c.kind!=='safehouseEscape'&&c.to&&!nodeDef(c.to))return false;if(c.kind==='hotelExit'&&hotelFloor('district_street')){snapshotCurrent();S.combatLoot=[];playRegionFloorTransitionSound('district_street');const sf=hotelFloor('district_street'),sp=sf.objects.find(o=>o.kind==='spawn');showMapTransition('街區',()=>{openNode('district_street',sp?hotelSlot(sp.x,sp.y,sf.cols):undefined);window.clog?.('<span class="ok">麥琪推開旅館大門。外面是被遺棄的街區，遠處有槍聲和燃燒的車。</span>');});return true;}if(c.kind==='hotelExit'||c.kind==='streetExit'){snapshotCurrent();window.clog?.('<span class="ok">'+(c.kind==='streetExit'?'麥琪穿過十字路口，躲進巷子裡的安全屋。後面的區域尚待接入。':'麥琪終於走出旅館。街區路線尚待接入，現在先到現有安全屋整理物資。')+'</span>');const st=ensure();S.combat=false;S.combatMap=null;S.enemies=[];S.enemy=null;if(st)st.activeNode='';window.ZERO_CASE_SAFEHOUSE?.discoverFromStreetEscape?.();window.setCombatVisible?.(false);window.ZERO_CASE_SAFEHOUSE?.open?.();return true;}if(c.kind==='safehouseEscape'){snapshotCurrent();const st=ensure();window.clog?.('<span class="ok">你衝進巷內的舊倉庫，反鎖鐵門，暫時甩開了街上的感染者。</span>');window.ZERO_CASE_SAFEHOUSE?.discoverFromStreetEscape?.();S.combat=false;S.combatMap=null;S.enemies=[];S.enemy=null;if(st)st.activeNode='';window.setCombatVisible?.(false);window.ZERO_CASE_SAFEHOUSE?.open?.();return true;}if(c.locked&&!S.flags?.[c.key]){const st=ensure(),rec=st?.nodes?.[st.activeNode],done=!!rec?.investigatedConnectors?.[String(c.slot)];if(!done){window.clog?.('<span class="warn">先調查這個地點。</span>');return true;}window.clog?.('<span class="warn">這裡目前仍然無法開啟。</span>');return true;}if(c.memoId)window.ZERO_CASE_MEMO?.resolve?.(c.memoId,S);if(c.kind==='investigation'){try{if(window.playLocalSfx)window.playLocalSfx('investigateRummage',.82)}catch(e){}const st=ensure(),rec=st?.nodes?.[st.activeNode]||(st&&st.activeNode?(st.nodes[st.activeNode]={}):null),key=investigationRecordKey(c),title=String(c.title||c.label||'調查結果'),text=String(c.text||'你仔細檢查了一遍，沒有發現更多線索。');rec.investigationClaims=rec.investigationClaims||{};const claims=rec.investigationClaims[key]||(rec.investigationClaims[key]={});const entries=investigationRewardEntries(c,S,claims);const physical=entries.length>0;const first=!rec?.investigated?.[key];if(first&&c.reward?.kind==='world_theme_unlock'){const r=c.reward,theme=String(r.theme||''),changed=!!theme&&window.ZERO_CASE_WORLD_STATE?.unlockTheme?.(theme);if(changed){const line=String(r.message||('已確認 '+theme+' 的位置'));window.clog?.('<span class="ok">'+line+'。</span>');}}const finish=()=>{if(entries.every(e=>claims[e.key])){rec.investigated=rec.investigated||{};rec.investigated[key]=true;}};window.clog?.('<span class="warn">調查：</span>'+text);if(physical){finish();showInvestigationLoot(c,title,text,entries,claims,finish);}else{if(rec){rec.investigated=rec.investigated||{};rec.investigated[key]=true;}if(typeof window.showZeroCaseNarrative==='function')window.showZeroCaseNarrative({kicker:'ZeroCase / INVESTIGATION',title,body:[text],buttonLabel:'收起結果'});}window.renderCombat?.();return true;}snapshotCurrent();S.combatLoot=[];if(!c.to){const st=ensure();S.combat=false;S.combatMap=null;S.enemies=[];S.enemy=null;if(st)st.activeNode='';window.setCombatVisible?.(false);window.render?.();return true;}const target=nodeDef(c.to);playRegionFloorTransitionSound(c.to);showMapTransition(target?.name||c.label||'移動中',()=>openNode(c.to,c.entry));return true;}
function themes(){const list=[{id:'test',name:'空白測試場',entry:'terrain_test',implemented:true}];if(hotelFloor('hotel_3f'))list.push({id:'hotel',name:'廢棄旅館',entry:'hotel_3f',implemented:true});return list;}
function worldThemes(){return Object.values(WORLD_THEMES).map(t=>Object.assign({},t,t.id==='hotel'?{implemented:!!hotelFloor('hotel_3f')}:{}));}
function worldLandmarks(){return Object.values(WORLD_LANDMARKS).map(t=>Object.assign({},t));}
function isKnown(id){ensure();return window.ZERO_CASE_WORLD_STATE?.isKnown?.(id)??!!window.S?.regionState?.unlockedThemes?.[id];}
function isUnlocked(id){ensure();return window.ZERO_CASE_WORLD_STATE?.isUnlocked?.(id)??!!window.S?.regionState?.unlockedThemes?.[id];}
function unlock(id){const st=ensure();if(!st||!WORLD_THEMES[id])return false;if(window.ZERO_CASE_WORLD_STATE?.unlockTheme)return window.ZERO_CASE_WORLD_STATE.unlockTheme(id);st.unlockedThemes[id]=true;return true;}
window.ZERO_CASE_REGIONS=Object.freeze({version:VERSION,themes,worldThemes,worldLandmarks,isKnown,isUnlocked,unlock,ensure,activateTestMap,enter,openNode,snapshotCurrent,connectorAt,doorAt,adjacentDoor,doorIsOpen,toggleDoor,investigateConnector,useConnector,nodeDef,hotelObjectGeometry,shatterWindowsOnShot,investigationComplete,investigationRewardEntries,claimInvestigationRewardEntry});
})();
