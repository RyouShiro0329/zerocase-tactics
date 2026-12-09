// 四人連線測試（BroadcastChannel 開房 + 本機 WebRTC 直連）
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']});
const ctx=await b.newContext({viewport:{width:844,height:390}});const errs=[];
const pages=[];for(let i=0;i<4;i++){const p=await ctx.newPage();p.on('pageerror',e=>errs.push(i+': '+e.message+' '+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='error')errs.push(i+' console: '+m.text())});await p.goto('http://localhost:8797/index.html?net=bc');pages.push(p);}
for(const p of pages) await p.waitForSelector('#mpHost',{timeout:90000});
const [h,...cs]=pages;
await h.fill('#mpName','房主');await h.click('#mpHost');await h.waitForSelector('#mpBox .mpc b',{timeout:15000});
const code=await h.textContent('#mpBox .mpc b');console.log('code',code);
for(const [i,c] of cs.entries()){await c.fill('#mpName','隊友'+(i+1));await c.click('#mpJoin');await c.fill('#mpCode',code);await c.click('#mpGo');}
await h.waitForTimeout(6000);
console.log('host lobby',(await h.textContent('#mpBox')).replace(/\s+/g,' '));
console.log('c1 lobby',(await cs[0].textContent('#mpBox')).replace(/\s+/g,' '));
await h.screenshot({path:'mp_lobby.png'});
await h.click('#mpStart');await h.waitForTimeout(4000);
const st=async p=>p.evaluate(()=>({started:__G.MP.started,host:__G.MP.host,R:[...__G.MP.R.values()].map(r=>[r.name,r.x.toFixed(1),r.z.toFixed(1)]),Z:__G.Z.length,P:[__G.P.x.toFixed(1),__G.P.z.toFixed(1)],floor:__G.floor}));
for(const p of pages) console.log(JSON.stringify(await st(p)));
// host & clients: make everyone invincible-ish; spawn an enemy near client1 on host
await h.evaluate(()=>{const P=__G.P;P.hp=P.mhp=9999;const e=__G.spawnEnemy('infected',P.x+3,P.z);e.state='chase';e.alert=1;window.__te=e;});
for(const c of cs) await c.evaluate(()=>{__G.P.hp=__G.P.mhp=9999;});
await h.waitForTimeout(2500);
const te=await h.evaluate(()=>({id:__te.id,x:__te.x.toFixed(2),z:__te.z.toFixed(2),tp:__te.tp?.name||'host'}));console.log('host enemy',JSON.stringify(te));
console.log('c1 sees',await cs[0].evaluate(id=>{const e=__G.Z.find(e=>e.id===id);return e?[e.x.toFixed(2),e.z.toFixed(2),e.hp]:null},te.id));
// client1 shoots the enemy directly via damage path: aim & fire
const hp0=await h.evaluate(()=>__te.hp);
await cs[0].evaluate(id=>{const e=__G.Z.find(e=>e.id===id);const P=__G.P;const a=__G.aim;a.on=true;a.t=5;const dx=e.x-P.x,dz=e.z-P.z,l=Math.hypot(dx,dz);a.rx=dx/l;a.rz=dz/l;a.dx=a.rx;a.dz=a.rz;a.tgt=e;__G.fire();},te.id);
await h.waitForTimeout(1500);
console.log('enemy hp host',hp0,'->',await h.evaluate(()=>__te.hp), 'c1 mag', await cs[0].evaluate(()=>JSON.stringify(__G.INV.mags)));
// wait for enemy to attack someone
await h.waitForTimeout(6000);
for(const p of pages) console.log('hp',await p.evaluate(()=>[__G.MP.host?'H':'C',Math.round(__G.P.hp),__G.P.downT.toFixed(1),__G.P.grabT.toFixed(1)]));
console.log('links',await h.evaluate(()=>[...__G.MP.net.links.values()].map(l=>l.direct?'direct':l.relay?'relay':'?')));
for(const [i,p] of pages.entries()) await p.screenshot({path:`mp_${i}.png`});
console.log('errs',errs.slice(0,10).join('\n'));await b.close();})();
