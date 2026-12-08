import { Quote } from "lucide-react";
import type { TestimonialData } from "@/type/section";
import { heading, kicker, shell } from "./HomeStyles";
import { Reveal } from "./HomeMotion";

export default function TestimonialsSection({
  data,
}: {
  data: TestimonialData;
}) {
  const [featured, ...rest] = data.testimonials;

  return (
    <section className="border-b border-border bg-bg-light section-space">
      <div
        className={`${shell} grid gap-7 lg:grid-cols-[.75fr_1.5fr] lg:gap-10`}
      >
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <p className={kicker}>{data.ui.eyebrow}</p>
            <h2 className={`${heading} mt-3`}>{data.ui.sectionTitle}</h2>
          </Reveal>
        </div>
        <div className="grid gap-2">
          {[...(featured ? [featured] : []), ...rest.slice(0, 2)].map(
            (person, index) => (
              <Reveal key={person.id} delay={index * 0.05}>
                <figure
                  className={`grid gap-4 border border-border p-5 sm:p-7 ${index === 0 ? "bg-accent-soft text-text" : "bg-surface text-text"}`}
                >
                  <Quote size={24} aria-hidden="true" />
                  <blockquote className="max-w-[43ch] font-heading text-lg font-semibold leading-tight tracking-tight sm:text-[1.45rem]">
                    {person.content}
                  </blockquote>
                  <figcaption
                    className="border-t border-border pt-3 text-xs"
                  >
                    <span>
                      <strong className="block">{person.name}</strong>
                      {person.role}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
