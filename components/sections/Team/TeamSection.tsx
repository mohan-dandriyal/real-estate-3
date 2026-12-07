"use client";
import type { TeamData } from '@/type/section';
import React from 'react';
import Link from 'next/link';

export default function TeamSection({ data }: { data: TeamData }) {
  return (
    <>
      
      <section className="team-home-section bg-bg-alt py-12 lg:py-20">
        <div className="section-container [width:100%] [max-width:1320px] [margin:0_auto] [padding:0_24px] max-[768px]:[padding:0_16px] max-[768px]:[overflow-x:hidden] max-[768px]:[width:100%] max-[768px]:[padding:0_20px]">
          <div className="team-home-header mb-7 border-b border-border pb-6 text-left">
            <div className="team-home-subtitle [color:var(--color-accent)] [font-weight:600] [letter-spacing:0.05em] [margin-bottom:16px] [font-size:0.9rem] [text-transform:uppercase] [display:flex] [align-items:center] [justify-content:center] [gap:8px]">
              <span className="team-home-subtitle-icon [color:var(--color-accent)] [opacity:0.5]"></span> {data.subtitle}
            </div>
            <h2 className="team-home-title [font-weight:800] text-text">
              {data.title}
            </h2>
          </div>

          <div className="team-home-grid grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
            {data.teams.slice(0, 4).map((member, i: number) => (
              <Link href={`${data.ui.detailBasePath}/${member.id}`} key={i} className="team-home-card [display:flex] [flex-direction:column] [align-items:center] [transition:transform_0.3s_ease] [cursor:pointer] [text-decoration:none] hover:[transform:translateY(-10px)]">
                {/* Bordered Image Box (No border radius) */}
                <div className="team-home-img-wrap [width:100%] [padding:12px] [border:1px_solid_var(--color-border)] [display:flex]">
                  <div className="team-home-img-inner [width:100%] [height:280px] [overflow:hidden]">
                    {/* Note: since the actual images are missing, using fallback objectFit cover */}
                    <img src={member.image} alt={member.name} className="team-home-img [width:100%] [height:100%] [object-fit:cover]" />
                  </div>
                </div>
                {/* Text Below */}
                <div className="team-home-info [padding-top:20px] [text-align:center]">
                  <h4 className="team-home-name [font-size:1.25rem] [font-weight:700] text-text [margin-bottom:8px]">{member.name}</h4>
                  <p className="team-home-role [color:var(--color-accent)] [font-size:0.9rem] [font-weight:600] [margin:0]">{member.role}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
