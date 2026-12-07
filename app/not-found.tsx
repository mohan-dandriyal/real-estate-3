import Link from "next/link";
import data from "@/data/data.json";

const content = data.common.NotFound;

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-[20px] py-[100px] text-center">
      <h1 className="mb-[20px] text-[4rem] font-bold leading-[1.1]">{content.code}</h1>
      <h2 className="mb-[20px] text-[2rem] font-bold">{content.title}</h2>
      <p className="mb-[40px] text-[var(--color-text-light)]">{content.description}</p>
      <Link
        href={content.buttonUrl}
        className="inline-flex items-center justify-center rounded-[4px] bg-[var(--color-accent)] px-[28px] py-[14px] text-[0.95rem] font-medium text-white transition-all duration-300 hover:-translate-y-[2px] hover:bg-[var(--color-accent-hover)]"
      >
        {content.buttonText}
      </Link>
    </section>
  );
}
