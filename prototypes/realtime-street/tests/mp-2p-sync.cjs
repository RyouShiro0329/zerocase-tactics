const {chromium}=require('playwright');
const Q=process.argv[2]||'net=bc';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']});
const ctx=await b.newContext({viewport:{width:844,height:390}});const errs=[];
const pages=[];for(let i=0;i<2;i++){const p=await ctx.newPage();p.on('pageerror',e=>errs.push(i+': '+e.message+' '+(e.stack||'').split('\n')[1]));await p.goto('http://localhost:8797/index.html?'+Q);pages.push(p);}
for(const p of pages) await p.waitForSelector('#mpHost',{timeout:90000});
const [h,c]=pages;
await h.click('#mpHost');await h.waitForSelector('#mpBox .mpc b',{timeout:15000});const code=await h.textContent('#mpBox .mpc b');
await c.click('#mpJoin');await c.fill('#mpCode',code);await c.click('#mpGo');
await h.waitForTimeout(Q.includes('p2p=0')?4000:5000);console.log('link',await h.evaluate(()=>[...__G.MP.net.links.values()].map(l=>l.direct?'direct':l.relay?'relay':'?')));
await h.click('#mpStart');await h.waitForTimeout(3000);
await c.evaluate(()=>{__G.P.hp=__G.P.mhp=500;});await h.evaluate(()=>{__G.P.hp=__G.P.mhp=500;});
// enemy next to client
const cp=await c.evaluate(()=>[__G.P.x,__G.P.z]);
await h.evaluate(([x,z])=>{for(const e of __G.Z){if(Math.hypot(e.x-x,e.z-z)<8){e.dead=true;e.hp=-1}}const e=__G.spawnEnemy('knife',x+1.2,z);e.hp=e.mhp=9999;e.state='chase';e.alert=1;window.__te=e;},cp);
await h.waitForTimeout(9000);
console.log('client hp',await c.evaluate(()=>[Math.round(__G.P.hp),__G.P.downT.toFixed(2),__G.P.bleed]),'host hp',await h.evaluate(()=>Math.round(__G.P.hp)),'target',await h.evaluate(()=>__te.tp?.name||'host'));
console.log('client msgs',await c.evaluate(()=>document.getElementById('msg').innerText.replace(/\n/g,' | ')));
await h.evaluate(()=>{__te.dead=true;__te.hp=-1;});
// door: client toggles nearest door
const di=await c.evaluate(()=>{const P=__G.P;let bi=-1,bd=1e9;__G.doors.forEach((d,i)=>{const dd=Math.hypot(d.x+.5-P.x,d.y+.5-P.z);if(dd<bd&&!d.broken){bd=dd;bi=i}});const d=__G.doors[bi];__G.tp(d.x+.5+(__G.solid(d.x+1,d.y)?0:0.9),d.y+.5+(__G.solid(d.x+1,d.y)?0.9:0));return [bi,d.open];});
await c.waitForTimeout(400);await c.evaluate(()=>document.getElementById('bAct').click());await c.waitForTimeout(1500);
console.log('door',di,'client',await c.evaluate(i=>__G.doors[i].open,di[0]),'host',await h.evaluate(i=>__G.doors[i].open,di[0]));
// floor: host goes downstairs
const s=await h.evaluate(()=>{const s=__G.stairs.find(s=>s.to&&s.to!==__G.floor);__G.enterFloor(s.to,s.ax,s.az,'下樓');return s.to;});
await h.waitForTimeout(3500);
console.log('floors host',await h.evaluate(()=>__G.floor),'client',await c.evaluate(()=>__G.floor),'client Z',await c.evaluate(()=>__G.Z.length),'host Z near',await h.evaluate(()=>__G.Z.length));
await c.screenshot({path:'mp_c_floor.png'});
console.log('errs',errs.slice(0,10).join('\n'));await b.close();})();
