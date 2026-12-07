import type { PropertySearchData } from '@/type/section';
export default function PropertySearchSidebarWidget({ data }: { data: PropertySearchData }) {
  return (
    <div className="w-full-mobile prop-search-sidebar max-[768px]:[width:100%] max-[768px]:[max-width:100%] max-[768px]:[flex:1_1_100%] [flex:0_0_300px] [padding:32px] [background-color:var(--color-surface)] [border-radius:8px] [border:1px_solid_var(--color-border)] [box-shadow:0_4px_20px_rgba(0,0,0,0.02)] [position:sticky] [top:120px] [height:fit-content]">
      <div className="prop-search-field [margin-bottom:24px]">
        <label className="prop-search-label [display:block] [font-size:0.85rem] [font-weight:600] [margin-bottom:8px]">{data.searchLabel}</label>
        <div className="prop-search-input-wrap [position:relative]">
          <svg className="prop-search-icon [position:absolute] [left:12px] [top:12px] [color:var(--color-text-light)]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" placeholder={data.searchPlaceholder} className="prop-search-input [width:100%] [padding:10px_10px_10px_36px] [border-radius:4px] [border:1px_solid_var(--color-border)]" />
        </div>
      </div>
      <div className="prop-search-field [margin-bottom:24px]">
        <label className="prop-search-label [display:block] [font-size:0.85rem] [font-weight:600] [margin-bottom:8px]">{data.categoryLabel}</label>
        <select className="prop-search-select [width:100%] [padding:10px] [border-radius:4px] [border:1px_solid_var(--color-border)]">{data.categoryOptions.map((option: string) => <option key={option}>{option}</option>)}</select>
      </div>
      <div className="prop-search-field prop-search-field-last [margin-bottom:32px]">
        <label className="prop-search-label [display:block] [font-size:0.85rem] [font-weight:600] [margin-bottom:8px]">{data.locationLabel}</label>
        <select className="prop-search-select [width:100%] [padding:10px] [border-radius:4px] [border:1px_solid_var(--color-border)]">{data.locationOptions.map((option: string) => <option key={option}>{option}</option>)}</select>
      </div>
      <button className="btn-primary prop-search-btn [display:inline-flex] [align-items:center] [justify-content:center] [background-color:var(--color-accent)] [color:#fff] [border-radius:4px] [font-size:0.95rem] hover:[background-color:var(--color-accent-hover)] [width:100%] [padding:12px] [font-weight:600]">{data.buttonText}</button>
    </div>
  );
}
