import type { PropertyItem, PropertyDetailSidebarData } from "@/type/section";
import React from "react";
import Link from "next/link";

export default function PropertyDetailSidebarWidget({
  property,
  data,
}: {
  property: PropertyItem;
  data: PropertyDetailSidebarData;
}) {
  return (
    <>
      <div className="prop-sidebar-wrapper [flex:0_0_35%] [position:sticky] [top:100px]">
        <div className="prop-sidebar-inner [background-color:var(--color-bg-alt)] [border-radius:8px] [border:1px_solid_var(--color-border)] [padding:40px]">
          <h3 className="prop-sidebar-title [font-size:1.2rem] [font-weight:600] [margin-bottom:16px]">
            {data.priceLabel}
          </h3>

          <div className="prop-sidebar-price-row [display:flex] [align-items:center] [justify-content:space-between] [margin-bottom:32px]">
            <div className="prop-sidebar-price [font-size:2rem] [font-weight:700] [color:var(--color-text)]">
              {property.price}
            </div>
            <div className="prop-sidebar-badge [background-color:var(--color-accent-soft)] text-accent [padding:6px_12px] [border-radius:4px] [font-size:0.85rem] [font-weight:600]">
              {data.saleBadge}
            </div>
          </div>

          <div className="prop-sidebar-details [display:flex] [flex-direction:column] [gap:16px] [margin-bottom:32px] [font-size:0.9rem]">
            <div className="prop-sidebar-detail-item [display:flex] [justify-content:space-between] [border-bottom:1px_solid_var(--color-border)] [padding-bottom:16px]">
              <span className="prop-sidebar-detail-label [color:var(--color-text-light)]">
                {data.daysLabel}
              </span>
              <span className="prop-sidebar-detail-value [font-weight:600]">
                {property.daysOnMarket}
              </span>
            </div>
            <div className="prop-sidebar-detail-item [display:flex] [justify-content:space-between] [border-bottom:1px_solid_var(--color-border)] [padding-bottom:16px]">
              <span className="prop-sidebar-detail-label [color:var(--color-text-light)]">
                {data.pricePerSqftLabel}
              </span>
              <span className="prop-sidebar-detail-value [font-weight:600]">
                {property.pricePerSqft}
              </span>
            </div>
            <div className="prop-sidebar-detail-item [display:flex] [justify-content:space-between] [border-bottom:1px_solid_var(--color-border)] [padding-bottom:16px]">
              <span className="prop-sidebar-detail-label [color:var(--color-text-light)]">
                {data.monthlyPaymentLabel}
              </span>
              <span className="prop-sidebar-detail-value [font-weight:600]">
                {property.monthlyPayment}
              </span>
            </div>
          </div>

          <div className="prop-btn-container [display:flex] [gap:8px] [margin-bottom:40px] [justify-content:center] max-[768px]:[gap:8px]">
            <Link
              href={data.contactUrl}
              className="btn-rounded prop-detail-btn prop-detail-btn-half [display:inline-flex] [align-items:center] [justify-content:center] [background-color:var(--color-accent)] [color:#fff] [padding:8px_8px_8px_24px] [border-radius:50px] [font-size:1rem] [font-weight:700] [text-transform:none] [text-decoration:none] [border:none] [transition:0.3s_ease] [white-space:nowrap] [&_.icon-circle]:[width:40px] [&_.icon-circle]:[height:40px] [&_.icon-circle]:[background-color:var(--color-surface)] [&_.icon-circle]:[border-radius:50%] [&_.icon-circle]:[display:flex] [&_.icon-circle]:[align-items:center] [&_.icon-circle]:[justify-content:center] [&_.icon-circle]:[margin-left:16px] [&_.icon-circle]:[color:var(--color-accent)] max-[768px]:[font-size:0.7rem] max-[768px]:[padding:4px_4px_4px_10px] max-[768px]:[&_.icon-circle]:[width:24px] max-[768px]:[&_.icon-circle]:[height:24px] max-[768px]:[&_.icon-circle]:[margin-left:6px] max-[768px]:[&_.icon-circle_svg]:[width:12px] max-[768px]:[&_.icon-circle_svg]:[height:12px] [flex:1] [padding-left:12px] [padding-right:6px] max-[768px]:[font-size:12px] max-[768px]:[padding:8px_8px_8px_14px] max-[768px]:[white-space:nowrap]"
            >
              {data.bookText}
              <span className="icon-circle">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </span>
            </Link>
            <Link
              href={data.contactUrl}
              className="btn-rounded prop-detail-btn prop-detail-btn-half [display:inline-flex] [align-items:center] [justify-content:center] [background-color:var(--color-accent)] [color:#fff] [padding:8px_8px_8px_24px] [border-radius:50px] [font-size:1rem] [font-weight:700] [text-transform:none] [text-decoration:none] [border:none] [transition:0.3s_ease] [white-space:nowrap] [&_.icon-circle]:[width:40px] [&_.icon-circle]:[height:40px] [&_.icon-circle]:[background-color:var(--color-surface)] [&_.icon-circle]:[border-radius:50%] [&_.icon-circle]:[display:flex] [&_.icon-circle]:[align-items:center] [&_.icon-circle]:[justify-content:center] [&_.icon-circle]:[margin-left:16px] [&_.icon-circle]:[color:var(--color-accent)] max-[768px]:[font-size:0.7rem] max-[768px]:[padding:4px_4px_4px_10px] max-[768px]:[&_.icon-circle]:[width:24px] max-[768px]:[&_.icon-circle]:[height:24px] max-[768px]:[&_.icon-circle]:[margin-left:6px] max-[768px]:[&_.icon-circle_svg]:[width:12px] max-[768px]:[&_.icon-circle_svg]:[height:12px] [flex:1] [padding-left:12px] [padding-right:6px] max-[768px]:[font-size:12px] max-[768px]:[padding:8px_8px_8px_14px] max-[768px]:[white-space:nowrap]"
            >
              {data.offerText}
              <span className="icon-circle">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </span>
            </Link>
          </div>

          <div className="prop-sidebar-contact [text-align:center]">
            <h4 className="prop-sidebar-contact-title [font-size:1rem] [font-weight:600] [margin-bottom:24px]">
              {data.questionText}
            </h4>
            <Link
              href={data.contactUrl}
              className="btn-rounded prop-detail-btn [display:inline-flex] [align-items:center] [justify-content:center] [background-color:var(--color-accent)] [color:#fff] [padding:8px_8px_8px_24px] [border-radius:50px] [font-size:1rem] [font-weight:700] [text-transform:none] [text-decoration:none] [border:none] [transition:0.3s_ease] [white-space:nowrap] [&_.icon-circle]:[width:40px] [&_.icon-circle]:[height:40px] [&_.icon-circle]:[background-color:var(--color-surface)] [&_.icon-circle]:[border-radius:50%] [&_.icon-circle]:[display:flex] [&_.icon-circle]:[align-items:center] [&_.icon-circle]:[justify-content:center] [&_.icon-circle]:[margin-left:16px] [&_.icon-circle]:[color:var(--color-accent)] max-[768px]:[font-size:0.7rem] max-[768px]:[padding:4px_4px_4px_10px] max-[768px]:[&_.icon-circle]:[width:24px] max-[768px]:[&_.icon-circle]:[height:24px] max-[768px]:[&_.icon-circle]:[margin-left:6px] max-[768px]:[&_.icon-circle_svg]:[width:12px] max-[768px]:[&_.icon-circle_svg]:[height:12px] max-[768px]:[font-size:12px] max-[768px]:[padding:8px_8px_8px_14px] max-[768px]:[white-space:nowrap]"
            >
              {data.contactText}
              <span className="icon-circle">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
