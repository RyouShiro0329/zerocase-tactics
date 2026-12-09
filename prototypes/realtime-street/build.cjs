const fs=require('fs'),path=require('path'),{execSync}=require('child_process');process.chdir(__dirname);
const R=path.resolve(__dirname,'../..')+'/';
const window={ZERO_CASE_HOTEL_LAYOUT:{floors:[]}};
new Function('window',fs.readFileSync(R+'js/exploration/street-layout-data.js','utf8'))(window);
const F=window.ZERO_CASE_HOTEL_LAYOUT.floors.find(f=>f.id==='district_street');
// 旅館 1F–3F：窗戶格改成「牆＋窗戶樣式」，標記為室內樓層
const hw={};new Function('window',fs.readFileSync(R+'js/exploration/hotel-layout-data.js','utf8'))(hw);
const FLOORS={district_street:F};
for(const f of hw.ZERO_CASE_HOTEL_LAYOUT.floors){const n=f.cols*f.rows;const g={id:f.id,name:f.name,cols:f.cols,rows:f.rows,indoor:true,tiles:[],styles:new Array(n).fill(''),decos:new Array(n).fill(''),objects:f.objects};
  f.tiles.forEach((t,i)=>{if(t==='window'){g.tiles.push('wall');g.styles[i]='window';}else g.tiles.push(t);});FLOORS[f.id]=g;}
const spr=JSON.parse(fs.readFileSync(fs.existsSync('spr.json')?'spr.json':'../zcst/spr.json','utf8'));
execSync('node_modules/.bin/esbuild src/main.js --bundle --minify --format=iife --target=es2020 --outfile=out/bundle.js --log-level=warning',{stdio:'inherit'});
const b=fs.readFileSync('out/bundle.js','utf8').replace(/<\/script/g,'<\\/script');
let t=fs.readFileSync('tpl.html','utf8');
t=t.replace('/*FLOOR*/null',()=>JSON.stringify(FLOORS)).replace('/*FACE*/""',()=>JSON.stringify(spr.maggie)).replace('/*BUNDLE*/',()=>b);
fs.writeFileSync('out/index.html',t);console.log('ok',(t.length/1024|0)+'KB bundle',(b.length/1024|0)+'KB');
