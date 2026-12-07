import data from "@/data/data.json";
import BlogListSection from "@/components/sections/Blog/BlogListSection";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import RecentPostsSidebarWidget from "@/components/sections/Blog/RecentPostsSidebarWidget";
import Sidebar from "@/components/sections/Sidebar/Sidebar";

const sections = data.categories.Realestate.sections;

export default async function Blogs({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const blogData = sections.BlogListing.variants.RealEstateBlogListing1;
  const categoryMatches = category ? blogData.blogs.filter((blog) => 'categoryId' in blog && blog.categoryId === category) : blogData.blogs;
  const blogs = category && categoryMatches.length > 0 ? categoryMatches : blogData.blogs;
  const blogCategories = sections.BlogCategories.variants.BlogCategories.categories;
  const sidebar = sections.SidebarSettings.variants.BlogSidebarSettings;
  const recent = sections.RecentPostsSettings.variants.RecentPostsSidebarWidget;
  return <>
    <PageBanner data={sections.PageBanner.variants.RealEstateBlogPageBanner1} />
    <section className="[padding:30px_0] [background-color:var(--color-surface)]">
      <div className="section-container flex-responsive [width:100%] [max-width:1320px] [margin:0_auto] [padding:0_24px] max-[768px]:[padding:0_20px] [display:flex] max-[768px]:[flex-direction:column] max-[768px]:[align-items:stretch] max-[768px]:[gap:24px] [gap:40px] [align-items:flex-start]">
        <BlogListSection data={{ ...blogData, blogs }} />
        <div className="w-full-mobile max-[768px]:[width:100%] max-[768px]:[max-width:100%] max-[768px]:[flex:1_1_100%] [flex:0_0_350px] [position:sticky] [top:120px]">
          <Sidebar data={{ blogs, blogCategories }} settings={sidebar} />
          <RecentPostsSidebarWidget blogs={blogs} data={recent} />
        </div>
      </div>
    </section>
  </>;
}
