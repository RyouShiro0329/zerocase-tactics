'use strict';
const fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const retired='_BACKUP_V5_3_159_TURN_BANNER';
assert(!fs.existsSync(path.join(root,retired)),retired+' must be retired from the current formal project');
const rootBackups=fs.readdirSync(root,{withFileTypes:true}).filter(x=>x.isDirectory()&&x.name.startsWith('_BACKUP_')).map(x=>x.name);
assert.deepStrictEqual(rootBackups,[],'current formal project must not carry one-off _BACKUP_* working snapshots: '+rootBackups.join(', '));
for(const rel of ['js','build']){
  const stack=[path.join(root,rel)];
  while(stack.length){
    const dir=stack.pop();
    for(const ent of fs.readdirSync(dir,{withFileTypes:true})){
      const full=path.join(dir,ent.name);
      if(ent.isDirectory()) stack.push(full);
      else if(ent.isFile()&&/\.(?:js|json|css|html)$/i.test(ent.name)) assert(!fs.readFileSync(full,'utf8').includes(retired),'runtime/build reference remains in '+path.relative(root,full));
    }
  }
}
const rules=read('DEVELOPMENT_RULES.md');
assert(rules.includes('### v5.3.352 正式回復點與一次性 `_BACKUP_*` 退役政策'),'missing current backup lifecycle policy');
assert(rules.includes('完整正式 ZIP'),'formal ZIP recovery source must be documented');
const handoff=read('CURRENT_HANDOFF.md');
assert(handoff.includes('目前版本：`ZeroCase_v5.12.1`'),'handoff current version mismatch');
assert(handoff.includes(retired),'handoff must record the retired snapshot');
const manifest=JSON.parse(read('build/standalone-modules.json'));
assert.strictEqual(manifest.version,'5.12.1');
assert.strictEqual(manifest.modules.length,85);
console.log('PASS v5.3.359 one-off backup retirement / formal checkpoint policy');
