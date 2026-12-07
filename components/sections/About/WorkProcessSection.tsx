import type { WorkProcessData } from '@/type/section';
import React from 'react';

function ProcessIcon({ type }: { type: string }) {
  if (type === 'document') return <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>;
  if (type === 'star') return <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>;
  if (type === 'square') return <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>;
  return <polyline points="20 6 9 17 4 12"/>;
}

export default function WorkProcessSection({ data }: { data: WorkProcessData }) {
  return (
    <section className="work-process-section [padding:30px_0] [background-color:var(--color-bg-alt)]">
      <div className="section-container [width:100%] [max-width:1320px] [margin:0_auto] [padding:0_24px] max-[768px]:[padding:0_20px]">
        <div className="work-process-header [text-align:center] [margin-bottom:60px]"><div className="work-process-subtitle [color:var(--color-accent)] [font-weight:600] [letter-spacing:0.05em] [margin-bottom:16px] [font-size:0.9rem] [text-transform:uppercase] [display:flex] [align-items:center] [justify-content:center] [gap:8px]"><span className="work-process-subtitle-icon [color:var(--color-accent)] [opacity:0.5]" />{data.subtitle}</div><h2 className="work-process-title [font-weight:800] [color:var(--color-text)]">{data.title}</h2></div>
        <div className="grid-responsive-4 process-container work-process-grid [display:grid] [grid-template-columns:repeat(4,_1fr)] max-[992px]:[grid-template-columns:repeat(2,_1fr)] max-[768px]:[grid-template-columns:1fr] max-[768px]:[gap:60px] [gap:30px] [text-align:center] [margin-top:60px]">
          {data.steps.map((step, i: number) => <div key={step.title} className="work-process-card [background-color:var(--color-surface)] [padding:0px_24px_40px_24px] [box-shadow:0_10px_30px_rgba(0,0,0,0.05)] [position:relative]">
            <div className="work-process-icon-wrap [filter:drop-shadow(0_5px_15px_rgba(0,0,0,0.08))] [margin:-40px_auto_24px_auto] [display:flex] [flex-direction:column] [align-items:center]"><div className="work-process-icon-inner [position:relative] [width:90px] [height:90px] [background-color:var(--color-surface)] [display:flex] [align-items:center] [justify-content:center] [z-index:1]"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="work-process-icon [color:var(--color-accent)]"><ProcessIcon type={step.icon}/></svg><div className="work-process-icon-pointer [position:absolute] [bottom:-8px] [left:50%] [transform:translateX(-50%)_rotate(45deg)] [width:16px] [height:16px] [background-color:var(--color-surface)] [z-index:-1]" /></div></div>
            <div className="work-process-step-num [color:#888] [font-size:0.85rem] [font-weight:700] [letter-spacing:0.05em] [margin-bottom:8px] [text-transform:uppercase]">{data.ui.stepPrefix}{i + 1}</div><h4 className="work-process-step-title [font-size:1.25rem] [font-weight:800] [margin-bottom:16px] [color:var(--color-primary)]">{step.title}</h4><p className="work-process-step-desc [font-size:0.95rem] [color:var(--color-text-light)] [line-height:1.6] [margin:0]">{step.desc}</p>
          </div>)}
        </div>
      </div>
    </section>
  );
}
