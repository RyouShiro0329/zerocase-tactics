/* Model 500: terrain-bounded straight-line target ordering; no wall penetration. */
(function(){
  'use strict';
  function cells(from,to,coord){
    const a=coord(from),b=coord(to);if(!a||!b)return [];
    const dr=b.r-a.r,dc=b.c-a.c,steps=Math.max(Math.abs(dr),Math.abs(dc));
    const out=[];
    for(let i=0;i<=steps;i++)out.push({r:Math.round(a.r+dr*i/steps),c:Math.round(a.c+dc*i/steps)});
    return out;
  }
  function targets(from,to,enemies,coord,clear,limit=2){
    const line=cells(from,to,coord),onLine=[];
    for(const cell of line.slice(1)){
      const e=enemies.find(enemy=>Number(enemy.hp)>0&&Number(enemy.slot)!==Number(from)&&(()=>{const p=coord(enemy.slot);return p&&p.r===cell.r&&p.c===cell.c;})());
      const slot=e?Number(e.slot):null;
      // The caller supplies the canonical terrain LOS. A blocked cell stops the projectile.
      if(!clear(from,slot,cell))break;
      if(e)onLine.push(e);
    }
    const terminal=onLine.find(e=>Number(e.slot)===Number(to));
    if(!terminal)return [];
    return [...onLine.filter(e=>e!==terminal).slice(0,Math.max(0,limit-1)),terminal];
  }
  window.ZERO_CASE_MODEL500_TRAJECTORY=Object.freeze({cells,targets});
})();
