import type { StatsData } from '@/type/section';
import React from 'react';

export default function StatsSection({ data }: { data: StatsData }) {
  const stats = data.stats;
  if (!stats.length) return null;

  return (
    <>
      
      <section className="section-compact stats-section [position:relative] [overflow:hidden] [color:#fff] [padding:30px_0]">
        <img src={data.backgroundImage} alt="" className="[position:absolute] [inset:0] [width:100%] [height:100%] [object-fit:cover] [z-index:0]" />
        <div className="[position:absolute] [inset:0] [background:rgba(20,20,20,0.85)] [z-index:0]"></div>
        <div className="section-container [position:relative] [z-index:1] [width:100%] [max-width:1320px] [margin:0_auto] [padding:0_24px] max-[768px]:[padding:0_16px] max-[768px]:[overflow-x:hidden] max-[768px]:[width:100%] max-[768px]:[padding:0_20px]">
          <div className="grid-responsive-4 mobile-grid-2 stats-grid [display:grid] [grid-template-columns:repeat(4,_1fr)] max-[992px]:[grid-template-columns:repeat(2,_1fr)] max-[768px]:[grid-template-columns:1fr] [gap:40px] [text-align:center]">
            {stats.map((stat, index: number) => (
              <div key={index} className={`stat-box max-[768px]:[border-right:none] max-[768px]:[padding-right:0] ${index !== stats.length - 1 ? '[border-right:1px_solid_rgba(255,255,255,0.1)] [padding-right:40px]' : '[border-right:none] [padding-right:0]'}`} >
                <div className="stat-icon-wrap [margin-bottom:16px] [display:flex] [justify-content:center]">
                  {index === 0 && <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4h16v4c0 4.42-3.58 8-8 8s-8-3.58-8-8V4z"/><path d="M12 16v6"/><path d="M8 22h8"/><path d="M4 8H2"/><path d="M22 8h-2"/></svg>}
                  {index === 1 && <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>}
                  {index === 2 && <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>}
                  {index === 3 && <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 21h18"/><path d="M9 8h1"/><path d="M9 12h1"/><path d="M9 16h1"/><path d="M14 8h1"/><path d="M14 12h1"/><path d="M14 16h1"/><path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"/></svg>}
                </div>
                <div className="stat-val-text [font-size:2.8rem] [font-weight:800] [margin-bottom:8px]">{stat.value}</div>
                <div className="stat-label-text [color:rgba(255,255,255,0.7)] [font-size:0.9rem] [text-transform:uppercase] [letter-spacing:2px]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
