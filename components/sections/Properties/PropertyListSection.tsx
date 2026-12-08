"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { PropertyCatalogData } from "@/type/section";
import { Photo, Reveal } from "../Home/HomeMotion";
import { imageZoom } from "../Home/HomeStyles";

export default function PropertyListSection({
  data,
}: {
  data: PropertyCatalogData;
}) {
  const { properties, ui } = data;
  const [page, setPage] = useState(1);
  const pageCount = Math.max(1, Math.ceil(properties.length / ui.itemsPerPage));
  const visible = properties.slice(
    (page - 1) * ui.itemsPerPage,
    page * ui.itemsPerPage,
  );

  return (
    <div className="min-w-0">
      <div
        key={page}
        className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 xl:gap-4"
      >
        {visible.map((property, index) => (
          <Reveal key={property.id} image delay={Math.min(index * 0.065, 0.2)}>
            <Link
              href={`${ui.detailBasePath}/${property.id}`}
              className="prop-list-card group flex h-full flex-col border border-border bg-surface"
            >
              <div className="relative isolate flex min-h-60 items-end overflow-hidden bg-primary p-4 text-white sm:min-h-64 lg:p-5">
                <Photo
                  src={property.image}
                  alt=""
                  sizes="(max-width: 639px) 95vw, (max-width: 1279px) 49vw, 32vw"
                  className={`-z-20 ${imageZoom}`}
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                <div className="flex w-full items-end justify-between gap-3">
                  <div>
                    <p className="mb-1 text-[.68rem] font-bold uppercase tracking-widest text-[#bbf4df]">
                      {property.location}
                    </p>
                    <h2 className="!text-[clamp(1.6rem,3vw,2.65rem)]">
                      {property.title}
                    </h2>
                  </div>
                  <span className="grid size-9 shrink-0 place-items-center bg-accent text-on-accent group-hover:bg-accent-hover">
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4 lg:p-5">
                <p className="text-sm text-text-light">{property.address}</p>
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-text">
                  <li>
                    {property.sqft}
                    {ui.sqftSuffix}
                  </li>
                  <li>
                    {property.beds} {ui.bedsSuffix}
                  </li>
                  <li>
                    {property.baths} {ui.bathsSuffix}
                  </li>
                </ul>
                <div className="mt-auto flex flex-wrap items-end justify-between gap-2 border-t border-border pt-3">
                  <div>
                    <p className="text-xs text-text-light">{ui.priceLabel}</p>
                    <p className="font-heading text-xl font-bold text-accent">
                      {property.price}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-text-light">{ui.ratingLabel}</p>
                    <p className="text-xs font-semibold">
                      {ui.ratingStars} {ui.ratingText}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      {pageCount > 1 && (
        <nav
          aria-label={data.ui.paginationLabel}
          className="mt-6 flex justify-center gap-2"
        >
          {Array.from({ length: pageCount }, (_, index) => (
            <button
              type="button"
              key={index}
              aria-current={page === index + 1 ? "page" : undefined}
              onClick={() => setPage(index + 1)}
              className="size-10 border border-border bg-surface text-sm font-bold aria-[current=page]:bg-accent aria-[current=page]:text-on-accent"
            >
              {index + 1}
            </button>
          ))}
          <button
            type="button"
            disabled={page === pageCount}
            onClick={() => setPage(page + 1)}
            className="size-10 border border-border bg-surface disabled:opacity-40"
          >
            {ui.nextPageLabel}
          </button>
        </nav>
      )}
    </div>
  );
}
