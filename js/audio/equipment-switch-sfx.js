/* ZeroCase v5.7.5 — canonical equipment / weapon switch SFX owner. */
(function(){'use strict';
const EQUIPMENT_SWITCH_URI="assets/audio/ui/equipment-switch.wav";
function playEquipmentSwitchSfx(volume=.72){
  try{
    const master=Math.max(0,Math.min(1,Number(localStorage.getItem('silent_ward_audio_volume')||'1')));
    if(master<=0)return false;
    const a=new Audio(EQUIPMENT_SWITCH_URI);a.preload='auto';a.volume=Math.max(0,Math.min(1,Number(volume)||.72))*master;
    const p=a.play();if(p&&p.catch)p.catch(()=>{});return true;
  }catch(e){return false;}
}
window.ZERO_CASE_EQUIPMENT_SWITCH_SFX={version:'5.7.5',play:playEquipmentSwitchSfx};
window.playEquipmentSwitchSfx=playEquipmentSwitchSfx;
})();
