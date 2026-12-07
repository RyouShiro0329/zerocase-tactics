/* v5.7.5 — non-stack weapon display, weapon-first packing and horizontal two-slot support. */
(function(){
  'use strict';
  const SLOT_COUNT=20;
  const COLUMN_COUNT=2;
  const CONTINUATION='@';
  const PLACEHOLDER_CLASS='inventory-empty-slot';
  const ORDER_KEY='__zeroCaseInventoryOrderV178';
  const SAFEHOUSE_ORDER_KEY='__zeroCaseSafehouseInventoryOrderV282';
  const RUNTIME_POOL_ID='zeroCaseInventoryRuntimePool';
  const CORE_KEYS=window.ZERO_CASE_ITEM_REGISTRY.coreInventoryIds();
  const DEFAULT_WEAPON_ORDER=['sw_model500','fal','remington870','mp5','pistol','championKnuckles','fieldKnife'];
  let drag=null;
  let suppressClickUntil=0;

  function getList(){return document.querySelector('#inventoryModal .item-list');}
  function ensureRuntimePool(list){
    if(!list)return null;
    let pool=document.getElementById(RUNTIME_POOL_ID);
    if(!pool){
      pool=document.createElement('div');
      pool.id=RUNTIME_POOL_ID;
      pool.setAttribute('aria-hidden','true');
      pool.style.display='none';
      list.parentNode.insertBefore(pool,list);
    }
    return pool;
  }
  function getItemCount(key){return window.ZERO_CASE_ITEM_REGISTRY.stackCount?window.ZERO_CASE_ITEM_REGISTRY.stackCount(getState(),key):window.ZERO_CASE_ITEM_REGISTRY.count(getState(),key);}
  function baseKey(key){return window.ZERO_CASE_ITEM_REGISTRY.canonicalId(key);}
  function footprintWidth(key){return Math.max(1,Number(window.ZERO_CASE_ITEM_REGISTRY.get(key)?.footprint?.width)||1);}
  function ensureDefinitionRows(list){
    if(!list)return;
    const pool=ensureRuntimePool(list),tokens=window.ZERO_CASE_ITEM_REGISTRY.inventoryTokens?window.ZERO_CASE_ITEM_REGISTRY.inventoryTokens(getState()):window.ZERO_CASE_ITEM_REGISTRY.inventoryIds();
    const all=Array.from(document.querySelectorAll('#inventoryModal .item-row'));
    const used=new Set();
    tokens.forEach(function(token){
      const base=baseKey(token),def=window.ZERO_CASE_ITEM_REGISTRY.get(base);let row=all.find(r=>!used.has(r)&&(r.dataset.inventoryKey===token||r.dataset.zcValue===token));
      if(!row)row=all.find(r=>!used.has(r)&&baseKey(r.dataset.inventoryKey||r.dataset.zcValue||'')===base);
      if(!row){row=document.createElement('button');row.type='button';row.className='item-row inventory-slot';row.innerHTML='<div class="item-icon">'+(window.ZERO_CASE_ITEM_REGISTRY.iconSource(token,{itemAssets:window.ZERO_CASE_ITEM_ASSETS,weaponAssets:window.ZERO_CASE_ASSETS,statusAssets:window.ZERO_CASE_STATUS_ASSETS})?'<img alt="">':'')+'</div><div class="item-info"><div class="item-name"></div><div class="item-desc"></div><div class="item-count"></div></div><div class="chev">›</div>';pool.appendChild(row);}
      used.add(row);row.dataset.zcAction='selectItem';row.dataset.zcValue=token;row.dataset.inventoryKey=token;row.dataset.zcGeneratedToken='1';
      const img=row.querySelector('img'),src=window.ZERO_CASE_ITEM_REGISTRY.iconSource(token,{itemAssets:window.ZERO_CASE_ITEM_ASSETS,weaponAssets:window.ZERO_CASE_ASSETS,statusAssets:window.ZERO_CASE_STATUS_ASSETS});if(img)img.src=src;
      if(row.querySelector('.item-name'))row.querySelector('.item-name').textContent=def.name;if(row.querySelector('.item-desc'))row.querySelector('.item-desc').textContent=def.description||'';
    });
    all.filter(r=>r.dataset.zcGeneratedToken==='1'&&!used.has(r)).forEach(r=>pool.appendChild(r));
  }
  function refreshRow(row){
    const key=row.dataset.inventoryKey||row.dataset.zcValue||'',def=window.ZERO_CASE_ITEM_REGISTRY.get(key);if(!def)return;
    const name=row.querySelector('.item-name'),count=row.querySelector('.item-count');if(name)name.textContent=def.name;
    if(count){const resource=window.ZERO_CASE_ITEM_REGISTRY.resourceRemaining?.(getState(),key);count.textContent=resource!=null?(resource+' / '+def.resourceMax):(def.showCount===false?'':getItemCount(key)+' '+(def.unit||'個'));count.style.display=def.showCount===false?'none':'';}
    row.style.gridColumn=footprintWidth(key)>1?'span 2':'span 1';row.dataset.footprintWidth=String(footprintWidth(key));
  }
  function detachLegacyMedicalRows(){
    const list=getList();if(!list)return;
    // 醫療處置現在是獨立面板，不再佔用背包 20 格。
    list.querySelectorAll('.statusSupplyRow').forEach(function(row){row.remove();});
  }

  function getOrder(){
    if(!Array.isArray(window[ORDER_KEY])){
      window[ORDER_KEY]=Array(SLOT_COUNT).fill(null);
    }
    return window[ORDER_KEY];
  }
  function syncRuntimeRows(){
    const list=getList();if(!list)return;
    const pool=ensureRuntimePool(list);if(!pool)return;
    ensureDefinitionRows(list);

    // 只有四個原始核心列需要保留在 DOM，因為 renderInventory() 仍會更新
    // ammoInv / medInv / saveRibbonInv。它們不再留在可見網格。
    Array.from(list.children).filter(function(el){return el.classList.contains('item-row');}).forEach(function(row){
      const key=row.dataset.inventoryKey||row.dataset.zcValue||'';
      const def=window.ZERO_CASE_ITEM_REGISTRY.get(key);if(!def?.inventory||getItemCount(key)<=0)pool.appendChild(row);
    });

    // 庫存重新增加時，把對應的原始列送回網格，交給既有排序邏輯放入第一個可用位置。
    Array.from(pool.querySelectorAll('.item-row')).forEach(function(row){
      const key=row.dataset.inventoryKey||row.dataset.zcValue||'';
      const def=window.ZERO_CASE_ITEM_REGISTRY.get(key);
      if(def?.inventory&&getItemCount(key)>0){
        row.classList.remove(PLACEHOLDER_CLASS);
        row.disabled=false;
        row.removeAttribute('aria-hidden');
        row.dataset.inventoryKey=key;
        list.appendChild(row);
      }
      refreshRow(row);
    });
  }
  function initializePackedOrder(rows){
    if(Array.isArray(window[ORDER_KEY]))return;
    const inventoryIds=window.ZERO_CASE_ITEM_REGISTRY.inventoryIds();
    const canonical=DEFAULT_WEAPON_ORDER.filter(function(key){return inventoryIds.includes(key);}).concat(inventoryIds.filter(function(key){return !DEFAULT_WEAPON_ORDER.includes(key);}));
    const byKey={};
    rows.forEach(function(row){
      if(row.classList.contains(PLACEHOLDER_CLASS))return;
      const key=row.dataset.inventoryKey||row.dataset.zcValue||'';
      if(key)byKey[key]=row;
    });
    const order=Array(SLOT_COUNT).fill(null);
    const addToFirstFit=function(key){const index=firstFit(order,key);if(index>=0)place(order,key,index);};
    canonical.forEach(function(key){if(byKey[key]&&getItemCount(key)>0)addToFirstFit(key);});
    rows.forEach(function(row){
      if(row.classList.contains(PLACEHOLDER_CLASS))return;
      const key=row.dataset.inventoryKey||row.dataset.zcValue||'';
      if(key&&getItemCount(key)>0&&!order.includes(key)&&!order.includes(CONTINUATION+key))addToFirstFit(key);
    });
    window[ORDER_KEY]=order;
  }
  function flattenRows(list){
    if(!list)return [];
    // 保留所有原始道具列，即使數量歸零也不能把 DOM 節點丟掉。
    // ammoInv / medInv / saveRibbonInv 等 runtime 節點都掛在這些列內。
    const rows=Array.from(list.querySelectorAll('.item-row'));
    rows.forEach(function(row){
      row.classList.add('inventory-slot');
      const key=row.dataset.inventoryKey||row.dataset.zcValue||'';
      if(key)row.dataset.inventoryKey=key;
      if(row.parentElement!==list)list.appendChild(row);
    });
    return rows;
  }
  function syncOrderFromDOM(){
    const list=getList();if(!list)return;
    const order=Array(SLOT_COUNT).fill(null);
    slotElements().forEach(function(el){
      const index=Number(el.dataset.slotIndex);if(!Number.isInteger(index)||index<0||index>=SLOT_COUNT||el.classList.contains(PLACEHOLDER_CLASS))return;
      const key=el.dataset.inventoryKey||el.dataset.zcValue||null;if(!key)return;order[index]=key;
      for(let offset=1;offset<footprintWidth(key)&&index+offset<SLOT_COUNT;offset++)order[index+offset]=CONTINUATION+key;
    });
    window[ORDER_KEY]=order;
  }
  function canPlace(order,key,index){
    const width=footprintWidth(key);if(index<0||index+width>SLOT_COUNT||index%COLUMN_COUNT+width>COLUMN_COUNT)return false;
    for(let offset=0;offset<width;offset++)if(order[index+offset]!=null)return false;return true;
  }
  function place(order,key,index){order[index]=key;for(let offset=1;offset<footprintWidth(key);offset++)order[index+offset]=CONTINUATION+key;}
  function firstFit(order,key){for(let i=0;i<SLOT_COUNT;i++)if(canPlace(order,key,i))return i;return -1;}
  function applyOrder(list, rows){
    initializePackedOrder(rows);
    const byKey={};
    rows.forEach(function(r){
      const key=r.dataset.inventoryKey||r.dataset.zcValue||'';
      if(!key)return;
      if(getItemCount(key)>0)byKey[key]=r;
    });
    const desired=Array(SLOT_COUNT).fill(null);
    const used=new Set();
    const order=getOrder();
    for(let i=0;i<SLOT_COUNT;i++){
      const key=order[i];
      if(key&&!key.startsWith(CONTINUATION)&&byKey[key]&&!used.has(key)&&canPlace(desired,key,i)){place(desired,key,i);used.add(key);}
    }
    // 新取得或首次出現的道具，一律塞入第一個空格。
    const candidates=rows.filter(function(r){
      const key=r.dataset.inventoryKey||r.dataset.zcValue||'';
      return key&&getItemCount(key)>0&&!used.has(key);
    });
    candidates.forEach(function(row){
      const key=row.dataset.inventoryKey||row.dataset.zcValue,idx=firstFit(desired,key);
      if(idx>=0){place(desired,key,idx);used.add(key);}
    });
    // 數量歸零的原始列已經放在 runtime pool；可見網格只保留真正的空格。
    list.innerHTML='';
    desired.forEach(function(value,index){
      if(typeof value==='string'&&value.startsWith(CONTINUATION))return;
      const row=value?byKey[value]:null;
      if(row){row.dataset.slotIndex=String(index);refreshRow(row);list.appendChild(row);}
      else{
        const e=document.createElement('div');
        e.className='inventory-slot '+PLACEHOLDER_CLASS;
        e.dataset.slotIndex=String(index);
        e.setAttribute('aria-hidden','true');
        list.appendChild(e);
      }
    });
    syncOrderFromDOM();
  }
  function makeEmptySlots(list){
    return list;
  }
  function reviveEmptyRows(list){
    const state=getState();
    if(!state)return;
    const counts=window.ZERO_CASE_ITEM_REGISTRY.counts(state);
    list.querySelectorAll('.item-row.inventory-slot.'+PLACEHOLDER_CLASS).forEach(function(row){
      const key=row.dataset.zcValue||'';
      if(key && counts[key]>0){
        row.classList.remove(PLACEHOLDER_CLASS);
        row.disabled=false;
        row.setAttribute('aria-hidden','false');
        row.dataset.inventoryKey=key;
      }
    });
  }
  function syncEmptyRowsFromState(list){
    const state=getState();if(!state)return;
    const counts=window.ZERO_CASE_ITEM_REGISTRY.counts(state);
    list.querySelectorAll('.item-row.inventory-slot').forEach(function(row){
      const key=row.dataset.inventoryKey||row.dataset.zcValue||'';
      if(!Object.prototype.hasOwnProperty.call(counts,key))return;
      row.dataset.inventoryKey=key;
      if(counts[key]<=0)markSlotEmpty(row);
      else{
        row.classList.remove(PLACEHOLDER_CLASS);
        row.disabled=false;
        row.setAttribute('aria-hidden','false');
      }
    });
  }
  function ensureGrid(){
    const list=getList();if(!list)return;
    list.classList.add('inventory-grid');
    ensureRuntimePool(list);
    syncRuntimeRows();
    detachLegacyMedicalRows();
    const rows=flattenRows(list);
    applyOrder(list,rows);
    makeEmptySlots(list);
    if(typeof window.__zeroCaseSyncAmmoInventoryVisual==='function')window.__zeroCaseSyncAmmoInventoryVisual();
    bindDragHandlers();
  }
  function slotElements(){
    const list=getList();return list?Array.from(list.children).filter(function(el){return el.classList.contains('inventory-slot');}):[];
  }
  function indexOfSlot(el){const n=Number(el?.dataset?.slotIndex);return Number.isInteger(n)?n:-1;}
  function setTarget(el,on){if(el&&el.classList.contains('inventory-slot'))el.classList.toggle('inventory-drag-target',on);}
  function clearTargets(){slotElements().forEach(function(el){el.classList.remove('inventory-drag-target');});}
  function normalizeDropAnchor(key,touchedIndex){
    const width=footprintWidth(key);if(width<=1)return touchedIndex;
    if(touchedIndex<0||touchedIndex>=SLOT_COUNT)return -1;
    const column=touchedIndex%COLUMN_COUNT;
    const maxAnchorColumn=COLUMN_COUNT-width;
    return touchedIndex-Math.max(0,column-maxAnchorColumn);
  }
  function swapSlots(a,b){
    const list=getList();if(!list)return;
    if(a<0||b<0||a>=SLOT_COUNT||b>=SLOT_COUNT)return;
    const source=Array.from(getOrder()),sourceKey=String(source[a]||'').replace(/^@/,'' );if(!sourceKey)return;
    const sourceStart=source.indexOf(sourceKey),sw=footprintWidth(sourceKey),targetStart=normalizeDropAnchor(sourceKey,b);
    if(targetStart<0||targetStart===sourceStart)return;
    const targetKeys=[];for(let o=0;o<sw&&targetStart+o<SLOT_COUNT;o++){const k=String(source[targetStart+o]||'').replace(/^@/,'');if(k&&k!==sourceKey&&!targetKeys.includes(k))targetKeys.push(k);}
    const targetInfo=targetKeys.map(k=>({key:k,start:source.indexOf(k),width:footprintWidth(k)}));
    const next=Array.from(source);const clear=k=>{for(let i=0;i<next.length;i++)if(next[i]===k||next[i]===CONTINUATION+k)next[i]=null;};clear(sourceKey);targetKeys.forEach(clear);
    if(!canPlace(next,sourceKey,targetStart))return;place(next,sourceKey,targetStart);
    let cursor=sourceStart;for(const info of targetInfo){while(cursor<SLOT_COUNT&&!canPlace(next,info.key,cursor))cursor++;if(cursor>=SLOT_COUNT)return;place(next,info.key,cursor);cursor+=info.width;}
    window[ORDER_KEY]=next;applyOrder(list,flattenRows(list));
  }
  function createGhost(row){
    const rect=row.getBoundingClientRect();
    const ghost=document.createElement('div');
    ghost.className='inventory-slot inventory-drag-ghost';
    ghost.style.width=rect.width+'px';ghost.style.height=rect.height+'px';
    const source=row.querySelector('.item-icon img, .statusSupplyIcon, img');
    if(source){
      const wrap=document.createElement('div');wrap.className='item-icon';
      const img=document.createElement('img');img.src=source.currentSrc||source.src||'';img.alt='';
      wrap.appendChild(img);ghost.appendChild(wrap);
    }
    document.body.appendChild(ghost);
    return ghost;
  }
  function moveGhost(x,y){
    if(!drag||!drag.ghost)return;
    drag.ghost.style.left=(x-drag.offsetX)+'px';
    drag.ghost.style.top=(y-drag.offsetY)+'px';
  }
  function startDrag(ev,row){
    if(ev.pointerType==='mouse'&&ev.button!==0)return;
    const rect=row.getBoundingClientRect();
    drag={row:row,startX:ev.clientX,startY:ev.clientY,offsetX:ev.clientX-rect.left,offsetY:ev.clientY-rect.top,active:false,ghost:null,lastTarget:null,pointerId:ev.pointerId};
    try{row.setPointerCapture(ev.pointerId);}catch(e){}
  }
  function onPointerMove(ev){
    if(!drag||ev.pointerId!==drag.pointerId)return;
    const dx=ev.clientX-drag.startX,dy=ev.clientY-drag.startY;
    if(!drag.active && Math.hypot(dx,dy)<8)return;
    if(!drag.active){
      drag.active=true;drag.row.classList.add('inventory-dragging');drag.ghost=createGhost(drag.row);
    }
    ev.preventDefault();
    const modal=document.getElementById('inventoryModal');if(modal){const r=modal.getBoundingClientRect(),edge=Math.min(90,r.height*.16);if(ev.clientY>r.bottom-edge)modal.scrollTop+=7;else if(ev.clientY<r.top+edge)modal.scrollTop-=7;}
    moveGhost(ev.clientX,ev.clientY);
    const hit=document.elementFromPoint(ev.clientX,ev.clientY);
    const target=hit&&hit.closest?hit.closest('#inventoryModal .inventory-slot'):null;
    if(target!==drag.lastTarget){setTarget(drag.lastTarget,false);setTarget(target,true);drag.lastTarget=target;}
  }
  function pointerSlotIndex(el,clientX){
    const start=indexOfSlot(el);if(start<0)return start;
    const key=el?.dataset?.inventoryKey||el?.dataset?.zcValue||'';
    const width=key?footprintWidth(key):1;if(width<=1)return start;
    const rect=el.getBoundingClientRect();if(!rect.width)return start;
    const ratio=Math.max(0,Math.min(.999,(clientX-rect.left)/rect.width));
    return Math.min(SLOT_COUNT-1,start+Math.floor(ratio*width));
  }
  function endDrag(ev){
    if(!drag||ev.pointerId!==drag.pointerId)return;
    const state=drag;drag=null;
    clearTargets();
    if(state.ghost)state.ghost.remove();
    state.row.classList.remove('inventory-dragging');
    if(!state.active)return;
    ev.preventDefault();
    suppressClickUntil=Date.now()+450;
    const hit=document.elementFromPoint(ev.clientX,ev.clientY);
    const target=hit&&hit.closest?hit.closest('#inventoryModal .inventory-slot'):null;
    const from=indexOfSlot(state.row),to=pointerSlotIndex(target,ev.clientX);
    if(to>=0 && from>=0 && from!==to)swapSlots(from,to);
  }
  function cancelDrag(ev){if(drag)endDrag(ev);}
  let handlersBound=false;
  function bindDragHandlers(){
    if(handlersBound)return;handlersBound=true;
    document.addEventListener('pointerdown',function(ev){
      const row=ev.target.closest&&ev.target.closest('#inventoryModal .item-row.inventory-slot');
      if(!row)return;
      startDrag(ev,row);
    },{passive:false});
    document.addEventListener('pointermove',onPointerMove,{passive:false});
    document.addEventListener('pointerup',endDrag,{passive:false});
    document.addEventListener('pointercancel',cancelDrag,{passive:false});
    document.addEventListener('click',function(ev){
      if(Date.now()<suppressClickUntil && ev.target.closest&&ev.target.closest('#inventoryModal .item-row.inventory-slot')){
        ev.preventDefault();ev.stopImmediatePropagation();
      }
    },true);
  }
  function hookInventoryRender(){
    const oldRender=window.renderInventory;
    if(typeof oldRender!=='function')return;
    if(oldRender.__zeroCaseInventoryGridWrapped)return;
    function wrappedRenderInventory(){
      const result=oldRender.apply(this,arguments);
      ensureGrid();
      return result;
    }
    wrappedRenderInventory.__zeroCaseInventoryGridWrapped=true;
    window.renderInventory=wrappedRenderInventory;
  }
  function getState(){return window.S||(typeof S!=='undefined'?S:null);}
  function capacityItemIds(state){
    return window.ZERO_CASE_ITEM_REGISTRY.inventoryTokens?window.ZERO_CASE_ITEM_REGISTRY.inventoryTokens(state):window.ZERO_CASE_ITEM_REGISTRY.inventoryIds().filter(id=>window.ZERO_CASE_ITEM_REGISTRY.count(state,id)>0);
  }
  function occupiedCount(state){return capacityItemIds(state||getState()||{}).reduce(function(total,id){return total+footprintWidth(id);},0);}
  function freeCount(state){return Math.max(0,SLOT_COUNT-occupiedCount(state));}
  function capacityOrder(state){
    const ids=capacityItemIds(state),valid=new Set(ids),out=Array(SLOT_COUNT).fill(null),used=new Set();
    getOrder().forEach(function(value,index){const key=String(value||'').replace(/^@/,'');if(!key||!valid.has(key)||used.has(key)||!canPlace(out,key,index))return;place(out,key,index);used.add(key);});
    ids.forEach(function(key){if(used.has(key))return;const index=firstFit(out,key);if(index>=0){place(out,key,index);used.add(key);}});return out;
  }
  function categoryRank(id){
    const category=window.ZERO_CASE_ITEM_REGISTRY.get(id)?.category||'';
    if(category==='firearm'||category==='melee-weapon')return 0;
    if(category==='ammunition')return 1;
    if(category==='healing'||category==='treatment')return 2;
    return 3;
  }
  function sortedItemIds(state){
    return capacityItemIds(state).slice().sort(function(a,b){
      const rank=categoryRank(a)-categoryRank(b);if(rank)return rank;
      if(categoryRank(a)===0&&DEFAULT_WEAPON_ORDER.includes(a)&&DEFAULT_WEAPON_ORDER.includes(b))return DEFAULT_WEAPON_ORDER.indexOf(a)-DEFAULT_WEAPON_ORDER.indexOf(b);
      return window.ZERO_CASE_ITEM_REGISTRY.inventoryIds().indexOf(baseKey(a))-window.ZERO_CASE_ITEM_REGISTRY.inventoryIds().indexOf(baseKey(b));
    });
  }
  function canPlaceIn(order,key,index,columns){const w=footprintWidth(key);if(index<0||index+w>SLOT_COUNT||index%columns+w>columns)return false;for(let o=0;o<w;o++)if(order[index+o]!=null)return false;return true;}
  function placeIn(order,key,index){order[index]=key;for(let o=1;o<footprintWidth(key);o++)order[index+o]=CONTINUATION+key;}
  function firstFitIn(order,key,columns){for(let i=0;i<SLOT_COUNT;i++)if(canPlaceIn(order,key,i,columns))return i;return -1;}
  function pack(ids,columns){
    const out=Array(SLOT_COUNT).fill(null);ids.forEach(function(key){const index=firstFitIn(out,key,columns);if(index>=0)placeIn(out,key,index);});return out;
  }
  function sort(state=getState()){
    const ids=sortedItemIds(state||{});window[ORDER_KEY]=pack(ids,COLUMN_COUNT);window[SAFEHOUSE_ORDER_KEY]=pack(ids,5);
    const list=getList();if(list)applyOrder(list,flattenRows(list));return slotSnapshot(state);
  }
  function slotSnapshot(state=getState()){return Object.freeze(capacityOrder(state||{}).slice());}
  function safehouseSlotSnapshot(state=getState()){
    const validIds=capacityItemIds(state||{}),valid=new Set(validIds),current=Array.isArray(window[SAFEHOUSE_ORDER_KEY])?window[SAFEHOUSE_ORDER_KEY]:[],out=Array(SLOT_COUNT).fill(null),seen=new Set();
    current.forEach((v,index)=>{const raw=String(v||'');if(!raw||raw.startsWith(CONTINUATION))return;const key=raw;if(valid.has(key)&&!seen.has(key)&&canPlaceIn(out,key,index,5)){placeIn(out,key,index);seen.add(key);}});
    validIds.forEach(key=>{if(seen.has(key))return;const index=firstFitIn(out,key,5);if(index>=0){placeIn(out,key,index);seen.add(key);}});
    window[SAFEHOUSE_ORDER_KEY]=out;return Object.freeze(out.slice());
  }
  function moveSafehouseSlot(from,to,state=getState()){
    from=Number(from);to=Number(to);if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||to<0||from>=SLOT_COUNT||to>=SLOT_COUNT)return false;
    const current=Array.from(safehouseSlotSnapshot(state)),source=String(current[from]||'').replace(/^@/,''),target=String(current[to]||'').replace(/^@/,'');if(!source)return false;
    const sourceStart=current.indexOf(source);if(sourceStart<0||target===source)return target===source;
    const targetStart=target?current.indexOf(target):to,next=current.slice(),clear=key=>{for(let i=0;i<next.length;i++)if(next[i]===key||next[i]===CONTINUATION+key)next[i]=null;};
    clear(source);if(target)clear(target);
    if(!canPlaceIn(next,source,targetStart,5))return false;placeIn(next,source,targetStart);
    if(target){if(!canPlaceIn(next,target,sourceStart,5))return false;placeIn(next,target,sourceStart);}
    window[SAFEHOUSE_ORDER_KEY]=next;return true;
  }
  function canAccept(state,value){
    const def=window.ZERO_CASE_ITEM_REGISTRY.get(value);if(!def)return false;
    if(!def.inventory)return true;
    if(def.resourceField)return firstFit(capacityOrder(state),def.id+'#'+window.ZERO_CASE_ITEM_REGISTRY.count(state,def.id))>=0;
    const current=window.ZERO_CASE_ITEM_REGISTRY.count(state,def.id),maxStack=Number(def.maxStack);
    if(def.stackable===false&&current>0)return false;
    if(Number.isFinite(maxStack)&&maxStack>0&&current%maxStack!==0)return true;
    if(def.stackable!==false&&current>0&&!Number.isFinite(maxStack))return true;
    const token=Number.isFinite(maxStack)?def.id+'#'+Math.floor(current/maxStack):def.id;
    return firstFit(capacityOrder(state),token)>=0;
  }
  function decrementSelectedItem(){
    const state=getState();
    if(!state||!selectedItem)return false;
    return window.ZERO_CASE_ITEM_REGISTRY.decrement(state,selectedItem,1)>0;
  }
  function markSlotEmpty(row){
    if(!row)return;
    row.classList.add(PLACEHOLDER_CLASS);
    row.disabled=true;
    row.setAttribute('aria-hidden','true');
    row.dataset.inventoryKey='';
  }
  function removeEmptySelectedSlot(){
    const list=getList();if(!list||!selectedItem)return false;
    const row=list.querySelector('.item-row.inventory-slot[data-zc-value="'+CSS.escape(selectedItem)+'"]');
    const state=getState();if(!state||!row)return false;
    const empty=window.ZERO_CASE_ITEM_REGISTRY.count(state,selectedItem)<=0;
    if(!empty)return false;
    markSlotEmpty(row);
    syncOrderFromDOM();
    return true;
  }
  function discardSelectedItem(){
    if(!selectedItem)return false;
    if(!window.ZERO_CASE_ITEM_REGISTRY.isDiscardable(selectedItem))return false;
    const type=selectedItem;
    const list=getList();
    const selectedRow=list?list.querySelector('.item-row.inventory-slot[data-inventory-key="'+CSS.escape(type)+'"]'):null;
    const selectedSlotIndex=selectedRow?indexOfSlot(selectedRow):-1;

    if(!decrementSelectedItem())return false;
    const state=getState()||{};
    const count=window.ZERO_CASE_ITEM_REGISTRY.count(state,type);
    const emptied=count<=0;

    if(emptied && selectedSlotIndex>=0){
      const order=getOrder();
      order[selectedSlotIndex]=null;
      const pool=ensureRuntimePool(list);
      if(selectedRow && CORE_KEYS.includes(type) && pool){
        selectedRow.classList.remove(PLACEHOLDER_CLASS);
        selectedRow.disabled=false;
        selectedRow.removeAttribute('aria-hidden');
        selectedRow.dataset.inventoryKey=type;
        pool.appendChild(selectedRow);
      }else if(selectedRow){
        selectedRow.remove();
      }
    }

    // 重新走正常 render，但此時核心列仍在 runtime pool，所以 render() 不會再拿到 null。
    if(typeof window.renderInventory==='function')window.renderInventory();
    ensureGrid();
    selectedItem=null;
    window.__zeroCaseLastDetailType=null;
    const d=document.getElementById('itemDetail');if(d)d.style.display='none';
    hideDetailPopup();
    clearTargets();
    return true;
  }

  let detailPositionBound=false;
  const DETAIL_POPUP_ID='zeroCaseInventoryDetailPopup';
  function positionDetailPopup(){
    const d=document.getElementById(DETAIL_POPUP_ID);
    if(!d||d.style.display==='none')return;
    const vv=window.visualViewport;
    const vw=vv&&vv.width?vv.width:window.innerWidth;
    const vh=vv&&vv.height?vv.height:window.innerHeight;
    const vox=vv&&Number.isFinite(vv.offsetLeft)?vv.offsetLeft:0;
    const voy=vv&&Number.isFinite(vv.offsetTop)?vv.offsetTop:0;
    d.style.left=Math.max(10,vox+(vw-d.offsetWidth)/2)+'px';
    d.style.top=Math.max(10,voy+(vh-d.offsetHeight)/2)+'px';
  }
  function injectDetailPopupStyle(){
    if(document.getElementById('zeroCaseInventoryDetailPopupStyle'))return;
    const s=document.createElement('style');s.id='zeroCaseInventoryDetailPopupStyle';
    s.textContent=`
      #${DETAIL_POPUP_ID}{position:fixed!important;display:none;left:10px;top:10px;width:min(620px,calc(100vw - 20px));max-height:calc(100dvh - 20px);overflow:auto;box-sizing:border-box;z-index:100020!important;margin:0!important;padding:16px!important;background:linear-gradient(145deg,#171815,#070807)!important;border:1px solid #706957!important;border-radius:8px!important;box-shadow:0 24px 90px rgba(0,0,0,.72)!important;color:#ded8c9!important;}
      #${DETAIL_POPUP_ID} .detail-top{display:flex;align-items:center;gap:16px;position:relative;}
      #${DETAIL_POPUP_ID} .detail-icon{width:112px;height:112px;flex:0 0 112px;border-radius:2px;background:#030403;border:1px solid #625e53;overflow:hidden;}
      #${DETAIL_POPUP_ID} .detail-icon img{width:100%;height:100%;object-fit:contain;display:block;}
      #${DETAIL_POPUP_ID} .detail-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px;}
      #${DETAIL_POPUP_ID} .detail-actions button{min-height:52px;font-size:18px;cursor:pointer;touch-action:manipulation;}
      #${DETAIL_POPUP_ID} .detail-close{position:absolute;top:10px;right:10px;width:40px;height:40px;padding:0;border:1px solid #5b574c;background:#12130f;color:#d9d2c3;font-size:20px;line-height:1;border-radius:2px;z-index:2;cursor:pointer;}
      #${DETAIL_POPUP_ID} .detail-secondary{background:linear-gradient(145deg,#4a1717,#1a0707)!important;border-color:#a95858!important;color:#fff!important;}
      #${DETAIL_POPUP_ID} .detail-actions button{width:100%;}
      @media(max-width:430px){#${DETAIL_POPUP_ID}{padding:14px!important;}#${DETAIL_POPUP_ID} .detail-top{gap:12px;}#${DETAIL_POPUP_ID} .detail-icon{width:92px;height:92px;flex-basis:92px;}#${DETAIL_POPUP_ID} .detail-actions button{min-height:50px;font-size:17px;}}
    `;
    document.head.appendChild(s);
  }
  function getOrCreateDetailPopup(){
    let d=document.getElementById(DETAIL_POPUP_ID);
    if(d)return d;
    injectDetailPopupStyle();
    d=document.createElement('div');d.id=DETAIL_POPUP_ID;d.setAttribute('role','dialog');d.setAttribute('aria-modal','false');d.setAttribute('aria-hidden','true');
    d.innerHTML='<div class="detail-top"><div class="detail-icon"><img id="zcInvDetailImage" alt=""></div><div><h3 id="zcInvDetailName">物品</h3><div class="muted" id="zcInvDetailCount"></div></div><button type="button" class="detail-close" aria-label="關閉物品詳細資訊">×</button></div><p id="zcInvDetailDesc"></p><div class="detail-actions"><button type="button" id="zcInvDetailDiscard" class="detail-secondary">丟棄</button><button type="button" id="zcInvDetailUse">使用</button></div>';
    document.body.appendChild(d);
    const close=d.querySelector('.detail-close');
    const use=d.querySelector('#zcInvDetailUse');
    const discard=d.querySelector('#zcInvDetailDiscard');
    close.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();d.style.display='none';d.setAttribute('aria-hidden','true');});
    use.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();if(typeof window.useSelectedItem==='function')window.useSelectedItem();});
    discard.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();if(typeof window.discardSelectedItem==='function')window.discardSelectedItem();});
    return d;
  }
  function refreshDetailPopup(){
    const source=document.getElementById('itemDetail');
    if(!source)return;
    const d=getOrCreateDetailPopup();
    const img=source.querySelector('#detailImage'),name=source.querySelector('#detailName'),count=source.querySelector('#detailCount'),desc=source.querySelector('#detailDesc');
    const outImg=d.querySelector('#zcInvDetailImage'),outName=d.querySelector('#zcInvDetailName'),outCount=d.querySelector('#zcInvDetailCount'),outDesc=d.querySelector('#zcInvDetailDesc');
    if(outImg&&img)outImg.src=img.src||'';
    if(outName&&name)outName.textContent=name.textContent||'物品';
    if(outCount&&count)outCount.textContent=count.textContent||'';
    if(outDesc&&desc)outDesc.textContent=desc.textContent||'';
    const type=selectedItem;
    const def=window.ZERO_CASE_ITEM_REGISTRY.get(type);
    const readOnly=document.getElementById('inventoryModal')?.dataset.zcReadOnly==='true';
    const hideUse=readOnly||def?.useKind==='inspect';
    const canDiscard=!readOnly&&window.ZERO_CASE_ITEM_REGISTRY.isDiscardable(type);
    const use=d.querySelector('#zcInvDetailUse');
    const discard=d.querySelector('#zcInvDetailDiscard');
    const actions=d.querySelector('.detail-actions');
    if(use){
      use.style.display=hideUse?'none':'block';
      use.setAttribute('aria-hidden',hideUse?'true':'false');
      if(!hideUse)use.textContent=(source.querySelector('#detailUse')?.textContent||'使用');
    }
    if(discard){
      discard.style.display=canDiscard?'block':'none';
      discard.setAttribute('aria-hidden',canDiscard?'false':'true');
    }
    if(actions){actions.style.display=readOnly?'none':'grid';actions.style.gridTemplateColumns=(hideUse||!canDiscard)?'1fr':'1fr 1fr';}
    d.style.display='block';d.setAttribute('aria-hidden','false');
    requestAnimationFrame(positionDetailPopup);
  }
  function hideDetailPopup(){
    const d=document.getElementById(DETAIL_POPUP_ID);
    if(d){d.style.display='none';d.setAttribute('aria-hidden','true');}
  }
  function bindDetailPosition(){
    if(detailPositionBound)return;detailPositionBound=true;
    window.addEventListener('resize',positionDetailPopup,{passive:true});
    if(window.visualViewport)window.visualViewport.addEventListener('resize',positionDetailPopup,{passive:true});
  }
  function ensureDetailPopup(){
    getOrCreateDetailPopup();
    bindDetailPosition();
  }
  function hookItemDetail(){
    const oldSelect=window.selectItem;
    if(typeof oldSelect==='function'&&!oldSelect.__zeroCaseInventoryPopupWrapped){
      function wrappedSelectItem(){
        const r=oldSelect.apply(this,arguments);
        ensureDetailPopup();
        refreshDetailPopup();
        const original=document.getElementById('itemDetail');
        if(original)original.style.display='none';
        return r;
      }
      wrappedSelectItem.__zeroCaseInventoryPopupWrapped=true;
      window.selectItem=wrappedSelectItem;
    }
    const oldClear=window.clearItemSelection;
    if(typeof oldClear==='function'&&!oldClear.__zeroCaseInventoryPopupWrapped){
      function wrappedClear(){const r=oldClear.apply(this,arguments);hideDetailPopup();return r;}
      wrappedClear.__zeroCaseInventoryPopupWrapped=true;window.clearItemSelection=wrappedClear;
    }
    const oldClose=window.closeInventory;
    if(typeof oldClose==='function'&&!oldClose.__zeroCaseInventoryPopupWrapped){
      function wrappedClose(){const r=oldClose.apply(this,arguments);hideDetailPopup();return r;}
      wrappedClose.__zeroCaseInventoryPopupWrapped=true;window.closeInventory=wrappedClose;
    }
  }
  window.ZERO_CASE_INVENTORY_SLOTS=Object.freeze({version:'5.3.202',owner:'js/inventory/inventory-grid.js',capacity:SLOT_COUNT,occupiedCount,freeCount,canAccept,sort,slotSnapshot,safehouseSlotSnapshot,moveSafehouseSlot});
  function init(){hookInventoryRender();ensureGrid();bindDragHandlers();ensureDetailPopup();hookItemDetail();window.discardSelectedItem=discardSelectedItem;}
  window.ZERO_CASE_REGISTER_INIT(init);
})();
