import type { CareerJobsData } from "@/type/section";
import React from "react";
import Link from "next/link";

export default function CareerListSection({ data }: { data: CareerJobsData }) {
  const careers = data.careers;
  return (
    <>
      <section className="career-list-section bg-bg-alt section-space">
        <div className="section-container section-shell">
          <div className="career-list-header mb-7 border-b border-border pb-6 text-left">
            <div className="career-list-tagline section-kicker mb-3">
              {data.ui.tagline}
            </div>
            <h2>{data.ui.title}</h2>
            <div className="heading-decorator hidden">
              <div className="decorator-line [width:45px] [height:5px] [background-color:var(--color-accent)] [border-radius:10px]"></div>
              <div className="decorator-dot [width:8px] [height:8px] [background-color:var(--color-accent)] [border-radius:50%]"></div>
            </div>
          </div>

          <div className="career-list-container grid gap-4 lg:grid-cols-2">
            {careers.map((job, i: number) => (
              <div
                key={i}
                className="job-card career-list-job-card [background-color:var(--color-surface)] [border-radius:8px] [padding:32px] [display:flex] [align-items:center] [justify-content:space-between] [box-shadow:0_4px_20px_rgba(0,0,0,0.03)] [border:1px_solid_var(--color-border)] max-[768px]:[flex-direction:column] max-[768px]:[align-items:flex-start] max-[768px]:[gap:24px] max-[768px]:[padding:24px]"
              >
                <div className="header-part career-list-header-part [display:flex] [align-items:center] [gap:24px]">
                  <div className="icon-wrap career-list-icon-wrap [width:64px] [height:64px] [border-radius:50%] [background-color:rgba(var(--accent-rgb),0.1)] [color:var(--color-accent)] [display:flex] [align-items:center] [justify-content:center] [flex-shrink:0]">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <rect
                        x="2"
                        y="7"
                        width="20"
                        height="14"
                        rx="2"
                        ry="2"
                      ></rect>
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="job-title career-list-job-title [font-size:1.25rem] [margin-bottom:8px]">
                      {job.title}
                    </h3>
                    <p className="job-desc career-list-job-desc [color:var(--color-text-light)] [font-size:0.95rem] [margin:0] [max-width:400px]">
                      {job.desc}
                    </p>
                  </div>
                </div>

                <div className="meta-part career-list-meta-part [display:flex] [align-items:center] [gap:40px] max-[768px]:[flex-direction:column] max-[768px]:[align-items:flex-start] max-[768px]:[gap:24px] max-[768px]:[width:100%]">
                  <div>
                    <div className="career-list-meta-item [display:flex] [align-items:center] [gap:8px] [color:var(--color-text-light)] [margin-bottom:8px] [font-size:0.9rem] last:[margin-bottom:0]">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                      {job.location}
                    </div>
                    <div className="career-list-meta-item [display:flex] [align-items:center] [gap:8px] [color:var(--color-text-light)] [margin-bottom:8px] [font-size:0.9rem] last:[margin-bottom:0]">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <rect
                          x="2"
                          y="7"
                          width="20"
                          height="14"
                          rx="2"
                          ry="2"
                        ></rect>
                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                      </svg>
                      {job.jobType}
                    </div>
                  </div>

                  <Link
                    href={`${data.ui.detailBasePath}/${job.id}`}
                    className="btn-secondary apply-btn career-list-apply-btn [display:inline-flex] [align-items:center] [justify-content:center] [background-color:transparent] [color:var(--color-accent)] [border:1px_solid_var(--color-accent)] [padding:14px_28px] [border-radius:4px] [font-weight:500] [font-size:0.95rem] [transition:all_0.3s_ease] hover:[background-color:var(--color-accent)] hover:[color:#fff] [padding:12px_32px]"
                  >
                    {data.ui.applyText}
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
