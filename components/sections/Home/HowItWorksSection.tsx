"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import type { HighlightData } from "@/type/section";
import { heading, kicker, shell } from "./HomeStyles";
import { Photo, Reveal } from "./HomeMotion";

export default function HowItWorksSection({ data }: { data: HighlightData }) {
  const region = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: region,
    offset: ["start 80%", "end 60%"],
  });
  const draw = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  const step = data.steps[active];

  return (
    <section
      ref={region}
      className="interior-rule overflow-hidden border-y border-border bg-bg-alt section-space"
    >
      <div className={shell}>
        <Reveal className="mb-8">
          <p className={kicker}>{data.tagline}</p>
          <h2 className={`${heading} mt-3`}>{data.title}</h2>
        </Reveal>
        <div className="relative mb-4 pt-3">
          <div className="absolute inset-x-0 top-0 h-px bg-border">
            <motion.div
              aria-hidden="true"
              style={{ scaleX: reduced ? 1 : draw }}
              className="h-full w-full origin-left bg-accent"
            />
          </div>
          <div
            className="grid gap-2 sm:grid-cols-3 lg:grid-cols-4"
            role="group"
            aria-label={data.title}
          >
            {data.steps.map((entry, index) => (
              <button
                key={entry.title}
                type="button"
                aria-pressed={index === active}
                onClick={() => setActive(index)}
                className="group flex min-h-12 items-center gap-2 border border-border bg-surface p-3 text-left text-xs font-bold text-text-light hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent sm:text-sm"
              >
                <span className="font-heading tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">{entry.title}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <div className="grid min-h-56 border border-border bg-surface lg:grid-cols-[1fr_1.3fr]">
          {step && (
            <div className="grid content-center px-5 py-8 sm:px-8 lg:p-12">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={step.title}
                  aria-live="polite"
                  initial={reduced ? false : { x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: reduced ? 0 : 0.32 }}
                >
                  <h3 className="font-heading text-[clamp(1.75rem,3.5vw,3.8rem)] font-bold leading-[.92] tracking-[-.065em]">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-prose text-sm leading-relaxed text-text-light">
                    {step.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
          <Reveal
            image
            className="relative min-h-48 overflow-hidden bg-surface"
          >
            <Photo
              src={data.image}
              alt={data.imageAlt}
              sizes="(max-width: 1023px) 95vw, 55vw"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
