import type { PropertyItem } from "@/type/section";
import { Photo, Reveal } from "../Home/HomeMotion";
import { imageZoom, shell } from "../Home/HomeStyles";

export default function PropertyDetailGallerySection({ property }: { property: PropertyItem }) {
  const gallery = (property.gallery || []).slice(0, 4);

  return (
    <section className="border-b border-border bg-bg-light py-8 lg:py-12" aria-label={property.title}>
      <div className={`${shell} grid gap-3 md:grid-cols-[1.45fr_1fr]`}>
        <Reveal className="group relative aspect-[1.8] overflow-hidden rounded-lg bg-bg-alt md:aspect-auto md:min-h-[390px]">
          <Photo src={property.image} alt={property.title} sizes="(max-width: 767px) 95vw, 55vw" className={imageZoom} />
        </Reveal>
        <div className="grid grid-cols-2 gap-3">
          {gallery.map((image, index) => (
            <Reveal key={`${image}-${index}`} delay={index * .05} className="group relative aspect-[1.4] overflow-hidden rounded-md bg-bg-alt">
              <Photo src={image} alt={`Gallery ${index + 1}`} sizes="(max-width: 767px) 46vw, 22vw" className={imageZoom} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

