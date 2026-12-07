import data from "@/data/data.json";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import PolicyContentSection from "@/components/sections/Legal/PolicyContentSection";
const sections=data.categories.Realestate.sections;
export default function Page() { const policy=sections.LegalContent.variants.RealEstateDisclaimerContent1; return <><PageBanner data={sections.PageBanner.variants.RealEstateDisclaimerPageBanner1}/><section className="bg-surface py-[30px]"><div className="mx-auto w-full max-w-[1320px] px-[24px] max-[768px]:overflow-x-hidden max-[768px]:px-[20px]"><PolicyContentSection policyData={policy} terms={policy.terms} introText={policy.introText}/><div className="pt-[80px]"><CtaBanner data={sections.CtaBanner.variants.CtaBanner}/></div></div></section></>; }
