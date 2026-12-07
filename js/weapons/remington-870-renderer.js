
(function(){
  function getAssets(){
    return window.ZERO_CASE_ASSETS && window.ZERO_CASE_ASSETS.remington870;
  }
  window.renderRemington870Visual = function(target, ammo){
    const a = getAssets();
    if(!a || !target) return;
    target.innerHTML = "";
    const box = document.createElement("div");
    box.className = ammo ? "zero-case-ammo-visual" : "zero-case-weapon-visual";
    const img = document.createElement("img");
    img.src = ammo ? a.ammoImage : a.weaponImage;
    img.alt = "";
    box.appendChild(img);
    target.appendChild(box);
  };
})();
