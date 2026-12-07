
window.ZERO_CASE_TERRAIN_ASSETS=Object.freeze({});
(function(){
'use strict';
const DEFAULT_ROWS=40,DEFAULT_COLS=40,RANDOM_ROWS=40,RANDOM_COLS=40,VIEW_ROWS=5,VIEW_COLS=5;
let generationRows=DEFAULT_ROWS,generationCols=DEFAULT_COLS;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const dims=map=>({rows:Math.max(1,Number(map?.rows||map?.boardRows||generationRows||DEFAULT_ROWS)),cols:Math.max(1,Number(map?.cols||map?.boardCols||generationCols||DEFAULT_COLS))});
const rc=s=>{const {cols}=dims(window.S?.combatMap);return {r:Math.floor((Number(s)-1)/cols),c:(Number(s)-1)%cols}};
const slot=(r,c)=>{const {rows,cols}=dims(window.S?.combatMap);return r>=0&&r<rows&&c>=0&&c<cols?r*cols+c+1:null};
const total=map=>{const d=dims(map);return d.rows*d.cols};
const man=(a,b)=>{const A=rc(a),B=rc(b);return Math.abs(A.r-B.r)+Math.abs(A.c-B.c)};
const neighbors=s=>{const p=rc(s),o=[];for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){const n=slot(p.r+dr,p.c+dc);if(n)o.push(n)}return o};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function combatLocationLabel(){
 if(S?.combatMap?.type==='test')return '空白測試場';
 const st=S?.regionState,themeId=String(st?.activeTheme||''),nodeId=String(st?.activeNode||'');
 const nodeName=String(window.ZERO_CASE_REGIONS?.nodeDef?.(nodeId)?.name||'');
 const themeName=String(window.ZERO_CASE_REGIONS?.worldThemes?.().find?.(x=>x.id===themeId)?.name||'');
 if(nodeName){if(themeName&&nodeName.startsWith(themeName)&&nodeName.length>themeName.length)return themeName+'・'+nodeName.slice(themeName.length);return nodeName;}
 if(S?.combatMap?.baseName){const zone=window.ZERO_CASE_BASE?.zoneAt?.(S.combatMap,S.playerSlot);return String(S.combatMap.baseName)+(zone?'・'+String(zone):'');}
 return '遭遇';
}
window.ZERO_CASE_COMBAT_LOCATION_LABEL=combatLocationLabel;
function path(map,start,goal,extraBlocked=new Set()){
 const blocked=new Set([...map.walls,...map.cover,...extraBlocked]);
 const q=[start],prev=new Map([[start,null]]);let i=0;
 while(i<q.length){const cur=q[i++];if(cur===goal)break;for(const n of neighbors(cur)){if(blocked.has(n)||prev.has(n))continue;prev.set(n,cur);q.push(n)}}
 if(!prev.has(goal))return null;const out=[];for(let x=goal;x!==null;x=prev.get(x))out.push(x);return out.reverse();
}
function reachable(map,start){const q=[start],seen=new Set([start]);for(let i=0;i<q.length;i++)for(const n of neighbors(q[i]))if(!map.walls.has(n)&&!map.cover.has(n)&&!seen.has(n)){seen.add(n);q.push(n)}return seen}
function twoRoutes(map,start,goal){const a=path(map,start,goal);if(!a)return null;const b=path(map,start,goal,new Set(a.slice(1,-1)));if(!b)return null;return {a,b}}
const LABEL={test:'空白測試場'};
function generateMap(requestedType,options){
 const opts=options&&typeof options==='object'?options:{};
 generationRows=40;generationCols=40;
 return {type:'test',rows:40,cols:40,mapRevision:450,player:821,escape:1600,
 environment:opts.environment==='polluted'?'polluted':'normal',
 walls:new Set(),cover:new Set(),buildings:new Set(),vehicles:new Set(),barriers:new Set(),
 connectors:[],pathA:null,pathB:null};
}
function enemySlots(map,count){
 const cols=dims(map).cols,rc=s=>({r:Math.floor((s-1)/cols),c:(s-1)%cols}),man=(a,b)=>{const A=rc(a),B=rc(b);return Math.abs(A.r-B.r)+Math.abs(A.c-B.c)};
 const p=rc(map.player),all=[];
 for(let s=1;s<=total(map);s++){
   if(s===map.player||s===map.escape||map.walls.has(s)||map.cover.has(s))continue;
   const d=man(s,map.player);if(d>=5&&d<=9)all.push(s);
 }
 shuffle(all);const chosen=[],zones=new Set();
 const zone=s=>{const q=rc(s);const vr=q.r<p.r?'N':q.r>p.r?'S':'M',hc=q.c<p.c?'W':q.c>p.c?'E':'M';return vr+hc};
 // 第一輪：不同方向優先，且至少相距 3 格。
 for(const s of all){
   if(chosen.length>=count)break;
   if(chosen.some(x=>man(x,s)<3))continue;
   const z=zone(s);if(zones.has(z))continue;
   chosen.push(s);zones.add(z);
 }
 // 第二輪：若方向不夠，仍保持盡量分散。
 for(const s of all){
   if(chosen.length>=count)break;
   if(chosen.includes(s))continue;
   if(chosen.some(x=>man(x,s)<3))continue;
   chosen.push(s);
 }
 // 第三輪：為了保證 5~10 數量，在不得已時最低間距放寬到 2 格。
 for(const s of all){
   if(chosen.length>=count)break;
   if(chosen.includes(s))continue;
   if(chosen.some(x=>man(x,s)<2))continue;
   chosen.push(s);
 }
 return chosen.slice(0,count);
}
function lineClear(a,b){if(!window.S?.combatMap)return true;if(S.combatMap.baseTiles)return window.ZERO_CASE_BASE.lineClear(S.combatMap,Number(a),Number(b));const A=rc(a),B=rc(b),dr=B.r-A.r,dc=B.c-A.c,steps=Math.max(Math.abs(dr),Math.abs(dc));for(let i=1;i<steps;i++){const r=Math.round(A.r+dr*i/steps),c=Math.round(A.c+dc*i/steps),s=slot(r,c);if(S.combatMap.walls.has(s)&&!S.combatMap.windows?.has?.(s))return false}return true}
function weaponRange(weapon){const def=window.ZERO_CASE_WEAPON_REGISTRY.resolve?.(weapon);return Number(def?.combat?.playerRange||window.ZERO_CASE_WEAPON_REGISTRY.range(weapon)||9)}
function canThrow(from,to){
 const map=window.S?.combatMap;if(!map)return false;const {rows,cols}=dims(map),limit=rows*cols;
 const a=Number(from),b=Number(to);if(!Number.isInteger(a)||!Number.isInteger(b)||a<1||b<1||a>limit||b>limit)return false;
 const has=(set,n)=>set?.has?.(n)||Array.isArray(set)&&set.includes(n);
 // 使用正式地形資料：低障礙可跨，基地牆與室內關門不可因高地／barriers標籤而穿越。
 const blocked=(x,y)=>{if(x<0||y<0||x>=cols||y>=rows)return true;const n=y*cols+x+1,tile=map.baseTiles?.get?.(n);
  if(tile&&['wall','command','armory','fuel','bunker'].includes(tile.key))return true;
  if(has(map.buildings,n))return true;
  if(!has(map.walls,n))return false;
  if(map.hotelPainted)return true;
  return !has(map.barriers,n)&&!has(map.vehicles,n);
 };
 let x=(a-1)%cols,y=Math.floor((a-1)/cols);const tx=(b-1)%cols,ty=Math.floor((b-1)/cols),dx=tx-x,dy=ty-y,sx=Math.sign(dx),sy=Math.sign(dy),stepX=dx?1/Math.abs(dx):Infinity,stepY=dy?1/Math.abs(dy):Infinity;let nextX=stepX/2,nextY=stepY/2;
 if(blocked(x,y)||blocked(tx,ty))return false;
 while(x!==tx||y!==ty){if(Math.abs(nextX-nextY)<1e-10){if(blocked(x+sx,y)||blocked(x,y+sy))return false;x+=sx;y+=sy;nextX+=stepX;nextY+=stepY;}else if(nextX<nextY){x+=sx;nextX+=stepX;}else{y+=sy;nextY+=stepY;}if(blocked(x,y))return false;}
 return true;
}
function canShoot(from,to,weapon){return man(Number(from),Number(to))<=weaponRange(weapon)&&lineClear(Number(from),Number(to))}
function isBlocked(s){return !!S.combatMap&&(S.combatMap.walls.has(s)||S.combatMap.cover.has(s))}
function cameraCenter(s){const p=rc(s),d=dims(S?.combatMap);return slot(clamp(p.r,2,Math.max(2,d.rows-3)),clamp(p.c,2,Math.max(2,d.cols-3)))}
function positionViewport(){const vp=document.getElementById('gridViewport'),grid=document.getElementById('grid');if(!vp||!grid)return;const d=dims(S?.combatMap),widthPct=d.cols/VIEW_COLS*100,heightPct=d.rows/VIEW_ROWS*100;grid.style.setProperty('width',widthPct+'%','important');grid.style.setProperty('height',heightPct+'%','important');grid.style.setProperty('min-width',widthPct+'%','important');grid.style.setProperty('min-height',heightPct+'%','important');if(d.cols===40){grid.style.setProperty('width','calc('+widthPct+'% + 1px)','important');grid.style.setProperty('min-width','calc('+widthPct+'% + 1px)','important');}if(d.rows===40){grid.style.setProperty('height','calc('+heightPct+'% + 1px)','important');grid.style.setProperty('min-height','calc('+heightPct+'% + 1px)','important');}grid.style.setProperty('grid-template-columns','repeat('+d.cols+',minmax(0,1fr))','important');grid.style.setProperty('grid-template-rows','repeat('+d.rows+',minmax(0,1fr))','important');if(window.ZERO_CASE_CAMERA&&typeof window.ZERO_CASE_CAMERA.apply==='function'){if(window.__zeroCaseCameraShouldHold&&window.__zeroCaseCameraShouldHold())return;window.ZERO_CASE_CAMERA.apply();return}if(window.__zeroCaseCameraShouldHold&&window.__zeroCaseCameraShouldHold())return;const target=Number(SW.cameraManual?SW.cameraSlot:(S.playerSlot||1));const p=rc(target),cw=grid.clientWidth/d.cols,ch=grid.clientHeight/d.rows;const maxL=Math.max(0,grid.scrollWidth-vp.clientWidth),maxT=Math.max(0,grid.scrollHeight-vp.clientHeight);vp.scrollLeft=clamp((p.c-2)*cw,0,maxL);vp.scrollTop=clamp((p.r-2)*ch,0,maxT)}
const HOTEL_3F_WINDOWS=new Set([3,4,8,12,13,31,46,106,166,181,213,214,218,222,223]);
function renderTerrain(s){return '';}
function renderCombatStatus(){
  const box=document.getElementById('combatLoadout');
  if(!box)return;
  const eq=S.equipment||{};
  const firearm=String(eq.firearm||'無');
  const melee=String(eq.melee||'空手');
  const hasGun=firearm!=='無' && firearm!=='空手';
  const ammo=hasGun?String(Number(S.ammo||0))+'/'+String(Number(S.magCapacity||0)):'—';
  const reserve=hasGun?String(Number(S.reserveAmmo||0)):'—';
  const mags=hasGun?String(Number(S.spareMagazines||0)):'—';
  const revolver=hasGun&&window.ZERO_CASE_WEAPON_REGISTRY?.is?.(firearm,'sw_model500');
  const loadedLabel=revolver?'彈輪':'彈倉';
  const spareLabel=revolver?'備用彈輪':'備用彈匣';
  const stamina=String(Number(S.stamina||0))+'/'+String(Number(S.maxStamina||0));
  const action=String(Number(S.actionPoints||0))+'/'+String(Number(S.maxActionPoints||0));
  box.innerHTML=
    '<div class="loadoutItem"><span class="loadoutKey">近戰</span><span class="loadoutVal" title="'+melee+'">'+melee+'</span></div>'+
    '<div class="loadoutItem"><span class="loadoutKey">槍械</span><span class="loadoutVal" title="'+firearm+'">'+firearm+'</span></div>'+
    '<div class="loadoutItem"><span class="loadoutKey">'+loadedLabel+'</span><span class="loadoutVal ammoVal">'+ammo+'</span></div>'+
    '<div class="loadoutItem"><span class="loadoutKey">備彈</span><span class="loadoutVal">'+reserve+'</span></div>'+
    '<div class="loadoutItem"><span class="loadoutKey">'+spareLabel+'</span><span class="loadoutVal">'+mags+'</span></div>'+
    '<div class="loadoutItem"><span class="loadoutKey">體力</span><span class="loadoutVal">'+stamina+'</span></div>'+
    '<div class="loadoutItem"><span class="loadoutKey">行動值</span><span class="loadoutVal">'+action+'</span></div>';
  window.ZERO_CASE_STATUS?.renderCombat?.();
}

const HP_TICK_STEP=50;
const combatHpUnitIds=new WeakMap();let combatHpUnitSeq=0;
function combatHpKey(unit,isPlayer=false){
  if(isPlayer)return 'player';
  if(!unit||typeof unit!=='object')return 'unit-unknown';
  if(!combatHpUnitIds.has(unit))combatHpUnitIds.set(unit,'enemy-'+(++combatHpUnitSeq));
  return combatHpUnitIds.get(unit);
}
function combatHpFactionClass(unit,isPlayer=false){
  if(isPlayer)return 'hpFactionFriendly';
  const faction=String(unit?.faction||'').toLowerCase();
  if(['friendly','friend','ally','player'].includes(faction))return 'hpFactionFriendly';
  if(window.ZERO_CASE_ENEMY_REGISTRY?.isInfected?.(unit)||['infected','zombie','experiment'].includes(faction))return 'hpFactionZombie';
  return 'hpFactionHuman';
}
function combatHpPercent(hp,maxHp){return Math.max(0,Math.min(100,Number(hp||0)/Math.max(1,Number(maxHp||1))*100));}
function combatHpTicks(maxHp){
  return '';
}
function combatHpMarkup(key,maxHp,extraClass=''){return '<div class="mini '+extraClass+'" data-hp-key="'+key+'"><i style="width:0%"></i>'+combatHpTicks(maxHp)+'</div>';}
function combatHpVisualPercent(bar){
  const fill=bar?.querySelector?.('i');if(!fill)return NaN;
  const bw=Number(bar.getBoundingClientRect?.().width||bar.clientWidth||0),fw=Number(fill.getBoundingClientRect?.().width||0);
  if(bw>0&&fw>=0)return Math.max(0,Math.min(100,fw/bw*100));
  const parsed=parseFloat(fill.style.width);return Number.isFinite(parsed)?parsed:NaN;
}
function captureCombatHpBars(scope){
  const out=new Map();if(!scope?.querySelectorAll)return out;
  scope.querySelectorAll('.mini[data-hp-key]').forEach(bar=>{const key=bar.dataset.hpKey,target=Number(bar.dataset.hpTarget),visual=combatHpVisualPercent(bar);out.set(key,{target:Number.isFinite(target)?target:NaN,visual});});
  return out;
}
let combatHpAnimToken=0;
function syncCombatHpBar(scope,target,carry){
  const bar=scope?.querySelector?.('.mini[data-hp-key="'+target.key+'"]');if(!bar)return;
  const fill=bar.querySelector('i');if(!fill)return;
  const next=Math.max(0,Math.min(100,Number(target.percent)||0));
  const ownPrevious=Number(bar.dataset.hpTarget),previousTarget=Number.isFinite(carry?.target)?carry.target:ownPrevious;
  const current=Number.isFinite(carry?.visual)?carry.visual:combatHpVisualPercent(bar);
  if(!carry&&Number.isFinite(ownPrevious)&&Math.abs(next-ownPrevious)<.001)return;
  bar.dataset.hpTarget=String(next);bar.classList.remove('hpAnimating');
  const continuingDrop=!!carry&&Number.isFinite(previousTarget)&&Math.abs(next-previousTarget)<.001&&Number.isFinite(current)&&current>next+.01;
  const token=String(++combatHpAnimToken);bar.dataset.hpAnimToken=token;
  if(Number.isFinite(previousTarget)&&(next<previousTarget||continuingDrop)){
    fill.style.width=(Number.isFinite(current)?current:previousTarget)+'%';void fill.offsetWidth;
    requestAnimationFrame(()=>{if(!bar.isConnected||bar.dataset.hpAnimToken!==token)return;bar.classList.add('hpAnimating');fill.style.width=next+'%';});
  }else fill.style.width=next+'%';
}
function buildStaticGrid(grid){
  let html='';
  for(let s=1;s<=total(S.combatMap);s++)html+='<div class="cell" data-grid-slot="'+s+'"><div class="combatStaticLayer">'+renderTerrain(s)+'</div><div class="combatDynamicLayer"></div></div>';
  grid.innerHTML=html;
  grid.__zeroCaseMapRef=S.combatMap;
  grid.__zeroCaseCells=Array.from(grid.querySelectorAll('[data-grid-slot]'));
  grid.__zeroCaseLayers=grid.__zeroCaseCells.map(cell=>cell.querySelector('.combatDynamicLayer'));
}
function renderDynamicCell(s,enemies,visionState){
  const currentlyVisible=visionState==='visible'||visionState==='revealed';
  const here=Number(S.playerSlot)===s,occ=enemies.map((e,i)=>({e,i})).filter(x=>Number(x.e.slot)===s&&currentlyVisible),hpTargets=[];
  let html='';
  const cellConnectors=(S.combatMap?.connectors||[]).filter(c=>Number(c.slot)===s);
  const connector=(S.combatMap?.hotelPainted?cellConnectors.find(c=>!c.anchor||Number(c.anchor)===s):null)||cellConnectors[0];
  const regionState=window.ZERO_CASE_REGIONS?.ensure?.(),nodeRecord=regionState?.nodes?.[regionState.activeNode],seenNow=visionState!=='unseen';
  if(connector?.hidden&&seenNow&&nodeRecord){nodeRecord.discoveredConnectors=nodeRecord.discoveredConnectors||{};if(!nodeRecord.discoveredConnectors[String(connector.slot)])nodeRecord.discoveredConnectors[String(connector.slot)]=true;}
  const hiddenKnown=!!(connector?.hidden&&nodeRecord?.discoveredConnectors?.[String(connector.slot)]),connectorDiscovered=seenNow||hiddenKnown;
  const connectorLabel=String(connector?.hidden?'？？？':(connector?.kind==='investigation'?(connector.label||'調查'):(connector?.label||'逃離')));
  const anchor=!S.combatMap?.hotelPainted||!connector?.anchor||connector.anchor===s;const connectorNeedsOverlay=!!connector&&connectorDiscovered&&anchor&&connector?.kind==='investigation';
  const connectorNeedsActionLabel=!!connector&&connectorDiscovered&&anchor&&connector?.kind!=='investigation';
  const investigated=!!(connector?.kind==='investigation'&&(window.ZERO_CASE_REGIONS?.investigationComplete?window.ZERO_CASE_REGIONS.investigationComplete(connector,nodeRecord):nodeRecord?.investigated?.[String(connector.id||connector.slot)]));
  if(connectorNeedsOverlay)html+='<div class="regionConnectorCell '+(investigated?'investigationDone':'investigationFresh')+'" aria-label="'+connectorLabel+'"><span>'+connectorLabel+'</span></div>';
  if(connectorNeedsActionLabel){const icon=S.combatMap?.hotelPainted?'':(window.ZERO_CASE_TERRAIN_ASSETS?.escape||'');html+='<div class="connectorAction '+(connector?.hidden?'hiddenConnectorAction':'escapeConnectorAction')+'" aria-label="'+connectorLabel+'">'+(icon?'<img src="'+icon+'" alt="">':'')+'<span>'+connectorLabel+'</span></div>';}
  const groundLoot=(S.combatLoot||[]).filter(it=>Number(it.slot||0)===s);if(groundLoot.length){const it=groundLoot[0],src=window.ZERO_CASE_ITEM_REGISTRY?.iconSource?.(it.type,{itemAssets:window.ZERO_CASE_ITEM_ASSETS,weaponAssets:window.ZERO_CASE_ASSETS})||'',name=String(it.name||window.ZERO_CASE_ITEM_REGISTRY?.get?.(it.type)?.name||'物資'),icon=src?'<img src="'+src+'" alt="'+name+'" title="'+name+'">':'<span class="groundLootFallback" title="'+name+'">◆</span>',extra=groundLoot.length>1?'<b class="groundLootExtra">+'+(groundLoot.length-1)+'</b>':'';html+='<div class="groundLootCell" aria-label="地面物資">'+icon+extra+'</div>';}
  html+=window.ZERO_CASE_COMBAT_RUNTIME?.renderGroundFire?.(s)||'';
  const artilleryTargets=enemies.map(e=>Number(e._artilleryTargetSlot||0)).filter(Boolean),centerHit=artilleryTargets.includes(s),warnHit=artilleryTargets.some(t=>{const a=rc(t),b=rc(s);return Math.abs(a.r-b.r)+Math.abs(a.c-b.c)<=1;});if(warnHit)html+='<div class="artilleryWarning '+(centerHit?'artilleryCenter':'')+'" aria-label="腐殖擴散警戒">'+(centerHit?'<span>☣</span>':'')+'</div>';
  if(here){
    const portrait=window.ZERO_CASE_COMBAT_PORTRAITS?.[S.character]||(typeof PLAYER_PORTRAITS!=='undefined'&&PLAYER_PORTRAITS[S.character])||'';
    const hunterAimed=enemies.some(e=>{if(e.weapon!=='win_model70'||Number(e._hunterAimRound||0)<=0)return false;const a=rc(Number(e.slot)),b=rc(Number(S.playerSlot)),d=Math.abs(a.r-b.r)+Math.abs(a.c-b.c),los=!window.combatHasLineOfSight||window.combatHasLineOfSight(Number(e.slot),Number(S.playerSlot))!==false;return d<=7&&los;});
    const hpKey=combatHpKey(S,true),hpPercent=combatHpPercent(S.hp,S.maxHp||100);hpTargets.push({key:hpKey,percent:hpPercent});
    html+='<div class="combatUnit playerUnit hpFactionFriendly '+(hunterAimed?'hunterAimedPlayer':'')+'">'+(portrait?'<img src="'+portrait+'" alt="" style="transform:'+(window.ZERO_CASE_SHOOTING_VISUALS?.transform?.(S.playerSlot)||'scaleX(1)')+'">':'')+'<div class="unitName">'+(S.role?.name||'玩家')+'</div>'+combatHpMarkup(hpKey,S.maxHp||100,'playerMini')+'</div>';
  }
  for(const x of occ){
    const e=x.e,hp=Math.max(0,Number(e.hp)||0),mx=Number(e.maxHp||1),targetable=!SW.pendingAttack||(SW.pendingAttack==='melee'?targetIsMeleeValid(e):SW.pendingAttack==='skill:mag_zero_range'?window.ZERO_CASE_SKILL_RUNTIME?.comboTargetValid?.(e):targetIsGunValid(e)),gunTargetable=SW.pendingAttack==='gun'&&targetable,gunSelected=gunTargetable&&x.i===SW.activeTarget;
    const hpKey=combatHpKey(e),hpPercent=combatHpPercent(hp,mx);hpTargets.push({key:hpKey,percent:hpPercent});
    html+='<button type="button" class="combatUnit enemyUnit '+combatHpFactionClass(e)+' '+((window.ZERO_CASE_ENEMY_REGISTRY.profile(e).gridClass||'')+' ')+(x.i===SW.activeTarget?'selectedEnemy ':'')+(targetable?'targetableEnemy':'invalidTarget')+(gunTargetable?' gunTargetableEnemy':'')+(gunSelected?' gunSelectedTarget':'')+'" data-combat-target="'+x.i+'">'+(e.image?'<img src="'+e.image+'" alt="" style="transform:'+(window.ZERO_CASE_SHOOTING_VISUALS?.transform?.(e.slot)||'scaleX(1)')+'">':'')+'<div class="unitName">'+(e.name||'敵人')+'</div>'+(Number(e.armorCharges||0)>0?'<div class="enemyArmorShields" aria-label="硬化護甲 '+Number(e.armorCharges||0)+' 層">'+Array.from({length:Number(e.armorCharges||0)},()=>'<i></i>').join('')+'</div>':'')+combatHpMarkup(hpKey,mx)+'</button>';
  }
  if(!here&&!occ.length&&!isBlocked(s)){
    const pp=window.gridRC(S.playerSlot),qq=window.gridRC(s),movingEnemy=currentlyVisible&&enemies.find(x=>Number(x._nextCombatStep||0)===s);
    if(SW.moveMode&&Math.abs(pp.r-qq.r)+Math.abs(pp.c-qq.c)===1&&(!movingEnemy||S.skillState?.tanglePending&&SW.tangleBoardMove))html+='<button type="button" class="moveTargetCell" data-combat-move-target="'+s+'"><span class="moveTargetLabel">移動</span></button>';
    else if(movingEnemy)html+='<div class="enemyMoveTargetCell"><span class="enemyMoveArrow">→</span><span class="enemyMoveLabel">移動</span></div>';
    else html+='<span class="emptyCell">·</span>';
  }
  return {html,here,occupied:occ.length>0,hpTargets};
}
function renderHunterAimLines(grid,enemies){
  grid.querySelectorAll('.hunterAimLaser').forEach(x=>x.remove());
  const player=grid.querySelector('[data-grid-slot="'+Number(S.playerSlot)+'"]');if(!player)return;
  const px=player.offsetLeft+player.offsetWidth/2,py=player.offsetTop+player.offsetHeight/2;
  for(const e of enemies){
    if(e.weapon!=='win_model70'||Number(e._hunterAimRound||0)<=0)continue;
    const from=Number(e.slot),to=Number(S.playerSlot),a=rc(from),b=rc(to),d=Math.abs(a.r-b.r)+Math.abs(a.c-b.c),los=!window.combatHasLineOfSight||window.combatHasLineOfSight(from,to)!==false;if(d>7||!los)continue;
    const cell=grid.querySelector('[data-grid-slot="'+from+'"]');if(!cell)continue;
    const x=cell.offsetLeft+cell.offsetWidth/2,y=cell.offsetTop+cell.offsetHeight/2,dx=px-x,dy=py-y,len=Math.hypot(dx,dy),angle=Math.atan2(dy,dx)*180/Math.PI;
    const line=document.createElement('div');line.className='hunterAimLaser';line.setAttribute('aria-hidden','true');line.style.left=x+'px';line.style.top=y+'px';line.style.width=len+'px';line.style.transform='rotate('+angle+'deg)';grid.appendChild(line);
  }
}
function renderEnemyDirections(state,map,grid){
  if(!grid)return;
  for(const layer of grid.querySelectorAll('.zcEnemyDirections'))layer.remove();
  if(!state?.combat||Number(state.hp)<=0||!map)return;
  const player=Number(state.playerSlot),d=dims(map),count=d.rows*d.cols;
  if(!Number.isInteger(player)||player<1||player>count)return;
  const cell=grid.querySelector('[data-grid-slot="'+player+'"]');if(!cell)return;
  const width=cell.clientWidth,height=cell.clientHeight;if(!width||!height)return;
  const origin=rc(player),left=Number.isFinite(cell.offsetLeft)?cell.offsetLeft:origin.c*width,top=Number.isFinite(cell.offsetTop)?cell.offsetTop:origin.r*height;
  const layer=document.createElement('div');layer.className='zcEnemyDirections';layer.setAttribute('aria-hidden','true');
  Object.assign(layer.style,{position:'absolute',inset:'0',zIndex:'10',pointerEvents:'none'});
  for(const enemy of state.enemies||[]){
    const target=Number(enemy?.slot);
    if(!enemy||Number(enemy.hp)<=0||['friendly','friend','ally','player'].includes(enemy.faction)||!Number.isInteger(target)||target<1||target>count||target===player||window.ZERO_CASE_VISIBILITY?.isCurrentlyVisible?.(map,target)!==true)continue;
    const p=rc(target),targetCell=grid.querySelector('[data-grid-slot="'+target+'"]'),measured=targetCell&&Number.isFinite(cell.offsetLeft)&&Number.isFinite(cell.offsetTop)&&Number.isFinite(targetCell.offsetLeft)&&Number.isFinite(targetCell.offsetTop);
    const dx=measured?targetCell.offsetLeft+targetCell.clientWidth/2-cell.offsetLeft-width/2:(p.c-origin.c)*width,dy=measured?targetCell.offsetTop+targetCell.clientHeight/2-cell.offsetTop-height/2:(p.r-origin.r)*height,len=Math.hypot(dx,dy);if(!len)continue;const angle=Math.atan2(dy,dx)*180/Math.PI;
    const ux=dx/len,uy=dy/len,ax=Math.abs(ux),ay=Math.abs(uy),radius=Math.min(ax?(width/2+4+6*ax+5*ay)/ax:Infinity,ay?(height/2+4+6*ay+5*ax)/ay:Infinity);
    const arrow=document.createElement('span');arrow.className='zcEnemyDirection';arrow.dataset.slot=String(target);arrow.dataset.angle=String(angle);
    Object.assign(arrow.style,{position:'absolute',left:(left+width/2+radius*ux)+'px',top:(top+height/2+radius*uy)+'px',width:'12px',height:'10px',color:'#ff3948',background:'currentColor',clipPath:'polygon(0 0,100% 50%,0 100%,25% 50%)',filter:'drop-shadow(0 1px 1px #000)',transform:'translate(-50%,-50%) rotate('+angle+'deg)',pointerEvents:'none'});
    layer.appendChild(arrow);
  }
  if(layer.children.length)grid.appendChild(layer);
}
function render12(){
  const grid=document.getElementById('grid');if(!grid||!S.combatMap)return;
  if(S.combatMap.baseTiles&&!grid.__zeroCaseBaseAssets){
    for(const [key,src] of Object.entries(window.ZERO_CASE_BASE_ASSETS||{}))grid.style.setProperty('--zc-base-'+key,'url('+src+')');
    grid.__zeroCaseBaseAssets=true;
  }
  if(grid.__zeroCaseMapRef!==S.combatMap||!Array.isArray(grid.__zeroCaseLayers)||grid.__zeroCaseLayers.length!==total(S.combatMap))buildStaticGrid(grid);
  if(typeof window.updateRoundUI==='function')window.updateRoundUI();
  const n=Number(SW.round||1),enemies=(window.zeroCaseCombatVisualEnemies?.()||aliveEnemies()),visibility=window.ZERO_CASE_VISIBILITY.snapshot(S,S.combatMap);
  for(let s=1;s<=total(S.combatMap);s++){
    const visionState=window.ZERO_CASE_VISIBILITY.stateFor(S.combatMap,s),result=renderDynamicCell(s,enemies,visionState),cell=grid.__zeroCaseCells[s-1],layer=grid.__zeroCaseLayers[s-1];
    let previousHp=null;
    if(layer.__zeroCaseHTML!==result.html){previousHp=captureCombatHpBars(layer);layer.innerHTML=result.html;layer.__zeroCaseHTML=result.html;}
    for(const target of result.hpTargets)syncCombatHpBar(layer,target,previousHp?.get(target.key));
    cell.classList.toggle('playerCell',result.here);cell.classList.toggle('occupied',result.occupied);
    cell.classList.toggle('fogUnseen',visionState==='unseen');cell.classList.toggle('fogExplored',visionState==='explored');cell.classList.toggle('fogRevealed',visionState==='revealed');
    const spatial=!!SW.spatialMode&&!!window.spatialSlotHasTarget?.(s);cell.classList.toggle('spatialActionTarget',spatial);cell.classList.toggle('spatialInvestigateTarget',spatial&&SW.spatialMode==='investigate');cell.classList.toggle('spatialInteractTarget',spatial&&SW.spatialMode==='interact');
  }
  grid.classList.toggle('baseMap',!!S.combatMap.baseTiles);
  grid.classList.toggle('targetModeMelee',SW.pendingAttack==='melee');
  grid.classList.toggle('targetModeGun',SW.pendingAttack==='gun');
  grid.classList.toggle('targetModeAimed',window.zeroCaseIsWeaponAimed?.()===true);
  grid.classList.toggle('moveMode',!!SW.moveMode);
  window.ZERO_CASE_NOISE?.renderMarkers?.(grid);
  window.ZERO_CASE_TERRAIN?.renderEnemyDirections?.(S,S.combatMap,grid);
  renderHunterAimLines(grid,aliveEnemies());
  const hint=document.getElementById('gridViewportHint');
  if(hint){const seen=window.ZERO_CASE_VISIBILITY.counts(S.combatMap),gunHint=SW.pendingAttack==='gun'?'　・　槍械射程 '+weaponRange(S.equipment?.firearm||''):'';hint.textContent='第 '+n+' 回合　・　'+(window.ZERO_CASE_COMBAT?.plannedLabel?.()?window.ZERO_CASE_COMBAT.plannedLabel()+'　・　':'')+(S.combatMap.environment==='polluted'?'污染區　・　':'正常地圖　・　')+'視野 '+window.ZERO_CASE_VISIBILITY.viewRange(S)+'　・　已探索 '+seen.explored+' / '+total(S.combatMap)+gunHint+(S.combatMap.baseName?'　・　'+S.combatMap.baseName+'／'+window.ZERO_CASE_BASE.zoneAt(S.combatMap,S.playerSlot):'');}
  const badge=document.getElementById('combatRoundBadge');
  if(badge)badge.textContent=combatLocationLabel();
  const hp=document.getElementById('cHp');if(hp)hp.textContent=String(Number(S.hp||0))+'/'+String(Number(S.maxHp||0));
  renderCombatStatus();
  const vp=document.getElementById('gridViewport');if(vp)requestAnimationFrame(()=>{positionViewport();window.ZERO_CASE_PHASER_TERRAIN?.sync?.();});
}

(function(){const st=document.createElement('style');st.id='zeroCaseV251Style';st.textContent="#grid .regionConnectorCell.investigationFresh,#grid .regionConnectorCell.investigationDone{border-color:transparent!important;background:transparent!important;box-shadow:none!important}#grid .regionConnectorCell.investigationFresh{color:#e5cf8a!important;text-shadow:0 1px 3px #000,0 0 4px #000}#grid .regionConnectorCell.investigationDone{color:#88877f!important;text-shadow:0 1px 3px #000}#grid .regionConnectorCell.investigationFresh span,#grid .regionConnectorCell.investigationDone span{background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important}#zeroCaseMapTransition{position:fixed;inset:0;z-index:100500;display:flex;align-items:center;justify-content:center;background:#020302;opacity:0;pointer-events:none;transition:opacity .36s ease}#zeroCaseMapTransition.is-active{opacity:1;pointer-events:auto}#zeroCaseMapTransition .zcMapTransitionInner{text-align:center}#zeroCaseMapTransition .zcMapTransitionKicker{font:10px/1.2 system-ui;letter-spacing:.45em;color:#77756d;margin-bottom:13px}#zeroCaseMapTransition .zcMapTransitionTitle{font-family:Georgia,'Noto Serif TC',serif;font-size:clamp(24px,7vw,38px);letter-spacing:.14em;color:#ddd8cb;text-shadow:0 0 20px rgba(190,175,130,.16)}";document.head.appendChild(st);})();
function installRegionInteractionStyle(){
 if(document.getElementById('zeroCaseRegionInteractionStyle'))return;
 const st=document.createElement('style');st.id='zeroCaseRegionInteractionStyle';st.textContent='#grid .regionConnectorCell{position:absolute;inset:7%;z-index:3;pointer-events:none;display:flex;align-items:center;justify-content:center;border:1px solid rgba(210,200,160,.7);background:rgba(12,16,13,.88);font-size:clamp(9px,2.3vw,13px);line-height:1.05;text-align:center;letter-spacing:1px}#grid .regionConnectorCell span{padding:2px;white-space:nowrap}#grid{position:relative!important}#grid.targetModeGun .gunTargetableEnemy{cursor:pointer!important;outline:none!important;box-shadow:0 0 10px rgba(255,255,255,.08)!important}#grid.targetModeGun .gunTargetableEnemy::before,#grid.targetModeGun .gunTargetableEnemy::after{content:\'\';position:absolute;left:50%;top:50%;pointer-events:none;transform:translate(-50%,-50%);z-index:6}#grid.targetModeGun .gunTargetableEnemy::before{width:2px;height:2px;border-radius:50%;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.85),0 0 3px rgba(0,0,0,.8)}#grid.targetModeGun .gunTargetableEnemy::after{width:76%;height:76%;background:linear-gradient(#fff,#fff) center 8%/1px 19.6% no-repeat,linear-gradient(#fff,#fff) center 92%/1px 19.6% no-repeat,linear-gradient(90deg,#fff,#fff) 8% center/19.6% 1px no-repeat,linear-gradient(90deg,#fff,#fff) 92% center/19.6% 1px no-repeat;filter:drop-shadow(0 0 1px #000) drop-shadow(0 0 1px #000)}#grid.targetModeGun .gunSelectedTarget{box-shadow:0 0 13px rgba(255,255,255,.14)!important}#grid.targetModeGun .gunSelectedTarget::before{width:2px;height:2px}#grid.targetModeGun .gunSelectedTarget::after{width:82%;height:82%}#grid.targetModeGun.targetModeAimed .gunTargetableEnemy::before{display:none}#grid.targetModeGun.targetModeAimed .gunTargetableEnemy::after{width:87%;height:auto;aspect-ratio:1;background:url("assets/status/aim-v5.9.9.png") center/contain no-repeat}#grid.targetModeGun .gunSelectedTarget .unitName{color:#fff;text-shadow:0 0 8px rgba(0,0,0,.9)}#grid .hunterAimLaser{position:absolute;height:1px;transform-origin:0 50%;background:rgba(238,40,40,.78);box-shadow:0 0 2px rgba(238,40,40,.5);pointer-events:none;z-index:5}#grid .hunterAimedPlayer::before,#grid .hunterAimedPlayer::after{content:\'\';position:absolute;left:50%;top:50%;pointer-events:none;transform:translate(-50%,-50%);z-index:6}#grid .hunterAimedPlayer::before{width:76%;aspect-ratio:1;border:2px solid rgba(235,36,36,.96);border-radius:50%;box-shadow:0 0 10px rgba(220,30,30,.48),inset 0 0 10px rgba(220,30,30,.28)}#grid .hunterAimedPlayer::after{width:94%;height:94%;background:linear-gradient(90deg,transparent 0 49%,rgba(238,40,40,.96) 49% 51%,transparent 51%),linear-gradient(0deg,transparent 0 49%,rgba(238,40,40,.96) 49% 51%,transparent 51%);clip-path:polygon(0 49%,34% 49%,34% 0,66% 0,66% 49%,100% 49%,100% 51%,66% 51%,66% 100%,34% 100%,34% 51%,0 51%)}#grid .connectorAction{position:absolute;inset:0;z-index:4;pointer-events:none;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}#grid .connectorAction img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}#grid .connectorAction.hiddenConnectorAction img{filter:brightness(.42) contrast(1.12)}#grid .connectorAction span{position:relative;z-index:1;display:inline-block;max-width:94%;margin-bottom:4%;padding:2px 7px;border:1px solid rgba(210,200,160,.72);border-radius:2px;background:rgba(8,10,8,.82);color:#ddd8cb;font:700 clamp(9px,2.6vw,12px)/1.25 system-ui;letter-spacing:.08em;text-align:center;white-space:nowrap;text-shadow:0 1px 2px #000}#grid .groundLootCell{position:absolute;inset:4%;z-index:4;display:flex;align-items:center;justify-content:center;background:transparent;border:0;padding:0;overflow:visible;pointer-events:none}#grid .groundLootCell img{display:block;width:88%;height:88%;object-fit:contain;filter:drop-shadow(0 2px 4px rgba(0,0,0,.95));pointer-events:none}#grid .groundLootFallback{display:flex;align-items:center;justify-content:center;width:78%;height:78%;font-size:clamp(20px,7vw,34px);line-height:1;color:#d8cfb2;text-shadow:0 2px 4px #000}#grid .groundLootExtra{position:absolute;right:1px;bottom:1px;min-width:18px;height:18px;padding:0 4px;border-radius:10px;background:rgba(8,9,8,.94);border:1px solid rgba(235,225,190,.8);color:#fff;font:700 10px/16px system-ui;text-align:center}';document.head.appendChild(st);
}
if(typeof window.ZERO_CASE_REGISTER_INIT==='function')window.ZERO_CASE_REGISTER_INIT(installRegionInteractionStyle);else installRegionInteractionStyle();
async function start12(options){
  if(S.combat||SW.dead)return;
  window.zeroCaseClearWeaponAim?.();
  const wait12=ms=>new Promise(r=>setTimeout(r,ms));
  SW.dead=false;
  const mr=Math.random();
  SW.encounterMode=mr<.20?'sneak':mr<.35?'ambush':'encounter';
  const startOptions=options&&typeof options==='object'?options:{};const forcedEnemy=startOptions.enemyType;const testChoice=(S.room==='quick-test'||startOptions.testScene===true)&&typeof forcedEnemy==='string';if(testChoice&&forcedEnemy!=='none'&&!window.ZERO_CASE_ENEMY_REGISTRY.definitions[forcedEnemy])return false;let map=generateMap(startOptions.type,startOptions);
  let enemyCount=testChoice&&forcedEnemy==='none'?0:testChoice&&forcedEnemy==='owlchief'?1:5+Math.floor(Math.random()*6);
  let slots=enemySlots(map,enemyCount),guard=0;
  while(slots.length<enemyCount&&guard++<30){map=generateMap(startOptions.type,startOptions);slots=enemySlots(map,enemyCount);}
  S._encounterPity=0;
  S.combatMap=map;window.ZERO_CASE_REGIONS?.activateTestMap?.(map);S.playerSlot=map.player;SW.playerSlot=map.player;SW.cameraSlot=cameraCenter(map.player);SW.cameraManual=false;window.ZERO_CASE_VISIBILITY.reset(map);
  // v5.3.57：單一陣營刷怪。通常為喪屍，少數戰鬥整隊為敵對人類。
  const squadFaction=testChoice&&forcedEnemy!=='none'?(window.ZERO_CASE_ENEMY_REGISTRY.isInfected(forcedEnemy)?'zombie':'human'):window.ZERO_CASE_ENEMY_REGISTRY.chooseSquadFaction(Math.random());
  const enemyKeys=testChoice?Array(enemyCount).fill(forcedEnemy):window.ZERO_CASE_ENEMY_REGISTRY.squadKeys(squadFaction,enemyCount,Math.random());
  S.enemies=slots.map((s,i)=>makeEnemy(enemyKeys[i],s));
  S.enemies.forEach(e=>{e.faction=squadFaction;});
  for(const boss of S.enemies.slice())window.ZERO_CASE_ENEMY_REGISTRY.reinforce(S,boss);
  SW.activeTarget=0;SW.pendingAttack=null;SW.moveMode=false;S.enemy=S.enemies[0];
  S.combatLoot=[];SW.turnOwner='player';SW.busy=true;S.defenseMode=null;SW.round=1;SW._noiseFeedbackKeys=new Set();SW._noiseFeedbackRound=0;SW._noiseFeedbackMap=null;SW.lastNoiseEvent=null;SW.playerFacing=null;window.ZERO_CASE_PLAYER_ACTIONS.beginCombat(S);
  const logBox=document.getElementById('combatLog');if(logBox)logBox.innerHTML='';
  setCombatVisible(false);render();
  // v5.3.58：開場動畫是視覺層，任何單一步驟失敗都不得把真正的戰鬥狀態關掉。
  // 戰鬥頁一旦建立，就維持可見；鏡頭失敗時只跳過該鏡頭步驟，直接進入第一回合。
  const safeOpeningStep=async(label,fn)=>{
    try{return await fn();}
    catch(err){console.error('[ZeroCase opening step: '+label+']',err);return false;}
  };
  try{
    await safeOpeningStep('encounter transition',async()=>{if(enemyCount)await showEncounterTransition();});
    S.combat=true;window.ZERO_CASE_COMBAT_AUDIO_CUES?.opening?.();
    if(S.hp<=0){SW.busy=false;handlePlayerDeath();return;}
    setCombatVisible(true);
    await safeOpeningStep('initial render',async()=>{render12();await new Promise(resolve=>requestAnimationFrame(()=>{positionViewport();resolve();}));});
    if(enemyCount)await wait12(300);
    await safeOpeningStep('focus player',async()=>{if(window.__zeroCaseFocusPlayerCombat)await window.__zeroCaseFocusPlayerCombat();});
    if(enemyCount)await wait12(500);
    await safeOpeningStep('travel to escape',async()=>{if(enemyCount&&window.__zeroCaseTravelCamera)await window.__zeroCaseTravelCamera(map.player,map.escape,1450);});
    if(enemyCount)await wait12(500);
    await safeOpeningStep('return to player',async()=>{if(window.__zeroCaseFocusPlayerCombat)await window.__zeroCaseFocusPlayerCombat();});
    await safeOpeningStep('opening log',async()=>{clog('<span class="ok">地形：'+LABEL[map.type]+'　・　逃離點距離 '+man(map.player,map.escape)+' 格</span>');});
    await safeOpeningStep('opening render',async()=>{render12();});
    await safeOpeningStep('player round banner',async()=>{await roundBanner('player');});
    await safeOpeningStep('final render',async()=>{render12();});
  }catch(err){
    // 最外層只記錄異常；絕不把 S.combat / combatMap / enemies 清掉。
    console.error('[ZeroCase opening sequence protected]',err);
  }finally{
    // 開場動畫結束後一定保持戰鬥頁與玩家可操作狀態。
    if(S.combat&&SW.turnOwner==='player'){SW.busy=false;}
    document.body.classList.remove('combatTurnLocked','turnLocked');
    window.__turnBannerActive=false;
    window.__encounterTransitionActive=false;
    if(S.combat){
      try{setCombatVisible(true);}catch(_){}
      try{render12();}catch(_){}
    }
  }
}
// Expose the variable-board helpers as the canonical global bindings used by the existing controllers.
function terrainTargetIsGunValid(e){return !!e&&Number(e.hp)>0&&window.ZERO_CASE_VISIBILITY.isCurrentlyVisible(S.combatMap,e.slot)&&canShoot(S.playerSlot,e.slot,S.equipment?.firearm||'')}
function terrainPlayerMove(dir){const free=!!(S.skillState?.tanglePending||S.skillState?.pursuitMovePending);if(!S.combat||SW.busy||SW.turnOwner!=='player'||S.skillState?.tanglePending&&!SW.tangleBoardMove||(!free&&!window.ZERO_CASE_PLAYER_ACTIONS.canAct(S)))return;if(!free&&Number(S.actionPoints||0)<(window.ZERO_CASE_STATUS?.actionCost?.('move',1)||1))return;const P=rc(S.playerSlot),d={up:[-1,0],down:[1,0],left:[0,-1],right:[0,1]}[dir];if(!d)return;const ns=slot(P.r+d[0],P.c+d[1]);if(!ns||isBlocked(ns)){clog('那裡被地形阻擋。');return}if(aliveEnemies().some(e=>Number(e.slot)===ns)){clog('那個格子被敵人佔據。');return}SW.moveMode=false;if(window.ZERO_CASE_CAMERA?.clearPin)window.ZERO_CASE_CAMERA.clearPin();S.playerSlot=ns;SW.playerSlot=ns;window.ZERO_CASE_COMBAT_RUNTIME?.applyGroundFireEntry?.('player',slot(P.r,P.c),ns);if(S.hp<=0){render12();window.handlePlayerDeath?.();return;}SW.cameraSlot=cameraCenter(ns);SW.cameraManual=false;playStepSound();window.ZERO_CASE_NOISE?.emit?.({slot:Number(S.playerSlot),intensity:2,kind:'movement',source:'player',label:'腳步聲'});clearCombatMenus();render12();requestAnimationFrame(()=>requestAnimationFrame(()=>window.ZERO_CASE_CAMERA?.recenterPlayer?.()));const connector=window.ZERO_CASE_REGIONS?.connectorAt?.(ns);if(connector){const action=connector.kind==='investigation'?'調查':'互動';clog('<span class="ok">你抵達'+(connector.kind==='investigation'?'可調查目標：':'可互動地點：')+String(connector.kind==='safehouseEscape'?'進入'+(connector.destinationLabel||'舊倉庫'):(connector.label||'連接點'))+'。可使用「'+action+'」。</span>');}else if(ns===S.combatMap.escape)clog('<span class="ok">你已站上撤離點，可使用「互動」。</span>');if(free)window.zeroCaseFinishMaggieMove?.();else window.zeroCaseCompletePlayerAction(window.ZERO_CASE_STATUS?.actionCost?.('move',1)||1)}
window.gridRC=rc;window.gridSlot=slot;window.manhattan=man;window.isBlocked12=isBlocked;window.combatCameraCenterForSlot=cameraCenter;window.followCombatCameraToPlayer=function(){SW.cameraSlot=cameraCenter(S.playerSlot);SW.cameraManual=false};window.panCombatCamera=function(dr,dc){const p=rc(cameraCenter(SW.cameraSlot||S.playerSlot)),d=dims(S.combatMap);const n=cameraCenter(slot(clamp(p.r+Number(dr||0),1,Math.max(1,d.rows-2)),clamp(p.c+Number(dc||0),1,Math.max(1,d.cols-2))));if(n===SW.cameraSlot)return false;SW.cameraSlot=n;SW.cameraManual=true;render12();return true};window.positionCombatViewport=positionViewport;window.ZERO_CASE_COMBAT_RULES=Object.freeze({version:'5.3.190',weaponRange,canShoot,lineClear});window.enterCombatMoveMode=enterCombatMoveMode;window.playerMoveToSlot=playerMoveToSlot;
// Keep the existing cinematic attack layer compatible with the 12-column board.
window.ZERO_CASE_TERRAIN={ROWS:DEFAULT_ROWS,COLS:DEFAULT_COLS,TOTAL:DEFAULT_ROWS*DEFAULT_COLS,RANDOM_ROWS,RANDOM_COLS,dimensions:dims,total,generateMap,enemySlots,lineClear,canThrow,weaponRange,canShoot,renderCombat:render12,startCombat:start12,targetIsGunValid:terrainTargetIsGunValid,playerMove:terrainPlayerMove,combatHasLineOfSight:lineClear,renderEnemyDirections};
window.__zeroCaseTerrainMoveEnemy=moveEnemyTowardPlayer;window.moveEnemyTowardPlayer=moveEnemyTowardPlayer;
})();


/* v5.3.131 — compact four-icon status presentation */
(function(){
  if(document.getElementById('zeroCaseCombatStatusIconStyle'))return;
  const predatorStyle=document.createElement('style');predatorStyle.id='zeroCasePredatorGridStyle';predatorStyle.textContent='#combat .grid .combatUnit.enemyUnit.predatorUnit img,#combat .grid .combatUnit.enemyUnit.breacherUnit img,#combat .grid .combatUnit.enemyUnit.harvesterUnit img,#combat .grid .combatUnit.enemyUnit.incubatorUnit img{max-width:100%!important;max-height:100%!important;width:100%!important;height:100%!important;object-fit:contain!important;object-position:center center!important;}#combat .grid .enemyArmorShields{position:absolute;top:3px;right:3px;bottom:auto;z-index:5;display:flex;flex-direction:column;align-items:center;gap:2px;pointer-events:none}#combat .grid .enemyArmorShields i{display:block;width:9px;height:11px;background:rgba(220,230,235,.95);border:1px solid rgba(25,32,38,.9);clip-path:polygon(50% 0,95% 18%,86% 70%,50% 100%,14% 70%,5% 18%);filter:drop-shadow(0 1px 1px rgba(0,0,0,.8))}#combat .grid .artilleryWarning{position:absolute;inset:2px;z-index:3;pointer-events:none;background:rgba(220,25,35,.30);border:2px solid rgba(255,55,65,.92);box-shadow:inset 0 0 12px rgba(255,0,0,.55);animation:zcArtilleryPulse .85s ease-in-out infinite alternate}#combat .grid .artilleryWarning.artilleryCenter{background:rgba(220,25,35,.42)}#combat .grid .artilleryWarning span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:clamp(18px,5vw,34px);font-weight:900;color:#ff3948;text-shadow:0 1px 3px #000,0 0 8px rgba(255,0,0,.9)}@keyframes zcArtilleryPulse{from{opacity:.62}to{opacity:1}}';document.head.appendChild(predatorStyle);
  const s=document.createElement('style');s.id='zeroCaseCombatStatusIconStyle';
  s.textContent=`
    #combat .combatStatusIcons{display:flex!important;align-items:center!important;justify-content:flex-end!important;gap:4px!important;overflow:visible!important;white-space:normal!important}
    #combat .combatStatusIconWrap{position:relative!important;display:inline-flex!important;width:27px!important;height:27px!important;align-items:center!important;justify-content:center!important;flex:0 0 27px!important}
    #combat .combatStatusIcon{display:block!important;width:27px!important;height:27px!important;object-fit:contain!important;background:transparent!important;border:0!important;border-radius:0!important}
    #combat .combatStatusTurns{position:absolute!important;right:-3px!important;bottom:-3px!important;min-width:13px!important;height:13px!important;padding:0 2px!important;box-sizing:border-box!important;background:rgba(0,0,0,.9)!important;border:1px solid rgba(210,205,190,.45)!important;border-radius:2px!important;color:#fff!important;font-size:9px!important;line-height:12px!important;text-align:center!important;font-weight:800!important}
    #combat .combatStatusNone{opacity:.35!important}
    @media(max-width:430px){#combat .combatStatusIconWrap,#combat .combatStatusIcon{width:25px!important;height:25px!important}#combat .combatStatusIconWrap{flex-basis:25px!important}}
  `;
  document.head.appendChild(s);
})();
