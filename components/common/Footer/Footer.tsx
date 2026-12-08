import type { FooterData } from "@/type/section";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { shell } from "@/components/sections/Home/HomeStyles";

const socialIcons: Record<string, string> = {
  facebook: "M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H8v3h2.6v8H14Z",
  instagram: "M7.2 2h9.6A5.2 5.2 0 0 1 22 7.2v9.6a5.2 5.2 0 0 1-5.2 5.2H7.2A5.2 5.2 0 0 1 2 16.8V7.2A5.2 5.2 0 0 1 7.2 2Zm0 1.8a3.4 3.4 0 0 0-3.4 3.4v9.6a3.4 3.4 0 0 0 3.4 3.4h9.6a3.4 3.4 0 0 0 3.4-3.4V7.2a3.4 3.4 0 0 0-3.4-3.4H7.2Zm4.8 3a5.2 5.2 0 1 1 0 10.4 5.2 5.2 0 0 1 0-10.4Zm0 1.8a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8Zm5.4-3.1a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z",
  linkedin: "M5.2 3.5a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8ZM3.6 9h3.2v11.4H3.6V9ZM9 9h3.1v1.5h.1a3.5 3.5 0 0 1 3.2-1.8c3.4 0 4 2.2 4 5.1v6.6h-3.2v-5.9c0-1.4 0-3.2-1.9-3.2s-2.2 1.5-2.2 3.1v6H9V9Z",
  youtube: "M21.6 7a2.8 2.8 0 0 0-2-2C17.8 4.5 12 4.5 12 4.5s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2C2 8.8 2 12 2 12s0 3.2.4 5a2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2c.4-1.8.4-5 .4-5s0-3.2-.4-5ZM10 15.2V8.8l5.5 3.2-5.5 3.2Z",
  twitter: "M17.3 3h3.1l-6.8 7.8 8 10.2h-6.3l-4.9-6.3L4.9 21H1.8l7.3-8.4L1.4 3h6.5l4.4 5.8L17.3 3Zm-1.1 16.2h1.7L7 4.7H5.1l11.1 14.5Z",
};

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
              {data.brandName}<span className="text-text">{data.brandSuffix}</span>
            </Link>
            <p className="mt-3 max-w-[47ch] text-sm text-text-light">
              {data.description}
            </p>
          </div>
          <Link
            href={data.contactUrl}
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
                    aria-label={social.label}
                    className="button-motion grid size-8 place-items-center border border-border text-xs font-bold hover:bg-accent hover:text-on-accent"
                  >
                    {socialIcons[social.icon] ? (
                      <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
                        <path d={socialIcons[social.icon]} />
                      </svg>
                    ) : social.label}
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
                {data.designCreditPrefix}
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
