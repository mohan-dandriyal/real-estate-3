import type { ServicesOverviewData, ServiceItem } from '@/type/section';
import React from 'react';
import Link from 'next/link';

export default function ServicesGridSection({ data, services = [] }: { data: ServicesOverviewData; services?: ServiceItem[] }) {
  return (
    <>
      
      <section className="services-grid-section [padding:30px_0] [background-color:var(--color-surface)]">
        <div className="section-container [width:100%] [max-width:1320px] [margin:0_auto] [padding:0_24px] max-[768px]:[padding:0_16px] max-[768px]:[overflow-x:hidden] max-[768px]:[width:100%] max-[768px]:[padding:0_20px]">
          <div className="services-grid-header [text-align:center] [margin-bottom:32px]">
            <div className="services-grid-tagline [color:var(--color-accent)] [font-weight:600] [letter-spacing:0.1em] [margin-bottom:16px]">{data.tagline}</div>
            <h2 className="services-grid-title [margin-bottom:16px]">{data.title}</h2>
            <p className="services-grid-desc [color:var(--color-text-light)] [max-width:600px] [margin:0_auto]">
              {data.description}
            </p>
          </div>

          <div className="services-grid-container [display:grid] [grid-template-columns:repeat(auto-fill,_minmax(220px,_1fr))] [gap:24px]">
            {services.map((srv, i: number) => (
              <div key={i} className="services-grid-card [background-color:var(--color-surface)] [border:1px_solid_var(--color-border)] [border-radius:12px] [padding:16px] [display:flex] [flex-direction:column]">
                <div className="services-grid-img-wrap [height:160px] [border-radius:8px] [overflow:hidden]">
                  <img src={srv.image} alt={srv.title} className="services-grid-img [width:100%] [height:100%] [object-fit:cover]" />
                </div>
                <div className="services-grid-content [padding:24px_8px_8px_8px] [display:flex] [flex-direction:column] [flex:1]">
                  <h3 className="services-grid-card-title [font-size:1.15rem] [font-weight:700] [margin-bottom:12px] [color:#111]">{srv.title}</h3>
                  <p className="services-grid-card-desc [color:var(--color-text-light)] [font-size:0.9rem] [margin-bottom:24px] [flex:1] [line-height:1.6]">
                    {srv.desc}
                  </p>
                  <Link href={`${data.detailBasePath}/${srv.id}`} className="services-grid-read-more [padding:10px_20px] [font-size:0.75rem] [font-weight:700] [letter-spacing:0.5px] [width:fit-content] [border:1px_solid_var(--color-border)] [border-radius:4px] [color:var(--color-text)] [text-decoration:none] [display:flex] [align-items:center] [gap:8px]">
                    {data.readMoreText} <span className="services-grid-read-more-icon [font-size:1.2em]">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
