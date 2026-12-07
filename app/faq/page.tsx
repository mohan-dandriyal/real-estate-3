import data from "@/data/data.json";
import FaqAccordionSection from "@/components/sections/FAQ/FaqAccordionSection";
import FaqFormSection from "@/components/sections/FAQ/FaqFormSection";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
const sections=data.categories.Realestate.sections;
export default function Faq(){ return <><PageBanner data={sections.PageBanner.variants.RealEstateFaqPageBanner1}/><section className="[padding:30px_0] [background-color:var(--color-surface)]"><div className="section-container flex-responsive [width:100%] [max-width:1320px] [margin:0_auto] [padding:0_24px] max-[768px]:[padding:0_20px] [display:flex] max-[768px]:[flex-direction:column] max-[768px]:[align-items:stretch] max-[768px]:[gap:24px] [gap:40px] [align-items:flex-start]"><FaqAccordionSection faqs={sections.FAQ.variants.FAQ.faqs}/><FaqFormSection data={sections.FaqFormSection.variants.RealEstateFaqForm1}/></div></section></>; }
