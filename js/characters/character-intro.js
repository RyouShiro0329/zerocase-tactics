
(function(){
  const $=id=>document.getElementById(id);
  const root=$('zeroCaseCharacterConfirm'), transition=$('zeroCaseTransition');
  const selectIntro=document.querySelector('.selectIntro');
  if(selectIntro)selectIntro.innerHTML='選擇調查者進入空白測試場。<b>選擇後，本次遊戲無法更換角色。</b>';
  const liaoStart=document.querySelector('.characterCard[data-character-id="liao"] .startPoint strong');if(liaoStart)liaoStart.textContent='空白測試場';
  const maggieStart=document.querySelector('.characterCard[data-character-id="maggie"] .startPoint strong');if(maggieStart)maggieStart.textContent='空白測試場';
  function portraitFor(id){
    const card=document.querySelector('.characterCard[data-character-id="'+id+'"] .charPhoto');
    return card ? getComputedStyle(card).backgroundImage : 'none';
  }
  window.showZeroCaseCharacterConfirm=function(id,c){
    if(!root)return;
    $('zcCharConfirmName').textContent=c.name;
    $('zcCharConfirmTitle').textContent=c.title;
    $('zcCharConfirmIntro').textContent=c.intro;
    $('zcCharConfirmMeta').innerHTML='初始地點：<b>'+c.place+'</b><br>專長：'+(id==='maggie'?'冷兵器、格鬥術':'槍械、遠距離射擊');
    $('zcCharConfirmPortrait').style.backgroundImage=portraitFor(id);
    root.dataset.characterId=id; root.classList.add('is-open'); root.setAttribute('aria-hidden','false');
    requestAnimationFrame(()=>root.classList.add('is-visible'));
  };
  function ensureNarrativeOverlay(){
    let overlay=$('zeroCaseNarrativeOverlay');
    if(!overlay){
      overlay=document.createElement('div');
      overlay.id='zeroCaseNarrativeOverlay';
      overlay.className='encounterOverlay zcNarrativeOverlay';
      overlay.setAttribute('aria-hidden','true');
      document.body.appendChild(overlay);
    }
    if(!$('zeroCaseNarrativeStyle')){
      const style=document.createElement('style');
      style.id='zeroCaseNarrativeStyle';
      style.textContent='.zcNarrativeOverlay .encounterCard{max-width:560px;text-align:left}.zcNarrativeOverlay .encounterTitle{text-align:center;font-size:clamp(30px,9vw,44px);letter-spacing:4px}.zcNarrativeOverlay .zcNarrativeBody{color:#c8c3b8;font-size:14px;line-height:1.8;white-space:pre-line}.zcNarrativeOverlay .zcNarrativeBody p{margin:0 0 12px}.zcNarrativeOverlay .encounterActions{margin-top:18px}';
      document.head.appendChild(style);
    }
    return overlay;
  }
  function escapeNarrativeText(value){
    return String(value??'').replace(/[&<>\"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[ch]));
  }
  window.showZeroCaseNarrative=function(options={}){
    return new Promise(resolve=>{
      const overlay=ensureNarrativeOverlay();
      const kicker=escapeNarrativeText(options.kicker||'ZeroCase / RECORD');
      const title=escapeNarrativeText(options.title||'調查紀錄');
      const body=Array.isArray(options.body)?options.body:[options.body||''];
      const bodyHtml=body.filter(Boolean).map(x=>'<p>'+escapeNarrativeText(x)+'</p>').join('');
      const button=escapeNarrativeText(options.buttonLabel||'關閉');
      overlay.innerHTML='<div class="encounterCard" role="dialog" aria-modal="true" aria-labelledby="zcNarrativeTitle"><div class="encounterKicker">'+kicker+'</div><h1 class="encounterTitle" id="zcNarrativeTitle">'+title+'</h1><div class="zcNarrativeBody">'+bodyHtml+'</div><div class="encounterActions"><button type="button" class="encounterEnterBtn" data-zc-narrative-close="1">'+button+'</button></div></div>';
      overlay.style.display='flex';overlay.setAttribute('aria-hidden','false');
      const close=()=>{overlay.style.display='none';overlay.setAttribute('aria-hidden','true');resolve(true);};
      const btn=overlay.querySelector('[data-zc-narrative-close]');
      if(btn){btn.addEventListener('click',close,{once:true});setTimeout(()=>{try{btn.focus({preventScroll:true});}catch(_){btn.focus();}},0);}
    });
  };
  window.showZeroCaseHotelOpening=function(){
    return window.showZeroCaseNarrative({
      kicker:'ZeroCase / PROLOGUE',
      title:'旅館',
      body:[
        '城市在一連串失蹤與異常感染事件後逐步失去秩序。通訊斷斷續續，官方留下的紀錄彼此矛盾，能追查的線索越來越少。',
        '目前唯一明確的線索指向這間仍有微弱電力的旅館。你必須先確認現場、找出可用資訊，再決定下一步。'
      ],
      buttonLabel:'進入旅館'
    });
  };
  function closeConfirm(){
    window.__zeroCaseCharacterPending=null;
    root.classList.remove('is-visible');
    setTimeout(()=>{root.classList.remove('is-open');root.setAttribute('aria-hidden','true');},300);
  }
  function begin(){
    const id=root.dataset.characterId; if(!id || window.__zeroCaseTransitionLock)return;
    window.__zeroCaseTransitionLock=true;
    // Start BGM only after the player explicitly confirms the character.
    // This click is the user gesture, so playback can begin before the black transition.
    try{if(window.startZeroCaseBGM)window.startZeroCaseBGM();}catch(e){}
    window.__zeroCaseCharacterPending=null;
    root.classList.remove('is-visible');
    setTimeout(()=>{
      root.classList.remove('is-open');root.setAttribute('aria-hidden','true');
      transition.classList.add('is-active');
      // Commit the character only after the confirmation is accepted.
      const fn=window.chooseCharacter;
      // The second call is intentionally guarded by __zeroCaseCharacterPending.
      window.__zeroCaseCharacterPending=id;
      try{if(typeof fn==='function')fn(id);}catch(e){console.error(e);}
      window.__zeroCaseCharacterPending=null;
      // Keep the screen completely black long enough to absorb the original touch/click.
      setTimeout(()=>{
        transition.classList.add('is-fading-in');
        setTimeout(()=>{
          transition.classList.remove('is-active','is-fading-in');
          window.__zeroCaseTransitionLock=false;
        },650);
      },900);
    },320);
  }
  $('zcCharConfirmBtn').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();begin();});
  $('zcCharCancelBtn').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();closeConfirm();});
  root.addEventListener('click',e=>{if(e.target===root || e.target.classList.contains('zcCharacterBackdrop')){e.preventDefault();e.stopPropagation();closeConfirm();}});
  // Hard input lock during the black transition: no touch/click can reach the next page.
  ['pointerdown','pointerup','touchstart','touchend','click'].forEach(type=>document.addEventListener(type,e=>{
    if(window.__zeroCaseTransitionLock){e.preventDefault();e.stopPropagation();}
  },true));
})();
