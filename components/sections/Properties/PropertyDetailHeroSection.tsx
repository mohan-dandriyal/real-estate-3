import type { PropertyItem, PropertyDetailHeroData } from "@/type/section";
import PageBanner from "@/components/sections/Breadcrumb/PageBanner";

export default function PropertyDetailHeroSection({
  property,
  data,
}: {
  property: PropertyItem;
  data: PropertyDetailHeroData;
}) {
  return (
    <PageBanner
      data={{
        title: property.title,
        breadcrumbLabel: data.breadcrumbLabel,
        backgroundImage: property.image,
        backgroundImageAlt: "",
        breadcrumbs: [
          { label: data.homeLabel, url: data.homeUrl },
          { label: data.propertyDetailLabel },
        ],
      }}
    />
  );
}
