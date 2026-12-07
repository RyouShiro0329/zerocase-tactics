
(function(){
  const $=id=>document.getElementById(id);
  const detail=$('zcCharacterDetail'), body=$('zcDetailBody'), name=$('zcDetailName');
  const DATA={
    liao:{
      name:'了白', role:'事件調查員', place:'空白測試場',
      story:'了白長期處理與異常事件有關的委託。她習慣先確認出口、距離與視線，再決定是否接近目標。這次她循著一批互相矛盾的失蹤紀錄來到廢棄學校，校舍內留下的痕跡讓她很快察覺：這裡發生過的事情並沒有被完整記錄下來。',
      passive:'射擊專精', passiveDesc:'熟悉槍械與遠距離交戰。攻擊計算中的射擊加成 +12。',
      equipment:[['槍械','貝瑞塔 92F'],['近戰武器','野戰軍刀'],['頭部','無'],['胸部','調查員外套'],['腿部','長褲'],['足部','戰術靴']],
      items:[['生命值','200 / 200'],['體力','100 / 100'],['行動值','2 / 2'],['貝瑞塔彈匣','15 發'],['備用手槍彈','30 發'],['急救品','1'],['存檔緞帶','3']],
      skills:[['被動能力','射擊專精'],['射擊加成','+12'],['近戰加成','+0'],['起始地點','空白測試場']]
    },
    maggie:{
      name:'麥琪', role:'律師', place:'空白測試場',
      story:'麥琪是一名律師。她擅長處理法律案件，私下卻有著在地下格鬥場打擂台的興趣。長期的實戰讓她對距離、重心與對手的攻擊節奏有著異常敏銳的判斷。她使用的「冠軍指虎」並非普通裝備，而是在一次地下擂台賽中贏來的戰利品。這次踏進旅館，她原本只想找出案件的真相，卻很快發現這裡需要的，可能不是一紙法律文件，而是她在擂台上學會的生存本能。',
      passive:'纏鬥', passiveDesc:'自己回合近戰命中後，整次攻擊結算完成可免費移動至上下左右相鄰的合法格位一次；每回合最多一次。',
      equipment:[['槍械','貝瑞塔 92F、雷明頓 870'],['近戰武器','冠軍指虎'],['頭部','無'],['胸部','律師外套'],['腿部','長褲'],['足部','戰術靴']],
      items:[['生命值','200 / 200'],['體力','100 / 100'],['行動值','2 / 2'],['貝瑞塔彈匣','15 發'],['870 彈倉','8 發'],['備用手槍彈','30 發'],['備用霰彈','30 發'],['急救品','1'],['存檔緞帶','3']],
      skills:[['被動能力','纏鬥'],['近戰加成','+0'],['射擊加成','+0'],['起始地點','空白測試場']]
    }
  };
  function renderDetail(id){
    const d=DATA[id]||DATA.maggie;
    name.textContent=d.name+'｜詳細資料';
    body.innerHTML=
      '<section class="zcDetailSection"><h3>背景故事</h3><p>'+d.story+'</p></section>'+
      '<section class="zcDetailSection"><h3>被動能力</h3><p><b style="color:#e0d7bf">'+d.passive+'</b><br>'+d.passiveDesc+'</p></section>'+
      '<section class="zcDetailSection"><h3>初始裝備</h3><div class="zcDetailGrid">'+d.equipment.map(x=>'<div class="zcDetailItem"><b>'+x[0]+'</b>'+x[1]+'</div>').join('')+'</div></section>'+
      '<section class="zcDetailSection"><h3>初始狀態／道具</h3><div class="zcDetailGrid">'+d.items.map(x=>'<div class="zcDetailItem"><b>'+x[0]+'</b>'+x[1]+'</div>').join('')+'</div></section>'+
      '<section class="zcDetailSection"><h3>角色資料</h3><div class="zcDetailGrid">'+d.skills.map(x=>'<div class="zcDetailItem"><b>'+x[0]+'</b>'+x[1]+'</div>').join('')+'</div></section>';
  }
  function openDetail(){
    const id=$('zeroCaseCharacterConfirm').dataset.characterId; if(!id)return;
    renderDetail(id); detail.classList.add('is-open'); detail.setAttribute('aria-hidden','false'); body.scrollTop=0;
  }
  function closeDetail(){detail.classList.remove('is-open');detail.setAttribute('aria-hidden','true');}
  const btn=$('zcCharDetailBtn'), close=$('zcDetailClose');
  if(btn)btn.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();openDetail();});
  if(close)close.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();closeDetail();});
  if(detail)detail.addEventListener('click',e=>{if(e.target===detail){e.preventDefault();e.stopPropagation();closeDetail();}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&detail&&detail.classList.contains('is-open'))closeDetail();});
})();
