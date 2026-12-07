
window.combatAudioEnabled=Number(localStorage.getItem("silent_ward_audio_volume")||"1.8")>0;
window.toggleCombatAudio=function(){
  window.combatAudioEnabled=!window.combatAudioEnabled;
  if(window.combatAudioEnabled)window.ZERO_CASE_COMBAT_AUDIO_CUES?.prepare?.();
};
