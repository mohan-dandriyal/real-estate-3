"use client";

import { inView, motion, useScroll } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

const revealTargets = [
  "h2",
  "h3",
  "article",
  "form",
  ".cta-banner",
  ".partner-logo-box",
  '[class$="-card"]',
  '[class*="-card "]',
].join(", ");

export default function PageMotion({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const content = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const root = content.current;
    if (!root || pathname === "/") return;

    const firstHeading = root.querySelector("h1") ?? root.querySelector("h2");
    firstHeading?.setAttribute("data-page-enter", "");

    const targets = Array.from(
      root.querySelectorAll<HTMLElement>(revealTargets),
    ).filter(
      (element) =>
        element !== firstHeading &&
        !element.closest("[data-motion-reveal]") &&
        !element.parentElement?.closest(revealTargets),
    );
    const stop = inView(
      targets,
      (element) => {
        element.setAttribute("data-scroll-enter", "");
      },
      { amount: "some", margin: "0px 0px -32px 0px" },
    );

    return () => {
      stop();
      firstHeading?.removeAttribute("data-page-enter");
      targets.forEach((element) =>
        element.removeAttribute("data-scroll-enter"),
      );
    };
  }, [pathname]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[110] h-[2px] origin-left bg-accent motion-reduce:hidden"
        style={{ scaleX: scrollYProgress }}
      />
      <div
        ref={content}
        className={pathname === "/" ? "flex-1" : "site-interior flex-1"}
      >
        {children}
      </div>
    </>
  );
}
