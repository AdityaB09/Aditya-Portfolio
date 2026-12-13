import React,{useEffect,useRef} from 'react';
import ProjectMetrics from './ProjectMetrics';
import {PROJECTS} from './Projects';
import ProjectVisual,{projectHref} from './ProjectVisual';
const featured=['TraceLens','RAG Scope · NLP-424 Project','Graph-RAG News Explorer','StreamShield','MediScope (.NET)','CDRI – Cross-Domain Review Intelligence'];
export default function Showcase(){
  const windowRef=useRef<HTMLDivElement>(null),sectionRef=useRef<HTMLElement>(null);
  useEffect(()=>{const section=sectionRef.current,win=windowRef.current;if(!section||!win)return;
    const mq=matchMedia('(min-width: 900px) and (min-height: 740px) and (prefers-reduced-motion: no-preference)');let frame=0;
    const update=()=>{if(!mq.matches){section.style.removeProperty('--reel-distance');section.classList.remove('scroll-reel');return;}const distance=Math.max(0,win.scrollWidth-win.clientWidth);section.style.setProperty('--reel-distance',distance+'px');section.classList.toggle('scroll-reel',distance>0);const top=section.getBoundingClientRect().top+parseFloat(getComputedStyle(section).paddingTop);win.scrollLeft=Math.min(distance,Math.max(0,90-top));};
    const schedule=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(update)};const ro=new ResizeObserver(schedule);ro.observe(win);if(win.firstElementChild)ro.observe(win.firstElementChild);window.addEventListener('scroll',schedule,{passive:true});mq.addEventListener('change',schedule);schedule();return()=>{cancelAnimationFrame(frame);ro.disconnect();window.removeEventListener('scroll',schedule);mq.removeEventListener('change',schedule);section.classList.remove('scroll-reel');section.style.removeProperty('--reel-distance')};
  },[]);
  const shift=(direction:number)=>{const w=windowRef.current;if(!w)return;if(sectionRef.current?.classList.contains('scroll-reel')){const top=sectionRef.current.getBoundingClientRect().top+parseFloat(getComputedStyle(sectionRef.current).paddingTop)+window.scrollY-90;window.scrollTo({top:top+Math.max(0,Math.min(w.scrollWidth-w.clientWidth,w.scrollLeft+direction*w.clientWidth*.8)),behavior:'smooth'});}else w.scrollBy({left:direction*w.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});};
  return <section id="work" className="section showcase" ref={sectionRef}><div className="container">
    <p className="eyebrow">SELECTED WORK</p><h2>Things I've built.</h2><p>Academic projects and independent experiments.</p>
    <div className="gallery-actions"><button type="button" aria-label="Previous projects" onClick={()=>shift(-1)}>←</button><button type="button" aria-label="Next projects" onClick={()=>shift(1)}>→</button></div><div className="reel-window" ref={windowRef} tabIndex={0} aria-label="Selected project gallery"><div className="reel-track">{featured.map((name)=>{const p=PROJECTS.find(x=>x.name===name);if(!p)return null;
      return <article className="reel-panel" key={name}><p className="eyebrow">{p.pillar}</p><h3><a href={projectHref(p.name)}>{p.name}</a></h3><p>{p.description}</p><ProjectVisual name={p.name}/><ProjectMetrics name={p.name}/><small>{p.tech.join(' · ')}</small><div className="projects__actions">{p.website&&<a href={p.website} target="_blank" rel="noreferrer">Live website ↗</a>}<a href={projectHref(p.name)}>Project details ↗</a></div></article>;
    })}</div></div><a className="inline-link" href="#projects">All {PROJECTS.length} projects ↗</a>
  </div></section>;
}
