import React, {useEffect,useRef} from 'react';
export default function SignalField(){
 const canvas=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const c=canvas.current;if(!c)return;const ctx=c.getContext('2d');if(!ctx)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let w=1,h=1,raf=0,last=0,time=0,visible=true,disposed=false;
  const mouse={x:-1000,y:-1000};const points=Array.from({length:240},(_,i)=>({x:.5,y:.5,vx:0,vy:0,i}));
  const resize=()=>{w=Math.max(1,c.clientWidth);h=Math.max(1,c.clientHeight);const d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=h*d;ctx.setTransform(d,0,0,d,0,0)};
  const ro=new ResizeObserver(resize);ro.observe(c);resize();
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting});io.observe(c);
  const move=(e:PointerEvent)=>{const r=c.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top};
  const leave=()=>{mouse.x=mouse.y=-1000};c.addEventListener('pointermove',move);c.addEventListener('pointerleave',leave);
  const draw=(now:number)=>{
   if(disposed)return;const dt=Math.min(.04,(now-(last||now))/1000);last=now;
   if(visible&&!document.hidden){
    const still=reduced.matches;
    if(!still)time+=dt;
    const phase=time/8,m=Math.floor(phase)%4,blend=(1-Math.cos(Math.PI*(phase%1)))/2,accent=getComputedStyle(c).getPropertyValue('--accent').trim()||'#a4c5af';
    ctx.clearRect(0,0,w,h);ctx.strokeStyle=accent;ctx.globalAlpha=.055;ctx.lineWidth=.6;
    for(let x=0;x<w;x+=28){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke()}
    for(let y=0;y<h;y+=28){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}
    points.forEach((p,i)=>{const u=i/(points.length-1);let x=0,y=0;
     const target=(shape:number)=>{let x=0,y=0;
     if(shape===0){const v=(u*3)%1;const peak=Math.exp(-((v-.45)**2)*2600)*.27-Math.exp(-((v-.51)**2)*1900)*.12;x=.07+.86*u;y=.5-peak+Math.sin(i*1.3)*.018+Math.sin(u*30+time)*.012}
     else if(shape===1){const l=i%8,k=Math.floor(i/8),a=k*2.39996+time*.2,r=.32*Math.sqrt(k/30);x=.13+l*.105+Math.cos(a)*r*.13;y=.5+Math.sin(a)*r*(.6+Math.sin(l/7*Math.PI)*.5)}
     else if(shape===2){const a=(i%6)*Math.PI/3+time*.08,k=Math.floor(i/6),r=.10*Math.sqrt(k/40);x=.5+Math.cos(a)*.27+Math.cos(k*2.4)*r;y=.5+Math.sin(a)*.28+Math.sin(k*2.4)*r}
     else{const z=1-2*u,r=Math.sqrt(Math.max(0,1-z*z)),a=i*2.39996+time*.22;x=.5+r*Math.cos(a)*.35*Math.min(1,h/w);y=.5+z*.36}
     return {x,y};};const a=target(m),b=target((m+1)%4);x=a.x+(b.x-a.x)*blend+Math.sin(time*.8+i*.37)*.009;y=a.y+(b.y-a.y)*blend+Math.cos(time*.65+i*.29)*.009;
     const dx=p.x*w-mouse.x,dy=p.y*h-mouse.y,d=Math.hypot(dx,dy),push=d<75&&d>0?(1-d/75)*.035:0;
     if(still){p.x=x;p.y=y;p.vx=p.vy=0}else{p.vx=(p.vx+(x-p.x)*.035+dx/Math.max(d,1)*push)*.78;p.vy=(p.vy+(y-p.y)*.035+dy/Math.max(d,1)*push)*.78;p.x+=p.vx;p.y+=p.vy}
    });
    ctx.strokeStyle=accent;for(let i=0;i<points.length;i++){const a=points[i];for(let j=i+1;j<Math.min(i+30,points.length);j++){const b=points[j],d=Math.hypot((a.x-b.x)*w,(a.y-b.y)*h);if(d<28){ctx.globalAlpha=.28*(1-d/28);ctx.beginPath();ctx.moveTo(a.x*w,a.y*h);ctx.lineTo(b.x*w,b.y*h);ctx.stroke()}}}
    ctx.fillStyle=accent;points.forEach((p,i)=>{ctx.globalAlpha=.4+.5*(1+Math.sin(i*.17-time*2))/2;ctx.beginPath();ctx.arc(p.x*w,p.y*h,.65+(i%5)*.22,0,Math.PI*2);ctx.fill()});ctx.globalAlpha=1;
   }
   raf=requestAnimationFrame(draw);
  };raf=requestAnimationFrame(draw);
  return()=>{disposed=true;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();c.removeEventListener('pointermove',move);c.removeEventListener('pointerleave',leave)};
 },[]);
 return <div className="signal-field"><canvas ref={canvas} aria-hidden="true"/></div>;
}
