import type { TeamData } from '@/type/section';
import React from 'react';
import Link from 'next/link';

export default function TeamsGridSection({ data }: { data: TeamData }) {
  const teams = data.teams;
  return (
    <>
      
      <section className="teams-grid-section [padding:30px_0] [background-color:var(--color-surface)]">
        <div className="section-container [width:100%] [max-width:1320px] [margin:0_auto] [padding:0_24px] max-[768px]:[padding:0_16px] max-[768px]:[overflow-x:hidden] max-[768px]:[width:100%] max-[768px]:[padding:0_20px]">
          <div className="teams-grid-header [text-align:center] [margin-bottom:24px]">
            <div className="teams-grid-subtitle [color:var(--color-accent)] [font-weight:600] [letter-spacing:0.1em] [margin-bottom:16px] [text-transform:uppercase] [display:flex] [align-items:center] [justify-content:center] [gap:8px]">
              <span className="teams-grid-subtitle-icon [color:var(--color-accent)] [opacity:0.5]"></span> {data.ui.subtitle}
            </div>
            <h2>
              {data.ui.title}
            </h2>
          </div>

          <div className="grid-responsive-4 teams-grid-container [display:grid] [grid-template-columns:repeat(4,_1fr)] max-[992px]:[grid-template-columns:repeat(2,_1fr)] max-[768px]:[grid-template-columns:1fr] [gap:32px]">
            {teams.map((member, i: number) => (
              <div key={i} className="teams-grid-card [background-color:var(--color-surface)] [border-radius:4px] [overflow:hidden] [box-shadow:0_10px_30px_rgba(0,0,0,0.05)] [position:relative]">
                <div className="teams-grid-img-wrap [height:320px] [overflow:hidden]">
                  <img src={member.image} alt={member.name} className="teams-grid-img [width:100%] [height:100%] [object-fit:cover]" />
                </div>

                <div className="teams-grid-info [padding:24px] [display:flex] [justify-content:space-between] [align-items:flex-start]">
                  <div>
                    <h3 className="teams-grid-name [font-size:1.2rem] [margin-bottom:4px]">
                      <Link href={`${data.ui.detailBasePath}/${member.id}`} className="teams-grid-name-link [color:inherit] [text-decoration:none]">{member.name}</Link>
                    </h3>
                    <div className="teams-grid-role [color:var(--color-accent)] [font-size:0.9rem] [font-weight:500]">{member.role}</div>
                  </div>

                  <Link href={`${data.ui.detailBasePath}/${member.id}`} className="teams-grid-btn [width:32px] [height:32px] [border-radius:50%] [background-color:var(--color-accent)] [color:#fff] [display:flex] [align-items:center] [justify-content:center] [flex-shrink:0] [margin-top:4px]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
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
