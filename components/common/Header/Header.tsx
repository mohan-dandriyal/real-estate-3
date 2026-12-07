"use client";
import type { HeaderData } from '@/type/section';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { circle, paper, pill, shell } from '@/components/sections/Home/HomeStyles';

const IconMap: Record<string, React.ReactNode> = {
  kitchen: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14"></path><path d="M4 19h16"></path><path d="M12 9v6"></path><path d="M9 12h6"></path></svg>,
  bathroom: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12h18"></path><path d="M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"></path><path d="M10 6v6"></path><path d="M14 6v6"></path><path d="M10 6h4"></path></svg>,
  outdoors: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-2"></path><path d="M8 10H6"></path><path d="M12 4v16"></path><path d="M12 12c-2 0-4-2-4-4s2-4 4-4 4 2 4 4-2 4-4 4z"></path></svg>,
  balcony: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="14" width="18" height="8" rx="2"></rect><path d="M6 14V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8"></path></svg>,
  'home-office': <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"></rect><path d="M8 21h8"></path><path d="M12 17v4"></path></svg>
};

export default function Header({ data }: { data: HeaderData }) {
  const pathname = usePathname();
 
  const desktop = 'lg:flex';
  const mobile = 'lg:hidden';
  const activeColor = 'text-bronze';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      
      <header className="header-wrapper w-full sticky top-0 z-[100]">
        {/* Primary navigation */}
        <div className={`header-top-bar relative border-b ${paper} border-border`}>
          <div className={`section-container header-container flex items-center justify-between ${shell} gap-4 py-2`}>
            {/* Logo */}
            <Link href={data.logoUrl} className="header-logo-link flex shrink-0 items-center">
              <img
                src={data.logo}
                alt={data.logoAlt}
                className={`header-logo-img w-auto object-contain h-12 lg:h-14`}
              />
            </Link>

            {/* Main Nav Desktop */}
            <nav aria-label="Main navigation" className={`desktop-nav header-nav hidden ${desktop} items-stretch gap-4 xl:gap-8`}>
              {data.navigation.map((nav, i: number) => {
                const isActive = pathname === nav.url || (nav.url !== '/' && pathname.startsWith(nav.url));
                return (
                  <div key={i} className="group relative flex items-center h-full">
                    <Link href={nav.url} aria-current={pathname === nav.url ? "page" : undefined} className={`header-nav-link flex items-center gap-1 font-semibold uppercase tracking-[0.02em] transition-colors duration-200 ${isActive ? activeColor : 'text-text'} min-h-11 whitespace-nowrap text-xs group-hover:text-bronze group-focus-within:text-bronze xl:text-sm`}>
                      {nav.label}
                      {nav.dropdown && (
                        <svg className="w-[14px] h-[14px]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      )}
                    </Link>
                    {nav.dropdown && nav.dropdownItems && (
                      <div className={`invisible absolute left-0 top-full z-[100] min-w-[240px] border-t-2 opacity-0 shadow-lg transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 border-accent bg-bg-light`}>
                        <div className="flex flex-col py-2.5">
                          {nav.dropdownItems.map((item, j) => (
                            <Link key={j} href={item.url} className="px-5 py-3 text-[0.9rem] font-medium text-text hover:text-accent hover:bg-bg-alt transition-all duration-200">
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* CTA Desktop */}
            <Link href={data.ctaUrl || '/quote'} className={`desktop-nav ${pill} !hidden shrink-0 whitespace-nowrap lg:!inline-flex`}>
              {data.ctaText || 'Get a Quote'}
            </Link>

            {/* Mobile Toggle */}
            <button type="button" aria-label={mobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={mobileMenuOpen} aria-controls="header-mobile-menu" className={`mobile-nav-toggle header-mobile-toggle ${mobile} ${circle}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>

          {/* Mobile Dropdown Menu */}
          {mobileMenuOpen && (
            <div id="header-mobile-menu" className={`header-mobile-menu absolute left-0 top-full z-[1000] max-h-[calc(100dvh-5rem)] w-full overflow-y-auto border-t px-6 py-4 shadow-md ${mobile} border-border bg-bg-light`}>
              <nav className="header-mobile-nav flex flex-col gap-4">
                {data.navigation.map((nav, i: number) => {
                  const isActive = pathname === nav.url || (nav.url !== '/' && pathname.startsWith(nav.url));
                  return (
                    <div key={i} className="flex flex-col gap-2.5">
                      {nav.dropdown ? (
                        <details className="group">
                          <summary className={`flex justify-between items-center list-none cursor-pointer text-base font-semibold uppercase tracking-[0.02em] ${isActive ? activeColor : 'text-text'}`}>
                            {nav.label}
                            <svg className="w-[18px] h-[18px] transition-transform duration-200 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                          </summary>
                          <div className="flex flex-col gap-3 pt-4 pb-1 pl-4 border-l-2 border-border mt-3 ml-2">
                            {nav.dropdownItems?.map((item, j) => (
                              <Link key={j} href={item.url} onClick={() => setMobileMenuOpen(false)} className="text-[0.95rem] font-medium text-text-light active:text-accent">
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </details>
                      ) : (
                        <Link href={nav.url} onClick={() => setMobileMenuOpen(false)} className={`header-mobile-nav-link text-base font-semibold uppercase tracking-[0.02em] ${isActive ? activeColor : 'text-text'}`}>
                          {nav.label}
                        </Link>
                      )}
                    </div>
                  );
                })}
                <Link href={data.ctaUrl || '/quote'} onClick={() => setMobileMenuOpen(false)} className={`mt-3 ${pill} self-start`}>
                  {data.ctaText || 'Get a Quote'}
                </Link>
              </nav>
            </div>
          )}
        </div>

        {/* Services navigation */}
        <div className={`header-bottom-bar hidden ${paper} border-b border-border lg:block`}>
          <div className={`section-container header-services-container flex items-center justify-between ${shell}`}>
            {data.servicesNav.map((item, i: number) => (
              <Link key={i} href={item.url} className={`header-service-link flex items-center gap-3 font-bold uppercase tracking-wider transition-colors min-h-11 text-xs text-text-light hover:text-bronze`}>
                <span aria-hidden="true" className="header-service-icon flex">
                  {IconMap[item.icon]}
                </span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </header>
    </>
  );
}
