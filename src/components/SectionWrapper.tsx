import React from 'react';
interface Props { id: string; className?: string; children: React.ReactNode; }
export default function SectionWrapper({id, className='', children}: Props) {
  return <section id={id} className={`section ${className}`} data-reveal>{children}</section>;
}
