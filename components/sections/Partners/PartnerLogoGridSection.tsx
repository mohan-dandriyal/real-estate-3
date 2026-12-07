import type { PartnerData } from '@/type/section';
import React from 'react';

export default function PartnerLogoGridSection({ data }: { data: PartnerData }) {
  const partners = data.partners;
  return (
    <>
      

      <div className="partner-logo-header mb-7 border-b border-border pb-6 text-left">
        <div className="partner-logo-subtitle [color:var(--color-accent)] [font-weight:600] [letter-spacing:0.1em] [margin-bottom:16px] [text-transform:uppercase]">
          {data.ui.subtitle}
        </div>
        <h2 className="partner-logo-title mb-2">
          {data.ui.title}
        </h2>
        <div className="heading-decorator hidden"><div className="decorator-line [width:45px] [height:5px] [background-color:var(--color-accent)] [border-radius:10px]"></div><div className="decorator-dot [width:8px] [height:8px] [background-color:var(--color-accent)] [border-radius:50%]"></div></div>
        <p className="partner-logo-desc max-w-prose text-sm leading-relaxed text-text-light">
          {data.ui.description}
        </p>
      </div>

      {/* Partners Grid */}
      <div className="partner-logo-grid mb-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-4">
        {partners.map((partner, i: number) => (
          <div key={i} className="partner-logo-box grid h-32 place-items-center !rounded-none bg-surface p-5 !shadow-none lg:h-44">
            <img src={`${data.logoBasePath}/${partner.filename}`} alt={partner.name} className="partner-logo-img size-full object-contain" />
          </div>
        ))}
      </div>
    </>
  );
}
