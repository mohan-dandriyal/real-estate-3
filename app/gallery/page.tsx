import data from "@/data/data.json";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import GalleryGridSection from "@/components/sections/Gallery/GalleryGridSection";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
const sections=data.categories.Realestate.sections;
export default function Gallery(){ return <><PageBanner data={sections.PageBanner.variants.RealEstateGalleryPageBanner1}/><GalleryGridSection data={sections.GalleryCollection.variants.RealEstateGalleryCollection1}/><section className="bg-surface py-[30px]"><div className="mx-auto w-full max-w-[1320px] px-[24px] max-[768px]:overflow-x-hidden max-[768px]:px-[20px]"><CtaBanner data={sections.CtaBanner.variants.CtaBanner}/></div></section></>; }
