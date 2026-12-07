import type { SitemapHeaderData } from '@/type/section';
export default function SitemapHeaderSection({ data }: { data: SitemapHeaderData }) {
  return (
    <div className="sitemap-header-container [text-align:center] [margin-bottom:32px]">
      <div className="sitemap-header-tagline [color:var(--color-accent)] [font-weight:600] [letter-spacing:0.1em] [margin-bottom:16px] [text-transform:uppercase]">{data.tagline}</div>
      <h2 className="sitemap-header-title [margin-bottom:16px]">{data.title}</h2>
      <p className="sitemap-header-desc [color:var(--color-text-light)] [max-width:600px] [margin:0_auto] [line-height:1.6]">{data.description}</p>
    </div>
  );
}
