import React, {useEffect} from 'react';
import gsap from 'gsap';
import '../assets/styles/PortfolioMotion.scss';

export function MotionWords({text}:{text:string}){
  return <>{text.split(' ').map((word,i)=><React.Fragment key={i}>{i>0?' ':null}<span className="motion-word"><span>{word}</span></span></React.Fragment>)}</>;
}
export function usePortfolioMotion(root:React.RefObject<HTMLDivElement>,detail:string){
  useEffect(()=>{
    const scope=root.current;
    if(!scope)return;
    const mm=gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      // No pinning or DOM reparenting: React owns the route tree.
      const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('motion-visible');io.unobserve(e.target)}}),{threshold:.08});
      const targets=scope.querySelectorAll<HTMLElement>('.section h2,.projects__card,.history__item,.publications__card,.expertise__card,.certs__card');
      targets.forEach(el=>{el.classList.add('motion-observe');io.observe(el)});
      return ()=>{io.disconnect();targets.forEach(el=>el.classList.remove('motion-observe','motion-visible'))};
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
