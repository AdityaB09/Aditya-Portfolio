import React from 'react';
import SignalField from './SignalField';
import {MotionWords} from './PortfolioMotion';
import '../assets/styles/Header.scss';
export default function Header() {
 return <section id="hero" className="hero section"><div className="container hero__content">
  <div className="hero__left"><p className="eyebrow">SOFTWARE ENGINEERING / APPLIED AI</p>
   <h1><MotionWords text="From understanding data to building"/> <span className="hero__accent"><MotionWords text="systems that make it useful."/></span></h1>
   <p>I'm an AI engineer at KardioGenics, working on machine learning and software systems for healthcare. I completed my master's in Computer Science at the University of Illinois Chicago.</p>
   <div className="hero__cta-row"><a className="btn btn--primary mag" href="#work">Explore my work ↗</a><a className="btn mag" href="#publications">Research</a></div>
   <div className="social"><a href="https://github.com/AdityaB09">GitHub ↗</a><a href="https://www.linkedin.com/in/aditya-bagayatkar">LinkedIn ↗</a><a href="mailto:aditya.bagayatkar09@gmail.com">Email ↗</a></div>
  </div><SignalField />
 </div></section>;
}
