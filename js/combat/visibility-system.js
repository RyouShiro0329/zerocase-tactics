/* ZeroCase v5.3.198 — canonical combat fog-of-war and vision owner. */
(function(){
  'use strict';
  const BASE_RANGE=5,states=new WeakMap();
  const dims=map=>window.ZERO_CASE_TERRAIN?.dimensions?.(map)||{rows:15,cols:15};
  const slotToRC=(slot,map)=>{const {cols}=dims(map);return {r:Math.floor((Number(slot)-1)/cols),c:(Number(slot)-1)%cols}};
  const valid=(slot,map)=>Number.isInteger(Number(slot))&&Number(slot)>=1&&Number(slot)<=dims(map).rows*dims(map).cols;
  function record(map){
    if(!map||typeof map!=='object')return {visible:new Set(),explored:new Set(),revealed:new Set()};
    let value=states.get(map);if(!value){value={visible:new Set(),explored:new Set(),revealed:new Set()};states.set(map,value);}return value;
  }
  function viewRange(state){
    const firearm=window.ZERO_CASE_WEAPON_REGISTRY?.resolve?.(state?.equipment?.firearm);
    const base=(!firearm||state?.aimedWeapon!==firearm.id)?BASE_RANGE:Math.max(BASE_RANGE,Number(firearm.combat?.playerRange||firearm.combat?.range||0));
    const penalty=Number(window.ZERO_CASE_STATUS?.visionPenalty?.()||0);return Math.max(1,base-penalty);
  }
  function high(map,slot){return !!window.ZERO_CASE_BASE?.isHighGround?.(map,Number(slot));}
  function lineVisible(map,from,to){
    from=Number(from);to=Number(to);if(!valid(from,map)||!valid(to,map))return false;if(from===to||high(map,from))return true;
    const A=slotToRC(from,map),B=slotToRC(to,map),dx=B.c-A.c,dy=B.r-A.r,sx=Math.sign(dx),sy=Math.sign(dy),stepX=dx?1/Math.abs(dx):Infinity,stepY=dy?1/Math.abs(dy):Infinity;
    let x=A.c,y=A.r,nextX=stepX/2,nextY=stepY/2;const blocked=(xx,yy)=>map?.walls?.has?.(yy*dims(map).cols+xx+1)===true&&!map?.windows?.has?.(yy*dims(map).cols+xx+1);
    while(x!==B.c||y!==B.r){
      if(Math.abs(nextX-nextY)<1e-10){
        if((x+sx!==B.c||y!==B.r)&&blocked(x+sx,y))return false;
        if((x!==B.c||y+sy!==B.r)&&blocked(x,y+sy))return false;
        x+=sx;y+=sy;nextX+=stepX;nextY+=stepY;
      }else if(nextX<nextY){x+=sx;nextX+=stepX;}else{y+=sy;nextY+=stepY;}
      if((x!==B.c||y!==B.r)&&blocked(x,y))return false;
    }
    return true;
  }
  function calculate(state,map){
    const visible=new Set(),origin=Number(state?.playerSlot),range=viewRange(state);if(!valid(origin,map)||!map)return visible;
    const A=slotToRC(origin,map),d=dims(map);
    for(let slot=1;slot<=d.rows*d.cols;slot++){
      const B=slotToRC(slot,map);if(Math.abs(A.r-B.r)+Math.abs(A.c-B.c)>range)continue;
      if(lineVisible(map,origin,slot))visible.add(slot);
    }
    return visible;
  }
  function snapshot(state,map){const data=record(map);data.visible=calculate(state,map);for(const slot of data.visible)data.explored.add(slot);return data;}
  function reset(map){if(map&&typeof map==='object')states.set(map,{visible:new Set(),explored:new Set(),revealed:new Set()});return record(map);}
  function isPublicLandmark(map,slot){const n=Number(slot),c=map?.connectors?.find?.(x=>Number(x?.slot)===n);return !!c&&c.hidden!==true&&c.kind!=='investigation';}
  function stateFor(map,slot){const data=record(map),n=Number(slot),publicEscape=!!map&&map.escapeHidden!==true&&Number(map.escape)===n;if(publicEscape||isPublicLandmark(map,n))return 'visible';if(data.visible.has(n))return 'visible';if(data.revealed.has(n))return 'revealed';if(data.explored.has(n))return 'explored';return 'unseen';}
  function isCurrentlyVisible(map,slot){const data=record(map),n=Number(slot),publicEscape=!!map&&map.escapeHidden!==true&&Number(map.escape)===n;return publicEscape||isPublicLandmark(map,n)||data.visible.has(n)||data.revealed.has(n);}
  function revealHighGroundAttacker(map,enemy){const slot=Number(enemy?.slot);if(map&&valid(slot,map)&&high(map,slot)){record(map).revealed.add(slot);return true;}return false;}
  function revealAttacker(map,enemy){const slot=Number(enemy?.slot);if(map&&valid(slot,map)&&!(Number(enemy?.hp)<=0)){record(map).revealed.add(slot);return true;}return false;}
  function clearAttackReveals(map){record(map).revealed.clear();}
  function counts(map){const data=record(map);return {visible:data.visible.size,explored:data.explored.size,revealed:data.revealed.size};}
  function installStyle(){
    if(document.getElementById('zeroCaseFogOfWarStyle'))return;
    const style=document.createElement('style');style.id='zeroCaseFogOfWarStyle';style.textContent=`
      #grid .cell.fogUnseen:after,#grid .cell.fogExplored:after{content:'';position:absolute;inset:0;z-index:8;pointer-events:none;transition:background .12s ease}
      #grid .cell.fogUnseen:after{background:#000}
      #grid .cell.fogExplored:after{background:rgba(0,0,0,.66)}
      #grid .cell.fogRevealed{box-shadow:inset 0 0 0 2px rgba(224,184,76,.72)}
    `;document.head.appendChild(style);
  }
  if(typeof window.ZERO_CASE_REGISTER_INIT==='function')window.ZERO_CASE_REGISTER_INIT(installStyle);else if(typeof document!=='undefined')installStyle();
  window.ZERO_CASE_VISIBILITY=Object.freeze({version:'5.3.198',owner:'js/combat/visibility-system.js',BASE_RANGE,viewRange,lineVisible,calculate,snapshot,reset,stateFor,isCurrentlyVisible,revealAttacker,revealHighGroundAttacker,clearAttackReveals,counts});
})();
