(function(){
  'use strict';
  const OWNER='js/ui/exploration-viewport-controller.js';
  const CLASS='zcExplorationViewportMode';
  const STYLE_ID='zeroCaseExplorationViewportV242';
  let active=false;
  let scheduled=false;

  function byId(id){return document.getElementById(id);}
  function visible(el){
    if(!el)return false;
    const style=getComputedStyle(el);
    return style.display!=='none' && style.visibility!=='hidden';
  }
  function shouldActivate(){
    const app=byId('app'), select=byId('characterSelect'), combat=byId('combat');
    return !!window.S?.character && visible(app) && !visible(select) && !visible(combat) && !document.body.classList.contains('combatMode');
  }
  function sizeWorldMap(){
    if(!active)return;
    const host=byId('navOptions'),map=host?.querySelector('.worldMapViewport');
    if(!host||!map)return;
    const size=Math.floor(Math.min(host.clientWidth||0,host.clientHeight||0));
    if(size>0)map.style.setProperty('--zc-world-runtime-size',size+'px');
  }
  function resetOuterScroll(){
    try{window.scrollTo(0,0);}catch(e){}
    const root=document.scrollingElement||document.documentElement;
    if(root)root.scrollTop=0;
    if(document.body)document.body.scrollTop=0;
    const app=byId('app');if(app)app.scrollTop=0;
  }
  function tagLayoutNodes(){
    const log=byId('log');
    const eventCard=log?.closest('.card');
    if(eventCard)eventCard.classList.add('zcEventCard');
  }
  function sync(){
    scheduled=false;
    tagLayoutNodes();
    const next=shouldActivate();
    if(next===active){
      if(next)requestAnimationFrame(()=>{resetOuterScroll();sizeWorldMap();});
      return;
    }
    active=next;
    document.body.classList.toggle(CLASS,active);
    if(active)requestAnimationFrame(()=>{resetOuterScroll();sizeWorldMap();});
  }
  function queueSync(){
    if(scheduled)return;
    scheduled=true;
    requestAnimationFrame(sync);
  }
  function installStyle(){
    if(byId(STYLE_ID))return;
    const style=document.createElement('style');
    style.id=STYLE_ID;
    style.textContent=`
/* v5.3.266 — 手機一般探索頁專屬 viewport owner。只在角色已選、非戰鬥的一般頁啟用。 */
@media (max-width: 620px){
  body.${CLASS}{
    position:fixed!important;inset:0!important;
    width:100%!important;height:100dvh!important;min-height:0!important;
    overflow:hidden!important;overscroll-behavior:none!important;
  }
  body.${CLASS} #app{
    width:100%!important;max-width:760px!important;
    height:100dvh!important;min-height:0!important;max-height:100dvh!important;
    margin:0 auto!important;display:flex!important;flex-direction:column!important;
    overflow:hidden!important;
  }
  body.${CLASS} #app>header{
    flex:0 0 clamp(64px,8.5dvh,76px)!important;
    height:auto!important;min-height:0!important;
    padding:8px 14px!important;overflow:hidden!important;
  }
  body.${CLASS} #app>.stats{display:none!important;}
  body.${CLASS} #app>main{
    flex:1 1 auto!important;min-height:0!important;height:auto!important;
    display:grid!important;
    grid-template-rows:minmax(92px,clamp(96px,18dvh,138px)) minmax(0,1fr) auto!important;
    gap:6px!important;
    padding:6px 10px max(6px,env(safe-area-inset-bottom))!important;
    overflow:hidden!important;
  }
  body.${CLASS} #app>main>.locationCard,
  body.${CLASS} #app>main>.legacyUtilityCard{display:none!important;}
  body.${CLASS} #app>main>.zcEventCard{
    grid-row:1!important;min-width:0!important;min-height:0!important;height:auto!important;
    margin:0!important;padding:7px 10px!important;
    display:flex!important;flex-direction:column!important;overflow:hidden!important;
  }
  body.${CLASS} #app>main>.zcEventCard>.title{
    flex:0 0 auto!important;font-size:clamp(16px,4.7vw,20px)!important;line-height:1.15!important;
    margin-bottom:5px!important;
  }
  body.${CLASS} #app>main>.zcEventCard>#log{
    flex:1 1 auto!important;height:auto!important;min-height:0!important;max-height:none!important;
    overflow-y:auto!important;overscroll-behavior:contain!important;
    padding:6px 8px!important;font-size:clamp(11px,3.2vw,13px)!important;line-height:1.4!important;
  }
  body.${CLASS} #app>main>.locationMenu{
    grid-row:2!important;min-height:0!important;height:auto!important;max-height:none!important;
    margin:0!important;padding:7px 10px!important;
    display:flex!important;flex-direction:column!important;overflow:hidden!important;
  }
  body.${CLASS} #app>main>.locationMenu>.title{
    flex:0 0 auto!important;font-size:clamp(15px,4.4vw,18px)!important;line-height:1.15!important;
  }
  body.${CLASS} #app>main>.locationMenu>.locationDescription{
    flex:0 0 auto!important;min-height:0!important;max-height:32px!important;
    margin:3px 0 5px!important;font-size:clamp(10px,3vw,12px)!important;line-height:1.3!important;
    overflow:hidden!important;
  }
  body.${CLASS} #app>main>.locationMenu>.navOptions{
    flex:1 1 auto!important;min-height:0!important;height:auto!important;max-height:none!important;
    display:flex!important;align-items:center!important;justify-content:center!important;
    overflow:hidden!important;
  }
  body.${CLASS} .worldMapViewport{
    width:var(--zc-world-runtime-size,100%)!important;height:var(--zc-world-runtime-size,100%)!important;max-width:100%!important;max-height:100%!important;
    min-width:0!important;min-height:0!important;aspect-ratio:1/1!important;
    margin:0 auto!important;overflow:auto!important;flex:0 1 auto!important;
  }
  body.${CLASS} .worldMapGrid{
    width:200%!important;height:200%!important;
    grid-template-columns:repeat(10,1fr)!important;grid-template-rows:repeat(10,1fr)!important;
  }
  body.${CLASS} #exploreBottomNav{
    grid-row:3!important;position:relative!important;bottom:auto!important;z-index:40!important;
    width:100%!important;min-height:0!important;margin:0!important;padding:5px!important;
    display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;
    gap:5px!important;overflow:hidden!important;
  }
  body.${CLASS} #exploreBottomNav button{
    min-height:clamp(41px,5.8dvh,50px)!important;height:auto!important;padding:5px 3px!important;
  }
  body.${CLASS} #exploreBottomNav .bottomNavEn{margin-bottom:3px!important;font-size:8px!important;}
  body.${CLASS} #exploreBottomNav b{font-size:clamp(12px,3.8vw,15px)!important;}
}
@media (max-width:620px) and (max-height:700px){
  body.${CLASS} #app>header{flex-basis:60px!important;padding-block:6px!important;}
  body.${CLASS} #app>main{
    grid-template-rows:minmax(82px,15dvh) minmax(0,1fr) auto!important;
    gap:4px!important;padding-top:4px!important;
  }
  body.${CLASS} #app>main>.zcEventCard{padding:5px 8px!important;}
  body.${CLASS} #app>main>.locationMenu{padding:5px 8px!important;}
  body.${CLASS} #exploreBottomNav{gap:4px!important;padding:4px!important;}
  body.${CLASS} #exploreBottomNav button{min-height:39px!important;padding:4px 2px!important;}
}
body.combatMode.${CLASS} #app{display:none!important;}
`;
    document.head.appendChild(style);
  }
  function init(){
    installStyle();
    tagLayoutNodes();
    const targets=[document.body,byId('app'),byId('characterSelect'),byId('combat')].filter(Boolean);
    if(typeof MutationObserver!=='undefined'){
      const observer=new MutationObserver(queueSync);
      targets.forEach(el=>observer.observe(el,{attributes:true,attributeFilter:['style','class','hidden']}));
      const nav=byId('navOptions');if(nav)observer.observe(nav,{childList:true});
    }
    if(typeof ResizeObserver!=='undefined'){const ro=new ResizeObserver(queueSync);const nav=byId('navOptions'),menu=document.querySelector('#app>main>.locationMenu');if(nav)ro.observe(nav);if(menu)ro.observe(menu);}
    window.addEventListener('resize',queueSync,{passive:true});
    if(window.visualViewport){
      window.visualViewport.addEventListener('resize',queueSync,{passive:true});
      window.visualViewport.addEventListener('scroll',()=>{if(active)resetOuterScroll();},{passive:true});
    }
    document.addEventListener('focusin',()=>{if(active)requestAnimationFrame(resetOuterScroll);},true);
    queueSync();
  }
  window.ZERO_CASE_EXPLORATION_VIEWPORT=Object.freeze({version:'5.3.266',owner:OWNER,sync:queueSync,isActive:()=>active});
  if(typeof window.ZERO_CASE_REGISTER_INIT==='function')window.ZERO_CASE_REGISTER_INIT(init);else if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
