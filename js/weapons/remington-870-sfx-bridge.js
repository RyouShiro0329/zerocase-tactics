
(function(){
  window.fireRemington870Sfx = function(){
    // 開火只播放槍聲；pump/cock 僅在真正的裝填行為時播放，避免誤認成開槍後自動裝填。
    if(window.playShotgunSfx) window.playShotgunSfx("fire", 1);
  };
  window.reloadRemington870Sfx = function(){
    if(window.playShotgunSfx) window.playShotgunSfx("cock", 1);
  };
})();
