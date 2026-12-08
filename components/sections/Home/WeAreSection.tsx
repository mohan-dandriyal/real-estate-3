import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CountUp from "@/components/common/CountUp";
import type { HomeWeAreData } from "@/type/section";
import { heading, kicker, shell } from "./HomeStyles";
import { Reveal } from "./HomeMotion";

export default function WeAreSection({
  data: { weAre, stats },
}: {
  data: HomeWeAreData;
}) {
  const metrics = [
    [stats.experienceLabel, stats.experience],
    [stats.satisfactionLabel, stats.satisfaction],
    [stats.projectsLabel, stats.projects],
    [stats.membersLabel, stats.members],
  ];

  return (
    <section className="border-b border-border bg-bg-alt">
      <div
        className={`${shell} section-space grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-12`}
      >
        <Reveal>
          <p className={kicker}>{weAre.tagline}</p>
          <h2 className={`${heading} mt-3 !text-[clamp(2.2rem,4vw,4.1rem)]`}>
            {weAre.title}
          </h2>
          <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-text-light">
            {weAre.description}
          </p>
          <Link
            href={weAre.learnMoreUrl}
            className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent hover:underline"
          >
            {weAre.learnMoreText} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </Reveal>
        <dl className="grid grid-cols-2 gap-px border border-border bg-border">
          {metrics.map(([label, value], index) => (
            <Reveal
              key={label}
              delay={index * 0.06}
              className="flex flex-col-reverse gap-1 bg-bg-alt p-4 sm:p-5"
            >
              <dt className="text-[.65rem] font-bold uppercase tracking-widest text-text-light sm:text-xs">
                {label}
              </dt>
              <dd className="font-heading text-[clamp(2.1rem,4.4vw,4.4rem)] font-bold leading-none tracking-[-.08em] text-accent">
                <CountUp value={value} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
