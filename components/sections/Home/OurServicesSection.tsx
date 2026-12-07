import Link from "next/link";
import type { ServiceListingData } from "@/type/section";
import { cardLift, imageZoom, heading, paper, shell } from "./HomeStyles";
import { Photo, Reveal } from "./HomeMotion";

export default function OurServicesSection({ data }: { data: ServiceListingData }) {
  return (
    <section className={`${paper} py-12 lg:py-16`}>
      <div className={shell}>
        <Reveal className="mb-7 text-center"><h2 className={heading}>{data.title}</h2></Reveal>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-5 lg:gap-4">
          {data.services.map((service, index) => (
            <Reveal key={service.id} delay={Math.min(index * 0.06, 0.24)}>
              <Link href={data.ui.detailBasePath} className={`group block h-full overflow-hidden rounded-lg border border-stone-200 bg-[#fffcf7] shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${cardLift}`}>
                <div className="relative aspect-[1.2] overflow-hidden bg-stone-300">
                  <Photo src={service.image} alt="" sizes="(max-width: 1023px) 47vw, 19vw" className={imageZoom} />
                </div>
                <h3 className="flex items-center justify-between gap-2 px-3 py-4 text-sm font-bold sm:px-4">
                  {service.title} <span className="shrink-0 text-[#8b5032]" aria-hidden="true">↗</span>
                </h3>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


