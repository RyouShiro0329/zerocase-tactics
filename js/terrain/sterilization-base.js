/* v5.11.1 — shared high-ground and LOS helpers; authored base maps retired. */
(function(){'use strict';
const labels=Object.freeze({}),names=Object.freeze({});
function build(){return window.ZERO_CASE_TERRAIN.generateMap('test');}
function renderTile(){return null;}
function zoneAt(m,s){const r=Math.floor((s-1)/15),c=(s-1)%15;return m.zones?.find(z=>r>=z.r&&r<z.r+z.h&&c>=z.c&&c<z.c+z.w)?.name||'基地道路';}
function isHighGround(m,s){return !!m?.highGround?.has(Number(s));}
// Exact grid traversal. Either endpoint on a watchtower ignores terrain only; weapon range remains external.
function lineClear(m,a,b){
 if(!Number.isInteger(a)||!Number.isInteger(b)||a<1||b<1||a>225||b>225)return false;
 if(isHighGround(m,a)||isHighGround(m,b))return true;
 let x=(a-1)%15,y=Math.floor((a-1)/15);const tx=(b-1)%15,ty=Math.floor((b-1)/15);
 const dx=tx-x,dy=ty-y,sx=Math.sign(dx),sy=Math.sign(dy),stepX=dx?1/Math.abs(dx):Infinity,stepY=dy?1/Math.abs(dy):Infinity;
 let nextX=stepX/2,nextY=stepY/2;
 const blocked=(xx,yy)=>m.walls.has(yy*15+xx+1);
 if(blocked(x,y)||blocked(tx,ty))return false;
 while(x!==tx||y!==ty){
  if(Math.abs(nextX-nextY)<1e-10){if(blocked(x+sx,y)||blocked(x,y+sy))return false;x+=sx;y+=sy;nextX+=stepX;nextY+=stepY;}
  else if(nextX<nextY){x+=sx;nextX+=stepX;}else{y+=sy;nextY+=stepY;}
  if(blocked(x,y))return false;
 }
 return true;
}

Object.assign(window.ZERO_CASE_BASE ||= {},{labels,names,build,renderTile,zoneAt,lineClear,isHighGround});
})();
