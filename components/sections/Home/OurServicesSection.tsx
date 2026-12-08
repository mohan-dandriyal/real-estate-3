import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceListingData } from "@/type/section";
import { heading, imageZoom, kicker, shell } from "./HomeStyles";
import { Photo, Reveal } from "./HomeMotion";

export default function OurServicesSection({
  data,
}: {
  data: ServiceListingData;
}) {
  return (
    <section className="bg-bg-alt section-space">
      <div className={shell}>
        <Reveal className="mb-7 border-b border-border pb-5">
          <p className={kicker}>{data.ui.eyebrow}</p>
          <h2 className={`${heading} mt-3`}>{data.title}</h2>
        </Reveal>
        <div className="grid grid-cols-2 gap-px border border-border bg-border lg:grid-cols-3">
          {data.services.map((service, index) => (
            <Reveal
              key={service.id}
              image
              delay={(index % 3) * 0.07}
              className={index === 0 ? "col-span-2" : ""}
            >
              <Link
                href={`${data.ui.detailBasePath}/${service.id}`}
                className="group relative isolate flex min-h-40 flex-col justify-end overflow-hidden bg-primary p-3 text-white sm:min-h-60 sm:p-5"
              >
                <Photo
                  src={service.image}
                  alt=""
                  sizes={
                    index === 0
                      ? "(min-width: 1560px) 965px, (min-width: 1024px) 67vw, (min-width: 640px) calc(100vw - 5rem), calc(100vw - 2.5rem)"
                      : "(min-width: 1560px) 482px, (min-width: 1024px) 33vw, (min-width: 640px) calc(50vw - 2.5rem), calc(50vw - 1.25rem)"
                  }
                  className={`-z-20 ${imageZoom}`}
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                <div className="flex items-end justify-between gap-2">
                  <h3 className="font-heading text-lg font-bold leading-none tracking-tight sm:text-[1.7rem]">
                    {service.title}
                  </h3>
                  <span className="grid size-8 shrink-0 place-items-center bg-accent text-on-accent transition-colors group-hover:bg-accent-hover sm:size-10">
                    <ArrowUpRight size={17} aria-hidden="true" />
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
