"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  X,
} from "lucide-react";
import type { LatestProjectsData } from "@/type/section";
import { heading, kicker, shell } from "./HomeStyles";
import { Photo, Reveal } from "./HomeMotion";

export default function LatestProjectsSection({
  data,
}: {
  data: LatestProjectsData;
}) {
  const [tab, setTab] = useState(data.ui.allTabLabel);
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const projects = data.properties.filter(
    (project) => tab === data.ui.allTabLabel || project.tab === tab,
  );
  const project = projects[index];

  function move(offset: number) {
    setIndex(
      (current) => (current + offset + projects.length) % projects.length,
    );
  }

  return (
    <section
      id="latest-projects"
      className="scroll-mt-20 border-b border-border bg-bg-light section-space"
    >
      <div className={shell}>
        <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5 md:mb-8">
          <div>
            <p className={kicker}>{data.ui.eyebrow}</p>
            <h2 className={`${heading} mt-3`}>{data.title}</h2>
            <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-text-light">
              {data.summary}
            </p>
          </div>
          <Link
            href={data.viewAllUrl}
            className="inline-flex items-center gap-3 border-b border-accent pb-1 text-sm font-bold text-accent"
          >
            {data.viewAllText} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </Reveal>
        <div
          className="mb-4 flex flex-wrap gap-1.5"
          role="group"
          aria-label={data.title}
        >
          {data.tabs.map((label) => (
            <button
              key={label}
              type="button"
              aria-pressed={tab === label}
              onClick={() => {
                setTab(label);
                setIndex(0);
              }}
              className="min-h-10 border border-border px-3 text-xs font-bold text-text-light hover:border-accent hover:text-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent sm:px-4"
            >
              {label}
            </button>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {projects.map((item, position) => (
            <Reveal
              key={item.id}
              image
              delay={(position % 4) * 0.05}
              className="h-full"
            >
              <article className="group relative flex h-full w-full flex-col overflow-hidden border border-border bg-surface hover:border-accent focus-within:border-accent">
                <div className="relative aspect-[1.55] w-full overflow-hidden bg-bg-alt">
                  <Photo
                    src={item.image}
                    alt=""
                    sizes="(max-width: 639px) 95vw, (max-width: 1279px) 48vw, 25vw"
                    className="motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105 motion-safe:group-focus-within:scale-105"
                  />
                  <span className="absolute bottom-3 right-3 grid size-8 place-items-center border border-border bg-surface text-accent transition-colors group-hover:bg-accent group-hover:text-on-accent">
                    <Maximize2 size={15} aria-hidden="true" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-accent">
                    {item.location ?? item.tab}
                  </p>
                  <h3 className="font-heading text-[clamp(1.25rem,2vw,1.7rem)] font-bold leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-light">
                    {item.summary}
                  </p>
                  {item.price && (
                    <p className="mt-auto pt-2 text-sm font-bold">
                      {item.price}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  data-button-motion="card"
                  onClick={() => {
                    setIndex(position);
                    dialog.current?.showModal();
                  }}
                  aria-label={data.ui.enlargeLabel.replace("{title}", () => item.title)}
                  className="absolute inset-0 focus-visible:outline-offset-[-3px]"
                />
              </article>
            </Reveal>
          ))}
        </div>
        {!projects.length && (
          <p className="py-4 text-sm text-text-light">
            {data.ui.emptyLabel}
          </p>
        )}
      </div>

      <dialog
        ref={dialog}
        aria-label={project?.title}
        className="m-auto w-[min(94vw,1000px)] border border-border bg-surface p-4 text-text backdrop:bg-black/85"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
      >
        {project && (
          <>
            <div className="relative aspect-[1.5] max-h-[66dvh]">
              <Photo
                src={project.image}
                alt={data.lightboxImageAlt}
                sizes="94vw"
                className="!object-contain"
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="font-bold" aria-live="polite">
                {project.title}
              </p>
              <div className="flex gap-2 [&_button]:grid [&_button]:size-9 [&_button]:place-items-center [&_button]:border [&_button]:border-border [&_button:hover]:bg-accent [&_button:hover]:text-on-accent">
                <button
                  type="button"
                  aria-label={data.ui.previousLabel}
                  onClick={() => move(-1)}
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  aria-label={data.ui.nextLabel}
                  onClick={() => move(1)}
                >
                  <ArrowRight size={16} />
                </button>
                <form method="dialog">
                  <button aria-label={data.ui.closeLabel}>
                    <X size={16} />
                  </button>
                </form>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
