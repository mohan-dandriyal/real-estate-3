import type { PropertyItem } from '@/type/section';
import React from 'react';

export default function PropertyDetailGallerySection({ property }: { property: PropertyItem }) {
  return (
    <>
      
      <section className="prop-gallery-section [width:100%] [max-width:1400px] [margin:0_auto] [padding:20px]">
        <div className="prop-gallery-container [display:flex] [gap:10px] [height:600px]">
          {/* Left Large Image */}
          <div className="prop-gallery-main [flex:1.5] [height:100%] [overflow:hidden]">
            <img src={property.image} alt={property.title} className="prop-gallery-main-img [width:100%] [height:100%] [object-fit:cover]" />
          </div>
          
          {/* Right side 2x2 grid */}
          <div className="grid-responsive-2 w-full-mobile prop-gallery-grid [display:grid] [grid-template-columns:repeat(2,_1fr)] max-[768px]:[grid-template-columns:1fr] max-[768px]:[width:100%] max-[768px]:[max-width:100%] max-[768px]:[flex:1_1_100%] [flex:1] [gap:10px] [height:100%]">
            {(property.gallery || []).slice(0,4).map((imgUrl: string, idx: number) => (
              <div key={idx} className="prop-gallery-grid-item [overflow:hidden] [height:100%]">
                <img src={imgUrl} alt={`Gallery ${idx+1}`} className="prop-gallery-grid-img [width:100%] [height:100%] [object-fit:cover]" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
