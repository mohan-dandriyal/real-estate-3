import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { PageBannerData } from "@/type/section";
import { shell } from "@/components/sections/Home/HomeStyles";

export default function PageBanner({ data }: { data: PageBannerData }) {
  return (
    <section className="interior-rule relative isolate overflow-hidden border-b border-border bg-bg-light">
      <div data-page-enter-image className="absolute inset-y-0 right-0 -z-20 w-full opacity-95 md:w-[63%] md:opacity-100">
        <Image src={data.backgroundImage} alt={data.backgroundImageAlt ?? ""} fill sizes="(max-width: 767px) 100vw, 65vw" className="object-cover" loading="eager" unoptimized={/^https?:/.test(data.backgroundImage)} />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#f8f8f3_2%,rgba(248,248,243,.76)_47%,rgba(248,248,243,.12)_100%)] md:bg-[linear-gradient(90deg,#f8f8f3_2%,#f8f8f3_33%,rgba(248,248,243,.92)_50%,rgba(248,248,243,.14)_100%)]" aria-hidden="true" />
      <div className={`${shell} flex min-h-60 flex-col justify-end pb-7 pt-14 text-text sm:min-h-[340px] sm:pb-10 lg:min-h-[390px] lg:pb-12`}>
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-[.72rem] font-bold uppercase tracking-[.14em] sm:text-xs">
          {data.breadcrumbs.map((crumb, index) => (
            <span key={`${crumb.label}-${index}`} className="contents">
              {index > 0 && <ChevronRight size={13} className="text-text-light" aria-hidden="true" />}
              {crumb.url ? <Link href={crumb.url} className="text-text hover:text-accent hover:underline">{crumb.label}</Link> : <span aria-current="page" className="text-accent">{crumb.label}</span>}
            </span>
          ))}
        </nav>
        <h1 className="max-w-[15ch] break-words border-l-[3px] border-accent pl-3 font-heading font-bold sm:pl-5">{data.title}</h1>
      </div>
    </section>
  );
}

