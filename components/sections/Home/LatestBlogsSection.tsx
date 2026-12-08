import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { HomeBlogData } from "@/type/section";
import { heading, imageZoom, kicker, shell } from "./HomeStyles";
import { Photo, Reveal } from "./HomeMotion";

export default function LatestBlogsSection({ data }: { data: HomeBlogData }) {
  return (
    <section className="bg-bg-alt section-space">
      <div className={shell}>
        <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className={kicker}>{data.subtitle}</p>
            <h2 className={`${heading} mt-3`}>{data.title}</h2>
          </div>
          <Link
            href={data.detailBasePath}
            className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:underline"
          >
            {data.viewAllText} <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </Reveal>
        <div className="grid gap-3 md:grid-cols-3">
          {data.blogs.map((blog, index) => (
            <Reveal key={blog.id} image delay={index * 0.08} className="h-full">
              <Link
                href={`${data.detailBasePath}/${blog.id}`}
                className="group flex h-full flex-col border border-border bg-surface hover:border-accent"
              >
                <div className="relative aspect-[1.8] overflow-hidden bg-surface">
                  <Photo
                    src={blog.image}
                    alt=""
                    sizes="(max-width: 767px) 95vw, 33vw"
                    className={imageZoom}
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <p className="text-xs uppercase tracking-widest text-accent">
                    {blog.date}
                  </p>
                  <h3 className="font-heading text-2xl font-bold leading-tight tracking-tight">
                    {blog.title}
                  </h3>
                  <p className="mb-3 text-sm leading-relaxed text-text-light">
                    {blog.excerpt}
                  </p>
                  <span className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-3 text-xs font-bold">
                    {data.readMoreText}
                    <ArrowUpRight
                      size={18}
                      className="text-accent"
                      aria-hidden="true"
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
