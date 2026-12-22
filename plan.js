// #plan — 目标路线向导（只读渲染：不写 state、不调用 save()）。
// 数据全部来自 architecture.js 的 archGoals / archStates / archGoalView 等只读 helper；
// 这里只负责把“目标 + 当前条件 + 已有进度”排成可读的路线页。
let archPlanFilter='all';

const archPlanIcons={
 check:'<path d="M4.5 12.5l4.6 4.6L19.5 6.8"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 chev:'<path d="M9 5l7 7-7 7"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 flag:'<path d="M6 21V4m0 1h11l-2.5 4L17 13H6"/>',
 users:'<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5c0-3 2.3-5 5.5-5s5.5 2 5.5 5M16 5.3a3.2 3.2 0 0 1 0 5.4M17.5 14.6c2 .6 3 2.2 3 4.9"/>',
 target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.3"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
 book:'<path d="M4 5.5h5.5A2.5 2.5 0 0 1 12 8v12a2.5 2.5 0 0 0-2.5-2.5H4zM20 5.5h-5.5A2.5 2.5 0 0 0 12 8v12a2.5 2.5 0 0 1 2.5-2.5H20z"/>',
 route:'<path d="M4 6.5h5l4 11h7M16 3.5l4 3-4 3"/>',
 archive:'<path d="M12 3l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
 info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5m0-8h.01"/>',
 laptop:'<rect x="4" y="5" width="16" height="10.5" rx="2"/><path d="M2.5 19h19M9 19h6"/>',
 chip:'<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9.5 3.5V7M14.5 3.5V7M9.5 17v3.5M14.5 17v3.5M3.5 9.5H7M3.5 14.5H7M17 9.5h3.5M17 14.5h3.5"/><rect x="10.2" y="10.2" width="3.6" height="3.6" rx=".6"/>',
 code:'<path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.6 5l-3.2 14"/>',
 ruler:'<path d="M3.5 16.5L16.5 3.5 20.5 7.5 7.5 20.5z"/><path d="M7 13l1.8 1.8M10 10l1.8 1.8M13 7l1.8 1.8"/>',
 robot:'<rect x="4" y="8.5" width="16" height="7.5" rx="2.5"/><path d="M8 8.5V6M16 8.5V6M7 12.5h.01M12 12.5h.01M17 12.5h.01"/><circle cx="8" cy="18" r="2"/><circle cx="16" cy="18" r="2"/>',
 spark:'<path d="M11 3l1.8 4.8L17.5 9.5l-4.7 1.7L11 16l-1.8-4.8L4.5 9.5l4.7-1.7L11 3z"/><path d="M18.5 15l.8 2.1 2.2.9-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.9.8-2.1z"/>',
 pcb:'<rect x="4" y="5" width="16" height="14" rx="2.5"/><path d="M8 9h3.5l2 2H18M8 15h4l2-2M16 9v2.5"/><circle cx="8" cy="9" r="1" fill="currentColor" stroke="none"/><circle cx="8" cy="15" r="1" fill="currentColor" stroke="none"/><circle cx="18" cy="11" r="1" fill="currentColor" stroke="none"/>'
};

function archPlanEsc(v){
 return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]||c});
}
function archPlanIcon(name){
 const p=archPlanIcons[name]||'';
 if(!p)return '';
 return '<svg class="archPlan-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+p+'</svg>';
}
function archPlanHref(href){
 const h=String(href==null?'':href);
 if(/^(#|https?:\/\/)/i.test(h))return archPlanEsc(h);
 return '#plan';
}
function archPlanTarget(href){return /^https?:\/\//i.test(String(href||''))?' target="_blank" rel="noopener noreferrer"':''}
function archPlanPad(n){return String(n).padStart(2,'0')}
function archPlanTone(id){return ['robot','firmware','embodied','hardware'].indexOf(id)>=0?id:'robot'}
function archPlanGoalIcon(id){return archPlanIcon({robot:'robot',firmware:'chip',embodied:'spark',hardware:'pcb'}[id]||'target')}
function archPlanStateIcon(id){return archPlanIcon({ 'no-board':'laptop','has-f103':'chip','ai-exp':'code','hardware':'ruler' }[id]||'target')}

function archPlanBar(pct,label,extra){
 const p=Math.max(0,Math.min(100,Math.round(Number(pct)||0)));
 return '<div class="archPlan-bar'+(extra?' '+extra:'')+'" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+p+'" aria-label="'+archPlanEsc(label||'完成进度')+'"><i style="width:'+p+'%"></i></div>';
}
function archPlanTags(tags){
 const list=(tags||[]).filter(Boolean);
 if(!list.length)return '';
 return '<div class="archPlan-tags">'+list.map(t=>'<span class="archPlan-tag">'+archPlanEsc(t)+'</span>').join('')+'</div>';
}
function archPlanNext(view){
 const items=(view.stages||[]).reduce((all,s)=>all.concat(s.items||[]),[]);
 const next=items.find(it=>!it.done);
 if(next)return {href:next.href||'#plan',label:(view.progress&&view.progress.done)?'继续下一步':'从第一步开始',item:next};
 return {href:'#plan/'+view.id,label:'回顾完整路线',item:null};
}
function archPlanStageState(stage,isCurrent){
 const p=stage.progress||{done:0,total:0,pct:0};
 if(p.total>0&&p.done>=p.total)return {key:'done',label:'已完成'};
 if(p.done>0)return {key:'doing',label:'进行中'};
 if(isCurrent)return {key:'current',label:'从这里开始'};
 return {key:'todo',label:'待开始'};
}

function archPlanItem(it){
 const done=!!it.done;
 const href=archPlanHref(it.href);
 return '<li><a class="archPlan-item'+(done?' is-done':'')+'" href="'+href+'"'+archPlanTarget(it.href)+' title="'+archPlanEsc(it.label||it.href)+(done?' · 已完成':'')+'">'
  +'<span class="archPlan-check" aria-hidden="true">'+(done?archPlanIcon('check'):'')+'</span>'
  +'<span class="archPlan-itemMain"><span class="archPlan-itemLabel">'+archPlanEsc(it.label||it.href)+'</span><span class="archPlan-itemTag">'+archPlanEsc(it.tag||'内容')+'</span></span>'
  +'<span class="archPlan-itemArrow" aria-hidden="true">'+archPlanIcon('arrow')+'</span>'
  +(done?'<span class="archPlan-sr">已完成</span>':'')
  +'</a></li>';
}
function archPlanExtra(it){
 return '<a class="archPlan-extra" href="'+archPlanHref(it.href)+'"'+archPlanTarget(it.href)+'>'
  +'<span class="archPlan-extraTag">'+archPlanEsc(it.tag||'延伸')+'</span><span>'+archPlanEsc(it.label||it.href)+'</span>'+archPlanIcon('chev')+'</a>';
}

function archPlanStage(stage,i,total,isCurrent){
 const p=stage.progress||{done:0,total:0,pct:0};
 const st=archPlanStageState(stage,isCurrent);
 const items=stage.items||[],extras=stage.extras||[];
 const cls='archPlan-stage archPlan-stage--'+st.key+(st.key==='done'?' is-done':'')+((st.key==='current'||st.key==='doing')?' is-current':'');
 const itemsHtml=items.length?'<ul class="archPlan-items">'+items.map(archPlanItem).join('')+'</ul>':'';
 const extrasHtml=extras.length?'<div class="archPlan-extras"><span class="archPlan-extrasLabel">延伸资源</span><div class="archPlan-extraLinks">'+extras.map(archPlanExtra).join('')+'</div></div>':'';
 const deliverable=stage.deliverable?'<div class="archPlan-deliverable"><span class="archPlan-deliverableIcon" aria-hidden="true">'+archPlanIcon('flag')+'</span><div><span class="archPlan-deliverableLabel">阶段交付物</span><p>'+archPlanEsc(stage.deliverable)+'</p></div></div>':'';
 return '<article class="'+cls+'" data-arch-plan-stage data-done="'+(st.key==='done'?'1':'0')+'">'
  +'<div class="archPlan-stageRail" aria-hidden="true"><span class="archPlan-stageNum">'+(st.key==='done'?archPlanIcon('check'):archPlanPad(i+1))+'</span></div>'
  +'<div class="archPlan-stageBody">'
  +'<header class="archPlan-stageHead"><div class="archPlan-stageHeading"><p class="archPlan-stageKicker">阶段 '+archPlanPad(i+1)+' / '+archPlanPad(total)+'</p><h3>'+archPlanEsc(stage.title)+'</h3></div><span class="archPlan-stageStatus archPlan-stageStatus--'+st.key+'">'+st.label+'</span></header>'
  +'<div class="archPlan-stageProgress">'+archPlanBar(p.pct,'阶段 '+(i+1)+' 完成进度')+'<span class="archPlan-stageCount">'+p.done+' / '+p.total+' 项已完成</span></div>'
  +'<p class="archPlan-stageBrief">'+archPlanEsc(stage.brief)+'</p>'
  +itemsHtml+extrasHtml+deliverable
  +'</div></article>';
}

function archPlanGoalCard(view,i){
 const p=view.progress||{done:0,total:0,pct:0};
 const tone=archPlanTone(view.id);
 const allDone=p.total>0&&p.done>=p.total;
 const start=archPlanNext(view);
 const stages=view.stages||[];
 const pips=stages.map(function(s,si){
  const sp=s.progress||{done:0,total:0,pct:0};
  return '<span class="archPlan-pip" title="阶段 '+(si+1)+'：'+archPlanEsc(s.title)+'（'+sp.done+' / '+sp.total+'）"><i style="width:'+Math.max(0,Math.min(100,sp.pct||0))+'%"></i></span>';
 }).join('');
 return '<article class="archPlan-goal archPlan-tone--'+tone+(allDone?' is-done':'')+'">'
  +'<div class="archPlan-goalTop"><span class="archPlan-goalIndex">'+archPlanPad(i+1)+'</span><span class="archPlan-goalIcon" aria-hidden="true">'+archPlanGoalIcon(view.id)+'</span></div>'
  +'<h3><a href="#plan/'+archPlanEsc(view.id)+'">'+archPlanEsc(view.title)+'</a></h3>'
  +'<p class="archPlan-goalShort">'+archPlanEsc(view.short)+'</p>'
  +archPlanTags(view.tags)
  +'<dl class="archPlan-goalFacts"><div><dt>适合</dt><dd>'+archPlanEsc(view.audience)+'</dd></div><div><dt>产出</dt><dd>'+archPlanEsc(view.outcome)+'</dd></div></dl>'
  +'<div class="archPlan-goalProgress">'
  +'<div class="archPlan-goalProgressHead"><span>路线进度</span><span>'+p.done+' / '+p.total+' 项 · '+stages.length+' 个阶段</span></div>'
  +archPlanBar(p.pct,'路线「'+view.title+'」完成进度')
  +'<div class="archPlan-goalPips" aria-hidden="true">'+pips+'</div>'
  +'</div>'
  +'<p class="archPlan-goalMeta">'+archPlanIcon('clock')+'<span>'+archPlanEsc(view.hours)+'</span></p>'
  +'<div class="archPlan-goalActions"><a class="archPlan-btn archPlan-btn--primary" href="#plan/'+archPlanEsc(view.id)+'">查看路线'+archPlanIcon('arrow')+'</a>'
  +'<a class="archPlan-btn archPlan-btn--ghost" href="'+archPlanHref(start.href)+'">'+archPlanEsc(start.label)+archPlanIcon('chev')+'</a></div>'
  +'</article>';
}

function archPlanStateCard(st){
 const tone=archPlanTone(st.goal);
 const goal=typeof archGoal==='function'?archGoal(st.goal):null;
 const goalTitle=goal&&goal.title?goal.title:st.goal;
 const start=st.start||{href:'#plan/'+st.goal,label:'看对应路线'};
 return '<article class="archPlan-state archPlan-tone--'+tone+'">'
  +'<div class="archPlan-stateHead"><span class="archPlan-stateIcon" aria-hidden="true">'+archPlanStateIcon(st.id)+'</span><div class="archPlan-stateTitle"><h3>'+archPlanEsc(st.title)+'</h3><p class="archPlan-stateShort">'+archPlanEsc(st.short)+'</p></div></div>'
  +'<p class="archPlan-stateDesc">'+archPlanEsc(st.desc)+'</p>'
  +'<div class="archPlan-stateActions">'
  +'<a class="archPlan-stateStart" href="'+archPlanHref(start.href)+'">'+archPlanEsc(start.label||'开始')+archPlanIcon('arrow')+'</a>'
  +'<a class="archPlan-stateRoute" href="#plan/'+archPlanEsc(st.goal)+'">看「'+archPlanEsc(goalTitle)+'」路线'+archPlanIcon('chev')+'</a>'
  +'</div></article>';
}

function archPlanLoop(){
 const steps=[['选目标','按想做出的东西，或按现在的条件'],['走路线','阶段 + 交付物，不排固定日程'],['做实践','课程、实验与场景验收'],['留作品','Capstone 作品卡与学习档案']];
 return '<aside class="archPlan-loop" aria-label="一条路线怎么走"><p class="archPlan-loopKicker">一条路线怎么走</p><ol class="archPlan-loopList">'
  +steps.map(function(s,i){return '<li><span class="archPlan-loopNum">'+archPlanPad(i+1)+'</span><div><b>'+s[0]+'</b><p>'+s[1]+'</p></div></li>'}).join('')
  +'</ol></aside>';
}

function archPlanFootNav(){
 const links=[['plan','back','全部目标路线'],['road','route','学习路线'],['capstones','flag','Capstone 作品中心'],['portfolio','archive','学习档案'],['labs','target','实践中心']];
 return '<nav class="archPlan-footNav" aria-label="路线相关入口">'+links.map(function(l){
  return '<a href="#'+l[0]+'">'+archPlanIcon(l[1])+'<span>'+l[2]+'</span></a>';
 }).join('')+'</nav>';
}

function archPlanIntroLast(){
 try{
  const c=state&&state.course?state.course:{};
  const hasProgress=Object.keys(c.read||{}).length+Object.keys(c.scores||{}).length+Object.keys(c.done||{}).length>0||(typeof zCount==='function'&&zCount()>0);
  const lastId=hasProgress&&c.last?c.last:null;
  if(!lastId||typeof getLesson!=='function')return null;
  const t=getLesson(lastId);
  if(!t)return null;
  return {id:lastId,title:(t.row&&t.row[0])||lastId};
 }catch(e){return null}
}

function archPlanIndex(){
 archPlanFilter='all';
 const goals=archAllGoalViews();
 const last=archPlanIntroLast();
 return '<section class="archPlan-page archPlan-index" id="archPlanPage">'
  +'<header class="archPlan-hero archPlan-hero--index">'
  +'<div class="archPlan-heroMain">'
  +'<p class="archPlan-kicker">目标向导 · TARGET TRACKS</p>'
  +'<h1>选一个目标，开始走。</h1>'
  +'<p class="archPlan-heroLead">不用先研究九大学科。想清楚“我想做出什么”，或者看看自己手里已经有什么，选一条路线按阶段往前走——每一步都对应站内已有的课程、实验和可交付的产出。</p>'
  +'<div class="archPlan-heroActions">'
  +'<a class="archPlan-btn archPlan-btn--primary" href="#plan/robot">零基础推荐：机器人全栈'+archPlanIcon('arrow')+'</a>'
  +'<button type="button" class="archPlan-btn" onclick="archPlanScrollTo(\'archPlanStates\')">按当前条件选'+archPlanIcon('chev')+'</button>'
  +'<a class="archPlan-btn archPlan-btn--ghost" href="#capstones">看看作品中心</a>'
  +'</div>'
  +'<div class="archPlan-heroLinks">'
  +(last?'<a class="archPlan-textLink" href="#unit/'+archPlanEsc(last.id)+'">'+archPlanIcon('book')+'<span>继续上次学习：'+archPlanEsc(last.title)+'</span></a>':'')
  +'<a class="archPlan-textLink" href="#road">'+archPlanIcon('route')+'<span>学习路线总览</span></a>'
  +'<a class="archPlan-textLink" href="#portfolio">'+archPlanIcon('archive')+'<span>学习档案</span></a>'
  +'</div>'
  +'</div>'
  +archPlanLoop()
  +'</header>'
  +'<section class="archPlan-section" aria-labelledby="archPlanGoalsTitle">'
  +'<div class="archPlan-sectionHead"><div><p class="archPlan-kicker">四条目标路线</p><h2 id="archPlanGoalsTitle">你想先做出什么？</h2></div><p class="archPlan-sectionNote">点开路线看阶段与交付物；进度只读取你已有的学习记录，不新增完成规则。</p></div>'
  +'<div class="archPlan-goals">'+goals.map(archPlanGoalCard).join('')+'</div>'
  +'</section>'
  +'<section class="archPlan-section" id="archPlanStates" aria-labelledby="archPlanStatesTitle">'
  +'<div class="archPlan-sectionHead"><div><p class="archPlan-kicker">按当前条件</p><h2 id="archPlanStatesTitle">还没想好？看看手里有什么</h2></div><p class="archPlan-sectionNote">四种状态对应四个不同的起点，随时可以换路线；先开始，再决定要不要买板。</p></div>'
  +'<div class="archPlan-states">'+archStates.map(archPlanStateCard).join('')+'</div>'
  +'</section>'
  +'<section class="archPlan-foot">'
  +'<div class="archPlan-footNote"><span class="archPlan-noteIcon" aria-hidden="true">'+archPlanIcon('info')+'</span><p><b>关于进度：</b>路线进度只根据你在这台设备上已有的学习记录派生（课程、预备课、实验、排错与场景验收），不新增完成规则；勾选只是学习自评，不等于平台认证。不写固定日程，按建议投入与自己的节奏推进。</p></div>'
  +archPlanFootNav()
  +'</section>'
  +'</section>';
}

function archPlanCap(goalId){
 const raw=archCapstone(goalId);
 if(!raw)return null;
 let view=raw;
 try{view=archCapstoneView(raw)}catch(e){view=raw}
 return {raw:raw,view:view};
}

function archPlanDetail(raw){
 archPlanFilter='all';
 const goal=archGoalView(raw);
 const all=archAllGoalViews();
 const idx=all.findIndex(g=>g.id===goal.id);
 const total=all.length;
 const tone=archPlanTone(goal.id);
 const p=goal.progress||{done:0,total:0,pct:0};
 const stages=goal.stages||[];
 const doneStages=stages.filter(s=>s.progress.total>0&&s.progress.done>=s.progress.total).length;
 const allDone=p.total>0&&p.done>=p.total;
 const currentIndex=stages.findIndex(s=>s.progress.done<s.progress.total);
 const next=archPlanNext(goal);
 const capInfo=archPlanCap(goal.capstone);
 const cap=capInfo?capInfo.view:null;
 const capTitle=cap&&cap.title?cap.title:goal.capstone;
 const cp=cap&&cap.progress?cap.progress:null;
 const capStageCount=cap&&cap.steps?cap.steps.length:0;
 const capDeliverableCount=cap&&cap.deliverables?cap.deliverables.length:0;
 const capHref='#capstones/'+archPlanEsc(goal.capstone);
 const stageHtml=stages.map(function(s,i){return archPlanStage(s,i,stages.length,i===currentIndex)}).join('');
 const capSide=(cp&&capStageCount)?('<span class="archPlan-finishSideNote">'+[capStageCount+' 个阶段',capDeliverableCount+' 项交付物','已完成 '+cp.done+' / '+cp.total+' 项'].join(' · ')+'</span>'):'';
 return '<section class="archPlan-page archPlan-detail archPlan-tone--'+tone+'" id="archPlanPage">'
  +'<header class="archPlan-hero archPlan-detailHero">'
  +'<div class="archPlan-heroMain">'
  +'<a class="archPlan-back" href="#plan">'+archPlanIcon('back')+'<span>全部目标路线</span></a>'
  +'<p class="archPlan-kicker">目标路线 '+archPlanPad(idx+1)+' / '+archPlanPad(total)+'</p>'
  +'<h1>'+archPlanEsc(goal.title)+'</h1>'
  +'<p class="archPlan-heroShort">'+archPlanEsc(goal.short)+'</p>'
  +archPlanTags(goal.tags)
  +'<div class="archPlan-facts">'
  +'<div class="archPlan-fact"><span class="archPlan-factLabel">'+archPlanIcon('users')+'适合这样的你</span><p>'+archPlanEsc(goal.audience)+'</p></div>'
  +'<div class="archPlan-fact"><span class="archPlan-factLabel">'+archPlanIcon('target')+'走完能做到</span><p>'+archPlanEsc(goal.outcome)+'</p></div>'
  +'</div>'
  +'<p class="archPlan-hours">'+archPlanIcon('clock')+'<span>'+archPlanEsc(goal.hours)+'</span></p>'
  +'</div>'
  +'<aside class="archPlan-summary'+(allDone?' is-done':'')+'" aria-label="路线总进度">'
  +'<div class="archPlan-summaryHead"><span>路线总进度</span><span>'+doneStages+' / '+stages.length+' 阶段已完成</span></div>'
  +'<div class="archPlan-summaryPct"><b>'+p.pct+'</b><span>%</span></div>'
  +'<p class="archPlan-summaryMeta">'+p.done+' / '+p.total+' 项内容已完成</p>'
  +archPlanBar(p.pct,'路线「'+goal.title+'」完成进度')
  +'<a class="archPlan-btn archPlan-btn--primary archPlan-btn--wide" href="'+archPlanHref(next.href)+'">'+archPlanEsc(next.label)+archPlanIcon('arrow')+'</a>'
  +'<a class="archPlan-summaryCap" href="'+capHref+'"><span>对应作品</span><b>'+archPlanEsc(capTitle)+'</b>'+archPlanIcon('chev')+'</a>'
  +'</aside>'
  +'</header>'
  +'<div class="archPlan-stagesHead"><div><p class="archPlan-kicker">路线阶段</p><h2 id="archPlanStagesTitle">'+stages.length+' 个阶段，一步一个交付物</h2></div>'
  +'<div class="archPlan-filter" role="group" aria-label="筛选阶段"><button type="button" class="is-on" data-arch-plan-filter="all" aria-pressed="true" onclick="archPlanStageFilter(\'all\')">全部阶段</button><button type="button" data-arch-plan-filter="todo" aria-pressed="false" onclick="archPlanStageFilter(\'todo\')">只看未完成</button></div></div>'
  +'<div class="archPlan-stages" id="archPlanStages" aria-labelledby="archPlanStagesTitle">'+stageHtml+'</div>'
  +'<p class="archPlan-empty" id="archPlanFilterEmpty" hidden>所有阶段都已完成，去下面的 Capstone 收个尾吧。</p>'
  +'<section class="archPlan-finish archPlan-tone--'+tone+'" aria-labelledby="archPlanFinishTitle">'
  +'<div class="archPlan-finishMain"><p class="archPlan-kicker">终点 · CAPSTONE</p><h2 id="archPlanFinishTitle">把这条路线，收成一个能展示的作品。</h2>'
  +'<p class="archPlan-finishLead">完成《'+archPlanEsc(capTitle)+'》各阶段的交付物，把课程、实验、排错和验收记录收成一份可复盘的作品卡。</p>'
  +'<div class="archPlan-finishActions"><a class="archPlan-btn archPlan-btn--primary" href="'+capHref+'">打开 Capstone：'+archPlanEsc(capTitle)+archPlanIcon('arrow')+'</a><a class="archPlan-btn" href="#portfolio">查看学习档案</a></div></div>'
  +'<div class="archPlan-finishSide"><span class="archPlan-finishSideLabel">对应作品进度</span><div class="archPlan-finishSideRow"><b>'+((cp&&cp.pct)||0)+'%</b><span>'+((cp&&cp.total)?(cp.done+' / '+cp.total+' 项'):'进入作品主线查看')+'</span></div>'
  +archPlanBar((cp&&cp.pct)||0,'对应 Capstone 完成进度','archPlan-bar--side')
  +capSide
  +'</div>'
  +'</section>'
  +archPlanFootNav()
  +'</section>';
}

function archPlanPage(param){
 const raw=String(param==null?'':param).replace(/^\/+|\/+$/g,'');
 const id=raw?archGoal(raw):null;
 const html=id?archPlanDetail(id):archPlanIndex();
 if(typeof app!=='undefined'&&app)app.innerHTML=html;
 return html;
}

// 轻量交互：只看未完成 / 全部阶段（只切换当前页 DOM 的 hidden，不写 state）。
function archPlanStageFilter(mode){
 archPlanFilter=mode==='todo'?'todo':'all';
 if(typeof document==='undefined'||!document.getElementById)return;
 const root=document.getElementById('archPlanPage');
 if(!root||!root.querySelectorAll)return;
 let visible=0;
 root.querySelectorAll('[data-arch-plan-stage]').forEach(function(st){
  const hide=archPlanFilter==='todo'&&st.getAttribute('data-done')==='1';
  st.hidden=hide;
  if(!hide)visible++;
 });
 root.querySelectorAll('[data-arch-plan-filter]').forEach(function(btn){
  const on=btn.getAttribute('data-arch-plan-filter')===archPlanFilter;
  btn.setAttribute('aria-pressed',String(on));
  btn.classList.toggle('is-on',on);
 });
 const empty=document.getElementById('archPlanFilterEmpty');
 if(empty)empty.hidden=visible>0;
}
function archPlanScrollTo(id){
 if(typeof document==='undefined'||!document.getElementById)return;
 const el=document.getElementById(id);
 if(el&&typeof el.scrollIntoView==='function')el.scrollIntoView({behavior:'smooth',block:'start'});
}
