const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync('js/combat/combat-ui-cleanup.js','utf8');
function scene(tanglePending=true){
  const listeners={};
  const overlay={style:{display:'flex'},dataset:{},setAttribute(){},addEventListener(type,fn){listeners[type]=fn;}};
  const c={console,document:{getElementById:id=>id==='combatMenuOverlay'?overlay:null},S:{skillState:{tanglePending}},SW:{pendingAttack:'melee',moveMode:false},ZERO_CASE_REGISTER_INIT:fn=>fn()};
  c.window=c;vm.createContext(c);vm.runInContext(src,c);
  return {c,overlay,listeners};
}
{
  const {c,overlay,listeners}=scene(true);c.SW.moveMode=false;
  const ev={target:overlay,preventDefault(){},stopPropagation(){}};
  listeners.pointerdown(ev);
  assert.equal(overlay.style.display,'flex','纏鬥選擇期間點 backdrop 不得關閉 UI');
  assert.equal(c.S.skillState.tanglePending,true);
}
{
  const {overlay,listeners}=scene(false);
  const ev={target:overlay,preventDefault(){},stopPropagation(){}};
  listeners.click(ev);
  assert.equal(overlay.style.display,'none','一般戰鬥選單仍可點 backdrop 關閉');
}
console.log('纏鬥選擇 overlay 鎖定與一般 backdrop 關閉：通過');
