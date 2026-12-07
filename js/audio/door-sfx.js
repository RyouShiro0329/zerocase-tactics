(function(){
  'use strict';
  if(window.playDoorSfx)return;
  const SFX=Object.freeze({open:'assets/audio/door-open.mp3',close:'assets/audio/door-close.mp3'});
  function play(key,volume=.78){try{const src=SFX[key];if(!src)return;const a=new Audio(src);a.preload='auto';a.volume=Math.max(0,Math.min(1,volume));const p=a.play();if(p&&p.catch)p.catch(()=>{});}catch(_){}}
  window.playDoorSfx=play;
  window.ZERO_CASE_DOOR_SFX=Object.freeze({version:'5.7.5',keys:Object.freeze(Object.keys(SFX))});
})();
