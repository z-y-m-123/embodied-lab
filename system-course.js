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
function sysSearchItems(){return [['system','系统课程实验册','课程实践','编程 Linux ROS 机器人 具身智能 交互实验'],['system/sources','中文资料索引','资料','官方中文 手册 译本 英文'],...sysGroups.map(g=>['system/'+g[0],g[1]+' · 系统实验','专项课程',g[2]+' '+g[3]]),...sysLessons.map(l=>['system/'+l.id,l.title,'系统实验 · '+sysGroupById[l.group][1],l.pre+' '+l.explain])]}
function sysEntry(){return '<section class="sysEntry"><div><h2>系统课程实验册</h2><p>按技术栈学习，每个知识点独立实验；配套真实操作、代码、验收与排错。</p></div><a class="edBtn filled" href="#system">进入 '+sysLessons.length+' 节实验 →</a></section>'}
function sysLink(id){return '<a href="#system/'+id+'">'+sysEsc(sysById[id].title)+'</a>'}
function sysRefLinks(ids,expand=true){const alternatives={c:['ccn'],mr:['mrcn'],cv:['cvcn'],torch:['d2l'],st:['stcn','stide']};if(expand)ids=[...new Set(ids.flatMap(k=>[...(alternatives[k]||[]),k]))];return '<ul class="sysRefs">'+ids.map(id=>{const r=sysRefs[id];return '<li><a target="_blank" rel="noopener noreferrer" href="'+sysEsc(r[1])+'">'+sysEsc(r[0])+'</a><span>'+sysEsc(r[2])+' · '+sysEsc(r[3])+'</span></li>'}).join('')+'</ul>'}
const sysGroupOut={
 program:'交付：一个可运行的数据采集与解析程序，附正常、边界、故障输入与 Git 提交。',
 linux:'交付：一份上位机排错报告，含进程、权限、日志、编译与设备接口的命令输出。',
 ros:'交付：两个可通信节点、一份 QoS 失败复现、TF 变换证据与可重复 rosbag。',
 robot:'交付：一份运动学/控制/估计/规划的 Python 实验报告；对照真值、边界及不可达测试。',
 ai:'交付：一份数据→训练→评估→端侧部署预算报告，含独立测试集、指标、延迟和失效策略。'
};
const sysCoverage=[
 ['program','后续还需补：动态分配、C++ 对象/RAII、Python 异常与单元测试。'],
 ['linux','后续还需补：内核配置和 BSP、systemd、驱动编写、网络抓包与性能剖析。'],
 ['ros','后续还需补：包与 launch、Xacro、Lifecycle、Nav2、MoveIt 2、DDS 与时间同步。'],
 ['robot','后续还需补：齐次变换 SE(3)、多关节动力学、系统辨识、EKF、真实 SLAM、A*、轨迹跟踪与碰撞。'],
 ['ai','后续还需补：CNN/Transformer、相机标定全过程、检测评估 mAP、模仿/强化学习实际训练、VLA/世界模型、实际端侧部署。']
];
function sysPage(id){
 sysState=null;
 if(id==='sources'){
  app.innerHTML='<section class="sysCourse"><a href="#system">← 系统实验册</a><h1>中文资料与官方原文</h1><p>优先使用官方中文或上游维护的译文。厂商中文网站不意味着每份 PDF 都是中文，社区教程也不等同官方手册；按芯片、发行版及软件版本核对。未确认有对应官方中文版的资料保留英文原文。</p><h2>官方中文 / 上游中文 / 厂商中文入口</h2>'+sysRefLinks(['python','git','kernel','freertos','freertosschedule','stcn','stide','eda'],false)+'<h2>中文社区参考与作者教材</h2>'+sysRefLinks(['jx','fish','ccn','d2l','cvcn','mrcn'],false)+'<h2>官方英文 / 作者原文与技术参考</h2>'+sysRefLinks(['st','c','ubuntu','ros','mr','cv','torch','lerobot'],false)+'</section>';return;
 }
 if(!id||(!Object.hasOwn(sysById,id)&&!Object.hasOwn(sysGroupById,id))){
  app.innerHTML='<section class="sysCourse"><a href="#labs">← 实践中心</a><h1>系统课程实验册</h1><p>从编程基础到具身智能：按先后关系学习，不规定每天进度。先做网页模型建立直觉，再运行本机程序或实物，留下可复现证据。</p><div class="sysEntryActions"><a class="edBtn filled" href="#system/program">零基础先学编程</a><a class="edBtn" href="#system/sources">中文资料与官方原文</a><a class="edBtn" href="#stm32">STM32 专项</a><a class="edBtn" href="#analog">数模电专项</a><a class="edBtn" href="#make">EDA 与制作</a></div><div class="sysGroups">'+sysGroups.map(g=>{let ls=sysLessons.filter(e=>e.group===g[0]);return '<article><h2><a href="#system/'+g[0]+'">'+sysEsc(g[1])+'</a> <small>'+ls.length+' 节</small></h2><p>'+sysEsc(g[3])+'</p><p class="sysSequence">'+sysEsc(g[4])+'</p><a href="#system/'+ls[0].id+'">从第一节开始 →</a><p>'+sysEsc(sysGroupOut[g[0]])+'</p></article>'}).join('')+'</div><h2>覆盖说明</h2><p>本轮 '+sysLessons.length+' 个独立实验，不代表全技术栈已经完课。以下是明确保留的后续补课范围，而不是已完成条目。</p><ul>'+sysCoverage.map(([k,v])=>'<li><b>'+sysEsc(sysGroupById[k][1])+'：</b>'+sysEsc(v)+'</li>').join('')+'</ul><p>嵌入式外设、PCB 和数模电沿用原有专项课程与交互，不改旧题号。</p></section>';return;
 }
 if(Object.hasOwn(sysGroupById,id)){
  let g=sysGroupById[id],ls=sysLessons.filter(e=>e.group===id),next=sysGroups[sysGroups.findIndex(x=>x[0]===id)+1];
  app.innerHTML='<section class="sysCourse"><a href="#system">← 全部系统实验</a><h1>'+sysEsc(g[1])+' · 实验序列</h1><p>'+sysEsc(g[2])+'。'+sysEsc(g[3])+'</p><p class="sysSequence">'+sysEsc(g[4])+'</p><ol class="sysOutline">'+ls.map(l=>'<li><div><a href="#system/'+l.id+'">'+sysEsc(l.title)+'</a><small>前置：'+sysEsc(l.pre)+'</small></div><a class="edBtn" href="#system/'+l.id+'">开始</a></li>').join('')+'</ol><div class="sysEntry"><p>'+sysEsc(sysGroupOut[id])+'</p>'+(next?'<a href="#system/'+next[0]+'">下一专项：'+sysEsc(next[1])+'</a>':'<a href="#capstones">进入项目作品</a>')+'</div><p>'+sysEsc(sysCoverage.find(x=>x[0]===id)[1])+'</p></section>';return;
 }
 const l=sysById[id],g=sysGroupById[l.group],ls=sysLessons.filter(e=>e.group===l.group),i=ls.indexOf(l);
 sysState={id,vals:l.fields.map(f=>f.value),result:null};
 app.innerHTML='<section class="sysCourse"><div class="sysCrumb"><a href="#system">全部实验</a> / <a href="#system/'+l.group+'">'+sysEsc(g[1])+'</a> / '+(i+1)+' / '+ls.length+'</div><h1>'+sysEsc(l.title)+'</h1><p class="sysPre">前置：'+sysEsc(l.pre)+'</p><details class="sysLocalNav"><summary>本专项目录</summary><ol>'+ls.map(v=>'<li>'+sysLink(v.id)+'</li>').join('')+'</ol></details><h2>先理解原理</h2><p>'+sysEsc(l.explain)+'</p><h2>先预测，再修改参数</h2><div class="sysWorkbench"><div class="sysInputs">'+l.fields.map((f,j)=>'<label for="sysVal'+j+'">'+sysEsc(f.label)+' <output id="sysOut'+j+'">'+sysFmt(f.value)+'</output> '+sysEsc(f.unit)+'<input id="sysVal'+j+'" type="range" min="'+f.min+'" max="'+f.max+'" step="'+f.step+'" value="'+f.value+'" oninput="sysChange('+j+',Number(this.value))"><small>'+sysFmt(f.min)+' — '+sysFmt(f.max)+'</small></label>').join('')+'<button onclick="sysReset()">恢复默认</button><p>先写下预期，再改一个变量。图和数值由同一个模型计算。</p><label for="sysPrediction">我的预测 / 排错发现</label><textarea id="sysPrediction" placeholder="我改了什么？预计怎样？"></textarea></div><div id="sysResult" aria-live="polite"></div></div><h2>到实际环境验证</h2><p>'+sysEsc(l.task)+'</p><div class="sysCodeHead"><b>代码或命令</b><button onclick="sysCopy()">复制</button><span id="sysCopyMsg" aria-live="polite"></span></div><pre class="sysCode"><code>'+sysEsc(l.code)+'</code></pre><div class="sysCheck"><b>验收标准</b><p>'+sysEsc(l.expect)+'</p><b>容易踩的坑</b><p>'+sysEsc(l.trap)+'</p></div><h2>理解自测</h2><p>'+sysEsc(l.quiz[0])+'</p><div class="sysChoices">'+l.quiz[1].map((v,j)=>'<button onclick="sysAnswer('+j+')">'+sysEsc(v)+'</button>').join('')+'</div><p id="sysAnswer" aria-live="polite"></p><h2>记录练习证据</h2><p>保存的是网页模型与个人记录，不自动标记学习完成。实测时自己追加运行环境、原始读数和截图。</p><button onclick="sysSave()">保存本次模型和预测到技术笔记</button> <a href="#notes">查看笔记</a><p id="sysMsg" aria-live="polite"></p><h2>资料与继续学</h2>'+sysRefLinks(l.refs)+'<div class="sysNext">'+(i?'<a href="#system/'+ls[i-1].id+'">← 上一节：'+sysEsc(ls[i-1].title)+'</a>':'<a href="#system/'+l.group+'">← 专项目录</a>')+(i+1<ls.length?'<a class="edBtn filled" href="#system/'+ls[i+1].id+'">下一节：'+sysEsc(ls[i+1].title)+' →</a>':'<a class="edBtn filled" href="#system/'+l.group+'">完成专项后核对交付 →</a>')+'</div></section>';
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
  return '<div class="sysGraphic"><svg role="img" aria-label="二维坐标示意，横纵等比例" viewBox="0 0 320 270"><line x1="16" y1="135" x2="304" y2="135" stroke="currentColor" opacity=".4"/><line x1="160" y1="10" x2="160" y2="260" stroke="currentColor" opacity=".4"/><text x="304" y="128" fill="currentColor" font-size="11">x</text><text x="167" y="15" fill="currentColor" font-size="11">y</text>'+(v.connect?'<polyline points="'+points.map(pt).join(' ')+'" stroke="#0f766e" stroke-width="3" fill="none"/>':'')+(v.rays?points.slice(1).map((p,i)=>'<line x1="'+x(points[0])+'" y1="'+y(points[0])+'" x2="'+x(p)+'" y2="'+y(p)+'" stroke="'+palette[i%palette.length]+'" stroke-width="2.5"/>').join(''):'')+points.map((p,i)=>'<circle cx="'+x(p)+'" cy="'+y(p)+'" r="'+(i===points.length-1?5:3)+'" fill="'+palette[i%palette.length]+'"/>'+((v.labels||[])[i]?'<text x="'+(x(p)+6)+'" y="'+(y(p)-7)+'" fill="currentColor" font-size="10">'+sysEsc(v.labels[i])+'</text>':'')).join('')+'</svg><small>坐标等比例 · 当前显示范围约 ±'+sysFmt(extent)+' 单位 · 数值以状态表为准</small></div>';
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
function sysPaint(){if(!sysState)return;const l=sysById[sysState.id],r=sysCompute(l.id,sysState.vals);sysState.result=r;if(!r)return;$('#sysResult').innerHTML='<div class="sysMetrics">'+r.rows.map(([k,x,u])=>'<div><small>'+sysEsc(k)+'</small><strong>'+sysEsc(sysFmt(x))+'</strong><span>'+sysEsc(u||'')+'</span></div>').join('')+'</div>'+sysPlot(r.visual)+'<details open class="sysTrace"><summary>计算过程 / 事件顺序</summary><ol>'+r.flow.map(t=>'<li>'+sysEsc(t)+'</li>').join('')+'</ol></details>'}
function sysChange(i,v){if(!sysState)return;const vals=sysState.vals.slice();vals[i]=v;if(!sysCompute(sysState.id,vals))return;sysState.vals=vals;$('#sysOut'+i).textContent=sysFmt(v);sysPaint()}
function sysReset(){if(!sysState)return;const l=sysById[sysState.id];sysState.vals=l.fields.map(f=>f.value);l.fields.forEach((f,i)=>{$('#sysVal'+i).value=String(f.value);$('#sysOut'+i).textContent=sysFmt(f.value)});sysPaint()}
function sysAnswer(i){if(!sysState)return;let q=sysById[sysState.id].quiz;$('#sysAnswer').textContent=(i===q[2]?'正确。':'再看看模型。')+q[3]}
async function sysCopy(){if(!sysState)return;try{await navigator.clipboard.writeText(sysById[sysState.id].code);$('#sysCopyMsg').textContent='已复制'}catch(e){$('#sysCopyMsg').textContent='请选中代码手动复制'}}
function sysSave(){if(!sysState||!sysState.result)return;let p=$('#sysPrediction').value.trim();if(!p){$('#sysMsg').textContent='请先写预测或发现。';return}let l=sysById[sysState.id],r=sysState.result;if(Number.isInteger(state.draft?.edit))state.draft.edit++;state.notes.unshift({title:'系统实验 · '+l.title,date:new Date().toLocaleDateString(),body:['证据环境：网页教学模型（非硬件实测）','预测 / 发现：'+p,'参数：'+l.fields.map((f,i)=>f.label+' = '+sysState.vals[i]+' '+f.unit).join('；'),'输出：'+r.rows.map(([k,v,u])=>k+' = '+sysFmt(v)+' '+u).join('；'),'实际验收：'+l.expect,'下一步：'+l.task].join('\n')});save();$('#sysMsg').textContent='已追加技术笔记；未修改课程成绩。'}
function sysGroupStrip(id){
 const map={code:['program'],math:['robot'],linux:['linux','ros'],control:['robot'],robot:['robot'],ai:['ai']},groups=map[id]||[];
 return groups.length?'<div class="kitLinks">'+groups.map(g=>'<a href="#system/'+g+'">'+sysEsc(sysGroupById[g][1])+' · 完整实验序列</a>').join('')+'</div>':'';
}
function sysUnitStrip(i){
 const map={0:'code',1:'math',6:'linux',7:'linux',8:'control',9:'robot',10:'robot',11:'ai',12:'ai',13:'ai'};
 return sysGroupStrip(map[i]);
}
