import PageBody from "@/components/common/PageBody";
import data from "@/data/data.json";
import BlogListSection from "@/components/sections/Blog/BlogListSection";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";
import RecentPostsSidebarWidget from "@/components/sections/Blog/RecentPostsSidebarWidget";
import Sidebar from "@/components/sections/Sidebar/Sidebar";

const sections = data.categories.Realestate.sections;

export default async function Blogs({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const blogData = sections.BlogListing.variants.RealEstateBlogListing1;
  const categoryMatches = category
    ? blogData.blogs.filter(
        (blog) => "categoryId" in blog && blog.categoryId === category,
      )
    : blogData.blogs;
  const blogs =
    category && categoryMatches.length > 0 ? categoryMatches : blogData.blogs;
  const blogCategories =
    sections.BlogCategories.variants.BlogCategories.categories;
  const sidebar = sections.SidebarSettings.variants.BlogSidebarSettings;
  const recent = sections.RecentPostsSettings.variants.RecentPostsSidebarWidget;
  return (
    <>
      <PageBanner
        data={sections.PageBanner.variants.RealEstateBlogPageBanner1}
      />
      <PageBody className="grid gap-10">
        <BlogListSection data={{ ...blogData, blogs }} />
        <aside className="grid min-w-0 gap-3 border-t border-border pt-6 md:grid-cols-2">
          <Sidebar data={{ blogs, blogCategories }} settings={sidebar} />
          <RecentPostsSidebarWidget blogs={blogs} data={recent} />
        </aside>
      </PageBody>
    </>
  );
}
