'use strict';
const cp=require('child_process'),path=require('path');
const r=cp.spawnSync('python3',['scripts/test-v5.8.0-http-assets.py'],{cwd:path.resolve(__dirname,'..'),encoding:'utf8'});
if(r.error){console.error('未測試：HTTP 媒體測試無法啟動 Python。');process.exit(1);}
if(r.status!==0){console.error(r.stdout+r.stderr);process.exit(1);}
const result=JSON.parse(r.stdout.trim());
if(result['結果']!=='通過')throw Error('HTTP 媒體測試沒有通過');
// 以下只宣告實際執行的 HTTP／解碼測試；實機與瀏覽器限制另列正式交接文件。
console.log('通過：HTTP '+result['HTTP檔案數']+' 份檔案、'+result['圖片完整解碼']+' 張圖片完整解碼、'+result['音訊metadata解碼']+' 份音訊 metadata 解碼。');
