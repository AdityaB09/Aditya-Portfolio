import React, {useEffect} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import '../assets/styles/PortfolioMotion.scss';

export function MotionWords({text}:{text:string}){
  return <>{text.split(' ').map((word,i)=><React.Fragment key={i}>{i>0?' ':null}<span className="motion-word"><span>{word}</span></span></React.Fragment>)}</>;
}
const technologies=['Python','React','TypeScript','Java','C# / .NET','Go','FastAPI','PyTorch','Roslyn','Neo4j','PostgreSQL','Docker','Vertex AI','Cloud Run'];
export function TechnologyTicker(){
  return <section className="tech-ticker" aria-label="Technology toolkit"><div className="tech-ticker__track">{[0,1].map(copy=><div key={copy} className="tech-ticker__group" aria-hidden={copy===1?true:undefined}>{technologies.map(t=><span key={t}>{t}<i aria-hidden="true">✦</i></span>)}</div>)}</div></section>;
}
export function usePortfolioMotion(root:React.RefObject<HTMLDivElement>,detail:string){
  useEffect(()=>{
    const scope=root.current;
    if(!scope)return;
    gsap.registerPlugin(ScrollTrigger);
    const mm=gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      const lenis=new Lenis({lerp:.1});
      lenis.on('scroll',ScrollTrigger.update);
      const tick=(t:number)=>lenis.raf(t*1000);
      gsap.ticker.add(tick);
      const ctx=gsap.context(()=>{
        gsap.from('.motion-word > span',{yPercent:105,opacity:0,duration:.85,ease:'power3.out',stagger:.035,clearProps:'all'});
        gsap.from('.hero__left > p,.hero__cta-row,.hero__left > .social,.signal-field',{y:22,opacity:0,duration:.8,stagger:.08,delay:.25,ease:'power3.out',clearProps:'all'});
        if(!detail){
          gsap.to('.hero__left',{y:36,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
          const targets=gsap.utils.toArray<HTMLElement>('.section h2,.projects__card,.history__item,.publications__card,.expertise__card,.certs__card,.contact__inner');
          targets.forEach(el=>gsap.from(el,{y:23,opacity:.42,duration:.75,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 92%',once:true},clearProps:'all'}));
          const words=Array.from(scope.querySelectorAll<HTMLElement>('.statement span'));
          if(words.length){
            const render=(progress:number)=>words.forEach((el,i)=>el.style.opacity=i<Math.ceil(progress*words.length)?'1':'.36');
            ScrollTrigger.create({trigger:'.statement',start:'top 82%',end:'bottom 45%',scrub:true,onUpdate:self=>render(self.progress),onRefresh:self=>render(self.progress)});
          }
        } else {
          gsap.from('.case-hero .project-visual,.case-architecture,.project-detail .projects__actions',{y:18,opacity:.4,duration:.75,stagger:.1,clearProps:'all'});
        }
      },scope);
      const dialog=scope.querySelector('dialog');
      const observer=dialog?new MutationObserver(()=>dialog.open?lenis.stop():lenis.start()):null;
      if(dialog&&observer)observer.observe(dialog,{attributes:true,attributeFilter:['open']});
      const refresh=()=>ScrollTrigger.refresh();
      window.addEventListener('load',refresh);
      const raf=requestAnimationFrame(refresh);
      return ()=>{
        cancelAnimationFrame(raf);window.removeEventListener('load',refresh);observer?.disconnect();
        ctx.revert();scope.querySelectorAll<HTMLElement>('.statement span').forEach(el=>el.style.removeProperty('opacity'));
        gsap.ticker.remove(tick);lenis.destroy();
      };
    });
    mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',()=>{
      const ring=document.createElement('div');ring.className='cursor-ring';ring.setAttribute('aria-hidden','true');document.body.appendChild(ring);
      const x=gsap.quickTo(ring,'x',{duration:.28,ease:'power3'}),y=gsap.quickTo(ring,'y',{duration:.28,ease:'power3'});
      const move=(e:PointerEvent)=>{ring.classList.add('is-ready');x(e.clientX-14);y(e.clientY-14)};
      const over=(e:PointerEvent)=>ring.classList.toggle('is-active',e.target instanceof Element&&!!e.target.closest('a,button,input'));
      const leave=()=>ring.classList.remove('is-ready');
      const magnets=Array.from(scope.querySelectorAll<HTMLElement>('.mag'));
      const magnet=(e:PointerEvent)=>{const el=e.currentTarget as HTMLElement,r=el.getBoundingClientRect();gsap.to(el,{x:(e.clientX-r.left-r.width/2)*.18,y:(e.clientY-r.top-r.height/2)*.25,duration:.28,overwrite:true})};
      const reset=(e:PointerEvent)=>gsap.to(e.currentTarget,{x:0,y:0,duration:.6,ease:'elastic.out(1,.45)',overwrite:true});
      window.addEventListener('pointermove',move,{passive:true});document.addEventListener('pointerover',over);document.documentElement.addEventListener('pointerleave',leave);
      magnets.forEach(el=>{el.addEventListener('pointermove',magnet);el.addEventListener('pointerleave',reset)});
      return ()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerover',over);document.documentElement.removeEventListener('pointerleave',leave);gsap.killTweensOf(ring);ring.remove();magnets.forEach(el=>{el.removeEventListener('pointermove',magnet);el.removeEventListener('pointerleave',reset);gsap.killTweensOf(el);gsap.set(el,{clearProps:'transform'})})};
    });
    return ()=>mm.revert();
  },[root,detail]);
}
