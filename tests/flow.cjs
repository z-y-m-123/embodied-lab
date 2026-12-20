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
  classList:{add(){},toggle(){}},insertAdjacentHTML(){},focus(){},click(){},querySelector:element,querySelectorAll:()=>[]});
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

// Timing, data continuity and numeric practice
for(const params of [[30,50,100,0],[40,60,100,0],[20,25,100,400],[20,120,100,0],[55,15,75,50],[5,10,30,1000],[60,200,300,0]]){
 const args=params.flatMap((v,i)=>['--'+['hz','cost','ttl','outage'][i],String(v)]);
 const py=JSON.parse(execFileSync('python3',[path.join(root,'examples/frame_trace.py'),...args,'--json'],{encoding:'utf8'}));
 for(const [i,ref] of py.entries()){
  const {points,...actual}=run('pipeline('+params.join(',')+','+!!i+')');
  assert.equal(points.length,601);
  assert.deepEqual(JSON.parse(JSON.stringify(actual)),ref);
  for(const event of actual.events){
   assert.equal(event.tick-event.born,event.age);
   assert.equal(event.reason==='采用',!event.cut&&event.age<=params[2]);
  }
 }
}
assert.equal(run('pipeline(30,50,100,0,false).events[3].age'),105);
assert.equal(run('pipeline(30,40,100,0,false).events[3].age'),65);
assert.equal(run('pipeline(40,60,100,0,false).events[1].reason'),'采用');
assert.equal(run('pipeline(40,60,95,0,false).events[1].reason'),'超龄拒绝');
assert.equal(run('pipeline(20,25,100,400,true).lost'),8);
assert.equal(run('pipeline(20,120,100,0,true).valid'),0);
for (const route of ['#trace','#practice','#practice/2','#test/trace']){
 run('location.hash='+JSON.stringify(route)+';render()');
 assert.ok(element('#app').innerHTML.length>50);
}
assert.equal(run('round.ids.length'),run('newIds.length'));
run('respond(round.ids[0],order.indexOf(0),"runQ");advance();test("loop",true);test("trace")');
assert.equal(run('round.idx'),1);
run('traceLab();tracePreset(2);saveTrace()');
assert.match(JSON.parse(saved).notes[0].body,/丢包 8 帧/);
const answers=[[105,65],[185,190],[2,-1],[5,2]];
answers.forEach(([a,b],i)=>{
 run('practice('+i+');gradeField('+i+',-999)');
 assert.equal(run('evidencePassed()'),i);
 run('gradeField('+i+','+a+');fieldVariant('+i+',1);gradeField('+i+','+b+')');
 assert.equal(run('evidencePassed()'),i+1);
});
run('fieldNote(0,{});download()');
assert.deepEqual(JSON.parse(saved).draft,fixture.draft);
assert.equal(JSON.parse(saved).notes.at(-1).title,'旧笔记');
exported.text().then(md=>assert.ok(md.includes('首周实训')&&md.includes('65 ms')&&md.includes('逐帧排查')));
console.log('OK: event-by-event comparison, session switching, first-week practice, preserved draft and notes');

// The retry list must include misses acquired while revisiting another quiz.
run('learning.scores={"1-5":3,"8-2":1};test("retry",true);respond("1-5",order.indexOf(0),"runQ");advance()');
run('test("trace",true);respond(round.ids[0],order.indexOf(3),"runQ");test("retry")');
assert.equal(run('round.ids.join()'),'1-5,8-2,1-8');
assert.equal(run('round.idx'),1);
assert.equal(run('round.results[0]'),true);
run('learning.scores["8-2"]=0;test("retry")');
assert.equal(run('round.ids.join()'),'1-5,1-8');
assert.equal(run('round.idx'),1);
