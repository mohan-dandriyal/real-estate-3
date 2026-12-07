import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import QuoteFeaturesSection from "@/components/sections/Quote/QuoteFeaturesSection";
import QuoteFormSection from "@/components/sections/Quote/QuoteFormSection";
import QuoteHeaderSection from "@/components/sections/Quote/QuoteHeaderSection";
import QuoteSidebarWidget from "@/components/sections/Quote/QuoteSidebarWidget";
const sections=data.categories.Realestate.sections;
export default function Quote(){ return <><PageBanner data={sections.PageBanner.variants.RealEstateQuotePageBanner1}/><section className="bg-[var(--color-bg-alt)] py-[30px]"><div className="mx-auto w-full max-w-[1320px] px-[24px] max-[768px]:overflow-x-hidden max-[768px]:px-[20px]"><QuoteHeaderSection data={sections.QuoteHeader.variants.QuoteHeaderSection}/><div className="flex items-start gap-[40px] max-[768px]:flex-col max-[768px]:items-stretch max-[768px]:gap-[24px]"><QuoteFormSection data={sections.QuoteFormSection.variants.RealEstateQuoteForm1}/><QuoteSidebarWidget data={sections.QuoteSidebar.variants.QuoteSidebarWidget} contact={sections.ContactDetails.variants.RealEstateContactDetails1}/></div></div></section><QuoteFeaturesSection data={sections.QuoteFeatures.variants.QuoteFeaturesSection}/></>; }
