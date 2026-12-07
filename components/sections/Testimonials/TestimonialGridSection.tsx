import type { TestimonialData } from '@/type/section';
import React from 'react';

export default function TestimonialGridSection({ data }: { data: TestimonialData }) {
  return (
    <>
      
      <section className="section-compact testigrid-section [padding:30px_0] [background-color:var(--color-bg-alt)] max-[768px]:[padding:20px_0]">
        <div className="section-container [width:100%] [max-width:1320px] [margin:0_auto] [padding:0_24px] max-[768px]:[padding:0_16px] max-[768px]:[overflow-x:hidden] max-[768px]:[width:100%] max-[768px]:[padding:0_20px]">
          <div className="testigrid-header [text-align:center] [margin-bottom:24px]">
            <div className="testigrid-subtitle [color:var(--color-accent)] [font-weight:600] [letter-spacing:0.1em] [margin-bottom:16px] [text-transform:uppercase]">
              {data.gridSubtitle}
            </div>
            <h2 className="testigrid-title [margin-bottom:24px]">{data.gridTitle}</h2>
            <div className="heading-decorator center [display:flex] [align-items:center] [gap:6px] [margin-bottom:32px] [&.center]:[justify-content:center] [&.center]:[margin:0_auto_32px_auto]"><div className="decorator-line [width:45px] [height:5px] [background-color:var(--color-accent)] [border-radius:10px]"></div><div className="decorator-dot [width:8px] [height:8px] [background-color:var(--color-accent)] [border-radius:50%]"></div></div>
            <p className="testigrid-desc [color:var(--color-text-light)] [max-width:600px] [margin:0_auto]">
              {data.gridDescription}
            </p>
          </div>

          <div className="testigrid-container [display:grid] [grid-template-columns:repeat(auto-fill,_minmax(320px,_1fr))] [gap:32px]">
            {data.testimonials.map((t, i: number) => (
              <div key={i} className="testigrid-card [background-color:var(--color-surface)] [padding:32px] [border-radius:12px] [border:1px_solid_rgba(0,0,0,0.05)] [box-shadow:0_4px_20px_rgba(0,0,0,0.02)] [display:flex] [flex-direction:column]">
                <svg width="36" height="36" viewBox="0 0 24 24" className="testigrid-quote-icon [fill:var(--color-accent)] [margin-bottom:20px]">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="testigrid-text [color:#444] [margin-bottom:24px] [font-size:0.95rem] [line-height:1.6] [flex:1] [font-weight:500]">
                  {t.content}
                </p>
                
                <div className="testigrid-author-area [display:flex] [align-items:center] [gap:16px] [border-top:1px_solid_rgba(0,0,0,0.05)] [padding-top:24px]">
                  <div className="testigrid-author-img-wrap [width:56px] [height:56px] [border-radius:50%] [overflow:hidden] [flex-shrink:0]">
                    <img src={t.image} alt={t.name} className="testigrid-author-img [width:100%] [height:100%] [object-fit:cover]" />
                  </div>
                  <div>
                    <div className="testigrid-author-name [font-weight:700] [font-size:1.05rem] [color:#111] [margin-bottom:4px]">{t.name}</div>
                    <div className="testigrid-author-role [font-size:0.85rem] [color:var(--color-text-light)] [margin-bottom:8px]">{t.role}</div>
                    <div className="testigrid-rating [color:var(--color-accent)] [font-size:1rem] [display:flex] [gap:2px]">
                      {'★'.repeat(t.rating)}{'☆'.repeat(5-t.rating)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
