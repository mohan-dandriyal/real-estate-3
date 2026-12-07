"use client";
import type { HistoryTabsData } from '@/type/section';
import { useState } from 'react';

export default function HistoryTabsSection({ data }: { data: HistoryTabsData }) {
  const [activeTab, setActiveTab] = useState(data.defaultTab);
  const active = data.tabs.find((tab) => tab.id === activeTab) || data.tabs[0];

  return (
    <section className="history-section bg-bg-alt py-12 lg:py-20">
      <div className="section-container [width:100%] [max-width:1320px] [margin:0_auto] [padding:0_24px] max-[768px]:[padding:0_20px]">
        <div className="history-header mb-6 border-b border-border pb-6 text-left">
          <div className="history-subtitle [color:var(--color-accent)] [font-weight:600] [letter-spacing:0.05em] [margin-bottom:16px] [font-size:0.9rem] [text-transform:uppercase] [display:flex] [align-items:center] [justify-content:center] [gap:8px]"><span className="history-subtitle-icon [color:var(--color-accent)] [opacity:0.5]" />{data.subtitle}</div>
          <h2 className="history-title [font-weight:800] [max-width:700px] [margin:0_auto] [color:var(--color-text)]">{data.title}</h2>
        </div>
        <div className="history-tabs-container mb-5 flex flex-wrap gap-2">
          {data.tabs.map((tab) => <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`history-tab-btn [padding:16px_32px] [font-size:1rem] [font-weight:600] [border-radius:4px] [transition:all_0.3s_ease] [white-space:nowrap] ${activeTab === tab.id ? '[background-color:var(--color-accent)] [color:#fff] [border:none] [box-shadow:0_10px_20px_rgba(var(--accent-rgb),0.2)]' : '[background-color:var(--color-surface)] [color:var(--color-text)] [border:1px_solid_var(--color-border)]'}`}>{tab.label}</button>)}
        </div>
        <div className="history-content-wrapper grid items-stretch gap-4 lg:grid-cols-[1.25fr_1fr]">
          <div className="history-img-wrapper aspect-[1.6] overflow-hidden rounded-lg lg:aspect-auto lg:min-h-72"><img src={active.image} alt={active.label} className="history-img [width:100%] [height:100%] [object-fit:cover] [transition:opacity_0.3s_ease]" /></div>
          <div className="history-timeline [flex:1] [display:flex] [flex-direction:column] [gap:32px] [justify-content:center]">
            {data.timeline.map((item) => <div key={item.date} className="timeline-item [display:flex] [align-items:stretch] [gap:24px] max-[768px]:[gap:12px]">
              <div className="timeline-date-box [position:relative] [width:130px] [background-color:var(--color-surface)] [color:var(--color-accent)] [display:flex] [flex-direction:column] [align-items:center] [justify-content:center] [padding:16px] [font-weight:700] [font-size:0.95rem] [line-height:1.4] [text-align:center] [box-shadow:0_4px_15px_rgba(0,0,0,0.03)] max-[768px]:[width:80px] max-[768px]:[padding:12px_8px] max-[768px]:[font-size:0.8rem]">{item.date.split(' ').map((word: string, index: number) => <div key={`${word}-${index}`}>{word}</div>)}<div className="timeline-triangle [position:absolute] [right:-8px] [top:50%] [transform:translateY(-50%)_rotate(45deg)] [width:16px] [height:16px] [background-color:var(--color-surface)] [z-index:2]" /></div>
              <div className="timeline-content-wrap [flex:1] [display:flex] [align-items:stretch] [background-color:var(--color-surface)] [box-shadow:0_4px_15px_rgba(0,0,0,0.03)]"><div className="timeline-img-wrap [width:140px] [flex-shrink:0] max-[768px]:[width:80px]"><img src={item.image} alt={item.title} className="timeline-img [width:100%] [height:100%] [object-fit:cover]" /></div><div className="timeline-text [padding:24px] [display:flex] [flex-direction:column] [justify-content:center] max-[768px]:[padding:16px]"><h4 className="timeline-title [font-size:1.2rem] [font-weight:700] [margin-bottom:8px] [color:var(--color-text)] max-[768px]:[font-size:1rem]">{item.title}</h4><p className="timeline-desc [font-size:0.95rem] [color:var(--color-text-light)] [line-height:1.6] [margin:0] max-[768px]:[font-size:0.8rem]">{item.desc}</p></div></div>
            </div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
