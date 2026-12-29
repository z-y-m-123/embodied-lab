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
   URLSearchParams,history:{replaceState(a,b,url){context.location.hash=url}},location:{hash:'#home'},window:{},scrollTo(){},setTimeout(){},
   localStorage:{getItem(k){assert.equal(k,'joint-lab.v1');return saved},setItem(k,v){assert.equal(k,'joint-lab.v1');saved=v}},
   URL:class extends URL{static createObjectURL(blob){exported=blob;return 'blob:test'}}, Blob});
const run=code=>vm.runInContext(code,context);
run(fs.readFileSync(path.join(path.dirname(fs.existsSync(rootIndex)?rootIndex:path.join(root,'dist/index.html')),'electronics.js'),'utf8'));
run(fs.readFileSync(path.join(path.dirname(fs.existsSync(rootIndex)?rootIndex:path.join(root,'dist/index.html')),'mcu.js'),'utf8'));
run(fs.readFileSync(path.join(path.dirname(fs.existsSync(rootIndex)?rootIndex:path.join(root,'dist/index.html')),'studio.js'),'utf8'));
run(fs.readFileSync(path.join(path.dirname(fs.existsSync(rootIndex)?rootIndex:path.join(root,'dist/index.html')),'primer.js'),'utf8'));
run(fs.readFileSync(path.join(path.dirname(fs.existsSync(rootIndex)?rootIndex:path.join(root,'dist/index.html')),'academy.js'),'utf8'));
run(fs.readFileSync(path.join(path.dirname(fs.existsSync(rootIndex)?rootIndex:path.join(root,'dist/index.html')),'road.js'),'utf8'));
run(fs.readFileSync(path.join(path.dirname(fs.existsSync(rootIndex)?rootIndex:path.join(root,'dist/index.html')),'pathways.js'),'utf8'));
run(fs.readFileSync(path.join(path.dirname(fs.existsSync(rootIndex)?rootIndex:path.join(root,'dist/index.html')),'bench.js'),'utf8'));
run(fs.readFileSync(path.join(path.dirname(fs.existsSync(rootIndex)?rootIndex:path.join(root,'dist/index.html')),'pinout.js'),'utf8'));
for(const src of ['f103-lessons.js','f103.js','illustrations.js','study-cn.js','making.js','architecture.js','plan.js','capstones.js','portfolio.js','practice.js','feedback.js','analog-a.js','analog-d.js','analog.js','toolbox.js','stepper.js','system-data.js','system-advanced.js','linux-workshop-files.js','linux-workshop-data.js','field-files.js','field-models.js','field-data.js','system-course.js','linux-workshop.js','field-course.js','handbook.js'])run(fs.readFileSync(path.join(path.dirname(fs.existsSync(rootIndex)?rootIndex:path.join(root,'dist/index.html')),src),'utf8'));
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
exported.text().then(md=>assert.ok(md.includes('基础实训')&&md.includes('65 ms')&&md.includes('逐帧排查')));
console.log('OK: event-by-event comparison, session switching, foundation practice, preserved draft and notes');

// The retry list must include misses acquired while revisiting another quiz.
run('learning.scores={"1-5":3,"8-2":1};test("retry",true);respond("1-5",order.indexOf(0),"runQ");advance()');
run('test("trace",true);respond(round.ids[0],order.indexOf(3),"runQ");test("retry")');
assert.equal(run('round.ids.join()'),'1-5,8-2,1-8');
assert.equal(run('round.idx'),1);
assert.equal(run('round.results[0]'),true);
run('learning.scores["8-2"]=0;test("retry")');
assert.equal(run('round.ids.join()'),'1-5,1-8');
assert.equal(run('round.idx'),1);

// Electronics records have their own keys. Passing the prediction never marks a physical lab.
const kits=JSON.parse(run('JSON.stringify(kitRows)'));
assert.equal(new Set(kits.map(r=>r[0])).size,kits.length);
const linked=new Set(kits.flatMap(r=>r[2].split(' ')));
for (const id of ids.filter(k=>/^[3456]-/.test(k)))assert.ok(linked.has(id),id);
const original=run('JSON.stringify(learning.scores)');
run('electronics()');
for(const row of kits){
 const id=JSON.stringify(row[0]);
 assert.ok(run('kitRows.find(r=>r[0]==='+id+')[4].split(" ").every(k=>kitRefs[k].startsWith("https://"))'));
 run('location.hash="#electronics/"+'+id+';render()');
 assert.ok(element('#app').innerHTML.includes(row[1]));
 assert.ok(!element('#app').innerHTML.includes('undefined'));
 if(row[14])assert.ok(run('kitFiles['+JSON.stringify(row[14])+'].length>100'));
 element('#kitNumber').value='-99';run('checkKitPrediction()');
 assert.equal(JSON.parse(saved).electronics[row[0]].passed,false);
 element('#kitNumber').value=row[11];run('checkKitPrediction()');
 assert.equal(JSON.parse(saved).electronics[row[0]].passed,true);
 assert.ok(!JSON.parse(saved).electronics[row[0]].measured);
}
assert.equal(run('JSON.stringify(learning.scores)'),original);
run('electronics("divide")');element('#kitR').value='20';run('showMeter()');
assert.match(element('#kitVolt').textContent,/1.100/);
run('electronics("pwm")');
for(const [name,value] of [['kitHz',2000],['kitScale',200],['kitDuty',25]])element('#'+name).value=String(value);
run('showMeter()');assert.match(element('#kitVolt').textContent,/125 µs/);
element('#kitMode').value='软件仿真';element('#kitResult').value='模拟 125 µs';
run('kitRecord();download()');
assert.equal(JSON.parse(saved).notes[0].body.includes('模拟 125 µs'),true);
assert.deepEqual(JSON.parse(saved).draft,fixture.draft);
exported.text().then(md=>assert.ok(md.includes('嘉立创电子实操')&&md.includes('模拟 125 µs')));
console.log('OK:',kits.length,'labs, lesson coverage, prediction, meters, notes and export');

// STM32: pin numbering, conflicts, period, net connectivity and assessment isolation.
const units=JSON.parse(run('JSON.stringify(smRows)'));
assert.equal(new Set(units.map(r=>r[0])).size,units.length);
assert.equal(run('smSections.at(-1)[1]'),units.length);
assert.equal(run('pinRows.length'),48);
assert.equal(run('pinRows[17][0]'),'PB0');
for (let i=0;i<48;i++)run('smPick('+i+')');
assert.equal(run('muxConflicts(["i2c","enc"]).bad.length'),2);
assert.equal(run('muxConflicts(["usb","canr"]).bad.length'),1);
assert.equal(run('muxConflicts(["spi","adc"]).bad.length'),1);
assert.ok(run('missions.every(m=>!muxConflicts(m[1].split(" ")).bad.length)'));
for(let i=0;i<3;i++){
 run('smChoose('+i+');for (const k of missions[smMission][1].split(" ").slice(1))smToggle(k)');
 assert.match(element('#smMux').innerHTML,/引脚匹配/);
}
assert.equal(run('timerValues(1,7,999,250).rate'),1000);
assert.equal(run('timerValues(2,7,999,250).us'),250);
assert.equal(run('timerValues(4,7,999,750).rate'),500);
run('stm32("route");smPad(0);smPad(1)');
assert.match(element('#pcbLab').innerHTML,/跨网误连/);
run('for(const i of [0,4,1,8,2,9,9,10,3,11,11,7,5,6])smPad(i)');
assert.equal(run('remaining(smData().edges)'),0);
run('smPad(-1)');assert.equal(run('remaining(smData().edges)'),1);
for (const r of units){
 assert.equal(r.length,11);
 assert.ok(ids.includes(r[2]));
 for(const key of r[10].split(' '))assert.ok(run('mcuSources['+JSON.stringify(key)+'].startsWith("https://")'));
 run('location.hash="#stm32/'+r[0]+'";render()');
 assert.ok(element('#app').innerHTML.includes(r[1]),r[0]);
 assert.ok(!element('#app').innerHTML.includes('undefined'),r[0]);
 element('#smNum').value='-1';run('smGrade()');
 assert.equal(JSON.parse(saved).mcuLab[r[0]].correct,false);
 element('#smNum').value=r[8];run('smGrade()');
 assert.equal(JSON.parse(saved).mcuLab[r[0]].correct,true);
}
element('#smMode').value='图纸检查';element('#smEvidence').value='PB0 对照封装 18';
run('smRecord();download()');
assert.equal(run('JSON.stringify(learning.scores)'),original);
assert.deepEqual(JSON.parse(saved).draft,fixture.draft);
exported.text().then(md=>assert.ok(md.includes('PB0 对照封装 18')&&md.includes('旧笔记')));
console.log('OK:',units.length,'MCU lessons, pin map, conflicts, clock, PCB and evidence');

// Stable old progress and independent workshop state, including an active note edit.
const beforeWorkshop=JSON.parse(saved);
const incidentIds=run('swIds.slice()');
assert.deepEqual(Array.from(run("swLevels.flatMap(t=>t[5].split(' '))")),Array.from(incidentIds));
run("location.hash='#studio';render()");
assert.match(element('#app').innerHTML,/视觉停车/);
run("location.hash='#inside';render();swGpio('set')");
assert.match(element('#swGpio').innerHTML,/未执行/);
run("swGpio('clock');swGpio('set')");
assert.match(element('#swGpio').innerHTML,/高阻/);
run("swGpio('mode')");
assert.match(element('#swGpio').innerHTML,/约 1.4 mA/);
run("swGpio('wire')");
assert.match(element('#swGpio').innerHTML,/没有回路/);
run("swGpio('wire');swGpio('low')");
assert.match(element('#swGpio').innerHTML,/0 V/);
run("swLayers.forEach((_,i)=>swLayer(i));swParts.forEach((_,i)=>swPart(i))");
run("list.forEach(t=>swSheet('unit',t.id));smRows.forEach(t=>swSheet('stm32',t[0]));kitRows.forEach(t=>swSheet('electronics',t[0]))");
run("state.draft.edit=0;swDraft('sheets','unit-4-3','表笔 <脚号>');swNote('sheets','unit-4-3');swDraft('boards','lamp','纸样已审')");
assert.equal(run('state.draft.edit'),1);
assert.match(run("swSheet('unit','4-3')"),/&lt;脚号&gt;/);
for(const id of incidentIds)for(const v of [0,1]){
 run("location.hash='#studio/"+id+v+"';render();swFix("+v+")");
 assert.ok(!run('swCurrent.a.fixed'));
 const probes=run('swCurrent.c.points.map((_,i)=>i)');
 assert.ok(run('swCurrent.f[3].length>=2'));
 assert.ok(run('swCurrent.f[3].some(i=>swCurrent.f[2][i])'));
 run("swProbe(0);state=JSON.parse(localStorage.getItem(key));render()");
 assert.ok(run("swCurrent.a.seen.includes(0)"));
 for(const i of probes)run('swProbe('+i+')');
 if(id==='pulse'){run('swProbe(2)');assert.match(element('#swPanel').innerHTML,/200 µs/)}
 run('swFix('+(1-v)+');swHint()');
 assert.ok(!run('swCurrent.a.fixed'));
 assert.equal(run('swCurrent.a.errors'),1);
 run('swFix('+v+')');
 assert.equal(run('swCurrent.a.fixed'),true);
 element('#swNum').value=String(run('swCurrent.f[6]'));
 run('swAnswer()');assert.ok(!run('swCurrent.a.pass'));
 run('swCurrent.f[3].forEach(i=>swProbe(i))');
 element('#swNum').value='-9999';run('swAnswer()');
 assert.equal(run('swCurrent.a.errors'),2);assert.ok(!run('swCurrent.a.pass'));
 element('#swNum').value=String(run('swCurrent.f[6]'));run('swAnswer()');
 assert.equal(run('swCurrent.a.pass'),true);
 if(id==='lamp'&&v===0){
   run("location.hash='#studio/lamp';render()");
   assert.equal(run('swCurrent.a.pass'),true);
   assert.equal(run('swNext()'),'lamp1');
 }
 run('swSaveReport();swSaveReport()');
}
assert.equal(run('swCount()'),incidentIds.length*2);
assert.equal(run('state.notes.length'),beforeWorkshop.notes.length+1+incidentIds.length*2);
assert.equal(run("state.notes[state.draft.edit].title"),beforeWorkshop.notes[0].title);
assert.equal(run("state.draft.body"),fixture.draft.body);
run("swRestart();download()");
assert.equal(run('swCount()'),incidentIds.length*2);
assert.deepEqual(JSON.parse(saved).course,beforeWorkshop.course);
assert.deepEqual(JSON.parse(saved).mcuLab,beforeWorkshop.mcuLab);
exported.text().then(md=>{for(const token of ['PB0 对照封装 18','旧笔记','表笔 <脚号>','纸样已审','模拟排错'])assert.ok(md.includes(token),token)});
console.log('OK:',incidentIds.length*2,'failure replays, evidence gates, transfer, restart, old progress, note identity and export');

// The primer has its own permanent ids, with independently saved lab and quiz evidence.
run("save()");
const beforeZero=JSON.parse(saved);
const zrows=JSON.parse(run('JSON.stringify(zLessons)'));
assert.equal(new Set(zrows.map(t=>t.id)).size,zrows.length);
assert.equal(zrows.length,run('zGroups.length*6'));
run("location.hash='#start';render()");
assert.match(element('#app').innerHTML,/从一个数字到一盏灯/);
const labParams={
 units:{v:1},path:{v:1},ohm:{v:2},led:{v:1},meter:{v:0,b:1},network:{v:1},
 holes:{hole:26},nets:{v:1},divider:{v:1},switch:{b:1,v:0},rc:{v:1,b:1},pin:{v:1},
 config:{clock:1,output:1,high:1}
};
for(const t of zrows){
 const id=t.id;
 assert.equal(t.num.length,3);assert.equal(t.test.length,5);
 assert.equal(new Set(t.test.slice(1,4)).size,3);
 assert.equal(t.tasks.length,3);
 assert.ok(run("zSources['"+t.ref+"'][1].startsWith('https://')"));
 const [type,slug]=t.next.split('/');
 if(type==='studio')assert.ok(run("swIds.includes('"+slug.slice(0,-1)+"')"));
 else assert.ok(run("swLink('"+t.next+"')"));
 run("location.hash='#start/"+id+"';render()");
 assert.match(element('#app').innerHTML,/合上讲解/);
 assert.ok(!run("zDone(zCurrent.id)"));
 run("zAttempt('math','');zAttempt('math','999999');zAttempt('reason',3)");
 assert.ok(run('zWeak(zCurrent.id)'));
 run('zRetry(zCurrent.id);render()');
 assert.ok(run('zWeak(zCurrent.id)'));
 run("zAttempt('math',zCurrent.num[1]);zAttempt('reason',1)");
 assert.ok(!run('zDone(zCurrent.id)'));
 if(id in labParams){
   for(const [key,val] of Object.entries(labParams[id]))run("zSet('"+key+"',"+val+")");
 }else{
   run("for(const n of zPrograms[zCurrent.id]){zSet('n',n);const tr=zTrace(zCurrent.id,n);for(const [k,e] of tr.events.entries()){zSet('k',k);if(!tr.source.split('\\n')[e.i])throw Error('Bad step')}}");
 }
 assert.ok(run('zDone(zCurrent.id)'),id);
 assert.ok(!run('zWeak(zCurrent.id)'));
 assert.equal(run('zPage(zCurrent.id).errors.length'),2);
 run("render()");assert.ok(run("zDone(zCurrent.id)"));
}
assert.equal(run('zCount()'),zrows.length);
run("start('meter');zSet('v',1);zSet('b',0)");
assert.match(element('#zBench').innerHTML,/-1.40 V/);
run("start('holes');zSet('v',2)");
assert.match(element('#zBench').innerHTML,/禁止供电/);
run("start('rc');zSet('b',1)");
assert.match(element('#zBench').innerHTML,/2.09 V/);
run("start('final');zDraft('测量 <记录>');zNote();start('review');download()");
assert.match(element('#app').innerHTML,/当前没有待纠正/);
assert.deepEqual(JSON.parse(saved).course,beforeZero.course);
assert.deepEqual(JSON.parse(saved).workshopV1,beforeZero.workshopV1);
assert.deepEqual(JSON.parse(saved).mcuLab,beforeZero.mcuLab);
assert.deepEqual(JSON.parse(saved).electronics,beforeZero.electronics);
assert.equal(JSON.parse(saved).draft.edit,beforeZero.draft.edit+1);
assert.equal(JSON.parse(saved).draft.body,beforeZero.draft.body);
exported.text().then(md=>{for(const token of ['测量 <记录>','历史错答','零基础预备课','旧笔记'])assert.ok(md.includes(token),token)});
console.log('OK:',zrows.length,'primer lessons, all traces, independent quizzes, prerequisites, retry and export');

// The new subject routes are views of existing lessons, never a second progress index.
const areas=JSON.parse(run('JSON.stringify(edAreas)'));
const indexed=run('edItems().map(t=>t[0])');
assert.equal(new Set(indexed).size,ids.length+units.length+zrows.length+kits.length+incidentIds.length+run('Object.keys(guides).length+fLessons.length+mkLessons.length'));
assert.equal(new Set(areas.map(a=>a[0])).size,9);
const showRoute=path=>{
 run("location.hash="+JSON.stringify('#'+path)+";render()");
 const markup=element('#app').innerHTML;
 assert.doesNotMatch(markup.replaceAll('undefined reference','未定义引用'),/undefined|\[object Object\]/,path);
 return markup;
};
const homePage=showRoute('home');
assert.match(homePage,/电子与机器人/);
const coursesPageAll=showRoute('courses');
for(const [slug,name,,,first,links,,lab] of areas){
 assert.ok(coursesPageAll.includes('href="#courses/'+slug+'"'));
 const markup=showRoute('courses/'+slug);
 assert.ok(markup.includes('<h1>'+name+'</h1>'));
 for(const key of [first,...links.split(' '),lab]){
  assert.ok(markup.includes('href="#'+key+'"'),key);
  const canonical=key.replace(/^(studio\/\w+)[01]$/,'$1');
  assert.ok(indexed.includes(canonical)||['stm32','trace','inside','bench','drive'].includes(key),key);
 }
}
assert.match(showRoute('courses'),/技术栈总目录/);
for(const id of ids)assert.ok(element('#catalog').innerHTML.includes('#unit/'+id+'"'),id);
assert.match(showRoute('loop'),/小车怎么知道/);
const roadPage=showRoute('road');
assert.match(roadPage,/按起点看路线图/);
assert.ok(roadPage.includes('href="#path"')&&roadPage.includes('href="#plan"'));
assert.doesNotMatch(roadPage,/阶段项目/);
assert.doesNotMatch(roadPage,/class="archRmTopLinks"/);
assert.match(showRoute('resources'),/嘉立创 EDA/);
assert.match(showRoute('me'),/技术笔记/);
assert.match(run("edResults('pwm')"),/#stm32\/pwm/);
assert.match(run("edResults('ros 2')"),/#studio\/topic/);
assert.doesNotMatch(run("edResults('<img>')"),/<img>/);
const prevState=JSON.parse(run("JSON.stringify(state)"));
context.document.documentElement={dataset:{}};
context.window.matchMedia=()=>({matches:true});
run("edChoose('mode',2);edChoose('hue',3);edChoose('focus',1);edChoose('code',1);edChoose('width',8)");
const preferences=JSON.parse(saved);
assert.deepEqual(preferences.appearanceV1,{mode:2,hue:3,focus:1,code:1});
assert.equal(context.document.documentElement.dataset.dark,'yes');
assert.equal(context.document.documentElement.dataset.snippet,'light');
delete preferences.appearanceV1;
assert.deepEqual(preferences,prevState);
console.log('OK:',areas.length,'subjects,',indexed.length,'unique searchable entries, catalog, navigation and preference isolation');

// Map grouping must never replace lesson identity or redefine completion.
const preRoad=JSON.parse(saved);
const previousLayout={overview:false,list:false,layouts:{'car-wide':{selected:'1-5',offset:{'1-5':[18,-10]},fold:['group1'],cam:{z:1.2,cx:530,cy:207}}}};
run('state.routeMapV1='+JSON.stringify(previousLayout));
for(let i=0;i<=run('routes.length');i++){
 const data=JSON.parse(run('JSON.stringify(roadModel('+i+'))'));
 assert.deepEqual(data.groups.flatMap(g=>g.items),data.items);
 if(data.plan){
  assert.deepEqual(data.lessons.map(d=>d.key),data.plan[3]);
  for(const step of data.lessons){
   assert.equal(step.href,'unit/'+step.key);
   assert.equal(step.done,preRoad.course.scores[step.key]===0&&!!preRoad.course.done[step.key]);
   assert.ok(indexed.includes(step.href));
  }
  const noSchedule=/首周|第[ 0-9一二三四五六七八九十–-]+(?:天|周(?!期)|个月)|20–40 分钟/;
  for(const [k,item] of data.items.entries()){
   assert.equal(item.tag,'第 '+(k+1)+' 步');
   assert.doesNotMatch(run('roadDetail(roadModel('+i+').items['+k+'])'),noSchedule);
  }
  run('roadSelect('+i+');roadMode(true)');
  const checklist=element('#planBody').innerHTML;
  assert.doesNotMatch(checklist,noSchedule);
  assert.deepEqual([...checklist.matchAll(/<small>(第 \d+ 步)<\/small>|<b>(第 \d+ 步) ·/g)].map(h=>h[1]||h[2]),data.items.map(t=>t.tag));
  for(const d of data.lessons)assert.ok(element('#planBody').innerHTML.includes('href="#'+d.href+'"'));
  run('roadMode(false)');
  assert.match(element('#rmMain').innerHTML,/id="rmCanvas"/);
  assert.doesNotMatch(element('#rmMain').innerHTML,noSchedule);
 }else{
  assert.deepEqual(data.items.map(d=>d.key).sort(),areas.map(a=>a[0]).sort());
  assert.ok(data.items.every(d=>indexed.includes(d.extra)));
 }
 for(const [w,h] of [[330,552],[689,602],[1100,440]]){
  const points=run('roadLayout(roadModel('+i+'),'+(w<730)+')');
  assert.equal(new Set(points.map(t=>t.key)).size,points.length);
  const cam=run('roadFit(roadLayout(roadModel('+i+'),'+(w<730)+'),'+w+','+h+')');
  for(const t of points){
   assert.ok(cam.x+(t.x-t.w/2)*cam.z>=0&&cam.x+(t.x+t.w/2)*cam.z<=w);
   assert.ok(cam.y+(t.y-t.h/2)*cam.z>=0&&cam.y+(t.y+t.h/2)*cam.z<=h);
   for(const u of points)if(u!==t)assert.ok(Math.abs(t.x-u.x)>=(t.w+u.w)/2||Math.abs(t.y-u.y)>=(t.h+u.h)/2,t.label+' overlaps '+u.label);
  }
 }
}
const magnified=run('roadZoom({z:1,x:30,y:20},1.2,200,150)');
assert.equal((200-magnified.x)/magnified.z,170);
assert.equal((150-magnified.y)/magnified.z,130);
assert.deepEqual(JSON.parse(saved).routeMapV1.layouts,previousLayout.layouts);
for(const key of ['scores','read','done','round'])assert.deepEqual(JSON.parse(saved).course[key],preRoad.course[key]);
for(const key of ['draft','notes','appearanceV1'])assert.deepEqual(JSON.parse(saved)[key],preRoad[key]);
console.log('OK: roadmap identity, map/list progress, subjects, responsive geometry and zoom anchor');

// Check the learning tree against the full catalog, including every older lesson.
const legacyBeforeLabs=JSON.parse(saved);
assert.match(showRoute('path'),/七个环节/);
const treeLinks=run("edAreas.flatMap(([k])=>pathTopics[k].flatMap(g=>g[2].split(' ').map(pathURL)))");
assert.deepEqual([...new Set(treeLinks)].sort(),[...indexed].sort());
assert.doesNotMatch(showRoute('courses/mcu'),/建设中/);
assert.match(run("edResults('FreeRTOS')"),/#guide\/rtos/);
const answersByLab={output:[1,1,2],loopback:[750,0,1000],tick:[15,499,16],pulse:[750,1000],rtos:[8,2,2],mail:[19,6,1]};
for(const [id,inputs] of Object.entries(answersByLab)){
 const page=showRoute('guide/'+id);
 assert.ok(page.includes('对照代码')&&page.includes('查原始资料'));
 assert.ok(!page.includes('undefined'));
 run("labProve('"+id+"')");
 assert.ok(!run("state.guideV1?.['"+id+"']?.proof"));
 inputs.forEach((x,j)=>run("labSet('"+id+"',"+j+","+x+")"));
 run("labProve('"+id+"')");
 const qs=run("guides."+id+".questions");
 qs.forEach((q,k)=>{
  const choose=a=>run("labAnswer('"+id+"',"+k+","+a+")");
  assert.ok(q[4].length>8);
  choose((q[3]+1)%q[2].length);
  assert.equal(run("labStatus('"+id+"')"),'待复习');
  choose(q[3]);
 });
 assert.equal(run("labStatus('"+id+"')"),'已通过');
 assert.ok(run("labRecord('"+id+"')").includes('历次作答'));
}
run("labSave('rtos',{});download()");
const currentLabs=JSON.parse(saved);
assert.deepEqual(currentLabs.notes.slice(1),legacyBeforeLabs.notes);
for(const k of ['course','draft','routeMapV1','appearanceV1','mcuLab','electronics','workshopV1'])
 assert.deepEqual(currentLabs[k],legacyBeforeLabs[k]);
exported.text().then(md=>assert.ok(md.includes('实践主线')&&md.includes('优先级抢占')&&md.includes('历次作答')));
assert.equal(run('labTimer(7,999,250).duty'),25);
assert.equal(run('labTimer(7,499,750).duty'),100);
assert.equal(run('labMail(18,6,1).valid'),true);
assert.equal(run('labMail(19,6,1).valid'),false);
assert.equal(run('labTrace(8,2,0).late'),2);
assert.equal(run('labTrace(8,2,2).late'),0);
assert.equal(run('labTrace(8,6,2).late'),4);
const traceTemp=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'trace-'));
try{
 const exe=path.join(traceTemp,'trace');
 execFileSync('cc',['-std=c11','-Wall','-Wextra','-Werror',path.join(root,'examples/rtos_trace.c'),'-o',exe]);
 for(const duration of [0,1,2,7,8,13,14])for(const cost of [1,2,4,5,6,7]){
  const rows=execFileSync(exe,[String(duration),String(cost)],{encoding:'utf8'}).trim().split('\n').slice(1);
  assert.equal(rows.length,12);
  for(let policy=0;policy<3;policy++){
   const trace=run('labTrace('+[duration,cost,policy].join(',')+')');
   assert.equal(trace.bar.filter(v=>v===-1).length,duration);
   trace.jobs.forEach((t,k)=>assert.equal(rows[4*policy+k],[policy,k+1,t.at,t.start,t.end,t.due].join(',')));
  }
 }
}finally{fs.rmSync(traceTemp,{force:true,recursive:true})}
console.log('OK: full knowledge tree, interactive lessons, retry history, notes, export and 126 C vs JS schedules');

const benchTemp=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'pair-'));
try {
 const exe=path.join(benchTemp,'capture');
 execFileSync('cc',['-std=c11','-Wall','-Wextra','-Werror',path.join(root,'examples/capture.c'),'-o',exe]);
 const captures=execFileSync(exe,[],{encoding:'utf8'}).trim().split('\n').slice(1);
 assert.equal(captures.length,164);
 for(const row of captures){
   const [compare,mode,period,width]=row.split(',').map(Number);
   const seen=run('pairRead('+compare+','+mode+',1000)');
   assert.equal(seen.cycle??-1,period,row);
   assert.equal(seen.width??-1,width,row);
 }
} finally { fs.rmSync(benchTemp,{recursive:true,force:true}) }
assert.equal(run('pairRead(250,0,249).width'),null);
assert.equal(run('pairRead(250,0,250).width'),250);
assert.equal(run('pairRead(250,0,999).cycle'),null);
assert.equal(run('pairRead(250,3,500).period'),500);
for(const mode of [0,1])for(const bit of [0,1])for(const bias of [0,1,2]){
 const pin=run('pinLevel('+[mode,bit,bias].join(',')+')');
 assert.equal(pin.level,mode&&bit?[null,1,0][bias]:bit);
 assert.equal(pin.current,bias===1&&!bit||bias===2&&bit&&!mode?0.33:0);
}
for(const id of ['output','loopback']){
 const page=showRoute('guide/'+id);
 assert.match(page,/标准外设库/);
 for(let k=0;k<3;k++){
   run("benchTab('"+id+"',"+k+")");
   assert.match(element('#benchCompare').innerHTML,/<code>.+/);
 }
 run("benchWrite('"+id+"','对照记录</textarea><em>')");
 assert.ok(showRoute('guide/'+id).includes('对照记录&lt;/textarea&gt;&lt;em&gt;'));
 assert.equal(run("labStatus('"+id+"')"),'已通过');
}
run('download()');
exported.text().then(md=>assert.ok(md.includes('对照记录')&&md.includes('CCR3 750')));
console.log('OK: GPIO truth table, capture timing, 164 C vs JS waveforms, code views, journal and export');
// Pin lookup and the original assignment exercise must refer to one chip.
const pinSnapshot=JSON.parse(saved);
const pinNames='VBAT PC13 PC14 PC15 PD0 PD1 NRST VSSA VDDA PA0 PA1 PA2 PA3 PA4 PA5 PA6 PA7 PB0 PB1 PB2 PB10 PB11 VSS_1 VDD_1 PB12 PB13 PB14 PB15 PA8 PA9 PA10 PA11 PA12 PA13 VSS_2 VDD_2 PA14 PA15 PB3 PB4 PB5 PB6 PB7 BOOT0 PB8 PB9 VSS_3 VDD_3'.split(' ');
const coords=new Set();
pinNames.forEach((name,i)=>{
 const [row,col]=run(`pinPosition(${i})`);
 assert.equal(run(`pinRows[${i}][0]`),name);
 assert.deepEqual([...run(`pinMatches('${name.toLowerCase()}')`)], [i]);
 assert.deepEqual([...run(`pinMatches('${i+1}')`)], [i]);
 assert.ok([row,col].filter(x=>x===1||x===14).length===1);
 coords.add(row+'/'+col);
});
assert.equal(coords.size,48);
assert.deepEqual([...run('[0,11,12,23,24,35,36,47].map(i=>pinPosition(i).slice(0,2).join("/"))')],['2/1','13/1','14/2','14/13','13/14','2/14','1/13','1/2']);
for(const [key,pin] of [['TIM3_CH3',17],['I²C1',41],['UART1',29],['ADC1_IN5',14],['#11',10],['PWM',17]])assert.ok(run(`pinMatches('${key}').includes(${pin})`));
assert.equal(run("pinMatches('49').length"),0);
assert.match(showRoute('courses/mcu'),/#pinout/);
assert.match(run("edResults('引脚速查')"),/#pinout/);
for(const scene of run('Object.keys(pinScenes)')){
 const map=showRoute('pinout/'+scene);
 assert.equal((map.match(/class="poPad /g)||[]).length,48);
 assert.ok(run(`Object.keys(pinScenes.${scene}[2]).every(n=>pinNum(n)>=0)`));
}
assert.match(showRoute('pinout/PA1'),/PA1<\/b>封装第 11 脚/);
assert.match(showRoute('pinout/PB0'),/PB0<\/b>封装第 18 脚/);
assert.match(showRoute('pinout/unknown'),/PWM 回测/);
for(const t of ['guide','stm32']){
 const dict=t==='guide'?'pinGuideScenes':'pinLessonScenes';
 for(const id of run(`Object.keys(${dict})`)){
   const body=showRoute(t+'/'+id);
   assert.equal((body.match(/id="poWidget"/g)||[]).length,1);
   assert.ok(body.includes('data-scene="'+run(`${dict}.${id}`)+'"'));
 }
}
run("smPicks=['spi','adc'];smPin=14");
assert.match(run('smPackage()'),/poPad bottom collision/);
assert.deepEqual(JSON.parse(saved).guideV1,pinSnapshot.guideV1);
assert.deepEqual(JSON.parse(saved).notes,pinSnapshot.notes);
console.log('OK: 48 pin positions, port and peripheral lookup, diagrams, shared pins and existing lab progress');
// F103 additions must never take ownership of a legacy storage key.
const beforeF=JSON.parse(saved), newRows=JSON.parse(run('JSON.stringify(fLessons)'));
const orderF=Array.from(run('fOrder')), startF=showRoute('stm32');
assert.equal(orderF.length,new Set(orderF).size);
assert.equal((startF.match(/class="fGuide"/g)||[]).length,1,'single STM32 guide hub');
assert.equal((startF.match(/role="tab"/g)||[]).length,3,'three STM32 guide tabs');
for(const text of ['STM32 学习导航','波特律动','看图找课','按现象找实验','按《STM32笔记》页码找课','讲义页码'])assert.ok(startF.includes(text),text);
assert.doesNotMatch(startF,/class="fRead"|class="cnGuide"/,'STM32 guide tabs replace separate guide accordions');
assert.deepEqual([...orderF].sort(),[...units.slice(0,-3).map(r=>r[0]),...newRows.map(t=>t.id)].sort());
assert.ok(run('fReading.every(r=>r.ids.every(k=>fOrder.includes(k)))'));
assert.ok(orderF.every(id=>startF.includes('#stm32/'+id)));
for (const [i,id] of orderF.entries()){
 const result=showRoute('stm32/'+id);
 if(i>0)assert.ok(result.includes('#stm32/'+orderF[i-1]),id);
 if(i<orderF.length-1)assert.ok(result.includes('#stm32/'+orderF[i+1]),id);
}
const examplesF={};
for(const t of newRows){
 const id=t.id, detail=showRoute('stm32/'+id);
 assert.ok(t.steps.length>=3 && t.check && t.fault && t.cases.length>=2);
 assert.ok(detail.includes(t.title) && detail.includes('理解测试'));
 assert.equal(t.quiz.length,2);
 assert.ok(t.refs.every(([label,url])=>label&&url.startsWith('https:')),id);
 for(const [caption,src] of t.code){
  if(caption.includes('Python'))examplesF[id]=execFileSync('python3',['-c',src],{encoding:'utf8'}).trim()
 }
 for(const [j,c] of t.cases.entries())assert.ok(run(`fCase('${id}',${j})`).includes(c[1]));
 for(const [j,[k,q,choices,a,why]] of t.quiz.entries()){
  assert.ok(a>=0&&a<choices.length&&q&&why&&choices.length===3);
  run(`fAnswer('${id}',${j},${(a+1)%3})`);
  assert.ok(showRoute('tests').includes('复练 · '+t.title));
  run(`fAnswer('${id}',${j},${a})`);
  assert.equal(element('#fQuiz').innerHTML.includes(why),true);
  assert.deepEqual(JSON.parse(saved).f103V1[id].answers[k].history,[(a+1)%3,a]);
 }
 assert.equal(run(`fDone('${id}')`),true)
}
assert.equal(examplesF.packet,'5');
assert.equal(examplesF.dualcopy,'42\n42\n55');
assert.equal(examplesF.latency,'25400 1 1');
assert.equal(examplesF.handoff,'True');
assert.match(run('fReadout("imu",49152)'),/-1.0000/);
assert.match(run('fReadout("packet",50)'),/98/);
assert.match(run('fReadout("servolimit",2000)'),/1600 µs/);
assert.match(run('fReadout("idle",3)'),/7 字节/);
assert.match(run('fReadout("halfdma",17)'),/已过期/);
assert.equal((run('fGlyph()').match(/<button/g)||[]).length,64);
for(const id of run('Object.keys(fKnobs)')){
 assert.ok(run(`fOrder.includes('${id}')`));
 for(const x of run(`fKnobs['${id}'].slice(1,3)`))assert.doesNotMatch(run(`fReadout('${id}',${x})`),/undefined|NaN/);
}
showRoute('stm32/packet');
element('#fEvidence').value='AA 05 AF · 坏包重同步';
element('#fSource').value='网页练习';
run('fNote("packet");download()');
exported.text().then(md=>assert.ok(md.includes('坏包重同步')&&md.includes('历次选择')));
assert.equal(JSON.parse(saved).notes[0].body.includes('坏包重同步'),true);
const afterF=JSON.parse(saved);
assert.deepEqual(afterF.draft,{...beforeF.draft,edit:beforeF.draft.edit+1});
assert.deepEqual(afterF.notes[afterF.draft.edit],beforeF.notes[beforeF.draft.edit]);
assert.deepEqual(afterF.notes.slice(1),beforeF.notes);
for(const key of ['course','routeMapV1','mcuLab','guideV1','electronics','workshopV1'])
 assert.deepEqual(JSON.parse(saved)[key],beforeF[key],key);
console.log('OK:',orderF.length,'STM32 lessons,',newRows.length,'added,',newRows.flatMap(t=>t.quiz).length,'questions,',Object.keys(examplesF).length,'Python snippets, review, notes, export and stable storage');
// A picture is a transient teaching aid. It cannot change an assessment or a notebook.
const beforePictures=saved;
const pics=run('Object.keys(stmPictures.figs)'),rendered=[],covered=new Set();
assert.deepEqual(Array.from(run('Object.keys(stmPictures.topics)')).sort(),[...orderF].sort());
assert.deepEqual(Array.from(run('Object.keys(cnRead)')).sort(),[...orderF].sort());
const chinese=showRoute('resources');
for(const [label,url] of run('Object.values(cnShelf)')){
 assert.ok(new URL(url).protocol==='https:'&&chinese.includes(url),label);
}
assert.ok(showRoute('stm32').includes('按现象找实验'));
for(const id of orderF){
 const view=showRoute('stm32/'+id);
 const [pic,initial,question,exercise,explanation]=run(`stmPictures.topics['${id}']`);
 assert.ok(view.includes(question)&&view.includes(exercise)&&view.includes(explanation),id);
 assert.equal((view.match(/class="vi"/g)||[]).length,1);
 assert.ok(view.includes('中文资料与接线差异'));
 const selected=run(`cnRead['${id}'].split(' ').map(k=>cnShelf[k])`);
 assert.ok(selected.length>0&&selected.every(([label,url])=>view.includes(url)&&view.includes(label)),id);
 const states=run(`stmPictures.figs['${pic}'].states`);
 assert.ok(states.length>=2&&states[initial]);
 if(covered.has(pic))continue;
 covered.add(pic);
 const variants=new Set();
 for(let i=0;i<states.length;i++){
  const markup=run(`smPicBody('${id}',${i})`);
  const svg=markup.slice(0,markup.indexOf('</svg>')+6);
  assert.ok(markup.includes(states[i][1]),pic);
  assert.doesNotMatch(svg,/NaN|undefined|Infinity|<script|foreignObject/i);
  variants.add(svg.split('</title>')[1]);rendered.push(svg)
 }
 assert.equal(variants.size,states.length,pic);
}
assert.equal(covered.size,pics.length);
execFileSync('python3',['-c',`import sys, xml.etree.ElementTree as ET
for svg in ET.fromstring(sys.stdin.read()):
    assert svg.get('role') == 'img' and svg.get('aria-label')
    assert svg.findtext('title')
    for element in svg.findall('text'):
        assert 0 <= float(element.get('x')) <= 360 and 0 <= float(element.get('y')) <= 188`],{input:'<collection>'+rendered.join('')+'</collection>'});
for(const g of run('Object.keys(guides)'))assert.match(showRoute('guide/'+g),/中文资料与接线差异/);
assert.match(run('smPicBody("pwm",1)'),/CCR 750/);
assert.match(run('smPicBody("imu",1)'),/−1 g/);
assert.match(run('smPicBody("capture",2)'),/本次无效/);
assert.match(run('smPicBody("idle",2)'),/校验失败/);
assert.match(run('smPicBody("regbits",2)'),/低时吸收电流/);
assert.equal(saved,beforePictures);
console.log('OK:',covered.size,'diagram groups,',rendered.length,'SVG states,',run('Object.keys(cnShelf).length'),'Chinese resources, no progress changes');
const switchState=run(`(()=>{
 const result={},flags=[];
 const buttons=[0,1,2,3].map(k=>({setAttribute:(attr,v)=>{flags[k]=v}}));
 const btn={closest:()=>({querySelectorAll:()=>buttons,querySelector:()=>result})};
 smChoosePic(btn,'pwm',1);
 return {flags,body:result.innerHTML}
})()`);
assert.deepEqual([...switchState.flags],[false,true,false,false]);
assert.match(switchState.body,/CCR 750/);
assert.equal(saved,beforePictures);
// The added modules have no positional dependencies on the original scores.
const beforeMake = run('JSON.stringify([state.course,state.f103V1,state.mcuLab,state.electronics])');
const makes = run('mkLessons');
assert.ok(showRoute('make').includes('嘉立创'));
for(const t of makes){
 const page=showRoute('make/'+t.id);
 assert.ok(page.includes(t.title)&&page.includes('<svg')&&page.includes(t.proof));
 assert.ok(indexed.includes(t.base),t.base);
 assert.ok(t.steps.length>=4&&t.quiz[3].length>10);
 for(const k of t.refs.split(' '))assert.ok(run(`!!(mkRefs['${k}']||mkVideo['${k}'])`),k);
 const pick=j=>run(`mkAnswer('${t.id}',${j})`);
 pick((t.quiz[2]+1)%3);
 assert.ok(showRoute('tests').includes('重测 · '+t.title));
 assert.ok(showRoute('make/'+t.id).includes(t.quiz[3]));
 pick(t.quiz[2]);
 assert.equal(run(`pathState('make/${t.id}')`),'已答对');
 assert.equal(JSON.parse(saved).makeV1[t.id].count,2);
 assert.ok(!showRoute('tests').includes('重测 · '+t.title));
}
for(const k of run("Object.keys(mkTopics)"))assert.ok(showRoute('stm32/'+k).includes('动手验证'),k);
assert.match(showRoute('make/port'),/getting-started_software/);
assert.match(showRoute('make/copper'),/BV1At421h7Ui\?p=22/);
assert.match(run('mkSignal("queue",3)'),/置高/);
assert.match(run('mkSignal("duty",2)'),/750 µs/);
assert.match(run('mkSignal("port",1)'),/PIN_0/);
assert.match(run('mkPlots(31,26,true)'),/偏移 -1 mm.*拔出余量 1.4 mm/s);
assert.match(run('mkPlots(32,18,true)'),/相交/);
assert.match(run('mkPlots(32,28,false)'),/净空未知/);
for(let p=29;p<=35;p++){
 const pairs=run(`mkDxf(${p})`).trim().split('\r\n');
 assert.equal(pairs.length%2,0);
 assert.equal(pairs.filter(x=>x==='LINE').length,4);
 assert.equal(pairs.filter(x=>x==='CIRCLE').length,2);
 assert.ok(pairs.join(' ').includes(`10 ${9+p} 20 9 30 0 40 1.6`));
}
showRoute('make/fit');
element('#mkDraft').value='插拔余量 <1.4> mm';
element('#mkMode').value='网页模拟';
run("mkNote('fit'); download()");
exported.text().then(md=>assert.ok(md.includes('网页模拟 · 插拔余量 <1.4> mm')&&md.includes('旧笔记')));
assert.equal(run('JSON.stringify([state.course,state.f103V1,state.mcuLab,state.electronics])'),beforeMake);
console.log('OK:',makes.length,'making labs,',run('Object.keys(mkTopics).length'),'resource mappings, fit checks, DXF, quiz, notes and old records');

// Architecture layer: new entry pages only aggregate old records and keep old routes intact.
const beforeArch=saved;
assert.equal(run('archGoals.length'),4);
assert.equal(run('archStates.length'),4);
assert.equal(run('archCapstones.length'),3);
assert.equal(run('archEvidenceLevels.length'),4);
const archBadRefs=run(`(()=>{const bad=[];const check=(where,raw)=>{const r=archRef(raw);if(!r.href||!r.label||r.label===raw.id||r.label===raw.kind)bad.push(where+':'+raw.kind+':'+raw.id)};archGoals.forEach(g=>g.stages.forEach((s,i)=>s.items.forEach(x=>check('goal:'+g.id+':'+i,x))));archCapstones.forEach(c=>(c.steps||[]).forEach((s,i)=>s.items.forEach(x=>check('cap:'+c.id+':'+i,x))));archCapstones.forEach(c=>(c.resources||[]).forEach((a,i)=>a.forEach(x=>check('capres:'+c.id+':'+i,x))));return bad})()`);
assert.deepEqual([...archBadRefs],[],'every architecture reference resolves to an existing content label');
const archHome=showRoute('home');
for(const text of ['知识库','学习顺序','按领域查阅','零基础第一课','动手实践','工程师工具箱','技术笔记'])assert.ok(archHome.includes(text),'home:'+text);
assert.doesNotMatch(archHome,/四条路线|选一条路线|#plan\//);
for(const href of ['#plan','#labs','#start/print','#analog','#courses','#toolbox','#system/field-course'])assert.ok(archHome.includes('href="'+href+'"'),'home link '+href);
assert.equal(run('edLinks.map(x=>x[0]).join()'),'courses,labs,capstones,resources');
run('edHeader()');
const navHead=element('#edHead').innerHTML;
for(const t of ['知识库','项目作品','实践中心','资料'])assert.ok(navHead.includes('>'+t+'</a>'),'nav '+t);
const navInner=(navHead.match(/<nav id="edNav"[^>]*>([\s\S]*?)<\/nav>/)||[])[1]||'';
assert.equal((navInner.match(/<a /g)||[]).length,4,'top nav has exactly four links');
for(const u of ['#courses','#capstones','#labs','#resources'])assert.ok(navInner.includes('href="'+u+'"'),'top nav '+u);
assert.ok(!navInner.includes('href="#plan"')&&!navInner.includes('href="#learn"'),'no competing route lists');
assert.match(navHead,/class="edAccount"[^>]*href="#portfolio"/,'account icon goes to portfolio');
for(const name of ['plan','road','path','learn','courses','capstones','labs','toolbox','portfolio','resources','feedback'])run("edNavigate('"+name+"')");
// Old #learn URL now opens the new learning-route overview.
const learnRedirect=showRoute('learn');
assert.ok(learnRedirect.includes('学习顺序')&&learnRedirect.includes('旧版路线'),'old #learn URL opens the new route overview');
assert.equal(run('archPlanTracks.length'),4);
assert.deepEqual(JSON.parse(run('JSON.stringify(archPlanTracks.map(t=>t.id))')),['robot','firmware','embodied','hardware']);
for(const t of JSON.parse(run('JSON.stringify(archPlanTracks.map(t=>({id:t.id,stages:t.stages.length,courses:t.courses.length,cap:t.capstone})))'))){
 assert.equal(t.stages,5,t.id+' five stages');assert.ok(t.courses>=4,t.id+' main courses');assert.ok(t.cap,t.id+' capstone');
}
// Plan overview: main-course cards, no internal question lists.
const planOverview=showRoute('plan');
assert.match(planOverview,/学习顺序/);
assert.doesNotMatch(planOverview,/四条目标路线|选一条路线/);
for(const href of ['#plan/robot','#plan/firmware','#plan/embodied','#plan/hardware','#road','#capstones','#resources','#courses'])assert.ok(planOverview.includes('href="'+href+'"'),'plan link '+href);
for(const bad of ['archPlan-statesFold','archPlan-stageFold','archPlan-guides','archPlan-startFold','href="#test/','#unit/'])assert.ok(!planOverview.includes(bad),'plan overview has no old internal list '+bad);
// Route detail: every stage is exactly "watch main course -> do task -> deliver"; external main courses are 1:1 links.
for(const [g,texts] of [
 ['robot',['翁恺','江协科技','DR_CAN','鱼香ROS','https://www.bilibili.com/video/BV1YW411x7eN/','https://www.bilibili.com/video/BV1th411z7sn','href="#capstones/rover-parking"','先看','再做','交付','开始前']],
 ['firmware',['翁恺','江协科技','野火 FreeRTOS','嘉立创 EDA','硬件茶谈','共用','灯键板','href="#capstones/light-board"']],
 ['embodied',['古月居','鱼香ROS','林沛群','李沐','https://www.bilibili.com/video/BV16B4y1Q7jQ','https://www.bilibili.com/video/BV1v4411H7ez','https://zh.d2l.ai/','机械臂 · 视觉抓取','href="#capstones/arm-grasp"']],
 ['hardware',['硬件茶谈','嘉立创 EDA','太极创客','立创开源硬件平台','href="#capstones/light-board"']]
]){
 const page=showRoute('plan/'+g);
 for(const text of texts)assert.ok(page.includes(text),'plan/'+g+':'+text);
 assert.equal((page.match(/class="pathStage"/g)||[]).length,5,'plan/'+g+' five clean stages');
 assert.equal((page.match(/class="pathStep pathStepWatch"/g)||[]).length,5,'plan/'+g+' watch steps');
 assert.equal((page.match(/class="pathStep pathStepDo"/g)||[]).length,5,'plan/'+g+' do steps');
 assert.equal((page.match(/class="pathStep pathStepDeliver"/g)||[]).length,5,'plan/'+g+' deliver steps');
 for(const bad of ['archPlan-stageFold','archPlan-guides','href="#test/','答对','错题','章节自测'])assert.ok(!page.includes(bad),'plan/'+g+' has no quiz/guide clutter: '+bad);
}
assert.ok(showRoute('plan/robot').includes('href="https://www.bilibili.com/video/BV1th411z7sn"')&&showRoute('plan/robot').includes('target="_blank"'),'main courses open externally in a new tab');
assert.ok(showRoute('plan/no-such-goal').includes('学习顺序'),'unknown plan id falls back to overview');
// Capstones remain the project layer.
for(const c of ['light-board','rover-parking','arm-grasp']){
 const page=showRoute('capstones/'+c);
 for(const text of ['实施指南','交付物检查清单','常见坑','作品卡自检','示例作品卡模板'])assert.ok(page.includes(text),'capstones/'+c+':'+text);
}
const capIndex2=showRoute('capstones');
assert.ok(capIndex2.includes('archCap-order')&&capIndex2.includes('建议从哪开始'),'capstone order guidance');
assert.ok(capIndex2.includes('archCap-mini')&&capIndex2.includes('5 个 30 分钟小作品')&&capIndex2.includes('呼吸灯')&&capIndex2.includes('视觉停车入门'),'capstone warm-up mini projects');
const capLight2=showRoute('capstones/light-board');
assert.ok(capLight2.includes('archCap-origin')&&capLight2.includes('作品从哪来')&&capLight2.includes('href="#make"')&&capLight2.includes('href="#studio"'),'capstone provenance links');
assert.ok(showRoute('capstones/rover-parking').includes('href="#map"'),'rover capstone links to scenario');
assert.equal((capLight2.match(/class="archCap-stageFold"/g)||[]).length,5,'capstone stages are accordions');
const capUnfinished=run("archCapstoneView('light-board').steps.filter(s=>s.progress.done<s.progress.total).length");
assert.equal((capLight2.match(/<details class="archCap-stageFold" open>/g)||[]).length,capUnfinished>0?1:0,'only the current capstone stage is expanded by default');
assert.equal(run('Object.keys(archCapGuides).reduce((n,k)=>n+archCapGuides[k].stages.length,0)'),19);
for(const [g,c] of [['robot','rover-parking'],['firmware','light-board'],['embodied','arm-grasp'],['hardware','light-board']])assert.equal(run("archGoal('"+g+"').capstone"),c,g+' capstone mapping');
assert.ok(showRoute('plan/embodied').includes('机械臂 · 视觉抓取'),'embodied route ends in arm-grasp');
assert.ok(showRoute('capstones').includes('作品中心不是另一套项目'),'capstone scope is explicit');
// Old roadmap stays reachable as a clearly-labelled legacy view; no second homepage.
const roadPage2=showRoute('road');
assert.ok(roadPage2.includes('archRouteTabs')&&roadPage2.includes('archRouteTab is-on" href="#road"'),'road keeps legacy tabs');
assert.ok(roadPage2.includes('旧版')&&roadPage2.includes('href="#plan"')&&roadPage2.includes('按起点看路线图')&&!roadPage2.includes('阶段项目'),'road is legacy and points back to plan');
// Practice center and vocabulary remain.
assert.ok(showRoute('labs').includes('href="#capstones"')&&showRoute('labs').includes('href="#map"'),'practice links to works and scenarios');
assert.ok(showRoute('map').includes('场景路线')&&!showRoute('map').includes('项目路线'),'old map uses scenario vocabulary');
assert.ok(showRoute('labs').includes('五级排错')&&!showRoute('labs').includes('五级项目'),'studio ladder uses troubleshooting vocabulary');
// The entire catalog and original learning sequence are independently accessible.
const coursesNew=showRoute('courses');
for(const text of ['知识库','全部类型','全部领域','零基础预备课','数模电基础','STM32 实验','电子实操','制作实操','工程师工具箱','技术栈总目录'])assert.ok(coursesNew.includes(text),'courses:'+text);
const bookRows=run('bookIndex()');
assert.equal(new Set(bookRows.map(r=>r.url)).size,bookRows.length);
assert.equal(bookRows.length,run('edItems().length+sysLessons.length+archAnalogSearchItems().length-1+Object.keys(bookTopics).length'));
assert.ok(bookRows.every(r=>r.kind&&r.area&&r.title));
for(const view of [archHome,showRoute('book/board')])assert.match(view,/<a href="#make\/model"[^>]*>SOLIDWORKS<\/a>/);
assert.match(planOverview,/PCB → SOLIDWORKS/);
for(const q of ['SOLIDWORKS','soliworks','SolidWorks 入门']){
 const hits=run('bookFind(bookIndex(),'+JSON.stringify(q)+')');
 assert.deepEqual(Array.from(hits.slice(0,6),r=>r.url),['make/model','make/sketch','make/holes','make/mates','make/fit','make/drawing']);
}
for(const f of run('bookFields')){
 assert.ok(archHome.includes('#book/'+f.id)&&planOverview.includes(f.order));
 assert.ok(bookRows.some(r=>r.url===f.start));
 const page=showRoute('book/'+f.id);
 for(const k of f.topics){
  assert.ok(archHome.includes('#entry/'+k)&&page.includes('#entry/'+k));
  const entry=showRoute('entry/'+k);
  assert.match(entry,/查看解析/);
  const t=run("bookTopics['"+k+"']");
  for(const link of t.links)assert.ok(bookRows.some(r=>r.url===link)&&entry.includes('#'+link));
  for(const n of [t.min,t.max,t.value]){
    run("bookSlide('"+k+"',"+n+")");
    assert.doesNotMatch(element('#bkReadout').innerHTML,/NaN|undefined|Infinity/);
  }
 }
}
assert.equal(run("bookResume({last:'8-1',read:{},done:{},scores:{}})"),null);
assert.equal(run("bookResume({last:'8-1',scores:{'8-1':0}}).id"),'8-1');
for(const [phrase,url] of [['为什么小车走偏了','entry/odom'],['怎么学C语言','start/print'],['画面越来越慢','entry/queue'],['ADC采集','entry/adc'],['ROS 2 怎么收不到消息','entry/qos']]){
 assert.equal(run('bookFind(bookIndex(),'+JSON.stringify(phrase)+')[0].url'),url);
}
assert.match(showRoute('find/PA0'),/#pinout/);
assert.match(showRoute('entry/queue'),/待处理 ≈ 100 帧/);
assert.match(showRoute('find/PWM'),/entry\/pwm/);
assert.match(showRoute('find/ROS%202'),/entry\/qos/);
assert.match(showRoute('find/'+encodeURIComponent('画面延迟')),/entry\/queue/);
assert.match(showRoute('find/'+encodeURIComponent('串口乱码')),/entry\/uart/);
assert.doesNotMatch(showRoute('find/%3Cimg%3E'),/<img>/);
assert.doesNotMatch(showRoute('lookup/area=chip&kind=速查&q=%22%3E%3Cimg%3E'),/<img>/);
showRoute('courses');
run("bookUpdate('area','host'); bookUpdate('kind','速查'); bookUpdate('q','qos')");
assert.match(element('#bkResults').innerHTML,/entry\/qos/);
assert.match(showRoute(run('location.hash.slice(1)')),/entry\/qos/);
assert.match(showRoute('entry/constructor'),/全部领域/);
assert.match(run("bookTopics.pwm.solve(25)"),/250 µs/);
assert.match(run("bookTopics.queue.solve(50)"),/100 帧/);
assert.match(run("bookTopics.rtos.solve(3)"),/超期 1 ms/);
console.log('OK: '+bookRows.length+' indexed resources, 24 quick references, domain filters, deep links and simulations');
// Resources: 1:1 main-course list + open-source sites + wiring atlas.
const resourcesNew=showRoute('resources');
for(const text of ['中文视频与开源教程','大学公开课','翁恺','江协科技','鱼香ROS','林沛群','硬件茶谈','嘉立创 EDA','开源社区与工具','立创开源硬件平台','PythonRobotics','Modern Robotics','Hugging Face LeRobot','上电前自检','常见接线错误图鉴','忘了共地','LED 没限流或反接','只测一次就下结论'])assert.ok(resourcesNew.includes(text),'resources:'+text);
assert.ok(resourcesNew.includes('search.bilibili.com')&&resourcesNew.includes('target="_blank"'),'external links open in new tab');
assert.ok(resourcesNew.includes('#feedback')&&resourcesNew.includes('#toolbox'));
for(const [q,marker] of [['学习路线','#plan'],['主课','#plan'],['江协','#plan'],['作品','#capstones'],['学习档案','#portfolio'],['反馈与内容治理','#feedback'],['实践中心','#labs']])assert.ok(run("edResults('"+q+"')").includes(marker),'search '+q);
assert.ok(run("edResults('学习路线')").includes('#plan'),'search finds learning route');
for(const [path,marker] of [['plan','学习顺序'],['plan/robot','零基础 → 机器人全栈'],['plan/firmware','嵌入式软件 / 固件'],['plan/embodied','机器人系统集成 / 具身智能'],['plan/hardware','硬件设计与装配'],['plan/no-such-goal','学习顺序'],['capstones','全栈作品中心'],['capstones/light-board','灯键板全栈交付'],['capstones/rover-parking','移动机器人 · 视觉停车'],['capstones/arm-grasp','机械臂 · 视觉抓取'],['capstones/no-such-capstone','全栈作品中心'],['portfolio','学习档案 · 作品集'],['feedback','反馈'],['analog','数模电基础'],['analog/a1','电压、电流与功率'],['stm32','STM32 从入门到联调'],['make/fit','装配'],['tests','测验与复习'],['notes','技术笔记']]){
 const page=showRoute(path); assert.ok(page.includes(marker),path+':'+marker); assert.ok(page.length>500,path);
}
const labsArch=showRoute('labs');
for(const text of ['实践中心','实验索引','验收契约','外部仿真','Wokwi','单线程逐帧实验','各章随堂实验','怎么用实践中心','验收示例','外站练习任务','做完应看到','archPractice-toc','本页目录'])assert.ok(labsArch.includes(text),text);
assert.ok(labsArch.includes('href="#analog"'),'practice links to analog course');
const portfolioArch=showRoute('portfolio');
for(const text of ['怎么读懂这份档案','怎么补齐证据','作品集自检清单','虚构示例','模板 · 复制到笔记','数模电基础 · 独立课程','iaV1.analog'])assert.ok(portfolioArch.includes(text),text);
const archExport=run('archPortfolioExport()');
assert.ok(Array.isArray(archExport)&&archExport.join('\n').includes('学习档案'),'portfolio export lines');

assert.equal(saved,beforeArch,'architecture pages must stay read-only and not save state');
console.log('OK: architecture shell, plan, capstones, practice, portfolio, feedback, search and read-only invariants');
run('download()');
exported.text().then(md=>{
 assert.ok(md.includes('## 技术栈学习进度'),'legacy export section preserved');
 assert.ok(md.includes('## 学习档案 · 作品集（本机汇总）'),'portfolio export section appended');
 console.log('OK: markdown export keeps old sections and appends the portfolio summary');
});

// 《数模电基础》独立课程：24 讲、只读渲染、自测与显式 iaV1 进度、搜索/入口。
const analogParts=JSON.parse(run('JSON.stringify([analogCourseAnalog,analogCourseDigital].map(p=>({part:p.part,title:p.title,chapters:p.chapters.map(c=>({id:c.id,title:c.title,lessons:c.lessons.map(l=>({id:l.id,title:l.title,minutes:l.minutes,goals:l.goals.length,sections:l.sections.length,keyPoints:l.keyPoints.length,quiz:l.quiz,options:l.quiz.map(q=>q.options.length),practiceLinks:l.practice.links.length,related:l.related.length}))}))})))'));
assert.equal(analogParts.length,2);
assert.equal(analogParts[0].part,'analog'); assert.equal(analogParts[1].part,'digital');
const analogLessons=analogParts.flatMap(p=>p.chapters.flatMap(c=>c.lessons));
assert.equal(analogParts[0].chapters.length,6); assert.equal(analogParts[1].chapters.length,6);
assert.equal(analogLessons.length,24);
assert.deepEqual([...new Set(analogLessons.map(l=>l.id))],['a1','a2','a3','a4','a5','a6','a7','a8','a9','a10','a11','a12','d1','d2','d3','d4','d5','d6','d7','d8','d9','d10','d11','d12']);
const answerSlots=[0,0,0,0];
for(const l of analogLessons){
 assert.ok(l.title&&l.minutes>=15&&l.minutes<=25,l.id+' meta');
 assert.ok(l.goals>=2&&l.sections>=3&&l.keyPoints>=3,l.id+' structure');
 assert.ok(l.quiz.length>=2&&l.practiceLinks>=1&&l.related>=2&&l.related<=3,l.id+' support');
 for(const q of l.quiz){
  assert.ok(q.options.length===4,l.id+' quiz options');
  assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length,l.id+' quiz answer');
  assert.ok(q.why&&q.why.length>8,l.id+' quiz why');
  assert.ok(!/以上(都|均|全)|都不对|都对/.test(q.q+' '+q.options.join(' ')),l.id+' no ambiguous all-of-the-above');
  answerSlots[q.answer]++;
 }
}
assert.ok(answerSlots.every(n=>n>=6),'quiz answer positions spread '+answerSlots.join('/'));
const analogLinks=JSON.parse(run(`JSON.stringify((()=>{const out=[];for(const p of [analogCourseAnalog,analogCourseDigital])for(const c of p.chapters)for(const l of c.lessons)for(const x of [...(l.related||[]),...(l.practice&&l.practice.links||[])])out.push({lesson:l.id,href:x.href,label:x.label});return out})())`));
assert.ok(analogLinks.length>=120);
const validLinks=new Set(JSON.parse(run(`JSON.stringify([
 ...zLessons.map(t=>'#start/'+t.id),...list.map(t=>'#unit/'+t.id),...kitRows.map(r=>'#electronics/'+r[0]),...fLessons.map(l=>'#stm32/'+l.id),...swIds.map(id=>'#studio/'+id),
 ...['#analog','#plan','#plan/robot','#plan/firmware','#plan/embodied','#plan/hardware','#capstones','#capstones/light-board','#capstones/rover-parking','#capstones/arm-grasp','#labs','#portfolio','#feedback','#resources','#pinout','#road','#map']
])`)));
for(const l of analogLessons)validLinks.add('#analog/'+l.id);
const extAllowed=['https://falstad.com/circuit/','https://wokwi.com/','https://www.tinkercad.com/circuits'];
for(const x of analogLinks){
 if(x.href.startsWith('#'))assert.ok(validLinks.has(x.href),'unknown course link '+x.lesson+' '+x.href);
 else assert.ok(extAllowed.includes(x.href),'external link not allowed '+x.lesson+' '+x.href);
 assert.ok(x.label&&x.label.length>2,'link label '+x.lesson);
}
// Read-only rendering of the course overview and a lesson (fresh state untouched).
const iaBeforeAnalog=run('JSON.stringify(state.iaV1)'), savedBeforeAnalog=saved;
const analogOverview=showRoute('analog');
for(const text of ['数模电基础','24 讲','两条主线','模拟电子','数字电子','自测','先搞清楚'])assert.ok(analogOverview.includes(text),'overview: '+text);
assert.ok(analogOverview.includes('href="#analog/a1"'));
assert.ok(analogOverview.includes('#analog')||analogOverview.includes('analog/a9'));
const a1Page=showRoute('analog/a1');
for(const text of ['电压、电流与功率','自测','SELF CHECK','你能做到','本讲和站内哪里对应','标记完成'])assert.ok(a1Page.includes(text),'a1: '+text);
assert.ok(showRoute('analog/d12').includes('测量与调试'));
assert.ok(showRoute('analog/no-such-lesson').includes('两条主线'),'unknown lesson falls back to overview');
for(const l of analogLessons){
 const page=showRoute('analog/'+l.id);
 assert.ok(page.includes(l.title),l.id+' title rendered');
 assert.ok(page.includes('archAnalog-quiz')&&page.includes('archAnalog-related'),l.id+' quiz and related');
}
assert.equal(run('JSON.stringify(state.iaV1)'),iaBeforeAnalog,'rendering analog pages must not create iaV1');
assert.equal(saved,savedBeforeAnalog,'rendering analog pages must not save');
assert.equal(run('typeof state.iaV1'),'undefined','fresh course render leaves iaV1 absent');
// Explicit interactions only: wrong answer persists; all-correct auto-completes; manual mark; keep other iaV1 fields.
const a1Quiz=JSON.parse(run('JSON.stringify(analogCourseAnalog.chapters[0].lessons[0].quiz)'));
const wrong0=(a1Quiz[0].answer+1)%a1Quiz[0].options.length;
run("state.iaV1={keep:{answer:42}}");
assert.equal(run("archAnalogAnswer('a1',0,"+wrong0+")"),true);
let iaAfterWrong=JSON.parse(run('JSON.stringify(state.iaV1)'));
assert.deepEqual(iaAfterWrong.keep,{answer:42});
assert.equal(iaAfterWrong.analog.quiz.a1[0],wrong0);
assert.equal(iaAfterWrong.analog.done.a1,undefined);
assert.ok(saved.includes('"iaV1"'),'answer saves joint-lab.v1');
const savedAfterWrong=saved;
assert.equal(run("archAnalogAnswer('a1',0,"+a1Quiz[0].answer+")"),true);
assert.equal(run("archAnalogAnswer('a1',1,"+a1Quiz[1].answer+")"),true);
const iaAfterRight=JSON.parse(run('JSON.stringify(state.iaV1)'));
assert.deepEqual(iaAfterRight.analog.quiz.a1,[a1Quiz[0].answer,a1Quiz[1].answer]);
assert.equal(iaAfterRight.analog.done.a1,1,'all-correct auto-completes');
assert.notEqual(saved,savedAfterWrong);
assert.equal(run("archAnalogMarkDone('d1')"),true);
const iaAfterMark=JSON.parse(run('JSON.stringify(state.iaV1)'));
assert.equal(iaAfterMark.analog.done.d1,1,'manual done persists');
assert.deepEqual(iaAfterMark.keep,{answer:42},'iaV1 other fields preserved');
assert.equal(run("archAnalogAnswer('no-such',0,0)"),false);
assert.equal(run("archAnalogMarkDone('no-such')"),false);
assert.ok(run('archAnalogSearchItems().length')>=25);
for(const [q,marker] of [['数模电','#analog'],['运放','#analog/a9'],['触发器','#analog/d5']])assert.ok(run("edResults('"+q+"')").includes(marker),'search '+q);
run('edHeader()');
assert.ok(showRoute('courses').includes('href="#analog"'),'supplementary course library links analog');
const homeWithAnalog=showRoute('home');
assert.ok(homeWithAnalog.includes('href="#analog"')&&homeWithAnalog.includes('数模电基础'),'home links analog course');
const afterAnalog=showRoute('analog');
assert.ok(afterAnalog.includes('已学 1 / 24 讲')||afterAnalog.includes('已学 2 / 24 讲')||/已学\s*[12]\s*\/\s*24/.test(afterAnalog.replace(/<[^>]+>/g,' ')),'overview reflects saved progress');
// Review jumps: existing content links back to specific analog lessons, read-only and optional.
const reviewTargets=JSON.parse(run('JSON.stringify([...new Set(Object.values(analogReviewMap).flat())])'));
for(const id of reviewTargets){
 assert.ok(run("!!(archAnalogModel().byId['"+id+"'])"),'review target exists '+id);
 assert.ok(run("!!analogReviewShort['"+id+"']"),'review short label '+id);
}
assert.equal(run("archAnalogReviewStrip('not/a/page')"),'');
const unitReview=showRoute('unit/3-2');
assert.ok(unitReview.includes('archAnalog-review')&&unitReview.includes('href="#analog/d3"')&&unitReview.includes('href="#analog/a7"'),'unit/3-2 review links');
for(const [path,markers] of [
 ['start/rc',['href="#analog/a3"','href="#analog/a4"']],
 ['electronics/adc',['href="#analog/a2"','href="#analog/a11"']],
 ['stm32/impedance',['href="#analog/a2"','href="#analog/a11"']],
 ['stm32/bridge',['href="#analog/a8"']],
 ['stm32/pwm',['href="#analog/a12"','href="#analog/d6"']],
 ['capstones/light-board',['href="#analog/a5"','href="#analog/a8"']]
]){
 const page=showRoute(path);
 assert.ok(page.includes('archAnalog-review'),path+' review strip');
 for(const m of markers)assert.ok(page.includes(m),path+' '+m);
}
assert.ok(!showRoute('unit/1-1').includes('archAnalog-review'),'unmapped lesson gets no review strip');
const portfolioWithAnalog=showRoute('portfolio');
assert.ok(portfolioWithAnalog.includes('已学 2 / 24 讲')&&portfolioWithAnalog.includes('自测通过 1 / 24 讲'),'portfolio reflects analog progress');
assert.ok(run("archPortfolioExport().join('\\n')").includes('独立课程《数模电基础》：已学 2 / 24 讲，自测通过 1 / 24 讲'),'export appends analog progress');
console.log('OK: analog course 24 lessons, links, read-only render, quiz/mark persistence and search/home entry');
console.log('OK: analog review jumps from units, primer, electronics, STM32 and capstones');

// Engineering toolbox is supplemental and does not create a second progress system.
const tbBefore=saved;
assert.match(showRoute('toolbox'),/工程师工具箱/);
const tbIds=run('Object.keys(tbTools)');
for(const id of tbIds){
 const page=showRoute('toolbox/'+id);
 assert.match(page,/计算与图形/);
 assert.match(page,/模型假设与限制/);
 assert.ok(run('edResults('+JSON.stringify(run('tbTools['+JSON.stringify(id)+'].name'))+')').includes('#toolbox/'+id));
 const tool=run('tbTools['+JSON.stringify(id)+']');
 for(const [link] of tool.links)assert.ok(indexed.includes(link)||['analog','trace','bench'].includes(link),link);
 assert.equal(run('tbEvaluate('+JSON.stringify(id)+',[])'),null);
 const defaults=JSON.stringify(tool.fields.map(f=>f.value));
 assert.ok(run('tbEvaluate('+JSON.stringify(id)+','+defaults+')').rows.every(r=>Number.isFinite(r[1])));
}
assert.equal(saved,tbBefore);
const calc=(id,v)=>run('tbEvaluate('+JSON.stringify(id)+','+JSON.stringify(v)+')');
assert.equal(calc('pwm',[8,7,999,250]).rows[1][1],1000);
assert.equal(calc('pwm',[8,7,999,1000]).wave,1);
assert.equal(calc('pwm',[8,7,999,0]).wave,0);
assert.equal(calc('pwm',[8,7.5,999,250]),null);
assert.equal(calc('led',[3.3,1.8,330]).rows[0][1].toFixed(3),'4.545');
assert.ok(Math.abs(calc('rc',[10,100,3.3,1000]).rows[2][1]-63.21205588)<1e-6);
assert.equal(calc('adc',[3.3,12,3.3]).rows[1][1],4095);
assert.equal(calc('adc',[3.3,12,-1]).rows[1][1],0);
assert.equal(calc('uart',[115200,32,100]).rows[1][1],11520);
assert.equal(calc('backlog',[30,50,10]).rows[1][1],100);
assert.equal(calc('backlog',[15,50,10]).rows[1][1],0);
assert.ok(calc('encoder',[2048,20,20,-100,65]).rows[1][1]<0);
assert.match(showRoute('labs'),/#toolbox/);
assert.match(showRoute('resources'),/#toolbox/);
assert.match(showRoute('stm32/pwm'),/#toolbox\/pwm/);
showRoute('toolbox/pwm');
[8,7,999,250].forEach((v,i)=>element('#tbField'+i).value=String(v));
element('#tbPrediction').value='预测占空比 25%';
run("tbAnswer('pwm',0);tbSave('pwm')");
const tbAfter=JSON.parse(saved),tbOld=JSON.parse(tbBefore);
assert.deepEqual(tbAfter.course,tbOld.course);
assert.deepEqual(tbAfter.iaV1,tbOld.iaV1);
assert.ok(tbAfter.notes[0].body.includes('网页计算（未实测）'));
assert.ok(tbAfter.notes[0].body.includes('1000 Hz'));
assert.deepEqual(tbAfter.notes.slice(1),tbOld.notes);
run('download()');
exported.text().then(md=>assert.ok(md.includes('工程工具箱 · TIM 定时器 PWM 参数')));
console.log('OK: seven engineering calculators, numeric boundaries, search, related routes, notes, no course mutation');

// Step debugger is an illustrative event model, not a second course tracker.
const stepSaved=saved;
assert.match(showRoute('stepper'),/代码单步调试台/);
for(const id of run('Object.keys(stepCases)')){
 assert.match(showRoute('stepper/'+id),/CubeIDE 验证/);
 assert.match(element('#stepView').innerHTML,/当前状态/);
 const title=run('stepCases['+JSON.stringify(id)+'].name');
 assert.ok(run('edResults('+JSON.stringify(title)+')').includes('#stepper/'+id));
 for(const variant of [0,1]){
  run('stepVariant('+JSON.stringify(variant)+')');
  const trace=run('stepCurrent.trace');
  assert.ok(trace.length>=5);
  for(let i=0;i<trace.length;i++){run('stepMove('+i+')');assert.match(element('#stepView').innerHTML,/stepDiagram/);}
  run('stepMove(-1)');assert.equal(run('stepCurrent.index'),trace.length-1);
  run('stepMove(0)');assert.equal(run('stepCurrent.index'),0);
 }
}
assert.equal(saved,stepSaved);
assert.equal(run("stepTrace('gpio',1).at(-1).state.ODR"),'0x00000002');
assert.equal(run("stepTrace('gpio',0)[3].state.LED"),'亮');
assert.equal(run("stepTrace('exti',0).at(-1).state.hits"),1);
assert.equal(run("stepTrace('exti',1).at(-1).state.hits"),2);
assert.equal(run("stepTrace('dma',0).filter(e=>e.actor==='外设 → DMA')[3].state.CNDTR"),4);
assert.equal(run("stepTrace('dma',1).at(-1).state.覆盖风险"),2);
assert.equal(run("stepTrace('rtos',0).at(-1).state.日志累计"),'6 ms');
assert.equal(run("stepTrace('rtos',1).at(-1).state.日志累计"),'0 ms');
assert.match(showRoute('labs'),/#stepper/);
assert.match(showRoute('resources'),/#stepper/);
assert.match(showRoute('stm32/blink'),/#stepper\/gpio/);
assert.match(showRoute('stm32/irq'),/#stepper\/exti/);
assert.match(showRoute('stm32/dma'),/#stepper\/dma/);
showRoute('stepper/gpio');
element('#stepPrediction').value='PB0 复位时 PB1 不变';
run('stepVariant("1");stepMove(4);stepAnswer(0);stepSave()');
assert.match(element('#stepAnswer').textContent,/正确/);
const stepAfter=JSON.parse(saved),stepOld=JSON.parse(stepSaved);
assert.deepEqual(stepAfter.course,stepOld.course);
assert.deepEqual(stepAfter.iaV1,stepOld.iaV1);
assert.deepEqual(stepAfter.notes.slice(1),stepOld.notes);
assert.match(stepAfter.notes[0].body,/网页事件模型（未实测）/);
run('download()');
exported.text().then(md=>assert.ok(md.includes('单步调试 · GPIO')));
console.log('OK: four step debuggers, eight scenarios, all states, graphics, search, deep links, notes and unchanged scores');

// System labs: every individual model, endpoint, deep link, UI, source and note compatibility.
const sysBefore=saved;
const sysIds=run('sysLessons.map(l=>l.id)');
assert.equal(sysIds.length,102);
assert.equal(run("sysLessons.filter(l=>l.level==='advanced').length"),32);
assert.equal(new Set(sysIds).size,sysIds.length);
assert.equal(run("lwLessons.length"),14);
assert.equal(run('sysLessons.every(l=>sysOrder[l.group].split(" ").includes(l.id))'),true);
assert.match(showRoute('system'),/102 个独立实验/);
assert.match(showRoute('system/sources'),/官方中文/);
assert.match(showRoute('system/toString'),/系统课程实验册/);
for(const g of run('sysGroups.map(g=>g[0])'))assert.match(showRoute('system/'+g),/实验序列/);
for(const id of sysIds){
 const quoted=JSON.stringify(id),l=run('sysById['+quoted+']');
 const page=showRoute('system/'+id);
 assert.match(page,/先理解原理/);assert.match(page,/验收标准/);assert.match(page,/理解自测/);assert.match(page,/代码或命令/);
 assert.match(element('#sysResult').innerHTML,/sysGraphic/);
 assert.ok(run('edResults('+JSON.stringify(l.title)+')').includes('#system/'+id),id);
 assert.ok(l.refs.every(k=>run('Object.hasOwn(sysRefs,'+JSON.stringify(k)+')')),id);
 assert.equal(run('sysCompute('+quoted+',[])'),null);
 // All min / default / max corner combinations, including 0 and faults.
 for(let mask=0;mask<(1<<l.fields.length);mask++){
  let v=l.fields.map((f,j)=>mask&(1<<j)?f.max:f.min);
  const r=run('sysCompute('+quoted+','+JSON.stringify(v)+')');
  assert.ok(r&&r.rows.length&&r.flow.length,id);
  assert.ok(r.rows.every(row=>typeof row[1]!=='number'||Number.isFinite(row[1])),id);
  assert.ok(!/NaN|Infinity/.test(JSON.stringify(r.visual)),id);
  v.forEach((x,j)=>run('sysChange('+j+','+x+')'));
  assert.match(element('#sysResult').innerHTML,/sysGraphic/);
 }
 run('sysReset();sysAnswer('+l.quiz[2]+')');
 assert.match(element('#sysAnswer').textContent,/正确/);
}
assert.equal(saved,sysBefore);
const model=(id,v)=>run('sysCompute('+JSON.stringify(id)+','+JSON.stringify(v)+')');
assert.equal(model('integer',[250,10]).rows[1][1],4);
assert.equal(model('pointer',[2,3]).rows[1][1],6);
assert.equal(model('ring',[3,1]).rows[2][1],9);
assert.equal(model('struct',[0,4]).rows[1][1],12);
assert.equal(model('struct',[1,4]).rows[1][1],8);
assert.equal(model('qos',[0,1]).rows[2][1],'否');
assert.equal(model('qos',[1,0]).rows[2][1],'是');
assert.equal(model('tf',[90,2]).rows[1][1],4);
assert.equal(model('ik',[2.5,0]).rows[1][1],'超出工作空间');
assert.equal(model('fk',[30,60]).rows[2][1],1.5);
assert.equal(model('trajectory',[2,1]).rows[1][1],3);
assert.equal(model('grid',[3,3]).rows[0][1],12);
assert.equal(model('camera',[.2,1]).rows[0][1],440);
assert.equal(model('iou',[25,.5]).rows[1][1],.6);
assert.equal(model('metrics',[80,20]).rows[2][1],.8);
assert.equal(model('policy',[50,100]).rows[1][1],35);
assert.equal(model('kconfig',[1,0]).rows[1][1],'否');
assert.equal(model('kconfig',[1,1]).rows[1][1],'是（模型）');
assert.equal(model('driverirq',[4,2]).rows[0][1],14);
assert.equal(model('driverirq',[4,2]).rows[1][1],6);
assert.equal(model('rootfs',[10,6]).rows[1][1],8);
assert.equal(model('se3',[90,2]).rows[1][1],4);
assert.match(model('moveit',[.2,.05]).rows[2][1],/拒绝/);
assert.match(model('moveit',[.6,.05]).rows[2][1],/通过/);
assert.ok(model('train',[.1,20]).rows[2][1]<.01);
assert.equal(model('deployment',[20,65,96]).rows[2][1],5);
assert.equal(model('deployment',[20,20,96]).rows[2][1],0);
assert.match(showRoute('system/linux'),/100ask/);
assert.match(showRoute('system/kconfig'),/进阶工程交付/);
assert.match(showRoute('labs'),/#system/);
assert.match(showRoute('resources'),/#system\/sources/);
assert.match(showRoute('courses/robot'),/#system\/robot/);
assert.match(showRoute('stepper/rtos'),/FreeRTOS · 任务调度中文页/);
showRoute('system/ik');
element('#sysPrediction').value='不可达目标应被拒绝';
run('sysChange(0,2.5);sysChange(1,0);sysSave()');
const sysAfter=JSON.parse(saved),oldSys=JSON.parse(sysBefore);
assert.deepEqual(sysAfter.course,oldSys.course);
assert.deepEqual(sysAfter.iaV1,oldSys.iaV1);
assert.deepEqual(sysAfter.notes.slice(1),oldSys.notes);
assert.match(sysAfter.notes[0].body,/非硬件实测/);
assert.match(sysAfter.notes[0].body,/超出工作空间/);
run('download()');
exported.text().then(md=>assert.ok(md.includes('系统实验 · 逆运动学')));

// Linux guided workshop: prerequisites, all source references, replay, quiz, retry and explicit note only.
const lwBefore=saved;
assert.match(showRoute('system/linux-workshop'),/Linux 动手实训/);
assert.match(element('#app').innerHTML,/linux-workshop.zip/);
assert.equal(run('lwLessons.every(l=>l.workshop.steps.length===4&&l.workshop.quiz.length===3&&l.workshop.files.every(f=>Object.hasOwn(linuxWorkshopFiles,f))&&l.workshop.passLinks.every(id=>Object.hasOwn(sysById,id)))'),true);
assert.match(showRoute('system/linux'),/#system\/linux-workshop/);
for(const id of run('lwLessons.map(l=>l.id)')){
 showRoute('system/'+id);
 assert.match(element('#app').innerHTML,/到实际环境验证 · 逐步跟做/);
 assert.match(element('#lwTrace').innerHTML,/步骤 1 \/ /);
 run('lwTraceStep(1)');
 assert.match(element('#lwTrace').innerHTML,/步骤 2 \/ /);
 run('lwTraceStep(0)');
 const l=run('sysById['+JSON.stringify(id)+']');
 l.workshop.quiz.forEach((q,i)=>run('lwAnswer('+i+','+q[2]+')'));
 assert.match(element('#lwScore').textContent,/正确 3\/3/);
 run('lwRetry()');assert.match(element('#lwScore').textContent,/尚未作答/);
}
assert.equal(saved,lwBefore);
assert.equal(model('linux-syscall',[6,4,1]).rows[0][1],4);
assert.equal(model('linux-syscall',[6,4,0]).rows[0][1],-1);
assert.equal(model('linux-stream',[5,2,3]).rows[2][1],2);
assert.equal(model('linux-driver-rw',[65,1,0,4]).rows[0][1],'-1 / EMSGSIZE');
assert.equal(model('linux-driver-rw',[65,1,0,4]).rows[1][1],6);
assert.equal(model('linux-driver-rw',[6,1,8,4]).rows[3][1],4);
assert.equal(model('linux-driver-test',[1,1,1,0]).rows[1][1],'拒绝发布');
assert.equal(model('linux-dt',[1,1,64]).rows[1][1],'0x103f');
showRoute('system/linux-driver-rw');
element('#sysPrediction').value='超过容量时拒绝并保留旧数据';
element('#lwEvidence').value='未执行 VM；本次仅网页模型。';
run('lwAnswer(0,1);sysChange(0,65);lwSave()');
const lwAfter=JSON.parse(saved),lwOld=JSON.parse(lwBefore);
assert.deepEqual(lwAfter.course,lwOld.course);
assert.deepEqual(lwAfter.iaV1,lwOld.iaV1);
assert.deepEqual(lwAfter.notes.slice(1),lwOld.notes);
assert.match(lwAfter.notes[0].body,/EMSGSIZE/);
assert.match(lwAfter.notes[0].body,/未自动验证/);
run('download()');exported.text().then(md=>assert.ok(md.includes('Linux 实训')));
console.log('OK: 14 Linux guided labs, 56 steps, 42 quiz questions, replay, retry, explicit notes and legacy progress');
// Original integrated engineering project: all links, replay, quiz and source parity.
const fieldBefore=saved;
assert.equal(run('fieldLessons.length'),8);
assert.equal(run("fieldLessons.every(l=>l.workshop.steps.length===4&&l.workshop.quiz.length===3&&l.workshop.files.every(f=>Object.hasOwn(fieldFiles,f))&&l.workshop.passLinks.every(id=>Object.hasOwn(sysById,id)))"),true);
assert.match(showRoute('system/universities'),/Cornell/);
assert.match(element('#app').innerHTML,/YouTube/);
assert.match(element('#app').innerHTML,/ROS 1/);
assert.match(showRoute('system/field-course'),/inspection-workshop.zip/);
assert.match(element('#app').innerHTML,/#system\/field-regression/);
assert.match(showRoute('home'),/#system\/field-course/);
for(const id of run('fieldLessons.map(l=>l.id)')){
 const page=showRoute('system/'+id);
 assert.match(page,/inspection-workshop.zip/);
 assert.match(page,/#system\/field-course/);
 assert.match(element('#lwTrace').innerHTML,/步骤 1 \/ /);
 run('lwTraceStep(1)');assert.match(element('#lwTrace').innerHTML,/步骤 2 \/ /);
 const l=run('sysById['+JSON.stringify(id)+']');
 l.workshop.quiz.forEach((q,i)=>run('lwAnswer('+i+','+q[2]+')'));
 assert.match(element('#lwScore').textContent,/正确 3\/3/);
 run('lwRetry()');assert.match(element('#lwScore').textContent,/尚未作答/);
}
assert.equal(saved,fieldBefore);
const vectors=JSON.parse(execFileSync('python3',[path.join(root,'tests/inspection.py'),'--vectors'],{encoding:'utf8',maxBuffer:3e6}));
for(const v of vectors.sims){
 const r=run('fieldSim('+JSON.stringify(v.cfg)+')');
 assert.ok(Math.abs(r.x-v.x)<1e-10);
 for(const k of ['maxQ','maxAge','stale','dropped','blocked','contact'])assert.equal(r[k],v[k],k);
 for(let i=0;i<r.trace.length;i++)r.trace[i].forEach((x,j)=>{
  const y=v.trace[i][j]; if(typeof x==='number')assert.ok(Math.abs(x-y)<1e-10);else assert.equal(x,y);
 });
}
for(const v of vectors.trained){
 const r=run('fieldTrain(...'+JSON.stringify(v.params)+')');
 r.w.forEach((x,i)=>assert.ok(Math.abs(x-v.w[i])<1e-10));
 for(const k of ['tp','tn','fp','fn','recall','precision'])assert.equal(r[k],v.r[k],k);
}
assert.equal(run("fieldPacket(7,120,850,-100,0).b.map(x=>x.toString(16).padStart(2,'0')).join('')"),vectors.hex);
assert.equal(run('fieldPacket(7,120,850,-100,1).valid'),false);
assert.equal(run('fieldGuard(10,4294967286,120,1,200).cmd'),200);
assert.equal(run('fieldGuard(221,100,120,1,200).cmd'),0);
showRoute('system/field-regression');
element('#sysPrediction').value='FIFO 过期命令拒绝，任务未到位';
element('#lwEvidence').value='本机 Python 模型运行，非硬件实测';
run('sysChange(0,1);lwAnswer(0,1);lwSave()');
const fieldAfter=JSON.parse(saved),fieldOld=JSON.parse(fieldBefore);
assert.deepEqual(fieldAfter.course,fieldOld.course);
assert.deepEqual(fieldAfter.iaV1,fieldOld.iaV1);
assert.deepEqual(fieldAfter.notes.slice(1),fieldOld.notes);
assert.match(fieldAfter.notes[0].title,/原创工程实训/);
assert.match(fieldAfter.notes[0].body,/拒绝/);
console.log('OK: 8 original engineering labs, 32 steps, 24 questions, university links, 2000 Python/JS simulation ticks + model-training parity, notes and legacy compatibility');
// Execute every standalone Python/C lesson snippet (not ROS/board/shell instructions).
const os=require('node:os'),tmpSys=fs.mkdtempSync(path.join(os.tmpdir(),'system-snippets-'));
let pyCount=0,cCount=0,cppCount=0;
try{
 for(const l of run('sysLessons')){
  if(l.kind && !['c','cpp','python'].includes(l.kind)) continue;
  if(l.kind==='cpp'){
   const src=path.join(tmpSys,l.id+'.cpp'),exe=path.join(tmpSys,l.id);fs.writeFileSync(src,l.code);
   execFileSync('c++',['-std=c++17','-Wall','-Wextra','-Werror',src,'-o',exe],{timeout:10000});
   execFileSync(exe,[],{timeout:5000});cppCount++;
  }else if(l.code.startsWith('#include')){
   const src=path.join(tmpSys,l.id+'.c'),exe=path.join(tmpSys,l.id);fs.writeFileSync(src,l.code);
   execFileSync('cc',['-std=c11','-Wall','-Wextra','-Werror',src,'-o',exe],{timeout:5000});
   execFileSync(exe,[],{timeout:5000});cCount++;
  }else if(!['git','process','permissions','pipe','build','cross','boot','device','network','pubsub','qos','tf','service','params','urdf','bag'].includes(l.id)){
   execFileSync('python3',['-c',l.code],{timeout:5000});pyCount++;
  }
 }
}finally{fs.rmSync(tmpSys,{recursive:true,force:true})}
assert.ok(pyCount>=25&&cCount>=5&&cppCount===2);
console.log('OK: '+sysIds.length+' system labs, render and all corners, source index, stable old scores and notes, executed '+pyCount+' Python and '+cCount+' C and '+cppCount+' C++ snippets');
