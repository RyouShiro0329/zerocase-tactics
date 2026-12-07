'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert'),vm=require('vm'),crypto=require('crypto'),cp=require('child_process');
const root=path.resolve(process.env.ZC_TEST_ROOT||path.join(__dirname,'..'));
const rows=[['handInjury','assets/status/hand-injury-v5.9.8.png','00571a596ade1d4ca5675e9a82d5b218ba2e83a51d05c7f20c38a29b4a666553'],['footInjury','assets/status/foot-injury-v5.9.8.png','bad2b8d47938caaeaaaed7d966146c7cfb1d3d9f574dbb15742a9af5bcef502c']];
const out=[];function test(項目,f){try{f();out.push({項目,結果:'通過'});}catch(e){out.push({項目,結果:'失敗',原因:e.message});}}
const read=n=>fs.readFileSync(path.join(root,n),'utf8');
const nodes=new Map();for(const id of ['conditionList','statusDetailPanel','statusModal','combatConditionPanel'])nodes.set(id,{style:{},innerHTML:'',querySelector:()=>null});
const document={getElementById:id=>nodes.get(id)||null,querySelector:s=>s==='#combat .combatStatusSection'?{}:null,addEventListener(){},head:{appendChild(){}},createElement:()=>({style:{},setAttribute(){},appendChild(){}})};
const ctx={window:{},document,console,Math};ctx.window.S={hp:200,maxHp:200,conditions:{handInjury:true,footInjury:true},painkillerTurns:0};vm.createContext(ctx);vm.runInContext(read('js/items/item-registry.js'),ctx);vm.runInContext(read('js/status/status-system-v1.js'),ctx);const st=ctx.window.ZERO_CASE_STATUS;
for(const [key,file,hash] of rows){
 test(key+'使用附件原始位元組',()=>{assert.strictEqual(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex'),hash);});
 test(key+'真正Alpha與完整PNG解碼',()=>{const p=cp.spawnSync('python3',['-c',"from PIL import Image\nimport sys\nim=Image.open(sys.argv[1]);im.load();assert im.mode=='RGBA';assert im.size==(1316,1195)\na=im.getchannel('A');h=a.histogram();assert h[0]>im.width*im.height*.30;assert h[255]>0;assert all(a.getpixel(p)==0 for p in [(0,0),(im.width-1,0),(0,im.height-1),(im.width-1,im.height-1)]);assert a.getbbox() is not None\nprint('真正Alpha透明與可見主體通過')",path.join(root,file)],{encoding:'utf8'});assert.strictEqual(p.status,0,p.stdout+p.stderr);});
 test(key+'正式registry與定義同步',()=>{assert.strictEqual(ctx.window.ZERO_CASE_STATUS_ASSETS[key],file);assert.strictEqual(st.STATUS[key].icon,file);});
 test(key+'戰鬥、清單與詳情實際呈現同一圖',()=>{st.renderCombat();assert(nodes.get('combatConditionPanel').innerHTML.includes(file));st.renderStatusModal();assert(nodes.get('conditionList').innerHTML.includes(file));st.renderDetail(key);assert(nodes.get('statusDetailPanel').innerHTML.includes(file));});
 test(key+'HTTP媒體清單SHA與大小一致',()=>{const a=JSON.parse(read('build/external-assets.json')).assets.find(x=>x.path===file);assert(a);assert.strictEqual(a.mime,'image/png');assert.strictEqual(a.sha256,hash);assert.strictEqual(a.size,fs.statSync(path.join(root,file)).size);});
}
test('夾板詳情沿既有狀態圖示來源',()=>{assert.strictEqual(ctx.window.ZERO_CASE_ITEM_REGISTRY.iconSource('splint',{detail:true,statusAssets:ctx.window.ZERO_CASE_STATUS_ASSETS}),rows[0][1]);});
test('其他四種狀態圖示保持',()=>{for(const [key,file] of [['bleeding','bleeding.png'],['headInjury','head-injury.png'],['torsoInjury','torso-injury.png'],['infection','infection.png']])assert.strictEqual(ctx.window.ZERO_CASE_STATUS_ASSETS[key],'assets/status/'+file);});
test('原手腳圖片仍完整保留',()=>{for(const f of ['assets/status/hand-injury.png','assets/status/foot-injury.png'])assert(fs.statSync(path.join(root,f)).size>1000);});
test('手腳傷勢成本及消費owner保持',()=>{assert.strictEqual(st.actionCost('weapon',1),2);assert.strictEqual(st.actionCost('move',1),2);const terrain=read('js/terrain/terrain-assets.js'),runtime=read('js/core/game-runtime.js');assert(terrain.includes('ZERO_CASE_STATUS?.renderCombat?.()'));assert(runtime.includes('renderCombatStatuses'));});
console.log(JSON.stringify(out,null,2));if(out.some(x=>x.結果==='失敗'))process.exitCode=1;
