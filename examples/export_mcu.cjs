// Export the static lab sources into a new folder without altering any existing project.
const path=require('node:path'),fs=require('node:fs'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const src=path.join(root,fs.existsSync(path.join(root,'mcu.js'))?'mcu.js':'dist/mcu.js');
const {smCode,pinRows,smRows}=vm.runInNewContext(fs.readFileSync(src,'utf8')+'\n;({smCode,pinRows,smRows})');
const dir=path.resolve(process.argv[2]||'joint-mcu');
fs.mkdirSync(dir);
for(const [id,body] of Object.entries(smCode)){
 const ino=['uno','fade','knob'].includes(id);
 const sub=path.join(dir,ino?'arduino/'+id:'hal-fragments');
 fs.mkdirSync(sub,{recursive:true});
 fs.writeFileSync(path.join(sub,id+(ino?'.ino':'.c')),body+'\n');
}
function csv(name,rows){
 const data=rows.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n');
 fs.writeFileSync(path.join(dir,name+'.csv'),'\ufeff'+data+'\r\n');
}
csv('pins',[['LQFP48','名称','常用功能','查图提示'],...pinRows.map((r,i)=>[i+1,...r])]);
csv('checklist',[['课程','准备','操作','验收','个人证据'],...smRows.map(r=>[r[1],r[4],r[5],r[6],''])]);
console.log('Exported',Object.keys(smCode).length,'examples and',pinRows.length,'pins to',dir);
