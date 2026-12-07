"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function Reveal({ children, className, delay = 0, image = false }: { children: ReactNode; className?: string; delay?: number; image?: boolean }) {
  const reduceMotion = useReducedMotion();

  const reveal = image
    ? { clipPath: ["inset(0 0 8% 0)", "inset(0 0 0% 0)"], opacity: [0.76, 1], y: [10, 0] }
    : { opacity: [0.72, 1], y: [18, 0] };

  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={reduceMotion ? undefined : reveal}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: image ? 0.85 : 0.68, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Photo({ src, alt, sizes, className = "" }: { src: string; alt: string; sizes: string; className?: string }) {
  return <Image src={src} alt={alt} fill sizes={sizes} unoptimized={/^https?:/.test(src)} className={`object-cover ${className}`} />;
}


