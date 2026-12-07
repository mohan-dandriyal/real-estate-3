import { Quote } from "lucide-react";
import type { TestimonialData } from "@/type/section";
import { heading, kicker, shell } from "./HomeStyles";
import { Photo, Reveal } from "./HomeMotion";

export default function TestimonialsSection({ data }: { data: TestimonialData }) {
  const [featured, ...rest] = data.testimonials;

  return (
    <section className="border-b border-border bg-bg-light section-space">
      <div className={`${shell} grid gap-7 lg:grid-cols-[.75fr_1.5fr] lg:gap-10`}>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Reveal><p className={kicker}>From our clients</p><h2 className={`${heading} mt-3`}>{data.ui.sectionTitle}</h2></Reveal>
        </div>
        <div className="grid gap-2">
          {[...(featured ? [featured] : []), ...rest.slice(0, 2)].map((person, index) => (
            <Reveal key={person.id} delay={index * .05}>
              <figure className={`grid gap-4 border border-border p-5 sm:p-7 ${index === 0 ? "bg-accent-soft text-text" : "bg-surface text-text"}`}>
                <Quote size={24} aria-hidden="true" />
                <blockquote className="max-w-[43ch] font-heading text-lg font-semibold leading-tight tracking-tight sm:text-[1.45rem]">{person.content}</blockquote>
                <figcaption className={`flex items-center gap-3 border-t pt-3 text-xs ${index === 0 ? "border-border" : "border-border"}`}>
                  <span className="relative size-9 shrink-0 overflow-hidden bg-primary"><Photo src={person.image} alt="" sizes="36px" /></span>
                  <span><strong className="block">{person.name}</strong>{person.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

