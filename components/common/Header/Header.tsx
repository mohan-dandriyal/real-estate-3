"use client";

import type { HeaderData } from "@/type/section";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const easing = [0.22, 1, 0.36, 1] as const;

export default function Header({ data }: { data: HeaderData }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("site-menu-trigger")?.focus();
      }
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  function current(url: string) {
    return url === "/" ? pathname === "/" : pathname === url || pathname.startsWith(`${url}/`);
  }

  return (
    <header className="sticky top-0 z-[100] border-b border-border bg-bg-light text-text backdrop-blur-md">
      <div className="mx-auto flex min-h-[66px] max-w-[1560px] items-center justify-between gap-3 px-5 sm:px-10 lg:px-14">
        <Link href={data.logoUrl} onClick={() => setOpen(false)} aria-label="Associates Property home" className="flex shrink-0 items-center gap-2 font-heading text-[.9rem] font-bold leading-none tracking-[-.03em] sm:text-lg">
          <svg className="size-8 text-accent sm:size-9" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M4 29 18 5l14 24H4Z" stroke="currentColor" strokeWidth="1.6" /><path d="M10 29 23 14m-7 15 10-10M13 17h10" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          <span>ASSOCIATES<span className="text-accent">.</span><span className="mt-0.5 block text-[.55rem] font-semibold tracking-[.22em] text-text-light">PROPERTY</span></span>
        </Link>

        <nav className="hidden items-center gap-4 xl:flex 2xl:gap-7" aria-label="Main navigation">
          {data.navigation.map((item) => (
            <div key={`${item.label}-${item.url}`} className="group relative">
              <Link href={item.url} aria-current={pathname === item.url ? "page" : undefined} className={`flex min-h-[66px] items-center gap-1 border-b-2 pt-0.5 text-[.82rem] font-bold transition-colors hover:text-accent ${current(item.url) ? "border-accent text-accent" : "border-transparent text-text"}`}>
                {item.label}{item.dropdown && <ChevronDown size={12} aria-hidden="true" />}
              </Link>
              {item.dropdown && item.dropdownItems && (
                <div className="invisible absolute left-0 top-full min-w-52 border border-border bg-surface p-2 opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  {item.dropdownItems.map((link) => <Link key={link.url} href={link.url} className="block px-3 py-2 text-sm text-text hover:bg-bg-alt hover:text-accent">{link.label}</Link>)}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link href={data.ctaUrl || "/quote"} onClick={() => setOpen(false)} className="group hidden items-center gap-2 border border-accent bg-accent px-3 py-2 text-xs font-extrabold text-on-accent hover:bg-accent-hover min-[420px]:inline-flex sm:px-4">
            {data.ctaText || "Get a Quote"} <ArrowUpRight size={14} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
          </Link>
          <button type="button" id="site-menu-trigger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)} className="grid size-10 place-items-center border border-border hover:border-accent hover:text-accent">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div id="site-menu" initial={reduce ? false : { opacity: 0, y: -14, clipPath: "inset(0 0 100% 0)" }} animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }} exit={{ opacity: 0, y: -10 }} transition={{ duration: reduce ? 0 : .42, ease: easing }} className="absolute inset-x-0 top-full max-h-[calc(100dvh-66px)] overflow-y-auto border-b border-border bg-surface">
            <div className="mx-auto grid max-w-[1560px] gap-8 px-5 py-7 sm:px-10 lg:grid-cols-[1.4fr_1fr] lg:px-14">
              <nav className="grid content-start gap-x-6 sm:grid-cols-2" aria-label="Site menu">
                {data.navigation.map((item) => (
                  <div key={`${item.label}-${item.url}`} className="border-b border-border py-2">
                    <Link onClick={() => setOpen(false)} href={item.url} aria-current={pathname === item.url ? "page" : undefined} className={`block py-1 font-heading text-xl font-semibold hover:text-accent ${current(item.url) ? "text-accent" : "text-text"}`}>{item.label}</Link>
                    {item.dropdown && item.dropdownItems && (
                      <div className="flex flex-wrap gap-x-4 gap-y-2 pb-2">
                        {item.dropdownItems.map((link) => <Link onClick={() => setOpen(false)} key={link.url} href={link.url} className="text-xs text-text-light hover:text-accent">{link.label}</Link>)}
                      </div>
                    )}
                  </div>
                ))}
              </nav>
              <div className="grid content-start gap-2 bg-bg-alt p-5 sm:p-6">
                {data.servicesNav.map((item) => (
                  <Link onClick={() => setOpen(false)} key={item.url} href={item.url} className="flex justify-between gap-2 border-b border-border py-2 text-sm font-semibold hover:text-accent">{item.label}<ArrowUpRight size={15} aria-hidden="true" /></Link>
                ))}
                <Link onClick={() => setOpen(false)} href={data.ctaUrl || "/quote"} className="mt-2 w-fit bg-accent px-4 py-2 text-sm font-extrabold text-on-accent hover:bg-accent-hover">{data.ctaText || "Get a Quote"}</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

