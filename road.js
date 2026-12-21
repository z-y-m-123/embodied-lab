// The map stores geometry and navigation only. Progress always comes from the course.
const roadGuidance='按自己的节奏选学，可以跳过熟悉的步骤。答对测验并标记实操完成后，该课计入进度。';
const roadNames={
 '1-5':'目标与反馈','2-5':'刻度与速度','1-6':'循环与边界','3-5':'传感器分压','4-3':'PWM 与编码器','9-6':'车轮里程计','14-5':'过期指令',
 '8-1':'ROS 2 话题','13-3':'帧积压与延迟','6-6':'时钟偏差','10-5':'标定误差','13-5':'算力选型','8-8':'回调阻塞',
 '5-6':'抢占与响应','4-7':'DMA 缓冲区','7-6':'设备树','8-9':'录包与 TF','10-6':'融合权重','12-7':'VLA 动作','14-8':'回归测试'
};
const roadGroups=[
 ['car','小车定点停车',['理解运动','读取信号','反馈控制','项目实践'],['速度换算','模拟编码器'],['start/units','drive']],
 ['debug','独立排查延迟',['追踪消息','判断时效','定位瓶颈','项目实践'],['消息回放','视觉控制链'],['trace','studio/age']],
 ['system','系统验证',['实时任务','设备与日志','算法验证','项目实践'],['策略对照','场景回归'],['bench','studio']],
 ['all','从代码到机器人',['基础工具','软硬件开发','机械与控制','智能机器人']]
];
const roadOverview=()=>['code','math','circuit','mcu','linux','mechanics','control','robot','ai'].map(key=>{
 const [,name,,desc,first]=edAreas.find(t=>t[0]===key);
 return {key,label:name,title:name,desc,href:'courses/'+key,extra:first};
});
function roadModel(i){
 const [key,label,groups,projects,links]=roadGroups[i],plan=routes[i];
 const lessons=plan?plan[3].map((id,k)=>{
  const row=getLesson(id).row;
  const status=learning.scores[id]===0?(learning.done[id]?'已完成':'待实操'):learning.scores[id]>0?'待复习':learning.read[id]?'已读':'未开始';
  return {key:id,label:roadNames[id]||row[0],title:row[0],desc:row[3],href:'unit/'+id,status,tag:'第 '+(k+1)+' 步',done:status==='已完成'};
 }):[];
 const items=plan?[...lessons,...projects.map((label,k)=>({
  key:'project'+k,label,tag:'第 '+(lessons.length+k+1)+' 步',title:label,desc:plan[4+k],href:links[k],project:true
 }))]:roadOverview();
 const cuts=plan?[0,2,4,7,9]:[0,2,5,7,9];
 return {key,label,items,plan,lessons,first:items.find(n=>!n.done),groups:groups.map((label,j)=>({
  key:'group'+j,label,items:items.slice(cuts[j],cuts[j+1])
 }))};
}
function roadPrefs(){return state.routeMapV1??={}}
let roadCleanup=null;
function roadDispose(){roadCleanup?.();roadCleanup=null}
function roadMode(list){
 const p=roadPrefs();p.list=list;
 roadSelect(p.overview?routes.length:learning.path||0)
}
function roadSelect(i){
 roadDispose();
 const p=roadPrefs(),m=roadModel(i),main=$('#rmMain'),list=!!p.list;
 p.overview=!m.plan;
 document.querySelectorAll('[data-road]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.road)===i));
 $('#rmMapBtn').setAttribute('aria-pressed',!list);
 $('#rmListBtn').setAttribute('aria-pressed',list);
 $('#planBody').hidden=!list||!m.plan;
 if(m.plan)pathView(i,m);else save();
 if(list){
  main.innerHTML=m.plan?'':m.groups.map(g=>'<h2>'+g.label+'</h2><div class="edBox">'+edList(g.items.map(n=>[n.href,n.title,n.desc]))+'</div>').join('');
  return
 }
 main.innerHTML=roadShell(m)+(m.plan?'':'<div id="ptOutline"></div>');
 if(main.querySelector('#rmCanvas')?.addEventListener)roadCanvas(m);
}
const roadIcons={
 fit:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5M9 9h6v6H9Z',
 reset:'M3 5v6h6M3 11a9 9 0 1 1 2 7',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',
 focus:'M12 2v4m0 12v4M2 12h4m12 0h4M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z'
};
function roadTool(k,title,caption=''){
 return '<button data-tool="'+k+'" aria-label="'+title+'" title="'+title+'"><svg class="edIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="'+roadIcons[k]+'"/></svg>'+caption+'</button>'
}
function roadDetail(n){
 const side=n.extra?'<a href="#'+n.extra+'">第一课</a>':'';
 return '<div><small>'+[n.tag,n.status].filter(Boolean).join('　·　')+'</small><h3>'+safe(n.title)+'</h3><p>'+safe(n.desc)+'</p></div><div class="rmGo">'+side+'<a class="edBtn filled" href="#'+n.href+'">'+(n.extra?'进入学科':n.project?'打开练习':n.done?'回顾课程':'进入课程')+'</a></div>'
}
function roadShell(m){
 const done=m.lessons.filter(d=>d.done).length;
 return `<div class="rmBoard">
 <div class="rmBar"><strong>${m.plan?'课程已完成 '+done+' / '+m.lessons.length:'九大学习方向'}</strong>
 <div class="rmTools">${roadTool('minus','缩小')}<output id="rmPercent" aria-label="缩放比例">100%</output>${roadTool('plus','放大')}${roadTool('fit','适应画布','<span>全览</span>')}${roadTool('focus',m.plan?'定位下一项':'定位起点')}${roadTool('reset','恢复本图默认布局','<span>重置</span>')}</div></div>
 <div id="rmCanvas" role="region" tabindex="0" aria-label="可拖动的学习路线" aria-describedby="rmHint"><div id="rmWorld"><svg aria-hidden="true"></svg><div id="rmNodes"></div></div></div>
 <div id="rmHint">拖动节点或画布 · 滚轮或双指缩放 · 点分支折叠 · 点课程看任务</div>
 <div id="rmDetail" aria-live="polite">${roadDetail(m.first)}</div></div>
 <p class="rmNote">${m.plan?(m.key==='car'?'第一次写程序？先学<a href="#start/print">零基础预备课</a>。':'')+roadGuidance:'选择一个方向查看课程，或从第一课开始。'}布局保存在当前浏览器。</p>`
}

// Positions are in diagram coordinates. Zooming and panning never change them.
const roadLimit=(v,min,max)=>Math.min(max,Math.max(min,v));
function roadLayout(m,narrow){
 const nodes=[{key:'root',x:narrow?172:530,y:narrow?37:207,w:184,h:narrow?56:86,label:m.label}];
 let y=86;
 m.groups.forEach((g,j)=>{
  const left=j<2,sign=left?-1:1,span=narrow?51:68;
  const cy=narrow?y+(g.items.length-1)*span/2+21:j%2?306:108;
  nodes.push({key:g.key,parent:'root',x:narrow?73:530+sign*225,y:cy,w:narrow?112:144,h:48,group:j,label:g.label});
  g.items.forEach((item,k)=>{
   nodes.push({key:item.key,parent:g.key,x:narrow?254:530+sign*420,
    y:cy+(k-(g.items.length-1)/2)*span,w:narrow?168:202,h:narrow?43:52,group:j,label:item.label,item});
  });
  y+=g.items.length*span+10
 });
 return nodes
}
function roadFit(nodes,w,h){
 const a=Math.min(...nodes.map(n=>n.x-n.w/2)),b=Math.max(...nodes.map(n=>n.x+n.w/2));
 const t=Math.min(...nodes.map(n=>n.y-n.h/2)),d=Math.max(...nodes.map(n=>n.y+n.h/2));
 const z=Math.min((w-22)/(b-a),(h-24)/(d-t),1.1);
 return {z,x:(w-z*(a+b))/2,y:(h-z*(t+d))/2}
}
function roadZoom(cam,factor,x,y){
 const z=roadLimit(cam.z*factor,.18,2.8);
 return {z,x:x-(x-cam.x)*z/cam.z,y:y-(y-cam.y)*z/cam.z}
}
function roadEdge(a,b){
 const sign=b.x>=a.x?1:-1,vertical=Math.abs(a.x-b.x)<(a.w+b.w)/2;
 if(vertical){
  const s=b.y>a.y?1:-1,ay=a.y+s*a.h/2,by=b.y-s*b.h/2,c=(ay+by)/2;
  return 'M'+a.x+' '+ay+' C'+a.x+' '+c+' '+b.x+' '+c+' '+b.x+' '+by
 }
 const x=a.x+sign*a.w/2,x2=b.x-sign*b.w/2,c=(x+x2)/2;
 return 'M'+x+' '+a.y+' C'+c+' '+a.y+' '+c+' '+b.y+' '+x2+' '+b.y
}
function roadCanvas(m){
 const box=$('#rmCanvas'),world=$('#rmWorld'),layer=$('#rmNodes'),svg=world.querySelector('svg'),tools=$('.rmTools');
 let width,height,compact,nodes,view,cam,gesture,pendingSave,hideClick=false;
 const prefs=roadPrefs(),layouts=prefs.layouts??={},touches=new Map(),parts=new Map();
 function visible(n){return !n.item||!view.fold.includes(n.parent)}
 function byKey(key){return nodes.find(n=>n.key===key)}
 function remember(){
  view.cam={z:cam.z,cx:(width/2-cam.x)/cam.z,cy:(height/2-cam.y)/cam.z};
  clearTimeout(pendingSave);pendingSave=0;save()
 }
 function paintCam(){
  world.style.transform='translate('+cam.x+'px,'+cam.y+'px) scale('+cam.z+')';
  $('#rmPercent').textContent=Math.round(cam.z*100)+'%';
  box.style.backgroundPosition=cam.x+'px '+cam.y+'px';
 }
 function paint(){
  const curves=[];
  for(const n of nodes){
   const el=parts.get(n.key);
   el.hidden=!visible(n);if(el.hidden)continue;
   el.style.transform='translate('+(n.x-n.w/2)+'px,'+(n.y-n.h/2)+'px)';
   if(!n.parent)continue;
   const a=byKey(n.parent);
   let path=roadEdge(a,n);
   if(compact&&a.key==='root'&&n.x>12&&n.y>a.y+32){
    const x=Math.min(a.x-a.w/2+15,n.x-n.w/2-7);
    path='M'+a.x+' '+a.y+' H'+(x+8)+' Q'+x+' '+a.y+' '+x+' '+(a.y+8)+' V'+(n.y-8)+' Q'+x+' '+n.y+' '+(x+8)+' '+n.y+' H'+n.x
   }
   curves.push('<path class="rmC'+n.group+'" d="'+path+'" stroke-width="'+(n.item?2:3)+'"/>')
  }
  svg.innerHTML=curves.join('');paintCam()
 }
 function select(n){
  view.selected=n.key;
  for(const [key,el] of parts)if(byKey(key).item)el.setAttribute('aria-pressed',String(key===n.key));
  $('#rmDetail').innerHTML=roadDetail(n.item);
  if(!m.plan)$('#ptOutline').innerHTML='<h2>'+n.item.title+' · 知识树</h2>'+pathTree(n.key);
 }
 function fold(g,closed){
  view.fold=view.fold.filter(k=>k!==g.key);
  if(closed)view.fold.push(g.key);
  const btn=parts.get(g.key);
  btn.setAttribute('aria-expanded',String(!closed));
  btn.querySelector('i').textContent=closed?'+':'−'
 }
 function build(reset=false){
  width=box.clientWidth;height=box.clientHeight;compact=width<730;
  const id=m.key+(compact?'-phone':'-wide');
  box.classList.toggle('rmCompact',compact);
  if(reset)delete layouts[id];
  view=layouts[id]??={offset:{},fold:[]};
  nodes=roadLayout(m,compact);layer.replaceChildren();parts.clear();
  for(const n of nodes){
   const offset=view.offset[n.key]||[0,0];n.ox=n.x;n.oy=n.y;n.x+=offset[0];n.y+=offset[1];
   const el=document.createElement('button');el.type='button';el.dataset.node=n.key;
   el.style.width=n.w+'px';el.style.height=n.h+'px';
   el.className='rmNode '+(n.parent?'rmC'+n.group+(n.item?' rmLeaf':' rmBranch'):'rmRoot');
   if(!n.parent){
    el.innerHTML=edIcon('way')+'<b>'+n.label+'</b>';el.title='拖动整张图，点击全览'
   }else if(n.item){
    const t=n.item,status=t.done?'✓':t.status==='待复习'?'!':t.status==='待实操'?'◐':'';
    el.innerHTML=(t.tag?'<small>'+t.tag+'</small>':'')+'<b>'+safe(n.label)+'</b>'+(status?'<i class="'+(t.done?'rmDone':'')+'">'+status+'</i>':'');
    el.title=[t.tag,t.title,t.status].filter(Boolean).join(' · ');el.setAttribute('aria-label',el.title)
   }else{
    el.innerHTML='<b>'+n.label+'</b><i></i>';el.setAttribute('aria-label',n.label);
    el.title='点击展开或收起，拖动整组'
   }
   parts.set(n.key,el);layer.append(el)
  }
  for(const g of m.groups)fold(g,view.fold.includes(g.key));
  select(byKey(view.selected)?.item?byKey(view.selected):byKey(m.first.key));
  const v=view.cam;
  cam=v?{x:width/2-v.cx*v.z,y:height/2-v.cy*v.z,z:v.z}:roadFit(nodes,width,height);
  paint()
 }
 function fit(){cam=roadFit(nodes.filter(visible),width,height);paintCam()}
 function shift(n,dx,dy){
  if(!n||!n.parent){cam.x+=dx;cam.y+=dy;paintCam();return}
  for(const t of nodes)if(t===n||t.parent===n.key){
   t.x=roadLimit(t.x+dx/cam.z,-480,1540);t.y=roadLimit(t.y+dy/cam.z,-480,1100);
   view.offset[t.key]=[t.x-t.ox,t.y-t.oy]
  }
  paint()
 }
 function reveal(n){
  if(!visible(n))fold(byKey(n.parent),false);
  select(n);
  const z=roadLimit(cam.z,1,Math.max(1,(width-32)/n.w));
  cam={z,x:width/2-z*n.x,y:height/2-z*n.y};paint()
 }
 tools.onclick=e=>{
  const k=e.target.closest('[data-tool]')?.dataset.tool;
  if(!k)return;
  if(k==='fit')fit();
  if(k==='focus')reveal(byKey(m.first.key));
  if(k==='reset')build(true);
  if(k==='plus'||k==='minus'){cam=roadZoom(cam,k==='plus'?1.2:1/1.2,width/2,height/2);paintCam()}
  remember()
 };
 box.onclick=e=>{
  if(hideClick&&e.detail){hideClick=false;return}
  const n=byKey(e.target.closest('[data-node]')?.dataset.node);if(!n)return;
  if(n.item){
   select(n);
   if(compact)$('#rmDetail').scrollIntoView({block:'nearest'})
  }
  else if(n.parent){fold(n,!view.fold.includes(n.key));paint()}
  else fit();
  remember()
 };
 box.onkeydown=e=>{
  const k=e.key,n=byKey(e.target.dataset.node),dirs={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]};
  if(Object.hasOwn(dirs,k))shift(n,...dirs[k].map(v=>v*(e.shiftKey?32:10)));
  else if(k==='0')fit();
  else if(k==='+'||k==='-'||k==='='){cam=roadZoom(cam,k==='-'?1/1.2:1.2,width/2,height/2);paintCam()}
  else return;
  e.preventDefault();remember()
 };
 box.onfocusin=e=>{
  const n=byKey(e.target.dataset.node);if(!n||!e.target.matches(':focus-visible'))return;
  const x=cam.x+n.x*cam.z,y=cam.y+n.y*cam.z,w=n.w*cam.z/2,h=n.h*cam.z/2;
  if(x<w||x>width-w||y<h||y>height-h){cam.x+=width/2-x;cam.y+=height/2-y;paintCam()}
 };
 function point(e){
  const r=box.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}
 }
 function pair(){
  const [a,b]=touches.values();return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
 }
 box.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey)return;
  e.preventDefault();const p=point(e);
  cam=roadZoom(cam,Math.exp(-roadLimit(e.deltaY*(e.deltaMode?18:1),-180,180)*.0017),p.x,p.y);paintCam();
  clearTimeout(pendingSave);pendingSave=setTimeout(remember,180)
 },{passive:false});
 box.onpointerdown=e=>{
  if(e.button!==0||touches.size>=2)return;
  const p=point(e),target=e.target.closest('[data-node]')||box;
  target.setPointerCapture(e.pointerId);touches.set(e.pointerId,p);
  if(touches.size===1){gesture={...p,n:byKey(target.dataset.node)};hideClick=false}
  else{gesture=pair();hideClick=true}
 };
 box.onpointermove=e=>{
  if(!touches.has(e.pointerId))return;
  touches.set(e.pointerId,point(e));
  const p=touches.size===2?pair():touches.get(e.pointerId),dx=p.x-gesture.x,dy=p.y-gesture.y;
  if(!hideClick&&Math.hypot(dx,dy)<5)return;
  hideClick=true;box.classList.add('rmMoving');
  if(p.d){
   cam=roadZoom(cam,p.d/gesture.d,gesture.x,gesture.y);
   cam.x+=dx;cam.y+=dy;gesture=p;paintCam()
  }else{
   shift(gesture.n,dx,dy);gesture.x=p.x;gesture.y=p.y
  }
 };
 function release(e){
  if(!touches.delete(e.pointerId))return;
  if(touches.size){gesture={...touches.values().next().value};return}
  box.classList.remove('rmMoving');if(hideClick)remember()
 }
 box.onpointercancel=box.onpointerup=box.onlostpointercapture=release;
 box.addEventListener('scroll',()=>{box.scrollLeft=0;box.scrollTop=0});
 build();
 const resize=new ResizeObserver(()=>{
  if(box.isConnected&&(box.clientWidth!==width||box.clientHeight!==height)){
   touches.clear();box.classList.remove('rmMoving');build()
  }
 });
 resize.observe(box);
 function flush(){if(pendingSave||touches.size)remember()}
 window.addEventListener('pagehide',flush);
 roadCleanup=()=>{resize.disconnect();window.removeEventListener('pagehide',flush);flush()}
}
