import type { ContactData } from '@/type/section';
import React from 'react';

export default function ContactInfoSection({ contact }: { contact: ContactData }) {
  return (
    <>
      
      <div className="w-full-mobile contact-info-wrapper max-[768px]:[width:100%] max-[768px]:[max-width:100%] max-[768px]:[flex:1_1_100%] [flex:0_0_400px]">
        <div className="contact-info-heading [color:var(--color-accent)] [font-weight:600] [letter-spacing:0.1em] [margin-bottom:16px] [text-transform:uppercase]">
          {contact.ui.headingStart} <span className="contact-info-highlight [color:var(--color-accent)]">{contact.ui.headingHighlight}</span>
        </div>
        <div className="contact-info-divider [width:40px] [height:2px] [background-color:var(--color-accent)] [margin-bottom:24px]"></div>
        <p className="contact-info-intro [color:var(--color-text-light)] [font-size:1.05rem] [line-height:1.8] [margin-bottom:24px]">
          {contact.introText}
        </p>
        
        <div className="contact-info-list [display:flex] [flex-direction:column] [gap:32px]">
          <div className="contact-info-item [display:flex] [gap:20px]">
            <div className="contact-info-icon-box [width:56px] [height:56px] [border-radius:50%] [background-color:rgba(var(--accent-rgb),0.1)] [color:var(--color-accent)] [display:flex] [align-items:center] [justify-content:center] [flex-shrink:0]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            </div>
            <div>
              <h3 className="contact-info-item-title [font-size:1.2rem] [margin-bottom:8px]">{contact.ui.callLabel}</h3>
              <div className="contact-info-item-text [color:var(--color-text-light)] [line-height:1.6]">
                {contact.phone1}<br/>
                {contact.phone2}
              </div>
            </div>
          </div>

          <div className="contact-info-item [display:flex] [gap:20px]">
            <div className="contact-info-icon-box [width:56px] [height:56px] [border-radius:50%] [background-color:rgba(var(--accent-rgb),0.1)] [color:var(--color-accent)] [display:flex] [align-items:center] [justify-content:center] [flex-shrink:0]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            </div>
            <div>
              <h3 className="contact-info-item-title [font-size:1.2rem] [margin-bottom:8px]">{contact.ui.emailLabel}</h3>
              <div className="contact-info-item-text [color:var(--color-text-light)] [line-height:1.6]">
                {contact.email1}<br/>
                {contact.email2}
              </div>
            </div>
          </div>

          <div className="contact-info-item [display:flex] [gap:20px]">
            <div className="contact-info-icon-box [width:56px] [height:56px] [border-radius:50%] [background-color:rgba(var(--accent-rgb),0.1)] [color:var(--color-accent)] [display:flex] [align-items:center] [justify-content:center] [flex-shrink:0]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            </div>
            <div>
              <h3 className="contact-info-item-title [font-size:1.2rem] [margin-bottom:8px]">{contact.ui.visitLabel}</h3>
              <div className="contact-info-item-text [color:var(--color-text-light)] [line-height:1.6]">
                {contact.address}
              </div>
            </div>
          </div>

          <div className="contact-info-item [display:flex] [gap:20px]">
            <div className="contact-info-icon-box [width:56px] [height:56px] [border-radius:50%] [background-color:rgba(var(--accent-rgb),0.1)] [color:var(--color-accent)] [display:flex] [align-items:center] [justify-content:center] [flex-shrink:0]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            </div>
            <div>
              <h3 className="contact-info-item-title [font-size:1.2rem] [margin-bottom:8px]">{contact.ui.hoursLabel}</h3>
              <div className="contact-info-item-text contact-info-hours [color:var(--color-text-light)] [line-height:1.6] [white-space:pre-line]">
                {contact.hours}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
