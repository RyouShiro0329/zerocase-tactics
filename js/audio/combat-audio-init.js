
// Mobile browsers require a user gesture before audio can play. Initialize/resume
// the Web Audio context on the first touch/click, then combat actions can sound.
(function(){
  let armed=false;
  function arm(){if(armed)return;const prepare=window.ZERO_CASE_COMBAT_AUDIO_CUES?.prepare;if(typeof prepare!=='function')return;prepare();armed=true;document.removeEventListener('pointerdown',arm);document.removeEventListener('keydown',arm);}
  document.addEventListener('pointerdown',arm,{passive:true});
  document.addEventListener('keydown',arm);
  // 不再對所有按鈕 click 自動播放音效。
  // 音效改由實際遊戲行為函式各自觸發，避免「點什麼都是腳步聲」。
})();
