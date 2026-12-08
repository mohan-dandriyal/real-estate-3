"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import type { GalleryData } from "@/type/section";
import { Photo, Reveal } from "../Home/HomeMotion";
import { heading, imageZoom, kicker, shell } from "../Home/HomeStyles";

export default function GalleryGridSection({ data }: { data: GalleryData }) {
  const { portfolio, ui } = data;
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();
  const selected = portfolio[index];

  function move(offset: number) {
    setIndex(
      (previous) => (previous + offset + portfolio.length) % portfolio.length,
    );
  }

  return (
    <section className="bg-bg-light section-space">
      <div className={shell}>
        <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-5 border-b border-border pb-6">
          <div>
            <p className={kicker}>{ui.subtitle}</p>
            <h2 className={`${heading} mt-3`}>{ui.title}</h2>
          </div>
          <p className="max-w-[42ch] text-sm leading-relaxed text-text-light">
            {ui.description}
          </p>
        </Reveal>
        {selected && (
          <>
            <div className="grid border border-border bg-surface lg:grid-cols-[1.65fr_.75fr]">
              <button
                type="button"
                data-button-motion="photo"
                aria-label={ui.enlargeLabel}
                onClick={() => dialog.current?.showModal()}
                className="group relative aspect-[1.75] overflow-hidden bg-primary"
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={index}
                    className="absolute inset-0"
                    initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
                    animate={{ clipPath: "inset(0)" }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: reduce ? 0 : 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Photo
                      src={selected.image}
                      alt={selected.title}
                      sizes="(max-width: 1023px) 95vw, 65vw"
                      className={imageZoom}
                    />
                  </motion.div>
                </AnimatePresence>
                <span className="absolute bottom-3 right-3 grid size-9 place-items-center bg-accent text-on-accent">
                  <Maximize2 size={18} aria-hidden="true" />
                </span>
              </button>
              <div className="interior-rule flex min-w-0 flex-col justify-end p-5 lg:p-8">
                <p className="mb-2 text-xs font-bold tabular-nums text-accent">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(portfolio.length).padStart(2, "0")}
                </p>
                <h3
                  aria-live="polite"
                  className="font-heading text-[clamp(1.8rem,4vw,4rem)] font-bold leading-none tracking-[-.06em]"
                >
                  {selected.title}
                </h3>
                <div className="mt-4 flex gap-2 border-t border-border pt-4 [&_button]:grid [&_button]:size-10 [&_button]:place-items-center [&_button]:border [&_button]:border-border [&_button:hover]:bg-accent [&_button:hover]:text-on-accent">
                  <button
                    type="button"
                    aria-label={ui.previousPhotoLabel}
                    onClick={() => move(-1)}
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label={ui.nextPhotoLabel}
                    onClick={() => move(1)}
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
            <div
              className="mt-3 flex gap-2 overflow-x-auto pb-2"
              role="group"
              aria-label={ui.selectionLabel}
            >
              {portfolio.map((item, position) => (
                <button
                  key={`${item.image}-${position}`}
                  type="button"
                  data-button-motion="photo"
                  aria-label={item.title}
                  aria-pressed={index === position}
                  onClick={() => setIndex(position)}
                  className="group relative aspect-[1.45] w-20 shrink-0 overflow-hidden border-2 border-transparent opacity-65 hover:opacity-100 aria-pressed:border-accent aria-pressed:opacity-100 sm:w-28"
                >
                  {index === position ? (
                    <span className="grid h-full place-items-center bg-accent-soft px-1 text-center text-xs font-semibold text-accent">
                      {item.title}
                    </span>
                  ) : (
                    <Photo
                      src={item.image}
                      alt=""
                      sizes="112px"
                      className={imageZoom}
                    />
                  )}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      <dialog
        ref={dialog}
        aria-label={ui.fullscreenAlt}
        className="m-auto w-[min(94vw,1000px)] border border-border bg-surface p-4 text-text backdrop:bg-black/85"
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
            <div className="relative aspect-[1.5] max-h-[65dvh]">
              <Photo
                src={selected.image}
                alt={selected.title}
                sizes="92vw"
                className="!object-contain"
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <p aria-live="polite" className="font-bold">
                {selected.title}
              </p>
              <div className="flex gap-1.5 [&_button]:grid [&_button]:size-9 [&_button]:place-items-center [&_button]:border [&_button]:border-border [&_button:hover]:bg-accent [&_button:hover]:text-on-accent">
                <button
                  type="button"
                  aria-label={ui.previousFullscreenLabel}
                  onClick={() => move(-1)}
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  aria-label={ui.nextFullscreenLabel}
                  onClick={() => move(1)}
                >
                  <ArrowRight size={16} />
                </button>
                <form method="dialog">
                  <button aria-label={ui.closeGalleryLabel}>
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
