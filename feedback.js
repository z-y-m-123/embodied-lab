// 反馈与内容治理（#feedback）：静态站，无后端、无表单提交、不读取或上传任何学习记录。
// 只提供说明、可复制模板与 GitHub Issues / 仓库外链；所有函数名以 archFeedback 前缀。

function archFeedbackTry(fn,fallback){
 try{const v=fn();return v===undefined||v===null?fallback:v}catch(e){return fallback}
}

function archFeedbackEsc(v){
 return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

// repo 由 index.html 的内联脚本提供；这里只在调用时读取，便于测试替换与回退。
function archFeedbackRepo(){
 let r=archFeedbackTry(()=>typeof repo!=='undefined'&&repo?String(repo):'','');
 if(!r)r='https://github.com/z-y-m-123/embodied-lab';
 return r.replace(/\/+$/,'');
}

/* ---------- 可复制模板 ---------- */

function archFeedbackBugTemplate(){
 return [
  '【类型】报错 / 勘误（保留一个）',
  '【页面路由】#stm32/...（复制浏览器地址栏 # 及之后的部分）',
  '【题号 / 课名】',
  '【期望】应该看到什么（可附原文或截图）',
  '【实际】实际看到什么（报错文字 / 数值 / 现象）',
  '【复现步骤】',
  '1. ',
  '2. ',
  '3. ',
  '【浏览器 / 系统】例如 Chrome 131 / Windows 11',
  '【截图或读数】截图说明；或串口、万用表、逻辑分析仪读数（注明板卡 / 版本 / 条件）',
  '【已排除项】已检查的网络、缓存、版本、接线、板卡或学习记录',
  '【补充】刷新 / 换浏览器 / 导出记录后是否仍出现'
 ].join('\n');
}

function archFeedbackAskTemplate(){
 return [
  '【页面路由 / 课名】例如 #stm32/packet 或 #guide/tick',
  '【题号 / 小节】',
  '【我的问题】具体卡在哪一步、哪句话或哪个读数',
  '【先搜过 / 复习过】站内搜索关键词、看过的课程或实验、相关的已有 Issue',
  '【我的预测 / 当前理解】我原以为……；实际看到……',
  '【环境】浏览器 / 系统；是否用了板卡、仿真或外站工具',
  '【已尝试】改过哪个参数、重做过哪一步、结果如何'
 ].join('\n');
}

function archFeedbackFixTemplate(){
 return [
  '【修正类型】错别字 / 链接失效 / 命令过期 / 概念或数值错误 / 内容补充',
  '【文件或页面路由】例如 README.md、#stm32/packet、#electronics/dma',
  '【旧 ID / 锚点】涉及的题号、课程 ID、路由或旧锚点（如有）',
  '【原文】只引用需要修改的最小片段',
  '【建议改为】',
  '【依据】官方手册版本与页码 / 实测板卡与条件 / 复现命令与输出 / 链接访问日期',
  '【版权与兼容】确认不复制第三方版权内容；保留旧 ID、旧路由与旧进度（如涉及改动请说明）'
 ].join('\n');
}

function archFeedbackTemplate(id){
 if(id==='archFeedbackBug')return archFeedbackBugTemplate();
 if(id==='archFeedbackAsk')return archFeedbackAskTemplate();
 if(id==='archFeedbackFix')return archFeedbackFixTemplate();
 return '';
}

/* ---------- GitHub 外链 ---------- */

function archFeedbackIssueBase(){
 return archFeedbackRepo();
}

function archFeedbackIssueURL(kind){
 const base=archFeedbackIssueBase();
 const map={
  bug:{title:'[报错/勘误] 页面路由 / 题号：一句话描述',body:archFeedbackBugTemplate()},
  ask:{title:'[学习问题] 路由 / 课名：一句话问题',body:archFeedbackAskTemplate()},
  fix:{title:'[内容修正] 路由 / 文件：一句话说明',body:archFeedbackFixTemplate()}
 };
 const item=map[kind]||map.bug;
 return base+'/issues/new?title='+encodeURIComponent(item.title)+'&body='+encodeURIComponent(item.body);
}

/* ---------- 复制（不可用时提示手动选择，不抛错） ---------- */

function archFeedbackCopy(id,btn){
 const d=typeof document!=='undefined'?document:null;
 const q=s=>archFeedbackTry(()=>d&&typeof d.querySelector==='function'?d.querySelector(s):null,null);
 const el=q('#'+id);
 const text=archFeedbackTry(()=>el&&typeof el.value==='string'&&el.value?el.value:archFeedbackTemplate(id),'');
 if(!text)return false;
 const msg=q('#'+id+'Msg');
 const setMsg=t=>{try{if(msg)msg.textContent=t}catch(e){}};
 const ok=archFeedbackClipboard(
  text,
  ()=>{try{if(btn)btn.textContent='已复制'}catch(e){};setMsg('已复制到剪贴板。请到 GitHub 新建 Issue 后粘贴；Issue 是公开的，记得先脱敏。')},
  ()=>{setMsg('复制不可用，请手动选择上面的文本内容后复制。')}
 );
 if(!ok){
  setMsg('复制不可用，请手动选择上面的文本内容后复制。');
  try{if(el&&typeof el.focus==='function')el.focus();if(el&&typeof el.select==='function')el.select()}catch(e){}
 }
 return ok;
}

function archFeedbackClipboard(text,onOk,onFail){
 const done=fn=>{try{if(typeof fn==='function')fn()}catch(e){}};
 try{
  if(typeof navigator!=='undefined'&&navigator.clipboard&&typeof navigator.clipboard.writeText==='function'){
   try{
    const p=navigator.clipboard.writeText(text);
    if(p&&typeof p.then==='function'){p.then(()=>done(onOk)).catch(()=>done(onFail));return true}
    done(onOk);return true;
   }catch(e){}
  }
  if(typeof document!=='undefined'&&typeof document.createElement==='function'){
   const ta=document.createElement('textarea');
   ta.value=text;ta.setAttribute('readonly','');
   ta.style.position='fixed';ta.style.left='-9999px';ta.style.top='0';
   if(document.body&&typeof document.body.appendChild==='function')document.body.appendChild(ta);
   if(typeof ta.select==='function')ta.select();
   let copied=false;
   try{copied=typeof document.execCommand==='function'&&document.execCommand('copy')}catch(e){copied=false}
   if(typeof ta.remove==='function')ta.remove();
   if(copied){done(onOk);return true}
  }
 }catch(e){}
 done(onFail);
 return false;
}

function archFeedbackJump(id){
 try{
  const d=typeof document!=='undefined'?document:null;
  const el=d&&typeof d.querySelector==='function'?d.querySelector('#'+id):null;
  if(el&&typeof el.scrollIntoView==='function')el.scrollIntoView({behavior:'smooth',block:'start'});
 }catch(e){}
 return false;
}

/* ---------- 页面 HTML ---------- */

function archFeedbackHTML(){
 const base=archFeedbackRepo();
 const repo=archFeedbackEsc(base);
 const issues=archFeedbackEsc(base+'/issues');
 const newIssue=archFeedbackEsc(base+'/issues/new');
 const bugURL=archFeedbackEsc(archFeedbackIssueURL('bug'));
 const askURL=archFeedbackEsc(archFeedbackIssueURL('ask'));
 const fixURL=archFeedbackEsc(archFeedbackIssueURL('fix'));
 const bugForm=archFeedbackEsc(base+'/issues/new?template=content-error.yml');
 const askForm=archFeedbackEsc(base+'/issues/new?template=question.yml');
 const pulls=archFeedbackEsc(base+'/pulls');
 const textarea=(id,label,rows)=>'<textarea class="archFeedback-text" id="'+id+'" rows="'+rows+'" spellcheck="false" aria-label="'+archFeedbackEsc(label)+'">'+archFeedbackEsc(archFeedbackTemplate(id))+'</textarea>';
 return '<section class="archFeedback-root">'
  +'<a class="archFeedback-crumb" href="#home">← 返回首页</a>'
  +'<header class="archFeedback-hero">'
   +'<div class="archFeedback-eyebrow">反馈与内容治理 · 静态站 · 无后端</div>'
   +'<h1>反馈与内容治理</h1>'
   +'<p class="archFeedback-lead">本站是静态站，只读取本机记录，不自动上传任何数据：学习进度、错题与笔记只保存在当前浏览器。反馈通过 GitHub Issues / 仓库外链完成；不承诺实时回复，也不伪造社区、活动、排行榜或回复时效。</p>'
   +'<div class="archFeedback-chips" aria-label="本站反馈边界"><span>静态站 · 无后端</span><span>只读本机记录</span><span>不自动上传数据</span><span>无账号 / 论坛 / 报名</span><span>GitHub Issues 外链</span></div>'
   +'<div class="archFeedback-actions">'
    +'<a class="archFeedback-btn archFeedback-btnPrimary" href="'+newIssue+'" target="_blank" rel="noopener noreferrer">打开新建 Issue ↗</a>'
    +'<a class="archFeedback-btn" href="'+issues+'" target="_blank" rel="noopener noreferrer">先搜索已有 Issues ↗</a>'
    +'<a class="archFeedback-btn" href="'+repo+'" target="_blank" rel="noopener noreferrer">查看仓库 ↗</a>'
   +'</div>'
   +'<p class="archFeedback-small">链接指向公开仓库 <a href="'+repo+'" target="_blank" rel="noopener noreferrer">'+repo+'</a>；需要 GitHub 账号与网络，打不开时可直接在 GitHub 搜索仓库名。仓库已提供「内容纠错 / 报错」与「学习提问 / 路线建议」两种 Issue 表单，也可以复制下方正文模板后新建空白 Issue。</p>'
  +'</header>'
  +'<div class="archFeedback-callout archFeedback-calloutWarn"><b>公开页面提醒：</b>GitHub Issue 是公开的。不要粘贴密钥、账号、个人联系方式、未公开资料或带隐私的截图；需要截图时先打码。本页没有提交表单；点“复制模板”只会写入你的剪贴板，不会上传到本站或 GitHub。</div>'

  +'<section class="archFeedback-sec" aria-labelledby="archFeedbackKinds">'
   +'<div class="archFeedback-secHead"><h2 id="archFeedbackKinds">先确认：你这是哪一类反馈？</h2><p>选错入口会多一轮来回。报错走模板，学习问题先搜索复习，内容修正欢迎 Issue / PR。</p></div>'
   +'<div class="archFeedback-kinds">'
    +'<article class="archFeedback-kind"><div class="archFeedback-kindTop"><span class="archFeedback-tag">报错 / 勘误</span><span class="archFeedback-tag archFeedback-tagSoft">优先</span></div><h3>页面、题文、答案、命令或链接有误</h3><p>例如打不开、显示错乱、答案与解析矛盾、命令与当前版本不符、外链失效。请用下方模板写清路由、题号/课名、期望 vs 实际与环境。</p><p class="archFeedback-kindGo"><button type="button" class="archFeedback-linkBtn" onclick="archFeedbackJump(\'archFeedbackBugSec\')">去填报错模板 ↓</button></p></article>'
    +'<article class="archFeedback-kind"><div class="archFeedback-kindTop"><span class="archFeedback-tag">提问 / 学习问题</span></div><h3>卡在某一步、某个读数或某个概念</h3><p>先站内搜索与复习对应模块，再附页面路由、题号/课名、环境与已尝试；不要只写“看不懂”。</p><p class="archFeedback-kindGo"><button type="button" class="archFeedback-linkBtn" onclick="archFeedbackJump(\'archFeedbackAskSec\')">看提问方式 ↓</button></p></article>'
    +'<article class="archFeedback-kind"><div class="archFeedback-kindTop"><span class="archFeedback-tag">内容贡献 / 修正</span></div><h3>补练习、改错字、更新过时内容</h3><p>欢迎 Issue 或 PR；不复制第三方版权内容，保留旧 ID、旧路由与旧进度，并说明修改依据。</p><p class="archFeedback-kindGo"><button type="button" class="archFeedback-linkBtn" onclick="archFeedbackJump(\'archFeedbackFixSec\')">看贡献约定 ↓</button></p></article>'
   +'</div>'
   +'<p class="archFeedback-skipNote">本站页面内的“跳转”链接只在本页滚动，不会触发路由切换；返回原页面请用上面的“返回首页”或浏览器后退。</p>'
  +'</section>'

  +'<section class="archFeedback-sec" id="archFeedbackBugSec" aria-labelledby="archFeedbackBugTitle">'
   +'<div class="archFeedback-secHead"><h2 id="archFeedbackBugTitle">报错 / 勘误模板</h2><p>先搜一下已有 Issues，避免重复；没有的话复制下面模板到新建 Issue 的正文，再按实际填写。也可以直接用预填链接打开。</p></div>'
   +'<div class="archFeedback-template">'
    +'<div class="archFeedback-templateHead"><b>报错 / 勘误正文模板</b><span>可先编辑，再复制；复制的是文本框里的当前内容</span></div>'
    +textarea('archFeedbackBug','报错与勘误模板',15)
    +'<div class="archFeedback-templateActions"><button type="button" class="archFeedback-btn archFeedback-btnPrimary" onclick="archFeedbackCopy(\'archFeedbackBug\',this)">复制模板</button>'
    +'<a class="archFeedback-btn" href="'+bugForm+'" target="_blank" rel="noopener noreferrer">打开「内容纠错 / 报错」表单 ↗</a>'
    +'<a class="archFeedback-btn" href="'+bugURL+'" target="_blank" rel="noopener noreferrer">用正文预填新建 Issue ↗</a>'
    +'<a class="archFeedback-btn" href="'+issues+'" target="_blank" rel="noopener noreferrer">搜索已有 Issues ↗</a>'
    +'<span class="archFeedback-msg" id="archFeedbackBugMsg" role="status" aria-live="polite"></span></div>'
   +'</div>'
   +'<ul class="archFeedback-tips"><li><b>路由怎么写：</b>复制地址栏中 <code>#</code> 及之后的部分，例如 <code>#stm32/packet</code>、<code>#guide/tick</code>、<code>#studio/lamp0</code>。</li>'
   +'<li><b>期望 vs 实际：</b>贴出原文的一小段与看到的报错/数值；不要只写“不对”。</li>'
   +'<li><b>截图或读数：</b>串口、万用表、示波器、逻辑分析仪读数请注明板卡、版本、测点与条件；截图先脱敏。</li>'
   +'<li><b>已排除项：</b>写清刷新、换浏览器、清缓存、核对版本、重接线或换记录后是否仍复现。</li>'
   +'<li><b>不承诺实时回复：</b>维护者按空闲时间处理；修复进度以 Issue 状态与仓库提交为准。</li></ul>'
  +'</section>'

  +'<section class="archFeedback-sec" id="archFeedbackAskSec" aria-labelledby="archFeedbackAskTitle">'
   +'<div class="archFeedback-secHead"><h2 id="archFeedbackAskTitle">提问 / 学习问题</h2><p>先搜索、再复习、后提问：这通常比等回复更快。若仍未解决，请把“你走到哪一步”写具体。</p></div>'
   +'<ol class="archFeedback-steps">'
    +'<li><b>先搜索：</b>用右上角搜索 / <code>Ctrl+K</code> 搜关键词；再查 <a href="'+issues+'" target="_blank" rel="noopener noreferrer">已有 Issues</a>（外链）是否已有同样问题。</li>'
    +'<li><b>再复习：</b>回到对应模块看原文与例子：<a href="#courses">课程中心</a>、<a href="#stm32">STM32 课程</a>、<a href="#electronics">电子实操</a>、<a href="#labs">实践中心</a>（实验索引 / 验收契约）。</li>'
    +'<li><b>再提问：</b>附 <b>页面路由</b>（如 <code>#stm32/packet</code>）、<b>题号 / 课名</b>、<b>环境</b>（浏览器 / 系统；是否用板卡、仿真或外站工具）、你的预测与已尝试的步骤。</li>'
   +'</ol>'
   +'<details class="archFeedback-details"><summary>展开：提问模板（可选复制）</summary><div class="archFeedback-detailsBody">'
    +'<p>学习问题没有强制格式；下面这段能帮维护者快速定位。先自己填一遍，常常就能发现缺的是哪一步。</p>'
    +textarea('archFeedbackAsk','提问模板',9)
    +'<div class="archFeedback-templateActions"><button type="button" class="archFeedback-btn archFeedback-btnPrimary" onclick="archFeedbackCopy(\'archFeedbackAsk\',this)">复制提问模板</button>'
    +'<a class="archFeedback-btn" href="'+askForm+'" target="_blank" rel="noopener noreferrer">打开「学习提问 / 路线建议」表单 ↗</a>'
    +'<a class="archFeedback-btn" href="'+askURL+'" target="_blank" rel="noopener noreferrer">用正文预填新建 Issue ↗</a>'
    +'<span class="archFeedback-msg" id="archFeedbackAskMsg" role="status" aria-live="polite"></span></div>'
   +'</div></details>'
  +'</section>'

  +'<section class="archFeedback-sec" id="archFeedbackFixSec" aria-labelledby="archFeedbackFixTitle">'
   +'<div class="archFeedback-secHead"><h2 id="archFeedbackFixTitle">内容贡献与修正</h2><p>发现错别字、失效链接、过时命令、概念或数值错误，或想补充练习与图示，欢迎提 Issue 或直接提交 PR。</p></div>'
   +'<div class="archFeedback-contrib">'
    +'<div class="archFeedback-contribMain">'
     +'<h3>欢迎 Issue / PR</h3>'
     +'<p>先搜索已有 Issues 避免重复；小修正可直接提 PR，大改动（新增课程、调整结构、改题目/ID）请先开 Issue 对齐范围再动手。内容修正可复用仓库的「内容纠错 / 报错」表单（问题类型选课程内容、页面或链接等），也可用下面的修正模板新建空白 Issue。</p>'
     +'<ul class="archFeedback-rules">'
      +'<li><b>不复制第三方版权内容：</b>只提交自己写的表述、自己画的图或可公开使用的素材；引用官方手册或他人内容时给出处与版本/页码，不整段搬运，不上传未授权的图片、题库或讲义。</li>'
      +'<li><b>保留旧 ID 与进度：</b>不重排既有题号、课程 ID、锚点与存储字段（<code>joint-lab.v1</code>）；修正内容优先在原位改，让旧链接与旧进度继续可用；新增内容使用独立稳定 ID。</li>'
      +'<li><b>说明依据：</b>概念、数值、命令或链接修正请附官方文档版本与页码、实测板卡与条件、复现命令与输出；外链失效请写访问日期与替代路径。</li>'
      +'<li><b>如实标注边界：</b>仿真不是实测，外站仿真不计入本站实测；不写“保过 / 官方认证 / 就业承诺”等夸大表述。</li>'
     +'</ul>'
     +'<p class="archFeedback-contribGo"><a class="archFeedback-btn" href="'+issues+'" target="_blank" rel="noopener noreferrer">去 Issues 提修正 ↗</a><a class="archFeedback-btn" href="'+pulls+'" target="_blank" rel="noopener noreferrer">查看已有 PR ↗</a><a class="archFeedback-btn" href="'+repo+'" target="_blank" rel="noopener noreferrer">去仓库看代码 ↗</a></p>'
     +'<details class="archFeedback-details"><summary>展开：内容修正模板（可选复制）</summary><div class="archFeedback-detailsBody">'
      +'<p>改动涉及旧题号、旧锚点或课程正文时，请在 Issue 里先说明；维护者会优先保兼容，再谈内容更新。</p>'
      +textarea('archFeedbackFix','内容修正模板',9)
      +'<div class="archFeedback-templateActions"><button type="button" class="archFeedback-btn archFeedback-btnPrimary" onclick="archFeedbackCopy(\'archFeedbackFix\',this)">复制修正模板</button>'
      +'<a class="archFeedback-btn" href="'+fixURL+'" target="_blank" rel="noopener noreferrer">用修正模板新建 Issue ↗</a>'
      +'<span class="archFeedback-msg" id="archFeedbackFixMsg" role="status" aria-live="polite"></span></div>'
     +'</div></details>'
    +'</div>'
    +'<aside class="archFeedback-contribAside">'
     +'<h3>先看看这些页面</h3>'
     +'<div class="archFeedback-links"><a href="#resources">资源中心 · 官方手册与安装</a><a href="#road">学习路线 · 先确认学到哪</a><a href="#labs">实践中心 · 实验索引与验收契约</a><a href="#portfolio">学习档案 · 我的进度与证据</a><a href="#courses">课程中心 · 技术栈目录</a><a href="#notes">技术笔记 · 导出与复盘</a></div>'
     +'<p class="archFeedback-small">学习记录只在本机；若反馈与进度有关，可自行从页脚导出学习记录，只附相关片段，并先删去不想公开的内容。</p>'
    +'</aside>'
   +'</div>'
  +'</section>'

  +'<section class="archFeedback-sec" aria-labelledby="archFeedbackTplTitle">'
   +'<div class="archFeedback-secHead"><h2 id="archFeedbackTplTitle">GitHub Issue 模板：仓库已有两种，另附内容修正建议</h2><p>仓库已在 <code>.github/ISSUE_TEMPLATE/</code> 提供两种表单；点击上面的表单按钮会直接打开对应模板。下面的正文模板与预填链接可作为补充，不依赖表单是否启用。</p></div>'
   +'<div class="archFeedback-tplGrid">'
    +'<article class="archFeedback-tpl"><b>内容纠错 / 报错</b><small>已有：content-error.yml · 标题前缀「[纠错]」</small><p>必填：页面路由或课名；问题类型；期望看到什么；实际看到什么；隐私确认。选填：环境（浏览器 / 版本 / 板卡）；这条反馈属于哪类证据（文档或链接 / 网页模拟 / 本机命令 / 外站仿真 / 真实硬件实测 / 尚不确定）。</p></article>'
    +'<article class="archFeedback-tpl"><b>学习提问 / 路线建议</b><small>已有：question.yml · 标题前缀「[提问]」</small><p>必填：相关页面 / 课程 / 实验；你想完成什么。选填：已尝试的方法与结果；正在走的路线。本站没有实时答疑，请写清已看到哪里、试过什么。</p></article>'
    +'<article class="archFeedback-tpl"><b>内容修正（建议补充，可选）</b><small>尚未单独建表：可复用「内容纠错 / 报错」或直接 PR</small><p>建议字段：修正类型；文件或页面路由；旧 ID / 锚点；原文；建议改为；依据（手册页码 / 实测条件 / 命令输出）；不复制第三方版权内容与保留旧 ID / 进度的确认。</p></article>'
   +'</div>'
   +'<p class="archFeedback-small">模板可能随维护调整，字段以仓库 <code>.github/ISSUE_TEMPLATE/</code> 当前文件为准；本页的正文模板与预填链接仍可继续使用。若模板字段与上方不同，以表单必填项为准，把缺的信息补在正文里即可。</p>'
  +'</section>'

  +'<section class="archFeedback-sec archFeedback-governance" aria-labelledby="archFeedbackGovTitle">'
   +'<h2 id="archFeedbackGovTitle">治理约定</h2>'
   +'<ul class="archFeedback-rules">'
    +'<li><b>不承诺实时回复：</b>处理与回复取决于维护者空闲时间，没有固定时限或 SLA；请勿重复刷屏。修复以仓库提交与 Issue 状态为准。</li>'
    +'<li><b>不伪造社区与活动：</b>本站没有账号、评论区、论坛、报名、证书或线上共学，也不展示虚构的活动、排行榜、学员评价或就业数据；未来如有真实活动，会单独标注日期、主办方与报名来源。</li>'
    +'<li><b>不收集、不上传：</b>本页没有表单提交与统计脚本；复制模板只写入剪贴板；点外链后由 GitHub 按其规则处理，请先阅读其隐私条款并自行脱敏。</li>'
    +'<li><b>内容会过时：</b>课程、命令、外站工具与链接可能随版本变化；发现过时就按报错/勘误模板反馈，并写明核对日期与所依据的版次。</li>'
   +'</ul>'
   +'<div class="archFeedback-foot"><b>一句话：</b>先搜索和复习，再带着路由、题号、环境、期望 vs 实际与已排除项来提 Issue；欢迎修正内容，但请尊重版权、保留旧 ID 与进度，也请如实区分仿真与实测。</div>'
  +'</section>'
 +'</section>';
}

function archFeedbackPage(){
 const html=archFeedbackHTML();
 try{
  let root=null;
  try{if(typeof app!=='undefined'&&app)root=app}catch(e){}
  if(!root){
   try{root=typeof document!=='undefined'&&document&&typeof document.querySelector==='function'?document.querySelector('#app'):null}catch(e){}
  }
  if(root)root.innerHTML=html;
 }catch(e){}
 return html;
}
