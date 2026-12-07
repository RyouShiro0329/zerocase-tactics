
(function(){
  // 舊版 scroll listener 會在程式鏡頭動畫／renderCombat 時擅自改寫 cameraSlot，
  // 在部分手機尺寸下會把鏡頭錯誤推到第 29 格。現在鏡頭狀態只由戰鬥鏡頭模組
  // 與玩家真正的手動拖曳更新，禁止瀏覽器 scroll 事件反推鏡頭位置。
  function init(){
    const vp=document.getElementById('gridViewport');
    if(!vp || vp.dataset.v582Ready==='1')return;
    vp.dataset.v582Ready='1';
  }
  window.ZERO_CASE_REGISTER_INIT(init);
})();
