// Build the independent Pages experiment from the pinned production sources.
// Run npm ci in source/ first. The production files are never overwritten.
import {execFileSync as run} from 'node:child_process';
import {copyFileSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
const here=fileURLToPath(new URL('.',import.meta.url));
const root=join(here,'..'), dir=mkdtempSync(join(tmpdir(),'hapikara-gardens-'));
const base='298177f';
try{
  const snapshot=run('git',['archive',base,'source','LICENSE'],{cwd:root,maxBuffer:16000000});
  run('tar',['-xf','-'],{cwd:dir,input:snapshot});
  run('git',['apply','--no-index',join(here,'Essai.patch')],{cwd:dir});
  const cwd=join(dir,'source');
  symlinkSync(join(root,'source','node_modules'),join(cwd,'node_modules'),'dir');
  const npm=task=>run('npm',['run',task],{cwd,stdio:'inherit'});
  for(const test of ['ambiance','gamepad','mechanism','fullscreen','plan'])npm('check:'+test);
  npm('build');
  npm('check:bundle');
  npm('build:dev');
  const inject=(s,key,val)=>{
    if(!s.includes(key)) throw Error('Missing build marker: '+key);
    return s.replace(key,()=>val);
  };
  let s=readFileSync(join(dir,'dev.html'),'utf8');
  s=s.replace(/<title>.*?<\/title>/,'<title>Jardins</title>');
  s=inject(s,'new URLSearchParams(location.search)',"new URLSearchParams('?auto&mesure&lv=0&w=1920&h=1200')");
  s=inject(s,'  requestAnimationFrame(frame);\n','  if (!window.studyFinished) requestAnimationFrame(frame);\n');
  s=inject(s,'})().catch(e=>{console.error(e);',readFileSync(join(here,'mesure.js'),'utf8')+'})().catch(e=>{console.error(e);');
  copyFileSync(join(dir,'index.html'),join(here,'Jardins.html'));
  writeFileSync(join(here,'Mesure-Jardins.html'),s);
}finally{
  rmSync(dir,{recursive:true,force:true});
}
