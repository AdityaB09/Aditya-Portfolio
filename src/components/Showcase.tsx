import React,{useEffect,useRef} from 'react';
import {PROJECTS} from './Projects';
import ProjectPreview from './ProjectPreview';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
const featured=['TraceLens','RAG Scope · NLP-424 Project','CDRI – Cross-Domain Review Intelligence','MediScope (.NET)','WardViz-J'];
export default function Showcase(){const wrap=useRef<HTMLElement>(null),track=useRef<HTMLDivElement>(null);
 useEffect(()=>{gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)',()=>{const el=track.current,section=wrap.current;if(!el||!section)return;const distance=()=>Math.max(0,el.scrollWidth-el.clientWidth);gsap.to(el,{x:()=>-distance(),ease:'none',scrollTrigger:{trigger:section,start:'top 75px',end:()=>'+='+Math.max(1,distance()),pin:true,scrub:.6,invalidateOnRefresh:true}})});return()=>mm.revert()},[]);
 return <section id="work" className="section showcase" ref={wrap}><div className="container"><p className="eyebrow">01 / SELECTED WORK</p><h2>Things I've built.</h2><p>Academic projects and independent experiments.</p><div className="reel-window"><div className="reel-track" ref={track}>{featured.map((name,i)=>{const p=PROJECTS.find(x=>x.name===name);if(!p)return null;return <article className="reel-panel" key={name}><p className="eyebrow">0{i+1} / {p.pillar}</p><ProjectPreview name={p.name} website={p.website}/><h3><a href={'#project/'+encodeURIComponent(p.name)}>{p.name}</a></h3><p>{p.description}</p><small>{p.tech.join(' · ')}</small><div className="projects__actions">{p.website && <a href={p.website} target="_blank" rel="noreferrer">Live website ↗</a>}<a href={'#project/'+encodeURIComponent(p.name)}>Project details ↗</a></div></article>})}</div></div><a className="inline-link" href="#projects">All {PROJECTS.length} projects ↗</a></div></section>;
}
