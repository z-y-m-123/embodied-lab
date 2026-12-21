// Export desktop C11 lessons using exactly the source available in the reader.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..');
const file=fs.existsSync(path.join(root,'primer.js'))?path.join(root,'primer.js'):path.join(root,'dist','primer.js');
const api=vm.runInNewContext(fs.readFileSync(file,'utf8')+'\n;({zPrograms,zTrace,zHal})');
const output=path.resolve(process.argv[2]||'primer-c');
fs.mkdirSync(output,{recursive:false});
const manifest=[];
for(const [id,params] of Object.entries(api.zPrograms)){
 for(const n of params){
  const trace=api.zTrace(id,n),name=id+'-'+n+'.c';
  fs.writeFileSync(path.join(output,name),trace.source);
  manifest.push({name,stdout:trace.stdout});
 }
}
fs.writeFileSync(path.join(output,'expected.json'),JSON.stringify(manifest,null,2));
fs.writeFileSync(path.join(output,'stm32-hal-fragment.txt'),api.zHal+'\n');
console.log('Exported',manifest.length,'C11 desktop programs and one separate STM32 HAL fragment');
