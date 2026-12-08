import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServicesOverviewData, ServiceItem } from "@/type/section";
import { Photo, Reveal } from "../Home/HomeMotion";
import { heading, imageZoom, kicker, shell } from "../Home/HomeStyles";

export default function ServicesGridSection({
  data,
  services = [],
}: {
  data: ServicesOverviewData;
  services?: ServiceItem[];
}) {
  return (
    <section className="bg-bg-light section-space">
      <div className={shell}>
        <Reveal className="mb-8 grid gap-4 border-b border-border pb-7 lg:grid-cols-[1.25fr_.65fr] lg:items-end lg:gap-10">
          <div>
            <p className={kicker}>{data.tagline}</p>
            <h2 className={`${heading} mt-2`}>{data.title}</h2>
          </div>
          <p className="max-w-prose text-sm leading-relaxed text-text-light">
            {data.description}
          </p>
        </Reveal>
        <div className="grid gap-8 lg:gap-14">
          {services.map((service, index) => (
            <Reveal key={service.id} image>
              <Link
                href={`${data.detailBasePath}/${service.id}`}
                className="group grid overflow-hidden border border-border bg-surface transition-colors hover:border-accent md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
              >
                <div
                  className={`relative aspect-[1.8] min-h-44 overflow-hidden bg-bg-alt md:aspect-[1.75] ${index % 2 ? "md:order-2" : ""}`}
                >
                  <Photo
                    src={service.image}
                    alt=""
                    sizes="(max-width: 767px) 95vw, 50vw"
                    className={imageZoom}
                  />
                </div>
                <div className="interior-rule flex flex-col justify-center gap-3 p-6 md:p-8 lg:p-12">
                  <h3 className="font-heading text-[clamp(1.75rem,4vw,4.1rem)] font-bold leading-none tracking-[-.075em]">
                    {service.title}
                  </h3>
                  <p className="max-w-[42ch] text-sm leading-relaxed text-text-light">
                    {service.desc}
                  </p>
                  <span className="mt-3 flex w-fit items-center gap-4 border-b border-accent pb-1 text-xs font-bold uppercase tracking-wide text-accent">
                    {data.readMoreText}{" "}
                    <ArrowUpRight
                      size={17}
                      aria-hidden="true"
                      className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
