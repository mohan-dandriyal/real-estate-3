"use client";
import type { PropertyCatalogData } from '@/type/section';
import React, { useState } from 'react';
import Link from 'next/link';

export default function PropertyListSection({ data }: { data: PropertyCatalogData }) {
  const properties = data.properties;
  const itemsPerPage = data.ui.itemsPerPage;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(properties.length / itemsPerPage) || 1;
  const currentProperties = properties.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <>
      
      <div className="prop-list-wrapper [flex:1]">
        <div className="prop-list-grid [display:grid] [grid-template-columns:repeat(auto-fill,_minmax(300px,_1fr))] [gap:24px] [margin-bottom:32px]">
          {currentProperties.map((prop, i: number) => (
            <Link href={`${data.ui.detailBasePath}/${prop.id}`} key={i} className="prop-list-card [border:1px_solid_var(--color-border)] [border-radius:8px] [overflow:hidden] [background-color:var(--color-surface)] [transition:transform_0.2s_ease] [box-shadow:0_4px_15px_rgba(0,0,0,0.03)] [text-decoration:none] [display:block] hover:[transform:translateY(-4px)]">
              <div className="prop-list-img-wrap [position:relative] [height:220px]">
                <img src={prop.image} alt={prop.title} className="prop-list-img [width:100%] [height:100%] [object-fit:cover]" />
                <div className="prop-list-icon-badge [position:absolute] [top:16px] [right:16px] [width:36px] [height:36px] [background-color:var(--color-surface)] [border-radius:50%] [display:flex] [align-items:center] [justify-content:center] [color:var(--color-border)] [box-shadow:0_2px_8px_rgba(0,0,0,0.1)]">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--color-bg-alt)" stroke="#ccc" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                </div>
              </div>
              
              <div className="prop-list-card-content [padding:24px]">
                <h3 className="prop-list-card-title [font-size:1.05rem] [margin-bottom:24px] [line-height:1.6] [font-weight:500] [color:var(--color-text)]">
                  {prop.address}
                </h3>
                
                <div className="prop-list-features [display:flex] [justify-content:space-between] [color:var(--color-text)] [font-size:0.85rem] [margin-bottom:24px] [padding-bottom:24px] [border-bottom:1px_solid_var(--color-border)]">
                  <div className="prop-list-feature-item [display:flex] [align-items:center] [gap:6px]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
                    {prop.sqft}{data.ui.sqftSuffix}
                  </div>
                  <div className="prop-list-feature-item [display:flex] [align-items:center] [gap:6px]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
                    {prop.beds} {data.ui.bedsSuffix}
                  </div>
                  <div className="prop-list-feature-item [display:flex] [align-items:center] [gap:6px]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2"><path d="M3 12h18M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6M10 6v6M14 6v6M10 6h4"/></svg>
                    {prop.baths} {data.ui.bathsSuffix}
                  </div>
                </div>

                <div className="prop-list-footer [display:flex] [justify-content:space-between] [align-items:center]">
                  <div>
                    <div className="prop-list-meta-label [font-size:0.85rem] [color:var(--color-text-light)] [margin-bottom:4px]">{data.ui.priceLabel}</div>
                    <div className="prop-list-price [font-weight:700] [font-size:1.1rem] [color:#111]">{prop.price}</div>
                  </div>
                  <div>
                    <div className="prop-list-meta-label [font-size:0.85rem] [color:var(--color-text-light)] [margin-bottom:4px]">{data.ui.ratingLabel}</div>
                    <div className="prop-list-rating [color:#ffb300] [font-size:1rem] [display:flex] [align-items:center] [gap:4px]">
                      {data.ui.ratingStars} <span className="prop-list-rating-text [color:#111] [font-size:0.85rem] [font-weight:500]">{data.ui.ratingText}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="prop-list-pagination [display:flex] [justify-content:center] [gap:8px]">
            {Array.from({ length: totalPages }, (_, idx) => (
              <button 
                key={idx}
                onClick={() => setCurrentPage(idx + 1)}
                className={`prop-list-page-btn [width:40px] [height:40px] [border-radius:50%] [cursor:pointer] [display:flex] [align-items:center] [justify-content:center] ${currentPage === idx + 1 ? 'prop-list-page-btn-active [border:none] [background-color:var(--color-accent)] [color:#fff]' : 'prop-list-page-btn-inactive [border:1px_solid_var(--color-border)] [background-color:var(--color-surface)] [color:inherit]'}`}
              >
                {idx + 1}
              </button>
            ))}
            <button 
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className={`prop-list-page-btn [width:40px] [height:40px] [border-radius:50%] [cursor:pointer] [display:flex] [align-items:center] [justify-content:center] prop-list-page-btn-next [border:1px_solid_var(--color-border)] [background-color:var(--color-surface)] ${currentPage === totalPages ? 'prop-list-page-btn-disabled [cursor:not-allowed] [opacity:0.5]' : ''}`}
            >
              {data.ui.nextPageLabel}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
