"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

import type { Swiper as SwiperInstance } from "swiper";
import { EffectFade, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import type { HomeHeroData } from "@/type/section";

import "swiper/css";
import "swiper/css/effect-fade";
import { circle, heading, imageZoom, paper, pill, shell } from "./HomeStyles";

export default function HomeHero({
  data,
}: {
  data: HomeHeroData;
}) {
  const { slides } = data;

  const swiper = useRef<SwiperInstance | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
    const reduceMotion = useReducedMotion();

  const ease = [0.22, 1, 0.36, 1] as const;

  if (!slides.length) return null;

  return (
    <section
      className={`${paper} py-5 sm:py-8 lg:py-10`}
      aria-label={slides[0].title.join(" ")}
      aria-roledescription="carousel"
    >
      <div className={shell}>
        <Swiper
          className="w-full"
          modules={[EffectFade, A11y]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={reduceMotion ? 0 : 1100}
          rewind
          allowTouchMove
          onSwiper={(instance) => {
            swiper.current = instance;
          }}
          onSlideChange={(instance) => {
            setActiveIndex(instance.activeIndex);
          }}
        >
          {slides.map((slide, index) => {
            const active = index === activeIndex;
            const Heading = index === 0 ? "h1" : "h2";

            return (
              <SwiperSlide key={`${slide.image}-${index}`}>
                <div
                  className="grid items-center gap-5 md:grid-cols-[.84fr_2fr] md:gap-5"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${slides.length}`}
                  inert={!active}
                >
                  {/* Left Content */}
                  <div className="min-w-0 py-4 md:pr-2">

                    <Heading className={`${heading} !text-[clamp(3.4rem,9vw,6rem)] uppercase !leading-[.88] md:!text-[clamp(2.65rem,6vw,6.75rem)]`}>
                      {slide.title.map((line, lineIndex) => (
                        <span
                          className="block overflow-hidden pb-[.05em]"
                          key={`${line}-${lineIndex}`}
                        >
                          <motion.span
                            className="block"
                            initial={reduceMotion ? false : { opacity: 0.45, y: 18 }}
                            animate={{
                              y: active || reduceMotion
                                ? "0%"
                                : "110%",
                              opacity: active ? 1 : 0,
                            }}
                            transition={{
                              duration: reduceMotion ? 0 : 0.95,
                              delay:
                                active && !reduceMotion
                                  ? 0.1 + lineIndex * 0.12
                                  : 0,
                              ease,
                            }}
                          >
                            {line}
                          </motion.span>
                        </span>
                      ))}
                    </Heading>

                    <motion.p
                      className="mt-4 max-w-[35ch] text-sm leading-relaxed text-stone-700"
                      initial={reduceMotion ? false : { opacity: 0.45, y: 18 }}
                      animate={{
                        opacity: active ? 1 : 0,
                        y: active || reduceMotion ? 0 : 25,
                      }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.8,
                        delay: active && !reduceMotion ? 0.4 : 0,
                        ease,
                      }}
                    >
                      {slide.description}
                    </motion.p>

                    <motion.div
                      className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3"
                      initial={reduceMotion ? false : { opacity: 0.45, y: 18 }}
                      animate={{
                        opacity: active ? 1 : 0,
                        y: active || reduceMotion ? 0 : 20,
                      }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.8,
                        delay: active && !reduceMotion ? 0.55 : 0,
                        ease,
                      }}
                    >
                      <Link
                        href={slide.primaryBtnLink}
                        className={pill}
                      >
                        {slide.primaryBtnText}
                        <ArrowRight size={19} strokeWidth={1.5} />
                      </Link>
                    </motion.div>
                  </div>

                  {/* Right Image */}
                  <div className="group relative aspect-[1.5] overflow-hidden rounded-sm bg-stone-300 md:aspect-[1.92]">
                    <motion.div
                      className="absolute inset-0 [&>img]:object-cover"
                      initial={reduceMotion ? false : { scale: 1.08, opacity: 0.72 }}
                      animate={{
                        scale: active || reduceMotion ? 1 : 1.12,
                        opacity: 1,
                      }}
                      transition={{
                        duration: reduceMotion ? 0 : 1.8,
                        ease,
                      }}
                    >
                      <Image
                        src={slide.image}
                        alt={slide.imageAlt}
                        className={imageZoom}
                        fill
                        sizes="(max-width: 767px) 100vw, 68vw"
                        loading={index === 0 ? "eager" : "lazy"}
                          unoptimized={/^https?:/.test(slide.image)}
                        fetchPriority={index === 0 ? "high" : "auto"}
                      />
                    </motion.div>

                    <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/10" />
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Slider Controls */}
        <div className="mt-4 grid md:grid-cols-[.84fr_2fr] md:gap-5">
          <div className="flex items-center justify-between gap-3 md:col-start-2">
              <div
            className="flex items-center gap-1"
            role="group"
            aria-label="Choose a slide"
          >
            {slides.map((slide, index) => (
              <button
                key={`${slide.image}-dot-${index}`}
                type="button"
                className="inline-grid h-11 w-8 place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 after:h-1.5 after:w-3 after:rounded-full after:border after:border-stone-700 aria-[current=true]:after:w-5 aria-[current=true]:after:bg-stone-900"
                aria-label={`Go to slide ${index + 1}`}
                aria-current={
                  activeIndex === index ? "true" : undefined
                }
                onClick={() => swiper.current?.slideTo(index)}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              className={circle}
                type="button"
              onClick={() => swiper.current?.slidePrev()}
              aria-label="Previous slide"
            >
              <ArrowLeft size={21} strokeWidth={1.4} />
            </button>

            <button
              className={circle}
                type="button"
              onClick={() => swiper.current?.slideNext()}
              aria-label="Next slide"
            >
              <ArrowRight size={21} strokeWidth={1.4} />
            </button>
          </div>
            </div>
          </div>

        <p className="sr-only" aria-live="polite">
          {`Slide ${activeIndex + 1} of ${slides.length}`}
        </p>
      </div>
    </section>
  );
}
