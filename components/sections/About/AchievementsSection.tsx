"use client";
import CountUp from "@/components/common/CountUp";
import type { AchievementsData } from "@/type/section";
import React from "react";
import Link from "next/link";

export default function AchievementsSection({
  data,
}: {
  data: AchievementsData;
}) {
  return (
    <>
      <section className="section-space [background-color:var(--color-bg-alt)] [position:relative] [z-index:1]">
        <div className="section-container section-shell">
          <div className="flex-responsive [display:flex] max-[768px]:[flex-direction:column] max-[768px]:[align-items:stretch] max-[768px]:[gap:24px] [display:flex] [background-color:var(--color-surface)] [box-shadow:0px_10px_40px_rgba(0,_0,_0,_0.05)] [overflow:hidden] [position:relative]">
            {/* Left Side (Plain White Background) */}
            <div className="p-mobile [flex:0_0_42%] [background-color:var(--color-surface)] p-5 sm:p-8 lg:p-12 [display:flex] [flex-direction:column] [justify-content:center]">
              <div className="[position:relative] [z-index:1]">
                <span className="section-kicker mb-3">{data.tagline}</span>
                <h2
                  className="mb-10 pr-5 text-primary"
                  dangerouslySetInnerHTML={{ __html: data.title }}
                ></h2>
                <Link
                  href={data.ctaUrl}
                  className="btn-rounded [display:inline-flex] [align-items:center] [justify-content:center] [background-color:var(--color-accent)] [color:#fff] [padding:8px_8px_8px_24px] [border-radius:50px] [font-size:1rem] [font-weight:700] [text-transform:none] [text-decoration:none] [border:none] [transition:0.3s_ease] [white-space:nowrap] [&_.icon-circle]:[width:40px] [&_.icon-circle]:[height:40px] [&_.icon-circle]:[background-color:var(--color-surface)] [&_.icon-circle]:[border-radius:50%] [&_.icon-circle]:[display:flex] [&_.icon-circle]:[align-items:center] [&_.icon-circle]:[justify-content:center] [&_.icon-circle]:[margin-left:16px] [&_.icon-circle]:[color:var(--color-accent)] max-[768px]:[font-size:0.7rem] max-[768px]:[padding:4px_4px_4px_10px] max-[768px]:[&_.icon-circle]:[width:24px] max-[768px]:[&_.icon-circle]:[height:24px] max-[768px]:[&_.icon-circle]:[margin-left:6px] max-[768px]:[&_.icon-circle_svg]:[width:12px] max-[768px]:[&_.icon-circle_svg]:[height:12px]"
                >
                  {data.ctaText}
                  <span className="icon-circle">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </Link>
              </div>
            </div>

            {/* Right Side (2x2 Grid) */}
            <div className="p-mobile w-full-mobile [flex:1] [padding:60px_40px_60px_80px] [background-color:transparent] [position:relative] [z-index:1]">
              <div className="grid-responsive-2 grid-2-mobile [display:grid] [grid-template-columns:repeat(2,_1fr)] max-[768px]:[grid-template-columns:1fr] [display:grid] [gap:0] [height:100%]">
                {/* Item 1 (Top Left) */}
                <div className="stat-block-2 max-[768px]:[flex-direction:column] max-[768px]:[align-items:center] max-[768px]:[text-align:center] max-[768px]:[padding:16px_8px] max-[768px]:[border:none] max-[768px]:[gap:12px] max-[768px]:[&:nth-child(1)]:[border-bottom:1px_solid_var(--color-border)] max-[768px]:[&:nth-child(2)]:[border-bottom:1px_solid_var(--color-border)] max-[768px]:[&:nth-child(odd)]:[border-right:1px_solid_var(--color-border)] max-[768px]:[&_.icon-wrap]:[width:56px] max-[768px]:[&_.icon-wrap]:[height:56px] max-[768px]:[&_.icon-wrap_svg]:[width:28px] max-[768px]:[&_.icon-wrap_svg]:[height:28px] max-[768px]:[&_h3]:[font-size:1.5rem] max-[768px]:[&_p]:[font-size:0.85rem] max-[768px]:[&_p]:[margin-top:4px] [display:flex] [align-items:center] [gap:20px] [padding:20px] [border-right:1px_solid_var(--color-border)] [border-bottom:1px_solid_var(--color-border)]">
                  <div className="icon-wrap [width:80px] [height:80px] [border-radius:50%] [background-color:var(--color-surface)] [box-shadow:0_5px_20px_rgba(0,0,0,0.08)] [display:flex] [align-items:center] [justify-content:center] [flex-shrink:0]">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--color-text)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                      <rect
                        x="8"
                        y="2"
                        width="8"
                        height="4"
                        rx="1"
                        ry="1"
                      ></rect>
                      <path d="M9 14h6"></path>
                      <path d="M9 10h6"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="[font-size:2.5rem] [font-weight:800] [margin:0] [color:var(--color-primary)] [line-height:1]">
                      <CountUp value={data.stats[0].value} />
                      {data.stats[0].suffix}
                      <span className="[color:var(--color-accent)]">
                        {data.stats[0].symbol}
                      </span>
                    </h3>
                    <p className="[margin:8px_0_0] [color:var(--color-text-light)] [font-size:1rem]">
                      {data.stats[0].label}
                    </p>
                  </div>
                </div>

                {/* Item 2 (Top Right) */}
                <div className="stat-block-2 max-[768px]:[flex-direction:column] max-[768px]:[align-items:center] max-[768px]:[text-align:center] max-[768px]:[padding:16px_8px] max-[768px]:[border:none] max-[768px]:[gap:12px] max-[768px]:[&:nth-child(1)]:[border-bottom:1px_solid_var(--color-border)] max-[768px]:[&:nth-child(2)]:[border-bottom:1px_solid_var(--color-border)] max-[768px]:[&:nth-child(odd)]:[border-right:1px_solid_var(--color-border)] max-[768px]:[&_.icon-wrap]:[width:56px] max-[768px]:[&_.icon-wrap]:[height:56px] max-[768px]:[&_.icon-wrap_svg]:[width:28px] max-[768px]:[&_.icon-wrap_svg]:[height:28px] max-[768px]:[&_h3]:[font-size:1.5rem] max-[768px]:[&_p]:[font-size:0.85rem] max-[768px]:[&_p]:[margin-top:4px] [display:flex] [align-items:center] [gap:20px] [padding:20px_20px_20px_40px] [border-bottom:1px_solid_var(--color-border)]">
                  <div className="icon-wrap [width:80px] [height:80px] [border-radius:50%] [background-color:var(--color-surface)] [box-shadow:0_5px_20px_rgba(0,0,0,0.08)] [display:flex] [align-items:center] [justify-content:center] [flex-shrink:0]">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--color-text)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="[font-size:2.5rem] [font-weight:800] [margin:0] [color:var(--color-primary)] [line-height:1]">
                      <CountUp value={data.stats[1].value} />
                      {data.stats[1].suffix}
                      <span className="[color:var(--color-accent)]">
                        {data.stats[1].symbol}
                      </span>
                    </h3>
                    <p className="[margin:8px_0_0] [color:var(--color-text-light)] [font-size:1rem]">
                      {data.stats[1].label}
                    </p>
                  </div>
                </div>

                {/* Item 3 (Bottom Left) */}
                <div className="stat-block-2 max-[768px]:[flex-direction:column] max-[768px]:[align-items:center] max-[768px]:[text-align:center] max-[768px]:[padding:16px_8px] max-[768px]:[border:none] max-[768px]:[gap:12px] max-[768px]:[&:nth-child(1)]:[border-bottom:1px_solid_var(--color-border)] max-[768px]:[&:nth-child(2)]:[border-bottom:1px_solid_var(--color-border)] max-[768px]:[&:nth-child(odd)]:[border-right:1px_solid_var(--color-border)] max-[768px]:[&_.icon-wrap]:[width:56px] max-[768px]:[&_.icon-wrap]:[height:56px] max-[768px]:[&_.icon-wrap_svg]:[width:28px] max-[768px]:[&_.icon-wrap_svg]:[height:28px] max-[768px]:[&_h3]:[font-size:1.5rem] max-[768px]:[&_p]:[font-size:0.85rem] max-[768px]:[&_p]:[margin-top:4px] [display:flex] [align-items:center] [gap:20px] [padding:40px_20px_20px_20px] [border-right:1px_solid_var(--color-border)]">
                  <div className="icon-wrap [width:80px] [height:80px] [border-radius:50%] [background-color:var(--color-surface)] [box-shadow:0_5px_20px_rgba(0,0,0,0.08)] [display:flex] [align-items:center] [justify-content:center] [flex-shrink:0]">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--color-text)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                  </div>
                  <div>
                    <h3 className="[font-size:2.5rem] [font-weight:800] [margin:0] [color:var(--color-primary)] [line-height:1]">
                      <CountUp value={data.stats[2].value} />
                      {data.stats[2].suffix}
                      <span className="[color:var(--color-accent)]">
                        {data.stats[2].symbol}
                      </span>
                    </h3>
                    <p className="[margin:8px_0_0] [color:var(--color-text-light)] [font-size:1rem]">
                      {data.stats[2].label}
                    </p>
                  </div>
                </div>

                {/* Item 4 (Bottom Right) */}
                <div className="stat-block-2 max-[768px]:[flex-direction:column] max-[768px]:[align-items:center] max-[768px]:[text-align:center] max-[768px]:[padding:16px_8px] max-[768px]:[border:none] max-[768px]:[gap:12px] max-[768px]:[&:nth-child(1)]:[border-bottom:1px_solid_var(--color-border)] max-[768px]:[&:nth-child(2)]:[border-bottom:1px_solid_var(--color-border)] max-[768px]:[&:nth-child(odd)]:[border-right:1px_solid_var(--color-border)] max-[768px]:[&_.icon-wrap]:[width:56px] max-[768px]:[&_.icon-wrap]:[height:56px] max-[768px]:[&_.icon-wrap_svg]:[width:28px] max-[768px]:[&_.icon-wrap_svg]:[height:28px] max-[768px]:[&_h3]:[font-size:1.5rem] max-[768px]:[&_p]:[font-size:0.85rem] max-[768px]:[&_p]:[margin-top:4px] [display:flex] [align-items:center] [gap:20px] [padding:40px_20px_20px_40px]">
                  <div className="icon-wrap [width:80px] [height:80px] [border-radius:50%] [background-color:var(--color-surface)] [box-shadow:0_5px_20px_rgba(0,0,0,0.08)] [display:flex] [align-items:center] [justify-content:center] [flex-shrink:0]">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--color-text)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="8" r="7"></circle>
                      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                    </svg>
                  </div>
                  <div>
                    <h3 className="[font-size:2.5rem] [font-weight:800] [margin:0] [color:var(--color-primary)] [line-height:1]">
                      <CountUp value={data.stats[3].value} />
                      {data.stats[3].suffix}
                      <span className="[color:var(--color-accent)]">
                        {data.stats[3].symbol}
                      </span>
                    </h3>
                    <p className="[margin:8px_0_0] [color:var(--color-text-light)] [font-size:1rem]">
                      {data.stats[3].label}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
