import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { PageBannerData } from "@/type/section";
import { shell } from "@/components/sections/Home/HomeStyles";

export default function PageBanner({ data }: { data: PageBannerData }) {
  const { backgroundImage, backgroundImageAlt, breadcrumbLabel, breadcrumbs, title } = data;

  return (
    <section className="border-b border-border bg-bg-light">
      <div
        className={`mx-auto grid max-w-[1560px] ${backgroundImage ? "md:min-h-[400px] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : ""}`}
      >
        <div
          className={`${shell} flex min-w-0 flex-col justify-center py-7 text-text sm:py-10 lg:py-12`}
        >
          <nav
            aria-label={breadcrumbLabel}
            className="mb-4 flex flex-wrap items-center gap-2 text-[.72rem] font-bold uppercase tracking-[.14em] [overflow-wrap:anywhere] sm:text-xs"
          >
            {breadcrumbs.map((crumb, index) => (
              <span key={`${crumb.label}-${index}`} className="contents">
                {index > 0 && (
                  <ChevronRight size={13} className="shrink-0 text-text-light" aria-hidden="true" />
                )}
                {crumb.url ? (
                  <Link href={crumb.url} className="text-text hover:text-accent hover:underline">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-accent">
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
          <h1 className="border-l-[3px] border-accent pl-3 [overflow-wrap:anywhere] sm:pl-5">
            {title}
          </h1>
        </div>
        {backgroundImage && (
          <div
            data-page-enter-image
            className="relative order-first aspect-[2/1] min-w-0 overflow-hidden md:order-none md:aspect-auto"
          >
            <Image
              src={backgroundImage}
              alt={backgroundImageAlt ?? ""}
              fill
              sizes="(min-width: 1560px) 936px, (min-width: 768px) 60vw, 100vw"
              className="object-cover"
              loading="eager"
              unoptimized={/^https?:/.test(backgroundImage)}
            />
          </div>
        )}
      </div>
    </section>
  );
}
