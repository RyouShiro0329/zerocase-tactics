
(function(){
  const MEDICAL_USE_SFX = {
    heal: "assets/audio/medical/heal-use.wav",
    bottleMedicine: "assets/audio/medical/bottle-medicine-use.wav"
  };
  function playMedicalUseSfx(kind,volume=.78){
    const uri=MEDICAL_USE_SFX[kind];if(!uri)return false;
    try{
      const master=Math.max(0,Math.min(1,Number(localStorage.getItem('silent_ward_audio_volume')||'1')));
      if(master<=0)return false;
      const a=new Audio(uri);a.preload='auto';a.volume=Math.max(0,Math.min(1,Number(volume)||.78))*master;
      const result=a.play();if(result&&result.catch)result.catch(()=>{});return true;
    }catch(e){return false;}
  }
  window.playMedicalUseSfx=playMedicalUseSfx;
  const LOCAL_SFX = {
    bossEntrance: "assets/audio/enemies/boss/boss-entrance-v5.10.6.wav",
    owlchiefRadio: "assets/audio/enemies/boss/owlchief-radio-v5.10.6.wav",
    experimentAttack: "assets/audio/enemies/zombies/experiment-attack.wav",
    incubatorThrow: "assets/audio/enemies/zombies/incubator-throw.wav",
    incubatorFall: "assets/audio/enemies/zombies/incubator-fall.wav",
    investigateRummage: "assets/extracted/audio/local-sfx-registry-003.mp3",
    stairsUp: "assets/extracted/audio/local-sfx-registry-004.mp3",
    zipper: "assets/extracted/audio/local-sfx-registry-005.mp3",
    footstep: "assets/extracted/audio/local-sfx-registry-006.mp3",
    zombieFootstep: "assets/audio/enemies/zombies/footstep-v5.10.9.wav",
    drawerOpen: "assets/extracted/audio/local-sfx-registry-007.mp3",
    itemPickup: "assets/extracted/audio/local-sfx-registry-008.mp3",
    oldHunterFire: "assets/audio/enemies/oldhunter/oldhunter_rifle_fire.mp3",
    model70Casing: "assets/audio/player/model70-casing.wav",
    oldHunterBolt: "assets/audio/enemies/oldhunter/oldhunter_bolt_load.mp3"
  };
  const cache = {};
  function prepareLocalSfx(){
    for(const [name,uri] of Object.entries(LOCAL_SFX)){if(cache[name])continue;try{const audio=new Audio(uri);audio.preload='auto';audio.load();cache[name]=audio;}catch(e){return false;}}
    return true;
  }
  function playLocalSfx(name, volume=1, afterEnded, synchronised=false){
    try{
      const uri = LOCAL_SFX[name];
      if(!uri) return;
      const master=synchronised?Math.max(0,Number(localStorage.getItem('silent_ward_audio_volume')||'1')):1;
      if(synchronised&&(master<=0||window.combatAudioEnabled===false))return null;
      // 同步演出使用獨立播放handle，取消時不停止其他使用者的既有快取聲音。
      let a = afterEnded||synchronised ? null : cache[name];
      if(!a){
        a = new Audio(uri);
        a.preload = "auto";
        if(!afterEnded&&!synchronised) cache[name] = a;
      }
      if(afterEnded) a.addEventListener("ended", afterEnded, {once:true});
      a.currentTime = 0;
      a.volume = Math.max(0, Math.min(1, volume * 0.8 * master));
      const p = a.play();
      if(synchronised)return {
        started:Promise.resolve(p).then(()=>true,()=>false),
        stop:()=>{try{a.pause();a.currentTime=0;}catch(_){}}
      };
      if(p && p.catch) p.catch(()=>{});
    }catch(e){}
  }
  window.playLocalSfx = playLocalSfx;
  window.__LOCAL_SFX = LOCAL_SFX;

  const bossOpenings=new WeakSet(),radioRounds=new WeakMap();
  function playCombatCue(name,volume,duration){
    const map=window.S?.combatMap;if(!window.S?.combat||!map)return null;
    const handle=playLocalSfx(name,volume,null,true);if(!handle)return null;
    let interval=null,deadline=null,stopped=false;const stop=()=>{if(stopped)return;stopped=true;clearInterval(interval);clearTimeout(deadline);handle.stop();};
    interval=setInterval(()=>{if(!window.S?.combat||window.S.combatMap!==map||window.S.hp<=0)stop();},100);deadline=setTimeout(stop,duration+150);handle.started.then(ok=>{if(!ok)stop();});return handle;
  }
  function playBossOpening(){const S=window.S,map=S?.combatMap;if(!S?.combat||!map||bossOpenings.has(map)||!(S.enemies||[]).some(e=>Number(e.hp)>0&&(e.rank||window.ZERO_CASE_ENEMY_REGISTRY?.get?.(e.type)?.rank)==='boss'))return false;bossOpenings.add(map);return !!playCombatCue('bossEntrance',1,6000);}
  function playBossRadio(enemy){const map=window.S?.combatMap,round=Number(window.SW?.round||1),old=radioRounds.get(enemy);if(!map||!enemy||old?.map===map&&old.round===round)return false;radioRounds.set(enemy,{map,round});if(window.ZERO_CASE_NOISE?.canPlayAction?.(Number(enemy.slot),4)===false)return false;return !!playCombatCue('owlchiefRadio',window.ZERO_CASE_NOISE?.actionVolume?.(Number(enemy.slot),4)??1,1500);}
  function playZombieStep(enemy,gain=1){if(!enemy||Number(enemy.hp)<=0||!window.ZERO_CASE_ENEMY_REGISTRY?.isInfected?.(enemy))return false;return !!playCombatCue('zombieFootstep',.55*gain,706);}
  window.ZERO_CASE_COMBAT_AUDIO_CUES=Object.freeze({owner:'js/audio/local-sfx-registry.js',prepare:prepareLocalSfx,opening:playBossOpening,radio:playBossRadio,step:playZombieStep});

  // Explicit hooks for the current game actions, without replacing their controllers.
  document.addEventListener("click", function(ev){
    const el = ev.target.closest("button,[role='button'],a");
    if(!el) return;
    // Inventory item selection buttons contain the full item description in their
    // textContent. Keywords such as 「取得」 describe mechanics, not a pickup action.
    // Never infer local pickup SFX from inventory selectItem content.
    if(el.dataset?.zcAction === "selectItem" && el.closest("#inventoryModal")) return;

    const label = (el.textContent || "").trim();

    // Floor-transition sounds are triggered by moveTo(), not by button labels,
    // so they cannot double-play or confuse ordinary buttons with stair travel.
    if(/抽屜/.test(label)) playLocalSfx("drawerOpen", 1);
    else if(/拾取|取得|拿取|撿取/.test(label)) playLocalSfx("itemPickup", 1);
  }, true);
})();
