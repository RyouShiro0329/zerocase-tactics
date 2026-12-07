const fs=require('fs');
const src=fs.readFileSync('js/exploration/region-system.js','utf8');
function ok(v,m){if(!v)throw new Error(m)}
ok(/showMapTransition\([^\n]*openNode\(c\.to,c\.entry\)/.test(src),'floor connector must enter through openNode so each new floor runs its opening camera');
ok(/__zeroCaseTravelCamera\(player,target,1450\)/.test(src),'outbound opening camera should use the slower 1450ms glide');
ok(/__zeroCaseTravelCamera\(target,player,1000\)/.test(src),'return opening camera should use the slower 1000ms glide');
console.log('PASS v5.3.266 floor opening camera speed');
