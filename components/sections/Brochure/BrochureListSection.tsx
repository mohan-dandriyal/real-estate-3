import type { BrochureData } from '@/type/section';
import React from 'react';

export default function BrochureListSection({ data }: { data: BrochureData }) {
  const brochures = data.brochures;
  return (
    <>
      
      <div className="grid-responsive-4 brochure-list-grid [display:grid] [grid-template-columns:repeat(4,_1fr)] max-[992px]:[grid-template-columns:repeat(2,_1fr)] max-[768px]:[grid-template-columns:1fr] [gap:24px]">
        {brochures.map((brochure, i: number) => (
          <div key={i} className="brochure-list-card [background-color:var(--color-surface)] [border-radius:12px] [padding:16px] [border:1px_solid_var(--color-border)] [box-shadow:0_4px_20px_rgba(0,0,0,0.03)] [display:flex] [flex-direction:column]">
            <div className="brochure-list-img-wrap [height:250px] [border-radius:8px] [overflow:hidden] [margin-bottom:20px]">
              <img src={brochure.image} alt={brochure.title} className="brochure-list-img [width:100%] [height:100%] [object-fit:cover]" />
            </div>
            <div className="brochure-list-content [display:flex] [flex-direction:column] [flex:1]">
              <h3 className="brochure-list-title [font-size:1.25rem] [margin-bottom:12px]">{brochure.title}</h3>
              <p className="brochure-list-desc [color:var(--color-text-light)] [font-size:0.9rem] [line-height:1.6] [margin-bottom:24px] [flex:1]">
                {brochure.desc}
              </p>
              <a href={brochure.fileUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary brochure-list-btn [display:inline-flex] [align-items:center] [justify-content:center] [background-color:transparent] [color:var(--color-accent)] [border:1px_solid_var(--color-accent)] [padding:14px_28px] [border-radius:4px] [font-weight:500] [font-size:0.95rem] [transition:all_0.3s_ease] hover:[background-color:var(--color-accent)] hover:[color:#fff] [width:100%] [display:flex] [gap:8px] [background-color:var(--color-surface)] [text-decoration:none] [padding:12px_0] [font-weight:600]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                {data.downloadLabel}
              </a>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
