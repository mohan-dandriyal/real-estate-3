import type { BrochureIntroData } from '@/type/section';
export default function BrochureIntroSection({ data }: { data: BrochureIntroData }) {
  return (
    <section className="brochure-intro-section [padding:30px_0] [background-color:var(--color-surface)] [overflow:hidden]">
      <div className="section-container flex-responsive brochure-intro-container [width:100%] [max-width:1320px] [margin:0_auto] [padding:0_24px] max-[768px]:[padding:0_20px] [display:flex] max-[768px]:[flex-direction:column] max-[768px]:[gap:24px] [align-items:center] [gap:32px]">
        <div className="brochure-intro-text [flex:1]">
          <div className="brochure-intro-tagline [color:var(--color-accent)] [font-weight:600] [letter-spacing:0.1em] [margin-bottom:16px] [text-transform:uppercase]">{data.tagline}</div>
          <h2 className="brochure-intro-title [margin-bottom:24px]">{data.titleStart}<br />{data.titleEnd}</h2>
          <div className="heading-decorator [display:flex] [align-items:center] [gap:6px] [margin-bottom:32px]"><div className="decorator-line [width:45px] [height:5px] [background-color:var(--color-accent)] [border-radius:10px]"/><div className="decorator-dot [width:8px] [height:8px] [background-color:var(--color-accent)] [border-radius:50%]"/></div>
          <p className="brochure-intro-desc [color:var(--color-text-light)] [font-size:1.05rem] [line-height:1.8] [max-width:500px]">{data.description}</p>
        </div>
        <div className="brochure-intro-img-col [flex:1] [position:relative] [display:flex] [justify-content:center]">
          <div className="brochure-intro-bg-circle [position:absolute] [top:50%] [left:50%] [transform:translate(-50%,_-50%)] [width:100%] [aspect-ratio:1_/_1] [background-color:rgba(var(--accent-rgb),0.05)] [border-radius:50%] [z-index:0]"/>
          <img src={data.image} alt={data.imageAlt} className="brochure-intro-img [width:80%] [position:relative] [z-index:1] [border-radius:8px] [box-shadow:0_20px_40px_rgba(0,0,0,0.1)]" />
        </div>
      </div>
    </section>
  );
}
