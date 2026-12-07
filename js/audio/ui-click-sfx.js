
(function(){
  const UI_CLICK_URI = "assets/extracted/audio/ui-click-sfx-001.wav";
  let clickAudio = null;
  function playGenericUiClick(){
    try{
      const vol = Math.max(0, Math.min(1, Number(localStorage.getItem("silent_ward_audio_volume") || "1.8"))) * 0.28;
      if(vol <= 0) return;
      if(!clickAudio){
        clickAudio = new Audio(UI_CLICK_URI);
        clickAudio.preload = "auto";
      }
      clickAudio.currentTime = 0;
      clickAudio.volume = Math.min(1, vol);
      const p = clickAudio.play();
      if(p && p.catch) p.catch(()=>{});
    }catch(e){}
  }
  window.playGenericUiClick = playGenericUiClick;

  function shouldUseGenericClick(btn){
    if(!btn || btn.disabled) return false;
    if(btn.dataset && btn.dataset.openInventory==='1') return false;
    if(btn.dataset?.zcAction==='selectItem' && btn.closest('#inventoryModal')) return false;

    // Combat buttons: only menus, target-selection return, and other UI-only
    // controls get the generic click. Actual actions keep their own SFX.
    const combat = btn.closest("#combat");
    if(combat){
      const menu = btn.dataset.combatMenu;
      const action = btn.dataset.combatAction;
      const target = btn.dataset.combatTarget;
      const back = btn.dataset.combatBack;

      if(menu != null) return true;
      if(back != null) return true;
      if(target != null) return false;

      if(action){
        if(action === "openEquipment" ||
           action === "openStatus" ||
           action === "openCombatInventory") return false;
        if(action === "playerMelee" ||
           action === "playerGun" ||
           action === "playerGuard" ||
           action === "playerCover" ||
           action === "playerReload" ||
           action === "playerRetreat" ||
           action === "playerInteract" ||
           action.indexOf("move:") === 0) return false;
        return true;
      }
      return false;
    }

    const code = btn.getAttribute("onclick") || "";

    // These controls already have / are intended to have a dedicated sound.
    if(/openInventory|closeInventory|investigate\(|moveTo\(|saveGame\(|play[A-Z]|useSelectedItem\(|changeEquipment\(|closeStatus|closeEquipment|closeAudioSettings/.test(code)){
      return false;
    }

    // Modal backdrops are not buttons; character selection and ordinary UI
    // buttons can use the generic click.
    return true;
  }

  document.addEventListener("click", function(ev){
    const btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
    if(!btn || !shouldUseGenericClick(btn)) return;
    playGenericUiClick();
  }, true);
})();
