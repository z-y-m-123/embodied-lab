// Original, deterministic teaching models mirrored by examples/inspection/.
function fieldSim({sample=40,latency=40,mode=1,outage=0,bias=0,brake=.8}={}){
 let pending=[],current=null,latest=null,x=0,v=0,dropped=0,blocked=0,stale=0,maxAge=0,maxQ=0,trace=[];
 for(let now=0;now<5000;now+=20){
  if(current&&now>=current[0]){
   if(outage&&now>=1000&&now<2500)blocked++;else latest=[current[1],current[2]];
   current=null;
  }
  if(now%sample===0){
   if(mode&&pending.length){dropped+=pending.length;pending=[]}
   pending.push([now,1-x+bias/1000]);
  }
  if(!current&&pending.length){const [stamp,meas]=pending.shift();current=[now+latency,stamp,meas]}
  let age=latest?now-latest[0]:-1,fresh=!!latest&&age>=0&&age<=120;
  maxAge=Math.max(maxAge,age);
  let cmd=fresh?Math.min(.3,Math.max(0,2*(latest[1]-.15))):0;
  if(!fresh)stale++;
  maxQ=Math.max(maxQ,pending.length);
  v=Math.max(0,v+sysClamp(cmd-v,-brake*.02,.6*.02));x+=v*.02;
  trace.push([now,x,v,age,cmd,pending.length,fresh]);
 }
 return {trace,x,error:Math.abs(.85-x),maxAge,maxQ,dropped,blocked,stale,contact:trace.some(r=>r[1]>=1)};
}
function fieldOdom(scale=100,track=.3,n=100){
 let x=0,y=0,theta=0,points=[[0,0]];
 for(let i=0;i<n;i++){let dl=.01,dr=.01*scale/100,ds=(dl+dr)/2,dtheta=(dr-dl)/track;x+=ds*Math.cos(theta+dtheta/2);y+=ds*Math.sin(theta+dtheta/2);theta+=dtheta;points.push([x,y])}
 return {x,y,theta,points};
}
function fieldCrc(bytes){let crc=0xffff;for(let b of bytes){crc^=b<<8;for(let i=0;i<8;i++)crc=((crc<<1)^((crc&0x8000)?0x1021:0))&0xffff}return crc}
function fieldPacket(seq,stamp,rng,vel,flip){
 const b=[0xa5,seq,...Array.from({length:4},(_,i)=>(stamp>>>(8*i))&255),rng&255,(rng>>8)&255,vel&255,(vel>>8)&255],crc=fieldCrc(b);b.push(crc&255,crc>>8);
 if(flip)b[6]^=1;
 return {b,valid:b[0]===0xa5&&((b[11]<<8)|b[10])===fieldCrc(b.slice(0,10))};
}
function fieldGuard(now,stamp,ttl,valid,speed){let age=(now-stamp)>>>0;return{age,cmd:valid&&age<=ttl&&age<0x80000000&&speed>=0&&speed<=300?speed:0}}
function fieldScene(seed,n,shift=0){
 let state=seed;const rand=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296};
 const noise=()=>{let v=0;for(let i=0;i<6;i++)v+=rand();return (v-3)*1.4142135623730951};
 return Array.from({length:n},()=>{let y=+(rand()>=.5);return [1-1.7*y+.65*noise()+shift,-.7+1.5*y+.7*noise(),y]});
}
function fieldTrain(steps=200,threshold=.5,shift=0){
 const train=fieldScene(11,400),test=fieldScene(22,200,shift),sigmoid=z=>1/(1+Math.exp(-sysClamp(z,-60,60)));
 let w=[0,0,0],loss=[];
 for(let i=0;i<steps;i++){let g=[0,0,0],l=0;for(const [a,b,y] of train){let x=[a,b,1],p=sigmoid(w[0]*a+w[1]*b+w[2]),e=p-y;l-=y*Math.log(Math.max(p,1e-12))+(1-y)*Math.log(Math.max(1-p,1e-12));for(let j=0;j<3;j++)g[j]+=e*x[j]}w=w.map((v,j)=>v-.1*g[j]/train.length);loss.push(l/train.length)}
 let tp=0,tn=0,fp=0,fn=0;for(const [a,b,y] of test){let pred=sigmoid(w[0]*a+w[1]*b+w[2])>=threshold;if(y&&pred)tp++;else if(y)fn++;else if(pred)fp++;else tn++}
 return {w,loss,tp,tn,fp,fn,recall:tp/Math.max(1,tp+fn),precision:tp/Math.max(1,tp+fp)};
}
