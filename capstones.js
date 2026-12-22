// #capstones — 全栈作品中心（只读渲染：不写 state、不调用 save()）。
// 作品阶段、进度与引用全部来自 architecture.js 的 archCapstones / archCapstoneView；
// 这里只做“作品主线 + 阶段检查 + 交付物 + 证据边界”的展示，不新增课程内容。
let archCapFilter='all';

const archCapIcons={
 check:'<path d="M4.5 12.5l4.6 4.6L19.5 6.8"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 chev:'<path d="M9 5l7 7-7 7"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 flag:'<path d="M6 21V4m0 1h11l-2.5 4L17 13H6"/>',
 users:'<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5c0-3 2.3-5 5.5-5s5.5 2 5.5 5M16 5.3a3.2 3.2 0 0 1 0 5.4M17.5 14.6c2 .6 3 2.2 3 4.9"/>',
 target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.3"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
 shield:'<path d="M12 3l7 2.6v5.7c0 4.3-2.9 7.6-7 9.7-4.1-2.1-7-5.4-7-9.7V5.6L12 3z"/><path d="M8.7 12l2.3 2.3 4.3-4.6"/>',
 warn:'<path d="M12 4l9 16H3L12 4z"/><path d="M12 10v4m0 2.6h.01"/>',
 map:'<path d="M3.5 6.5l5-2 7 2 5-2v13l-5 2-7-2-5 2z"/><path d="M8.5 4.5v13M15.5 6.5v13"/>',
 route:'<path d="M4 6.5h5l4 11h7M16 3.5l4 3-4 3"/>',
 archive:'<path d="M12 3l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
 flask:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/>',
 book:'<path d="M4 5.5h5.5A2.5 2.5 0 0 1 12 8v12a2.5 2.5 0 0 0-2.5-2.5H4zM20 5.5h-5.5A2.5 2.5 0 0 0 12 8v12a2.5 2.5 0 0 1 2.5-2.5H20z"/>',
 pcb:'<rect x="4" y="5" width="16" height="14" rx="2.5"/><path d="M8 9h3.5l2 2H18M8 15h4l2-2M16 9v2.5"/><circle cx="8" cy="9" r="1" fill="currentColor" stroke="none"/><circle cx="8" cy="15" r="1" fill="currentColor" stroke="none"/><circle cx="18" cy="11" r="1" fill="currentColor" stroke="none"/>',
 rover:'<rect x="4" y="8.5" width="16" height="7.5" rx="2.5"/><path d="M8 8.5V6M16 8.5V6M7 12.5h.01M12 12.5h.01M17 12.5h.01"/><circle cx="8" cy="18" r="2"/><circle cx="16" cy="18" r="2"/>',
 arm:'<path d="M3.5 20.5h6M6.5 20.5v-4"/><circle cx="6.5" cy="16.5" r="1.8"/><path d="M6.5 16.5l5.2-6.2"/><circle cx="11.7" cy="10.3" r="1.8"/><path d="M11.7 10.3l5.8 3.2"/><circle cx="17.5" cy="13.5" r="1.8"/><path d="M17.5 13.5l3.2-2.6m0 0h-2.7m2.7 0v2.7"/>'
};

function archCapEsc(v){
 return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]||c});
}
function archCapIcon(name){
 const p=archCapIcons[name]||'';
 if(!p)return '';
 return '<svg class="archCap-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+p+'</svg>';
}
function archCapHref(href){
 const h=String(href==null?'':href);
 if(/^(#|https?:\/\/)/i.test(h))return archCapEsc(h);
 return '#capstones';
}
function archCapTarget(href){return /^https?:\/\//i.test(String(href||''))?' target="_blank" rel="noopener noreferrer"':''}
function archCapPad(n){return String(n).padStart(2,'0')}
function archCapTone(id){return {'light-board':'hardware','rover-parking':'rover','arm-grasp':'arm'}[id]||'hardware'}
function archCapIconName(cap){return cap&&cap.id==='rover-parking'?'rover':cap&&cap.id==='arm-grasp'?'arm':'pcb'}
function archCapKind(cap){
 if(cap&&cap.track==='rover')return '移动机器人 · 场景主线';
 if(cap&&cap.track==='arm')return '机械臂 · 场景主线';
 return '硬件 · 全栈交付';
}
function archCapScene(cap){
 if(!cap||!cap.track)return '';
 try{if(typeof tracks!=='undefined'&&tracks&&tracks[cap.track]&&tracks[cap.track].title)return tracks[cap.track].title}catch(e){}
 if(cap.track==='arm')return '机械臂';
 if(cap.track==='rover')return '移动机器人';
 return '';
}
function archCapBar(pct,label,extra){
 const p=Math.max(0,Math.min(100,Math.round(Number(pct)||0)));
 return '<div class="archCap-bar'+(extra?' '+extra:'')+'" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+p+'" aria-label="'+archCapEsc(label||'完成进度')+'"><i style="width:'+p+'%"></i></div>';
}
function archCapTags(tags){
 const list=(tags||[]).filter(Boolean);
 if(!list.length)return '';
 return '<div class="archCap-tags">'+list.map(t=>'<span class="archCap-tag">'+archCapEsc(t)+'</span>').join('')+'</div>';
}
function archCapNext(cap){
 const items=(cap.steps||[]).reduce((all,s)=>all.concat(s.items||[]),[]);
 const next=items.find(it=>!it.done);
 if(next)return {href:next.href||'#capstones',label:(cap.progress&&cap.progress.done)?'继续下一步':'从第一项开始',item:next};
 return {href:'#portfolio',label:'去学习档案整理作品',item:null};
}
function archCapStageState(stage,isCurrent){
 const p=stage.progress||{done:0,total:0,pct:0};
 if(p.total>0&&p.done>=p.total)return {key:'done',label:'已完成'};
 if(p.done>0)return {key:'doing',label:'进行中'};
 if(isCurrent)return {key:'current',label:'从这里开始'};
 return {key:'todo',label:'待开始'};
}

function archCapItem(it){
 const done=!!it.done;
 return '<li><a class="archCap-item'+(done?' is-done':'')+'" href="'+archCapHref(it.href)+'"'+archCapTarget(it.href)+' title="'+archCapEsc(it.label||it.href)+(done?' · 已完成':'')+'">'
  +'<span class="archCap-check" aria-hidden="true">'+(done?archCapIcon('check'):'')+'</span>'
  +'<span class="archCap-itemMain"><span class="archCap-itemLabel">'+archCapEsc(it.label||it.href)+'</span><span class="archCap-itemTag">'+archCapEsc(it.tag||'内容')+'</span></span>'
  +'<span class="archCap-itemArrow" aria-hidden="true">'+archCapIcon('arrow')+'</span>'
  +(done?'<span class="archCap-sr">已完成</span>':'')
  +'</a></li>';
}
function archCapExtra(it){
 return '<a class="archCap-extra" href="'+archCapHref(it.href)+'"'+archCapTarget(it.href)+'>'
  +'<span class="archCap-extraTag">'+archCapEsc(it.tag||'延伸')+'</span><span>'+archCapEsc(it.label||it.href)+'</span>'+archCapIcon('chev')+'</a>';
}
function archCapMapCta(cap){
 const scene=archCapScene(cap);
 return '<div class="archCap-mapCta"><div class="archCap-mapCtaMain"><span class="archCap-mapCtaKicker">'+archCapIcon('map')+'场景验收</span><p>在场景页选择对应场景'+(scene?'「'+archCapEsc(scene)+'」':'')+'，完成本阶段并记录条件、读数与结论。</p></div><a class="archCap-btn archCap-btn--primary" href="#map">去应用场景验收'+archCapIcon('arrow')+'</a></div>';
}

function archCapStage(cap,stage,i,total,isCurrent){
 const p=stage.progress||{done:0,total:0,pct:0};
 const st=archCapStageState(stage,isCurrent);
 const items=stage.items||[],extras=stage.extras||[];
 const isTrack=!!cap.track;
 const cls='archCap-stage archCap-stage--'+st.key+(st.key==='done'?' is-done':'')+((st.key==='current'||st.key==='doing')?' is-current':'');
 const itemsHtml=items.length?'<div class="archCap-stageBlock"><span class="archCap-blockLabel">'+(isTrack?'场景验收':'对应课程与资源')+'</span><ul class="archCap-items">'+items.map(archCapItem).join('')+'</ul></div>':'';
 const extrasHtml=extras.length?'<div class="archCap-extras"><span class="archCap-extrasLabel">延伸资源</span><div class="archCap-extraLinks">'+extras.map(archCapExtra).join('')+'</div></div>':'';
 const mapCta=isTrack?archCapMapCta(cap):'';
 const deliverable=stage.deliverable?'<div class="archCap-deliverable"><span class="archCap-deliverableIcon" aria-hidden="true">'+archCapIcon('flag')+'</span><div><span class="archCap-deliverableLabel">阶段交付物</span><p>'+archCapEsc(stage.deliverable)+'</p></div></div>':'';
 return '<article class="'+cls+'" data-arch-cap-stage data-done="'+(st.key==='done'?'1':'0')+'">'
  +'<div class="archCap-stageRail" aria-hidden="true"><span class="archCap-stageNum">'+(st.key==='done'?archCapIcon('check'):archCapPad(i+1))+'</span></div>'
  +'<div class="archCap-stageBody">'
  +'<header class="archCap-stageHead"><div class="archCap-stageHeading"><p class="archCap-stageKicker">阶段 '+archCapPad(i+1)+' / '+archCapPad(total)+'</p><h3>'+archCapEsc(stage.title)+'</h3></div><span class="archCap-stageStatus archCap-stageStatus--'+st.key+'">'+st.label+'</span></header>'
  +'<div class="archCap-stageProgress">'+archCapBar(p.pct,'阶段 '+(i+1)+' 完成进度')+'<span class="archCap-stageCount">'+p.done+' / '+p.total+' 项已完成</span></div>'
  +'<p class="archCap-stageBrief">'+archCapEsc(stage.brief)+'</p>'
  +itemsHtml+extrasHtml+mapCta+deliverable
  +'</div></article>';
}

function archCapBoundary(cap){
 const rules=[
  ['自评记录','场景和清单里的“已完成”是你自己的学习记录，不是平台认证。'],
  ['仿真≠实测','网页模型、回放与外站仿真的结果，不能写成实物实测通过。'],
  ['安全边界','真实机械臂和硬件有风险；场景与仿真不等于安全认证或真机泛化保证。']
 ];
 const levels=['E0','E1','E2','E3'].map(id=>archEvidence(id)).filter(Boolean);
 const list=cap&&cap.boundaries&&cap.boundaries.length?'<ul class="archCap-boundaryList">'+cap.boundaries.map(b=>'<li>'+archCapIcon('warn')+'<span>'+archCapEsc(b)+'</span></li>').join('')+'</ul>':'';
 const legend=levels.length?'<details class="archCap-legend"><summary>证据等级 E0–E3 怎么看</summary><ul class="archCap-legendList">'+levels.map(e=>'<li><span class="archCap-evId">'+archCapEsc(e.id)+'</span><div><b>'+archCapEsc(e.name)+'</b><span>'+archCapEsc(e.short)+'</span><p>'+archCapEsc(e.desc)+'</p></div></li>').join('')+'</ul></details>':'';
 return '<section class="archCap-boundary'+(cap?'':' archCap-boundary--list')+'" aria-labelledby="archCapBoundaryTitle">'
  +'<div class="archCap-boundaryHead"><span class="archCap-boundaryIcon" aria-hidden="true">'+archCapIcon('shield')+'</span><div><p class="archCap-kicker">证据边界</p><h2 id="archCapBoundaryTitle">'+(cap?'交付前，先看清这些边界':'作品进度与证据，怎么理解')+'</h2></div></div>'
  +'<div class="archCap-rules">'+rules.map(function(r){return '<div class="archCap-rule"><b>'+r[0]+'</b><p>'+r[1]+'</p></div>'}).join('')+'</div>'
  +list+legend
  +'</section>';
}

function archCapQuick(links){
 return '<nav class="archCap-quick" aria-label="作品中心快捷入口">'+links.map(function(l){return '<a href="'+l[0]+'">'+archCapIcon(l[1])+'<span>'+l[2]+'</span></a>'}).join('')+'</nav>';
}
function archCapFootNav(withList){
 const links=[];
 if(withList)links.push(['#capstones','back','全部 Capstone']);
 links.push(['#plan','target','目标路线'],['#labs','flask','实践中心'],['#road','route','学习路线'],['#portfolio','archive','学习档案']);
 return '<nav class="archCap-footNav" aria-label="作品相关入口">'+links.map(function(l){return '<a href="'+l[0]+'">'+archCapIcon(l[1])+'<span>'+l[2]+'</span></a>'}).join('')+'</nav>';
}

function archCapCard(cap,i){
 const p=cap.progress||{done:0,total:0,pct:0};
 const steps=cap.steps||[],deliverables=cap.deliverables||[];
 const tone=archCapTone(cap.id);
 const allDone=p.total>0&&p.done>=p.total;
 const doneStages=steps.filter(s=>s.progress.total>0&&s.progress.done>=s.progress.total).length;
 const goal=typeof archGoal==='function'?archGoal(cap.goal):null;
 const goalTitle=goal&&goal.title?goal.title:cap.goal;
 return '<article class="archCap-card archCap-tone--'+tone+(allDone?' is-done':'')+'">'
  +'<div class="archCap-cardTop"><span class="archCap-cardIndex">'+archCapPad(i+1)+'</span><span class="archCap-cardKind">'+archCapKind(cap)+'</span><span class="archCap-cardIcon" aria-hidden="true">'+archCapIcon(archCapIconName(cap))+'</span></div>'
  +'<h3 class="archCap-cardTitle"><a href="#capstones/'+archCapEsc(cap.id)+'">'+archCapEsc(cap.title)+'</a></h3>'
  +'<p class="archCap-cardShort">'+archCapEsc(cap.short)+'</p>'
  +'<dl class="archCap-cardFacts"><div><dt>适合</dt><dd>'+archCapEsc(cap.audience)+'</dd></div><div><dt>产出</dt><dd>'+archCapEsc(cap.outcome)+'</dd></div></dl>'
  +archCapTags(cap.tags)
  +'<div class="archCap-cardProgress">'
  +'<div class="archCap-cardProgressHead"><span>作品进度</span><span>'+p.done+' / '+p.total+' 项</span></div>'
  +archCapBar(p.pct,'作品「'+cap.title+'」完成进度')
  +'<div class="archCap-cardMeta"><span>'+doneStages+' / '+steps.length+' 阶段已完成</span><span>'+deliverables.length+' 项交付物</span><span class="archCap-cardHours">'+archCapIcon('clock')+archCapEsc(cap.hours)+'</span></div>'
  +'</div>'
  +'<div class="archCap-cardActions"><a class="archCap-btn archCap-btn--primary" href="#capstones/'+archCapEsc(cap.id)+'">查看作品主线'+archCapIcon('arrow')+'</a><a class="archCap-cardRoute" href="#plan/'+archCapEsc(cap.goal)+'">关联路线：'+archCapEsc(goalTitle)+archCapIcon('chev')+'</a></div>'
  +'</article>';
}

function archCapIndex(){
 archCapFilter='all';
 const caps=archAllCapstoneViews();
 const totalStages=caps.reduce((n,c)=>n+(c.steps?c.steps.length:0),0);
 const totalDeliverables=caps.reduce((n,c)=>n+((c.deliverables||[]).length),0);
 return '<section class="archCap-page archCap-index" id="archCapPage">'
  +'<header class="archCap-hero">'
  +'<div class="archCap-heroTop"><p class="archCap-kicker">CAPSTONE · 作品主线</p>'+archCapQuick([['#plan','target','目标路线'],['#labs','flask','实践中心'],['#road','route','学习路线'],['#portfolio','archive','学习档案']])+'</div>'
  +'<div class="archCap-heroGrid">'
  +'<div class="archCap-heroMain">'
  +'<h1>全栈作品中心 <span class="archCap-h1en">Capstone</span></h1>'
  +'<p class="archCap-heroLead">用现有课程和实验完成一个可展示的作品，不新增课程内容。</p>'
  +'<p class="archCap-heroSub">三条作品主线把分散的课程、实验、排错和场景验收串成一条线：每个阶段都有要交的东西，做完能收成一份可以拿出手的作品卡。</p>'
  +'<div class="archCap-heroActions"><a class="archCap-btn archCap-btn--primary" href="#plan">先选一条目标路线'+archCapIcon('arrow')+'</a><a class="archCap-btn" href="#labs">去实践中心找实验</a></div>'
  +'</div>'
  +'<aside class="archCap-heroAside" aria-label="作品中心概览">'
  +'<div class="archCap-heroStat"><b>'+caps.length+'</b><span>条作品主线</span></div>'
  +'<div class="archCap-heroStat"><b>'+totalStages+'</b><span>个阶段</span></div>'
  +'<div class="archCap-heroStat"><b>'+totalDeliverables+'</b><span>项交付物</span></div>'
  +'<p class="archCap-heroAsideNote">全部引用站内已有课程、实验与排错，不复制、不新增课程内容；进度只读取你已有的学习记录。</p>'
  +'</aside>'
  +'</div>'
  +'</header>'
  +'<section class="archCap-section" aria-labelledby="archCapListTitle">'
  +'<div class="archCap-sectionHead"><div><p class="archCap-kicker">三条主线</p><h2 id="archCapListTitle">挑一个作品，从第一项开始</h2></div><p class="archCap-sectionNote">没有实物也能完成能完成的部分；场景验收是自评记录，仿真与回放不能写成实测。</p></div>'
  +'<div class="archCap-grid">'+caps.map(archCapCard).join('')+'</div>'
  +'</section>'
  +archCapBoundary(null)
  +'<div class="archCap-foot">'+archCapFootNav(false)+'</div>'
  +'</section>';
}

function archCapDetail(raw){
 archCapFilter='all';
 const cap=archCapstoneView(raw);
 const all=archCapstones||[];
 const idx=all.findIndex(c=>c.id===cap.id);
 const total=all.length||1;
 const tone=archCapTone(cap.id);
 const p=cap.progress||{done:0,total:0,pct:0};
 const steps=cap.steps||[];
 const deliverables=cap.deliverables||[];
 const doneStages=steps.filter(s=>s.progress.total>0&&s.progress.done>=s.progress.total).length;
 const allDone=p.total>0&&p.done>=p.total;
 const currentIndex=steps.findIndex(s=>s.progress.done<s.progress.total);
 const next=archCapNext(cap);
 const goal=typeof archGoal==='function'?archGoal(cap.goal):null;
 const goalTitle=goal&&goal.title?goal.title:cap.goal;
 const goalId=archCapEsc(cap.goal);
 const stageHtml=steps.map(function(s,i){return archCapStage(cap,s,i,steps.length,i===currentIndex)}).join('');
 const delivHtml=deliverables.map(function(d,i){return '<li><span class="archCap-delivNum">'+archCapPad(i+1)+'</span><span>'+archCapEsc(d)+'</span></li>'}).join('');
 return '<section class="archCap-page archCap-detail archCap-tone--'+tone+'" id="archCapPage">'
  +'<header class="archCap-hero archCap-detailHero">'
  +'<div class="archCap-heroTop"><a class="archCap-back" href="#capstones">'+archCapIcon('back')+'<span>全部 Capstone</span></a>'+archCapQuick([['#plan/'+goalId,'target','关联目标路线'],['#portfolio','archive','学习档案'],['#labs','flask','实践中心']])+'</div>'
  +'<div class="archCap-heroGrid">'
  +'<div class="archCap-heroMain">'
  +'<p class="archCap-kicker">CAPSTONE · 作品 '+archCapPad(idx+1)+' / '+archCapPad(total)+'</p>'
  +'<h1>'+archCapEsc(cap.title)+'</h1>'
  +'<p class="archCap-heroShort">'+archCapEsc(cap.short)+'</p>'
  +archCapTags(cap.tags)
  +'<div class="archCap-facts">'
  +'<div class="archCap-fact"><span class="archCap-factLabel">'+archCapIcon('users')+'适合这样的你</span><p>'+archCapEsc(cap.audience)+'</p></div>'
  +'<div class="archCap-fact"><span class="archCap-factLabel">'+archCapIcon('flag')+'做完能留下</span><p>'+archCapEsc(cap.outcome)+'</p></div>'
  +'</div>'
  +'<p class="archCap-hours">'+archCapIcon('clock')+'<span>'+archCapEsc(cap.hours)+'</span></p>'
  +'</div>'
  +'<aside class="archCap-summary'+(allDone?' is-done':'')+'" aria-label="作品总进度">'
  +'<div class="archCap-summaryHead"><span>作品总进度</span><span>'+doneStages+' / '+steps.length+' 阶段已完成</span></div>'
  +'<div class="archCap-summaryPct"><b>'+p.pct+'</b><span>%</span></div>'
  +'<p class="archCap-summaryMeta">'+p.done+' / '+p.total+' 项内容已完成 · '+deliverables.length+' 项交付物</p>'
  +archCapBar(p.pct,'作品「'+cap.title+'」完成进度')
  +'<a class="archCap-btn archCap-btn--primary archCap-btn--wide" href="'+archCapHref(next.href)+'">'+archCapEsc(next.label)+archCapIcon('arrow')+'</a>'
  +'<a class="archCap-summaryRoute" href="#plan/'+goalId+'"><span>关联目标路线</span><b>'+archCapEsc(goalTitle)+'</b>'+archCapIcon('chev')+'</a>'
  +'</aside>'
  +'</div>'
  +'</header>'
  +'<div class="archCap-stagesHead"><div><p class="archCap-kicker">阶段检查</p><h2 id="archCapStagesTitle">'+steps.length+' 个阶段，逐个交出东西</h2></div>'
  +'<div class="archCap-filter" role="group" aria-label="筛选阶段"><button type="button" class="is-on" data-arch-cap-filter="all" aria-pressed="true" onclick="archCapStageFilter(\'all\')">全部阶段</button><button type="button" data-arch-cap-filter="todo" aria-pressed="false" onclick="archCapStageFilter(\'todo\')">只看未完成</button></div></div>'
  +'<div class="archCap-stages" id="archCapStages" aria-labelledby="archCapStagesTitle">'+stageHtml+'</div>'
  +'<p class="archCap-empty" id="archCapFilterEmpty" hidden>所有阶段都已完成。去学习档案把作品卡整理出来吧。</p>'
  +'<div class="archCap-endGrid">'
  +'<section class="archCap-deliverables" aria-labelledby="archCapDelivTitle"><p class="archCap-kicker">最终交付物</p><h2 id="archCapDelivTitle">做完之后，手里应该有这些</h2><p class="archCap-deliverablesNote">这是作品的交付清单，不会自动打勾；用你的文件、记录和复盘逐项对照。</p><ol class="archCap-delivList">'+delivHtml+'</ol></section>'
  +archCapBoundary(cap)
  +'</div>'
  +'<section class="archCap-related" aria-labelledby="archCapRelatedTitle"><div class="archCap-relatedMain"><p class="archCap-kicker">关联目标路线</p><h2 id="archCapRelatedTitle">想先把基础补上？回到完整路线。</h2><p><b>'+archCapEsc(goalTitle)+'</b>'+(goal&&goal.short?' · '+archCapEsc(goal.short):'')+'</p><p class="archCap-relatedNote">'+(goal&&goal.hours?archCapEsc(goal.hours):'按自己的节奏推进，不排固定日程。')+'</p></div><div class="archCap-relatedActions"><a class="archCap-btn archCap-btn--primary" href="#plan/'+goalId+'">打开目标路线'+archCapIcon('arrow')+'</a><a class="archCap-btn" href="#portfolio">学习档案</a></div></section>'
  +'<div class="archCap-foot">'+archCapFootNav(true)+'</div>'
  +'</section>';
}

function archCapstonePage(param){
 const raw=String(param==null?'':param).replace(/^\/+|\/+$/g,'');
 const id=raw?archCapstone(raw):null;
 const html=id?archCapDetail(id):archCapIndex();
 if(typeof app!=='undefined'&&app)app.innerHTML=html;
 return html;
}

// 轻量交互：只看未完成 / 全部阶段（只切换当前页 DOM 的 hidden，不写 state）。
function archCapStageFilter(mode){
 archCapFilter=mode==='todo'?'todo':'all';
 if(typeof document==='undefined'||!document.getElementById)return;
 const root=document.getElementById('archCapPage');
 if(!root||!root.querySelectorAll)return;
 let visible=0;
 root.querySelectorAll('[data-arch-cap-stage]').forEach(function(st){
  const hide=archCapFilter==='todo'&&st.getAttribute('data-done')==='1';
  st.hidden=hide;
  if(!hide)visible++;
 });
 root.querySelectorAll('[data-arch-cap-filter]').forEach(function(btn){
  const on=btn.getAttribute('data-arch-cap-filter')===archCapFilter;
  btn.setAttribute('aria-pressed',String(on));
  btn.classList.toggle('is-on',on);
 });
 const empty=document.getElementById('archCapFilterEmpty');
 if(empty)empty.hidden=visible>0;
}
