"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import type { LatestProjectsData } from "@/type/section";
import { heading, kicker, shell } from "./HomeStyles";
import { Photo, Reveal } from "./HomeMotion";

export default function LatestProjectsSection({ data }: { data: LatestProjectsData }) {
  const [tab, setTab] = useState(data.ui.allTabLabel);
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const projects = data.properties.filter((project) => tab === data.ui.allTabLabel || project.tab === tab);
  const project = projects[index];

  function move(offset: number) {
    setIndex((current) => (current + offset + projects.length) % projects.length);
  }

  return (
    <section id="latest-projects" className="scroll-mt-20 border-b border-border bg-bg-light py-12 lg:py-24">
      <div className={shell}>
        <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5 md:mb-8">
          <div><p className={kicker}>Portfolio</p><h2 className={`${heading} mt-3`}>{data.title}</h2></div>
          <Link href={data.viewAllUrl} className="inline-flex items-center gap-3 border-b border-accent pb-1 text-sm font-bold text-accent">{data.viewAllText} <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </Reveal>
        <div className="mb-4 flex flex-wrap gap-1.5" role="group" aria-label={data.title}>
          {data.tabs.map((label) => (
            <button key={label} type="button" aria-pressed={tab === label} onClick={() => { setTab(label); setIndex(0); }} className="min-h-10 border border-border px-3 text-xs font-bold text-text-light hover:border-accent hover:text-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent sm:px-4">{label}</button>
          ))}
        </div>
        {project && (
          <Reveal image className="grid border border-border bg-surface lg:grid-cols-[1.65fr_1fr]">
            <button type="button" onClick={() => dialog.current?.showModal()} aria-label={`Enlarge ${project.title}`} className="group relative aspect-[1.7] overflow-hidden bg-primary text-white lg:aspect-[1.85]">
              <AnimatePresence initial={false}>
                <motion.div key={project.id} className="absolute inset-0" initial={reduced ? false : { clipPath: "inset(0 100% 0 0)", opacity: 0.5 }} animate={{ clipPath: "inset(0)", opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .7, ease: [0.22, 1, 0.36, 1] }}>
                  <Photo src={project.image} alt={project.title} sizes="(max-width: 1023px) 95vw, 60vw" className="motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />
                </motion.div>
              </AnimatePresence>
              <span className="absolute bottom-4 right-4 grid size-10 place-items-center bg-primary text-white group-hover:bg-accent group-hover:text-on-accent"><Maximize2 size={18} aria-hidden="true" /></span>
            </button>
            <div className="min-w-0 border-t border-border p-5 sm:p-7 lg:flex lg:flex-col lg:justify-between lg:border-l lg:border-t-0 lg:p-9">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={project.id} className="grid gap-3" initial={reduced ? false : { y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .36 }}>
                  <p className={kicker}>{project.location ?? project.tab}</p>
                  <h3 className="max-w-[11ch] font-heading text-[clamp(1.95rem,4.3vw,4.2rem)] font-bold leading-[.9] tracking-[-.065em]">{project.title}</h3>
                  {project.price && <p className="text-sm font-semibold text-text-light">{project.price}</p>}
                </motion.div>
              </AnimatePresence>
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
                <span className="text-xs font-bold tabular-nums text-text-light">{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
                <div className="flex gap-1.5">
                  <button type="button" aria-label="Previous project" onClick={() => move(-1)} className="grid size-10 place-items-center border border-border hover:bg-accent hover:text-on-accent"><ArrowLeft size={17} /></button>
                  <button type="button" aria-label="Next project" onClick={() => move(1)} className="grid size-10 place-items-center border border-border hover:bg-accent hover:text-on-accent"><ArrowRight size={17} /></button>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>

      <dialog ref={dialog} aria-label={project?.title} className="m-auto w-[min(94vw,1000px)] border border-border bg-surface p-4 text-text backdrop:bg-black/85" onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }} onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}>
        {project && (
          <>
            <div className="relative aspect-[1.5] max-h-[66dvh]"><Photo src={project.image} alt={data.lightboxImageAlt} sizes="94vw" className="!object-contain" /></div>
            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="font-bold" aria-live="polite">{project.title}</p>
              <div className="flex gap-2 [&_button]:grid [&_button]:size-9 [&_button]:place-items-center [&_button]:border [&_button]:border-border [&_button:hover]:bg-accent [&_button:hover]:text-on-accent">
                <button type="button" aria-label="Previous photo" onClick={() => move(-1)}><ArrowLeft size={16} /></button>
                <button type="button" aria-label="Next photo" onClick={() => move(1)}><ArrowRight size={16} /></button>
                <form method="dialog"><button aria-label="Close project"><X size={16} /></button></form>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}

