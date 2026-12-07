'use strict';
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.resolve(process.env.ZC_TEST_ROOT||path.join(__dirname,'..'));
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const results=[];
function test(name,fn){try{fn();results.push({項目:name,結果:'通過'});}catch(e){results.push({項目:name,結果:'失敗',原因:e.message});}}
function functionSource(source,name){const start=source.indexOf('function '+name+'(');assert(start>=0,name);const end=source.indexOf('\nfunction ',start+1);return source.slice(start,end<0?source.length:end);}
function environment(conditions={},combat=false,splints=1){
  const elements=new Map(),calls={sounds:[],actions:0,close:0,render:0};
  class Element{
    constructor(tag='div'){this.tagName=tag.toUpperCase();this.style={};this.dataset={};this.attrs={};this.children=[];this.listeners={};this.className='';this.textContent='';this.classList={add(){},remove(){},contains:()=>false};}
    set id(value){this._id=value;elements.set(value,this);}get id(){return this._id;}
    set innerHTML(value){this._html=value;this.children=[];for(const m of value.matchAll(/<(button|img|h3|div|p)\b([^>]*)>/g)){const attrs=m[2];if(!/\bid=|detail-close|data-injury-treatment/.test(attrs))continue;const child=new Element(m[1]);const id=attrs.match(/\bid="([^"]+)"/);if(id)child.id=id[1];const cls=attrs.match(/class="([^"]+)"/);if(cls)child.className=cls[1];const part=attrs.match(/data-injury-treatment="([^"]+)"/);if(part)child.dataset.injuryTreatment=part[1];child.parentNode=this;this.children.push(child);}}
    get innerHTML(){return this._html||'';}
    appendChild(child){child.parentNode=this;this.children.push(child);return child;}
    setAttribute(k,v){this.attrs[k]=v;}getAttribute(k){return this.attrs[k];}
    addEventListener(k,fn){this.listeners[k]=fn;}
    querySelector(s){if(s.startsWith('#'))return elements.get(s.slice(1))||null;if(s==='[data-injury-treatment]')return this.children.find(x=>x.dataset.injuryTreatment)||null;return this.children.find(x=>x.className.split(' ').includes(s.slice(1)))||null;}
    querySelectorAll(){return [];}
    closest(s){return s==='[data-injury-treatment]'&&this.dataset.injuryTreatment?this:null;}
    remove(){elements.delete(this.id);if(this.parentNode)this.parentNode.children=this.parentNode.children.filter(x=>x!==this);}
    get offsetWidth(){return 340;}get offsetHeight(){return 300;}
  }
  const document={createElement:t=>new Element(t),getElementById:id=>elements.get(id)||null,querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},head:new Element('head'),body:new Element('body')};
  const add=id=>{const e=new Element();e.id=id;document.body.appendChild(e);return e;};
  add('inventoryModal').style.display='block';add('itemDetail');for(const id of ['detailImage','detailName','detailCount','detailDesc','detailUse'])add(id);
  const S={hp:200,maxHp:200,splints,bandages:2,antibiotics:1,conditions:Object.assign({handInjury:false,footInjury:false},conditions),combat,actionPoints:2,painkillerTurns:0};
  const ctx={window:{},document,console,Math,Map,Set,Date,S,SW:{},selectedItem:null,requestAnimationFrame:fn=>fn(),setTimeout:()=>0,clearTimeout(){},$:id=>document.getElementById(id),playInventoryCloseSound:()=>calls.close++,render:()=>calls.render++,completePlayerAction:()=>calls.actions++,log(){},showItemExplanation(){},clamp:(n,a,b)=>Math.max(a,Math.min(b,n))};
  Object.assign(ctx.window,{S,document,innerWidth:390,innerHeight:844,addEventListener(){},playMedicalUseSfx:kind=>calls.sounds.push(kind),render:ctx.render,renderInventory:()=>{},zeroCaseCompletePlayerAction:()=>calls.actions++,ZERO_CASE_REGISTER_INIT:fn=>ctx.init=fn});
  vm.createContext(ctx);vm.runInContext(read('js/items/item-registry.js'),ctx);
  const runtime=read('js/core/game-runtime.js');
  for(const name of ['closeInventory','selectItem','clearItemSelection','useSelectedItem'])vm.runInContext(functionSource(runtime,name),ctx);
  Object.assign(ctx.window,{closeInventory:ctx.closeInventory,selectItem:ctx.selectItem,clearItemSelection:ctx.clearItemSelection,useSelectedItem:ctx.useSelectedItem});
  vm.runInContext(read('js/status/status-system-v1.js'),ctx);vm.runInContext(read('js/inventory/inventory-grid.js'),ctx);ctx.init();
  function select(token='splint'){ctx.window.selectItem(token);}
  function click(part){const wrap=document.getElementById('injuryTreatmentChoice');assert(wrap,'部位選擇視窗存在');const button=wrap.children.find(x=>x.dataset.injuryTreatment===part);assert(button,'指定部位按鈕存在');wrap.listeners.click({target:button});}
  return {ctx,S,calls,document,select,click};
}
test('原始詳情丟棄在左、使用在右',()=>{const source=read('index.html');assert(source.indexOf('id="detailDiscard"')<source.indexOf('id="detailUse"'),'原始詳情按鈕順序');});
test('正式浮窗丟棄在左、使用在右',()=>{const e=environment();const p=e.document.getElementById('zeroCaseInventoryDetailPopup');assert(p.innerHTML.indexOf('id="zcInvDetailDiscard"')<p.innerHTML.indexOf('id="zcInvDetailUse"'),'浮窗按鈕順序');});
for(const combat of [false,true]){
 test((combat?'戰鬥':'探索')+'複數選擇先關閉背包與詳情、不消耗',()=>{const e=environment({handInjury:true,footInjury:true},combat);e.select();assert.strictEqual(e.ctx.window.useSelectedItem(),true);assert(e.document.getElementById('injuryTreatmentChoice'));assert.strictEqual(e.document.getElementById('inventoryModal').style.display,'none','背包關閉');assert.strictEqual(e.document.getElementById('zeroCaseInventoryDetailPopup').style.display,'none','高層級詳情關閉');assert.strictEqual(e.ctx.selectedItem,null);assert.strictEqual(e.S.splints,1);assert.strictEqual(e.S.actionPoints,2);assert.strictEqual(e.calls.actions,0);assert.deepStrictEqual(e.calls.sounds,[]);});
 for(const part of ['handInjury','footInjury'])test((combat?'戰鬥':'探索')+'複數選擇治療'+part+'只消耗一次並播放補血聲',()=>{const e=environment({handInjury:true,footInjury:true},combat,3);e.select('splint#1');e.ctx.window.useSelectedItem();e.click(part);assert.strictEqual(e.S.conditions[part],false);assert.strictEqual(e.S.conditions[part==='handInjury'?'footInjury':'handInjury'],true);assert.strictEqual(e.S.splints,2);assert.deepStrictEqual(e.calls.sounds,['heal']);assert.strictEqual(e.calls.actions,combat?1:0);assert.strictEqual(e.document.getElementById('injuryTreatmentChoice'),null);});
}
for(const part of ['handInjury','footInjury'])for(const token of ['splint','splint#1'])test('單一'+part+'以'+token+'成功處置播放一次補血聲',()=>{const e=environment({[part]:true},false,3);e.select(token);assert.strictEqual(e.ctx.window.useSelectedItem(),true);assert.strictEqual(e.S.conditions[part],false);assert.strictEqual(e.S.splints,2);assert.deepStrictEqual(e.calls.sounds,['heal']);assert.strictEqual(e.document.getElementById('injuryTreatmentChoice'),null);assert.strictEqual(e.ctx.window.useStatusTreatment(token),false);assert.strictEqual(e.S.splints,2);assert.deepStrictEqual(e.calls.sounds,['heal']);});
test('單一傷勢戰鬥使用沿原流程結算一次',()=>{const e=environment({handInjury:true},true);e.select();assert.strictEqual(e.ctx.window.useSelectedItem(),true);assert.strictEqual(e.calls.actions,1);assert.deepStrictEqual(e.calls.sounds,['heal']);});
test('沒有傷勢不消耗、不播放醫療音效',()=>{const e=environment();assert.strictEqual(e.ctx.window.useStatusTreatment('splint'),false);assert.strictEqual(e.S.splints,1);assert.deepStrictEqual(e.calls.sounds,[]);});
test('沒有夾板不開選擇、不消耗、不播音效',()=>{const e=environment({handInjury:true,footInjury:true},false,0);assert.strictEqual(e.ctx.window.useStatusTreatment('splint'),false);assert.strictEqual(e.document.getElementById('injuryTreatmentChoice'),null);assert.deepStrictEqual(e.calls.sounds,[]);});
test('選擇後道具歸零，拒絕處置與結算',()=>{const e=environment({handInjury:true,footInjury:true},true);e.select();e.ctx.window.useSelectedItem();e.S.splints=0;e.click('handInjury');assert.strictEqual(e.S.conditions.handInjury,true);assert.strictEqual(e.calls.actions,0);assert.deepStrictEqual(e.calls.sounds,[]);});
test('同一按鈕重複事件不重複消耗或播放',()=>{const e=environment({handInjury:true,footInjury:true},true,3);e.select();e.ctx.window.useSelectedItem();const wrap=e.document.getElementById('injuryTreatmentChoice'),button=wrap.children.find(x=>x.dataset.injuryTreatment==='handInjury');wrap.listeners.click({target:button});wrap.listeners.click({target:button});assert.strictEqual(e.S.splints,2);assert.strictEqual(e.calls.actions,1);assert.deepStrictEqual(e.calls.sounds,['heal']);});
test('繃帶成功止血播放heal、抗生素保留瓶裝藥聲',()=>{const e=environment({bleeding:3,bleedingStacks:2,infection:40});assert.strictEqual(e.ctx.window.useStatusTreatment('bandage'),true);assert.deepStrictEqual(e.calls.sounds,['heal']);assert.strictEqual(e.ctx.window.useStatusTreatment('antibiotic'),true);assert.deepStrictEqual(e.calls.sounds,['heal','bottleMedicine']);assert.strictEqual(e.S.conditions.infection,10);});
console.log(JSON.stringify(results,null,2));if(results.some(x=>x.結果==='失敗'))process.exitCode=1;
