import data from "@/data/data.json";
import HomeHero from "@/components/sections/Home/HomeHero";
import HowItWorksSection from "@/components/sections/Home/HowItWorksSection";
import LatestBlogsSection from "@/components/sections/Home/LatestBlogsSection";
import LatestProjectsSection from "@/components/sections/Home/LatestProjectsSection";
import OurServicesSection from "@/components/sections/Home/OurServicesSection";
import TestimonialsSection from "@/components/sections/Home/TestimonialsSection";
import WeAreSection from "@/components/sections/Home/WeAreSection";

const sections = data.categories.Realestate.sections;

export default function Home() {
  const hero = sections.Banner.variants.RealEstateBanner1;
  const weAre = sections.Features.variants.RealEstateFeatures1;
  const stats = sections.CompanyStatistics.variants.RealEstateStats1;
  const howItWorks = sections.Highlight.variants.RealEstateHighlight1;
  const projects = sections.LatestProjects.variants.RealEstateLatestProject1;
  const testimonials = sections.Testimonial.variants.RealEstateTestimonial1;
  const blogs = sections.Blog.variants.RealEstateBlog1;
  const services = sections.ServiceListing.variants.RealEstateServiceListing1;

  return (
    <main>
      <HomeHero data={hero} />
      <WeAreSection data={{ weAre, stats }} />
      <OurServicesSection data={services} />
      <HowItWorksSection data={howItWorks} />
      <LatestProjectsSection data={projects} />
      <TestimonialsSection data={testimonials} />
      <LatestBlogsSection data={blogs} />
    </main>
  );
}
