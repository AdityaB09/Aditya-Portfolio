import React, {useEffect, useRef} from 'react';
import '../assets/styles/ProjectVisual.scss';

type Stage = readonly [string, string];
type Flow = {label:string; stages:readonly [Stage,Stage,Stage]};
// Describes the project workflow, not live telemetry or measured performance.
export const FLOWS: Record<string,Flow> = {
  'TraceLens': {label:'PARSE → MAP → EXPLORE',stages:[['Source code','C# · Roslyn'],['Dependency graph','Neo4j · relationships'],['Explore','Modules · links']]},
  'StreamShield': {label:'DETECT → TRANSFORM → AUDIT',stages:[['Text stream','Input · tokens'],['Privacy engine','NLP · policies'],['Protected text','Mask · redact']]},
  'RAG Scope · NLP-424 Project': {label:'INGEST → RETRIEVE → ANSWER',stages:[['Documents','PDF · chunks'],['Retrieval','Sparse · dense'],['Response','Evidence · citations']]},
  'IR LLM Probing Lab': {label:'ENCODE → PROBE → EVALUATE',stages:[['Text dataset','Tasks · labels'],['Hidden states','Transformer layers'],['Linear probe','Accuracy · calibration']]},
  'Graph-RAG News Explorer': {label:'EXTRACT → CONNECT → QUERY',stages:[['News corpus','Articles · entities'],['Graph engine','Nodes · edges'],['Explore','Paths · evidence']]},
  'CDRI – Cross-Domain Review Intelligence': {label:'LEARN → TRANSFER → EXPLAIN',stages:[['Reviews','Source domains'],['ML pipeline','Aspects · sentiment'],['Insights','Target domains']]},
  'MediScope (.NET)': {label:'PROFILE → SCORE → EXPLORE',stages:[['Cohort data','Features · profiles'],['ML service','.NET · Python'],['Analytics','Risk · what-if']]},
  'WardViz-J': {label:'INGEST → STRUCTURE → REPLAY',stages:[['Clinical notes','Patient events'],['Java API','Event extraction'],['Storyboard','Timeline · evidence']]},
  'TrialBridge-J': {label:'INGEST → MATCH → EXPLAIN',stages:[['Trial criteria','Patient profiles'],['Matching engine','Java · criteria'],['Eligibility','Matches · results']]},
  'NeuroPulse': {label:'ENCODE → INFER → COMPARE',stages:[['MRI data','Image features'],['CNN / SNN','Model inference'],['Evaluation','Metrics · comparison']]},
  'TaoStore ORAM Visualiser': {label:'ACCESS → REORGANIZE → OBSERVE',stages:[['Client request','Read · write'],['ORAM storage','Paths · cache'],['Visualizer','Access patterns']]},
  'LawLens-G': {label:'READ → ANALYZE → COMPARE',stages:[['Contract','PDF · text'],['Clause engine','Go · risk rules'],['Risk explorer','Clauses · obligations']]},
  'AdherenceLens-G': {label:'COLLECT → ANALYZE → EXPLORE',stages:[['Patient notes','Medication records'],['Risk engine','Go · analysis'],['Dashboard','Adherence · what-if']]},
  'BubblePanel': {label:'DETECT → READ → RECONSTRUCT',stages:[['Comic page','Image input'],['Vision + OCR','Regions · text'],['Reading order','Overlays · output']]},
};

export function projectHref(name:string){return '#project/'+encodeURIComponent(name);}

function FlowArtwork({name,detail=false}:{name:string;detail?:boolean}) {
  const ref=useRef<HTMLDivElement>(null);
  const flow=FLOWS[name];
  useEffect(()=>{
    const el=ref.current;
    if(!el||typeof IntersectionObserver==='undefined')return;
    const observer=new IntersectionObserver(([entry])=>{
      el.classList.toggle('is-offscreen',!entry.isIntersecting);
    },{rootMargin:'80px'});
    observer.observe(el);
    return ()=>observer.disconnect();
  },[]);
  if(!flow)return null;
  const index=Object.keys(FLOWS).indexOf(name);
  const names=['Source intelligence','Privacy processing','Document retrieval','Representation study','News relationships','Domain transfer','Clinical analytics','Patient timeline','Eligibility matching','Neural evaluation','Oblivious access','Contract intelligence','Medication analysis','Visual transcription'];
  // Each project uses an individual signal contour; these lines describe flow, not measurements.
  const contours=[-27,21,-12,30,-32,12,-22,25,-16,34,-9,18,-30,10];
  const a=contours[index],b=contours[(index+5)%contours.length];
  const path=`M80 43 C116 43 120 ${43+a} 160 ${43+a} S204 43 240 43 S280 ${43+b} 320 ${43+b} S364 43 400 43`;
  return <div ref={ref} className={`project-visual${detail?' project-visual--detail':''}`} data-project-visual={name}>
    <div className="project-visual__surface" role="img" aria-label={`${name} workflow: ${flow.stages.map(s=>s.join(', ')).join('; ')}`}>
      <span className="project-visual__label" aria-hidden="true">{names[index]}</span>
      <div className="project-visual__flow" aria-hidden="true">
        <svg className="signal-path" viewBox="0 0 480 86" focusable="false">
          <path className="signal-path__base" d={path}/><path className="signal-path__travel" d={path} pathLength="100"/>
          {[80,240,400].map((x,i)=><g key={x}><circle className={`signal-station station-${i}`} cx={x} cy="43" r="12"/><circle className="signal-core" cx={x} cy="43" r="3"/><path className="signal-stem" d={`M${x} 56v24`}/></g>)}
        </svg>
        {flow.stages.map(([title,sub],i)=><div key={title} className={`flow-node flow-node--${i}`}><strong>{title}</strong><small>{sub}</small></div>)}
      </div>
    </div>
  </div>;
}

export default function ProjectVisual({name,detail=false}:{name:string;detail?:boolean}){
  return detail?<FlowArtwork name={name} detail/>:<a className="project-visual-link" href={projectHref(name)} aria-label={`Explore ${name}`}><FlowArtwork name={name}/></a>;
}
export function ProjectArchitecture({name}:{name:string}){
  const flow=FLOWS[name];
  if(!flow)return null;
  return <section className="case-architecture"><p className="eyebrow">ARCHITECTURE</p><h2>How it works.</h2><div className="case-stage-grid">{flow.stages.map(([title,sub],i)=><div key={title} className="case-stage"><span className="eyebrow">0{i+1}</span><h3>{title}</h3><p>{sub}</p></div>)}</div></section>;
}
