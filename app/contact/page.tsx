import data from "@/data/data.json";
import ContactFormSection from "@/components/sections/Contact/ContactFormSection";
import ContactInfoSection from "@/components/sections/Contact/ContactInfoSection";
import MapSection from "@/components/sections/Contact/MapSection";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import PageBody from "@/components/common/PageBody";

const sections = data.categories.Realestate.sections;

export default function Contact() {
  const contact = sections.ContactDetails.variants.RealEstateContactDetails1;

  return (
    <>
      <PageBanner
        data={sections.PageBanner.variants.RealEstateContactPageBanner1}
      />
      <PageBody className="grid items-stretch gap-px border-y border-border lg:grid-cols-[1.4fr_1fr]">
        <ContactFormSection
          data={sections.ContactFormSection.variants.RealEstateContactForm1}
        />
        <ContactInfoSection contact={contact} />
      </PageBody>
      <div className="pb-[var(--section-padding)]">
        <MapSection
          contact={contact}
          settings={sections.MapSettings.variants.MapSection}
          cta={sections.CtaBanner.variants.CtaBanner}
        />
      </div>
    </>
  );
}
