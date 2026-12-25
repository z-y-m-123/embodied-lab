// #analog — 《数模电基础》独立课程引擎（总览 + 24 讲课时页 + 自测 / 进度）。
// 只读渲染：不创建 state.iaV1、不调用 save()；只有 archAnalogAnswer / archAnalogMarkDone
// 这类显式操作才写入 state.iaV1.analog 并调用 save()，每次操作只改 iaV1.analog。
// 课程数据来自 analog-a.js 的 analogCourseAnalog 与 analog-d.js 的 analogCourseDigital；
// 数据缺失或字段残缺时给出安全回退，不抛错、不输出 undefined / NaN / [object Object]。

const archAnalogIcons={
 arrow:'M5 12h14M13 6l6 6-6 6',
 back:'M19 12H5m6-6-6 6 6 6',
 chev:'M6 9l6 6 6-6',
 down:'M12 5v14m-6-6 6 6 6-6',
 clock:'M12 3a9 9 0 1 0 .1 0M12 7v5l3 2',
 check:'M4 12.5l5 5L20 6',
 retry:'M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4',
 target:'M12 3v3m0 12v3M3 12h3m12 0h3M12 6a6 6 0 1 0 .1 0M12 9.5a2.5 2.5 0 1 0 .1 0',
 book:'M12 6Q6 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',
 lab:'M9 3h6m-5 0v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10',
 chip:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
 pulse:'M2 12h5l3-8 4 16 3-8h5',
 eye:'M2 12Q12-4 22 12Q12 28 2 12M12 9a3 3 0 1 0 .1 0',
 info:'M12 3a9 9 0 1 0 .1 0M12 11v5m0-8v.1',
 spark:'M12 3l2.2 5.3L20 9l-4.2 3.7L17 19l-5-2.9L7 19l1.2-6.3L4 9l5.8-.7z',
 users:'M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 10a3 3 0 1 0 .1 0M22 19v-1a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
 route:'M6 20a2 2 0 1 0 .1 0M18 4a2 2 0 1 0 .1 0M8 20h6a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8h6',
 compass:'M12 3a9 9 0 1 0 .1 0M15.5 8.5l-2 5-5 2 2-5z',
 archive:'M4 8h16v12H4zM3 4h18v4H3zM9 12h6',
 flag:'M5 21V4m0 0h12l-2.5 4L17 12H5'
};

function archAnalogIcon(name){
 const p=archAnalogIcons[name]||'';
 if(!p)return '';
 return '<svg class="archAnalog-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="'+p+'"/></svg>';
}

// ---------- 基础工具：转义 / 行内格式 / 参数 ----------
function archAnalogEsc(v){
 return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]||c});
}
function archAnalogText(v){
 if(v==null)return '';
 if(typeof v==='string')return v;
 if(typeof v==='number'&&isFinite(v))return String(v);
 return '';
}
function archAnalogClean(v){return archAnalogText(v).replace(/\s+/g,' ').trim()}
function archAnalogPad(n){return String(n).padStart(2,'0')}
function archAnalogSlug(v){
 const s=archAnalogText(v).trim().toLowerCase().replace(/[^a-z0-9_-]+/g,'-').replace(/^-+|-+$/g,'');
 return s.slice(0,40);
}
function archAnalogId(v){
 if(typeof v==='string')return v.trim();
 if(typeof v==='number'&&isFinite(v))return String(v);
 return '';
}
function archAnalogInt(v){
 if(v==null||v===''||typeof v==='boolean')return NaN;
 const n=Number(v);
 return isFinite(n)&&Math.floor(n)===n?n:NaN;
}
function archAnalogJsArg(v){return archAnalogEsc(JSON.stringify(String(v)))}

// 先转义 HTML，再转换 **加粗** 与 `code`；代码段先换成占位符，避免其中的星号被误当成加粗。
function archAnalogRich(v){
 let s=archAnalogText(v);
 if(!s)return '';
 s=archAnalogEsc(s).replace(/\u0000/g,'');
 if(s.indexOf('`')<0&&s.indexOf('**')<0)return s;
 const codes=[];
 s=s.replace(/`([^`\n]+)`/g,function(m,code){
  codes.push('<code class="archAnalog-code">'+code+'</code>');
  return '\u0000'+(codes.length-1)+'\u0000';
 });
 s=s.replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>');
 s=s.replace(/\u0000(\d+)\u0000/g,function(m,i){return codes[Number(i)]||''});
 return s;
}

// ---------- 链接安全：只允许站内 hash 与 http(s) 外链 ----------
function archAnalogHref(href,fallback){
 const raw=archAnalogText(href).trim();
 if(raw.charAt(0)==='#')return raw;
 if(/^https?:\/\//i.test(raw))return raw;
 return fallback||'#analog';
}
function archAnalogIsExt(href){return /^https?:\/\//i.test(archAnalogText(href).trim())}
function archAnalogExtAttrs(href){return archAnalogIsExt(href)?' target="_blank" rel="noopener noreferrer"':''}
function archAnalogExtTag(href){return archAnalogIsExt(href)?'<span class="archAnalog-extTag" aria-label="外站链接">外站</span>':''}

// ---------- 课程数据：读取、归一化与安全回退 ----------
const archAnalogPartDefs=[
 {
  key:'analog',label:'Part A',letter:'A',
  fallbackKicker:'PART A · 模拟电子',fallbackTitle:'模拟电子',
  fallbackBlurb:'从电压、电流和分压开始，走到二极管、晶体管、运放、采样与 ADC：理解硬件里连续变化的信号怎么产生、调理、驱动和测量。'
 },
 {
  key:'digital',label:'Part B',letter:'B',
  fallbackKicker:'PART B · 数字电子',fallbackTitle:'数字电子',
  fallbackBlurb:'从 0/1、门电路和触发器开始，走到状态机、总线与测量：理解数字系统怎么表示、运算、存储、传输和调试。'
 }
];

function archAnalogRawPart(key){
 try{
  if(key==='analog'&&typeof analogCourseAnalog!=='undefined'&&analogCourseAnalog&&typeof analogCourseAnalog==='object'&&!Array.isArray(analogCourseAnalog))return analogCourseAnalog;
  if(key==='digital'&&typeof analogCourseDigital!=='undefined'&&analogCourseDigital&&typeof analogCourseDigital==='object'&&!Array.isArray(analogCourseDigital))return analogCourseDigital;
 }catch(e){}
 return null;
}

function archAnalogNormSections(rawSections){
 const out=[];
 const list=Array.isArray(rawSections)?rawSections:[];
 list.forEach(function(sec){
  if(!sec||typeof sec!=='object'||Array.isArray(sec))return;
  const h=archAnalogText(sec.h);
  const pRaw=Array.isArray(sec.p)?sec.p:(sec.p!=null?[sec.p]:[]);
  const p=pRaw.map(archAnalogText).filter(function(t){return t.trim()!==''});
  const bullets=(Array.isArray(sec.bullets)?sec.bullets:[]).map(archAnalogText).filter(function(t){return t.trim()!==''});
  let formula=null;
  if(sec.formula&&typeof sec.formula==='object'&&!Array.isArray(sec.formula)){
   const f={label:archAnalogText(sec.formula.label),expr:archAnalogText(sec.formula.expr),note:archAnalogText(sec.formula.note)};
   if(f.label.trim()||f.expr.trim()||f.note.trim())formula=f;
  }
  let figure=null;
  if(sec.figure&&typeof sec.figure==='object'&&!Array.isArray(sec.figure)){
   const f={title:archAnalogText(sec.figure.title),ascii:archAnalogText(sec.figure.ascii).replace(/\r\n?/g,'\n'),caption:archAnalogText(sec.figure.caption)};
   if(f.title.trim()||f.ascii.trim()||f.caption.trim())figure=f;
  }
  if(!h.trim()&&!p.length&&!bullets.length&&!formula&&!figure)return;
  out.push({h:h,p:p,bullets:bullets,formula:formula,figure:figure});
 });
 return out;
}

function archAnalogNormLesson(raw,id){
 const quiz=[];
 (Array.isArray(raw.quiz)?raw.quiz:[]).forEach(function(q){
  if(!q||typeof q!=='object'||Array.isArray(q))return;
  const qt=archAnalogText(q.q);
  if(!qt.trim())return;
  const options=(Array.isArray(q.options)?q.options:[]).map(archAnalogText).filter(function(o){return o.trim()!==''});
  let ans=-1;
  if(q.answer!=null&&q.answer!==''&&typeof q.answer!=='boolean'){
   const n=Number(q.answer);
   if(isFinite(n)&&Math.floor(n)===n&&n>=0&&n<options.length)ans=n;
  }
  quiz.push({q:qt,options:options,answer:ans,why:archAnalogText(q.why)});
 });
 const goals=(Array.isArray(raw.goals)?raw.goals:[]).map(archAnalogText).filter(function(t){return t.trim()!==''});
 const keyPoints=(Array.isArray(raw.keyPoints)?raw.keyPoints:[]).map(archAnalogText).filter(function(t){return t.trim()!==''});
 let practice=null;
 if(raw.practice&&typeof raw.practice==='object'&&!Array.isArray(raw.practice)){
  const p={title:archAnalogText(raw.practice.title),text:archAnalogText(raw.practice.text),links:[]};
  (Array.isArray(raw.practice.links)?raw.practice.links:[]).forEach(function(l){
   if(!l||typeof l!=='object'||Array.isArray(l))return;
   const href=archAnalogText(l.href).trim(),label=archAnalogText(l.label).trim();
   if(href&&label)p.links.push({href:href,label:label});
  });
  if(p.title.trim()||p.text.trim()||p.links.length)practice=p;
 }
 const related=[];
 (Array.isArray(raw.related)?raw.related:[]).forEach(function(l){
  if(!l||typeof l!=='object'||Array.isArray(l))return;
  const href=archAnalogText(l.href).trim(),label=archAnalogText(l.label).trim();
  if(href&&label)related.push({href:href,label:label});
 });
 const minutes=Number(raw.minutes);
 return {
  id:id,
  title:archAnalogClean(raw.title),
  subtitle:archAnalogClean(raw.subtitle),
  minutes:(isFinite(minutes)&&minutes>0)?Math.round(minutes):null,
  level:archAnalogClean(raw.level),
  goals:goals,
  sections:archAnalogNormSections(raw.sections),
  keyPoints:keyPoints,
  quiz:quiz,
  practice:practice,
  related:related
 };
}

function archAnalogModel(){
 const parts=[],lessons=[],byId=Object.create(null);
 let chapterCount=0,minutes=0;
 archAnalogPartDefs.forEach(function(def){
  const raw=archAnalogRawPart(def.key);
  const part={key:def.key,label:def.label,letter:def.letter,kicker:def.fallbackKicker,title:def.fallbackTitle,blurb:def.fallbackBlurb,chapters:[],hasData:!!raw};
  if(raw){
   const rk=archAnalogClean(raw.kicker);if(rk)part.kicker=rk;
   const rt=archAnalogClean(raw.title);if(rt)part.title=rt;
   const rb=archAnalogClean(raw.blurb);if(rb)part.blurb=rb;
   (Array.isArray(raw.chapters)?raw.chapters:[]).forEach(function(ch,ci){
    if(!ch||typeof ch!=='object'||Array.isArray(ch))return;
    chapterCount++;
    const chapter={
     id:archAnalogSlug(ch.id)||(def.key+'-ch'+(ci+1)),
     rawId:archAnalogClean(ch.id),
     pos:ci+1,
     title:archAnalogClean(ch.title)||('第 '+(ci+1)+' 章'),
     blurb:archAnalogClean(ch.blurb),
     lessons:[]
    };
    (Array.isArray(ch.lessons)?ch.lessons:[]).forEach(function(ls){
     if(!ls||typeof ls!=='object'||Array.isArray(ls))return;
     const id=archAnalogId(ls.id);
     if(!id||byId[id])return;
     const lesson=archAnalogNormLesson(ls,id);
     lesson.partKey=part.key;
     lesson.partLabel=part.label;
     lesson.partLetter=part.letter;
     lesson.partTitle=part.title;
     lesson.partKicker=part.kicker;
     lesson.partIndex=parts.length;
     lesson.chapterId=chapter.id;
     lesson.chapterTitle=chapter.title;
     lesson.chapterPos=chapter.pos;
     lesson.chapterCount=0;
     lesson.partLessonTotal=0;
     lesson.indexInPart=0;
     lesson.indexInChapter=chapter.lessons.length+1;
     lesson.globalIndex=0;
     lesson.globalTotal=0;
     chapter.lessons.push(lesson);
     byId[id]=lesson;
     lessons.push(lesson);
    });
    part.chapters.push(chapter);
   });
  }
  parts.push(part);
 });
 const partCounts={};
 lessons.forEach(function(ls,i){
  ls.globalIndex=i+1;
  ls.order=i+1;
  partCounts[ls.partKey]=(partCounts[ls.partKey]||0)+1;
  ls.indexInPart=partCounts[ls.partKey];
 });
 lessons.forEach(function(ls){
  ls.globalTotal=lessons.length;
  ls.partLessonTotal=partCounts[ls.partKey]||1;
  if(!ls.title)ls.title='第 '+ls.globalIndex+' 讲';
  const m=Number(ls.minutes);
  if(isFinite(m)&&m>0)minutes+=m;
 });
 parts.forEach(function(part){
  part.chapters.forEach(function(ch){
   ch.lessons.forEach(function(ls){ls.chapterCount=ch.lessons.length});
  });
 });
 return {parts:parts,lessons:lessons,byId:byId,total:lessons.length,chapterCount:chapterCount,minutes:minutes};
}

// ---------- 只读进度 ----------
function archAnalogReadState(){
 const empty={done:{},quiz:{}};
 try{
  if(typeof state==='undefined'||!state||typeof state!=='object')return empty;
  const ia=state.iaV1;
  if(!ia||typeof ia!=='object'||Array.isArray(ia))return empty;
  const a=ia.analog;
  if(!a||typeof a!=='object'||Array.isArray(a))return empty;
  const done=(a.done&&typeof a.done==='object'&&!Array.isArray(a.done))?a.done:{};
  const quiz=(a.quiz&&typeof a.quiz==='object'&&!Array.isArray(a.quiz))?a.quiz:{};
  return {done:done,quiz:quiz};
 }catch(e){return empty}
}

function archAnalogChoices(st,id){
 try{
  const arr=st&&st.quiz?st.quiz[id]:null;
  return Array.isArray(arr)?arr:[];
 }catch(e){return []}
}
function archAnalogQuizCorrectCount(lesson,choices){
 if(!Array.isArray(choices))return 0;
 let n=0;
 lesson.quiz.forEach(function(q,i){if(q.answer>=0&&choices[i]===q.answer)n++});
 return n;
}
function archAnalogQuizPassed(lesson,quizState){
 if(!lesson.quiz.length)return false;
 const arr=quizState&&Array.isArray(quizState[lesson.id])?quizState[lesson.id]:null;
 if(!arr)return false;
 for(let i=0;i<lesson.quiz.length;i++){
  const q=lesson.quiz[i];
  if(q.answer<0||arr[i]!==q.answer)return false;
 }
 return true;
}
function archAnalogLessonView(lesson,st){
 const passed=archAnalogQuizPassed(lesson,st.quiz);
 const marked=!!(st.done&&st.done[lesson.id]);
 const done=marked||passed;
 return {passed:passed,marked:marked,done:done,status:passed?'pass':(done?'done':'todo')};
}
function archAnalogStatusLabel(status){return status==='pass'?'自测通过':(status==='done'?'已学':'未开始')}
function archAnalogStatusPill(status,extra,id){
 return '<span class="archAnalog-status archAnalog-status--'+status+(extra?' '+extra:'')+'"'+(id?' id="'+archAnalogEsc(id)+'"':'')+' data-archanalog-status="'+status+'">'+archAnalogStatusLabel(status)+'</span>';
}
function archAnalogProgress(model,st){
 const total=model.total||24;
 let done=0,passed=0;
 model.lessons.forEach(function(ls){
  const v=archAnalogLessonView(ls,st);
  if(v.done)done++;
  if(v.passed)passed++;
 });
 let next=null,allDone=false;
 if(model.lessons.length){
  if(done>=model.lessons.length){allDone=true;next=model.lessons[0]}
  else{for(let i=0;i<model.lessons.length;i++){if(!archAnalogLessonView(model.lessons[i],st).done){next=model.lessons[i];break}}}
 }
 return {total:total,done:done,passed:passed,next:next,allDone:allDone,pct:total?Math.round(done/total*100):0};
}
function archAnalogPartStats(partKey,model,st){
 let done=0,passed=0,total=0;
 model.lessons.forEach(function(ls){
  if(ls.partKey!==partKey)return;
  total++;
  const v=archAnalogLessonView(ls,st);
  if(v.done)done++;
  if(v.passed)passed++;
 });
 return {done:done,passed:passed,total:total,pct:total?Math.round(done/total*100):0};
}
function archAnalogDuration(mins){
 let m=Number(mins);
 if(!isFinite(m)||m<=0)m=480;
 m=Math.round(m);
 const h=Math.floor(m/60),r=m%60;
 if(h<=0)return '约 '+m+' 分钟';
 if(r<10)return '约 '+h+' 小时';
 return '约 '+h+' 小时 '+r+' 分钟';
}

// ---------- 共享片段 ----------
function archAnalogBar(pct,label,extra){
 const p=Math.max(0,Math.min(100,Math.round(Number(pct)||0)));
 return '<div class="archAnalog-bar'+(extra?' '+extra:'')+'" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+p+'" aria-label="'+archAnalogEsc(label||'完成进度')+'"><i style="width:'+p+'%"></i></div>';
}
function archAnalogLinkChip(link){
 const raw=link&&typeof link==='object'?link:{};
 const href=archAnalogHref(raw.href,'#analog');
 const label=archAnalogClean(raw.label)||'打开入口';
 const ext=archAnalogIsExt(raw.href);
 return '<a class="archAnalog-chipLink'+(ext?' archAnalog-is-ext':'')+'" href="'+archAnalogEsc(href)+'"'+archAnalogExtAttrs(raw.href)+'>'
  +'<span class="archAnalog-chipLinkLabel">'+archAnalogRich(label)+'</span>'
  +archAnalogExtTag(raw.href)
  +'<span class="archAnalog-linkArrow" aria-hidden="true">'+archAnalogIcon('arrow')+'</span>'
  +'</a>';
}
function archAnalogRelatedLink(link,i){
 const raw=link&&typeof link==='object'?link:{};
 const href=archAnalogHref(raw.href,'#analog');
 const label=archAnalogClean(raw.label)||'站内入口';
 const ext=archAnalogIsExt(raw.href);
 return '<a class="archAnalog-relatedLink'+(ext?' archAnalog-is-ext':'')+'" href="'+archAnalogEsc(href)+'"'+archAnalogExtAttrs(raw.href)+'>'
  +'<span class="archAnalog-relatedNum" aria-hidden="true">'+archAnalogPad(i+1)+'</span>'
  +'<span class="archAnalog-relatedLabel">'+archAnalogRich(label)+'</span>'
  +archAnalogExtTag(raw.href)
  +'<span class="archAnalog-relatedGo" aria-hidden="true">'+archAnalogIcon('arrow')+'</span>'
  +'</a>';
}

// ---------- 课程总览 ----------
const archAnalogOutcomes=[
 '会算：分压、限流、RC 时间常数与截止频率、运放增益、ADC 分辨率、PWM 占空比与等效电压等关键量。',
 '会读：常见电路图、二极管与晶体管开关、运放电路、逻辑门与触发器、UART / SPI / I²C 时序图。',
 '会判断：ADC 采样与混叠、驱动与续流、电平兼容、上拉 / 开漏、跨时钟域等问题的量级与边界。',
 '会排查：先预测、再测量，分清仿真、理想模型与实物实测；知道哪些结论“够用”，哪些必须查数据手册。'
];
const archAnalogAudience=[
 '零基础或非科班，准备做硬件、嵌入式、机器人的学习者。',
 '正在学主课程、STM32 或电子实操，想补上“为什么”的人。',
 '学过一遍但公式记不牢，想把电路和时序串起来的人。'
];
const archAnalogPrereq=[
 '会四则运算、百分比和简单代数就够了；不要求微积分、复数与半导体物理。',
 '遇到公式只要求会代入、会估数量级，不要求从头推导。',
 '需要补直觉时，先回看零基础预备课里的单位、欧姆定律、LED、分压、RC 与按键消抖。'
];
const archAnalogBoundary=[
 '不是本科教材的替代，不推导器件物理，也不做完整的电路设计与签核。',
 '给的是常见范围、典型模型和判断方法；具体芯片与电路以数据手册和实测为准。',
 '网页仿真、外站仿真和理想模型都不等于实物实测。学到“能算、能读、能判断、知道去哪查”就达到目标。'
];
const archAnalogHowSteps=[
 ['先读问题和目标','每讲只围绕一个核心问题。先看“学完能做到”，知道这一讲要带走的 2–3 件事，再往下读。'],
 ['公式先代入，再理解','遇到公式，先挑一组站内常见数值（3.3 V、10 kΩ、1 kΩ……）自己算一遍，再对照正文和公式。不要求推导，要求会用、会估数量级。'],
 ['自测：答错重试，答对看解析','每讲 2–3 道选择题，选中立刻有反馈；答错可以重选，答对后显示解析并自动记为完成。也可以手动标记完成。'],
 ['动手观察，写下一句证据','按每讲 practice 到站内实验或外站仿真里试一次：先写下预测，再记录观察，并分清“仿真 / 理想模型”与“实物实测”。']
];
const archAnalogSiteEntries=[
 {href:'#start',icon:'book',kicker:'预备课',title:'零基础预备课',desc:'单位、欧姆定律、LED、分压、RC、按键消抖……先补直觉，再来上课。',cta:'去预备课'},
 {href:'#unit/3-1',icon:'target',kicker:'主课程 · 第 3 章',title:'主课程第 3 章：电路与模拟前端',desc:'电压 / 电流 / 供电预算、逻辑电平、模拟前端与 ADC、分压、示波器、分流电阻。',cta:'从 3-1 开始'},
 {href:'#electronics',icon:'lab',kicker:'电子实操',title:'电子实操：先仿真，再动手',desc:'分压、电源、示波器、PWM、ADC、I²C、SPI、UART 等实验都在这里。',cta:'去电子实操'},
 {href:'#stm32',icon:'chip',kicker:'STM32 实验',title:'STM32 实验：在真实芯片上对应',desc:'供电轨、寄存器、传感器、定时器 / PWM、DMA 与协议，把数模电落到代码里。',cta:'去 STM32 实验'},
 {href:'#labs',icon:'compass',kicker:'实践中心',title:'实践中心：按证据等级找实验',desc:'实验索引、验收契约与外站仿真任务；分清仿真、理想模型与实物实测。',cta:'去实践中心'},
 {href:'#plan',icon:'route',kicker:'目标路线',title:'目标路线：知道先学哪一讲',desc:'把数模电放回机器人、嵌入式、硬件等目标路线里，按需要补。',cta:'选一条目标路线'}
];

function archAnalogSiteCard(item){
 return '<a class="archAnalog-siteCard" href="'+archAnalogEsc(archAnalogHref(item.href,'#analog'))+'">'
  +'<span class="archAnalog-siteIcon" aria-hidden="true">'+archAnalogIcon(item.icon)+'</span>'
  +'<span class="archAnalog-siteKicker">'+archAnalogEsc(item.kicker)+'</span>'
  +'<span class="archAnalog-siteTitle">'+archAnalogEsc(item.title)+'</span>'
  +'<span class="archAnalog-siteDesc">'+archAnalogEsc(item.desc)+'</span>'
  +'<span class="archAnalog-siteGo">'+archAnalogEsc(item.cta||'进入')+'<span aria-hidden="true"> →</span></span>'
  +'</a>';
}

function archAnalogChapterHtml(part,ch,model,st){
 const anchor='archAnalog-chapter-'+part.key+'-'+(archAnalogSlug(ch.id)||('ch'+ch.pos));
 const lessonHtml=ch.lessons.map(function(ls){
  const v=archAnalogLessonView(ls,st);
  const meta=[];
  if(ls.minutes)meta.push('约 '+ls.minutes+' 分钟');
  if(ls.level)meta.push(archAnalogEsc(ls.level));
  return '<li class="archAnalog-lessonItem">'
   +'<a class="archAnalog-lessonLink archAnalog-is-'+v.status+'" href="#analog/'+encodeURIComponent(ls.id)+'" data-archanalog-lesson-link="'+archAnalogEsc(ls.id)+'">'
   +'<span class="archAnalog-lessonNum" aria-hidden="true">'+archAnalogPad(ls.indexInPart)+'</span>'
   +'<span class="archAnalog-lessonMain">'
   +'<span class="archAnalog-lessonTitle">'+archAnalogRich(ls.title)+'</span>'
   +(meta.length?'<span class="archAnalog-lessonMeta">'+meta.join(' · ')+'</span>':'')
   +'</span>'
   +'<span class="archAnalog-status archAnalog-status--'+v.status+'">'+archAnalogStatusLabel(v.status)+'</span>'
   +'<span class="archAnalog-lessonArrow" aria-hidden="true">'+archAnalogIcon('arrow')+'</span>'
   +'</a></li>';
 }).join('');
 return '<article class="archAnalog-chapter" id="'+archAnalogEsc(anchor)+'" data-archanalog-chapter="'+archAnalogEsc(ch.rawId||ch.id)+'">'
  +'<div class="archAnalog-chapterTop"><span class="archAnalog-chapterNum">第 '+ch.pos+' 章</span><span class="archAnalog-chapterCount">'+ch.lessons.length+' 讲</span></div>'
  +'<h4 class="archAnalog-chapterTitle">'+archAnalogRich(ch.title)+'</h4>'
  +(ch.blurb?'<p class="archAnalog-chapterBlurb">'+archAnalogRich(ch.blurb)+'</p>':'')
  +(lessonHtml?'<ol class="archAnalog-lessonList">'+lessonHtml+'</ol>':'<p class="archAnalog-emptySmall">本章课时尚未就绪。</p>')
  +'</article>';
}

function archAnalogPartHtml(part,model,st){
 const stats=archAnalogPartStats(part.key,model,st);
 const chHtml=part.chapters.map(function(ch){return archAnalogChapterHtml(part,ch,model,st)}).join('');
 return '<section class="archAnalog-part archAnalog-tone--'+part.key+'" data-archanalog-part="'+part.key+'" aria-labelledby="archAnalog-part-'+part.key+'-title">'
  +'<div class="archAnalog-partHead">'
  +'<span class="archAnalog-partLetter" aria-hidden="true">'+archAnalogEsc(part.letter)+'</span>'
  +'<div class="archAnalog-partMain">'
  +'<p class="archAnalog-kicker">'+archAnalogEsc(part.kicker)+'</p>'
  +'<h3 id="archAnalog-part-'+part.key+'-title">'+archAnalogEsc(part.title)+(part.chapters.length?'<span class="archAnalog-partCount">'+part.chapters.length+' 章 · '+stats.total+' 讲</span>':'')+'</h3>'
  +'<p class="archAnalog-partBlurb">'+archAnalogRich(part.blurb)+'</p>'
  +'</div>'
  +(stats.total?'<div class="archAnalog-partProgress" aria-label="'+archAnalogEsc(part.title+'学习进度')+'"><p><span>已学 '+stats.done+' / '+stats.total+'</span><span>自测通过 '+stats.passed+' / '+stats.total+'</span></p>'+archAnalogBar(stats.pct,part.title+'已学进度','archAnalog-bar--tone')+'</div>':'')
  +'</div>'
  +(chHtml?'<div class="archAnalog-chapters">'+chHtml+'</div>':'<p class="archAnalog-empty archAnalog-empty--part">这一部分的内容尚未就绪，稍后刷新再看。</p>')
  +'</section>';
}

function archAnalogOverviewHtml(model){
 const st=archAnalogReadState();
 const prog=archAnalogProgress(model,st);
 const total=prog.total;
 const nLessons=model.total||24;
 const nParts=model.parts.length||2;
 const nChapters=model.chapterCount||12;
 const duration=archAnalogDuration(model.minutes);
 const next=prog.next;
 const nextHref=next?('#analog/'+encodeURIComponent(next.id)):'#analog';
 let nextNote;
 if(!next)nextNote='课程内容尚未载入；请确认 analog-a.js 与 analog-d.js 已随页面加载后刷新。';
 else if(prog.allDone)nextNote='全部 '+nLessons+' 讲已学完，可以回看第一讲：'+archAnalogRich(next.title)+'。';
 else nextNote='下一讲 · '+archAnalogEsc(next.partLabel)+' 第 '+next.indexInPart+' 讲 / 共 '+next.partLessonTotal+' 讲：'+archAnalogRich(next.title);
 const continueLabel=prog.allDone?'继续学习 · 回看第一讲':'继续学习';
 const h=[];
 h.push('<section class="archAnalog-page archAnalog-overview" id="archAnalogPage" data-archanalog-view="overview" data-archanalog-root>');
 // Hero
 h.push('<header class="archAnalog-hero">');
 h.push('<div class="archAnalog-heroMain">');
 h.push('<a class="archAnalog-back" href="#courses">'+archAnalogIcon('back')+'<span>返回课程中心</span></a>');
 h.push('<p class="archAnalog-kicker">独立课程 · ANALOG &amp; DIGITAL BASICS</p>');
 h.push('<h1>数模电基础</h1>');
 h.push('<p class="archAnalog-heroSub">从一盏 LED、一个分压器开始，把模拟与数字电路学到“够用、能判断”。</p>');
 h.push('<p class="archAnalog-heroLead">写给零基础或非科班学习者的应用向数模电课：不推微积分、复数和半导体物理，先建立电路直觉，再会算关键量、读懂常见电路与时序，最后把这些知识用到站内的 ADC、PWM、驱动、通信和测量里。</p>');
 h.push('<div class="archAnalog-heroActions">');
 h.push('<a class="archAnalog-btn archAnalog-btn--primary" id="archAnalog-continue" href="'+archAnalogEsc(nextHref)+'">'+archAnalogEsc(continueLabel)+archAnalogIcon('arrow')+'</a>');
 h.push('<button type="button" class="archAnalog-btn" onclick="archAnalogJump(\'archAnalog-curriculum\')">查看课程结构'+archAnalogIcon('chev')+'</button>');
 h.push('<a class="archAnalog-btn archAnalog-btn--ghost" href="#plan">按目标路线学</a>');
 h.push('</div>');
 h.push('<p class="archAnalog-nextNote" id="archAnalog-nextLesson">'+nextNote+'</p>');
 h.push('<div class="archAnalog-heroLinks">');
 h.push('<button type="button" class="archAnalog-textLink" onclick="archAnalogJump(\'archAnalog-how\')">'+archAnalogIcon('spark')+'<span>怎么学这门课</span></button>');
 h.push('<a class="archAnalog-textLink" href="#start">'+archAnalogIcon('book')+'<span>先补零基础预备课</span></a>');
 h.push('<a class="archAnalog-textLink" href="#portfolio">'+archAnalogIcon('archive')+'<span>学习档案</span></a>');
 h.push('</div>');
 h.push('</div>');
 h.push('<aside class="archAnalog-progressCard" aria-label="课程学习进度">');
 h.push('<div class="archAnalog-progressCardHead"><span>'+archAnalogIcon('pulse')+'学习进度</span><span>本机记录</span></div>');
 h.push('<div class="archAnalog-progressPct" aria-hidden="true"><b>'+prog.pct+'</b><span>%</span></div>');
 h.push('<p class="archAnalog-progressMeta">已学 '+prog.done+' / '+total+' 讲 · 自测通过 '+prog.passed+' / '+total+' 讲</p>');
 h.push(archAnalogBar(prog.pct,'《数模电基础》已学进度'));
 h.push('<div class="archAnalog-progressLegend"><span><i class="archAnalog-legendDot archAnalog-is-todo"></i>未开始</span><span><i class="archAnalog-legendDot archAnalog-is-done"></i>已学</span><span><i class="archAnalog-legendDot archAnalog-is-pass"></i>自测通过</span></div>');
 h.push('<p class="archAnalog-progressHint">自测全部答对会自动记为已完成；也可以手动标记。进度保存在当前浏览器，随时可以回来继续。</p>');
 h.push('<a class="archAnalog-btn archAnalog-btn--primary archAnalog-btn--wide" href="'+archAnalogEsc(nextHref)+'" data-archanalog-continue="1">'+archAnalogEsc(prog.allDone?'回看第一讲':'继续学习')+archAnalogIcon('arrow')+'</a>');
 h.push('</aside>');
 h.push('</header>');
 // Facts
 h.push('<ul class="archAnalog-facts" aria-label="课程概览">');
 h.push('<li><span class="archAnalog-factLabel">课程规模</span><b>'+nLessons+' 讲 · '+nParts+' 部分 · '+nChapters+' 章</b></li>');
 h.push('<li><span class="archAnalog-factLabel">预计时长</span><b>'+archAnalogEsc(duration)+'</b><small>每讲 15–25 分钟，按自己的节奏</small></li>');
 h.push('<li><span class="archAnalog-factLabel">自测</span><b>每讲 2–3 题</b><small>答错可重试，答对看解析</small></li>');
 h.push('<li><span class="archAnalog-factLabel">先修</span><b>零基础可读</b><small>会四则运算与简单代数即可</small></li>');
 h.push('</ul>');
 // About
 h.push('<section class="archAnalog-section" aria-labelledby="archAnalog-aboutTitle">');
 h.push('<div class="archAnalog-sectionHead"><div><p class="archAnalog-kicker">定位与边界</p><h2 id="archAnalog-aboutTitle">先搞清楚：这门课帮你到哪一步</h2></div><p class="archAnalog-sectionNote">它不替代本科教材，也不要求你先学微积分、复数或半导体物理；目标是把常用电路和数字系统讲到“能算、能读、能判断、知道去哪查”。</p></div>');
 h.push('<div class="archAnalog-aboutGrid">');
 h.push('<article class="archAnalog-aboutCard archAnalog-aboutCard--wide"><div class="archAnalog-aboutHead"><span class="archAnalog-aboutIcon" aria-hidden="true">'+archAnalogIcon('target')+'</span><h3>学完能做到</h3></div><ul class="archAnalog-tickList">'+archAnalogOutcomes.map(function(t){return '<li><span class="archAnalog-tick" aria-hidden="true">'+archAnalogIcon('check')+'</span><span>'+archAnalogRich(t)+'</span></li>'}).join('')+'</ul></article>');
 h.push('<article class="archAnalog-aboutCard"><div class="archAnalog-aboutHead"><span class="archAnalog-aboutIcon" aria-hidden="true">'+archAnalogIcon('users')+'</span><h3>适合谁</h3></div><ul class="archAnalog-tickList archAnalog-tickList--dot">'+archAnalogAudience.map(function(t){return '<li><span class="archAnalog-tick" aria-hidden="true"></span><span>'+archAnalogRich(t)+'</span></li>'}).join('')+'</ul></article>');
 h.push('<article class="archAnalog-aboutCard"><div class="archAnalog-aboutHead"><span class="archAnalog-aboutIcon" aria-hidden="true">'+archAnalogIcon('book')+'</span><h3>先修</h3></div><ul class="archAnalog-tickList archAnalog-tickList--dot">'+archAnalogPrereq.map(function(t){return '<li><span class="archAnalog-tick" aria-hidden="true"></span><span>'+archAnalogRich(t)+'</span></li>'}).join('')+'</ul></article>');
 h.push('<article class="archAnalog-aboutCard"><div class="archAnalog-aboutHead"><span class="archAnalog-aboutIcon" aria-hidden="true">'+archAnalogIcon('info')+'</span><h3>边界</h3></div><ul class="archAnalog-tickList archAnalog-tickList--dot">'+archAnalogBoundary.map(function(t){return '<li><span class="archAnalog-tick" aria-hidden="true"></span><span>'+archAnalogRich(t)+'</span></li>'}).join('')+'</ul></article>');
 h.push('</div>');
 h.push('</section>');
 // How to learn
 h.push('<section class="archAnalog-section" id="archAnalog-how" aria-labelledby="archAnalog-howTitle">');
 h.push('<div class="archAnalog-sectionHead"><div><p class="archAnalog-kicker">怎么学 · HOW TO LEARN</p><h2 id="archAnalog-howTitle">四步走完一讲</h2></div><p class="archAnalog-sectionNote">每讲约 15–25 分钟：先读懂问题，再动手算，最后自测和观察。不用一口气刷完，按自己的节奏推进。</p></div>');
 h.push('<ol class="archAnalog-steps">'+archAnalogHowSteps.map(function(s,i){return '<li class="archAnalog-step"><span class="archAnalog-stepNum" aria-hidden="true">'+archAnalogPad(i+1)+'</span><h3>'+archAnalogEsc(s[0])+'</h3><p>'+archAnalogEsc(s[1])+'</p></li>'}).join('')+'</ol>');
 h.push('</section>');
 // Curriculum
 h.push('<section class="archAnalog-section" id="archAnalog-curriculum" aria-labelledby="archAnalog-curriculumTitle">');
 h.push('<div class="archAnalog-sectionHead"><div><p class="archAnalog-kicker">课程结构 · CURRICULUM</p><h2 id="archAnalog-curriculumTitle">'+nLessons+' 讲，两条主线</h2></div><p class="archAnalog-sectionNote">Part A 模拟电子：连续信号怎么产生、调理、驱动和采样；Part B 数字电子：0/1 怎么表示、运算、存储、传输和调试。建议按顺序学，也可以按章节跳读。</p></div>');
 h.push('<div class="archAnalog-parts">'+model.parts.map(function(part){return archAnalogPartHtml(part,model,st)}).join('')+'</div>');
 h.push('</section>');
 // Site entries
 h.push('<section class="archAnalog-section" aria-labelledby="archAnalog-siteTitle">');
 h.push('<div class="archAnalog-sectionHead"><div><p class="archAnalog-kicker">站内对应入口 · WHERE IT CONNECTS</p><h2 id="archAnalog-siteTitle">这门课和站内哪里对应</h2></div><p class="archAnalog-sectionNote">课程里的例子都能在站内找到练习和证据入口；外站仿真只作练习，不等于实测。</p></div>');
 h.push('<div class="archAnalog-siteGrid">'+archAnalogSiteEntries.map(archAnalogSiteCard).join('')+'</div>');
 h.push('</section>');
 // Footer
 h.push('<footer class="archAnalog-foot">');
 h.push('<div class="archAnalog-footNote"><span class="archAnalog-noteIcon" aria-hidden="true">'+archAnalogIcon('info')+'</span><p><b>关于进度与边界：</b>“已学”来自你的手动标记或自测全部答对；“自测通过”要求该讲所有自测题当前都答对。记录只保存在当前浏览器，不新增存储键，也不构成平台认证。课程中的数值是常见范围与典型模型，具体器件与电路以数据手册和实测为准；仿真、理想模型与实物实测要分开记录。</p></div>');
 h.push('<nav class="archAnalog-footNav" aria-label="课程相关入口">');
 h.push([['#analog','pulse','回到课程总览'],['#courses','book','全部课程'],['#plan','route','目标路线'],['#labs','lab','实践中心'],['#portfolio','archive','学习档案']].map(function(l){return '<a href="'+l[0]+'">'+archAnalogIcon(l[1])+'<span>'+l[2]+'</span></a>'}).join(''));
 h.push('</nav>');
 h.push('</footer>');
 h.push('</section>');
 return h.join('');
}

// ---------- 课时页片段 ----------
function archAnalogMarkControl(lesson,status,where){
 const id=where==='bottom'?'archAnalog-markdone-bottom':'archAnalog-markdone';
 if(status!=='todo'){
  const label=status==='pass'?'已通过自测':'已完成本讲';
  return '<span class="archAnalog-btn archAnalog-btn--done archAnalog-is-done" id="'+id+'" tabindex="-1" role="status" data-archanalog-markdone="'+archAnalogEsc(lesson.id)+'">'+archAnalogIcon('check')+'<span>'+label+'</span></span>';
 }
 const from=where==='bottom'?",'bottom'":'';
 return '<button type="button" class="archAnalog-btn archAnalog-btn--done" id="'+id+'" data-archanalog-markdone="'+archAnalogEsc(lesson.id)+'" onclick="archAnalogMarkDone('+archAnalogJsArg(lesson.id)+from+')">'+archAnalogIcon('check')+'<span>标记完成</span></button>';
}

function archAnalogGoalsHtml(lesson){
 if(!lesson.goals.length)return '';
 return '<section class="archAnalog-goals archAnalog-jumpTarget" id="archAnalog-goals" tabindex="-1" aria-labelledby="archAnalog-goalsTitle">'
  +'<p class="archAnalog-kicker">学完这一讲</p>'
  +'<h2 id="archAnalog-goalsTitle">你能做到</h2>'
  +'<ul class="archAnalog-goalList">'+lesson.goals.map(function(g,i){return '<li><span class="archAnalog-goalNum" aria-hidden="true">'+archAnalogPad(i+1)+'</span><span class="archAnalog-goalText">'+archAnalogRich(g)+'</span></li>'}).join('')+'</ul>'
  +'</section>';
}

function archAnalogFormulaHtml(f){
 const label=archAnalogClean(f.label),expr=archAnalogText(f.expr).trim(),note=archAnalogText(f.note).trim();
 let h='<figure class="archAnalog-formula">';
 h+='<figcaption class="archAnalog-formulaHead"><span class="archAnalog-formulaTag">'+archAnalogIcon('spark')+'公式</span>'+(label?'<span class="archAnalog-formulaLabel">'+archAnalogRich(label)+'</span>':'')+'</figcaption>';
 if(expr)h+='<div class="archAnalog-formulaExpr" role="math" aria-label="'+archAnalogEsc('公式：'+expr)+'">'+archAnalogEsc(expr)+'</div>';
 if(note)h+='<p class="archAnalog-formulaNote">'+archAnalogRich(note)+'</p>';
 h+='</figure>';
 return h;
}

function archAnalogFigureHtml(fig){
 const title=archAnalogClean(fig.title)||'示意图';
 const ascii=archAnalogText(fig.ascii).replace(/\r\n?/g,'\n');
 const caption=archAnalogText(fig.caption).trim();
 let maxLen=0;
 ascii.split('\n').forEach(function(l){if(l.length>maxLen)maxLen=l.length});
 let h='<figure class="archAnalog-figure">';
 h+='<div class="archAnalog-figureHead"><span class="archAnalog-figureTag">'+archAnalogIcon('eye')+'图</span><span class="archAnalog-figureTitle">'+archAnalogRich(title)+'</span>'+(maxLen>34?'<span class="archAnalog-figureHint">可左右滑动</span>':'')+'</div>';
 if(ascii.trim())h+='<pre class="archAnalog-pre" tabindex="0" role="region" aria-label="'+archAnalogEsc('ASCII 图：'+title+'，可横向滚动')+'"><code>'+archAnalogEsc(ascii)+'</code></pre>';
 else h+='<p class="archAnalog-figureMissing">图示内容待补充。</p>';
 if(caption)h+='<figcaption class="archAnalog-figcaption">'+archAnalogRich(caption)+'</figcaption>';
 h+='</figure>';
 return h;
}

function archAnalogSectionHtml(sec,i){
 const title=archAnalogClean(sec.h)||('正文 '+(i+1));
 let h='<section class="archAnalog-sec archAnalog-jumpTarget" id="archAnalog-sec-'+i+'" tabindex="-1" aria-labelledby="archAnalog-secTitle-'+i+'">';
 h+='<div class="archAnalog-secHead"><span class="archAnalog-secIndex" aria-hidden="true">'+archAnalogPad(i+1)+'</span><h2 id="archAnalog-secTitle-'+i+'">'+archAnalogRich(title)+'</h2></div>';
 if(sec.p.length)h+='<div class="archAnalog-prose">'+sec.p.map(function(p){return '<p>'+archAnalogRich(p)+'</p>'}).join('')+'</div>';
 if(sec.bullets.length)h+='<ul class="archAnalog-bullets">'+sec.bullets.map(function(b){return '<li>'+archAnalogRich(b)+'</li>'}).join('')+'</ul>';
 if(sec.formula)h+=archAnalogFormulaHtml(sec.formula);
 if(sec.figure)h+=archAnalogFigureHtml(sec.figure);
 h+='</section>';
 return h;
}

function archAnalogKeyPointsHtml(lesson){
 if(!lesson.keyPoints.length)return '';
 return '<section class="archAnalog-keypoints archAnalog-jumpTarget" id="archAnalog-keypoints" tabindex="-1" aria-labelledby="archAnalog-keypointsTitle">'
  +'<div class="archAnalog-keyHead"><span class="archAnalog-keyBadge" aria-hidden="true">'+archAnalogIcon('check')+'</span><div><p class="archAnalog-kicker">本讲要点 · KEY POINTS</p><h2 id="archAnalog-keypointsTitle">带走这几条</h2></div></div>'
  +'<ul class="archAnalog-keyList">'+lesson.keyPoints.map(function(k,i){return '<li><span class="archAnalog-keyNum" aria-hidden="true">'+archAnalogPad(i+1)+'</span><p>'+archAnalogRich(k)+'</p></li>'}).join('')+'</ul>'
  +'</section>';
}

function archAnalogFeedbackHtml(q,chosen,hasChoice,isCorrect,status){
 if(!q.options.length)return '';
 if(!hasChoice){
  if(q.answer<0)return '<p class="archAnalog-qNote">本题答案待校对，暂不计入自测通过。</p>';
  return '';
 }
 if(q.answer<0)return '<div class="archAnalog-feedback archAnalog-is-neutral" role="status"><div class="archAnalog-feedbackHead"><span class="archAnalog-feedbackIcon" aria-hidden="true">'+archAnalogIcon('info')+'</span><b>已记录你的选择</b></div><p>本题答案待校对，暂不计入自测通过。</p></div>';
 if(isCorrect)return '<div class="archAnalog-feedback archAnalog-is-ok" role="status"><div class="archAnalog-feedbackHead"><span class="archAnalog-feedbackIcon" aria-hidden="true">'+archAnalogIcon('check')+'</span><b>答对了</b></div><p>'+(q.why.trim()?archAnalogRich(q.why):'解析暂缺，可以回到上文找依据。')+'</p></div>';
 const keep=status==='done'?'<p class="archAnalog-feedbackKeep">本讲的完成记录不会因这次改选而撤销；把本讲题目全部选对后，会显示“自测通过”。</p>':'';
 return '<div class="archAnalog-feedback archAnalog-is-bad" role="status"><div class="archAnalog-feedbackHead"><span class="archAnalog-feedbackIcon" aria-hidden="true">'+archAnalogIcon('retry')+'</span><b>这题答错了，再试一次</b></div><p>这个选项不对。回到上面的公式或要点再看一眼，然后换一个选项；答对后会显示解析。</p>'+keep+'</div>';
}

function archAnalogQuestionHtml(lesson,q,qi,chosen,status){
 const hasChoice=typeof chosen==='number'&&isFinite(chosen)&&Math.floor(chosen)===chosen&&chosen>=0&&chosen<q.options.length;
 const graded=q.answer>=0;
 const isCorrect=hasChoice&&graded&&chosen===q.answer;
 const isWrong=hasChoice&&graded&&!isCorrect;
 const idArg=archAnalogJsArg(lesson.id);
 let h='<article class="archAnalog-q'+(isCorrect?' archAnalog-is-correct':(isWrong?' archAnalog-is-wrong':''))+'" id="archAnalog-q-'+qi+'" data-archanalog-quiz="'+qi+'">';
 h+='<h3 class="archAnalog-qTitle"><span class="archAnalog-qNum" aria-hidden="true">Q'+(qi+1)+'</span><span>'+archAnalogRich(q.q)+'</span></h3>';
 if(!q.options.length){
  h+='<p class="archAnalog-qMissing">本题选项待补充，暂时不计入自测通过。</p></article>';
  return h;
 }
 h+='<div class="archAnalog-opts" role="group" aria-label="第 '+(qi+1)+' 题选项">';
 h+=q.options.map(function(o,oi){
  const selected=hasChoice&&chosen===oi;
  const ok=selected&&isCorrect;
  const bad=selected&&isWrong;
  return '<button type="button" class="archAnalog-opt'+(ok?' archAnalog-is-correct':(bad?' archAnalog-is-wrong':(selected?' archAnalog-is-selected':'')))+'" id="archAnalog-opt-'+qi+'-'+oi+'" data-archanalog-opt="'+oi+'" aria-pressed="'+(selected?'true':'false')+'" onclick="archAnalogAnswer('+idArg+','+qi+','+oi+')">'
   +'<span class="archAnalog-optKey" aria-hidden="true">'+String.fromCharCode(65+oi)+'</span>'
   +'<span class="archAnalog-optText">'+archAnalogRich(o)+'</span>'
   +'<span class="archAnalog-optMark" aria-hidden="true">'+(ok?archAnalogIcon('check'):(bad?'×':''))+'</span>'
   +'</button>';
 }).join('');
 h+='</div>';
 h+=archAnalogFeedbackHtml(q,chosen,hasChoice,isCorrect,status);
 h+='</article>';
 return h;
}

function archAnalogQuizHtml(lesson,st,choices,status){
 const quiz=lesson.quiz,total=quiz.length,correct=archAnalogQuizCorrectCount(lesson,choices);
 let h='<section class="archAnalog-quiz archAnalog-jumpTarget" id="archAnalog-quiz" tabindex="-1" aria-labelledby="archAnalog-quizTitle">';
 h+='<div class="archAnalog-quizHead"><div><p class="archAnalog-kicker">自测 · SELF CHECK</p><h2 id="archAnalog-quizTitle">检查一下，是否真的懂了</h2></div>';
 if(total)h+='<div class="archAnalog-quizScore"><span>已答对</span><b>'+correct+' / '+total+'</b><span>题</span></div>';
 h+='</div>';
 if(!total){
  h+='<div class="archAnalog-empty"><p>本讲暂无自测题；读完可以按下面的 practice 动手观察，或直接标记完成。</p></div></section>';
  return h;
 }
 h+='<p class="archAnalog-quizNote">每题选一个答案，点击即记录；答错可以重选，答对后显示解析。全部答对后，本讲会自动记为“已完成”。</p>';
 h+='<div class="archAnalog-qList">'+quiz.map(function(q,qi){return archAnalogQuestionHtml(lesson,q,qi,choices[qi],status)}).join('')+'</div>';
 if(archAnalogQuizPassed(lesson,st.quiz)){
  h+='<div class="archAnalog-quizPass" role="status"><span class="archAnalog-quizPassIcon" aria-hidden="true">'+archAnalogIcon('check')+'</span><div><b>全部答对，本讲已完成</b><p>已自动记入学习进度。可以继续下一讲，或按下面的 practice 动手观察一次。</p></div></div>';
 }
 h+='</section>';
 return h;
}

function archAnalogPracticeHtml(lesson){
 const pr=lesson.practice;
 if(!pr)return '';
 return '<section class="archAnalog-practice archAnalog-jumpTarget" id="archAnalog-practice" tabindex="-1" aria-labelledby="archAnalog-practiceTitle">'
  +'<div class="archAnalog-practiceHead"><span class="archAnalog-practiceIcon" aria-hidden="true">'+archAnalogIcon('lab')+'</span><div><p class="archAnalog-kicker">动手 / 观察</p><h2 id="archAnalog-practiceTitle">'+(pr.title.trim()?archAnalogRich(archAnalogClean(pr.title)):'动手 / 观察')+'</h2></div></div>'
  +(pr.text.trim()?'<p class="archAnalog-practiceText">'+archAnalogRich(pr.text)+'</p>':'')
  +(pr.links.length?'<div class="archAnalog-practiceLinks">'+pr.links.map(archAnalogLinkChip).join('')+'</div>':'')
  +'<p class="archAnalog-practiceNote">'+archAnalogIcon('info')+'<span>先写下预测，再动手；分清仿真 / 理想模型与实物实测，一次结果不能说明全部。</span></p>'
  +'</section>';
}

function archAnalogRelatedHtml(lesson){
 if(!lesson.related.length)return '';
 return '<section class="archAnalog-related archAnalog-jumpTarget" id="archAnalog-related" tabindex="-1" aria-labelledby="archAnalog-relatedTitle">'
  +'<div class="archAnalog-relatedHead"><div><p class="archAnalog-kicker">回到站内 · RELATED</p><h2 id="archAnalog-relatedTitle">本讲和站内哪里对应</h2></div><p class="archAnalog-relatedNote">学完这一讲，可以去这些入口继续练、对照或回顾；标“外站”的链接只作仿真练习，不等于实测。</p></div>'
  +'<div class="archAnalog-relatedList">'+lesson.related.map(archAnalogRelatedLink).join('')+'</div>'
  +'</section>';
}

function archAnalogLessonNavHtml(lesson,model){
 const prev=model.lessons[lesson.globalIndex-2]||null;
 const next=model.lessons[lesson.globalIndex]||null;
 function card(item,dir){
  const dirLabel=dir==='prev'?'← 上一讲':'下一讲 →';
  if(!item)return '<span class="archAnalog-navCard archAnalog-is-disabled" aria-disabled="true"><span class="archAnalog-navDir">'+dirLabel+'</span><b>'+(dir==='prev'?'已是第一讲':'已是最后一讲')+'</b></span>';
  return '<a class="archAnalog-navCard archAnalog-navCard--'+dir+'" href="#analog/'+encodeURIComponent(item.id)+'" rel="'+(dir==='prev'?'prev':'next')+'">'
   +'<span class="archAnalog-navDir">'+dirLabel+'</span>'
   +'<b>'+archAnalogRich(item.title)+'</b>'
   +'<span class="archAnalog-navMeta">'+archAnalogEsc(item.partLabel)+' · 第 '+item.indexInPart+' 讲 / 共 '+item.partLessonTotal+' 讲</span>'
   +'</a>';
 }
 return '<nav class="archAnalog-lessonNav" aria-label="上一讲与下一讲">'+card(prev,'prev')+card(next,'next')+'</nav>';
}

function archAnalogTocItems(lesson){
 const items=[];
 if(lesson.goals.length)items.push({id:'archAnalog-goals',label:'学习目标'});
 lesson.sections.forEach(function(sec,i){items.push({id:'archAnalog-sec-'+i,label:archAnalogClean(sec.h)||('正文 '+(i+1))})});
 if(lesson.keyPoints.length)items.push({id:'archAnalog-keypoints',label:'本讲要点'});
 if(lesson.quiz.length)items.push({id:'archAnalog-quiz',label:'自测 · '+lesson.quiz.length+' 题'});
 if(lesson.practice)items.push({id:'archAnalog-practice',label:'动手 / 观察'});
 if(lesson.related.length)items.push({id:'archAnalog-related',label:'站内对应'});
 return items;
}
function archAnalogRailHtml(lesson,model,st,status,quizCorrect,quizTotal){
 const prog=archAnalogProgress(model,st);
 const toc=archAnalogTocItems(lesson);
 let h='<div class="archAnalog-railCard"><p class="archAnalog-railTitle">本讲导航</p><nav class="archAnalog-toc" aria-label="本讲目录">';
 h+=toc.map(function(it){return '<button type="button" class="archAnalog-tocLink" onclick="archAnalogJump('+archAnalogJsArg(it.id)+')">'+archAnalogEsc(it.label)+'</button>'}).join('');
 h+='</nav></div>';
 h+='<div class="archAnalog-railCard archAnalog-railStatus"><p class="archAnalog-railTitle">学习进度</p>'
  +'<div class="archAnalog-railStatusRow"><span>本讲状态</span>'+archAnalogStatusPill(status)+'</div>'
  +'<p class="archAnalog-railMeta">已学 '+prog.done+' / '+prog.total+' 讲</p>'
  +archAnalogBar(prog.pct,'《数模电基础》已学进度')
  +'<p class="archAnalog-railMeta">自测通过 '+prog.passed+' / '+prog.total+' 讲</p>'
  +'<p class="archAnalog-railMeta">本讲已答对 '+quizCorrect+' / '+quizTotal+' 题</p>'
  +'</div>';
 return h;
}

function archAnalogLessonHtml(lesson,model){
 const st=archAnalogReadState();
 const prog=archAnalogProgress(model,st);
 const view=archAnalogLessonView(lesson,st);
 const status=view.status;
 const choices=archAnalogChoices(st,lesson.id);
 const quizTotal=lesson.quiz.length;
 const quizCorrect=archAnalogQuizCorrectCount(lesson,choices);
 const total=prog.total;
 const badges=['第 '+lesson.indexInPart+' 讲 / 共 '+lesson.partLessonTotal+' 讲'];
 if(lesson.minutes)badges.push('约 '+lesson.minutes+' 分钟');
 if(lesson.level)badges.push(lesson.level);
 badges.push(lesson.partLabel+' · '+lesson.partTitle);
 const h=[];
 h.push('<section class="archAnalog-page archAnalog-lesson archAnalog-tone--'+lesson.partKey+'" id="archAnalogPage" data-archanalog-view="lesson" data-archanalog-lesson="'+archAnalogEsc(lesson.id)+'" data-archanalog-part="'+archAnalogEsc(lesson.partKey)+'">');
 // Breadcrumb
 h.push('<nav class="archAnalog-crumb" aria-label="面包屑">');
 h.push('<a href="#courses">课程中心</a><span class="archAnalog-crumbSep" aria-hidden="true">/</span>');
 h.push('<a href="#analog">数模电基础</a><span class="archAnalog-crumbSep" aria-hidden="true">/</span>');
 h.push('<span class="archAnalog-crumbPart">'+archAnalogEsc(lesson.partLabel+' · '+lesson.partTitle)+'</span><span class="archAnalog-crumbSep" aria-hidden="true">/</span>');
 h.push('<span>第 '+lesson.chapterPos+' 章 '+archAnalogRich(lesson.chapterTitle)+'</span><span class="archAnalog-crumbSep" aria-hidden="true">/</span>');
 h.push('<span class="archAnalog-crumbNow" aria-current="page">第 '+lesson.indexInPart+' 讲</span>');
 h.push('</nav>');
 // Hero
 h.push('<header class="archAnalog-lessonHero">');
 h.push('<div class="archAnalog-lessonHeroMain">');
 h.push('<p class="archAnalog-kicker">'+archAnalogEsc(lesson.partKicker)+' · 第 '+lesson.chapterPos+' 章 '+archAnalogEsc(lesson.chapterTitle)+'</p>');
 h.push('<div class="archAnalog-badges">'+badges.map(function(b){return '<span class="archAnalog-badge">'+archAnalogEsc(b)+'</span>'}).join('')+'</div>');
 h.push('<h1>'+archAnalogRich(lesson.title)+'</h1>');
 if(lesson.subtitle)h.push('<p class="archAnalog-sub">'+archAnalogRich(lesson.subtitle)+'</p>');
 h.push('<div class="archAnalog-lessonActions">');
 h.push(archAnalogMarkControl(lesson,status,'top'));
 if(quizTotal)h.push('<button type="button" class="archAnalog-btn archAnalog-btn--ghost" onclick="archAnalogJump(\'archAnalog-quiz\')">直接去自测'+archAnalogIcon('down')+'</button>');
 h.push('<a class="archAnalog-btn archAnalog-btn--ghost" href="#analog">'+archAnalogIcon('back')+'<span>课程总览</span></a>');
 h.push('</div>');
 h.push('</div>');
 h.push('<aside class="archAnalog-lessonProgress" aria-label="本讲与课程进度">');
 h.push('<div class="archAnalog-lessonProgressHead"><span>本讲状态</span>'+archAnalogStatusPill(status,'','archAnalog-status')+'</div>');
 h.push('<p class="archAnalog-lessonProgressBig"><b>'+prog.done+'</b><span> / '+total+' 讲已学</span></p>');
 h.push(archAnalogBar(prog.pct,'《数模电基础》已学进度'));
 h.push('<p class="archAnalog-lessonProgressMeta">已学 '+prog.done+' / '+total+' 讲 · 自测通过 '+prog.passed+' / '+total+' 讲</p>');
 h.push('<div class="archAnalog-lessonProgressRow"><span>本讲自测</span><span>已答对 '+quizCorrect+' / '+quizTotal+' 题</span></div>');
 h.push('<p class="archAnalog-lessonProgressHint">'+(status==='pass'?'本讲自测已全部答对，已自动记为完成。':(status==='done'?'本讲已标记完成；把自测全部答对可显示“自测通过”。':(quizTotal?'全部答对后自动记为完成；也可以点“标记完成”。':'本讲暂无自测题，可点“标记完成”。')))+'</p>');
 h.push('</aside>');
 h.push('</header>');
 // Layout
 h.push('<div class="archAnalog-layout">');
 h.push('<article class="archAnalog-article">');
 h.push(archAnalogGoalsHtml(lesson));
 if(lesson.sections.length)h.push('<div class="archAnalog-sections">'+lesson.sections.map(archAnalogSectionHtml).join('')+'</div>');
 h.push(archAnalogKeyPointsHtml(lesson));
 h.push(archAnalogQuizHtml(lesson,st,choices,status));
 h.push(archAnalogPracticeHtml(lesson));
 h.push(archAnalogRelatedHtml(lesson));
 h.push(archAnalogLessonNavHtml(lesson,model));
 h.push('<div class="archAnalog-endActions">'+archAnalogMarkControl(lesson,status,'bottom')+'<a class="archAnalog-btn archAnalog-btn--ghost" href="#analog">'+archAnalogIcon('back')+'<span>返回课程总览</span></a></div>');
 h.push('</article>');
 h.push('<aside class="archAnalog-rail" aria-label="本讲导航与进度">'+archAnalogRailHtml(lesson,model,st,status,quizCorrect,quizTotal)+'</aside>');
 h.push('</div>');
 h.push('</section>');
 return h.join('');
}

// ---------- 路由入口 ----------
function archAnalogParam(param){
 let raw='';
 try{
  if(param==null)return '';
  if(typeof param==='string')raw=param;
  else if(typeof param==='number'&&isFinite(param))raw=String(param);
  else return '';
 }catch(e){return ''}
 raw=raw.replace(/^\/+|\/+$/g,'').trim();
 if(raw.length>80)return '';
 return raw;
}
function archAnalogPage(param){
 let html;
 try{
  const raw=archAnalogParam(param);
  const model=archAnalogModel();
  const lesson=raw?model.byId[raw]:null;
  html=lesson?archAnalogLessonHtml(lesson,model):archAnalogOverviewHtml(model);
 }catch(e){
  // 最后一道安全网：即使数据异常也只给出可读回退，不抛出。
  try{
   const model=archAnalogModel();
   html=archAnalogOverviewHtml(model);
  }catch(e2){
   html='<section class="archAnalog-page archAnalog-overview" id="archAnalogPage" data-archanalog-view="overview"><header class="archAnalog-hero"><div class="archAnalog-heroMain"><a class="archAnalog-back" href="#courses">'+archAnalogIcon('back')+'<span>返回课程中心</span></a><p class="archAnalog-kicker">独立课程</p><h1>数模电基础</h1><p class="archAnalog-heroLead">课程内容暂时没有成功载入，请刷新页面后再试。</p><div class="archAnalog-heroActions"><a class="archAnalog-btn archAnalog-btn--primary" href="#analog">重新加载课程</a><a class="archAnalog-btn" href="#courses">返回课程中心</a></div></div></header></section>';
  }
 }
 try{ if(typeof app!=='undefined'&&app)app.innerHTML=html; }catch(e){}
 return html;
}

// ---------- 显式写入：只改 state.iaV1.analog，保留 iaV1 其他字段 ----------
function archAnalogEnsureAnalog(){
 if(!state||typeof state!=='object')return null;
 let ia=state.iaV1;
 if(!ia||typeof ia!=='object'||Array.isArray(ia)){ia={};state.iaV1=ia}
 let analog=ia.analog;
 if(!analog||typeof analog!=='object'||Array.isArray(analog))analog={};
 const done=(analog.done&&typeof analog.done==='object'&&!Array.isArray(analog.done))?analog.done:{};
 const quiz=(analog.quiz&&typeof analog.quiz==='object'&&!Array.isArray(analog.quiz))?analog.quiz:{};
 return {ia:ia,analog:analog,done:done,quiz:quiz};
}
function archAnalogSave(){
 try{ if(typeof save==='function')save(); }catch(e){}
}

function archAnalogAnswer(lessonId,qi,opt){
 try{
  const id=archAnalogId(lessonId);
  if(!id)return false;
  const model=archAnalogModel();
  const lesson=model.byId[id];
  if(!lesson||!lesson.quiz.length)return false;
  const qIndex=archAnalogInt(qi),optIndex=archAnalogInt(opt);
  if(!isFinite(qIndex)||qIndex<0||qIndex>=lesson.quiz.length)return false;
  const q=lesson.quiz[qIndex];
  if(!isFinite(optIndex)||optIndex<0||optIndex>=q.options.length)return false;
  if(typeof state==='undefined'||!state||typeof state!=='object')return false;
  const cur=archAnalogEnsureAnalog();
  if(!cur)return false;
  const prevChoices=Array.isArray(cur.quiz[id])?cur.quiz[id]:[];
  const nextQuiz=Object.assign({},cur.quiz);
  const nextDone=Object.assign({},cur.done);
  const choices=Array.isArray(prevChoices)?prevChoices.slice():[];
  choices[qIndex]=optIndex;
  // 全部答对 → 自动完成；一旦完成，改选错也不会撤销 done。
  let allCorrect=true;
  for(let i=0;i<lesson.quiz.length;i++){
   const item=lesson.quiz[i];
   if(item.answer<0||choices[i]!==item.answer){allCorrect=false;break}
  }
  if(allCorrect)nextDone[id]=1;
  nextQuiz[id]=choices;
  cur.ia.analog=Object.assign({},cur.analog,{done:nextDone,quiz:nextQuiz});
  archAnalogSave();
  archAnalogRepaint(id,'archAnalog-opt-'+qIndex+'-'+optIndex);
  return true;
 }catch(e){return false}
}

function archAnalogMarkDone(lessonId,from){
 try{
  const id=archAnalogId(lessonId);
  if(!id)return false;
  const model=archAnalogModel();
  if(!model.byId[id])return false;
  if(typeof state==='undefined'||!state||typeof state!=='object')return false;
  const cur=archAnalogEnsureAnalog();
  if(!cur)return false;
  const nextDone=Object.assign({},cur.done);
  nextDone[id]=1;
  cur.ia.analog=Object.assign({},cur.analog,{done:nextDone,quiz:Object.assign({},cur.quiz)});
  archAnalogSave();
  archAnalogRepaint(id,from==='bottom'?'archAnalog-markdone-bottom':'archAnalog-markdone');
  return true;
 }catch(e){return false}
}

// 显式操作后整页重绘：先记下滚动位置，重绘后立即恢复，并把焦点放回刚操作的控件 / 选项，
// 这样自测反馈、状态与进度一次更新，同时滚动位置不跳回页首。
function archAnalogRepaint(lessonId,focusId){
 try{
  const hasDoc=typeof document!=='undefined'&&document&&typeof document.getElementById==='function';
  let root=null;
  if(hasDoc){try{root=document.getElementById('archAnalogPage')}catch(e){root=null}}
  if(root){
   const cur=typeof root.getAttribute==='function'?root.getAttribute('data-archanalog-lesson'):'';
   if(cur!==String(lessonId))return;
  }else{
   if(typeof app==='undefined'||!app||typeof app.innerHTML!=='string')return;
   if(app.innerHTML.indexOf('data-archanalog-lesson="'+archAnalogEsc(lessonId)+'"')<0)return;
  }
  if(typeof app==='undefined'||!app)return;
  let y=0;
  try{
   if(typeof window!=='undefined'&&window){
    if(typeof window.pageYOffset==='number')y=window.pageYOffset;
    else if(typeof window.scrollY==='number')y=window.scrollY;
   }
  }catch(e){}
  if(!y){try{
   if(hasDoc&&document.documentElement&&typeof document.documentElement.scrollTop==='number')y=document.documentElement.scrollTop;
   if(!y&&hasDoc&&document.body&&typeof document.body.scrollTop==='number')y=document.body.scrollTop;
  }catch(e){}}
  archAnalogPage(lessonId);
  try{ if(typeof window!=='undefined'&&window&&typeof window.scrollTo==='function')window.scrollTo(0,y); }catch(e){}
  try{ if(hasDoc&&document.documentElement&&y)document.documentElement.scrollTop=y; if(hasDoc&&document.body&&y)document.body.scrollTop=y; }catch(e){}
  try{
   if(typeof window!=='undefined'&&window&&typeof window.requestAnimationFrame==='function'){
    window.requestAnimationFrame(function(){try{if(typeof window.scrollTo==='function')window.scrollTo(0,y)}catch(e){}});
   }
  }catch(e){}
  try{
   if(hasDoc&&focusId){
    const el=document.getElementById(focusId);
    if(el&&typeof el.focus==='function'){
     try{el.focus({preventScroll:true})}catch(e){try{el.focus()}catch(e2){}}
    }
   }
  }catch(e){}
 }catch(e){}
}

// 页内跳转（目录 / 去自测）：不改 location.hash，避免被路由当成新页面。
function archAnalogJump(id){
 try{
  if(typeof document==='undefined'||!document||typeof document.getElementById!=='function')return;
  const key=String(id==null?'':id);
  if(!key)return;
  const el=document.getElementById(key);
  if(!el||typeof el.scrollIntoView!=='function')return;
  try{el.scrollIntoView({behavior:'smooth',block:'start'})}catch(e){try{el.scrollIntoView()}catch(e2){}}
  if(typeof el.focus==='function'){try{el.focus({preventScroll:true})}catch(e){}}
 }catch(e){}
}

// ---------- 站内搜索条目：[url, 标题, 标签, 描述] ----------
function archAnalogSearchItems(){
 const items=[['analog','数模电基础','独立课程','模拟电子 数字电子 电路 电压 电流 分压 二极管 三极管 晶体管 运放 放大 滤波器 ADC DAC PWM 门电路 触发器 状态机 UART SPI I2C 测量 调试 零基础']];
 try{
  const model=archAnalogModel();
  model.lessons.forEach(function(ls){
   const desc=[ls.subtitle,ls.chapterTitle,ls.goals.join(' '),ls.keyPoints.join(' '),ls.sections.map(function(s){return s.h}).join(' '),ls.quiz.map(function(q){return q.q}).join(' ')].join(' ');
   items.push(['analog/'+encodeURIComponent(ls.id),ls.title,'数模电基础 · '+ls.partLabel+' '+ls.partTitle,archAnalogClean(desc)]);
  });
 }catch(e){}
 return items;
}

// ---------- 回顾跳转：从站内已有课程/实验/路线反查数模电课时（纯读，不写 state） ----------
const analogReviewShort={
 a1:'电压电流与功率',a2:'分压与负载效应',a3:'电容电感与时间常数',a4:'RC 低通/高通',
 a5:'二极管与 LED',a6:'电源与稳压',a7:'BJT/MOS 开关',a8:'H 桥与驱动保护',
 a9:'运放与负反馈',a10:'差分·比较器·施密特',a11:'采样与 ADC',a12:'DAC/PWM 与误差预算',
 d1:'数制/补码/位操作',d2:'逻辑代数与真值表',d3:'CMOS/TTL/开漏电平',d4:'组合逻辑',
 d5:'锁存器与触发器',d6:'计数器与移位寄存器',d7:'有限状态机',d8:'亚稳态与 CDC',
 d9:'UART/SPI/I²C',d10:'存储器与字节序',d11:'GPIO/定时器/PWM/中断',d12:'示波器/逻辑分析仪'
};
const analogReviewMap={
 'start/path':['a1','a5'],'start/units':['a1'],'start/ohm':['a1'],'start/led':['a5'],
 'start/meter':['a1','a2'],'start/network':['a2'],'start/divider':['a2'],'start/switch':['d3','a7'],
 'start/rc':['a3','a4'],'start/bounce':['d5','d7'],'start/bits':['d1'],'start/final':['a5','a7','d3'],
 'unit/3-1':['a1','a6'],'unit/3-2':['d3','a7'],'unit/3-3':['a10','a11'],'unit/3-4':['a5','d3','d12'],
 'unit/3-5':['a2'],'unit/3-6':['a4','a8'],'unit/3-7':['d3','d6'],'unit/3-8':['a2','a11'],
 'unit/4-2':['d3','d5'],'unit/4-3':['d6','a12'],'unit/4-4':['a11','a12'],'unit/4-6':['d7'],
 'unit/4-7':['a11'],'unit/4-8':['d6'],'unit/6-1':['d9'],'unit/6-2':['d9'],'unit/6-3':['d9'],
 'unit/6-4':['d8','d9'],'unit/6-6':['d8'],'unit/9-4':['d6','a12'],
 'electronics/setup':['a5'],'electronics/draw':['a5'],'electronics/divide':['a2'],'electronics/supply':['a6'],
 'electronics/scope':['a4','d12'],'electronics/pcb':['a5','a6'],'electronics/boot':['d3'],'electronics/blink':['a5','d3'],
 'electronics/onboard':['d3'],'electronics/key':['d3','a7'],'electronics/irq':['d5','d3'],'electronics/pwm':['a12','d6'],
 'electronics/adc':['a2','a11'],'electronics/cal':['a11','a12'],'electronics/dma':['a11'],'electronics/drive':['a8'],
 'electronics/speed':['d6'],'electronics/gear':['d6'],'electronics/uart':['d9'],'electronics/rs485':['d9'],
 'electronics/i2c':['d9'],'electronics/spi':['d9'],'electronics/can':['d9'],'electronics/frame':['d8','d9'],
 'electronics/stale':['d8'],'electronics/profile':['a11','d11'],
 'stm32/rails':['a6','d3'],'stm32/regbits':['d11','a7'],'stm32/exti':['d5','d3'],'stm32/counting':['d6'],
 'stm32/servolimit':['a12','d6'],'stm32/bridge':['a8'],'stm32/quad':['d6','d3'],'stm32/impedance':['a2','a11'],
 'stm32/halfdma':['a11'],'stm32/idle':['d9'],'stm32/packet':['d9'],'stm32/spimode':['d9'],'stm32/nor':['d10'],
 'stm32/sensor':['a10','a11'],'stm32/notify':['d8','d11'],'stm32/wear':['d10'],'stm32/dualcopy':['d10'],
 'stm32/standby':['d11'],'stm32/canfilter':['d9'],'stm32/blink':['a5','d3'],'stm32/irq':['d5','d3'],
 'stm32/pwm':['a12','d6'],'stm32/capture':['d6'],'stm32/encoder':['d6','d3'],'stm32/adc':['a11'],'stm32/dma':['a11'],
 'stm32/uart':['d9'],'stm32/i2c':['d9'],'stm32/spi':['d9'],'stm32/can':['d9'],
 'stm32/schematic':['a5','a6','d3'],'stm32/layout':['a5','a6'],'stm32/route':['a5','a6'],'stm32/review':['a5','d3'],
 'plan/robot':['a1','a2','a11','a12','d3','d6'],'plan/firmware':['a7','a11','d3','d5','d6','d9','d10'],
 'plan/embodied':['a9','a11','d5','d7','d8','d9'],'plan/hardware':['a5','a6','a7','a8','d3'],
 'capstones/light-board':['a5','a6','a7','a8','d3'],'capstones/rover-parking':['a8','a11','a12','d3','d6','d9'],
 'capstones/arm-grasp':['a9','a10','a11','d5','d7','d9']
};
function archAnalogReviewStrip(key){
 try{
  const ids=analogReviewMap[String(key==null?'':key)];
  if(!ids||!ids.length)return '';
  let model=null;
  try{model=archAnalogModel()}catch(e){model=null}
  const links=ids.map(function(id){
   const meta=model&&model.byId?model.byId[id]:null;
   if(!meta)return '';
   const label=analogReviewShort[id]||meta.title;
   return '<a class="archAnalog-reviewLink" href="#analog/'+archAnalogEsc(id)+'">'+archAnalogEsc(label)+'</a>';
  }).filter(Boolean).join('');
  if(!links)return '';
  return '<aside class="archAnalog-review" aria-label="回顾数模电基础"><span class="archAnalog-reviewLabel">'+archAnalogIcon('book')+'<span>回顾《数模电基础》</span></span><span class="archAnalog-reviewLinks">'+links+'</span><a class="archAnalog-reviewAll" href="#analog">课程总览 →</a></aside>';
 }catch(e){return ''}
}
