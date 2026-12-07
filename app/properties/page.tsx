import data from "@/data/data.json";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import PropertyListSection from "@/components/sections/Properties/PropertyListSection";
import PropertySearchSidebarWidget from "@/components/sections/Properties/PropertySearchSidebarWidget";
const sections=data.categories.Realestate.sections;
export default function Properties(){ return <><PageBanner data={sections.PageBanner.variants.RealEstatePropertiesPageBanner1}/><section className="bg-surface py-[30px]"><div className="mx-auto flex w-full max-w-[1320px] items-start gap-[40px] px-[24px] max-[768px]:flex-col max-[768px]:items-stretch max-[768px]:gap-[24px] max-[768px]:overflow-x-hidden max-[768px]:px-[20px]"><PropertySearchSidebarWidget data={sections.PropertySearch.variants.PropertySearchSidebarWidget}/><PropertyListSection data={sections.PropertyCatalog.variants.RealEstatePropertyCatalog1}/></div></section></>; }
