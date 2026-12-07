import Link from "next/link";
import type { HomeBlogData } from "@/type/section";
import { cardLift, imageZoom, heading, kicker, paper, shell } from "./HomeStyles";
import { Photo, Reveal } from "./HomeMotion";

export default function LatestBlogsSection({ data }: { data: HomeBlogData }) {
  const [featured, ...stories] = data.blogs;

  return (
    <section className={`${paper} py-12 lg:py-16`}>
      <div className={shell}>
        <Reveal className="mb-7 text-center">
          <p className={kicker}>{data.subtitle}</p>
          <h2 className={`${heading} mt-2`}>{data.title}</h2>
        </Reveal>
        {featured && (
          <div className="grid gap-5 lg:grid-cols-2 lg:items-stretch">
            <Reveal className="lg:flex lg:flex-col">
              <Link href={`${data.detailBasePath}/${featured.id}`} className={`group relative isolate flex min-h-[260px] items-end overflow-hidden rounded-lg bg-stone-800 p-6 text-white sm:min-h-[320px] lg:flex-1 ${cardLift}`}>
                <Photo src={featured.image} alt="" sizes="(max-width: 1023px) 95vw, 48vw" className={imageZoom} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="relative">
                  <p className="mb-1 text-xs text-stone-200">{featured.date} · {featured.author}</p>
                  <h3 className={`${heading} !text-4xl`}>{featured.title}</h3>
                  <p className="mt-2 text-sm text-stone-100">{featured.excerpt}</p>
                  <span className="mt-3 inline-block text-sm font-bold">{data.readMoreText} <span aria-hidden="true">→</span></span>
                </div>
              </Link>
            </Reveal>
            <div className="divide-y divide-stone-200">
              {stories.map((blog, index) => (
                <Reveal key={blog.id} delay={Math.min(index * 0.08, 0.24)} className="py-3 first:pt-0">
                  <Link href={`${data.detailBasePath}/${blog.id}`} className="group grid grid-cols-[minmax(85px,30%)_1fr] items-center gap-4 rounded-md transition-colors duration-300 hover:bg-stone-200/40 focus-visible:bg-stone-200/40">
                    <div className="relative aspect-[1.28] overflow-hidden rounded-md bg-stone-300">
                      <Photo src={blog.image} alt="" sizes="(max-width: 1023px) 30vw, 15vw" className={imageZoom} />
                    </div>
                    <div>
                      <p className="text-xs text-stone-600">{blog.date} · {blog.author}</p>
                      <h3 className="mt-1 text-base font-bold group-hover:text-[#8b5032]">{blog.title}</h3>
                      <p className="mt-1 text-sm text-stone-700">{blog.excerpt}</p>
                      <span className="mt-2 inline-block text-sm font-bold text-[#8b5032]">{data.readMoreText} <span aria-hidden="true">→</span></span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}


