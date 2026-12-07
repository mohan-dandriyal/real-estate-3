"use client";
import type { FaqItem } from '@/type/section';
import React, { useState } from 'react';

export default function FaqAccordionSection({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(1); // Second item open by default based on screenshot

  return (
    <>
      
      <div className="faq-accordion-wrapper [flex:1]">
        {faqs.map((faq, i: number) => (
          <div key={i} className="faq-accordion-item [margin-bottom:16px]">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="faq-accordion-btn [width:100%] [padding:20px_24px] [background-color:var(--color-bg-alt)] [border:none] [display:flex] [justify-content:space-between] [align-items:center] [cursor:pointer] [text-align:left] [font-weight:700] [font-size:1.1rem] [color:var(--color-text)]"
            >
              <span>{faq.question}</span>
              <span className="faq-accordion-icon [color:var(--color-accent)] [display:flex] [align-items:center] [justify-content:center]">
                {openIndex === i ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>
                )}
              </span>
            </button>
            
            {openIndex === i && (
              <div className="faq-accordion-content [padding:24px] [background-color:var(--color-surface)] [border:1px_solid_var(--color-bg-alt)] [border-top:none] [color:var(--color-text-light)] [line-height:1.6] [font-size:0.95rem]">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
