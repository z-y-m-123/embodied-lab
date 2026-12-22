// 实践中心：实验索引 / 验收契约 / 外部仿真工具 / 证据等级图例。
// 只读渲染：进度全部来自既有 state 与 helper；不调用 save()，不写 state，不新增存储键。
// 由 index.html 的 labs() 调用 archPracticeExtra()，返回 HTML 字符串。

let archPracticeActive='featured';

const archPracticeFilters=[
 {key:'featured',label:'精选'},
 {key:'guide',label:'动手实验'},
 {key:'field',label:'基础实训'},
 {key:'sim',label:'互动仿真'},
 {key:'studio',label:'工程排错'},
 {key:'kit',label:'电子实操'},
 {key:'stm32',label:'STM32 实验'},
 {key:'make',label:'制作实操'},
 {key:'scene',label:'应用场景'}
];

// 精选只引用既有稳定 ID/路由；其余条目按领域展开。
const archPracticeFeaturedKeys=['guide:tick','field:0','sim:bench','studio:lamp','kit:divide','stm32:rails','make:nets','scene:rover'];

const archPracticeSimDefs=[
 {id:'bench',title:'闭环仿真 · 1 米停车',href:'#bench',domain:'位置控制 · 采样 · 断连',obs:'先猜增加推理延迟后小车停得更早还是更远，再拖动时间轴对照基线、超调与目标位置。'},
 {id:'trace',title:'单线程逐帧实验',href:'#trace',domain:'排队 · 延迟 · 超龄拒绝',obs:'对比按序处理与只留最新帧，逐帧查看控制节拍用了哪一帧、为什么过期。'},
 {id:'lab',title:'帧积压与双连杆',href:'#lab',domain:'吞吐量 · 位置 · 逆解',obs:'先预测单线程队列积压，再改变采样与推理耗时；同时用双连杆检查位置与逆解。'},
 {id:'drive',title:'差速底盘',href:'#drive',domain:'轮速 · 角速度 · 轨迹',obs:'先猜左右轮速不等时车往哪转，再改轮速观察角速度、转弯半径与轨迹。'}
];

const archPracticeKindNotes={
 guide:'网页交互实验：先预测、再改参数核对，保存达标记录并完成理解测试。进度来自既有实验记录，不另记一套。',
 field:'基础实训：给出数值，再换条件复算；两次都正确才通过。属于纸面/本机计算，不等于实物测量。',
 sim:'互动仿真：网页模型里的闭环、排队、逆解与轨迹。先预测，再改一个参数观察；仿真结果不是实车实测。',
 studio:'工程排错：每个案例有 A/B 两个变式；选测点、读现象、用证据隔离故障。进度按已做的变式计 0–2。',
 kit:'电子实操：先预测再读图、仿真、接线。预测与实物实测分开记录；只有选了“实物测量”才记 E3。',
 stm32:'STM32 实验：先理解与自测，再按条件做电脑或板级练习；共 55 项（含基础课），按组展开。',
 make:'制作实操：嘉立创 EDA、SolidWorks 与波特律动对照；软件操作记录算 E2 电脑记录，实物另记 E3。',
 scene:'应用场景：五条场景的 7 阶段验收。这里“已标记”是自评记录，不是平台认证；仿真不等于实车。'
};

const archPracticeAltLinks={
 wokwi:[['#stm32','STM32 课程'],['#guide/output','GPIO 交互实验'],['#guide/loopback','PWM 回测']],
 circuitjs:[['#electronics/divide','分压仿真与预测'],['#start/ohm','欧姆定律'],['#guide/tick','定时器计数']],
 tinkercad:[['#electronics/blink','外接 LED 面包板'],['#electronics/key','按键默认电平'],['#electronics','电子实操目录']]
};

// 仅在 architecture.js 未加载时兜底，正常渲染以 archEvidenceLevels 为准。
const archPracticeEvidenceFallback=[
 {id:'E0',name:'学习自测',short:'读完 / 答对 / 能复述',desc:'课程题、笔记、复习记录。表示“理解了”，不等于动手完成。'},
 {id:'E1',name:'可执行契约',short:'本机命令 / 自动测试',desc:'按给定命令在本机跑通测试或回放，能复现期望输出。'},
 {id:'E2',name:'仿真与回放',short:'网页模型 / 回放 / 外站仿真',desc:'仿真、回放或原理演示；不是实物实测，不能替代硬件验收。'},
 {id:'E3',name:'受控实测',short:'板卡 / 仪器 / 实测记录',desc:'对具体板卡、版本和条件留下读数或波形；不外推到其它硬件。'}
];

const archPracticeToolsFallback=[
 {id:'wokwi',name:'Wokwi',url:'https://wokwi.com/',tag:'外站 · 浏览器仿真',for:'STM32F103C8 / ESP32 / Arduino / RP2040',note:'本页只提供入口与练习建议；Wokwi 的运行结果属于外站仿真，不是本站实测记录。',use:['STM32 与 Arduino 课：先按接线清单连线，再运行示例','需要保存或分享项目时按 Wokwi 自身要求注册或登录']},
 {id:'circuitjs',name:'CircuitJS / Falstad',url:'https://falstad.com/circuit/',tag:'外站 · 电路仿真',for:'欧姆定律、RC、分压、开关与示波器波形',note:'浏览器中的动态电路仿真；不替代实物测量。',use:['先算分压，再在示例电路里改电阻观察','把读数记入实验笔记，并注明“CircuitJS 仿真”']},
 {id:'tinkercad',name:'Tinkercad Circuits',url:'https://www.tinkercad.com/circuits',tag:'外站 · 虚拟面包板',for:'面包板、Arduino、Micro:bit 电路入门',note:'拖放器件、连线和代码仿真；保存/上课可能需要 Autodesk 账号。外站结果不计入本站实测记录。',use:['面包板接线与按键/限流 LED 练习','先预测现象，再运行电路核对']}
];

/* ---------- 基础工具 ---------- */

function archPracticeTry(fn,fallback){
 try{const v=fn();return v===undefined||v===null?fallback:v}catch(e){return fallback}
}

function archPracticeEsc(v){
 return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

function archPracticeClean(v){return String(v==null?'':v).replace(/\s+/g,' ').trim()}

function archPracticeShort(v,n){
 const s=archPracticeClean(v),max=Number(n)||80;
 return s.length>max?s.slice(0,max-1)+'…':s;
}

function archPracticeState(){
 return archPracticeTry(()=>typeof state!=='undefined'&&state&&typeof state==='object'?state:{},{});
}

function archPracticeEvidenceLevels(){
 return archPracticeTry(()=>typeof archEvidenceLevels!=='undefined'&&Array.isArray(archEvidenceLevels)&&archEvidenceLevels.length?archEvidenceLevels:null,null)||archPracticeEvidenceFallback;
}

function archPracticeEvidenceLevel(id){
 const list=archPracticeEvidenceLevels();
 return list.find(x=>x&&x.id===id)||null;
}

function archPracticeBadge(id){
 const e=archPracticeEvidenceLevel(id),name=e&&e.name?e.name:({E0:'学习自测',E1:'可执行契约',E2:'仿真与回放',E3:'受控实测'}[id]||'证据');
 const tip=archPracticeEsc(id)+' · '+archPracticeEsc(name)+'：'+archPracticeEsc((e&&e.short)||'')+' '+archPracticeEsc((e&&e.desc)||'');
 return '<span class="archPractice-ev archPractice-ev-'+archPracticeEsc(id)+'" title="'+tip+'">'+archPracticeEsc(id)+' · '+archPracticeEsc(name)+'</span>';
}

function archPracticeTone(tone){
 return tone==='good'?' is-good':tone==='warn'?' is-warn':tone==='info'?' is-info':' is-todo';
}

/* ---------- 只读状态 helper（全部兼容未加载/未初始化） ---------- */

function archPracticeLabStatus(id){
 return archPracticeTry(()=>typeof labStatus==='function'?String(labStatus(id)||''):'','');
}

function archPracticeFDone(id){
 return archPracticeTry(()=>{
  if(typeof fDone==='function')return !!fDone(id);
  const st=archPracticeState();
  return !!(st.f103V1&&st.f103V1[id]&&st.f103V1[id].report)||!!(st.mcuLab&&st.mcuLab[id]&&st.mcuLab[id].correct);
 },false);
}

function archPracticeFStatus(id){
 return archPracticeTry(()=>typeof fStatus==='function'?String(fStatus(id)||''):'','');
}

// swDone() 在 state.workshopV1 不存在时会顺手创建它；渲染只读，所以仅在已有记录时调用。
function archPracticeSwDone(id){
 return archPracticeTry(()=>{
  const st=archPracticeState();
  if(st.workshopV1&&typeof swDone==='function'){const n=Number(swDone(id));return Number.isFinite(n)?n:0}
  const cases=st.workshopV1&&st.workshopV1.cases?st.workshopV1.cases:{};
  const row=typeof swCases!=='undefined'&&swCases?swCases[id]:null;
  if(row&&Array.isArray(row.variants))return [0,1].filter(v=>cases[id+'-'+row.variants[v][0]]&&cases[id+'-'+row.variants[v][0]].ever).length;
  return 0;
 },0);
}

function archPracticeTrackDone(key,i){
 return archPracticeTry(()=>{
  if(typeof archTrackStageDone==='function')return !!archTrackStageDone(key,i);
  const st=archPracticeState(),x=key==='arm'?st:st.tracks&&st.tracks[key];
  return !!(x&&x.done&&x.done[i]);
 },false);
}

function archPracticeKitRows(){return archPracticeTry(()=>Array.isArray(kitRows)?kitRows:[],[])}

function archPracticeKitGroupMeta(){
 const rows=archPracticeKitRows();
 let groups=archPracticeTry(()=>typeof groupsLab!=='undefined'&&Array.isArray(groupsLab)?groupsLab.map(([a,b,title])=>({a,b,title:String(title||'')})):[],[]);
 groups=groups.filter(g=>g&&Number.isFinite(g.a)&&Number.isFinite(g.b)&&g.a<rows.length);
 if(!groups.length)groups=[{a:0,b:rows.length,title:'电子实操'}];
 return groups;
}

function archPracticeFIds(){
 return archPracticeTry(()=>{
  if(typeof fOrder!=='undefined'&&Array.isArray(fOrder)&&fOrder.length)return fOrder.slice();
  if(typeof fLessons!=='undefined'&&Array.isArray(fLessons))return fLessons.map(x=>x.id);
  return [];
 },[]);
}

function archPracticeFBlocks(){
 return archPracticeTry(()=>typeof fBlocks!=='undefined'&&Array.isArray(fBlocks)?fBlocks:[],[]);
}

function archPracticeMkLessons(){return archPracticeTry(()=>Array.isArray(mkLessons)?mkLessons:[],[])}

/* ---------- 八类卡片（只引用旧数据/旧路由） ---------- */

function archPracticeGuideCards(){
 const ids=archPracticeTry(()=>typeof guides!=='undefined'&&guides?Object.keys(guides):[],[]);
 return ids.map(id=>{
  const g=archPracticeTry(()=>typeof guides!=='undefined'&&guides?guides[id]:null,null);
  if(!g)return null;
  const st=archPracticeLabStatus(id);
  return {
   key:'guide:'+id,kind:'guide',kindLabel:'动手实验',
   title:String(g.title||g.label||id),href:'#guide/'+id,
   domain:String(g.label||'网页实验'),env:'网页交互',level:'E2',
   obs:archPracticeShort(g.goal||g.intro||'先预测参数变化，再在网页模型里核对。',88),
   status:'状态 · '+(st||'未开始'),
   statusTone:st==='已通过'?'good':st==='待复习'?'warn':st?'info':'todo'
  };
 }).filter(Boolean);
}

function archPracticeFieldCards(){
 const rows=archPracticeTry(()=>Array.isArray(fieldTasks)?fieldTasks:[],[]);
 const evidence=archPracticeTry(()=>{const st=archPracticeState();return st.course&&st.course.evidence?st.course.evidence:{}},{});
 return rows.map((t,i)=>{
  const e=evidence&&evidence[t[1]]?evidence[t[1]]:{};
  const st=e.passed?'已通过':e.first?'待复算':(e.attempts?'继续练习':'未开始');
  return {
   key:'field:'+i,kind:'field',kindLabel:'基础实训',
   title:String(t[0]||('基础实训 '+(i+1))),href:'#practice/'+i,
   domain:String(t[2]||'基础实训'),env:'本机 / 纸面计算',level:'E0',
   obs:'先预测：'+archPracticeShort(t[4]||t[3]||'给出数值，再换一组条件复算。',86),
   status:'状态 · '+st,
   statusTone:e.passed?'good':e.first?'info':'todo'
  };
 });
}

function archPracticeSimCards(){
 return archPracticeSimDefs.map(s=>({
  key:'sim:'+s.id,kind:'sim',kindLabel:'互动仿真',
  title:s.title,href:s.href,domain:s.domain,env:'网页仿真',level:'E2',
  obs:s.obs,status:'可反复试 · 不记分',statusTone:'info'
 }));
}

function archPracticeStudioCards(){
 const ids=archPracticeTry(()=>{
  if(typeof swIds!=='undefined'&&Array.isArray(swIds)&&swIds.length)return swIds.slice();
  if(typeof swCases!=='undefined'&&swCases)return Object.keys(swCases);
  return [];
 },[]);
 return ids.map(id=>{
  const c=archPracticeTry(()=>typeof swCases!=='undefined'&&swCases?swCases[id]:null,null);
  if(!c)return null;
  const n=archPracticeSwDone(id);
  return {
   key:'studio:'+id,kind:'studio',kindLabel:'工程排错',
   title:String(c.title||id),href:'#studio/'+id+'0',
   domain:'模拟故障 · 测点与读数',env:'网页排错（模拟故障）',level:'E2',
   obs:archPracticeShort(c.goal||c.method||'先选测点、用读数证明判断，再修复并复测。',88),
   status:'已做 '+n+' / 2 个变式',statusTone:n>=2?'good':n===1?'info':'todo',_done:n
  };
 }).filter(Boolean);
}

function archPracticeKitCards(){
 const rows=archPracticeKitRows();
 const groups=archPracticeKitGroupMeta();
 const progress=archPracticeTry(()=>{const st=archPracticeState();return st.electronics&&typeof st.electronics==='object'?st.electronics:{}},{});
 return rows.map((r,i)=>{
  const id=String(r[0]||('kit-'+i)),p=progress&&progress[id]?progress[id]:{};
  const passed=!!p.passed,measured=!!p.measured;
  const group=groups.find(g=>i>=g.a&&i<g.b);
  return {
   key:'kit:'+id,kind:'kit',kindLabel:'电子实操',
   title:String(r[1]||id),href:'#electronics/'+id,
   domain:group&&group.title?group.title:'电子实操',
   env:measured?'电脑 + 实物':'电脑 + 实物（可选）',
   level:measured?'E3':'E0',
   obs:archPracticeShort(r[5]||r[6]||'先预测，再读图、仿真或接线核对。',88),
   status:'预测 '+(passed?'✓ 已答对':'未答对')+' · 实测 '+(measured?'✓ 已记录':'未记录'),
   statusTone:measured?'good':passed?'info':'todo',
   _passed:passed,_measured:measured
  };
 });
}

function archPracticeSTM32Cards(){
 const ids=archPracticeFIds();
 const st=archPracticeState();
 const book=archPracticeTry(()=>typeof fBook!=='undefined'&&fBook?fBook:{},{});
 const old=archPracticeTry(()=>typeof fOld!=='undefined'&&fOld?fOld:{},{});
 return ids.map(id=>{
  let title=archPracticeTry(()=>typeof fName==='function'?String(fName(id)||''):'','');
  if(!title)title=(book[id]&&book[id].title)||(old[id]&&old[id][1])||id;
  const goal=(book[id]&&book[id].goal)||(old[id]&&old[id][3])||'按课程顺序理解原理，完成自测与验收记录。';
  const done=archPracticeFDone(id);
  const raw=st.f103V1&&st.f103V1[id]?st.f103V1[id]:null;
  const src=raw&&raw.source?String(raw.source):'';
  let level='E0';
  if(done&&src==='硬件实测')level='E3';
  else if(done&&src==='电脑运行')level='E2';
  let status='未开始';
  if(done)status=raw&&raw.report?'已通过 · 有记录':'已答对';
  else{
   const fs=archPracticeFStatus(id);
   if(fs)status=fs;
  }
  return {
   key:'stm32:'+id,kind:'stm32',kindLabel:'STM32 实验',
   title:String(title),href:'#stm32/'+id,
   domain:'STM32F103 · 固件与联调',env:'网页学习 / 板卡（可选）',level,
   obs:archPracticeShort(goal,88),
   status,statusTone:done?'good':(status==='待复练'||status==='待答题'?'warn':'todo'),
   _done:done
  };
 });
}

function archPracticeMakeCards(){
 const rows=archPracticeMkLessons();
 const st=archPracticeState();
 const mk=st.makeV1&&typeof st.makeV1==='object'?st.makeV1:{};
 return rows.map(t=>{
  const x=mk[t.id]||{},ok=!!x.ok,report=!!x.report;
  return {
   key:'make:'+t.id,kind:'make',kindLabel:'制作实操',
   title:String(t.title||t.id),href:'#make/'+t.id,
   domain:archPracticeTry(()=>typeof mkTracks!=='undefined'&&mkTracks&&mkTracks[t.area]?String(mkTracks[t.area]):'','')||'制作实操',
   env:'本机软件 / 实物可选',level:report?'E2':'E0',
   obs:archPracticeShort(t.goal||'按步骤在软件里操作，留下可复核的记录。',88),
   status:(ok?'自测 ✓ 已答对':'自测 未答对')+(report?' · 有实操记录':' · 暂无实操记录'),
   statusTone:ok||report?'good':'todo',_ok:ok,_report:report,_area:t.area
  };
 });
}

function archPracticeSceneCards(){
 const t=archPracticeTry(()=>typeof tracks!=='undefined'&&tracks?tracks:{},{});
 return Object.keys(t).map(key=>{
  const tr=t[key]||{};
  let n=0;
  for(let i=0;i<7;i++){if(archPracticeTrackDone(key,i))n++}
  return {
   key:'scene:'+key,kind:'scene',kindLabel:'应用场景',
   title:String(tr.title||key),href:'#map',
   domain:'场景验收 · 7 阶段',env:'网页场景 · 自评',level:'E2',
   obs:archPracticeShort(tr.focus||tr.goal||'按 7 个阶段逐项验收，并留下一次失败对照。',88),
   status:'已标记 '+n+' / 7 阶段',statusTone:n>=7?'good':n>0?'info':'todo',_done:n
  };
 });
}

function archPracticeAllCards(){
 return [].concat(
  archPracticeGuideCards(),archPracticeFieldCards(),archPracticeSimCards(),archPracticeStudioCards(),
  archPracticeKitCards(),archPracticeSTM32Cards(),archPracticeMakeCards(),archPracticeSceneCards()
 );
}

function archPracticeCounts(cards){
 const all=cards||archPracticeAllCards(),c={};
 for(const f of archPracticeFilters)c[f.key]=0;
 for(const x of all){
  if(Object.prototype.hasOwnProperty.call(c,x.kind))c[x.kind]++;
  if(archPracticeFeaturedKeys.indexOf(x.key)>=0)c.featured++;
 }
 return c;
}

/* ---------- 索引渲染与筛选 ---------- */

function archPracticeEmpty(label){
 return '<p class="archPractice-empty">暂时没有加载到“'+archPracticeEsc(label||'实验')+'”的数据。请刷新页面或回到 <a href="#home">首页</a> 重试。</p>';
}

function archPracticeCardHTML(c){
 const href=archPracticeEsc(c.href||'#labs'),title=archPracticeEsc(c.title||'');
 const tags='<span class="archPractice-tag">'+archPracticeEsc(c.kindLabel||'实验')+'</span>'+(c.domain?'<span class="archPractice-tag archPractice-tagSoft">'+archPracticeEsc(c.domain)+'</span>':'');
 return '<article class="archPractice-card" data-archPractice-kind="'+archPracticeEsc(c.kind||'')+'">'
  +'<div class="archPractice-cardTop">'+tags+archPracticeBadge(c.level||'E0')+'</div>'
  +'<h3 class="archPractice-cardTitle"><a href="'+href+'">'+title+'</a></h3>'
  +'<p class="archPractice-obs"><span class="archPractice-obsLabel">观察点 / 产出</span>'+archPracticeEsc(c.obs||'先预测，再验证，并记录观察到的现象。')+'</p>'
  +'<div class="archPractice-cardMeta"><span class="archPractice-env">环境 · '+archPracticeEsc(c.env||'网页')+'</span><span class="archPractice-state'+archPracticeTone(c.statusTone)+'">'+archPracticeEsc(c.status||'未开始')+'</span></div>'
  +'<a class="archPractice-open" href="'+href+'" aria-label="进入：'+title+'">进入实验 <span aria-hidden="true">→</span></a>'
  +'</article>';
}

function archPracticeGroupHTML(no,title,sub,cards,open){
 return '<details class="archPractice-group"'+(open?' open':'')+'>'
  +'<summary class="archPractice-groupSummary"><span class="archPractice-groupNum">'+archPracticeEsc(no)+'</span><b>'+archPracticeEsc(title)+'</b><small>'+archPracticeEsc(sub)+'</small></summary>'
  +'<div class="archPractice-grid">'+cards.map(archPracticeCardHTML).join('')+'</div></details>';
}

function archPracticeKitGroups(){
 const cards=archPracticeKitCards();
 if(!cards.length)return archPracticeEmpty('电子实操');
 const groups=archPracticeKitGroupMeta();
 let openIdx=groups.findIndex(g=>cards.slice(g.a,g.b).some(c=>!c._passed));
 if(openIdx<0)openIdx=0;
 return groups.map((g,gi)=>{
  const list=cards.slice(g.a,g.b);
  if(!list.length)return '';
  const passed=list.filter(c=>c._passed).length,measured=list.filter(c=>c._measured).length;
  const sub=list.length+' 项 · 预测 '+passed+'/'+list.length+(measured?' · 实测 '+measured+' 项':'');
  return archPracticeGroupHTML(String(gi+1).padStart(2,'0'),g.title||'电子实操',sub,list,gi===openIdx);
 }).join('')||archPracticeEmpty('电子实操');
}

function archPracticeSTM32Groups(){
 const cards=archPracticeSTM32Cards();
 if(!cards.length)return archPracticeEmpty('STM32 实验');
 const blocks=archPracticeFBlocks();
 if(!blocks.length)return '<div class="archPractice-grid">'+cards.map(archPracticeCardHTML).join('')+'</div>';
 const map={};
 for(const c of cards)map[c.key.replace(/^stm32:/,'')]=c;
 let openIdx=blocks.findIndex(b=>(b.ids||[]).some(id=>map[id]&&!map[id]._done));
 if(openIdx<0)openIdx=0;
 return blocks.map((b,gi)=>{
  const list=(b.ids||[]).map(id=>map[id]).filter(Boolean);
  if(!list.length)return '';
  const done=list.filter(c=>c._done).length;
  return archPracticeGroupHTML(String(gi+1).padStart(2,'0'),b.title||'STM32 实验',list.length+' 项 · 已答对/有记录 '+done+'/'+list.length,list,gi===openIdx);
 }).join('')||archPracticeEmpty('STM32 实验');
}

function archPracticeMakeGroups(){
 const cards=archPracticeMakeCards();
 if(!cards.length)return archPracticeEmpty('制作实操');
 const areas=archPracticeTry(()=>typeof mkTracks!=='undefined'&&mkTracks?Object.keys(mkTracks):[],[]);
 if(!areas.length)return '<div class="archPractice-grid">'+cards.map(archPracticeCardHTML).join('')+'</div>';
 let openIdx=areas.findIndex(a=>cards.some(c=>c._area===a&&!c._ok));
 if(openIdx<0)openIdx=0;
 return areas.map((a,gi)=>{
  const list=cards.filter(c=>c._area===a);
  if(!list.length)return '';
  const ok=list.filter(c=>c._ok).length,rep=list.filter(c=>c._report).length;
  const title=archPracticeTry(()=>String(mkTracks[a]||a),String(a));
  return archPracticeGroupHTML(String(gi+1).padStart(2,'0'),title,'自测 '+ok+'/'+list.length+(rep?' · 有记录 '+rep+' 项':''),list,gi===openIdx);
 }).join('')||archPracticeEmpty('制作实操');
}

function archPracticeToolbar(counts){
 return '<div class="archPractice-toolbar" role="group" aria-label="按领域筛选实践项目">'+archPracticeFilters.map(f=>{
  const on=archPracticeActive===f.key;
  return '<button type="button" class="archPractice-filterBtn'+(on?' is-on':'')+'" data-archPractice-filter="'+archPracticeEsc(f.key)+'" aria-pressed="'+(on?'true':'false')+'" onclick="archPracticeFilter(\''+archPracticeEsc(f.key)+'\')"><span>'+archPracticeEsc(f.label)+'</span><small>'+archPracticeEsc(counts[f.key]||0)+'</small></button>';
 }).join('')+'</div>';
}

function archPracticeIndexInner(){
 const all=archPracticeAllCards(),counts=archPracticeCounts(all),active=archPracticeActive;
 const filter=archPracticeFilters.find(f=>f.key===active)||archPracticeFilters[0];
 const note=archPracticeKindNotes[active]||'';
 let body='',summary='';
 if(active==='featured'){
  const cards=archPracticeFeaturedKeys.map(k=>all.find(c=>c.key===k)).filter(Boolean);
  summary='当前展示 <b>精选 '+cards.length+' 项</b>：网页交互、纸面计算、网页仿真、工程排错、电子、STM32、制作与场景各选一个入口；其余 '+Math.max(0,all.length-cards.length)+' 项按领域展开。';
  body=cards.length?'<div class="archPractice-grid archPractice-gridFeatured">'+cards.map(archPracticeCardHTML).join('')+'</div>':'';
  if(all.length&&cards.length)body+='<p class="archPractice-hint">想找特定的练习？用上面的领域按钮展开：电子实操 '+counts.kit+' 项、STM32 实验 '+counts.stm32+' 项、制作实操 '+counts.make+' 项、工程排错 '+counts.studio+' 项…… 每张卡只给观察点，步骤、读数和验收留在原实验页。</p>';
 }else if(active==='kit'){
  summary='当前：<b>电子实操</b> · '+counts.kit+' 项，分 '+archPracticeKitGroupMeta().length+' 组；预测（passed）与实物实测（measured）分开显示。';
  body=archPracticeKitGroups();
 }else if(active==='stm32'){
  summary='当前：<b>STM32 实验</b> · '+counts.stm32+' 项，按课程块分组；每组默认展开最需要继续的一组。';
  body=archPracticeSTM32Groups();
 }else if(active==='make'){
  summary='当前：<b>制作实操</b> · '+counts.make+' 项，按软件分组；自测与实操记录分开显示。';
  body=archPracticeMakeGroups();
 }else{
  const cards=all.filter(c=>c.kind===active);
  summary='当前：<b>'+archPracticeEsc(filter.label)+'</b> · '+counts[active]+' 项。';
  body=cards.length?'<div class="archPractice-grid">'+cards.map(archPracticeCardHTML).join('')+'</div>':archPracticeEmpty(filter.label);
 }
 return archPracticeToolbar(counts)
  +'<p class="archPractice-result" role="status" aria-live="polite">'+summary+'</p>'
  +(note?'<p class="archPractice-kindNote">'+archPracticeEsc(note)+'</p>':'')
  +body;
}

function archPracticeFilter(key){
 archPracticeActive=archPracticeFilters.some(f=>f.key===key)?key:'featured';
 const html=archPracticeIndexInner();
 try{
  const d=typeof document!=='undefined'?document:null;
  const el=d&&typeof d.querySelector==='function'?d.querySelector('#archPracticeIndexBody'):null;
  if(el){
   el.innerHTML=html;
   const btn=d.querySelector('#archPracticeIndexBody [data-archPractice-filter="'+archPracticeActive+'"]');
   if(btn&&typeof btn.focus==='function'){try{btn.focus({preventScroll:true})}catch(e){}}
  }
 }catch(e){}
 return html;
}

function archPracticeJump(id){
 try{
  const d=typeof document!=='undefined'?document:null;
  const el=d&&typeof d.querySelector==='function'?d.querySelector('#'+id):null;
  if(el&&typeof el.scrollIntoView==='function')el.scrollIntoView({behavior:'smooth',block:'start'});
 }catch(e){}
 return false;
}

/* ---------- 复制验收命令（失败静默） ---------- */

function archPracticeCopy(id,btn){
 try{
  const list=archPracticeTry(()=>typeof archContracts!=='undefined'&&Array.isArray(archContracts)?archContracts:[],[]);
  const c=list.find(x=>x&&x.id===id);
  const text=c&&typeof c.command==='string'?c.command:'';
  if(!text)return false;
  return archPracticeClipboard(text,btn);
 }catch(e){return false}
}

function archPracticeClipboard(text,btn){
 const mark=()=>{
  try{
   if(btn&&typeof btn==='object'){
    if(!btn.getAttribute||!btn.getAttribute('data-archPractice-label')){if(typeof btn.setAttribute==='function')btn.setAttribute('data-archPractice-label',String(btn.textContent||'复制命令'))}
    btn.textContent='已复制';
    if(typeof setTimeout==='function')setTimeout(()=>{try{btn.textContent=btn.getAttribute?btn.getAttribute('data-archPractice-label')||'复制命令':'复制命令'}catch(e){}},1600);
   }
  }catch(e){}
 };
 try{
  if(typeof navigator!=='undefined'&&navigator.clipboard&&typeof navigator.clipboard.writeText==='function'){
   try{
    const p=navigator.clipboard.writeText(text);
    if(p&&typeof p.then==='function'){p.then(()=>mark()).catch(()=>{});return true}
    mark();return true;
   }catch(e){}
  }
  if(typeof document!=='undefined'&&typeof document.createElement==='function'){
   const ta=document.createElement('textarea');
   ta.value=text;ta.setAttribute('readonly','');
   ta.style.position='fixed';ta.style.left='-9999px';ta.style.top='0';
   if(document.body&&typeof document.body.appendChild==='function')document.body.appendChild(ta);
   if(typeof ta.select==='function')ta.select();
   let ok=false;
   try{ok=typeof document.execCommand==='function'&&document.execCommand('copy')}catch(e){ok=false}
   if(typeof ta.remove==='function')ta.remove();
   if(ok){mark();return true}
  }
 }catch(e){}
 return false;
}

/* ---------- 验收契约 ---------- */

function archPracticeContractsHTML(){
 const list=archPracticeTry(()=>typeof archContracts!=='undefined'&&Array.isArray(archContracts)?archContracts:[],[]);
 if(!list.length)return '<p class="archPractice-empty">验收契约数据未加载（architecture.js）。加载后可查看每条命令、期望输出与限制。</p>';
 return '<div class="archPractice-contracts">'+list.map(c=>{
  const id=String(c.id||'').replace(/[^a-zA-Z0-9_-]/g,'');
  const isMcu=c.id==='mcu'||/mcu_host|C\+\+17/.test(String(c.command||'')+' '+String(c.limits||''));
  return '<article class="archPractice-contract" id="archPracticeContract-'+archPracticeEsc(id)+'">'
   +'<div class="archPractice-contractHead"><div class="archPractice-cardTop"><span class="archPractice-tag">验收契约</span><span class="archPractice-ev archPractice-ev-E1">E1 · 可执行契约</span></div><a class="archPractice-contractGo" href="'+archPracticeEsc(c.href||'#labs')+'">去对应实验 →</a></div>'
   +'<h3>'+archPracticeEsc(c.title||id)+'</h3>'
   +'<p class="archPractice-contractFile"><span>文件</span><code>'+archPracticeEsc(c.files||'—')+'</code></p>'
   +'<div class="archPractice-cmdWrap"><pre class="archPractice-cmd" tabindex="0" aria-label="验收命令"><code>'+archPracticeEsc(c.command||'')+'</code></pre><button type="button" class="archPractice-copy" data-archPractice-copy="'+archPracticeEsc(id)+'" onclick="archPracticeCopy(\''+archPracticeEsc(id)+'\',this)">复制命令</button></div>'
   +'<dl class="archPractice-spec">'
   +'<div><dt>期望输出</dt><dd>'+archPracticeEsc(c.expected||'—')+'</dd></div>'
   +'<div><dt>覆盖范围</dt><dd>'+archPracticeEsc(c.covers||'—')+'</dd></div>'
   +'<div><dt>限制 · 不能推出</dt><dd>'+archPracticeEsc(c.limits||'—')+'</dd></div>'
   +'</dl>'
   +(isMcu?'<p class="archPractice-contractReq"><b>环境要求</b>：mcu_host 需支持 C++17 的 g++；若本机 g++ 较旧，请先切换到支持 C++17 的工具链再运行。</p>':'')
   +'</article>';
 }).join('')+'</div>';
}

/* ---------- 外部仿真工具 ---------- */

function archPracticeTools(){
 return archPracticeTry(()=>typeof archTools!=='undefined'&&Array.isArray(archTools)&&archTools.length?archTools:null,null)||archPracticeToolsFallback;
}

function archPracticeToolsHTML(){
 const list=archPracticeTools();
 return '<div class="archPractice-tools">'+list.map(t=>{
  const id=String(t.id||'');
  const alts=archPracticeAltLinks[id]||[['#labs','实践中心'],['#stm32','STM32 课程']];
  const uses=Array.isArray(t.use)?t.use:[];
  return '<article class="archPractice-tool">'
   +'<div class="archPractice-toolHead"><h3><a href="'+archPracticeEsc(t.url||'#')+'" target="_blank" rel="noopener noreferrer">'+archPracticeEsc(t.name||id)+' <span aria-hidden="true">↗</span></a></h3><span class="archPractice-ev archPractice-ev-E2">外站 · E2</span></div>'
   +'<p class="archPractice-toolTag">'+archPracticeEsc(t.tag||'外站仿真')+'</p>'
   +'<dl class="archPractice-spec"><div><dt>适用内容</dt><dd>'+archPracticeEsc(t.for||'—')+'</dd></div></dl>'
   +(uses.length?'<div class="archPractice-toolUse"><b>怎么用</b><ul>'+uses.map(x=>'<li>'+archPracticeEsc(x)+'</li>').join('')+'</ul></div>':'')
   +'<p class="archPractice-toolNote">'+archPracticeEsc(t.note||'外站仿真，结果不计入本站实测。')+'</p>'
   +'<p class="archPractice-toolBoundary"><b>边界</b>：外站仿真，结果不计入本站实测（不是 E3）；通常需要网络，部分功能或保存可能需要账号；用不了时走本站替代：'+alts.map(([h,l])=>'<a href="'+archPracticeEsc(h)+'">'+archPracticeEsc(l)+'</a>').join('、')+'。</p>'
   +'</article>';
 }).join('')+'</div>';
}

/* ---------- 证据等级图例 ---------- */

function archPracticeLegendHTML(){
 const levels=archPracticeEvidenceLevels();
 return '<div class="archPractice-legend">'+levels.map(l=>{
  const id=String(l.id||'');
  return '<article class="archPractice-legendItem">'
   +'<div class="archPractice-legendHead"><span class="archPractice-ev archPractice-ev-'+archPracticeEsc(id)+'">'+archPracticeEsc(id)+'</span><b>'+archPracticeEsc(l.name||'')+'</b></div>'
   +'<p class="archPractice-legendShort">'+archPracticeEsc(l.short||'')+'</p>'
   +'<p class="archPractice-legendDesc">'+archPracticeEsc(l.desc||'')+'</p>'
   +'</article>';
 }).join('')+'</div>'
  +'<ul class="archPractice-legendNotes">'
  +'<li><b>E0</b> 学习自测只说明“理解了”；<b>E1</b> 只说明“在本机按命令可复现”；<b>E2</b> 是仿真、回放、外站仿真或离线审图/软件实操记录，不能替代硬件验收；<b>E3</b> 只对具体板卡、版本、条件与日期负责，不外推到其它硬件。</li>'
  +'<li>场景里的“我已完成验收”是自评记录，不是平台认证；外站仿真（Wokwi / CircuitJS / Tinkercad）统一按 E2 记，不计入本站实测。</li>'
  +'<li>同一个实验可以并列留下多种记录：E0 预测、E2 网页或外站仿真、E1 本机命令回放、E3 板卡实测。请分开写清条件与来源，不用高等级覆盖低等级，也不把仿真写成实测。</li>'
  +'</ul>';
}

/* ---------- 入口：返回 HTML 字符串，由 labs() 放在原互动实验之前 ---------- */

function archPracticeExtra(){
 const counts=archPracticeCounts();
 const statItems=[['guide','动手实验'],['field','基础实训'],['sim','互动仿真'],['studio','工程排错'],['kit','电子实操'],['stm32','STM32 实验'],['make','制作实操'],['scene','应用场景']]
  .map(([k,l])=>'<span><b>'+archPracticeEsc(counts[k]||0)+'</b>'+archPracticeEsc(l)+'</span>').join('');
 const total=['guide','field','sim','studio','kit','stm32','make','scene'].reduce((n,k)=>n+(counts[k]||0),0);
 return '<div class="archPractice-root">'
  +'<header class="archPractice-hero">'
   +'<div class="archPractice-heroMain">'
    +'<div class="archPractice-eyebrow">实践中心 · 实验 / 项目 / 排错</div>'
    +'<h1>实践中心：先预测，再验证</h1>'
    +'<p class="archPractice-lead">从一个网页实验、一道纸面计算，或一次工程排错开始。先写下你的预测，再动手验证；结果按环境分开记录：<b>网页模拟、本机运行、外站仿真、实物实测</b>分开记录，仿真不冒充实测，外站结果不计入本站实测。</p>'
    +'<div class="archPractice-actions">'
     +'<button type="button" class="archPractice-btn archPractice-btnPrimary" onclick="archPracticeJump(\'archPracticeIndex\')">浏览实验索引</button>'
     +'<button type="button" class="archPractice-btn" onclick="archPracticeJump(\'archPracticeContracts\')">验收契约</button>'
     +'<button type="button" class="archPractice-btn" onclick="archPracticeJump(\'archPracticeTools\')">外部仿真工具</button>'
     +'<a class="archPractice-btn" href="#feedback">反馈 / 纠错</a>'
    +'</div>'
    +'<div class="archPractice-stats" aria-label="索引规模"><span><b>'+archPracticeEsc(total)+'</b>个可筛选条目</span>'+statItems+'</div>'
   +'</div>'
   +'<aside class="archPractice-heroAside" aria-label="四类环境分开记录">'
    +'<b>四类环境，分开记录</b>'
    +'<ul class="archPractice-envList">'
     +'<li class="archPractice-envItem"><span class="archPractice-dot archPractice-dotSim" aria-hidden="true"></span><div><b>网页模拟</b><small>本站网页模型：先预测，再改参数验证。不是实物。</small></div></li>'
     +'<li class="archPractice-envItem"><span class="archPractice-dot archPractice-dotLocal" aria-hidden="true"></span><div><b>本机运行</b><small>在自己的电脑按命令跑测试或回放；写清命令、版本与退出码。</small></div></li>'
     +'<li class="archPractice-envItem"><span class="archPractice-dot archPractice-dotExt" aria-hidden="true"></span><div><b>外站仿真</b><small>Wokwi / CircuitJS / Tinkercad：不是本站功能，结果不计入本站实测。</small></div></li>'
     +'<li class="archPractice-envItem"><span class="archPractice-dot archPractice-dotHw" aria-hidden="true"></span><div><b>实物实测</b><small>对具体板卡、仪器和条件留读数或波形；其它板未验证。</small></div></li>'
    +'</ul>'
    +'<p class="archPractice-asideNote">环境说明“在哪里做的”，证据等级说明“留下了什么记录”；两者都写进实验笔记。</p>'
   +'</aside>'
  +'</header>'
  +'<section class="archPractice-sec" id="archPracticeIndex" aria-labelledby="archPracticeIndexTitle">'
   +'<div class="archPractice-secHead"><div><div class="archPractice-eyebrow">实验索引 / 案例墙</div><h2 id="archPracticeIndexTitle">找一个现在就能做的实验</h2></div>'
   +'<p class="archPractice-secNote">按领域筛选；默认只展示精选，其余按领域展开或分组折叠。进度只读本机已有的学习记录，不另记一套。</p></div>'
   +'<div id="archPracticeIndexBody" class="archPractice-indexBody">'+archPracticeIndexInner()+'</div>'
  +'</section>'
  +'<section class="archPractice-sec" id="archPracticeContracts" aria-labelledby="archPracticeContractsTitle">'
   +'<div class="archPractice-secHead"><div><div class="archPractice-eyebrow">验收契约 · 本机可复现</div><h2 id="archPracticeContractsTitle">做到什么算过：命令、期望输出与限制</h2></div>'
   +'<p class="archPractice-secNote">在仓库根目录的终端运行；命令可复制，期望输出与限制一并给出。</p></div>'
   +'<div class="archPractice-callout archPractice-calloutWarn"><b>本机可复现契约 ≠ 实物实测。</b>命令通过只说明对应模型、数据或回放在本机跑通（E1），不能写成板卡、仪器、整车或机械臂已通过；实物另留 E3 读数与条件。</div>'
   +archPracticeContractsHTML()
  +'</section>'
  +'<section class="archPractice-sec" id="archPracticeTools" aria-labelledby="archPracticeToolsTitle">'
   +'<div class="archPractice-secHead"><div><div class="archPractice-eyebrow">外部仿真工具 · 外站入口</div><h2 id="archPracticeToolsTitle">没有板，也能先在浏览器里试</h2></div>'
   +'<p class="archPractice-secNote">以下均为外站，在新窗口打开，不是本站功能；运行结果属于外部仿真（E2），不计入本站实测。</p></div>'
   +'<div class="archPractice-callout"><b>外站边界：</b>外站仿真不是本站实测；通常需要网络，部分功能或保存可能需要账号；站点可能变更或不可用，用不了时走本站替代路径（各工具卡下方列出）。</div>'
   +archPracticeToolsHTML()
  +'</section>'
  +'<section class="archPractice-sec" id="archPracticeLegend" aria-labelledby="archPracticeLegendTitle">'
   +'<div class="archPractice-secHead"><div><div class="archPractice-eyebrow">证据等级图例</div><h2 id="archPracticeLegendTitle">E0–E3：分清“学过”“跑通”“仿真”与“实测”</h2></div>'
   +'<p class="archPractice-secNote">等级描述的是留下的记录类型，不是能力高低排名；同一实验可以有多层证据，分别记录。</p></div>'
   +archPracticeLegendHTML()
  +'</section>'
  +'<div class="archPractice-next"><h2>互动实验与随堂实验</h2><p>下面保留原有的互动实验入口与各章随堂实验。先预测，再验证；记录时写清是网页仿真、外站仿真还是实物实测。</p></div>'
 +'</div>';
}
