
(function(){
  const oldShow=window.showZeroCaseCharacterConfirm;
  if(typeof oldShow!=='function')return;
  window.showZeroCaseCharacterConfirm=function(id,c){
    if(id==='maggie') c=Object.assign({},c,{intro:'麥琪是一名律師。工作之外，她對地下格鬥場有著異常的興趣，曾多次登台參與近身格鬥。「冠軍指虎」正是她在一次地下擂台賽中贏來的戰利品。'});
    return oldShow.call(this,id,c);
  };
})();
