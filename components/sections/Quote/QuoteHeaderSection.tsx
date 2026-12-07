import type { QuoteHeaderData } from '@/type/section';
export default function QuoteHeaderSection({ data }: { data: QuoteHeaderData }) {
  return (
    <div className="mb-[32px] text-center">
      <div className="mb-[16px] flex items-center justify-center gap-[8px] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent)]"><span className="opacity-50" />{data.tagline}</div>
      <h2 className="mb-[16px]">{data.title}</h2>
      <div className="mx-auto mb-[32px] flex items-center justify-center gap-[6px]"><div className="h-[5px] w-[45px] rounded-[10px] bg-[var(--color-accent)]"/><div className="h-[8px] w-[8px] rounded-full bg-[var(--color-accent)]"/></div>
      <p className="mx-auto max-w-[500px] text-[var(--color-text-light)]">{data.description}</p>
    </div>
  );
}
