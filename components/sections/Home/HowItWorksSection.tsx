"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import type { HighlightData } from "@/type/section";
import { imageZoom, heading, paper, shell } from "./HomeStyles";
import { Photo, Reveal } from "./HomeMotion";

export default function HowItWorksSection({ data }: { data: HighlightData }) {
  const [active, setActive] = useState<number | null>(0);
  const id = useId();
  const reduceMotion = useReducedMotion();

  return (
    <section className={`${paper} !bg-[#201f1d] py-8 !text-[#fff9f0] lg:py-12`}>
      <div className={`${shell} grid items-center gap-7 lg:grid-cols-[1.35fr_1fr] lg:gap-16`}>
        <Reveal image className="group relative aspect-[1.48] overflow-hidden rounded-md bg-stone-700">
          <Photo src={data.image} alt={data.imageAlt} sizes="(max-width: 1023px) 95vw, 55vw" className={imageZoom} />
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-[#efbd8c]">{data.tagline}</p>
          <h2 className={`${heading} mb-5`}>{data.title}</h2>
          <div className="divide-y divide-white/20 border-y border-white/20">
            {data.steps.map((step, index) => (
              <div key={step.title}>
                <h3>
                  <button type="button" aria-expanded={active === index} aria-controls={`${id}-${index}`} onClick={() => setActive(active === index ? null : index)} className="flex min-h-14 w-full items-center gap-4 py-2 text-left text-sm font-semibold hover:text-[#efbd8c] focus-visible:outline focus-visible:outline-[#efbd8c]">
                    <span className="text-[#efbd8c]" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <span className="flex-1">{step.title}</span>
                    <span className="text-xl text-[#efbd8c]" aria-hidden="true">{active === index ? "−" : "+"}</span>
                  </button>
                </h3>
                <div id={`${id}-${index}`}>
                  <AnimatePresence initial={false}>
                    {active === index && (
                      <motion.div initial={reduceMotion ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.26 }} className="overflow-hidden">
                        <p className="pb-4 pl-8 text-sm leading-relaxed text-stone-300">{step.desc}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}


