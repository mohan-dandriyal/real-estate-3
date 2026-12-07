"use client";
import type { GalleryData } from '@/type/section';
import React, { useState } from 'react';

export default function GalleryGridSection({ data }: { data: GalleryData }) {
  const portfolio = data.portfolio;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <>
      

      <section className="gallery-grid-section [padding:60px_0] [background-color:var(--color-surface)] max-[768px]:[padding:20px_0]">
        <div className="section-container [width:100%] [max-width:1320px] [margin:0_auto] [padding:0_24px] max-[768px]:[padding:0_16px] max-[768px]:[overflow-x:hidden] max-[768px]:[width:100%] max-[768px]:[padding:0_20px]">
          <div className="gallery-grid-header [text-align:center] [margin-bottom:40px]">
            <div className="gallery-grid-subtitle [color:var(--color-accent)] [font-weight:600] [letter-spacing:0.1em] [margin-bottom:16px] [text-transform:uppercase]">
              {data.ui.subtitle}
            </div>
            <h2 className="gallery-grid-title [margin-bottom:24px]">
              {data.ui.title}
            </h2>
            <div className="heading-decorator center [display:flex] [align-items:center] [gap:6px] [margin-bottom:32px] [&.center]:[justify-content:center] [&.center]:[margin:0_auto_32px_auto]"><div className="decorator-line [width:45px] [height:5px] [background-color:var(--color-accent)] [border-radius:10px]"></div><div className="decorator-dot [width:8px] [height:8px] [background-color:var(--color-accent)] [border-radius:50%]"></div></div>
            <p className="gallery-grid-desc [color:var(--color-text-light)] [max-width:700px] [margin:0_auto] [font-size:1.05rem] [line-height:1.6]">
              {data.ui.description}
            </p>
          </div>

          <div className="grid-responsive-3 mobile-grid-2 gallery-grid-container [display:grid] [grid-template-columns:repeat(3,_1fr)] max-[768px]:[grid-template-columns:1fr] [gap:24px] max-[768px]:[grid-template-columns:repeat(2,_1fr)] max-[768px]:[gap:12px]">
            {portfolio.map((item, i: number) => (
              <div key={i} className="gallery-portfolio-card [position:relative] [border-radius:12px] [overflow:hidden] [height:350px] [box-shadow:0_4px_20px_rgba(0,0,0,0.06)] max-[768px]:[height:200px]">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="gallery-portfolio-img [width:100%] [height:100%] [object-fit:cover] [cursor:pointer] [transition:transform_0.3s_ease] hover:[transform:scale(1.05)]" 
                  onClick={() => setSelectedIndex(i)} 
                />
              </div>
            ))}
          </div>
          
          {/* Lightbox Modal */}
          {selectedIndex !== null && portfolio[selectedIndex] && (
            <div className="lightbox-overlay [position:fixed] [top:0] [left:0] [right:0] [bottom:0] [background-color:rgba(0,0,0,0.9)] [z-index:9999] [display:flex] [align-items:center] [justify-content:center] [padding:20px]" onClick={() => setSelectedIndex(null)}>
              <div className="lightbox-close [position:absolute] [top:20px] [right:30px] [color:#fff] [font-size:2.5rem] [cursor:pointer] [font-weight:bold]" onClick={() => setSelectedIndex(null)}>×</div>
              
              {/* Previous Button */}
              <button 
                onClick={(e) => { e.stopPropagation(); setSelectedIndex(prev => prev! > 0 ? prev! - 1 : portfolio.length - 1); }}
                className="lightbox-btn-prev [position:absolute] [left:20px] [top:50%] [transform:translateY(-50%)] [background:rgba(255,255,255,0.2)] [border:none] [color:#fff] [font-size:2rem] [width:50px] [height:50px] [border-radius:50%] [cursor:pointer] [display:flex] [align-items:center] [justify-content:center]"
              >
                ❮
              </button>

              <img src={portfolio[selectedIndex].image} alt={data.ui.fullscreenAlt} className="lightbox-img [max-width:90%] [max-height:90%] [object-fit:contain] [border-radius:4px]" onClick={(e) => e.stopPropagation()} />

              {/* Next Button */}
              <button 
                onClick={(e) => { e.stopPropagation(); setSelectedIndex(prev => prev! < portfolio.length - 1 ? prev! + 1 : 0); }}
                className="lightbox-btn-next [position:absolute] [right:20px] [top:50%] [transform:translateY(-50%)] [background:rgba(255,255,255,0.2)] [border:none] [color:#fff] [font-size:2rem] [width:50px] [height:50px] [border-radius:50%] [cursor:pointer] [display:flex] [align-items:center] [justify-content:center]"
              >
                ❯
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
