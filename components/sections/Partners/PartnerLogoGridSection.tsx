import type { PartnerData } from '@/type/section';
import React from 'react';

export default function PartnerLogoGridSection({ data }: { data: PartnerData }) {
  const partners = data.partners;
  return (
    <>
      

      <div className="partner-logo-header [text-align:center] [margin-bottom:24px]">
        <div className="partner-logo-subtitle [color:var(--color-accent)] [font-weight:600] [letter-spacing:0.1em] [margin-bottom:16px] [text-transform:uppercase]">
          {data.ui.subtitle}
        </div>
        <h2 className="partner-logo-title [margin-bottom:24px] [max-width:600px] [margin:0_auto]">
          {data.ui.title}
        </h2>
        <div className="heading-decorator center [display:flex] [align-items:center] [gap:6px] [margin-bottom:32px] [&.center]:[justify-content:center] [&.center]:[margin:0_auto_32px_auto]"><div className="decorator-line [width:45px] [height:5px] [background-color:var(--color-accent)] [border-radius:10px]"></div><div className="decorator-dot [width:8px] [height:8px] [background-color:var(--color-accent)] [border-radius:50%]"></div></div>
        <p className="partner-logo-desc [color:var(--color-text-light)] [max-width:600px] [margin:0_auto] [font-size:1rem] [line-height:1.6]">
          {data.ui.description}
        </p>
      </div>

      {/* Partners Grid */}
      <div className="grid-responsive-4 partners-mobile-grid partner-logo-grid [display:grid] [grid-template-columns:repeat(4,_1fr)] max-[992px]:[grid-template-columns:repeat(2,_1fr)] max-[768px]:[grid-template-columns:1fr] [gap:24px] [margin-bottom:60px] max-[768px]:[grid-template-columns:repeat(2,_1fr)] max-[768px]:[gap:16px]">
        {partners.map((partner, i: number) => (
          <div key={i} className="partner-logo-box [background-color:var(--color-surface)] [border:1px_solid_var(--color-border)] [border-radius:8px] [padding:16px_24px] [display:flex] [align-items:center] [justify-content:center] [height:140px] [box-shadow:0_2px_10px_rgba(0,0,0,0.01)] max-[768px]:[height:100px] max-[768px]:[padding:12px]">
            <img src={`${data.logoBasePath}/${partner.filename}`} alt={partner.name} className="partner-logo-img [width:100%] [height:100%] [object-fit:contain] [transform:scale(1.2)] max-[768px]:[transform:scale(1)]" />
          </div>
        ))}
      </div>
    </>
  );
}
