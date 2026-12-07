/* ZeroCase v5.3.204 — character talent/skill definitions. Data owner only. */
(function(){'use strict';
  const common=[
    {id:'common_stamina',branch:'共通',tier:1,name:'體能訓練',type:'passive',cost:1,desc:'最大體力 +20。'},
    {id:'common_ap',branch:'共通',tier:2,name:'行動訓練',type:'passive',cost:3,req:'common_stamina',desc:'最大行動值 +1。'},
    {id:'common_firstaid',branch:'共通',tier:1,name:'急救知識',type:'passive',cost:1,desc:'建立醫療與生存向的共通成長選項。'},
    {id:'common_search',branch:'共通',tier:1,name:'搜索習慣',type:'passive',cost:1,desc:'建立探索與調查向的共通成長選項。'}
  ];
  const trees={
    maggie:{name:'麥琪',branches:[
      {name:'貼身連攜',nodes:[
        {id:'mag_close_shot',tier:1,name:'破綻判讀',type:'passive',cost:1,desc:'近戰命中後，本回合對同一敵人的下一次槍擊命中率 +10 個百分點；每回合一次。'},
        {id:'mag_gun_melee',tier:2,name:'致命節奏',type:'passive',cost:2,req:'mag_close_shot',desc:'擊殺任一敵人時恢復 10 體力；每回合一次。'},
        {id:'mag_pursuit',tier:3,name:'趁勝追擊',type:'active',cost:2,req:'mag_gun_melee',cooldown:2,staminaCost:10,desc:'消耗 10 體力，免費移動至上下左右相鄰的合法格位；冷卻 2 個自己的完整回合。'},
        {id:'mag_zero_range',tier:4,name:'交錯攻勢',type:'active',cost:3,req:'mag_pursuit',level:15,cooldown:3,staminaCost:50,desc:'可選自身周圍 5×5 範圍扣自身的 24 格敵人，含貼身格與斜角；先近戰，目標存活再依當前槍械規則射擊。強制瞄準槍需 2 行動值，其餘需 1；消耗 50 體力。'}]},
      {name:'閃避反擊',nodes:[
        {id:'mag_melee_instinct',tier:1,name:'近戰直覺',type:'passive',cost:1,desc:'面對近戰攻擊時具備反制基礎。'},
        {id:'mag_counter',tier:2,name:'本能反制',type:'active',cost:2,req:'mag_melee_instinct',cooldown:3,desc:'進入反制架勢直到下回合；第一次遭受近戰攻擊時有 70% 機率完全閃避並立即近戰反擊。'},
        {id:'mag_counter_stamina',tier:3,name:'借力反擊',type:'passive',cost:2,req:'mag_counter',desc:'成功閃避反擊後恢復 15 點體力。'},
        {id:'mag_counter_master',tier:4,name:'你先動手的',type:'passive',cost:3,req:'mag_counter_stamina',level:11,desc:'反制成功率提高至 90%，且每個敵人回合最多可成功反制 2 次。'}]},
      {name:'貼身生存',nodes:[
        {id:'mag_adrenaline',tier:1,name:'腎上腺素',type:'passive',cost:1,desc:'2 格內有敵人時，回合開始恢復 10 點體力。'},
        {id:'mag_grit',tier:2,name:'咬牙撐住',type:'passive',cost:2,req:'mag_adrenaline',desc:'生命低於 40% 時，受到的近戰傷害降低 15%。'},
        {id:'mag_breakthrough',tier:3,name:'突破',type:'active',cost:2,req:'mag_grit',cooldown:3,desc:'啟動後下一次移動不消耗行動值，用於快速進入貼身距離。'},
        {id:'mag_cornered',tier:4,name:'困獸',type:'passive',cost:3,req:'mag_breakthrough',level:11,desc:'生命低於 25% 時，本能反制冷卻縮短 1 回合，且回合開始恢復 10 點體力。'}]}
    ]},
    liao:{name:'了白',branches:[
      {name:'精準射擊',nodes:[
        {id:'liao_steady',tier:1,name:'穩定持槍',type:'passive',cost:1,desc:'槍械射擊傷害 +5%。'},
        {id:'liao_precision',tier:2,name:'精準射擊',type:'active',cost:2,req:'liao_steady',cooldown:2,desc:'消耗 1 行動值進行強化射擊，傷害 +30%。'},
        {id:'liao_weakpoint',tier:3,name:'弱點判讀',type:'passive',cost:2,req:'liao_precision',desc:'精準射擊再額外提高 15% 傷害。'},
        {id:'liao_deadline',tier:4,name:'致命射線',type:'passive',cost:3,req:'liao_weakpoint',level:11,desc:'精準射擊在完整射線下再提高 20% 傷害。'}]},
      {name:'火力控制',nodes:[
        {id:'liao_reload',tier:1,name:'熟練裝填',type:'passive',cost:1,desc:'完成裝填後恢復 5 點體力。'},
        {id:'liao_rapid',tier:2,name:'快速射擊',type:'active',cost:2,req:'liao_reload',cooldown:2,desc:'進行一次快速射擊；傷害 -20%，但本次射擊不消耗行動值。'},
        {id:'liao_rhythm',tier:3,name:'射擊節奏',type:'passive',cost:2,req:'liao_rapid',desc:'同回合第二次槍械射擊傷害 +15%。'},
        {id:'liao_cycle',tier:4,name:'火力循環',type:'passive',cost:3,req:'liao_rhythm',level:11,desc:'每回合第一次以槍械擊倒敵人時，下一次裝填不消耗行動值。'}]},
      {name:'戰術射手',nodes:[
        {id:'liao_los',tier:1,name:'射線意識',type:'passive',cost:1,desc:'完整射線下槍械傷害 +5%。'},
        {id:'liao_brace',tier:2,name:'架槍',type:'active',cost:2,req:'liao_los',cooldown:2,desc:'消耗 1 行動值進入架槍；下一次槍械射擊傷害 +25%，移動會解除。'},
        {id:'liao_highground',tier:3,name:'制高點',type:'passive',cost:2,req:'liao_brace',desc:'保留高處戰術專精節點，不改變既有高處射程規則。'},
        {id:'liao_perfectline',tier:4,name:'完美射線',type:'passive',cost:3,req:'liao_highground',level:11,desc:'架槍且具有完整射線時，下一次射擊再提高 20% 傷害。'}]}
    ]}
  };
  function nodes(character){const t=trees[character];return (t?t.branches.flatMap(b=>b.nodes.map(n=>Object.assign({branch:b.name},n))):[]).concat(common);}
  function get(character,id){return nodes(character).find(n=>n.id===id)||null;}
  window.ZERO_CASE_SKILL_REGISTRY=Object.freeze({version:'5.7.5',maxLevel:20,totalPoints:19,trees,common,nodes,get});
})();
