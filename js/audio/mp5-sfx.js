(function(){
  const SFX={
    shot:'assets/audio/player/mp5/mp5-shot.mp3',
    reload:'assets/audio/player/mp5/mp5-reload.mp3',
    casing:'assets/audio/player/mp5/9mm-casing.mp3'
  };
  function play(key,volume=1,rate=1){try{const src=SFX[key];if(!src)return;const a=new Audio(src);a.preload='auto';a.volume=Math.max(0,Math.min(1,volume));a.playbackRate=Math.max(.75,Math.min(1.25,rate));const p=a.play();if(p&&p.catch)p.catch(()=>{});}catch(_){}}
  window.playMp5Sfx=play;
  window.ZERO_CASE_MP5_SFX={version:'5.7.5',keys:Object.freeze(Object.keys(SFX))};
})();
