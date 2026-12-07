import data from "@/data/data.json";
import EnquiryContentSection from "@/components/sections/Enquiry/EnquiryContentSection";
import EnquiryFeaturesSection from "@/components/sections/Enquiry/EnquiryFeaturesSection";
import EnquiryFormSection from "@/components/sections/Enquiry/EnquiryFormSection";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";

const sections = data.categories.Realestate.sections;

export default function Enquiry() {
  return <>
    <PageBanner data={sections.PageBanner.variants.RealEstateEnquiryPageBanner1} />
    <section className="relative bg-surface">
      <div className="absolute inset-y-0 left-0 z-0 w-[45%] bg-[var(--color-accent-soft)] max-[768px]:hidden" />
      <div className="relative z-[1] mx-auto flex w-full max-w-[1320px] items-stretch gap-[48px] px-[24px] py-[60px] pb-[100px] max-[768px]:flex-col max-[768px]:gap-[24px] max-[768px]:overflow-x-hidden max-[768px]:px-[20px]">
        <EnquiryContentSection data={sections.EnquiryIntro.variants.EnquiryContentSection} />
        <EnquiryFormSection data={sections.EnquiryFormSection.variants.RealEstateEnquiryForm1} />
      </div>
    </section>
    <EnquiryFeaturesSection data={sections.EnquiryFeatures.variants.EnquiryFeaturesSection} />
  </>;
}
