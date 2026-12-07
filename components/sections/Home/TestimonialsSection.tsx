"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { TestimonialData } from "@/type/section";
import "swiper/css";
import { circle, heading, paper, shell } from "./HomeStyles";
import { Photo, Reveal } from "./HomeMotion";

export default function TestimonialsSection({ data }: { data: TestimonialData }) {
  const swiper = useRef<SwiperInstance | null>(null);
  const reduceMotion = useReducedMotion();
  const count = data.testimonials.length;

  if (!count) return null;

  return (
    <section className={`${paper} py-5`} aria-label={data.ui.sectionTitle}>
      <div className={shell}>
        <Reveal className="mb-7 text-center"><h2 className={heading}>{data.ui.sectionTitle}</h2></Reveal>
        <Reveal delay={0.08}>
          <Swiper
            modules={[A11y]}
            centeredSlides
            slidesPerView={1}
            spaceBetween={12}
            breakpoints={{
              640: { slidesPerView: Math.min(1.6, count), spaceBetween: 16 },
              1024: { slidesPerView: count >= 3 ? 3 : 1, spaceBetween: 20 },
            }}
            loop={count >= 5}
            rewind={count < 5}
            speed={reduceMotion ? 0 : 600}
            onSwiper={(instance) => { swiper.current = instance; }}
            a11y={{ containerRoleDescriptionMessage: "carousel", containerMessage: "Client testimonials" }}
            className="!py-4"
          >
            {data.testimonials.map((item) => (
              <SwiperSlide key={item.id} className="!flex !h-auto px-1">
                {({ isActive }) => (
                  <motion.figure
                    initial={false}
                    animate={{ scale: isActive || reduceMotion ? 1 : 0.94, opacity: isActive ? 1 : 0.78 }}
                    transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex w-full flex-col rounded-lg border bg-[#fffcf7] p-6 motion-safe:transition-[border-color,box-shadow] motion-safe:duration-500 ${isActive ? "border-[#bf987b] shadow-md" : "border-stone-200 shadow-sm"}`}
                  >
                    <div className="mb-2 text-xl leading-none tracking-widest text-[#8b5032]" role="img" aria-label={`${item.rating} out of 5 stars`}>
                      <span aria-hidden="true">{"★".repeat(item.rating)}{"☆".repeat(5 - item.rating)}</span>
                    </div>
                    <blockquote className="flex-1 text-sm leading-relaxed text-stone-700">{item.content}</blockquote>
                    <figcaption className="mt-5 flex items-center gap-3 border-t border-stone-200 pt-4">
                      <span className="relative block size-11 shrink-0 overflow-hidden rounded-full bg-stone-300"><Photo src={item.image} alt="" sizes="44px" /></span>
                      <div><p className="text-sm font-bold">{item.name}</p><p className="text-xs text-stone-600">{item.role}</p></div>
                    </figcaption>
                  </motion.figure>
                )}
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
        {count > 1 && (
          <div className="mt-3 flex justify-center gap-2">
            <button type="button" className={circle} aria-label="Previous testimonial" onClick={() => swiper.current?.slidePrev()}>
              <ArrowLeft size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button type="button" className={circle} aria-label="Next testimonial" onClick={() => swiper.current?.slideNext()}>
              <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
