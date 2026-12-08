import data from "@/data/data.json";
import FaqAccordionSection from "@/components/sections/FAQ/FaqAccordionSection";
import FaqFormSection from "@/components/sections/FAQ/FaqFormSection";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import PageBody from "@/components/common/PageBody";

const sections = data.categories.Realestate.sections;

export default function Faq() {
  return (
    <>
      <PageBanner
        data={sections.PageBanner.variants.RealEstateFaqPageBanner1}
      />
      <PageBody className="grid !max-w-[1050px] gap-8">
        <FaqAccordionSection faqs={sections.FAQ.variants.FAQ.faqs} />
        <div className="min-w-0 border border-border bg-bg-alt p-4 sm:p-8 lg:px-12">
          <FaqFormSection
            data={sections.FaqFormSection.variants.RealEstateFaqForm1}
          />
        </div>
      </PageBody>
    </>
  );
}
