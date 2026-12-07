import data from "@/data/data.json";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import PartnerLogoGridSection from "@/components/sections/Partners/PartnerLogoGridSection";
const sections=data.categories.Realestate.sections;
export default function Partners(){ return <><PageBanner data={sections.PageBanner.variants.RealEstatePartnersPageBanner1}/><section className="bg-surface py-[30px]"><div className="mx-auto w-full max-w-[1320px] px-[24px] max-[768px]:overflow-x-hidden max-[768px]:px-[20px]"><PartnerLogoGridSection data={sections.PartnerGrid.variants.PartnerGrid}/><CtaBanner data={sections.CtaBanner.variants.CtaBanner}/></div></section></>; }
