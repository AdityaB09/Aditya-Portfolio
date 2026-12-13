import React from 'react';
import {approvedClaims} from './approvedClaims';
import '../assets/styles/ProjectMetrics.scss';
export default function ProjectMetrics({name,full=false}:{name:string;full?:boolean}){
 const items=(approvedClaims[name]||[]).filter(m=>m.value);
 return <div className="metric-strip" aria-label={`${name} highlights`}>{(full?items:items.slice(0,2)).map(m=><div className="metric-item" key={m.id}><strong>{m.value}</strong><span>{m.label}</span>{full&&<small>{m.context}</small>}</div>)}</div>;
}
export function EngineeringEvidence({name}:{name:string}){
 const items=approvedClaims[name]||[];
 return <div className="engineering-evidence"><h3>Engineering highlights</h3><div className="evidence-grid">{items.map(m=><article key={m.id} data-claim={m.id}><strong>{m.title}</strong><p>{m.context}</p></article>)}</div>{name==='IR LLM Probing Lab'&&<div className="experiment-chart"><h3>Recorded DistilBERT experiments</h3>{[['SMS spam',99],['Hate speech',87],['Sarcasm',84],['IMDb sentiment',77]].map(([task,value])=><div className="experiment-row" key={task}><span>{task}</span><div className="experiment-track"><div style={{width:`${value}%`}}/></div><strong>{value}%</strong></div>)}<p>500 samples per recorded run · classification accuracy</p></div>}</div>;
}
