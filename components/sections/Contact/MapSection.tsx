import type { ContactData, MapSettingsData, CtaBannerData } from '@/type/section';
import React from 'react';
import CtaBanner from '@/components/sections/CTA/CtaBanner';

export default function MapSection({ contact, settings, cta }: { contact: ContactData; settings: MapSettingsData; cta: CtaBannerData }) {
  return (
    <>
      
      <div className="section-container map-section-container [width:100%] [max-width:1320px] [margin:0_auto] [padding:0_24px] max-[768px]:[padding:0_16px] max-[768px]:[overflow-x:hidden] max-[768px]:[width:100%] max-[768px]:[padding:0_20px] [margin-top:80px]">
        <div className="map-section-heading [color:var(--color-accent)] [font-weight:600] [font-size:1.5rem] [margin-bottom:16px]">
          {settings.prefix} <span className="map-section-highlight [color:var(--color-accent)]">{settings.title}</span>
        </div>
        <div className="map-section-divider [width:40px] [height:2px] [background-color:var(--color-accent)] [margin-bottom:32px]"></div>
        
        <div className="map-section-iframe-box [width:100%] [height:400px] [background-color:var(--color-bg-alt)] [border-radius:8px] [overflow:hidden] [position:relative] [margin-bottom:24px]">
          <iframe
            className="map-section-iframe [width:100%] [height:100%] [border:none]"
            scrolling="no"
            marginHeight={0}
            marginWidth={0}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(contact.address)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
          ></iframe>
        </div>

        <CtaBanner data={cta} contact={contact} />
      </div>
    </>
  );
}
