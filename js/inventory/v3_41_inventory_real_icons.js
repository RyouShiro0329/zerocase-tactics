
(function(){
  function apply(){
    const map={ammo:'ammo',med:'med',save:'save'};
    document.querySelectorAll('#inventoryModal .item-row[onclick]').forEach(function(row){
      const m=row.getAttribute('onclick').match(/selectItem\('([^']+)'\)/); if(!m)return;
      const key=map[m[1]]; const src=window.ZERO_CASE_ITEM_ASSETS&&window.ZERO_CASE_ITEM_ASSETS[key];
      const img=row.querySelector('img'); if(img&&src){img.src=src;img.removeAttribute('data-original-src');}
    });
  }
  window.ZERO_CASE_REGISTER_INIT(apply);
  window.__applyZeroCaseInventoryIcons=apply;
})();
