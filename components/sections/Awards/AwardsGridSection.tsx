import type { AwardsData } from '@/type/section';
import React from 'react';

export default function AwardsGridSection({ data }: { data: AwardsData }) {
  const awards = data.awards;
  return (
    <>
      
      <section className="section-compact awards-section [padding:30px_0] [background-color:var(--color-surface)] max-[768px]:[padding:20px_0]">
        <div className="section-container [width:100%] [max-width:1320px] [margin:0_auto] [padding:0_24px] max-[768px]:[padding:0_16px] max-[768px]:[overflow-x:hidden] max-[768px]:[width:100%] max-[768px]:[padding:0_20px]">
          <div className="awards-header [text-align:center] [margin-bottom:24px]">
            <div className="awards-subtitle [color:var(--color-accent)] [font-weight:600] [letter-spacing:0.1em] [margin-bottom:16px] [text-transform:uppercase]">
              {data.ui.subtitle}
            </div>
            <h2 className="awards-title [margin-bottom:24px] [max-width:800px] [margin-left:auto] [margin-right:auto]">
              {data.ui.title}
            </h2>
            <div className="heading-decorator center [display:flex] [align-items:center] [gap:6px] [margin-bottom:32px] [&.center]:[justify-content:center] [&.center]:[margin:0_auto_32px_auto]"><div className="decorator-line [width:45px] [height:5px] [background-color:var(--color-accent)] [border-radius:10px]"></div><div className="decorator-dot [width:8px] [height:8px] [background-color:var(--color-accent)] [border-radius:50%]"></div></div>
            <p className="awards-desc [color:var(--color-text-light)] [max-width:700px] [margin:0_auto] [font-size:1.05rem] [line-height:1.6]">
              {data.ui.description}
            </p>
          </div>

          <div className="grid-responsive-4 mobile-grid-2 awards-grid [display:grid] [grid-template-columns:repeat(4,_1fr)] max-[992px]:[grid-template-columns:repeat(2,_1fr)] max-[768px]:[grid-template-columns:1fr] [gap:32px] max-[768px]:[grid-template-columns:repeat(2,_1fr)] max-[768px]:[gap:12px]">
            {awards.map((award, i) => (
              <div key={i} className="award-card [text-align:center] [display:flex] [flex-direction:column] [align-items:center]">
                <div className="award-img-box [background-color:var(--color-bg-alt)] [width:100%] [height:280px] [display:flex] [align-items:center] [justify-content:center] [padding:24px] [margin-bottom:24px] [border-radius:4px] max-[768px]:[height:140px] max-[768px]:[padding:12px] max-[768px]:[margin-bottom:12px]">
                  <img src={award.image} alt={award.title} className="award-img [max-height:100%] [max-width:100%] [object-fit:contain]" />
                </div>
                <div className="award-year [color:var(--color-accent)] [font-weight:700] [font-size:1.2rem] [margin-bottom:8px]">
                  {award.year}
                </div>
                <div className="award-divider [width:32px] [height:2px] [background-color:var(--color-accent)] [margin-bottom:12px]"></div>
                <h3 className="award-title [font-size:1.1rem] [font-weight:700] [margin-bottom:12px] [line-height:1.4] [color:#111] max-[768px]:[font-size:0.95rem] max-[768px]:[margin-bottom:6px]">{award.title}</h3>
                <p className="award-desc [color:var(--color-text-light)] [font-size:0.9rem] [line-height:1.6] max-[768px]:[font-size:0.75rem] max-[768px]:[line-height:1.4]">{award.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
