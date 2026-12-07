"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import type { LatestProjectsData } from "@/type/section";
import { circle, imageZoom, heading, paper, shell } from "./HomeStyles";
import { Photo, Reveal } from "./HomeMotion";

export default function LatestProjectsSection({ data }: { data: LatestProjectsData }) {
  const [tab, setTab] = useState(data.ui.allTabLabel);
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const projects = data.properties.filter((project) => tab === data.ui.allTabLabel || project.tab === tab);
  const selected = projects[index];

  function move(offset: number) {
    setIndex((current) => (current + offset + projects.length) % projects.length);
  }

  return (
    <section id="latest-projects" className={`${paper} scroll-mt-28 py-12 lg:py-16`}>
      <div className={shell}>
        <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h2 className={heading}>{data.title}</h2>
          <Link href={data.viewAllUrl} className="text-sm font-bold underline decoration-stone-400 underline-offset-4 hover:text-[#8b5032]">
            {data.viewAllText} <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
        <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label={data.title}>
          {data.tabs.map((label) => (
            <button key={label} type="button" aria-pressed={tab === label} onClick={() => { setTab(label); setIndex(0); }} className="min-h-10 rounded-full border border-stone-300 px-4 text-sm font-semibold transition-colors hover:border-stone-700 aria-pressed:border-[#805134] aria-pressed:bg-[#805134] aria-pressed:text-white">
              {label}
            </button>
          ))}
        </div>
        <div key={tab} className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {projects.map((project, position) => (
            <Reveal key={project.id} delay={Math.min(position * 0.05, 0.2)}>
              <button type="button" onClick={() => { setIndex(position); dialog.current?.showModal(); }} className="group relative block h-full w-full overflow-hidden rounded-lg border border-stone-200 bg-[#fffcf7] text-left shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:z-10 hover:border-stone-500 hover:shadow-lg motion-safe:hover:scale-[1.025] motion-safe:focus-visible:scale-[1.025] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                <div className="relative aspect-[1.25] overflow-hidden bg-stone-300">
                  <Photo src={project.image} alt="" sizes="(max-width: 1023px) 48vw, 24vw" className={imageZoom} />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent px-3 pb-3 pt-8 text-sm font-bold leading-snug text-white sm:px-4 sm:pb-4 sm:text-base">
                    {project.title}
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label={selected?.title}
        className="m-auto w-[min(92vw,880px)] rounded-lg bg-stone-950 p-4 text-white backdrop:bg-black/80"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
      >
        {selected && (
          <>
            <div className="relative aspect-[1.5] max-h-[67dvh] overflow-hidden rounded-md bg-stone-900">
              <Photo src={selected.image} alt={data.lightboxImageAlt} sizes="92vw" className="!object-contain" />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="font-semibold" aria-live="polite">{selected.title}</p>
              <div className="flex gap-2 [&_button:hover]:bg-white [&_button:hover]:text-stone-950">
                <button className={circle} type="button" aria-label="Previous project" onClick={() => move(-1)}>←</button>
                <button className={circle} type="button" aria-label="Next project" onClick={() => move(1)}>→</button>
                <form method="dialog"><button className={circle} aria-label="Close project">×</button></form>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}

