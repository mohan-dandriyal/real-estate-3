import type { CareerIntroData } from '@/type/section';
import React from 'react';

function PerkIcon({ type }: { type: string }) {
  if (type === 'users') return <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/></>;
  if (type === 'growth') return <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>;
  if (type === 'star') return <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>;
  return <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>;
}

export default function CareerIntroSection({ data }: { data: CareerIntroData }) {
  return (
    <section className="section-compact career-intro-section [padding:30px_0] [background-color:var(--color-surface)]">
      <div className="section-container flex-responsive career-intro-container [width:100%] [max-width:1320px] [margin:0_auto] [padding:0_24px] max-[768px]:[padding:0_20px] [display:flex] max-[768px]:[flex-direction:column] max-[768px]:[gap:24px] [gap:32px] [align-items:center]">
        <div className="career-intro-content [flex:1]">
          <div className="career-intro-tagline [color:var(--color-accent)] [font-weight:600] [letter-spacing:0.1em] [margin-bottom:16px] [text-transform:uppercase]">{data.tagline}</div>
          <h2 className="career-intro-title [margin-bottom:24px]">{data.title}</h2>
          <div className="heading-decorator [display:flex] [align-items:center] [gap:6px] [margin-bottom:32px]"><div className="decorator-line [width:45px] [height:5px] [background-color:var(--color-accent)] [border-radius:10px]"/><div className="decorator-dot [width:8px] [height:8px] [background-color:var(--color-accent)] [border-radius:50%]"/></div>
          <p className="career-intro-desc [color:var(--color-text-light)] [font-size:1.05rem] [line-height:1.8] [margin-bottom:24px]">{data.description}</p>
          <div className="grid-responsive-4 mobile-grid-2 career-intro-perks-grid [display:grid] [grid-template-columns:repeat(4,_1fr)] max-[992px]:[grid-template-columns:repeat(2,_1fr)] max-[768px]:[grid-template-columns:1fr] [gap:16px]">
            {data.perks.map((perk) => <div key={perk.title} className="career-intro-perk-box [text-align:center]"><div className="career-intro-icon-wrap [display:inline-flex] [width:50px] [height:50px] [border-radius:50%] [background-color:rgba(var(--accent-rgb),0.1)] [color:var(--color-accent)] [align-items:center] [justify-content:center] [margin-bottom:16px]"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><PerkIcon type={perk.icon}/></svg></div><div className="career-intro-perk-title [font-weight:600] [font-size:0.9rem] [margin-bottom:8px]">{perk.title}</div><div className="career-intro-perk-desc [font-size:0.8rem] [color:var(--color-text-light)] [line-height:1.5]">{perk.desc}</div></div>)}
          </div>
        </div>
        <div className="career-intro-img-wrapper [flex:1] [width:100%]"><div className="career-intro-img-inner [width:100%] [height:400px] [border-radius:8px] [overflow:hidden]"><img src={data.image} alt={data.imageAlt} className="career-intro-img [width:100%] [height:100%] [object-fit:cover]" /></div></div>
      </div>
    </section>
  );
}
