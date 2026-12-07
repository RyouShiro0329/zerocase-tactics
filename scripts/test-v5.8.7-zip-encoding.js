'use strict';
const cp=require('child_process'),path=require('path');
const r=cp.spawnSync('python3',['-B','scripts/test-v5.8.7-zip-encoding.py'],{cwd:path.resolve(__dirname,'..'),encoding:'utf8'});
process.stdout.write(r.stdout||'');process.stderr.write(r.stderr||'');
if(r.error){console.error('未測試：無法啟動 Python ZIP 回歸測試。');process.exit(1);}
process.exit(r.status===null?1:r.status);
