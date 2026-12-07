
(function(){
  const DEATH_SFX = "assets/extracted/audio/death-and-stairs-sfx-001.mp3";
  let deathAudio = null;
  function playDeathSfx(){
    try{
      if(!deathAudio){
        deathAudio = new Audio(DEATH_SFX);
        deathAudio.preload = "auto";
      }
      const vol = Number(localStorage.getItem("silent_ward_audio_volume") || "1.8");
      deathAudio.currentTime = 0;
      deathAudio.volume = Math.max(0, Math.min(1, vol * 0.9 * 0.8));
      const p = deathAudio.play();
      if(p && p.catch) p.catch(()=>{});
    }catch(e){}
  }
  // 上樓／下樓統一使用目前既有的樓梯音效，不再分兩套。
  window.playFloorTransitionSound = function(fromRoom,toRoom){
    try{
      const from=ROOM_FLOOR[fromRoom], to=ROOM_FLOOR[toRoom];
      if(from==null || to==null || from===to) return;
      if(window.playLocalSfx && window.__LOCAL_SFX && window.__LOCAL_SFX.stairsUp){
        window.playLocalSfx("stairsUp",1);
      }
    }catch(e){}
  };
  // 敵人與主角死亡共用同一組：先血液，再倒地。
  window.playEnemyDeathSound = playDeathSfx;
  window.playPlayerDeathSound = playDeathSfx;
  try{ playEnemyDeathSound = playDeathSfx; }catch(e){}
  try{ playPlayerDeathSound = playDeathSfx; }catch(e){}
  window.playDeathSfx = playDeathSfx;
})();
