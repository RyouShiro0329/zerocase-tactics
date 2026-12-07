const fs=require('fs'),assert=require('assert');
const rt=fs.readFileSync('js/core/game-runtime.js','utf8');
const cam=fs.readFileSync('js/combat/cinematic-camera.js','utf8');
assert(rt.includes('const pendingEnemyDeathVisuals=new WeakSet()'),'death visual state must stay transient');
assert(rt.includes('markEnemyDeathVisualPending(e);'),'lethal player damage must mark pending visual death');
assert(rt.includes('Number(e.hp)>0||pendingEnemyDeathVisuals.has(e)'),'visual projection must retain lethally-hit enemy through sequence settle');
assert(rt.includes('window.zeroCaseCombatVisualEnemies=combatVisualEnemies'),'canonical terrain renderer can consume pending-death visual projection');
assert(rt.includes('window.zeroCaseCommitEnemyDeathVisuals=commitEnemyDeathVisuals'),'runtime must expose visual commit without save state');
const wait=cam.indexOf('await window.zeroCaseWaitForCombatFloatSettled()');
const commit=cam.indexOf('window.zeroCaseCommitEnemyDeathVisuals?.()',wait);
assert(wait>=0&&commit>wait,'death visual commit must occur only after combat float/sequence settle');
// 移除刻度後直接執行血條正式百分比函式，不以刻度內公式冒充HP同步。
const vm=require('vm'),hpContext={};vm.createContext(hpContext);
vm.runInContext(rt.slice(rt.indexOf('function fallbackCombatHpPercent('),rt.indexOf('function fallbackCombatHpTicks(')),hpContext);
for(const [hp,max,expected] of [[0,200,0],[50,200,25],[100,200,50],[200,200,100],[250,200,100],[-10,200,0]])assert.strictEqual(hpContext.fallbackCombatHpPercent(hp,max),expected,'備援血條應依真實HP更新');
assert(cam.includes('preserveViewport(()=>((window.renderCombat||render12)()))'),'cinematic hit path must keep per-hit render updates');
console.log('PASS v5.6.1 enemy death visual commit + dynamic HP bar');
