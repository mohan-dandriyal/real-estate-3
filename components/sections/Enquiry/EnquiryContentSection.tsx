import type { EnquiryIntroData } from '@/type/section';
export default function EnquiryContentSection({ data }: { data: EnquiryIntroData }) {
  return (
    <div className="enquiry-content-wrapper min-w-0 overflow-hidden border border-border bg-bg-alt p-6 text-text sm:p-8 lg:p-10">
      <div className="enquiry-content-tagline mb-4 text-xs font-bold uppercase tracking-widest text-[var(--color-accent)]"><span className="enquiry-content-tagline-icon [color:var(--color-accent)] [opacity:0.5]" />{data.tagline}</div>
      <h2 className="enquiry-content-title [margin-bottom:24px] [font-size:3rem] [line-height:1.2]">{data.titleStart}<br />{data.titleMiddle} <span className="enquiry-content-title-highlight text-[var(--color-accent)]">{data.titleHighlight}</span></h2>
      <p className="enquiry-content-desc my-5 max-w-prose text-sm leading-relaxed text-text-light">{data.description1}<br /><br />{data.description2}</p>
      <div className="enquiry-content-img-wrapper aspect-[1.45] overflow-hidden rounded-md bg-stone-700"><img src={data.image} alt={data.imageAlt} className="enquiry-content-img [width:100%] [height:100%] [object-fit:cover]" /></div>
    </div>
  );
}
