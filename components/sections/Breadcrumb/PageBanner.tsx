import Image from "next/image";
import Link from "next/link";
import type { PageBannerData } from "@/type/section";
import { heading, shell } from "@/components/sections/Home/HomeStyles";

export default function PageBanner({ data }: { data: PageBannerData }) {
  const words = data.title.split(" ");
  const lastWord = words.pop();

  return (
    <section className="border-b border-border bg-bg-light py-7 sm:py-10">
      <div className={`${shell} grid items-center gap-6 md:grid-cols-[1fr_1.22fr] lg:gap-12`}>
        <div className="min-w-0 py-3">
          <h1 className={`${heading} mb-4 break-words`}>{words.join(" ")}{words.length > 0 && " "}<span className="text-bronze">{lastWord}</span></h1>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-text-light">
            {data.breadcrumbs.map((crumb, index) => (
              <span key={`${crumb.label}-${index}`} className="contents">
                {index > 0 && <span aria-hidden="true">»</span>}
                {crumb.url ? (
                  <Link href={crumb.url} className="underline decoration-border underline-offset-4 transition-colors hover:text-bronze">{crumb.label}</Link>
                ) : (
                  <span aria-current="page" className="text-bronze">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        </div>
        <div data-page-enter-image className="relative aspect-[2.15] overflow-hidden rounded-md bg-bg-alt md:aspect-[2.35]">
          <Image src={data.backgroundImage} alt={data.backgroundImageAlt ?? ""} fill sizes="(max-width: 767px) 95vw, 55vw" className="object-cover" unoptimized={/^https?:/.test(data.backgroundImage)} />
        </div>
      </div>
    </section>
  );
}

