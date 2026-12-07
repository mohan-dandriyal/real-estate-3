import { notFound } from "next/navigation";
import data from "@/data/data.json";
import BlogDetailSection from "@/components/sections/Blog/BlogDetailSection";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import RecentPostsSidebarWidget from "@/components/sections/Blog/RecentPostsSidebarWidget";
import Sidebar from "@/components/sections/Sidebar/Sidebar";

const sections = data.categories.Realestate.sections;

export default async function BlogDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const blogs = sections.BlogListing.variants.RealEstateBlogListing1.blogs;
  const blogCategories = sections.BlogCategories.variants.BlogCategories.categories;
  const blog = blogs.find((item) => item.id === id);
  if (!blog) notFound();
  return <>
    <PageBanner data={sections.PageBanner.variants.RealEstateBlogDetailPageBanner1} />
    <section className="[padding:30px_0] [background-color:var(--color-surface)]">
      <div className="section-container flex-responsive [width:100%] [max-width:1320px] [margin:0_auto] [padding:0_24px] max-[768px]:[padding:0_20px] [display:flex] max-[768px]:[flex-direction:column] max-[768px]:[align-items:stretch] max-[768px]:[gap:24px] [gap:40px] [align-items:flex-start]">
        <BlogDetailSection blog={blog} data={sections.BlogDetail.variants.RealEstateBlogDetail1} />
        <div className="w-full-mobile max-[768px]:[width:100%] max-[768px]:[max-width:100%] max-[768px]:[flex:1_1_100%] [flex:0_0_350px] [position:sticky] [top:120px]">
          <Sidebar data={{ blogs, blogCategories }} settings={sections.SidebarSettings.variants.BlogSidebarSettings} />
          <RecentPostsSidebarWidget blogs={blogs} data={sections.RecentPostsSettings.variants.RecentPostsSidebarWidget} />
        </div>
      </div>
    </section>
  </>;
}
