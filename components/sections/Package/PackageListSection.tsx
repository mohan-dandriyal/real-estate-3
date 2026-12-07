import type { PackageData } from '@/type/section';
import React from 'react';
import Link from 'next/link';

export default function PackageListSection({ data }: { data: PackageData }) {
  const packages = data.packages;
  return (
    <>
      
      <section className="pkg-section [padding:30px_0] [background-color:var(--color-surface)]">
        <div className="section-container [width:100%] [max-width:1320px] [margin:0_auto] [padding:0_24px] max-[768px]:[padding:0_16px] max-[768px]:[overflow-x:hidden] max-[768px]:[width:100%] max-[768px]:[padding:0_20px]">
          <div className="pkg-header [text-align:center] [margin-bottom:24px]">
            <div className="pkg-subtitle [color:var(--color-accent)] [font-weight:600] [letter-spacing:0.05em] [margin-bottom:16px] [display:inline-block] [padding:4px_16px] [background-color:rgba(255,_107,_0,_0.1)] [border-radius:20px]">
              {data.ui.subtitle}
            </div>
            <h2 className="pkg-title [max-width:800px] [margin:0_auto]">
              {data.ui.title}
            </h2>
            <div className="heading-decorator center [display:flex] [align-items:center] [gap:6px] [margin-bottom:32px] [&.center]:[justify-content:center] [&.center]:[margin:0_auto_32px_auto]"><div className="decorator-line [width:45px] [height:5px] [background-color:var(--color-accent)] [border-radius:10px]"></div><div className="decorator-dot [width:8px] [height:8px] [background-color:var(--color-accent)] [border-radius:50%]"></div></div>
          </div>

          <div className="pkg-grid [display:flex] [justify-content:center] [gap:32px] [flex-wrap:wrap]">
            {packages.map((pkg, i: number) => (
              <div key={i} className={`pkg-card [flex:1_1_300px] [max-width:350px] [padding:50px_40px] [border-radius:8px] [position:relative] [overflow:hidden] ${pkg.recommended ? 'pkg-card-recommended [background-color:var(--color-primary)] [color:#fff] [box-shadow:0_20px_40px_rgba(0,0,0,0.1)] [border:none]' : 'pkg-card-normal [background-color:var(--color-surface)] [color:var(--color-text)] [box-shadow:0_10px_30px_rgba(0,0,0,0.05)] [border:1px_solid_var(--color-border)]'}`}>
                {/* Decorative dots background for recommended */}
                {pkg.recommended && (
                  <div className="pkg-dots-bg [position:absolute] [top:0] [left:0] [right:0] [bottom:0] [background-image:radial-gradient(circle,_rgba(255,255,255,0.1)_1px,_transparent_1px)] [background-size:20px_20px] [pointer-events:none]"></div>
                )}

                <div className="pkg-content [position:relative] [z-index:1]">
                  <h3 className={`pkg-name [font-size:1.25rem] [margin-bottom:32px] [padding-bottom:16px] [display:inline-block] ${pkg.recommended ? 'pkg-name-recommended [border-bottom:2px_solid_rgba(255,255,255,0.2)]' : 'pkg-name-normal [border-bottom:2px_solid_var(--color-border)]'}`}>
                    {pkg.name}
                  </h3>
                  
                  <div className="pkg-price-wrap [display:flex] [align-items:baseline] [gap:8px] [margin-bottom:24px]">
                    <span className="pkg-price [font-size:3.5rem] [font-weight:700] [color:var(--color-accent)] [line-height:1]">${pkg.price}.00</span>
                    <span className={`pkg-period [font-size:0.9rem] ${pkg.recommended ? 'pkg-period-recommended [color:rgba(255,255,255,0.6)]' : 'pkg-period-normal [color:var(--color-text-light)]'}`}>{data.ui.periodSuffix}</span>
                  </div>

                  <ul className="pkg-features [list-style:none] [padding:0] [margin:0_0_40px] [display:flex] [flex-direction:column] [gap:20px]">
                    {pkg.features.map((feat: string, j: number) => (
                      <li key={j} className={`pkg-feature-item [display:flex] [align-items:center] [gap:12px] [font-size:0.95rem] ${pkg.recommended ? 'pkg-feature-recommended [color:rgba(255,255,255,0.8)]' : 'pkg-feature-normal [color:var(--color-text-light)]'}`}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        {feat}
                      </li>
                    ))}
                  </ul>

                  <Link href={data.ui.chooseUrl} className="btn-primary pkg-choose-btn [display:inline-flex] [align-items:center] [justify-content:center] [background-color:var(--color-accent)] [color:#fff] [padding:14px_28px] [border-radius:4px] [font-weight:500] [font-size:0.95rem] [transition:all_0.3s_ease] hover:[background-color:var(--color-accent-hover)] hover:[transform:translateY(-2px)] max-[768px]:[font-size:0.95rem] max-[768px]:[padding:8px_16px] [display:block] [text-align:center] [width:100%] [padding:16px] [box-sizing:border-box] [text-decoration:none]">
                    {data.ui.chooseText} <span className="[margin-left:8px]" >→</span>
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
