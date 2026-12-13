import React from 'react';
import ProjectMetrics, {EngineeringEvidence} from './ProjectMetrics';
const workstreams = [
 ['AI engineering','Model development, adaptation, structured inference, clinical evaluation and response validation.','M5 32H30L40 25L50 32H70L78 48L86 7L94 55L103 32H150L160 25L170 32H255'],
 ['Inference optimization','Latency optimization, concurrent request testing, model versioning and reliable releases.','M5 52L65 40L115 42L160 24L215 12H255'],
 ['Mobile health applications','iOS and Android monitoring, live ECG review, synchronized sensor data and network recovery.','M5 30H45V10H100V54H45V30H140L155 16L170 48L185 30H255'],
 ['BLE and sensor SDK development','Device connectivity, reusable acquisition components, timestamp synchronization, bounded buffers and reconnect handling.','M5 32H52L72 10L92 32L72 54L52 32H128L148 10L168 32L148 54L128 32H255'],
 ['Physiological signal processing','ECG acquisition, digital filtering, spectral analysis, segmentation and abnormal-waveform evaluation.','M5 32H35L45 26L55 32H75L85 52L95 8L105 56L115 32H155L165 24L175 32H195L205 50L215 8L225 55L235 32H255'],
 ['Remote monitoring and clinician workflows','Longitudinal vitals, laboratory review, medication response, evidence-backed alerts, escalation and health-record integration.','M5 42L35 39L65 48L95 23L125 31L155 19L185 26L215 11L255 19'],
 ['Cloud and telemetry','AWS and Google Cloud, device-to-cloud data flow, recording storage, waveform replay and scalable inference.','M5 16H70L100 32H160L190 48H255'],
 ['Engineering validation and reliability','Hardware integration tests, timing diagnostics, connectivity recovery, deployment verification and rollback.','M5 48H45V16H90V48H135V16H180V48H225V16H255']
];
export default function ProfessionalWork(){return <section id="professional-work" className="section"><div className="container"><p className="eyebrow">PROFESSIONAL ENGINEERING</p><h2>Building connected healthcare systems.</h2><p className="section-subtitle">KardioGenics · AI Engineer</p><ProjectMetrics name="KardioGenics" full/><div className="professional-grid">{workstreams.map(([title,description,path])=><article key={title}><svg viewBox="0 0 260 64" aria-hidden="true"><path d={path} className="professional-signal"/></svg><h3>{title}</h3><p>{description}</p></article>)}</div><EngineeringEvidence name="KardioGenics"/></div></section>}
