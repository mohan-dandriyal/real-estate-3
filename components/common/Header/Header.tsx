
"use client";

import type { HeaderData } from "@/type/section";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const easing = [0.22, 1, 0.36, 1] as const;

export default function Header({
  data,
}: {
  data: HeaderData;
}) {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<
    string | null
  >(null);

  const reduce = useReducedMotion();

  // Header scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu after route change
  useEffect(() => {
    setOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Close menu using Escape
  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        setActiveDropdown(null);

        if (open) {
          document
            .getElementById("site-menu-trigger")
            ?.focus();
        }
      }
    }

    window.addEventListener("keydown", closeOnEscape);

    return () =>
      window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  function current(url: string) {
    return url === "/"
      ? pathname === "/"
      : pathname === url ||
          pathname.startsWith(`${url}/`);
  }

  function closeMenu() {
    setOpen(false);
    setActiveDropdown(null);
  }

  return (
    <header
      className={`
        sticky top-0 z-[100] w-full
        border-b bg-bg-light/95 text-text
        backdrop-blur-xl transition-all duration-500
        ${
          scrolled
            ? "border-border/70 shadow-[0_8px_35px_rgba(0,0,0,0.07)] bg-white/70"
            : "border-transparent "
        }
      `}
    >
      {/* Main Header */}
      <div
        className={`
          section-shell flex items-center
          justify-between gap-4
          transition-all duration-500
          ${
            scrolled
              ? "min-h-[70px]"
              : "min-h-[82px]"
          }
        `}
      >
        {/* Logo */}
        <Link
          href={data.logoUrl}
          onClick={closeMenu}
          aria-label={
            data.logoText || "Associates Property home"
          }
          className="relative flex shrink-0 items-center"
        >
          <img
            src={data.logo || "/images/logo.webp"}
            alt={data.logoText || "Associates Property"}
            className={`
              w-auto max-w-[180px] object-contain
              transition-all duration-500
              ${
                scrolled
                  ? "h-12 sm:h-14"
                  : "h-14 sm:h-[72px]"
              }
            `}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="
            hidden items-center gap-5
            xl:flex 2xl:gap-8
          "
        >
          {data.navigation.map((item) => {
            const active = current(item.url);
            const hasDropdown =
              item.dropdown &&
              !!item.dropdownItems?.length;

            return (
              <div
                key={`${item.label}-${item.url}`}
                className="relative"
                onMouseEnter={() =>
                  setActiveDropdown(
                    hasDropdown ? item.url : null
                  )
                }
                onMouseLeave={() =>
                  setActiveDropdown(null)
                }
                onBlur={(event) => {
                  if (
                    !event.currentTarget.contains(
                      event.relatedTarget
                    )
                  ) {
                    setActiveDropdown(null);
                  }
                }}
              >
                <div className="relative flex items-center gap-1">
                  <Link
                    href={item.url}
                    onClick={closeMenu}
                    aria-current={
                      pathname === item.url
                        ? "page"
                        : undefined
                    }
                    className={`
                      relative flex items-center
                      whitespace-nowrap py-7
                      text-[13px] font-semibold
                      tracking-[0.01em]
                      transition-colors duration-300
                      hover:text-accent
                      ${
                        active
                          ? "text-accent"
                          : "text-text"
                      }
                    `}
                  >
                    {item.label}

                    {/* Animated Active Indicator */}
                    {active && (
                      <motion.span
                        layoutId="header-active-indicator"
                        className="
                          absolute bottom-4 left-0
                          h-[2px] w-full rounded-full
                          bg-accent
                        "
                        transition={{
                          duration: reduce ? 0 : 0.35,
                          ease: easing,
                        }}
                      />
                    )}
                  </Link>

                  {hasDropdown && (
                    <button
                      type="button"
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={
                        activeDropdown === item.url
                      }
                      onClick={() =>
                        setActiveDropdown((previous) =>
                          previous === item.url
                            ? null
                            : item.url
                        )
                      }
                      className="
                        grid size-6 place-items-center
                        rounded-full hover:bg-bg-alt
                        hover:text-accent
                      "
                    >
                      <ChevronDown
                        size={13}
                        className={`
                          transition-transform duration-300
                          ${
                            activeDropdown === item.url
                              ? "rotate-180"
                              : ""
                          }
                        `}
                      />
                    </button>
                  )}
                </div>

                {/* Desktop Dropdown */}
                <AnimatePresence>
                  {hasDropdown &&
                    activeDropdown === item.url && (
                      <motion.div
                        initial={
                          reduce
                            ? false
                            : { opacity: 0, y: 12 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{
                          duration: reduce ? 0 : 0.25,
                          ease: easing,
                        }}
                        className="
                          absolute left-0 top-full
                          min-w-[250px] pt-2
                        "
                      >
                        <div
                          className="
                            overflow-hidden rounded-2xl
                            border border-border/70
                            bg-surface p-2
                            shadow-[0_15px_50px_rgba(0,0,0,0.12)]
                          "
                        >
                          <div className="px-4 pb-2 pt-3">
                            <span
                              className="
                                text-[10px] font-bold
                                uppercase tracking-[0.2em]
                                text-text-light
                              "
                            >
                              Explore {item.label}
                            </span>
                          </div>

                          {item.dropdownItems?.map(
                            (link) => (
                              <Link
                                key={link.url}
                                href={link.url}
                                onClick={closeMenu}
                                className={`
                                  group flex items-center
                                  justify-between gap-4
                                  rounded-xl px-4 py-3
                                  text-sm font-medium
                                  transition-all duration-300
                                  hover:bg-bg-alt
                                  hover:text-accent
                                  ${
                                    current(link.url)
                                      ? "bg-bg-alt text-accent"
                                      : "text-text"
                                  }
                                `}
                              >
                                {link.label}

                                <ArrowUpRight
                                  size={14}
                                  className="
                                    opacity-40
                                    transition-all duration-300
                                    group-hover:-translate-y-0.5
                                    group-hover:translate-x-0.5
                                    group-hover:opacity-100
                                  "
                                />
                              </Link>
                            )
                          )}
                        </div>
                      </motion.div>
                    )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Header Actions */}
        <div className="flex shrink-0 items-center gap-3">
          {/* CTA Button */}
          <Link
            href={data.ctaUrl || "/quote"}
            onClick={closeMenu}
            className="
              button-hover relative hidden items-center gap-3
              overflow-hidden
              bg-accent py-1.5 pl-5 pr-2
              text-[13px] font-semibold text-on-accent
              min-[480px]:inline-flex
            "
          >
            <span className="relative z-10">
              {data.ctaText || "Get a Quote"}
            </span>

            <span
              className="
                button-icon relative z-10 grid size-8
                place-items-center rounded-full
                bg-white/15
              "
            >
              <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </Link>

          {/* Menu Toggle */}
          <button
            type="button"
            id="site-menu-trigger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => {
              setOpen((previous) => !previous);
              setActiveDropdown(null);
            }}
            className={`
              relative grid size-11 shrink-0
              place-items-center border
              transition-all duration-300
              ${
                open
                  ? "border-accent bg-accent text-on-accent"
                  : "border-border text-text hover:border-accent hover:bg-accent hover:text-on-accent"
              }
            `}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "close" : "menu"}
                initial={{
                  opacity: 0,
                  rotate: reduce ? 0 : -45,
                  scale: reduce ? 1 : 0.8,
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  rotate: reduce ? 0 : 45,
                  scale: reduce ? 1 : 0.8,
                }}
                transition={{
                  duration: reduce ? 0 : 0.15,
                }}
              >
                {open ? (
                  <X size={21} />
                ) : (
                  <Menu size={21} />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Expanded Menu */}
      <AnimatePresence>
        {open && (
          <>
            {/* Background Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reduce ? 0 : 0.3,
              }}
              onClick={closeMenu}
              aria-hidden="true"
              className="
                fixed inset-x-0 top-full
                h-[100dvh] bg-black/35
                backdrop-blur-sm
              "
            />

            {/* Mega Menu */}
            <motion.div
              id="site-menu"
              initial={
                reduce
                  ? false
                  : {
                      opacity: 0,
                      y: -15,
                      clipPath: "inset(0 0 100% 0)",
                    }
              }
              animate={{
                opacity: 1,
                y: 0,
                clipPath: "inset(0 0 0% 0)",
              }}
              exit={{
                opacity: 0,
                y: -10,
                clipPath: "inset(0 0 100% 0)",
              }}
              transition={{
                duration: reduce ? 0 : 0.45,
                ease: easing,
              }}
              className="
                absolute inset-x-0 top-full z-10
                max-h-[calc(100dvh-82px)]
                overflow-y-auto border-t border-border
                bg-surface shadow-2xl
              "
            >
              <div
                className="
                  section-shell grid gap-8 py-8
                  lg:grid-cols-[1.5fr_1fr]
                  lg:gap-14 lg:py-12
                "
              >
                {/* Main Navigation */}
                <div>
                  <div className="mb-6 flex items-center gap-3">
                    <span className="h-px w-8 bg-accent" />

                    <span
                      className="
                        text-[11px] font-bold uppercase
                        tracking-[0.25em] text-accent
                      "
                    >
                      Navigation
                    </span>
                  </div>

                  <nav
                    aria-label="Site menu"
                    className="
                      grid content-start gap-x-8
                      sm:grid-cols-2
                    "
                  >
                    {data.navigation.map((item, index) => (
                      <motion.div
                        key={`${item.label}-${item.url}`}
                        initial={
                          reduce
                            ? false
                            : { opacity: 0, y: 16 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: reduce ? 0 : 0.4,
                          delay: reduce
                            ? 0
                            : Math.min(index * 0.055, 0.35),
                          ease: easing,
                        }}
                        className="border-b border-border py-3"
                      >
                        <Link
                          href={item.url}
                          onClick={closeMenu}
                          aria-current={
                            pathname === item.url
                              ? "page"
                              : undefined
                          }
                          className={`
                            group flex items-center
                            justify-between gap-3
                            py-2 font-heading
                            text-xl font-semibold
                            transition-colors duration-300
                            hover:text-accent
                            lg:text-2xl
                            ${
                              current(item.url)
                                ? "text-accent"
                                : "text-text"
                            }
                          `}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              className="
                                font-sans text-[10px]
                                font-medium text-text-light
                              "
                            >
                              {String(index + 1).padStart(
                                2,
                                "0"
                              )}
                            </span>

                            {item.label}
                          </span>

                          <ArrowUpRight
                            size={18}
                            className="
                              opacity-40 transition-all
                              duration-300
                              group-hover:-translate-y-1
                              group-hover:translate-x-1
                              group-hover:opacity-100
                            "
                          />
                        </Link>

                        {item.dropdown &&
                          item.dropdownItems && (
                            <div
                              className="
                                flex flex-wrap gap-x-4
                                gap-y-2 pb-3 pl-6
                              "
                            >
                              {item.dropdownItems.map(
                                (link) => (
                                  <Link
                                    key={link.url}
                                    href={link.url}
                                    onClick={closeMenu}
                                    className="
                                      text-xs text-text-light
                                      transition-colors
                                      hover:text-accent
                                    "
                                  >
                                    {link.label}
                                  </Link>
                                )
                              )}
                            </div>
                          )}
                      </motion.div>
                    ))}
                  </nav>
                </div>

                {/* Services Panel */}
                <motion.div
                  initial={
                    reduce
                      ? false
                      : { opacity: 0, x: 20 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: reduce ? 0 : 0.5,
                    delay: reduce ? 0 : 0.15,
                    ease: easing,
                  }}
                  className="
                    relative overflow-hidden rounded-2xl
                    bg-[#1d302b] p-6 text-white
                    sm:p-8
                  "
                >
                  {/* Decorative Circles */}
                  <div
                    aria-hidden="true"
                    className="
                      pointer-events-none absolute
                      -right-24 -top-24 size-64
                      rounded-full border border-white/10
                    "
                  />

                  <div
                    aria-hidden="true"
                    className="
                      pointer-events-none absolute
                      -right-16 -top-16 size-48
                      rounded-full border border-white/10
                    "
                  />

                  <div className="relative z-10">
                    <span
                      className="
                        text-[10px] font-semibold
                        uppercase tracking-[0.25em]
                        text-white/60
                      "
                    >
                      What We Offer
                    </span>

                    <h3
                      className="
                        mb-5 mt-2 font-heading
                        text-2xl font-semibold
                      "
                    >
                      Explore Our Services
                    </h3>

                    <div className="grid">
                      {data.servicesNav.map((item) => (
                        <Link
                          key={item.url}
                          href={item.url}
                          onClick={closeMenu}
                          className="
                            group flex items-center
                            justify-between gap-3
                            border-b border-white/15
                            py-3 text-sm font-medium
                            text-white/80 transition-colors
                            hover:text-white
                          "
                        >
                          {item.label}

                          <ArrowUpRight
                            size={16}
                            className="
                              transition-transform
                              duration-300
                              group-hover:-translate-y-1
                              group-hover:translate-x-1
                            "
                          />
                        </Link>
                      ))}
                    </div>

                    <Link
                      href={data.ctaUrl || "/quote"}
                      onClick={closeMenu}
                      className="
                        button-hover mt-7 inline-flex items-center
                        gap-4 bg-white
                        py-2 pl-5 pr-2 text-sm
                        font-semibold text-[#1d302b]
                      "
                    >
                      {data.ctaText || "Get a Quote"}

                      <span
                        className="
                          button-icon grid size-8 place-items-center
                          rounded-full bg-[#1d302b]
                          text-white
                        "
                      >
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </span>
                    </Link>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
