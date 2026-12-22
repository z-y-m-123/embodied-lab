// 学习档案 · 作品集（#portfolio）
// 只读聚合 joint-lab.v1：渲染与导出都不调用 save()、不新增存储 key、不初始化/改写 state。
// 进度一律复用 architecture.js 与旧 helper（archAllGoalViews/archAllCapstoneViews、
// zCount/zWeak、fDone、labStatus、swCount/swDone、archTrackStageDone 等）或直接读取旧字段；
// 所有跨文件 helper 都先做存在性判断，缺数据时显示“暂无记录”而不是抛错。

/* ---------- 基础读取工具（全部无副作用） ---------- */

function archPortfolioState(){
  return typeof state!=='undefined'&&state&&typeof state==='object'?state:{};
}
function archPortfolioArr(v){return Array.isArray(v)?v:[]}
function archPortfolioObj(v){return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}
function archPortfolioText(v){
  if(typeof v==='string')return v;
  if(typeof v==='number'&&Number.isFinite(v))return String(v);
  return '';
}
function archPortfolioEsc(v){
  return archPortfolioText(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function archPortfolioMd(v){return archPortfolioText(v).replace(/\s+/g,' ').trim()}
function archPortfolioExcerpt(v,max){
  const s=archPortfolioText(v).replace(/\s+/g,' ').trim(),m=Number(max)||90;
  if(!s)return '';
  return s.length>m?s.slice(0,m-1)+'…':s;
}
function archPortfolioProgress(p){
  const total=Math.max(0,Number(p&&p.total)||0);
  const done=Math.max(0,Math.min(total,Number(p&&p.done)||0));
  return {total,done,pct:total?Math.round(100*done/total):0};
}

/* ---------- 证据等级标签（沿用 architecture.js 的 E0–E3 语义） ---------- */

function archPortfolioLevelMeta(level){
  const fallback={
    E0:{name:'学习自测',short:'读完 / 答对 / 能复述',desc:'课程题、笔记、复习记录。表示“理解了”，不等于动手完成。'},
    E1:{name:'可执行契约',short:'本机命令 / 自动测试',desc:'按给定命令在本机跑通测试或回放，能复现期望输出。'},
    E2:{name:'仿真与回放',short:'网页模型 / 回放 / 外站仿真',desc:'仿真、回放或原理演示；不是实物实测，不能替代硬件验收。'},
    E3:{name:'受控实测',short:'板卡 / 仪器 / 实测记录',desc:'对具体板卡、版本和条件留下读数或波形；不外推到其它硬件。'}
  };
  const base=fallback[level]||{name:'',short:'',desc:''};
  if(typeof archEvidenceLevels!=='undefined'&&Array.isArray(archEvidenceLevels)){
    const hit=archEvidenceLevels.find(v=>v&&v.id===level);
    if(hit)return {name:archPortfolioText(hit.name)||base.name,short:archPortfolioText(hit.short)||base.short,desc:archPortfolioText(hit.desc)||base.desc};
  }
  return base;
}
function archPortfolioBadge(level,large,showName){
  const meta=archPortfolioLevelMeta(level);
  const tip=level+(meta.short?' · '+meta.short:'')+(meta.desc?' — '+meta.desc:'');
  const name=meta.name&&showName!==false?'<span>'+archPortfolioEsc(meta.name)+'</span>':'';
  return '<span class="archPortfolio-badge'+(large?' archPortfolio-badge-lg':'')+'" data-level="'+archPortfolioEsc(level)+'" title="'+archPortfolioEsc(tip)+'"><b>'+archPortfolioEsc(level)+'</b>'+name+'</span>';
}

/* ---------- 路线 / 作品视图：调用 arch helper，但结束后恢复它们可能懒初始化的 state 字段 ---------- */

function archPortfolioViews(){
  const S=archPortfolioState();
  // archAllGoalViews/archAllCapstoneViews 经 archDone 会调用 zDone/swDone，
  // 而 zBook()/swStore() 在字段缺失时会 state.zeroBasicsV1/state.workshopV1 ??= …。
  // 先记录原值，调用后原样恢复：最终 state 与调用前完全一致。
  const keys=['zeroBasicsV1','workshopV1'],before={};
  for(const key of keys){
    let has=false,value;
    try{has=Object.prototype.hasOwnProperty.call(S,key);value=has?S[key]:undefined}catch(e){has=false}
    before[key]={has,value};
  }
  let goals=[],caps=[],goalOk=false,capOk=false;
  try{
    if(typeof archAllGoalViews==='function'){
      try{goals=archPortfolioArr(archAllGoalViews()).filter(Boolean);goalOk=true}catch(e){goals=[];goalOk=false}
    }
    if(typeof archAllCapstoneViews==='function'){
      try{caps=archPortfolioArr(archAllCapstoneViews()).filter(Boolean);capOk=true}catch(e){caps=[];capOk=false}
    }
    // 单条旧记录损坏可能让 archAllGoalViews 整体抛错：按同 manifest 逐条构造，能读的照常显示。
    if(!goalOk&&typeof archGoalView==='function'&&typeof archGoals!=='undefined'){
      for(const g of archPortfolioArr(archGoals)){
        try{const v=archGoalView(g);if(v)goals.push(v)}catch(e){}
      }
      goalOk=goals.length>0;
    }
    if(!capOk&&typeof archCapstoneView==='function'&&typeof archCapstones!=='undefined'){
      for(const c of archPortfolioArr(archCapstones)){
        try{const v=archCapstoneView(c);if(v)caps.push(v)}catch(e){}
      }
      capOk=caps.length>0;
    }
  }finally{
    for(const key of keys){
      const rec=before[key];
      try{
        if(rec.has){
          if(S[key]!==rec.value)S[key]=rec.value;
        }else if(Object.prototype.hasOwnProperty.call(S,key)){
          delete S[key];
        }
      }catch(e){}
    }
  }
  return {goals,caps,goalOk,capOk};
}

/* ---------- 旧状态只读统计 ---------- */

function archPortfolioCourseStats(S){
  const c=archPortfolioObj(S.course);
  const readMap=archPortfolioObj(c.read),scores=archPortfolioObj(c.scores),doneMap=archPortfolioObj(c.done),evidence=archPortfolioObj(c.evidence);
  const lessons=typeof list!=='undefined'?archPortfolioArr(list):[];
  let read=0,correct=0,done=0,misses=0;
  for(const t of lessons){
    const id=t&&t.id;
    if(id==null)continue;
    if(readMap[id])read++;
    if(scores[id]===0)correct++;
    if(doneMap[id])done++;
    if(typeof scores[id]==='number'&&scores[id]>0)misses++;
  }
  const tasks=typeof fieldTasks!=='undefined'?archPortfolioArr(fieldTasks):[];
  let fieldPassed=0,fieldAttempted=0;
  for(const t of tasks){
    const id=t&&t[1],e=id==null?null:evidence[id];
    if(!e||typeof e!=='object')continue;
    if(e.passed)fieldPassed++;
    if(e.first||e.variant===1||(typeof e.attempts==='number'&&e.attempts>0)||e.last!=null)fieldAttempted++;
  }
  return {total:lessons.length,read,correct,done,misses,fieldTotal:tasks.length,fieldPassed,fieldAttempted,has:lessons.length>0};
}

function archPortfolioZeroStats(S){
  const lessons=typeof zLessons!=='undefined'?archPortfolioArr(zLessons):[];
  const pages=S.zeroBasicsV1&&typeof S.zeroBasicsV1==='object'&&S.zeroBasicsV1.pages&&typeof S.zeroBasicsV1.pages==='object'?S.zeroBasicsV1.pages:null;
  if(!pages||!lessons.length)return {total:lessons.length,done:0,weak:0,has:false};
  let done=0,counted=false;
  if(typeof zCount==='function'){
    try{const n=Number(zCount());if(Number.isFinite(n)){done=n;counted=true}}catch(e){}
  }
  if(!counted){
    // 仅在 zCount 不可用时按 zDone 的同一规则只读兜底，不触碰 zBook()。
    done=lessons.filter(t=>{
      const p=t?pages[t.id]:null;
      return !!(p&&p.proof&&p.math&&p.math.ok&&p.reason&&p.reason.ok);
    }).length;
  }
  let weak=0;
  if(typeof zWeak==='function'){
    try{weak=lessons.filter(t=>{try{return !!zWeak(t.id)}catch(e){return false}}).length}catch(e){weak=0}
  }
  return {total:lessons.length,done:Math.max(0,Math.min(lessons.length,done)),weak,has:true};
}

function archPortfolioF103Stats(){
  const order=typeof fOrder!=='undefined'?archPortfolioArr(fOrder):[];
  if(!order.length||typeof fDone!=='function')return {total:order.length,done:0,has:false};
  let done=0;
  for(const id of order){try{if(fDone(id))done++}catch(e){}}
  return {total:order.length,done,has:true};
}

function archPortfolioLabStats(S){
  const map=typeof guides!=='undefined'?archPortfolioObj(guides):{};
  const ids=Object.keys(map),g=archPortfolioObj(S.guideV1);
  const out={total:ids.length,passed:0,review:0,pending:0,proof:0,has:ids.length>0&&typeof labStatus==='function'};
  if(!out.has)return out;
  for(const id of ids){
    let st='';
    try{st=labStatus(id)||''}catch(e){st=''}
    if(st==='已通过')out.passed++;
    else if(st==='待复习')out.review++;
    else if(st==='待实操'||st==='待测验')out.pending++;
    const rec=g[id];
    if(rec&&typeof rec==='object'&&rec.proof)out.proof++;
  }
  return out;
}

function archPortfolioMakeStats(S){
  const rows=typeof mkLessons!=='undefined'?archPortfolioArr(mkLessons):[];
  const make=archPortfolioObj(S.makeV1);
  let ok=0,report=0,review=0;
  for(const t of rows){
    const id=t&&t.id,x=id==null?null:make[id];
    if(!x||typeof x!=='object')continue;
    if(x.ok===true)ok++;
    if(x.ok===false)review++;
    if(x.report)report++;
  }
  return {total:rows.length,ok,report,review,has:rows.length>0};
}

function archPortfolioStudioStats(S){
  const ids=typeof swIds!=='undefined'?archPortfolioArr(swIds):[];
  const total=ids.length*2;
  const w=archPortfolioObj(S.workshopV1);
  const cases=w.cases;
  const has=!!(cases&&typeof cases==='object'&&!Array.isArray(cases))&&ids.length>0;
  if(!has)return {total,cases:ids.length,passed:0,touched:0,has:false};
  let passed=0,counted=false,touched=0;
  if(typeof swCount==='function'){
    try{const n=Number(swCount());if(Number.isFinite(n)){passed=Math.max(0,Math.min(total,n));counted=true}}catch(e){}
  }
  let sum=0;
  for(const id of ids){
    let n=0;
    if(typeof swDone==='function'){
      try{n=Number(swDone(id));if(!Number.isFinite(n))n=0}catch(e){n=0}
    }
    n=Math.max(0,Math.min(2,n));
    sum+=n;
    if(n>0)touched++;
  }
  if(!counted)passed=sum;
  return {total,cases:ids.length,passed,touched,has:true};
}

function archPortfolioKitStats(S){
  const rows=typeof kitRows!=='undefined'?archPortfolioArr(kitRows):[];
  const store=archPortfolioObj(S.electronics);
  let passed=0,measured=0,attempted=0;
  for(const r of rows){
    const id=r&&r[0],x=id==null?null:store[id];
    if(!x||typeof x!=='object')continue;
    if(x.passed)passed++;
    if(x.measured)measured++;
    if((typeof x.attempts==='number'&&x.attempts>0)||x.last!=null)attempted++;
  }
  return {total:rows.length,passed,measured,attempted,has:rows.length>0};
}

function archPortfolioTrackStats(S){
  const map=typeof tracks!=='undefined'?archPortfolioObj(tracks):{};
  const keys=Object.keys(map),rows=[];
  let done=0,total=0;
  for(const key of keys){
    const t=archPortfolioObj(map[key]);
    let count=7;
    if(key==='arm')count=typeof armStages!=='undefined'?archPortfolioArr(armStages).length:7;
    else if(Array.isArray(t.steps))count=t.steps.length;
    if(!count)count=7;
    let n=0;
    if(typeof archTrackStageDone==='function'){
      for(let i=0;i<count;i++){try{if(archTrackStageDone(key,i))n++}catch(e){}}
    }else{
      // 与 selectTrack 相同的旧字段规则：arm 在顶层，其余在 state.tracks[key].done。
      const d=key==='arm'?S.done:(S.tracks&&S.tracks[key]&&S.tracks[key].done);
      for(let i=0;i<count;i++){if(d&&d[i])n++}
    }
    n=Math.max(0,Math.min(count,n));
    rows.push({key,title:archPortfolioText(t.title)||key,done:n,total:count});
    done+=n;total+=count;
  }
  return {rows,done,total,has:keys.length>0};
}

function archPortfolioNoteStats(S){
  const notes=archPortfolioArr(S.notes).filter(n=>n&&typeof n==='object');
  const recent=notes.slice(0,3).map(n=>({
    title:archPortfolioMd(n.title)||'未命名笔记',
    date:archPortfolioMd(n.date),
    body:archPortfolioText(n.body)
  }));
  return {count:notes.length,recent};
}

function archPortfolioContinueInfo(S){
  const c=archPortfolioObj(S.course),lastId=archPortfolioText(c.last);
  const hasProgress=Object.keys(archPortfolioObj(c.read)).length+Object.keys(archPortfolioObj(c.scores)).length+Object.keys(archPortfolioObj(c.done)).length>0||(typeof zCount==='function'&&zCount()>0);
  let lesson=null;
  if(hasProgress&&lastId&&typeof getLesson==='function'){
    try{lesson=getLesson(lastId)||null}catch(e){lesson=null}
  }
  if(!lesson&&lastId&&typeof prevLesson==='function'){
    try{const p=prevLesson();if(p&&p.id===lastId)lesson=p}catch(e){}
  }
  if(hasProgress&&lesson&&lesson.id){
    let title='';
    try{title=archPortfolioText(lesson.row&&lesson.row[0])}catch(e){}
    return {hasLast:true,id:archPortfolioEsc(lesson.id),title:title||lesson.id};
  }
  let firstTitle='';
  if(typeof getLesson==='function'){
    try{const f=getLesson('1-1');if(f)firstTitle=archPortfolioText(f.row&&f.row[0])}catch(e){}
  }
  return {hasLast:false,id:'1-1',title:firstTitle||'技术栈第一课'};
}

/* ---------- 下一步建议：取目标路线 / 作品线最先未完成的阶段与条目 ---------- */

function archPortfolioNextSteps(goals,caps){
  const gs=archPortfolioArr(goals),cs=archPortfolioArr(caps),out=[],seen={};
  const push=item=>{
    if(!item||!item.href||out.length>=3)return;
    const key=item.href+'|'+item.label;
    if(seen[key])return;
    seen[key]=1;out.push(item);
  };
  const goalNext=g=>{
    for(const st of archPortfolioArr(g&&g.stages)){
      for(const it of archPortfolioArr(st&&st.items)){
        if(it&&!it.done)return {kind:'目标路线',route:archPortfolioText(g.title),stage:archPortfolioText(st.title),label:archPortfolioText(it.label)||archPortfolioText(it.href)||'继续下一项',why:archPortfolioText(st.deliverable),href:archPortfolioText(it.href)||('#plan/'+archPortfolioText(g.id))};
      }
    }
    return null;
  };
  const capNext=c=>{
    for(const st of archPortfolioArr(c&&c.steps)){
      for(const it of archPortfolioArr(st&&st.items)){
        if(it&&!it.done)return {kind:'作品线',route:archPortfolioText(c.title),stage:archPortfolioText(st.title),label:archPortfolioText(it.label)||archPortfolioText(it.href)||'继续下一项',why:archPortfolioText(st.deliverable),href:archPortfolioText(it.href)||('#capstones/'+archPortfolioText(c.id))};
      }
    }
    return null;
  };
  const nextGoals=gs.map(goalNext).filter(Boolean),nextCaps=cs.map(capNext).filter(Boolean);
  if(nextGoals[0])push(nextGoals[0]);
  if(nextCaps[0])push(nextCaps[0]);
  if(nextGoals[1])push(nextGoals[1]);
  else if(nextCaps[1])push(nextCaps[1]);
  if(!out.length){
    push({kind:'复习',route:'',stage:'',label:'去测验与复习，清掉待复习题',why:'',href:'#tests'});
    push({kind:'整理',route:'',stage:'',label:'把最近的实验写成一条技术笔记',why:'',href:'#notes'});
    push({kind:'选择',route:'',stage:'',label:'回到目标路线，选一条还没走过的路线或作品',why:'',href:'#plan'});
  }
  return out;
}

/* ---------- 一次性只读快照：页面与导出共用 ---------- */

function archPortfolioSnapshot(){
  const S=archPortfolioState();
  const views=archPortfolioViews();
  const course=archPortfolioCourseStats(S);
  const zero=archPortfolioZeroStats(S);
  const f103=archPortfolioF103Stats();
  const labs=archPortfolioLabStats(S);
  const make=archPortfolioMakeStats(S);
  const studio=archPortfolioStudioStats(S);
  const kit=archPortfolioKitStats(S);
  const track=archPortfolioTrackStats(S);
  const notes=archPortfolioNoteStats(S);
  const cont=archPortfolioContinueInfo(S);
  const next=archPortfolioNextSteps(views.goals,views.caps);
  return {views,course,zero,f103,labs,make,studio,kit,track,notes,cont,next};
}

/* ---------- 证据清单（按等级分组） ---------- */

function archPortfolioEvidence(snap){
  const {course,zero,f103,labs,make,studio,kit,track,notes}=snap;
  const none='暂无记录';
  const e0=[
    {level:'E0',title:'主课程 · 技术栈'+(course.total?' '+course.total+' 节':''),
      stat:course.has?'已读 '+course.read+' / '+course.total+' 节 · 答对 '+course.correct+' / '+course.total+' 题 · 实操自评 '+course.done+' / '+course.total+' 节':none,
      meta:course.has?'待复习 '+course.misses+' 题（最近一次答错或“不确定”）':'',
      note:'已读、答对与实操勾选都来自旧 course 状态；答对是最近一次作答，不等于长期掌握或独立完成。',
      href:'#tests',link:'测验与复习'},
    {level:'E0',title:'预备课 · 零基础'+(zero.total?' '+zero.total+' 节':''),
      stat:zero.total?'已通过 '+zero.done+' / '+zero.total+' 课'+(zero.has?'':' · '+none):none,
      meta:zero.has?'有错题 '+zero.weak+' 课':'',
      note:'通过 = 达标记录 + 两题自测都答对；仍是网页学习记录，不等于动手实操。',
      href:'#start',link:'打开预备课'},
    {level:'E0',title:'STM32'+(f103.total?' · '+f103.total+' 课':''),
      stat:f103.total?'已答对 / 有记录 '+f103.done+' / '+f103.total+' 课'+(f103.has?'':' · '+none):none,
      meta:'',
      note:'按 fOrder 合并统计 F103 与旧课；答对或留有记录不等于上板实测，实测读数需另附。',
      href:'#stm32',link:'打开 STM32'},
    {level:'E0',title:'基础实训'+(course.fieldTotal?' · '+course.fieldTotal+' 项':''),
      stat:course.fieldTotal?'已通过 '+course.fieldPassed+' / '+course.fieldTotal+' 项 · 已尝试 '+course.fieldAttempted+' 项'+(course.has?'':' · '+none):none,
      meta:'',
      note:'原题和变式都答对才算通过；这是网页数值自测，不是 E1 的本机命令/自动测试契约。',
      href:'#practice',link:'打开基础实训'},
    {level:'E0',title:'制作实操'+(make.total?' · '+make.total+' 节':''),
      stat:make.total?'单题正确 '+make.ok+' / '+make.total+' 节 · 留有报告 '+make.report+' 节'+(make.has?'':' · '+none):none,
      meta:make.review?'待复习 '+make.review+' 节':'',
      note:'ok 是单题自测，report 是自填记录；不能替代 EDA/SolidWorks 文件、板卡或实物验收。',
      href:'#make',link:'打开制作实操'},
    {level:'E0',title:'应用场景'+(track.has?' · '+track.rows.length+' 条 × 7 阶段':''),
      stat:track.has?'已自评验收 '+track.done+' / '+track.total+' 阶段':none,
      meta:track.has?track.rows.map(r=>r.title+' '+r.done+'/'+r.total).join(' · '):'',
      note:'“我已完成验收”是学习者自评记录，不是平台认证；机械臂用顶层旧字段，其余用各 track 的 done。',
      href:'#map',link:'打开应用场景'},
    {level:'E0',title:'电子实操 · 预测自测',
      stat:kit.has?'预测通过 '+kit.passed+' / '+kit.total+' 项'+(kit.attempted?' · 已作答 '+kit.attempted+' 项':''):none,
      meta:'',
      note:'预测通过只是网页自测；是否实测看下方 E3 的 measured 记录，两者分开。',
      href:'#electronics',link:'打开电子实操'},
    {level:'E0',title:'技术笔记',
      stat:'已保存 '+notes.count+' 篇',
      meta:'',
      note:'笔记是学习记录；未保存草稿不计入本页统计，也不进导出补充段。',
      href:'#notes',link:'打开技术笔记'}
  ];
  const e1=[
    {level:'E1',title:'本机命令与自动测试',
      stat:none,
      meta:'旧状态不采集命令运行结果',
      note:'E1 指在本机按命令跑通 tests/ 等测试或回放并复现期望输出；旧 joint-lab.v1 没有这类运行记录。若已执行，请自行附终端输出与提交记录，本页不代填、不推断。',
      href:'#labs',link:'实践中心 · 验收契约'}
  ];
  const e2=[
    {level:'E2',title:'动手实验'+(labs.total?' · '+labs.total+' 个':''),
      stat:labs.total?'已通过 '+labs.passed+' / '+labs.total+' 个'+(labs.has?'':' · '+none):none,
      meta:labs.has?'留有实验达标记录 '+labs.proof+' 个 · 待复习 '+labs.review+' 个 · 待实操/待测验 '+labs.pending+' 个':'',
      note:'达标记录 + 理解题全对才算通过；属于网页交互模型与回放（E2），不是实物实测。',
      href:'#labs',link:'打开实践中心'},
    {level:'E2',title:'工程排错'+(studio.has?' · '+studio.cases+' 案例 × A/B':''),
      stat:studio.has?'已通过 '+studio.passed+' / '+studio.total+' 项'+(studio.touched?' · '+studio.touched+' / '+studio.cases+' 个案例至少过一项':''):none,
      meta:'',
      note:'模拟故障台的预测—选测点—复测—迁移记录；属于回放/模拟（E2），不是真机排错或硬件验收。',
      href:'#studio',link:'打开工程排错'}
  ];
  const e3=[
    {level:'E3',title:'电子实操 · 实物测量记录',
      stat:kit.has?'留有实测记录 '+kit.measured+' / '+kit.total+' 项':none,
      meta:'',
      note:'仅“实物测量”模式会把 measured 置真；读数为自填，平台不校验仪器、条件、日期与读数真伪。属于自评的受控实测线索（E3），不能外推到其它板卡，也不能替代安全或认证要求。',
      href:'#electronics',link:'打开电子实操'}
  ];
  return [
    {level:'E0',intro:'读完 / 答对 / 能复述：课程题、自评勾选、自填报告与笔记。表示理解了，不等于动手完成。',rows:e0},
    {level:'E1',intro:'本机命令 / 自动测试：按给定命令在本机跑通测试或回放，能复现期望输出。旧状态没有记录这类运行。',rows:e1},
    {level:'E2',intro:'网页模型 / 回放 / 外站仿真：仿真、回放或原理演示；不是实物实测，不能替代硬件验收。',rows:e2},
    {level:'E3',intro:'板卡 / 仪器 / 实测记录：对具体板卡、版本和条件留下读数或波形；不外推到其它硬件。',rows:e3}
  ];
}

/* ---------- 页面片段 ---------- */

function archPortfolioNextStage(stages){
  for(const st of archPortfolioArr(stages)){
    const p=archPortfolioProgress(st&&st.progress);
    if(p.total>0&&p.done<p.total)return st;
  }
  return null;
}
function archPortfolioStageDone(stages){
  return archPortfolioArr(stages).filter(st=>{
    const p=archPortfolioProgress(st&&st.progress);
    return p.total>0&&p.done>=p.total;
  }).length;
}

function archPortfolioGoalCard(g,i){
  const p=archPortfolioProgress(g&&g.progress);
  const stages=archPortfolioArr(g&&g.stages);
  const next=archPortfolioNextStage(stages);
  const title=archPortfolioEsc(g&&g.title||'目标路线');
  const meta=next?'下一阶段 · '+archPortfolioEsc(next.title):(p.total>0&&p.done>=p.total?'全部阶段已勾选完成':'阶段待开始');
  return '<a class="archPortfolio-goalCard" href="#plan/'+archPortfolioEsc(g&&g.id||'')+'">'
    +'<span class="archPortfolio-cardTop"><span class="archPortfolio-num">'+archPortfolioEsc('0'+(i+1))+'</span><span class="archPortfolio-tag">目标路线</span></span>'
    +'<strong class="archPortfolio-cardTitle">'+title+'</strong>'
    +'<p class="archPortfolio-cardDesc">'+archPortfolioEsc(g&&g.short||'')+'</p>'
    +'<span class="archPortfolio-progressRow"><span class="archPortfolio-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+p.total+'" aria-valuenow="'+p.done+'" aria-label="'+title+'进度"><i style="width:'+p.pct+'%"></i></span><span class="archPortfolio-progressText">'+p.done+' / '+p.total+' 项 · '+p.pct+'%</span></span>'
    +'<span class="archPortfolio-cardMeta">'+meta+'</span>'
    +'<span class="archPortfolio-cardFoot"><span>'+archPortfolioStageDone(stages)+' / '+stages.length+' 个阶段已勾选</span><span class="archPortfolio-cardGo">查看路线 →</span></span>'
    +'</a>';
}

function archPortfolioCapCard(c,i){
  const p=archPortfolioProgress(c&&c.progress);
  const steps=archPortfolioArr(c&&c.steps);
  const next=archPortfolioNextStage(steps);
  const title=archPortfolioEsc(c&&c.title||'作品线');
  const meta=next?'下一步 · '+archPortfolioEsc(next.title):(p.total>0&&p.done>=p.total?'全部阶段已勾选完成':'阶段待开始');
  return '<a class="archPortfolio-capCard" href="#capstones/'+archPortfolioEsc(c&&c.id||'')+'">'
    +'<span class="archPortfolio-cardTop"><span class="archPortfolio-num">'+archPortfolioEsc('0'+(i+1))+'</span><span class="archPortfolio-tag archPortfolio-tag-work">作品线</span></span>'
    +'<strong class="archPortfolio-cardTitle">'+title+'</strong>'
    +'<p class="archPortfolio-cardDesc">'+archPortfolioEsc(c&&c.short||'')+'</p>'
    +'<span class="archPortfolio-progressRow"><span class="archPortfolio-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+p.total+'" aria-valuenow="'+p.done+'" aria-label="'+title+'进度"><i style="width:'+p.pct+'%"></i></span><span class="archPortfolio-progressText">'+p.done+' / '+p.total+' 项 · '+p.pct+'%</span></span>'
    +'<span class="archPortfolio-cardMeta">'+meta+'</span>'
    +'<span class="archPortfolio-cardFoot"><span>'+archPortfolioStageDone(steps)+' / '+steps.length+' 个阶段已勾选</span><span class="archPortfolio-cardGo">打开作品卡 →</span></span>'
    +'</a>';
}

function archPortfolioEvidenceHtml(snap){
  return archPortfolioEvidence(snap).map(g=>{
    const rows=g.rows.map(r=>'<div class="archPortfolio-evRow" data-level="'+archPortfolioEsc(r.level)+'">'
      +'<div class="archPortfolio-evMain">'
      +'<div class="archPortfolio-evTitle"><strong>'+archPortfolioEsc(r.title)+'</strong>'+archPortfolioBadge(r.level)+'</div>'
      +'<div class="archPortfolio-evStat">'+archPortfolioEsc(r.stat)+'</div>'
      +(r.meta?'<div class="archPortfolio-evMeta">'+archPortfolioEsc(r.meta)+'</div>':'')
      +'<p class="archPortfolio-evNote">'+archPortfolioEsc(r.note)+'</p>'
      +'</div>'
      +'<a class="archPortfolio-evLink" href="'+archPortfolioEsc(r.href)+'">'+archPortfolioEsc(r.link)+' →</a>'
      +'</div>').join('');
    return '<section class="archPortfolio-evGroup" aria-labelledby="archPortfolio-ev-'+archPortfolioEsc(g.level)+'">'
      +'<header class="archPortfolio-evHead">'+archPortfolioBadge(g.level,true,false)
      +'<div class="archPortfolio-evHeadText"><h3 id="archPortfolio-ev-'+archPortfolioEsc(g.level)+'">'+archPortfolioEsc(archPortfolioLevelMeta(g.level).name)+'</h3><p>'+archPortfolioEsc(g.intro)+'</p></div>'
      +'</header><div class="archPortfolio-evRows">'+rows+'</div></section>';
  }).join('');
}

function archPortfolioBoundaryHtml(){
  return '<footer class="archPortfolio-boundary" aria-labelledby="archPortfolio-boundaryTitle">'
    +'<h2 id="archPortfolio-boundaryTitle">数据边界</h2>'
    +'<ul>'
    +'<li>本页只读聚合当前浏览器里的 <code>joint-lab.v1</code>：没有账号、没有云同步，也不会上传记录或新增存储 key。</li>'
    +'<li>记录只在本机保存；换设备、换域名或清浏览器数据前，请先用“导出学习记录”保存 Markdown。复制与导出都只是本机快照。</li>'
    +'<li>作品集只是自评汇总，不是平台认证、官方证书、就业承诺或安全认证；仿真实训（E2）不叫实测，自评验收（E0）不等于独立完成。</li>'
    +'<li>E1 可执行契约需要本机命令 / 自动测试输出，旧状态未采集；请自行附终端输出，本页不代填、不推断。</li>'
    +'</ul></footer>';
}

function archPortfolioFallbackHtml(){
  return '<section class="edPanel archPortfolio-page" aria-labelledby="archPortfolio-title">'
    +'<a class="edCrumb" href="#home">电子学社</a>'
    +'<header class="archPortfolio-hero"><p class="archPortfolio-eyebrow">学习档案 / PORTFOLIO</p><h1 id="archPortfolio-title">学习档案 · 作品集</h1>'
    +'<p class="archPortfolio-lead">把散在各模块的进度收成一页：路线走到哪、做过哪些实践、证据到哪一级。只聚合本机 <code>joint-lab.v1</code> 记录，不是平台认证；换设备或清浏览器前请先导出。</p>'
    +'<div class="archPortfolio-actions" role="group" aria-label="档案操作"><a class="edBtn filled" href="#plan">选择目标</a><a class="edBtn" href="#labs">实践中心</a><button type="button" class="edBtn" onclick="download()">导出学习记录</button></div></header>'
    +'<div class="archPortfolio-empty archPortfolio-error" role="status"><strong>档案统计暂时无法读取</strong><p>这不是数据丢失：本页不会写入、修复或清空旧记录。请刷新重试；若仍不行，先用导出保存记录，再检查浏览器是否允许本机存储。</p><div class="archPortfolio-emptyActions"><button type="button" class="edBtn" onclick="download()">导出学习记录</button><a class="edBtn" href="#plan">目标路线</a><a class="edBtn" href="#notes">技术笔记</a></div></div>'
    +archPortfolioBoundaryHtml()+'</section>';
}

/* ---------- 页面渲染：只读、无参数 ---------- */

function archPortfolioPage(){
  let snap=null;
  try{snap=archPortfolioSnapshot()}catch(e){snap=null}
  if(!snap){
    const html=archPortfolioFallbackHtml();
    try{if(typeof app!=='undefined'&&app)app.innerHTML=html}catch(e){}
    return html;
  }
  const {views,course,zero,f103,labs,make,studio,kit,track,notes,cont,next}=snap;
  const goals=views.goals,caps=views.caps;
  const contHref='#unit/'+cont.id;
  const contLabel=cont.hasLast?'继续上次学习':'从第一课开始';
  const contTip=cont.hasLast?'回到上次课程：'+cont.title:'还没有主课程记录：从技术栈第一课开始';
  const contRow=cont.hasLast
    ?'<span class="archPortfolio-last">上次停在 <a href="'+contHref+'">'+archPortfolioEsc(cont.title)+'</a></span>'
    :'<span class="archPortfolio-last">还没有主课程记录，可从 <a href="'+contHref+'">'+archPortfolioEsc(cont.title)+'</a> 开始。</span>';

  const nextHtml=next.map((n,i)=>'<li><a class="archPortfolio-nextItem" href="'+archPortfolioEsc(n.href)+'">'
    +'<span class="archPortfolio-nextNum" aria-hidden="true">'+archPortfolioEsc('0'+(i+1))+'</span>'
    +'<span class="archPortfolio-nextBody"><span class="archPortfolio-nextKicker">'+archPortfolioEsc(n.kind)+(n.route?' · '+archPortfolioEsc(n.route):'')+(n.stage?' / '+archPortfolioEsc(n.stage):'')+'</span>'
    +'<strong>'+archPortfolioEsc(n.label)+'</strong>'
    +(n.why?'<small>阶段产出：'+archPortfolioEsc(n.why)+'</small>':'')
    +'</span><span class="archPortfolio-nextGo" aria-hidden="true">去完成 →</span></a></li>').join('');

  const goalHtml=goals.length
    ?'<div class="archPortfolio-goalGrid">'+goals.map(archPortfolioGoalCard).join('')+'</div>'
    :'<div class="archPortfolio-empty"><strong>路线进度暂时读不到</strong><p>目标路线数据没有加载成功；旧记录未被改动。可以先打开目标路线页，或刷新后重试。</p><div class="archPortfolio-emptyActions"><a class="edBtn" href="#plan">打开目标路线</a></div></div>';

  const capHtml=caps.length
    ?'<div class="archPortfolio-capGrid">'+caps.map(archPortfolioCapCard).join('')+'</div>'
    :'<div class="archPortfolio-empty"><strong>作品线进度暂时读不到</strong><p>Capstone 数据没有加载成功；旧记录未被改动。可以先打开作品中心，或刷新后重试。</p><div class="archPortfolio-emptyActions"><a class="edBtn" href="#capstones">打开作品中心</a></div></div>';

  const notesHtml=notes.recent.length
    ?'<div class="archPortfolio-notes">'+notes.recent.map(n=>'<a class="archPortfolio-noteCard" href="#notes">'
        +'<span class="archPortfolio-noteMeta">'+(n.date?archPortfolioEsc(n.date):'未标注日期')+'</span>'
        +'<strong>'+archPortfolioEsc(n.title)+'</strong>'
        +'<p>'+archPortfolioEsc(archPortfolioExcerpt(n.body,92)||'（没有正文）')+'</p>'
        +'</a>').join('')+'</div>'
    :'<div class="archPortfolio-empty"><strong>还没有保存的笔记</strong><p>把一次实验的预测、现象和结论写下来，它就会出现在这里，也会随导出一起带走。</p><div class="archPortfolio-emptyActions"><a class="edBtn" href="#notes">去写第一条笔记</a></div></div>';

  const html='<section class="edPanel archPortfolio-page" aria-labelledby="archPortfolio-title">'
    +'<a class="edCrumb" href="#home">电子学社</a>'
    +'<header class="archPortfolio-hero">'
    +'<p class="archPortfolio-eyebrow">学习档案 / PORTFOLIO</p>'
    +'<h1 id="archPortfolio-title">学习档案 · 作品集</h1>'
    +'<p class="archPortfolio-lead">把散在各模块的进度收成一页：路线走到哪、做过哪些实践、证据到哪一级。只聚合本机 <code>joint-lab.v1</code> 记录，不是平台认证；换设备或清浏览器前请先导出。</p>'
    +'<div class="archPortfolio-actions" role="group" aria-label="档案操作">'
    +'<a class="edBtn filled" href="'+contHref+'" title="'+archPortfolioEsc(contTip)+'">'+contLabel+'</a>'
    +'<a class="edBtn" href="#plan">选择目标</a>'
    +'<a class="edBtn" href="#labs">实践中心</a>'
    +'<button type="button" class="edBtn" onclick="download()">导出学习记录</button>'
    +'<button type="button" class="archPortfolio-copyBtn" onclick="archPortfolioCopy(this)">复制档案摘要</button>'
    +'</div>'
    +'<div class="archPortfolio-heroFoot">'+contRow+'<span class="archPortfolio-heroMeta">目标路线 '+goals.length+' 条 · 作品线 '+caps.length+' 条 · 已保存笔记 '+notes.count+' 篇 · 本页只读</span></div>'
    +'</header>'
    +'<section class="archPortfolio-section archPortfolio-next" aria-labelledby="archPortfolio-nextTitle">'
    +'<div class="archPortfolio-secHead"><div class="archPortfolio-secTitle"><span class="archPortfolio-kicker">NEXT</span><h2 id="archPortfolio-nextTitle">下一步建议</h2></div><a class="archPortfolio-secLink" href="#plan">按目标调整路线 →</a></div>'
    +'<p class="archPortfolio-note">从目标路线与作品线里“最先未完成的阶段/条目”实时算出，不写死学习日程；勾选完成后会自动换下一条。</p>'
    +'<ol class="archPortfolio-nextList">'+nextHtml+'</ol>'
    +'</section>'
    +'<section class="archPortfolio-section" aria-labelledby="archPortfolio-goalsTitle">'
    +'<div class="archPortfolio-secHead"><div class="archPortfolio-secTitle"><span class="archPortfolio-kicker">GOALS</span><h2 id="archPortfolio-goalsTitle">目标路线</h2></div><a class="archPortfolio-secLink" href="#plan">全部路线 →</a></div>'
    +'<p class="archPortfolio-note">进度由旧记录按路线清单派生（已读/答对、自评、实验达标、实操与场景自评等），不新增完成规则。</p>'
    +goalHtml+'</section>'
    +'<section class="archPortfolio-section" aria-labelledby="archPortfolio-evTitle">'
    +'<div class="archPortfolio-secHead"><div class="archPortfolio-secTitle"><span class="archPortfolio-kicker">EVIDENCE</span><h2 id="archPortfolio-evTitle">实践与证据</h2></div><span class="archPortfolio-secNote">E0 → E3，按证据语义分组</span></div>'
    +'<p class="archPortfolio-note">只读聚合旧状态。等级越高只表示记录更接近受控实测，不代表能力更强；网页答题、自评勾选与自填读数都不等于平台认证或硬件验收。</p>'
    +'<div class="archPortfolio-evGroups">'+archPortfolioEvidenceHtml(snap)+'</div>'
    +'</section>'
    +'<section class="archPortfolio-section" aria-labelledby="archPortfolio-capsTitle">'
    +'<div class="archPortfolio-secHead"><div class="archPortfolio-secTitle"><span class="archPortfolio-kicker">CAPSTONES</span><h2 id="archPortfolio-capsTitle">作品线</h2></div><a class="archPortfolio-secLink" href="#capstones">全部作品 →</a></div>'
    +'<p class="archPortfolio-note">三条全栈主线都只引用现有课程、实验与项目；进度是阶段条目的勾选汇总，不是作品验收或能力认证。</p>'
    +capHtml+'</section>'
    +'<section class="archPortfolio-section" aria-labelledby="archPortfolio-notesTitle">'
    +'<div class="archPortfolio-secHead"><div class="archPortfolio-secTitle"><span class="archPortfolio-kicker">NOTES</span><h2 id="archPortfolio-notesTitle">最近笔记</h2></div><a class="archPortfolio-secLink" href="#notes">全部笔记'+(notes.count?'（'+notes.count+' 篇）':'')+' →</a></div>'
    +'<p class="archPortfolio-note">按保存顺序取最近 3 条；未保存草稿不在这里，也不在导出里。</p>'
    +notesHtml+'</section>'
    +archPortfolioBoundaryHtml()
    +'</section>';
  try{if(typeof app!=='undefined'&&app)app.innerHTML=html}catch(e){}
  return html;
}

/* ---------- 导出补充段：返回 Markdown 行数组，只读、无副作用；由旧 download() 追加到末尾 ---------- */

function archPortfolioExport(){
  let snap=null;
  try{snap=archPortfolioSnapshot()}catch(e){snap=null}
  const head='## 学习档案 · 作品集（本机汇总）';
  if(!snap){
    return [head,'- 数据边界：只聚合本机 joint-lab.v1 的学习记录；汇总暂时无法读取（暂无记录），旧记录未被改动。作品集只是自评汇总，不是平台认证或官方证书；换设备前请先导出。'];
  }
  const {views,course,zero,f103,labs,make,studio,kit,track,notes,next}=snap;
  const goals=views.goals,caps=views.caps;
  const nextTitle=stages=>{const st=archPortfolioNextStage(stages);return st?archPortfolioMd(st.title):''};
  const pct=p=>archPortfolioProgress(p).pct;
  const lines=[head];
  lines.push('- 目标路线：'+(goals.length?goals.map(g=>archPortfolioMd(g.title)+' '+archPortfolioProgress(g.progress).done+'/'+archPortfolioProgress(g.progress).total+'（'+pct(g.progress)+'%）'+(nextTitle(g.stages)?'，下一阶段：'+nextTitle(g.stages):'')).join('；'):'暂无记录'));
  lines.push('- 作品线：'+(caps.length?caps.map(c=>archPortfolioMd(c.title)+' '+archPortfolioProgress(c.progress).done+'/'+archPortfolioProgress(c.progress).total+'（'+pct(c.progress)+'%）'+(nextTitle(c.steps)?'，下一步：'+nextTitle(c.steps):'')).join('；'):'暂无记录'));
  if(next.length)lines.push('- 下一步建议：'+next.map(n=>(n.kind+(n.route?'「'+archPortfolioMd(n.route)+'」':'')+(n.stage?' ·「'+archPortfolioMd(n.stage)+'」':'')+' → '+archPortfolioMd(n.label)+'（'+n.href+'）')).join('；'));
  lines.push('- 证据 E0 学习自测：主课程 已读 '+course.read+'/'+course.total+'、答对 '+course.correct+'/'+course.total+'、实操自评 '+course.done+'/'+course.total+'；预备课 '+zero.done+'/'+zero.total+'；STM32 '+f103.done+'/'+f103.total+'；基础实训 '+course.fieldPassed+'/'+course.fieldTotal+'；制作实操 '+make.ok+'/'+make.total+'（留有报告 '+make.report+' 节）；应用场景自评验收 '+track.done+'/'+track.total+'；电子实操预测 '+kit.passed+'/'+kit.total+'；技术笔记 '+notes.count+' 篇。');
  lines.push('- 证据 E1 可执行契约：暂无记录（旧状态不采集本机命令/自动测试输出，需自行附终端记录）。');
  lines.push('- 证据 E2 仿真/回放：动手实验已通过 '+labs.passed+'/'+labs.total+'（达标记录 '+labs.proof+' 个）；工程排错已通过 '+studio.passed+'/'+studio.total+'（'+studio.touched+'/'+studio.cases+' 个案例至少过一项）。');
  lines.push('- 证据 E3 受控实测：电子实操实物测量记录 '+kit.measured+'/'+kit.total+' 项（measured 为“实物测量”模式下的自填标记，非平台验证）。');
  if(notes.recent.length)lines.push('- 最近笔记：'+notes.recent.map(n=>archPortfolioMd(n.title)+(n.date?'（'+archPortfolioMd(n.date)+'）':'')).join('；')+'；共 '+notes.count+' 篇。');
  lines.push('- 数据边界：只读汇总本机 joint-lab.v1；无账号、无云同步，换设备前请导出；作品集只是自评汇总，不是平台认证或官方证书。');
  return lines;
}

/* ---------- 小交互：复制档案摘要（只写剪贴板，不写 state / localStorage） ---------- */

function archPortfolioCopy(btn){
  let text='';
  try{text=archPortfolioExport().join('\n')}catch(e){text=''}
  const done=ok=>{
    if(!btn||typeof btn!=='object'||typeof btn.getAttribute!=='function')return;
    try{
      if(!btn.getAttribute('data-arch-portfolio-label'))btn.setAttribute('data-arch-portfolio-label',btn.textContent||'复制档案摘要');
      btn.textContent=ok?'已复制档案摘要':'复制失败，请改用导出';
      if(typeof setTimeout==='function'){
        setTimeout(()=>{try{btn.textContent=btn.getAttribute('data-arch-portfolio-label')||'复制档案摘要'}catch(e){}},2400);
      }
    }catch(e){}
  };
  try{
    if(typeof navigator!=='undefined'&&navigator.clipboard&&typeof navigator.clipboard.writeText==='function'){
      navigator.clipboard.writeText(text).then(()=>done(true),()=>done(false));
      return;
    }
  }catch(e){}
  done(false);
}
