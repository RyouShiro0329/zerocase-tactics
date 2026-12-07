#!/usr/bin/env node
'use strict';
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),owners=JSON.parse(fs.readFileSync(path.join(root,'build','runtime-owners.json'),'utf8'));
function listJs(dir){const out=[];for(const item of fs.readdirSync(dir,{withFileTypes:true})){const full=path.join(dir,item.name);if(item.isDirectory())out.push(...listJs(full));else if(item.isFile()&&item.name.endsWith('.js'))out.push(path.relative(root,full).replaceAll(path.sep,'/'));}return out.sort();}
const files=listJs(path.join(root,'js')),sources=Object.fromEntries(files.map(file=>[file,fs.readFileSync(path.join(root,file),'utf8')]));
const fail=[];
if(/addEventListener\s*\(/.test(sources['js/exploration/exploration-controller.js']||''))fail.push('exploration-controller must not bind events');
if((sources['js/exploration/exploration-input.js']||'').includes('document.addEventListener')===false)fail.push('retained legacy input signature missing');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'build','standalone-modules.json'),'utf8'));
if(manifest.modules.includes('js/exploration/exploration-input.js'))fail.push('legacy exploration-input must remain excluded');
for(const [api,owner] of Object.entries(owners.criticalApis)){
  const token='window.'+api;
  const hits=files.filter(file=>(sources[file]||'').includes(token));
  if(!hits.includes(owner))fail.push(api+' missing from '+owner);
  const escaped=api.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const assignment=new RegExp('(?:window\\.'+escaped+'(?![A-Za-z0-9_$])\\s*=(?!=)|Object\\.assign\\(window\\.'+escaped+'(?![A-Za-z0-9_$]))');
  const foreign=files.filter(file=>file!==owner&&file!=='js/core/runtime-health.js'&&assignment.test(sources[file]||''));
  if(foreign.length)fail.push(api+' has foreign owner token: '+foreign.join(', '));
}
const modular=sources['js/core/modular-core-v4.js']||'',character=sources['js/characters/character-selection-input.js']||'';
for(const token of ["$('app')","$('combat')",'document.addEventListener'])if(!modular.includes(token))fail.push('modular owner signature missing: '+token);
if(!character.includes("getElementById('characterSelect')")||!character.includes('lastPointerAt'))fail.push('character owner or pointer dedupe missing');
if(fail.length){console.error('Runtime owner check failed:\n- '+fail.join('\n- '));process.exit(1);}
console.log('Runtime owners OK: '+Object.keys(owners.eventOwners).length+' event scopes, '+Object.keys(owners.criticalApis).length+' critical APIs');
