"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { HomeHeroData } from "@/type/section";

const ease = [0.22, 1, 0.36, 1] as const;

export default function HomeHero({ data }: { data: HomeHeroData }) {
  const [index, setIndex] = useState(0);
  const viewport = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: viewport,
    offset: ["start start", "end start"],
  });
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const slide = data.slides[index];

  if (!slide) return null;

  function advance(offset: number) {
    setIndex(
      (previous) =>
        (previous + offset + data.slides.length) % data.slides.length,
    );
  }

  return (
    <section
      ref={viewport}
      className="relative isolate flex min-h-[min(820px,calc(100svh-66px))] flex-col justify-end overflow-hidden bg-bg-light text-text"
      aria-roledescription={data.ui.carouselDescription}
      aria-label={data.ui.carouselLabel}
    >
      <motion.div
        className="absolute inset-0 -z-30"
        style={reduced ? undefined : { y: drift, scale }}
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.image}
            className="absolute inset-0"
            initial={
              reduced
                ? false
                : { opacity: 0, clipPath: "inset(0 0 0 100%)", scale: 1.1 }
            }
            animate={{ opacity: 1, clipPath: "inset(0 0 0 0%)", scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.84, ease }}
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              sizes="100vw"
              className="object-cover object-[center_34%]"
              unoptimized={/^https?:/.test(slide.image)}
              priority={index === 0}
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>
      <div
        aria-hidden="true"
        className="home-hero-overlay pointer-events-none absolute inset-0 -z-10"
      />

      <div className="section-shell grid items-end gap-8 pb-9 pt-24 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(240px,320px)] lg:gap-12 lg:pb-16">
        <div>
          <motion.p
            initial={reduced ? false : { opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-5 inline-flex items-center gap-2 border border-border bg-surface px-3 py-2 text-[.72rem] font-bold uppercase tracking-[.18em]"
          >
            <span
              className="size-2 rounded-full bg-accent"
              aria-hidden="true"
            />{" "}
            {data.ui.eyebrow}
          </motion.p>
          <AnimatePresence mode="wait" initial>
            <motion.h1
              key={index}
              exit={reduced ? undefined : { opacity: 0, x: -14 }}
              transition={{ duration: 0.17 }}
              className="max-w-[11ch] font-heading text-[clamp(3.15rem,7.9vw,8.1rem)] font-bold leading-[.82] tracking-[-.09em]"
            >
              {slide.title.map((line, position) => (
                <span
                  key={line}
                  className={`block overflow-hidden pb-[.13em] ${position === slide.title.length - 1 ? "text-accent" : ""}`}
                >
                  <motion.span
                    className="block"
                    initial={reduced ? false : { y: "107%", opacity: 0.15 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: reduced ? 0 : 0.92,
                      delay: reduced ? 0 : 0.08 + position * 0.115,
                      ease,
                    }}
                  >
                    {line}{" "}
                  </motion.span>
                </span>
              ))}
            </motion.h1>
          </AnimatePresence>
        </div>
        <motion.div
          key={slide.description}
          initial={reduced ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduced ? 0 : 0.65,
            delay: reduced ? 0 : 0.19,
            ease,
          }}
          className="grid gap-4 border-l border-accent pl-4 sm:pl-6 lg:mb-3 lg:bg-[color-mix(in_srgb,var(--color-bg-light)_80%,transparent)] lg:px-4 lg:py-3"
        >
          <p
            aria-live="polite"
            className="max-w-[30ch] text-sm leading-relaxed text-text sm:text-base"
          >
            {slide.description}
          </p>
          <Link
            href={slide.primaryBtnLink}
            className="button-hover inline-flex w-fit items-center gap-3 bg-accent py-2 pl-5 pr-2 text-sm font-extrabold text-on-accent"
          >
            {slide.primaryBtnText}
            <span className="button-icon grid size-8 shrink-0 place-items-center rounded-full bg-white/15">
              <ArrowUpRight size={18} aria-hidden="true" />
            </span>
          </Link>
        </motion.div>
      </div>

      <div className="border-t border-border bg-bg-light backdrop-blur-md">
        <div className="section-shell flex flex-wrap items-center justify-between gap-2 py-2">
          <Link
            href={data.secondaryBtnLink}
            className="button-motion group flex min-h-11 items-center gap-2 px-2 text-xs font-bold uppercase tracking-[.13em] text-text"
          >
            <ArrowDown
              size={16}
              aria-hidden="true"
              className="motion-safe:transition-transform motion-safe:group-hover:translate-y-1"
            />
            {data.secondaryBtnText}
          </Link>
          {data.slides.length > 1 && (
            <div
              className="flex items-center gap-2 sm:gap-4"
              role="group"
              aria-label={data.ui.controlsLabel}
            >
              <span className="text-[.72rem] tabular-nums text-text-light">
                <span className="text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>{" "}
                / {String(data.slides.length).padStart(2, "0")}
              </span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  className="grid size-10 place-items-center border border-border text-text transition-colors hover:border-accent hover:bg-accent hover:text-on-accent"
                  aria-label={data.ui.previousLabel}
                  onClick={() => advance(-1)}
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  className="grid size-10 place-items-center border border-border text-text transition-colors hover:border-accent hover:bg-accent hover:text-on-accent"
                  aria-label={data.ui.nextLabel}
                  onClick={() => advance(1)}
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
