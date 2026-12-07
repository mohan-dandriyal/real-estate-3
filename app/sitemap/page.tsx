import data from "@/data/data.json";
import CtaBanner from "@/components/sections/CTA/CtaBanner";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import SitemapHeaderSection from "@/components/sections/Sitemap/SitemapHeaderSection";
import SitemapListSection from "@/components/sections/Sitemap/SitemapListSection";
const sections=data.categories.Realestate.sections;
export default function Sitemap(){ return <><PageBanner data={sections.PageBanner.variants.RealEstateSitemapPageBanner1}/><section className="bg-[var(--color-bg-alt)] py-[30px]"><div className="mx-auto w-full max-w-[1320px] px-[24px] max-[768px]:overflow-x-hidden max-[768px]:px-[20px]"><SitemapHeaderSection data={sections.SitemapHeader.variants.SitemapHeaderSection}/><SitemapListSection sitemapGroups={sections.SitemapLinks.variants.RealEstateSitemapLinks1.sitemapGroups}/><div className="pt-[80px]"><CtaBanner data={sections.CtaBanner.variants.CtaBanner}/></div></div></section></>; }
