#!/usr/bin/env node
const zcExternal=require('./test-utils/external-source');
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm');const root=path.resolve(__dirname,'..');
const assert=(v,m)=>{if(!v)throw new Error(m)};
const region=zcExternal.readFile(path.join(root,'js/exploration/region-system.js'),'utf8');
const html=zcExternal.readFile(path.join(root,'index.html'),'utf8');
assert(region.includes("const VERSION='5.12.1'"),'region version');
for(const name of ['旅館','街區','消防局','購物中心','警察局','農場','滅菌部隊營地','滅菌部隊基地','地下研究所'])assert(region.includes(`name:'${name}'`),'missing '+name);
assert(html.includes('repeat(10,var(--zc-world-cell))'),'10x10 grid css');
assert(html.includes('calc(var(--zc-world-cell)*5)'),'5x5 viewport css');
assert(html.includes('for(let n=1;n<=100;n++)'),'100 cells');
assert(!html.includes('未知地點不會顯示')&&!html.includes('已知但尚未解鎖的地點會顯示淡色標記'),'world map must not explain hidden/locked rules');
assert(html.includes('worldRegionCell known locked')&&html.includes('aria-hidden="true"'),'unknown-hidden / known-locked behavior');
assert(html.includes('<span class="bottomNavEn">EXPLORE</span><b>探索</b>'),'explore nav label');
const sandbox={window:{S:{regionState:{activeTheme:'',activeNode:'',nodes:{},layoutVersion:231}},gridRC:s=>({r:Math.ceil(s/15),c:(s-1)%15+1})},console,Math};sandbox.window.window=sandbox.window;vm.createContext(sandbox);vm.runInContext(region,sandbox);
let themes=sandbox.window.ZERO_CASE_REGIONS.themes();assert(themes.length===1&&themes[0].id==='test','initial only hotel');
sandbox.window.ZERO_CASE_REGIONS.unlock('district');themes=sandbox.window.ZERO_CASE_REGIONS.themes();assert(!themes.some(t=>t.id==='district'),'已退役街區不可恢復成可玩入口');
console.log('v5.3.266 world exploration tests OK');
