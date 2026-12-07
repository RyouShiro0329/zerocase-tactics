
(function(){
  const SHOTGUN_SFX = {
    fire: "assets/extracted/audio/shotgun-sfx-001.mp3",
    pump: "assets/extracted/audio/shotgun-sfx-002.mp3",
    cock: "assets/extracted/audio/shotgun-sfx-003.mp3"
  };
  const cache = {};
  function playShotgunSfx(type, volume=1){
    try{
      const uri = SHOTGUN_SFX[type];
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
  window.playShotgunSfx = playShotgunSfx;
  window.__SHOTGUN_SFX = SHOTGUN_SFX;
})();
