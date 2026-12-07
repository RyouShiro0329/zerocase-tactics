const fs=require('fs'),vm=require('vm'),assert=require('assert'),cp=require('child_process');
const visuals=fs.readFileSync('js/inventory/unified-item-visuals.js','utf8');
const a=visuals.indexOf('  function firearmAsset(name){'),b=visuals.indexOf('  function syncAmmoInventoryVisual(){',a);assert(a>=0&&b>a);
const context={window:{ZERO_CASE_WEAPON_REGISTRY:{resolve:name=>({id:name==='Model 70'?'win_model70':'beretta92f'})},ZERO_CASE_WEAPON_VISUAL_ASSETS:{win_model70:'assets/weapons/winchester-model-70.jpg',beretta92f:'assets/weapons/beretta-92f.jpg'}}};
vm.createContext(context);vm.runInContext(visuals.slice(a,b)+'\nwindow.testFirearmAsset=firearmAsset;',context);
assert.equal(context.window.testFirearmAsset('Model 70'),'assets/weapons/winchester-model-70.jpg','Model 70 裝備欄必須顯示已登錄的槍圖');
assert.equal(context.window.testFirearmAsset('貝瑞塔 92F'),'assets/weapons/beretta-92f.jpg','既有槍圖不變');
for(const path of ['js/core/game-runtime.js','js/terrain/terrain-assets.js']){
 const text=fs.readFileSync(path,'utf8');assert(text.includes('window.ZERO_CASE_COMBAT_PORTRAITS?.[S.character]'),'棋盤兩條渲染路徑必須優先取專用角色圖示：'+path);
}
assert(fs.readFileSync('js/core/game-runtime.js','utf8').includes("maggie:'assets/characters/maggie-combat.png'"),'棋盤圖示應與選角肖像分離');
assert(JSON.parse(fs.readFileSync('build/external-assets.json','utf8')).assets.some(a=>a.path==='assets/characters/maggie-combat.png'),'standalone 必須內嵌棋盤圖示');
const check=cp.spawnSync('python3',['-c',`from PIL import Image
src=Image.open('assets/characters/maggie-combat-source.png').convert('RGB')
out=Image.open('assets/characters/maggie-combat.png').convert('RGBA')
assert out.size==src.size==(1024,1536)
a=out.getchannel('A');assert a.getextrema()[0]==0 and a.getextrema()[1]>=250
assert out.getpixel((0,0))[3]==0 and out.getpixel((1023,0))[3]==0
assert out.convert('RGB').tobytes()==src.tobytes(), '人物的 RGB 必須逐位元組保留原圖'
print('真透明、人物 RGB 與尺寸驗證通過')`],{encoding:'utf8'});
assert.equal(check.status,0,check.stderr);console.log('v5.4.7 裝備槍圖與麥琪棋盤圖示：通過');
