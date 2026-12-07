
(function(){
  const BGM_URI = "assets/extracted/audio/bgm-registry-001.ogg";
  let bgm = null;
  function startZeroCaseBGM(){
    try{
      if(bgm && !bgm.paused) return;
      if(!bgm){
        bgm = new Audio(BGM_URI);
        bgm.preload = "auto";
        bgm.loop = true;
        bgm.playsInline = true;
        bgm.volume = 1.0;
        window.__ZERO_CASE_BGM = bgm;
      }
      const p = bgm.play();
      if(p && p.catch) p.catch(function(){});
    }catch(e){}
  }
  window.startZeroCaseBGM = startZeroCaseBGM;
})();
