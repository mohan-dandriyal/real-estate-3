import { Globe2 } from "lucide-react";
import type { AboutStoryData } from "@/type/section";
import { Photo, Reveal } from "../Home/HomeMotion";
import { heading, imageZoom, kicker, shell } from "../Home/HomeStyles";

export default function AboutWeAreSection({ data }: { data: AboutStoryData }) {
  return (
    <section className="bg-bg-light section-space">
      <div className={shell}>
        <Reveal
          image
          className="group relative isolate grid min-h-96 items-end overflow-hidden bg-primary lg:min-h-[520px]"
        >
          <Photo
            src={data.image1}
            alt={data.ui.image1Alt}
            sizes="95vw"
            className={`-z-20 ${imageZoom}`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/45 to-transparent"
          />
          <div className="max-w-[680px] p-6 text-white sm:p-10 lg:p-12">
            <p className={`${kicker} !text-[#bbf4df]`}>{data.tagline}</p>
            <h2 className={`${heading} mt-3`}>{data.title}</h2>
            <p className="mt-4 max-w-prose text-sm leading-relaxed text-white/90 sm:text-base">
              {data.description}
            </p>
          </div>
        </Reveal>
        <div className="grid border-x border-b border-border sm:grid-cols-[.75fr_1.25fr]">
          <Reveal className="bg-accent-soft p-6 text-text lg:p-9">
            <p className="font-heading text-5xl font-bold leading-none tracking-[-.09em] sm:text-6xl">
              {data.experienceYears}
            </p>
            <p
              className="mt-2 text-sm font-semibold"
              dangerouslySetInnerHTML={{ __html: data.experienceText }}
            />
          </Reveal>
          <Reveal
            delay={0.08}
            className="flex items-center gap-4 bg-surface p-6 lg:p-9"
          >
            <Globe2
              size={28}
              className="shrink-0 text-accent"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-heading text-xl font-bold">
                {data.worldwideServicesLabel}
              </h3>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-text-light">
                {data.worldwideServicesDescription}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
