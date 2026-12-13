import React, {useState} from 'react';
import {previewImages} from './projectPreviewData';
import '../assets/styles/ProjectPreview.scss';

type Props={name:string; website?:string; detail?:boolean};
export default function ProjectPreview({name,website,detail=false}:Props){
  const [failed,setFailed]=useState(false);
  const image=previewImages[name];
  if(!image || failed) return null;
  const src=`${process.env.PUBLIC_URL || ''}/${image}`;
  const href=detail?src:`#project/${encodeURIComponent(name)}`;
  return <figure className={`project-preview${detail?' project-preview--detail':''}`}>
    <a className="preview-frame" href={href} target={detail?'_blank':undefined} rel={detail?'noreferrer':undefined} aria-label={detail?`Open full ${name} screenshot`:`Explore ${name}`}>
      <div className="preview-chrome" aria-hidden="true"><span className="preview-dots"><i/><i/><i/></span><span>{website?.replace(/^https:\/\//,'')}</span><span>â†—</span></div>
      <div className="preview-image"><img src={src} alt={`${name} application screenshot`} loading={detail?'eager':'lazy'} decoding="async" width={1440} height={900} onError={()=>setFailed(true)}/></div>
    </a>
    {detail && <figcaption>Application preview Â· <a href={src} target="_blank" rel="noreferrer">View full size â†—</a></figcaption>}
  </figure>;
}
