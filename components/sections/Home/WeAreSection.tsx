import Link from "next/link";
import type { HomeWeAreData } from "@/type/section";
import { imageZoom, heading, kicker, paper, shell } from "./HomeStyles";
import { Photo, Reveal } from "./HomeMotion";

export default function WeAreSection({ data: { weAre, stats } }: { data: HomeWeAreData }) {
  const metrics = [
    [stats.experienceLabel, stats.experience],
    [stats.satisfactionLabel, stats.satisfaction],
    [stats.projectsLabel, stats.projects],
    [stats.membersLabel, stats.members],
  ];

  return (
    <section className={`${paper} border-b border-stone-200 py-12 lg:py-16`}>
      <div className={`${shell} grid items-center gap-7 lg:grid-cols-[1.24fr_1fr] lg:gap-12`}>
        <Reveal image className="group relative aspect-[1.75] overflow-hidden rounded-md bg-stone-300">
          <Photo src={weAre.image} alt={weAre.imageAlt} sizes="(max-width: 1023px) 95vw, 54vw" className={imageZoom} />
        </Reveal>
        <Reveal delay={0.08}>
          <p className={kicker}>{weAre.tagline}</p>
          <h2 className={`${heading} mt-2`}>{weAre.title}</h2>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-stone-700">{weAre.description}</p>
          <Link className="mt-4 inline-flex items-center gap-2 text-sm font-bold underline decoration-stone-400 underline-offset-4 hover:text-[#8b5032]" href={weAre.learnMoreUrl}>
            {weAre.learnMoreText} <span aria-hidden="true">↗</span>
          </Link>
          <dl className="mt-6 grid grid-cols-2 gap-x-5 border-t border-stone-300 lg:grid-cols-4">
            {metrics.map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse gap-1 border-b border-stone-300 py-3">
                <dt className="text-xs font-semibold leading-snug text-stone-700">{label}</dt>
                <dd className={`${heading} !text-4xl`}>{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}


