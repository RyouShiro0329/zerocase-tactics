/* ZeroCase v5.7.5 — user-provided FN FAL shot/reload SFX owner. */
(function(){
  'use strict';
  const SFX=Object.freeze({
    shot:'assets/audio/player/fal-shot.mp3',
    casing:'assets/audio/player/model70-casing.wav',
    reload:'assets/audio/player/fal-reload.wav'
  });
  function play(key,volume=1,rate=1){
    try{
      const src=SFX[key];if(!src)return;
      const a=new Audio(src);a.preload='auto';a.volume=Math.max(0,Math.min(1,Number(volume)||0));a.playbackRate=Math.max(.75,Math.min(1.25,Number(rate)||1));
      const p=a.play();if(p&&typeof p.catch==='function')p.catch(()=>{});
    }catch(_){}
  }
  window.playFalSfx=play;
  window.ZERO_CASE_FAL_SFX=Object.freeze({version:'5.7.5',owner:'js/audio/fal-sfx.js',keys:Object.freeze(Object.keys(SFX))});
})();
