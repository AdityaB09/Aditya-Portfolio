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

// Each project has a different schematic vocabulary; these are architectural illustrations.
function Diagram({index}:{index:number}){
 const line=(x1:number,y1:number,x2:number,y2:number,k:string|number)=> <line key={k} x1={x1} y1={y1} x2={x2} y2={y2}/>;
 const node=(x:number,y:number,r=5,k:string|number=`${x}-${y}`)=><circle key={k} cx={x} cy={y} r={r} className="diagram-node"/>;
 const box=(x:number,y:number,w:number,h:number,k:string|number=`${x}-${y}`)=><rect key={k} x={x} y={y} width={w} height={h} rx="4" className="diagram-box"/>;
 const label=(x:number,y:number,s:string)=><text x={x} y={y} textAnchor="middle" className="diagram-label">{s}</text>;
 const graph=[[82,68],[151,39],[147,101],[220,68],[294,34],[302,100],[376,68]];
 const glyph=(()=>{switch(index){
  case 0:return <>{graph.slice(1).map(([x,y],i)=>line(graph[i][0],graph[i][1],x,y,i))}{[[0,2],[1,3],[2,3],[3,5],[4,6]].map(([a,b],i)=>line(...graph[a] as [number,number],...graph[b] as [number,number],`e${i}`))}{graph.map(([x,y],i)=>node(x,y,i===3?12:7,i))}{label(220,130,'Symbol dependencies')}</>;
  case 1:return <>{Array.from({length:7},(_,i)=><g key={i}>{box(35,24+i*13,110-(i%3)*17,8)}{box(325,24+i*13,110-(i%3)*17,8)}</g>)}<path d="M155 68H197 M265 68H315"/><path className="diagram-emphasis" d="M230 23L264 37V66Q264 95 230 114Q196 95 196 66V37Z"/><path d="m213 65 12 12 22-24"/>{[1,3,5].map(i=><rect key={i} x="334" y={25+i*13} width="62" height="6" fill="currentColor" stroke="none" opacity=".85"/>)}{label(90,132,'Input')}{label(230,132,'Policy')}{label(380,132,'Redaction')}</>;
  case 2:return <>{[0,1,2].map(i=><g key={i}>{box(48+i*8,25+i*7,64,83)}{[0,1,2,3].map(j=>line(59+i*8,44+i*7+j*12,98+i*8,44+i*7+j*12,j))}</g>)}{[0,1,2,3,4].map(i=><rect key={i} x="185" y={27+i*18} width={35+(4-i)*17} height="9" rx="2" className={i===0?'diagram-emphasis':'diagram-box'}/>)}<path d="M132 68H175 M280 68H320"/>{box(326,29,91,78)}{[0,1,2,3].map(i=>line(339,47+i*13,402,47+i*13,i))}<path className="diagram-emphasis" d="M339 73H402" strokeWidth="4"/>{label(90,132,'Chunks')}{label(225,132,'Ranking')}{label(372,132,'Evidence')}</>;
  case 3:return <>{Array.from({length:12},(_,i)=><g key={i}>{Array.from({length:5},(_,j)=><rect key={j} x={42+i*17} y={20+j*18} width="13" height="14" rx="2" fill="currentColor" stroke="none" opacity={.12+((i*7+j*3)%9)*.075}/>)}</g>)}<path d="M265 67H306"/><path d="M310 110V22 M310 110H426"/>{Array.from({length:7},(_,i)=><circle key={i} cx={327+i*13} cy={90-i*9+(i%2)*9} r="4" fill="currentColor" stroke="none"/>)}{label(144,132,'Layer representations')}{label(365,132,'Linear probe')}</>;
  case 4:return <>{[[90,24],[90,67],[90,110],[225,35],[225,95],[370,24],[370,67],[370,110]].map(([x,y],i)=>i<3||i>4?box(x-20,y-11,40,22,i):node(x,y,13,i))}{[[90,24,225,35],[90,67,225,35],[90,110,225,95],[90,67,225,95],[225,35,370,24],[225,35,370,67],[225,95,370,67],[225,95,370,110]].map(([a,b,c,d],i)=>line(a,b,c,d,i))}{label(90,135,'Articles')}{label(225,135,'Entities')}{label(370,135,'Related news')}</>;
  case 5:return <>{[0,1].map(g=><g key={g}>{Array.from({length:18},(_,i)=> <circle key={i} cx={105+g*245+Math.sin(i*2.4)*42*Math.sqrt(i/18)} cy={68+Math.cos(i*2.4)*41*Math.sqrt(i/18)} r="4" fill="currentColor" stroke="none" opacity={.25+(i%4)*.18}/>)}</g>)}<path d="M170 68H290" strokeDasharray="4 5"/><path d="m282 61 9 7-9 7"/>{label(105,132,'Source domain')}{label(350,132,'Target domain')}</>;
  case 6:return <>{box(40,21,155,93)}{[0,1,2,3].map(i=><g key={i}>{line(53,43+i*17,96,43+i*17,i)}<rect x="109" y={38+i*17} width={24+i*9} height="9" rx="2" className="diagram-emphasis"/></g>)}<path d="M209 67H242"/><path d="M260 101 A66 66 0 0 1 392 101" strokeWidth="10" opacity=".3"/><path d="M260 101 A66 66 0 0 1 353 41" className="diagram-emphasis" strokeWidth="7"/><path d="M326 101L359 61" strokeWidth="2"/>{node(326,101,5)}{label(118,132,'Cohort features')}{label(326,132,'Risk explorer')}</>;
  case 7:return <>{[39,72,105].map((y,i)=><g key={i}>{line(54,y,415,y,i)}{[0,1,2].map(j=><g key={j}><rect x={80+j*100+i*24} y={y-7} width={22+(j%2)*20} height="14" rx="3" className="diagram-emphasis"/></g>)}</g>)}{[90,180,270,360].map((x,i)=>line(x,22,x,116,i))}<path className="timeline-scan" d="M120 20V118" strokeWidth="2"/>{label(230,132,'Patient event timeline')}</>;
  case 8:return <>{[0,1,2,3].map(i=><g key={i}>{box(38,26+i*23,150,17)}{line(50,34+i*23,146,34+i*23,i)}<circle cx="174" cy={34+i*23} r="4" className="diagram-node"/></g>)}<path d="M198 69H242"/><path className="diagram-emphasis" d="M249 25H421L367 83V111H303V83Z"/>{[0,1,2].map(i=>node(317+i*18,96,3,i))}{label(112,132,'Eligibility rules')}{label(336,132,'Matching')}</>;
  case 9:return <>{Array.from({length:4},(_,i)=><rect key={i} x={50+i*12} y={25+i*8} width="88" height="74" rx="8" className="diagram-box"/>)}<path d="M194 66H233 M233 66L275 38 M233 66L275 97"/>{box(277,20,139,38)}{box(277,79,139,38)}<path className="diagram-emphasis" d="M287 48L300 30 312 45 328 33 342 47 356 27 371 46 385 32 405 43"/><path className="diagram-emphasis" d="M287 104H302V87H307V104H329V90H334V104H359V84H364V104H405"/>{label(115,132,'Input features')}{label(345,132,'CNN / SNN')}</>;
  case 10:return <>{[[230,22,144,54],[230,22,316,54],[144,54,100,96],[144,54,188,96],[316,54,272,96],[316,54,360,96]].map(([a,b,c,d],i)=>line(a,b,c,d,i))}{[[230,22],[144,54],[316,54],[100,96],[188,96],[272,96],[360,96]].map(([x,y],i)=>box(x-13,y-10,26,20,i))}<path className="diagram-emphasis diagram-dash" d="M230 22L144 54 188 96" strokeWidth="3"/>{label(230,132,'Oblivious access path')}</>;
  case 11:return <>{box(62,20,128,98)}{Array.from({length:7},(_,i)=>line(76,35+i*11,174,35+i*11,i))}<rect x="73" y="54" width="102" height="12" className="diagram-emphasis" opacity=".45"/><path d="M181 60C230 60 228 34 267 34 M181 60C230 60 228 86 267 86"/>{box(267,20,126,29)}{box(267,72,126,29)}{label(330,39,'Liability')}{label(330,91,'Obligations')}{label(126,132,'Contract evidence')}</>;
  case 12:return <>{Array.from({length:7},(_,i)=><g key={i}>{[0,1,2].map(j=><rect key={j} x={48+i*26} y={26+j*26} width="18" height="18" rx="3" className={(i+j)%4===0?'diagram-box':'diagram-emphasis'}/>)}</g>)}<path d="M239 61H276"/><path d="M280 106V24 M280 106H417"/>{[38,51,33,65,73,60,82].map((v,i)=><rect key={i} x={292+i*17} y={106-v} width="10" height={v} rx="2" className="diagram-emphasis"/>)}{label(130,132,'Dose schedule')}{label(350,132,'Adherence')}</>;
  default:return <>{box(50,17,174,100)}{box(58,25,76,39)}{box(142,25,74,39)}{box(58,72,158,37)}{[[83,37],[165,37],[115,84]].map(([x,y],i)=><g key={i}><ellipse cx={x+14} cy={y+5} rx="22" ry="9" className="diagram-emphasis"/><path d={`M${x+8} ${y+12}l-4 7 11-6`}/></g>)}<path d="M235 68H270"/>{[0,1,2].map(i=><g key={i}>{node(291,35+i*32,9,i)}{label(291,38+i*32,String(i+1))}{line(308,35+i*32,412,35+i*32,i)}</g>)}{label(138,132,'Panel detection')}{label(350,132,'Reading order')}</>;
 }})();
 const paths=['M82 68L151 39L220 68L302 100L376 68','M35 37H160L230 67H425','M82 68H225H372','M42 65H245','M90 24L225 35L370 67','M105 68C165 35 290 100 350 68','M110 65H210L326 101','M54 72H415','M42 34H174L335 96','M100 65H233L350 38','M230 22L144 54L188 96','M76 60H180Q230 60 267 34','M48 61H230L350 65','M83 37L165 37L115 84L291 99'];
 const accents=(()=>{switch(index){
 case 0:case 4:case 10:return <path className="motion-trace" d={paths[index]}/>;
 case 1:return <rect className="redact-scan" x="325" y="24" width="100" height="8" rx="2"/>;
 case 2:return <rect className="rank-scan" x="180" y="25" width="115" height="12" rx="3"/>;
 case 3:return <rect className="heat-scan" x="42" y="19" width="14" height="90" rx="2"/>;
 case 5:return <g className="cluster-shift">{[0,1,2,3,4].map(i=><circle key={i} cx={110+i*7} cy={54+i*6} r="3" className="motion-dot"/>)}</g>;
 case 6:return <path className="gauge-sweep" d="M326 101L326 48"/>;
 case 7:return <path className="timeline-scan" d="M65 19V119"/>;
 case 8:return <circle className="criteria-scan" cx="174" cy="34" r="7"/>;
 case 9:return <path className="motion-trace" d="M287 104H302V87H307V104H329V90H334V104H359V84H364V104H405"/>;
 case 11:return <rect className="clause-scan" x="73" y="34" width="102" height="10" rx="2"/>;
 case 12:return <rect className="dose-scan" x="46" y="24" width="22" height="22" rx="3"/>;
 default:return <rect className="ocr-scan" x="58" y="25" width="76" height="39" rx="4"/>;
 }})();
 return <svg className={`diagram diagram--${index}`} viewBox="0 0 460 145" aria-hidden="true" focusable="false">{glyph}{accents}</svg>;
}
function FlowArtwork({name,detail=false}:{name:string;detail?:boolean}){
 const ref=useRef<HTMLDivElement>(null);const flow=FLOWS[name];
 useEffect(()=>{const el=ref.current;if(!el||!('IntersectionObserver' in window))return;const io=new IntersectionObserver(([e])=>el.classList.toggle('is-offscreen',!e.isIntersecting));io.observe(el);return()=>io.disconnect()},[]);
 if(!flow)return null;const index=Object.keys(FLOWS).indexOf(name);
 return <div ref={ref} className={`project-visual${detail?' project-visual--detail':''}`} data-project-visual={name}><div className="project-visual__surface" role="img" aria-label={`${name}: ${flow.stages.map(s=>s.join(', ')).join('; ')}`}><div className="project-visual__label">{flow.label}</div><Diagram index={index}/></div></div>;
}

export default function ProjectVisual({name,detail=false}:{name:string;detail?:boolean}){
  return detail?<FlowArtwork name={name} detail/>:<a className="project-visual-link" href={projectHref(name)} aria-label={`Explore ${name}`}><FlowArtwork name={name}/></a>;
}
export function ProjectArchitecture({name}:{name:string}){
  const flow=FLOWS[name];
  if(!flow)return null;
  return <section className="case-architecture"><p className="eyebrow">ARCHITECTURE</p><h2>How it works.</h2><div className="case-stage-grid">{flow.stages.map(([title,sub],i)=><div key={title} className="case-stage"><span className="eyebrow">0{i+1}</span><h3>{title}</h3><p>{sub}</p></div>)}</div></section>;
}
