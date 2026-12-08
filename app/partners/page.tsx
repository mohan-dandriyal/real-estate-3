import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import { pill, shell } from "@/components/sections/Home/HomeStyles";
import PartnerLogoGridSection from "@/components/sections/Partners/PartnerLogoGridSection";

const sections = data.categories.Realestate.sections;

export default function Partners() {
  const { phone, phoneLink } = sections.CtaBanner.variants.CtaBanner;

  return (
    <main>
      <PageBanner
        data={sections.PageBanner.variants.RealEstatePartnersPageBanner1}
      />
      <PartnerLogoGridSection
        data={sections.PartnerGrid.variants.PartnerGrid}
      />
      <section
        aria-labelledby="partner-enquiries"
        className={`${shell} section-space`}
      >
        <div className="flex flex-wrap items-center justify-between gap-6 border-y border-border py-7 sm:py-9">
          <div>
            <h2 id="partner-enquiries">Work with us</h2>
            <p className="mt-2 max-w-prose text-sm text-text-light">
              Tell us about your organization and how you would like to
              collaborate.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href={phoneLink}
              className="py-2 text-sm font-bold underline underline-offset-4 hover:text-accent"
            >
              {phone}
            </a>
            <Link href="/contact" className={pill}>
              Contact us <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
