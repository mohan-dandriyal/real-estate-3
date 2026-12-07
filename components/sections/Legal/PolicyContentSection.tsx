import type { LegalVariant, LegalTerm } from '@/type/section';
import React from 'react';

const policyIcons = [
  <React.Fragment key="document"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></React.Fragment>,
  <React.Fragment key="user"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></React.Fragment>,
  <path key="home" d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
  <React.Fragment key="money"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></React.Fragment>,
  <path key="shield" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  <React.Fragment key="link"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></React.Fragment>,
  <React.Fragment key="edit"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></React.Fragment>,
  <React.Fragment key="location"><path d="M12 22v-7l-2-2" /><path d="M12 15l2-2" /><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0z" /></React.Fragment>,
];

export default function PolicyContentSection({ policyData, terms, introText }: { policyData: LegalVariant; terms: LegalTerm[]; introText?: string }) {
  return (
    <div className="mx-auto max-w-[900px]">
      {introText && (
        <div className="mb-[48px]">
          <p className="leading-[1.6] text-[var(--color-text-light)]">{introText}</p>
        </div>
      )}

      {policyData.content ? (
        <div dangerouslySetInnerHTML={{ __html: policyData.content }} />
      ) : (
        <div className="flex flex-col gap-[32px]">
          {terms.map((term, index: number) => (
            <div key={index} className="flex items-start gap-[24px]">
              <div className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[8px] bg-[rgba(var(--accent-rgb),0.1)] text-[var(--color-accent)]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {policyIcons[index % policyIcons.length]}
                </svg>
              </div>
              <div>
                <h3 className="mb-[8px] text-[1.25rem]">{term.title}</h3>
                <p className="m-0 leading-[1.6] text-[var(--color-text-light)]">{term.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
