#!/usr/bin/env node
'use strict';
const fs=require('fs');
const src=fs.readFileSync('js/safehouse/safehouse-controller.js','utf8');
const assert=(ok,msg)=>{if(!ok){console.error('FAIL:',msg);process.exit(1);}};
assert(src.includes("label=source==='bag'?'快速存入':'快速領出'"),'bag/storage quick-transfer labels missing');
assert(src.includes('.zcQuickTransfer{position:absolute;left:0;right:0;bottom:0;top:auto;z-index:3;width:100%;height:23px'),'quick transfer is not a full-width bottom bar');
assert(src.includes('.zcStorageSlot .item-icon,.zcBagSlot .item-icon{position:absolute;inset:4px 4px 27px'),'item image does not reserve the transfer bar area');
assert(src.includes('bottom:27px;min-width:17px'),'quantity badge does not sit above the transfer bar');
assert(src.includes('zcBagUnslotted')&&src.includes("unslotted.innerHTML=''"),'legacy unslotted medical area must be empty');
assert(!src.includes("arrow=source==='bag'?'⇢':'⇠'"),'legacy arrow transfer UI still present');
assert(src.includes('data-zc-value="select:${source}:${id}"'),'image/detail selection action missing');
assert(src.includes('data-zc-value="${quick}"'),'quick transfer action missing');
console.log('PASS v5.3.298 safehouse quick-transfer bars');
