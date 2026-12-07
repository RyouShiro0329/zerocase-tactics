
(function(){
  const q=[]; let ran=false;
  window.ZERO_CASE_REGISTER_INIT=function(fn){if(typeof fn!=='function')return;if(ran){try{fn();}catch(e){console.error('[ZeroCase init]',e);}}else q.push(fn);};
  function run(){if(ran)return;ran=true;const list=q.splice(0);list.forEach(fn=>{try{fn();}catch(e){console.error('[ZeroCase init]',e);}});}
  window.ZERO_CASE_RUN_INIT=run;
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
})();
