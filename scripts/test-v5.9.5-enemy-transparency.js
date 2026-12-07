'use strict';
const cp=require('child_process'),path=require('path');
const root=path.resolve(process.argv.find(a=>a.startsWith('--root='))?.slice(7)||path.join(__dirname,'..'));
const result=cp.spawnSync('python3',[path.join(__dirname,'test-v5.9.5-enemy-transparency.py'),'--root='+root],{encoding:'utf8'});
process.stdout.write(result.stdout||'');process.stderr.write(result.stderr||'');
if(result.error){console.error('失敗：無法執行透明資產測試',result.error.message);process.exit(1);}
process.exit(result.status===0?0:1);
