import type { FooterData } from "@/type/section";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { shell } from "@/components/sections/Home/HomeStyles";

export default function Footer({ data }: { data: FooterData }) {
  const groups = [
    { title: data.columnTitles.company, links: data.company },
    { title: data.columnTitles.services, links: data.services },
    { title: data.columnTitles.explore, links: data.explore },
  ];
  const link =
    "w-fit text-sm leading-snug text-text-light underline-offset-4 hover:text-accent hover:underline";

  return (
    <footer className="border-t border-border bg-bg-alt">
      <div className={shell}>
        <div className="grid gap-5 border-b border-border py-7 md:grid-cols-[1fr_auto] md:items-end lg:py-10">
          <div>
            <Link
              href={data.logoUrl}
              className="inline-block max-w-full font-heading text-[clamp(2.35rem,7.3vw,7rem)] font-bold leading-[.86] tracking-[-.09em] text-accent"
            >
              Associates<span className="text-text">.</span>
            </Link>
            <p className="mt-3 max-w-[47ch] text-sm text-text-light">
              {data.description}
            </p>
          </div>
          <Link
            href="/contact"
            className="button-hover inline-flex w-fit items-center gap-3 border border-accent py-1 pl-4 pr-1 text-sm font-bold text-accent"
          >
            {data.columnTitles.contact}
            <span className="button-icon grid size-8 shrink-0 place-items-center rounded-full bg-accent-soft">
              <ArrowUpRight size={17} aria-hidden="true" />
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-5 py-8 md:grid-cols-4 lg:gap-8">
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="mb-3 text-xs font-bold uppercase tracking-[.16em] text-text">
                {group.title}
              </h2>
              <ul className="grid gap-2">
                {group.links.map((item) => (
                  <li key={item.url}>
                    <Link href={item.url} className={link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="min-w-0">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-[.16em] text-text">
              {data.columnTitles.contact}
            </h2>
            <div className="grid gap-2 break-words text-sm text-text-light">
              <p className="whitespace-pre-line">{data.contact.address}</p>
              {data.contact.phone && (
                <a href={`tel:${data.contact.phone}`} className={link}>
                  {data.contact.phone}
                </a>
              )}
              {data.contact.email && (
                <a href={`mailto:${data.contact.email}`} className={link}>
                  {data.contact.email}
                </a>
              )}
              <div className="mt-1 flex flex-wrap gap-1.5">
                {data.contact.social.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    title={social.label}
                    className="button-motion grid size-8 place-items-center border border-border text-xs font-bold hover:bg-accent hover:text-on-accent"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-4 border-t border-border py-5 text-xs text-text-light">
          <p>
            {data.copyright}
            {data.designCredit && (
              <>
                {" | Designed by "}
                <a
                  href={data.designCredit.url}
                  className="font-bold underline underline-offset-4 hover:text-accent"
                >
                  {data.designCredit.label}
                </a>
              </>
            )}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {data.legalLinks.map((item) => (
              <Link
                key={item.url}
                href={item.url}
                className="hover:text-accent hover:underline"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
