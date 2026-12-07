'use strict';
const fs=require('fs');
const path=require('path');
const root=path.resolve(__dirname,'..');
const cam=fs.readFileSync(path.join(root,'js/camera/camera-controller.js'),'utf8');
function ok(v,m){if(!v)throw new Error(m)}
ok(/\(p\.c-2\)\*cw/.test(cam),'zero-based column must subtract 2 so player lands in 3rd visible column');
ok(/\(p\.r-2\)\*ch/.test(cam),'zero-based row must subtract 2 so player lands in 3rd visible row');
ok(!/\(p\.c-3\)\*cw/.test(cam),'legacy off-by-one column centering must be removed');
ok(!/\(p\.r-3\)\*ch/.test(cam),'legacy off-by-one row centering must be removed');
console.log('PASS v5.3.266 zero-based player centered camera');
