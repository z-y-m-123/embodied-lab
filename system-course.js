// Systematic practice modules. Only explicit Save writes existing notes; no new score keys.
const sysById=Object.fromEntries(sysLessons.map(l=>[l.id,l]));
const sysGroupById=Object.fromEntries(sysGroups.map(g=>[g[0],g]));
const sysEsc=s=>safe(s).replaceAll('"','&quot;').replaceAll("'",'&#39;');
const sysFmt=v=>typeof v==='number'?String(Number(v.toPrecision(7))):String(v);
let sysState=null;
function sysCompute(id,values){
 const l=Object.hasOwn(sysById,id)?sysById[id]:null;if(!l||!Array.isArray(values)||values.length!==l.fields.length)return null;
 if(!values.every((v,i)=>{const f=l.fields[i];return Number.isFinite(v)&&v>=f.min-1e-8&&v<=f.max+1e-8&&Math.abs((v-f.min)/f.step-Math.round((v-f.min)/f.step))<1e-6}))return null;
 return l.solve(values);
}
function sysSearchItems(){return [['system','系统课程实验册','课程实践','编程 Linux ROS 机器人 具身智能 交互实验'],['system/linux-workshop','Linux 动手实训 · 从零到字符设备','专项课程','环境 Ubuntu VM C 应用 驱动 字符设备 源码 下载'],['system/field-course','原创工程实训 · 巡检机器人','工程项目','编程 MCU Linux ROS 控制 训练 代码 复现'],['system/universities','国际大学公开课','资料','MIT Cornell Harvard Cambridge Northwestern Stanford Berkeley ETH YouTube'],['system/sources','中文资料索引','资料','官方中文 手册 译本 英文'],...sysGroups.map(g=>['system/'+g[0],g[1]+' · 系统实验','专项课程',g[2]+' '+g[3]]),...sysLessons.map(l=>['system/'+l.id,l.title,'系统实验 · '+sysGroupById[l.group][1],l.pre+' '+l.explain])]}
function sysEntry(){return '<section class="sysEntry"><div><h2>系统课程实验册</h2><p>按技术栈学习，每个知识点独立实验；配套真实操作、代码、验收与排错。</p></div><a class="edBtn filled" href="#system">进入 '+sysLessons.length+' 节实验 →</a></section>'}
function sysLink(id){return '<a href="#system/'+id+'">'+sysEsc(sysById[id].title)+'</a>'}
function sysRefLinks(ids,expand=true){const alternatives={c:['ccn'],mr:['mrcn'],cv:['cvcn'],torch:['d2l'],torchmodels:['d2l'],kernel:['ask'],kbuild:['ask'],st:['stcn','stide']};if(expand)ids=[...new Set(ids.flatMap(k=>[...(alternatives[k]||[]),k]))];return '<ul class="sysRefs">'+ids.map(id=>{const r=sysRefs[id];return '<li><a target="_blank" rel="noopener noreferrer" href="'+sysEsc(r[1])+'">'+sysEsc(r[0])+'</a><span>'+sysEsc(r[2])+' · '+sysEsc(r[3])+'</span></li>'}).join('')+'</ul>'}
const sysGroupOut={
 program:'交付：一个可运行的数据采集与解析程序，附正常、边界、故障输入与 Git 提交。',
 linux:'交付：一份上位机排错报告，含进程、权限、日志、编译与设备接口的命令输出。',
 ros:'交付：两个可通信节点、一份 QoS 失败复现、TF 变换证据与可重复 rosbag。',
 robot:'交付：一份运动学/控制/估计/规划的 Python 实验报告；对照真值、边界及不可达测试。',
 ai:'交付：一份数据→训练→评估→端侧部署预算报告，含独立测试集、指标、延迟和失效策略。'
};
const sysCoverage=[
 ['program','后续深化：模板/泛型、智能指针进阶、C++ 并发内存模型、异常策略、Python 单元测试和完整多文件工程。'],
 ['linux','已加入 Linux 应用与字符设备源码实训；真实内核构建/加载需学员 VM 验证，后续深化板级移植、IRQ/DMA、systemd、网络抓包与 SoC 性能。'],
 ['ros','后续深化：完整功能包源码与 CI、Xacro、Lifecycle 状态机、Nav2/MoveIt 2 实际集成、时钟同步、ros2_control。'],
 ['robot','后续深化：SO(3)/SE(3) 完整三维位姿、机器人动力学辨识、完整 EKF/SLAM、轨迹跟踪、全身碰撞和 MPC。'],
 ['ai','后续深化：实际 CNN/Transformer 训练、相机标定全过程、COCO mAP、模仿/RL/VLA 实机数据与端侧部署；当前 VLA/世界模型为教学模型。']
];
function sysPage(id){
 sysState=null;lwState=null;
 if(id==='linux-workshop'){lwLanding();return;}
 if(id==='field-course'){fieldLanding();return;}
 if(id==='universities'){fieldUniversity();return;}
 if(id==='sources'){
  app.innerHTML='<section class="sysCourse"><a href="#system">← 系统实验册</a><h1>中文资料与官方原文</h1><p><a href="#system/universities">国际大学公开课与 YouTube 视频入口 →</a></p><p>优先使用官方中文或上游维护的译文。厂商中文网站不意味着每份 PDF 都是中文，社区教程也不等同官方手册；按芯片、发行版及软件版本核对。未确认有对应官方中文版的资料保留英文原文。</p><h2>官方中文 / 上游中文 / 厂商中文入口</h2>'+sysRefLinks(['python','git','kernel','freertos','freertosschedule','stcn','stide','eda'],false)+'<h2>中文社区参考与作者教材</h2>'+sysRefLinks(['jx','ask','lwask','lwtuna','fish','ccn','d2l','cvcn','mrcn'],false)+'<h2>官方英文 / 作者原文与技术参考</h2>'+sysRefLinks(['st','c','raii','cmake','ubuntu','lwubuntu','lwiso','lwvirtual','lwman','lwterm','lwgdb','lwmisc','lwdt','kbuild','uboot','buildroot','ros','nav2','moveit','gazebo','mr','mrdyn','cv','torch','torchmodels','lerobot','lerobottrain'],false)+'</section>';return;
 }
 if(!id||(!Object.hasOwn(sysById,id)&&!Object.hasOwn(sysGroupById,id))){
  app.innerHTML='<section class="sysCourse"><a href="#labs">← 实践中心</a><h1>系统课程实验册</h1><p>从编程基础到具身智能：按先后关系学习，不规定每天进度。先做网页模型建立直觉，再运行本机程序或实物，留下可复现证据。</p><div class="sysEntryActions"><a class="edBtn filled" href="#system/program">零基础先学编程</a><a class="edBtn" href="#system/sources">中文资料与官方原文</a><a class="edBtn" href="#stm32">STM32 专项</a><a class="edBtn" href="#analog">数模电专项</a><a class="edBtn" href="#make">EDA 与制作</a><a class="edBtn" href="#system/universities">国际大学公开课</a></div>'+fieldEntry()+'<div class="sysGroups">'+sysGroups.map(g=>{let ls=sysLessons.filter(e=>e.group===g[0]);return '<article><h2><a href="#system/'+g[0]+'">'+sysEsc(g[1])+'</a> <small>'+ls.length+' 节 · '+ls.filter(l=>l.level==='advanced').length+' 进阶'+(g[0]==='linux'?' · '+lwLessons.length+' 逐步实训':'')+'</small></h2><p>'+sysEsc(g[3])+'</p><p class="sysSequence">'+sysEsc(g[4])+'</p><a href="#system/'+ls[0].id+'">从第一节开始 →</a><p>'+sysEsc(sysGroupOut[g[0]])+'</p></article>'}).join('')+'</div><h2>覆盖说明</h2><p>共 '+sysLessons.length+' 个独立实验，不代表全技术栈已经完课。以下是明确保留的后续补课范围，而不是已完成条目。</p><ul>'+sysCoverage.map(([k,v])=>'<li><b>'+sysEsc(sysGroupById[k][1])+'：</b>'+sysEsc(v)+'</li>').join('')+'</ul><p>嵌入式外设、PCB 和数模电沿用原有专项课程与交互，不改旧题号。</p></section>';return;
 }
 if(Object.hasOwn(sysGroupById,id)){
  let g=sysGroupById[id],ls=sysLessons.filter(e=>e.group===id),next=sysGroups[sysGroups.findIndex(x=>x[0]===id)+1];
  app.innerHTML='<section class="sysCourse"><a href="#system">← 全部系统实验</a><h1>'+sysEsc(g[1])+' · 实验序列</h1><p>'+sysEsc(g[2])+'。'+sysEsc(g[3])+'</p><p class="sysSequence">'+sysEsc(g[4])+'</p>'+(id==='linux'?lwEntry():'')+fieldEntry()+sysGroupGuide(id)+sysOutline(ls)+'<div class="sysEntry"><p>'+sysEsc(sysGroupOut[id])+'</p>'+(next?'<a href="#system/'+next[0]+'">下一专项：'+sysEsc(next[1])+'</a>':'<a href="#capstones">进入项目作品</a>')+'</div><p>'+sysEsc(sysCoverage.find(x=>x[0]===id)[1])+'</p></section>';return;
 }
 const l=sysById[id],g=sysGroupById[l.group],ls=sysLessons.filter(e=>e.group===l.group),i=ls.indexOf(l);
 if(l.workshop){lwPage(l);return;}
 sysState={id,vals:l.fields.map(f=>f.value),result:null};
 app.innerHTML='<section class="sysCourse"><div class="sysCrumb"><a href="#system">全部实验</a> / <a href="#system/'+l.group+'">'+sysEsc(g[1])+'</a> / '+(i+1)+' / '+ls.length+'</div><h1>'+sysEsc(l.title)+'</h1>'+(l.level==='advanced'?'<p class="sysLevel">进阶工程实训 · 概念、失败复现与证据</p>':'')+'<p class="sysPre">前置：'+sysEsc(l.pre)+'</p><details class="sysLocalNav"><summary>本专项目录</summary><ol>'+ls.map(v=>'<li>'+sysLink(v.id)+'</li>').join('')+'</ol></details><h2>先理解原理</h2><p>'+sysEsc(l.explain)+'</p><h2>先预测，再修改参数</h2><div class="sysWorkbench"><div class="sysInputs">'+l.fields.map((f,j)=>'<label for="sysVal'+j+'">'+sysEsc(f.label)+' <output id="sysOut'+j+'">'+sysFmt(f.value)+'</output> '+sysEsc(f.unit)+'<input id="sysVal'+j+'" type="range" min="'+f.min+'" max="'+f.max+'" step="'+f.step+'" value="'+f.value+'" oninput="sysChange('+j+',Number(this.value))"><small>'+sysFmt(f.min)+' — '+sysFmt(f.max)+'</small></label>').join('')+'<button onclick="sysReset()">恢复默认</button><p>先写下预期，再改一个变量。图和数值由同一个模型计算。</p><label for="sysPrediction">我的预测 / 排错发现</label><textarea id="sysPrediction" placeholder="我改了什么？预计怎样？"></textarea></div><div id="sysResult" aria-live="polite"></div></div><h2>到实际环境验证</h2><p>'+sysEsc(l.task)+'</p><div class="sysCodeHead"><b>代码或命令</b><button onclick="sysCopy()">复制</button><span id="sysCopyMsg" aria-live="polite"></span></div><pre class="sysCode"><code>'+sysEsc(l.code)+'</code></pre><div class="sysCheck"><b>验收标准</b><p>'+sysEsc(l.expect)+'</p><b>容易踩的坑</b><p>'+sysEsc(l.trap)+'</p></div>'+sysAdvancedChecks(l)+'<h2>理解自测</h2><p>'+sysEsc(l.quiz[0])+'</p><div class="sysChoices">'+l.quiz[1].map((v,j)=>'<button onclick="sysAnswer('+j+')">'+sysEsc(v)+'</button>').join('')+'</div><p id="sysAnswer" aria-live="polite"></p><h2>记录练习证据</h2><p>保存的是网页模型与个人记录，不自动标记学习完成。实测时自己追加运行环境、原始读数和截图。</p><button onclick="sysSave()">保存本次模型和预测到技术笔记</button> <a href="#notes">查看笔记</a><p id="sysMsg" aria-live="polite"></p><h2>资料与继续学</h2>'+sysRefLinks(l.refs)+'<div class="sysNext">'+(i?'<a href="#system/'+ls[i-1].id+'">← 上一节：'+sysEsc(ls[i-1].title)+'</a>':'<a href="#system/'+l.group+'">← 专项目录</a>')+(i+1<ls.length?'<a class="edBtn filled" href="#system/'+ls[i+1].id+'">下一节：'+sysEsc(ls[i+1].title)+' →</a>':'<a class="edBtn filled" href="#system/'+l.group+'">完成专项后核对交付 →</a>')+'</div></section>';
 sysPaint();
}
function sysPlot(v){
 const palette=['#0f766e','#d97706','#2563eb','#a21caf'];
 if(v.series){
  const all=v.series.flatMap(s=>s.values),lo=Math.min(0,...all),hi=Math.max(0,...all),range=hi-lo||1,W=360,H=185,px=i=>36+i*(W-48)/Math.max(1,v.series[0].values.length-1),py=y=>H-26-(y-lo)*(H-40)/range;
  let lines=Array.from({length:5},(_,i)=>{let y=lo+(hi-lo)*i/4;return '<line x1="36" x2="'+(W-12)+'" y1="'+py(y)+'" y2="'+py(y)+'" stroke="currentColor" opacity=".15"/><text x="30" y="'+(py(y)+3)+'" text-anchor="end" font-size="9" fill="currentColor">'+sysEsc(sysFmt(y))+'</text>'}).join('');
  return '<div class="sysGraphic"><svg role="img" aria-label="模型曲线" viewBox="0 0 360 185">'+lines+v.series.map((s,i)=>'<polyline fill="none" stroke="'+palette[i%palette.length]+'" stroke-width="2.5" stroke-linejoin="round" points="'+s.values.map((y,j)=>px(j)+','+py(y)).join(' ')+'"/>').join('')+'<text x="198" y="179" text-anchor="middle" fill="currentColor" font-size="10">'+sysEsc(v.unit||'样本')+'</text></svg><div class="sysLegend">'+v.series.map((s,i)=>'<span><i style="background:'+palette[i%palette.length]+'"></i>'+sysEsc(s.name)+'</span>').join('')+'</div></div>';
 }
 if(v.xy){
  const points=v.xy,extent=Math.max(1,...points.flat().map(Math.abs))*1.22,W=320,H=270,scale=110/extent,x=p=>160+p[0]*scale,y=p=>135-p[1]*scale,pt=p=>x(p)+','+y(p);
  return '<div class="sysGraphic"><svg role="img" aria-label="二维坐标示意，横纵等比例" viewBox="0 0 320 270"><line x1="16" y1="135" x2="304" y2="135" stroke="currentColor" opacity=".4"/><line x1="160" y1="10" x2="160" y2="260" stroke="currentColor" opacity=".4"/><text x="304" y="128" fill="currentColor" font-size="11">x</text><text x="167" y="15" fill="currentColor" font-size="11">y</text>'+(v.circles||[]).map(([cx,cy,r])=>'<circle cx="'+x([cx,cy])+'" cy="'+y([cx,cy])+'" r="'+r*scale+'" fill="#dc2626" fill-opacity=".1" stroke="#dc2626" stroke-dasharray="4 2"/>').join('')+(v.segments||[]).map(([a,b])=>'<line x1="'+x(points[a])+'" y1="'+y(points[a])+'" x2="'+x(points[b])+'" y2="'+y(points[b])+'" stroke="#0f766e" stroke-width="3"/>').join('')+(v.connect?'<polyline points="'+points.map(pt).join(' ')+'" stroke="#0f766e" stroke-width="3" fill="none"/>':'')+(v.rays?points.slice(1).map((p,i)=>'<line x1="'+x(points[0])+'" y1="'+y(points[0])+'" x2="'+x(p)+'" y2="'+y(p)+'" stroke="'+palette[i%palette.length]+'" stroke-width="2.5"/>').join(''):'')+points.map((p,i)=>'<circle cx="'+x(p)+'" cy="'+y(p)+'" r="'+(i===points.length-1?5:3)+'" fill="'+palette[i%palette.length]+'"/>'+((v.labels||[])[i]?'<text x="'+(x(p)+6)+'" y="'+(y(p)-7)+'" fill="currentColor" font-size="10">'+sysEsc(v.labels[i])+'</text>':'')).join('')+'</svg><small>坐标等比例 · 当前显示范围约 ±'+sysFmt(extent)+' 单位 · 数值以状态表为准</small></div>';
 }
 if(v.rects){
  let w=Math.max(...v.rects.map(a=>a[0]+a[2])),scale=280/w;
  return '<div class="sysGraphic"><svg role="img" aria-label="两个检测框的重叠" viewBox="0 0 320 300">'+v.rects.map((a,i)=>'<rect x="'+(20+a[0]*scale)+'" y="'+(15+a[1]*scale)+'" width="'+a[2]*scale+'" height="'+a[3]*scale+'" fill="'+palette[i]+'" fill-opacity=".18" stroke="'+palette[i]+'" stroke-width="2"/>').join('')+'</svg><div class="sysLegend"><span><i style="background:'+palette[0]+'"></i>真实框</span><span><i style="background:'+palette[1]+'"></i>预测框</span></div></div>';
 }
 if(v.grid)return '<div class="sysGraphic"><div class="sysGrid" style="grid-template-columns:repeat('+v.cols+',1fr)">'+v.grid.map((x,i)=>'<span class="sysTile sysTile-'+x+'" title="('+i%v.cols+','+Math.floor(i/v.cols)+') '+x+'">'+(x==='S'||x==='G'?x:x==='wall'?'■':x==='path'?'•':'')+'</span>').join('')+'</div><small>S 起点 · G 终点 · ■ 障碍 · 绿色/• 路径 · 浅蓝已发现</small></div>';
 if(v.bars){let max=Math.max(1,...v.bars.map(b=>b[1]));return '<div class="sysGraphic sysBars">'+v.bars.map(([n,x])=>'<div><span>'+sysEsc(n)+'</span><div class="sysBar"><i style="width:'+sysClamp(x/max*100,0,100)+'%"></i></div><b>'+sysFmt(x)+'</b></div>').join('')+'</div>'}
 if(v.cells)return '<div class="sysGraphic sysCells">'+v.cells.map(([x,l,hi])=>'<div class="'+(hi?'sysHighlight':'')+'"><small>'+sysEsc(l)+'</small><strong>'+sysEsc(x)+'</strong></div>').join('')+'</div>';
 return '';
}
function sysPaint(){if(!sysState)return;const l=sysById[sysState.id],r=sysCompute(l.id,sysState.vals);sysState.result=r;if(!r)return;$('#sysResult').innerHTML='<div class="sysMetrics">'+r.rows.map(([k,x,u])=>'<div><small>'+sysEsc(k)+'</small><strong>'+sysEsc(sysFmt(x))+'</strong><span>'+sysEsc(u||'')+'</span></div>').join('')+'</div>'+sysPlot(r.visual)+'<details open class="sysTrace"><summary>计算过程 / 事件顺序</summary><ol>'+r.flow.map(t=>'<li>'+sysEsc(t)+'</li>').join('')+'</ol></details>';if(l.workshop)lwTracePaint()}
function sysChange(i,v){if(!sysState)return;const vals=sysState.vals.slice();vals[i]=v;if(!sysCompute(sysState.id,vals))return;sysState.vals=vals;$('#sysOut'+i).textContent=sysFmt(v);sysPaint()}
function sysReset(){if(!sysState)return;const l=sysById[sysState.id];sysState.vals=l.fields.map(f=>f.value);l.fields.forEach((f,i)=>{$('#sysVal'+i).value=String(f.value);$('#sysOut'+i).textContent=sysFmt(f.value)});sysPaint()}
function sysAnswer(i){if(!sysState)return;if(sysById[sysState.id].workshop){lwAnswer(0,i);return}let q=sysById[sysState.id].quiz;$('#sysAnswer').textContent=(i===q[2]?'正确。':'再看看模型。')+q[3]}
async function sysCopy(){if(!sysState)return;try{await navigator.clipboard.writeText(sysById[sysState.id].code);$('#sysCopyMsg').textContent='已复制'}catch(e){$('#sysCopyMsg').textContent='请选中代码手动复制'}}
function sysSave(){if(!sysState||!sysState.result)return;let p=$('#sysPrediction').value.trim();if(!p){$('#sysMsg').textContent='请先写预测或发现。';return}let l=sysById[sysState.id],r=sysState.result;if(Number.isInteger(state.draft?.edit))state.draft.edit++;state.notes.unshift({title:'系统实验 · '+l.title,date:new Date().toLocaleDateString(),body:['证据环境：网页教学模型（非硬件实测）','预测 / 发现：'+p,'参数：'+l.fields.map((f,i)=>f.label+' = '+sysState.vals[i]+' '+f.unit).join('；'),'输出：'+r.rows.map(([k,v,u])=>k+' = '+sysFmt(v)+' '+u).join('；'),'实际验收：'+l.expect,'下一步：'+l.task,...(l.checks?['进阶交付证据：'+l.checks.join('；')]:[])].join('\n')});save();$('#sysMsg').textContent='已追加技术笔记；未修改课程成绩。'}
function sysGroupStrip(id){
 const map={code:['program'],math:['robot'],linux:['linux','ros'],control:['robot'],robot:['robot'],ai:['ai']},groups=map[id]||[];
 return groups.length?'<div class="kitLinks">'+groups.map(g=>'<a href="#system/'+g+'">'+sysEsc(sysGroupById[g][1])+' · 完整实验序列</a>').join('')+'</div>':'';
}
function sysUnitStrip(i){
 const map={0:'code',1:'math',6:'linux',7:'linux',8:'control',9:'robot',10:'robot',11:'ai',12:'ai',13:'ai'};
 return sysGroupStrip(map[i]);
}
function sysOutline(ls){
 const row=l=>'<li><div><a href="#system/'+l.id+'">'+sysEsc(l.title)+'</a><small>前置：'+sysEsc(l.pre)+'</small></div><a class="edBtn" href="#system/'+l.id+'">开始</a></li>';
 const core=ls.filter(l=>!l.level),adv=ls.filter(l=>l.level==='advanced'),work=ls.filter(l=>l.level==='workshop'),field=ls.filter(l=>l.level==='project');
 return '<h2>基础序列 · '+core.length+' 节</h2><ol class="sysOutline">'+core.map(row).join('')+'</ol>'+(adv.length?'<h2>进阶工程实训 · '+adv.length+' 节</h2><p>已有基本概念后继续。先完成模型与失败对照，再运行真实工具，提交可重复的记录。</p><ol start="'+(core.length+1)+'" class="sysOutline">'+adv.map(row).join('')+'</ol>':'')+(work.length?'<h2>逐步实训 · '+work.length+' 节</h2><p>推荐零基础按完整实训目录进入。前面 17 节保留为独立概念与进阶复习。</p><a class="edBtn filled" href="#system/linux-workshop">查看分阶段实训目录</a><details class="sysLocalNav"><summary>展开全部实训</summary><ol class="sysOutline">'+work.map(row).join('')+'</ol></details>':'')+(field.length?'<h2>原创工程实训 · '+field.length+' 节</h2><ol class="sysOutline">'+field.map(row).join('')+'</ol>':'');
}
function sysAdvancedChecks(l){return l.checks?'<section class="sysEvidence"><h2>进阶工程交付 · 三步验收</h2><ol>'+l.checks.map(x=>'<li>'+sysEsc(x)+'</li>').join('')+'</ol><small>模型输出是 E2 网页教学证据；本机运行、仿真软件与实物测量分别标注。没有真实环境时记为未实测。</small></section>':''}
function sysGroupGuide(id){
 const guides={
 linux:{title:'中文主课对照 · 韦东山 Linux（百问网）',intro:'不要一开始就移植内核。先在 Ubuntu 虚拟机/本机练 C、终端与应用开发，再按板型学习驱动；有了稳定的板级证据后再移植。课程网站包含付费项目，本实验册不要求购买。',stages:[
 ['入门环境与开发板操作','百问网基础操作；本站先完成进程、权限、日志与编译。','process'],
 ['应用开发','串口、文件、网络、进程线程：能在电脑重复运行。','network'],
 ['驱动开发','先读设备树、字符设备、Kbuild 模块与 IRQ；专用 VM/板卡验证。','module'],
 ['板级系统移植','按板卡 SDK 核对 U-Boot、内核 .config、DTB 与 Buildroot/BusyBox rootfs。','bsp'],
 ['项目验证','保存镜像版本、构建日志、端到端性能与失败复现。','perf']
 ],refs:['ask','kernel','uboot','buildroot']},
 program:{title:'从学习语法到工程',intro:'Windows 可使用 WSL/Ubuntu 或熟悉的本地编译工具；先在独立临时目录验证，不在学习用例里覆盖现有工程。',stages:[['基础','变量、数组、地址与函数。','integer'],['内存和接口','动态分配、RAII 与接口测试。','malloc'],['工程与并发','复现 data race，构建、测试及 GDB。','cmake']],refs:['ccn','cmake','git']},
 ros:{title:'从节点到机器人系统',intro:'本路线按 Ubuntu 22.04 / ROS 2 Humble 教学。新 Gazebo 和 Gazebo Classic 的安装、桥接与包名可能不同；先核对发行版兼容。',stages:[['通信及工具','节点、话题、服务、TF、QoS。','pubsub'],['包与仿真','工作空间、Launch、DDS、仿真时钟。','package'],['系统集成','Nav2 和 MoveIt 2 的地图/规划/反馈。','navcost']],refs:['fish','ros','nav2','moveit','gazebo']},
 robot:{title:'从算例到工程模型',intro:'先用 Python 验证单位、坐标方向与运动学，再学习三维姿态、估计、动力学、规划。用独立真值或留出轨迹检验，不只看动画。',stages:[['运动学与控制','两杆平面、差速、轨迹。','frames'],['三维变换与估计','SE(3)、四元数、Kalman、EKF。','se3'],['规划与多体','A*、多关节耦合，再迁移到仿真实物。','astar']],refs:['mr','mrdyn','python']},
 ai:{title:'从数据到训练与策略上线',intro:'先使用 Python 标准库完成确定性 CPU 示例，不必购买 GPU；需要 PyTorch/LeRobot 时再按实机环境安装。VLA 和世界模型当前是原理和工程约束实验，不冒充大型真实模型训练。',stages:[['数据和度量','成像、检测、评估、划分。','camera'],['训练与模型','卷积、注意力、训练循环。','cnn'],['策略与部署','VLA、世界模型、延迟、精度与失败闸门。','vla']],refs:['d2l','torch','lerobottrain']}
 };
 const g=guides[id];if(!g)return '';
 return '<details class="sysStageGuide" '+(id==='linux'?'open':'')+'><summary>'+sysEsc(g.title)+'</summary><p>'+sysEsc(g.intro)+'</p><ol>'+g.stages.map(([title,desc,lab])=>'<li><b>'+sysEsc(title)+'</b><span>'+sysEsc(desc)+'</span>'+sysLink(lab)+'</li>').join('')+'</ol>'+sysRefLinks(g.refs,false)+'</details>';
}
