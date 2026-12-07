
(function(){
  const MELEE_SFX = {
    fist: "assets/extracted/audio/melee-sfx-001.mp3",
    claw: "assets/extracted/audio/melee-sfx-002.mp3",
    knife: "assets/extracted/audio/melee-sfx-003.mp3"
  };
  const cache = {};

  function playMeleeSfx(type, volume=1){
    try{
      const uri = MELEE_SFX[type];
      if(!uri) return;
      let a = cache[type];
      if(!a){
        a = new Audio(uri);
        a.preload = "auto";
        cache[type] = a;
      }
      a.currentTime = 0;
      a.volume = Math.max(0, Math.min(1, volume * 0.8));
      const p = a.play();
      if(p && p.catch) p.catch(()=>{});
    }catch(e){}
  }

  // Exposed for the combat controller.
  window.playMeleeSfx = playMeleeSfx;
  window.__MELEE_SFX = MELEE_SFX;
})();
