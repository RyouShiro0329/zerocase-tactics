const {chromium}=require('playwright');
const Q=process.argv[2]||'net=bc';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']});
const ctx=await b.newContext({viewport:{width:844,height:390}});const errs=[];
const pages=[];for(let i=0;i<2;i++){const p=await ctx.newPage();p.on('pageerror',e=>errs.push(i+': '+e.message+' '+(e.stack||'').split('\n')[1]));await p.goto('http://localhost:8797/index.html?'+Q);pages.push(p);}
for(const p of pages) await p.waitForSelector('#mpHost',{timeout:90000});
const [h,c]=pages;
await h.click('#mpHost');await h.waitForSelector('#mpBox .mpc b',{timeout:15000});const code=await h.textContent('#mpBox .mpc b');
await c.click('#mpJoin');await c.fill('#mpCode',code);await c.click('#mpGo');
await h.waitForTimeout(5000);await h.click('#mpStart');await h.waitForTimeout(3000);
for(const p of pages) await p.evaluate(()=>{__G.P.hp=__G.P.mhp=5000;for(const e of __G.Z){e.dead=true;e.hp=-1}__G.INV.rows=8;});
const inv=p=>p.evaluate(()=>__G.INV.items.reduce((a,i)=>a+i.n,0));
// 1. 兩人同時搜同一個櫃子
const si=await h.evaluate(()=>{const P=__G.P;let bi=-1,bd=1e9;__G.spots.forEach((s,i)=>{if(s.done||!s.rewards.length)return;const d=Math.hypot(s.x+.5-P.x,s.y+.5-P.z);if(d<bd){bd=d;bi=i}});return bi});
const sp=await h.evaluate(i=>{const s=__G.spots[i];return [s.x+.5,s.y+.5,s.name,JSON.stringify(s.rewards)]},si);
console.log('spot',si,sp);
// place both players at a free tile adjacent to the spot
const pos=await h.evaluate(([x,z])=>{for(const [dx,dz] of [[.6,0],[-.6,0],[0,.6],[0,-.6],[.6,.6],[-.6,-.6]]){const nx=x+dx,nz=z+dz;if(!__G.solid(Math.floor(nx),Math.floor(nz)))return [nx,nz]}return [x,z]},sp);
for(const p of pages) await p.evaluate(([x,z])=>__G.tp(x,z),pos);
await h.waitForTimeout(600);
const a0=[await inv(h),await inv(c)];
console.log('act labels',await h.textContent('#bAct'),'/',await c.textContent('#bAct'));
await Promise.all(pages.map(p=>p.evaluate(()=>document.getElementById('bAct').click())));
await h.waitForTimeout(700);
console.log('host sees client searching sr=',await h.evaluate(()=>[...__G.MP.R.values()][0].sr),'client sees host sr=',await c.evaluate(()=>[...__G.MP.R.values()][0].sr));
await h.waitForTimeout(3000);
for(const p of pages) await p.evaluate(()=>{const x=document.getElementById('cx');if(!document.getElementById('card').hidden)x.click()});
const a1=[await inv(h),await inv(c)];
console.log('inv before',a0,'after',a1,'spot done host/client',await h.evaluate(i=>__G.spots[i].done,si),await c.evaluate(i=>__G.spots[i].done,si));
console.log('host msgs',await h.evaluate(()=>document.getElementById('msg').innerText.replace(/\n/g,' | ')));
console.log('client msgs',await c.evaluate(()=>document.getElementById('msg').innerText.replace(/\n/g,' | ')));
// 2. 隊友丟彈藥，房主撿
const it=await c.evaluate(()=>{const it=__G.INV.items.find(i=>i.id==='ammo9');__G.dropItem(it);return it.n});
await h.waitForTimeout(1500);
console.log('dropped ammo9',it,'gi host',await h.evaluate(()=>__G.gi.map(g=>g.id+'x'+g.n)),'gi client',await c.evaluate(()=>__G.gi.map(g=>g.id+'x'+g.n)));
const g=await h.evaluate(()=>{const g=__G.gi.find(g=>g.id==='ammo9');__G.tp(g.x+.1,g.z);return g.gid});
await h.waitForTimeout(400);console.log('host act',await h.textContent('#bAct'));
const hb=await h.evaluate(()=>__G.INV.items.filter(i=>i.id==='ammo9').reduce((a,i)=>a+i.n,0));
await h.evaluate(()=>document.getElementById('bAct').click());await h.waitForTimeout(1500);
console.log('host ammo9',hb,'->',await h.evaluate(()=>__G.INV.items.filter(i=>i.id==='ammo9').reduce((a,i)=>a+i.n,0)),'gi host',await h.evaluate(()=>__G.gi.length),'client',await c.evaluate(()=>__G.gi.length));
// 3. 房主丟手槍，隊友撿（槍內子彈跟著走）
await h.evaluate(()=>{__G.INV.mags.pistol=7;__G.dropItem(__G.INV.items.find(i=>i.id==='pistol'))});await h.waitForTimeout(1200);
await c.evaluate(()=>{const it=__G.INV.items.find(i=>i.id==='pistol');if(it){__G.INV.items.splice(__G.INV.items.indexOf(it),1);delete __G.INV.mags.pistol}const g=__G.gi.find(g=>g.id==='pistol');__G.tp(g.x+.1,g.z)});
await c.waitForTimeout(400);console.log('client act',await c.textContent('#bAct'));await c.evaluate(()=>document.getElementById('bAct').click());await c.waitForTimeout(1800);
console.log('client pistol',await c.evaluate(()=>[!!__G.INV.items.find(i=>i.id==='pistol'),__G.INV.mags.pistol]),'gi',await h.evaluate(()=>__G.gi.length),await c.evaluate(()=>__G.gi.length));
// 4. 移動中斷搜索
const s2=await c.evaluate(()=>{const P=__G.P;let bi=-1,bd=1e9;__G.spots.forEach((s,i)=>{if(s.done)return;const d=Math.hypot(s.x+.5-P.x,s.y+.5-P.z);if(d<bd){bd=d;bi=i}});const s=__G.spots[bi];return [bi,s.x+.5,s.y+.5]});
await c.evaluate(([i,x,z])=>{for(const [dx,dz] of [[.6,0],[-.6,0],[0,.6],[0,-.6]]){if(!__G.solid(Math.floor(x+dx),Math.floor(z+dz))){__G.tp(x+dx,z+dz);return}}},s2);
await c.waitForTimeout(300);await c.evaluate(()=>document.getElementById('bAct').click());await c.waitForTimeout(400);
const mid=await c.evaluate(()=>!!__G.srch);await c.evaluate(()=>{__G.keys.KeyW=true});await c.waitForTimeout(300);await c.evaluate(()=>{__G.keys.KeyW=false});
console.log('search started',mid,'after move',await c.evaluate(()=>!!__G.srch),'spot still open',await h.evaluate(i=>!__G.spots[i].done,s2[0]));
// 5. 隊友死亡，背包掉地上
const n0=await inv(c);await c.evaluate(()=>__G.hurt(99999,'測試'));await h.waitForTimeout(1500);
console.log('client died items',n0,'-> bag',await inv(c),'gi host',await h.evaluate(()=>__G.gi.length),'client',await c.evaluate(()=>__G.gi.length));
await h.screenshot({path:'loot_h.png'});
console.log('errs',errs.slice(0,10).join('\n'));await b.close();})();
