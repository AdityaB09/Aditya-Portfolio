import React from 'react';
import '../assets/styles/HeroHeadline.scss';

const headline='From data to useful systems.';
export default function HeroHeadline(){
  let index=0;
  return <h1 className="signature-headline" aria-label={headline}>
    <span aria-hidden="true">{headline.split(' ').map((word,i)=><React.Fragment key={i}>{i>0?' ':null}<span className="headline-word">{Array.from(word).map((char,j)=><span key={j} className="headline-char" style={{'--char-index':index++} as React.CSSProperties}>{char}</span>)}</span></React.Fragment>)}</span>
  </h1>;
}
