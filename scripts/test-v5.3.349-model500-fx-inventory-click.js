const assert=require('assert');
const fs=require('fs');
const vm=require('vm');
const path=require('path');
const root=path.resolve(__dirname,'..');

// 背包格位只顯示物品詳情，不應觸發全域按鈕點擊音；一般按鈕仍有提示音。
let clickHandler,plays=0;
const audioContext={window:{},localStorage:{getItem:()=> '1'},Audio:class{play(){plays++;return Promise.resolve();}},document:{addEventListener:(type,fn)=>{if(type==='click')clickHandler=fn;}}};
vm.runInNewContext(fs.readFileSync(path.join(root,'js/audio/ui-click-sfx.js'),'utf8'),audioContext);
function click(button){clickHandler({target:{closest:()=>button}});}
click({disabled:false,dataset:{zcAction:'selectItem'},closest:selector=>selector==='#inventoryModal'?{}:null,getAttribute:()=>null});
assert.strictEqual(plays,0,'背包物品選取不得播放全域點擊音');
click({disabled:false,dataset:{},closest:()=>null,getAttribute:()=>null});
assert.strictEqual(plays,1,'一般按鈕保留點擊音');

// 依影片比例檢查實際建立的圖片盒尺寸，避免槍口與受擊特效再遮蔽多格地圖。
const sizes={};
const cell={getBoundingClientRect:()=>({left:0,top:0,width:50,height:50})};
const fxContext={window:{},Audio:class{},document:{querySelector:()=>cell,createElement:()=>({style:{},setAttribute(){},animate(){return{finished:Promise.resolve()};},remove(){}}),body:{appendChild(img){const key=Object.keys(sizes).length;sizes[key]=Number(img.style.width.replace('px',''));}}},setTimeout:()=>{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'js/weapons/model500-effects.js'),'utf8'),fxContext);
fxContext.window.playModel500ShotFx(1,2,350);
fxContext.window.playModel500Impact(2,'single');
fxContext.window.playModel500Impact(2,'penetration');
fxContext.window.playModel500Impact(2,'terminal');
assert.strictEqual(Object.keys(sizes).length,5);
for(const size of Object.values(sizes))assert(size<=65,`特效 ${size}px 超過 50px 格寬的 1.3 倍`);
console.log('v5.3.359 Model 500 特效尺度與背包點擊音：PASS');
