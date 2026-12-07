import data from "@/data/data.json";
import ContactFormSection from "@/components/sections/Contact/ContactFormSection";
import ContactInfoSection from "@/components/sections/Contact/ContactInfoSection";
import MapSection from "@/components/sections/Contact/MapSection";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
const sections = data.categories.Realestate.sections;
export default function Contact() {
 const contact=sections.ContactDetails.variants.RealEstateContactDetails1;
 return <><PageBanner data={sections.PageBanner.variants.RealEstateContactPageBanner1}/><section className="[padding:30px_0] [background-color:var(--color-bg-alt)]"><div className="section-container flex-responsive [width:100%] [max-width:1320px] [margin:0_auto] [padding:0_24px] max-[768px]:[padding:0_20px] [display:flex] max-[768px]:[flex-direction:column] max-[768px]:[align-items:stretch] max-[768px]:[gap:24px] [gap:32px] [align-items:flex-start]"><ContactInfoSection contact={contact}/><ContactFormSection data={sections.ContactFormSection.variants.RealEstateContactForm1}/></div><MapSection contact={contact} settings={sections.MapSettings.variants.MapSection} cta={sections.CtaBanner.variants.CtaBanner}/></section></>;
}
