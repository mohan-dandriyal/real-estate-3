import type { EnquiryIntroData } from '@/type/section';
export default function EnquiryContentSection({ data }: { data: EnquiryIntroData }) {
  return (
    <div className="enquiry-content-wrapper [flex:0_0_450px] [display:flex] [flex-direction:column]">
      <div className="enquiry-content-tagline [color:var(--color-accent)] [font-weight:700] [letter-spacing:0.1em] [margin-bottom:16px] [text-transform:uppercase] [display:flex] [align-items:center] [gap:8px]"><span className="enquiry-content-tagline-icon [color:var(--color-accent)] [opacity:0.5]" />{data.tagline}</div>
      <h2 className="enquiry-content-title [margin-bottom:24px] [font-size:3rem] [line-height:1.2]">{data.titleStart}<br />{data.titleMiddle} <span className="enquiry-content-title-highlight [color:var(--color-accent)]">{data.titleHighlight}</span></h2>
      <p className="enquiry-content-desc [color:var(--color-text-light)] [font-size:1.1rem] [line-height:1.8] [margin-bottom:32px] [max-width:450px]">{data.description1}<br /><br />{data.description2}</p>
      <div className="enquiry-content-img-wrapper [flex:1] [border-radius:8px] [overflow:hidden] [min-height:250px]"><img src={data.image} alt={data.imageAlt} className="enquiry-content-img [width:100%] [height:100%] [object-fit:cover]" /></div>
    </div>
  );
}
