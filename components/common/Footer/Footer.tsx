import type { FooterData } from '@/type/section';
import React from 'react';
import Link from 'next/link';

export default function Footer({ data }: { data: FooterData }) {
  return (
    <footer className="footer-container bg-primary pt-12 pb-6 text-bg-light">
      
      <div className="section-container footer-grid w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 overflow-x-hidden md:overflow-x-visible grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
        {/* Column 1: Logo & Description */}
        <div className="footer-logo-col lg:pr-5 sm:col-span-2 lg:col-span-1">
          <Link href={data.logoUrl} className="footer-logo-link flex items-center mb-6 transition-opacity hover:opacity-80">
            <img
              src={data.logo}
              alt="Footer Logo"
              className="max-h-[60px] w-auto object-contain brightness-0 invert" 
            />
          </Link>
          <p className="footer-description text-white/70 text-sm leading-relaxed">
            {data.description}
          </p>
        </div>

        {/* Column 2: Company */}
        <div>
          <h3 className="footer-heading mb-4 font-heading text-2xl font-medium text-[#efbd8c]">{data.columnTitles.company}</h3>
          <ul className="footer-list flex flex-col gap-2.5">
            {data.company.map((link, i: number) => (
              <li key={i}>
                <Link href={link.url} className="footer-link text-white/70 text-[0.95rem] transition-colors duration-200 hover:text-[#efbd8c]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Services */}
        <div>
          <h3 className="footer-heading mb-4 font-heading text-2xl font-medium text-[#efbd8c]">{data.columnTitles.services}</h3>
          <ul className="footer-list flex flex-col gap-2.5">
            {data.services.map((link, i: number) => (
              <li key={i}>
                <Link href={link.url} className="footer-link text-white/70 text-[0.95rem] transition-colors duration-200 hover:text-[#efbd8c]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Explore */}
        <div>
          <h3 className="footer-heading mb-4 font-heading text-2xl font-medium text-[#efbd8c]">{data.columnTitles.explore}</h3>
          <ul className="footer-list flex flex-col gap-2.5">
            {data.explore.map((link, i: number) => (
              <li key={i}>
                <Link href={link.url} className="footer-link text-white/70 text-[0.95rem] transition-colors duration-200 hover:text-[#efbd8c]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 5: Contact */}
        <div>
          <h3 className="footer-heading mb-4 font-heading text-2xl font-medium text-[#efbd8c]">{data.columnTitles.contact}</h3>
          <div className="footer-contact-wrapper text-white/70 text-[0.95rem] flex flex-col gap-3">
            <div className="footer-address whitespace-pre-line leading-relaxed">
              {data.contact.address}
            </div>
            {data.contact.phone && (
              <a href={`tel:${data.contact.phone}`} className="footer-phone text-white/70 transition-colors duration-200 hover:text-[#efbd8c]">
                {data.contact.phone}
              </a>
            )}
            {data.contact.email && (
              <a href={`mailto:${data.contact.email}`} className="footer-phone text-white/70 transition-colors duration-200 hover:text-[#efbd8c]">
                {data.contact.email}
              </a>
            )}
            <div className="footer-social-wrapper flex gap-3 mt-2">
              {data.contact.social.map((social, i: number) => (
                <a key={i} href={social.url} className="footer-social-link inline-flex items-center justify-center w-8 h-8 bg-white/10 rounded-full text-white font-semibold text-sm transition-colors duration-200 hover:bg-accent" title={social.label}>
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer-copyright-wrap border-t border-white/10 mt-8 pt-6 lg:mt-12 lg:pt-6">
        <div className="section-container footer-copyright-inner w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 overflow-x-hidden md:overflow-x-visible flex flex-col md:flex-row justify-center md:justify-between items-center text-center md:text-left gap-4 md:gap-6 flex-wrap">
          <div className="footer-copyright-text text-white/60 text-sm">
            {data.copyright}
          </div>
          <div className="footer-copyright-links flex flex-wrap justify-center gap-4 md:gap-6">
            {data.legalLinks.map((link) => (
              <Link key={link.url} href={link.url} className="footer-copyright-link text-white/60 text-sm transition-colors duration-200 hover:text-[#efbd8c]">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
