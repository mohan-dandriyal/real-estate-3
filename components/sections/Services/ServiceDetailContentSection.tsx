import type { ServiceItem, ServiceDetailSettingsData } from '@/type/section';
import React from 'react';

export default function ServiceDetailContentSection({ service, data }: { service: ServiceItem; data: ServiceDetailSettingsData }) {
  if (!service) return null;

  return (
    <>
      
      <div className="service-detail-wrapper [flex:1]">
        <div className="service-detail-hero [height:500px] [margin-bottom:24px] [overflow:hidden]">
          <img src={service.detailImage} alt={service.title} className="service-detail-hero-img [width:100%] [height:100%] [object-fit:cover]" />
        </div>
        
        <div className="service-detail-text-block [color:var(--color-text-light)] [line-height:1.8] [font-size:1.05rem] [margin-bottom:24px]">
          <p className="service-detail-paragraph [margin-bottom:20px]">
            {service.description1}
          </p>
          <p>
            {service.description2}
          </p>
        </div>

        <div className="flex-responsive process-container service-detail-benefits [display:flex] max-[768px]:[flex-direction:column] max-[768px]:[align-items:stretch] max-[768px]:[gap:24px] max-[768px]:[gap:60px] [gap:40px] [margin-bottom:32px]">
          <div className="service-detail-benefits-img-wrap [flex:1] [height:300px] [overflow:hidden]">
            <img src={service.benefitsImage} alt={service.title} className="service-detail-benefits-img [width:100%] [height:100%] [object-fit:cover]" />
          </div>
          <div className="service-detail-benefits-content [flex:1]">
            <h3 className="service-detail-title [font-size:1.5rem] [margin-bottom:24px]">{data.benefitsTitle}</h3>
            <p className="service-detail-desc [color:var(--color-text-light)] [margin-bottom:24px] [line-height:1.6]">
              {data.benefitsDescription}
            </p>
            <ul className="service-detail-list [list-style:none] [padding:0] [margin:0] [display:flex] [flex-direction:column] [gap:16px]">
              {service.benefits.map((item, i: number) => (
                <li key={i} className="service-detail-list-item [display:flex] [align-items:center] [gap:12px] [color:var(--color-text-light)]">
                  <div className="service-detail-list-icon [color:var(--color-accent)] [width:24px] [height:24px] [border-radius:50%] [border:1px_solid_var(--color-accent)] [display:flex] [align-items:center] [justify-content:center]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <h3 className="service-detail-title [font-size:1.5rem] [margin-bottom:24px] [margin-bottom:32px]" >{data.processTitle}</h3>
          <p className="service-detail-desc [color:var(--color-text-light)] [margin-bottom:24px] [line-height:1.6]">
            {service.processDesc}
          </p>

          <div className="grid-responsive-3 service-process-grid [display:grid] [grid-template-columns:repeat(3,_1fr)] max-[768px]:[grid-template-columns:1fr] [gap:24px] [text-align:center] [margin-bottom:40px]">
            {service.processSteps.map((step, i: number) => (
              <div key={i} className="service-process-step [display:flex] [flex-direction:column] [align-items:center]">
                <div className="service-process-circle [width:220px] [height:220px] [border-radius:50%] [border:2px_dotted_var(--color-accent)] [display:flex] [align-items:center] [justify-content:center] [position:relative] [padding:8px]">
                  {/* Inner solid border containing text */}
                  <div className="service-process-inner-circle [width:100%] [height:100%] [border-radius:50%] [border:1px_solid_var(--color-accent)] [display:flex] [flex-direction:column] [align-items:center] [justify-content:center] [padding:16px]">
                    <h4 className="service-process-step-title [font-size:1.25rem] [margin-bottom:12px] [font-weight:700] [color:#111]">{step.title}</h4>
                    <p className="service-process-step-desc [font-size:0.85rem] [color:var(--color-text-light)] [line-height:1.6] [margin:0]">{step.desc}</p>
                  </div>
                  
                  {/* Overlapping icon circle at top-left */}
                  <div className="service-process-icon-box [position:absolute] [top:-10px] [left:0px] [width:64px] [height:64px] [background-color:var(--color-accent)] [color:#fff] [border-radius:50%] [display:flex] [align-items:center] [justify-content:center] [box-shadow:0_4px_12px_rgba(255,_107,_0,_0.3)]">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={step.iconPath} /></svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <p className="service-detail-desc [color:var(--color-text-light)] [margin-bottom:24px] [line-height:1.6] [margin-bottom:0]" >
            {data.closingText}
          </p>
        </div>
      </div>
    </>
  );
}
