// Node 20+. Exercise the course functions without a browser or the learner's real data.
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const assert = require('node:assert/strict'), {execFileSync}=require('node:child_process');
const root=path.join(__dirname,'..');
const rootIndex=path.join(root,'index.html');
const html=fs.readFileSync(fs.existsSync(rootIndex)?rootIndex:path.join(root,'dist/index.html'),'utf8');
const script=html.split('<script>')[1].split('</script>')[0];
const fixture={notes:[{title:'旧笔记',body:'测试历史内容',date:'2025'}],draft:{body:'未保存草稿'},
  course:{read:{'1-2':true},done:{'1-1':true},scores:{'1-1':0,'8-2':3},last:'8-2',
  round:{mode:'mix',idx:1,ids:['1-1','8-2'],results:[true]}}};
let saved=JSON.stringify(fixture), exported;
const nodes=new Map();
function element(selector){
 if(!nodes.has(selector))nodes.set(selector,{innerHTML:'',value:'',style:{},setAttribute(){},
  classList:{add(){},toggle(){}},insertAdjacentHTML(){},click(){},querySelector:element,querySelectorAll:()=>[]});
 return nodes.get(selector)
}
const context=vm.createContext({document:{querySelector:element,querySelectorAll:()=>[],createElement:element},
   location:{hash:'#home'},window:{},scrollTo(){},setTimeout(){},
   localStorage:{getItem(k){assert.equal(k,'joint-lab.v1');return saved},setItem(k,v){assert.equal(k,'joint-lab.v1');saved=v}},
   URL:class extends URL{static createObjectURL(blob){exported=blob;return 'blob:test'}}, Blob});
const run=code=>vm.runInContext(code,context);
run(script);
assert.deepEqual(JSON.parse(saved).notes,fixture.notes);
assert.equal(run('prevLesson().id'),'8-2');
assert.equal(run('learning.done["1-1"] && learning.read["1-2"]'),true);
assert.equal(run('misses()[0].id'),'8-2');
run('test("mix")');
assert.equal(run('round.idx'),1);
assert.equal(run('round.ids[round.idx]'),'8-2');
run('respond("8-2",order.indexOf(0),"runQ");advance()');
assert.match(element('#app').innerHTML,/答对 2 \/ 2/);
assert.equal(run('misses().length'),0);
run('test("loop"); respond(round.ids[0],order.indexOf(3),"runQ"); advance()');
assert.equal(run('misses()[0].id'),'1-5');
run('test("retry",true)');
assert.equal(run('round.ids.join()'),'1-5');
run('test("mix",true)');
assert.equal(run('round.ids.length'),run('chapters.length'));
for(const key of ['#home','#bench','#map','#quiz','#unit','#tests','#labs','#notes']){
 run('location.hash='+JSON.stringify(key)+';render()');
 assert.ok(element('#app').innerHTML.length>50,key);
}
const ids=run('list.map(t=>t.id)');
for(const id of ids){
 run('lesson('+JSON.stringify(id)+')');
 assert.equal(run('learning.last'),id);
 assert.match(element('#app').innerHTML,/验收标准/);
 assert.match(element('#inline').innerHTML,/暂时不确定/);
 assert.doesNotMatch(element('#app').innerHTML,/undefined(?! reference)|NaN/);
}
assert.ok(run('routes.every(r=>r[3].every(getLesson)) && loopIds.every(getLesson) && stagesOfLoop.every(r=>getLesson(r.at(-1)))'));
assert.deepEqual(JSON.parse(saved).draft,fixture.draft);
const cases=execFileSync('python3',[path.join(root,'examples/closed_loop.py')],{encoding:'utf8'}).trim().split('\n').map(x=>JSON.parse(x));
for(const {input,...expected} of cases){
 const {trace,...actual}=run('rollout('+input.join(',')+')');
 assert.equal(trace.length,701);
 for(const [k,v] of Object.entries(expected))assert.equal(actual[k],v,k);
}
assert.ok(run('rollout(20,275,0).overshoot>baseline.overshoot'));
assert.ok(run('rollout(20,50,550).trace[180].u===0 && rollout(20,50,550).trace[180].v>0'));
run('download()');
exported.text().then(md=>{
 assert.ok(md.includes('旧笔记') && md.includes('测试历史内容'));
 for (const id of ids)assert.ok(md.includes(id+' '),id);
 console.log('OK:',ids.length,'lessons, old state, scoring, retry, routes, export,',cases.length,'cross-language simulations');
});
