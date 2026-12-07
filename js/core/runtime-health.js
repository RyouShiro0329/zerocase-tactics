/* ZeroCase v5.3.200 — visible runtime dependency and event-owner health gate. */
(function(){
  'use strict';
  function inspect(){
    const required=[
      ['初始化註冊器',()=>typeof window.ZERO_CASE_REGISTER_INIT==='function'],
      ['核心介面',()=>typeof window.openInventory==='function'&&typeof window.openStatus==='function'],
      ['共享狀態契約',()=>!!window.S&&window.S===S&&typeof window.ZERO_CASE_RENDERERS?.inventory==='function'],
      ['狀態與醫療系統',()=>typeof window.ZERO_CASE_STATUS?.renderStatusModal==='function'&&typeof window.ZERO_CASE_STATUS?.renderSupplies==='function'],
      ['統一 UI 控制器',()=>!!window.SW_UI],
      ['模組化事件核心',()=>!!window.ZERO_CASE_MODULAR],
      ['單一事件路由',()=>window.ZERO_CASE_EVENT_ROUTER?.owner==='js/core/modular-core-v4.js'&&document.getElementById('app')?.dataset.zcInputOwner==='js/core/modular-core-v4.js'&&document.documentElement.dataset.zcModalOwner==='js/core/modular-core-v4.js'],
      ['角色選擇事件',()=>window.ZERO_CASE_CHARACTER_INPUT?.owner==='js/characters/character-selection-input.js'&&document.getElementById('characterSelect')?.dataset.zcInputOwner==='js/characters/character-selection-input.js'],
      ['探索控制器',()=>typeof window.toggleInvestigate==='function'&&typeof window.zcMoveTo==='function'&&typeof window.investigate==='function'],
      ['基地系統',()=>typeof window.ZERO_CASE_BASE?.build==='function'&&typeof window.ZERO_CASE_BASE?.isHighGround==='function'],
      ['可變尺寸地形系統',()=>window.ZERO_CASE_TERRAIN?.TOTAL===1600&&window.ZERO_CASE_TERRAIN?.RANDOM_ROWS===40&&window.ZERO_CASE_TERRAIN?.RANDOM_COLS===40&&typeof window.ZERO_CASE_TERRAIN?.dimensions==='function'&&typeof window.ZERO_CASE_TERRAIN?.generateMap==='function'],
      ['武器資料 Registry',()=>window.ZERO_CASE_WEAPON_REGISTRY?.version==='5.12.1'&&window.ZERO_CASE_WEAPON_REGISTRY?.range?.('貝瑞塔 92F')===5&&window.ZERO_CASE_WEAPON_REGISTRY?.range?.('HK MP5 衝鋒槍')===6&&window.ZERO_CASE_WEAPON_REGISTRY?.range?.('雷明頓 870')===4],
      ['道具資料 Registry',()=>window.ZERO_CASE_ITEM_REGISTRY?.version==='5.12.1'&&window.ZERO_CASE_ITEM_REGISTRY?.owner==='js/items/item-registry.js'&&Object.keys(window.ZERO_CASE_ITEM_REGISTRY.definitions||{}).length>=21&&!!window.ZERO_CASE_ITEM_REGISTRY.get?.('fal')&&!!window.ZERO_CASE_ITEM_REGISTRY.get?.('ammo762')],
      ['背包格位 owner',()=>window.ZERO_CASE_INVENTORY_SLOTS?.owner==='js/inventory/inventory-grid.js'&&window.ZERO_CASE_INVENTORY_SLOTS?.capacity===20&&typeof window.ZERO_CASE_INVENTORY_SLOTS?.canAccept==='function'],
      ['敵人資料 Registry',()=>window.ZERO_CASE_ENEMY_REGISTRY?.version==='5.12.1'&&window.ZERO_CASE_ENEMY_REGISTRY?.owner==='js/enemies/enemy-registry.js'&&(()=>{const r=window.ZERO_CASE_ENEMY_REGISTRY,ids=Object.keys(r.definitions||{});return ids.length>0&&['get','profile','create'].every(k=>typeof r[k]==='function')&&ids.every(id=>r.get(id)===r.definitions[id]&&!!r.profile(id)?.family)&&Object.values(r.spawnPools||{}).length>0&&Object.values(r.spawnPools).every(pool=>Array.isArray(pool)&&pool.length>0&&pool.every(id=>ids.includes(id)));})()],
      ['Model 500 射擊與瞄準',()=>window.ZERO_CASE_WEAPON_REGISTRY?.get?.('sw_model500')?.combat?.requiresAim===false&&typeof window.playerAim==='function'&&typeof window.ZERO_CASE_MODEL500_TRAJECTORY?.targets==='function'&&typeof window.playModel500ShotFx==='function'],
      ['Model 70 破甲狙擊',()=>window.ZERO_CASE_WEAPON_REGISTRY?.get?.('win_model70')?.combat?.armorPiercing===true&&window.ZERO_CASE_WEAPON_REGISTRY?.get?.('win_model70')?.combat?.requiresAim===true&&typeof window.playModel70ShotFx==='function'],
      ['射程與射線規則',()=>typeof window.ZERO_CASE_COMBAT_RULES?.canShoot==='function'&&window.ZERO_CASE_COMBAT_RULES?.weaponRange?.('pistol')===5],
      ['戰鬥核心單一入口',()=>window.ZERO_CASE_COMBAT?.owner==='js/combat/combat-controller.js'&&['renderCombat','startCombat','selectCombatTarget','playerMove','targetIsGunValid','combatHasLineOfSight','enemyTurn'].every(name=>typeof window[name]==='function'&&typeof window.ZERO_CASE_COMBAT.provider(name)==='function')],
      ['版本化存檔系統',()=>Number.isInteger(window.ZERO_CASE_SAVE_SYSTEM?.schemaVersion)&&window.ZERO_CASE_SAVE_SYSTEM.schemaVersion>=1&&typeof window.ZERO_CASE_SAVE_SYSTEM?.save==='function'&&typeof window.ZERO_CASE_SAVE_SYSTEM?.load==='function'],
      ['世界狀態 owner',()=>window.ZERO_CASE_WORLD_STATE?.version==='5.3.282'&&window.ZERO_CASE_WORLD_STATE?.owner==='js/world/world-state.js'],
      ['材料 Registry',()=>window.ZERO_CASE_MATERIAL_REGISTRY?.version==='5.3.282'&&window.ZERO_CASE_MATERIAL_REGISTRY?.owner==='js/crafting/material-registry.js'&&window.ZERO_CASE_MATERIAL_REGISTRY?.ids?.length===6],
      ['配方 Registry',()=>window.ZERO_CASE_RECIPE_REGISTRY?.version==='5.7.5'&&window.ZERO_CASE_RECIPE_REGISTRY?.owner==='js/crafting/recipe-registry.js'&&window.ZERO_CASE_RECIPE_REGISTRY?.ids?.length===4],
      ['製作執行 owner',()=>window.ZERO_CASE_CRAFTING?.version==='5.3.324'&&window.ZERO_CASE_CRAFTING?.owner==='js/crafting/crafting-system.js'&&typeof window.ZERO_CASE_CRAFTING?.inspect==='function'&&typeof window.ZERO_CASE_CRAFTING?.craft==='function'],
      ['安全屋升級 Registry',()=>window.ZERO_CASE_SAFEHOUSE_UPGRADE_REGISTRY?.version==='5.3.324'&&window.ZERO_CASE_SAFEHOUSE_UPGRADE_REGISTRY?.owner==='js/safehouse/safehouse-upgrade-registry.js'&&window.ZERO_CASE_SAFEHOUSE_UPGRADE_REGISTRY?.ids?.includes('ammo_reloading_press')],
      ['安全屋狀態 owner',()=>window.ZERO_CASE_SAFEHOUSE_STATE?.version==='5.3.324'&&window.ZERO_CASE_SAFEHOUSE_STATE?.owner==='js/safehouse/safehouse-state.js'],
      ['安全屋流程 owner',()=>window.ZERO_CASE_SAFEHOUSE?.version==='5.3.324'&&window.ZERO_CASE_SAFEHOUSE?.owner==='js/safehouse/safehouse-controller.js'],
      ['安全屋儲物 owner',()=>window.ZERO_CASE_STORAGE?.version==='5.3.324'&&window.ZERO_CASE_STORAGE?.owner==='js/safehouse/storage-state.js'],
      ['安全屋備忘錄 owner',()=>window.ZERO_CASE_MEMO?.version==='5.3.282'&&window.ZERO_CASE_MEMO?.owner==='js/safehouse/memo-state.js'],
      ['行動值與體力 owner',()=>window.ZERO_CASE_PLAYER_ACTIONS?.owner==='js/combat/player-action-system.js'&&typeof window.ZERO_CASE_PLAYER_ACTIONS?.consume==='function'],
      ['戰爭迷霧 owner',()=>window.ZERO_CASE_VISIBILITY?.owner==='js/combat/visibility-system.js'&&typeof window.ZERO_CASE_VISIBILITY?.snapshot==='function']
    ];
    const missing=required.filter(item=>{try{return !item[1]();}catch(_){return true;}}).map(item=>item[0]);
    const report=Object.freeze({version:'5.3.200',ok:missing.length===0,missing:Object.freeze(missing.slice())});
    window.ZERO_CASE_RUNTIME_HEALTH=report;
    if(report.ok){console.info('[ZeroCase] runtime health OK',report);return report;}
    console.error('[ZeroCase] runtime dependency missing',missing);
    if(document.getElementById('zeroCaseRuntimeFailure'))return report;
    const box=document.createElement('div');box.id='zeroCaseRuntimeFailure';box.setAttribute('role','alert');
    box.style.cssText='position:fixed;left:12px;right:12px;top:12px;z-index:2147483647;padding:12px;border:1px solid #b54848;background:#1a0909;color:#ffe6e0;font:14px/1.55 sans-serif;box-shadow:0 4px 20px #000';
    box.textContent='遊戲模組載入不完整：'+missing.join('、')+'。請改用完整版本重新開啟。';
    document.body.appendChild(box);return report;
  }
  window.ZERO_CASE_RUN_HEALTH_CHECK=inspect;
  if(typeof window.ZERO_CASE_REGISTER_INIT==='function')window.ZERO_CASE_REGISTER_INIT(inspect);
  else if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inspect,{once:true});else inspect();
})();
