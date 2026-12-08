"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className,
  delay = 0,
  image = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  image?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const reveal = image
    ? {
        clipPath: ["inset(0 0 12% 12%)", "inset(0 0 0 0)"],
        opacity: [0.6, 1],
        scale: [0.985, 1],
      }
    : { opacity: [0.46, 1], y: [32, 0] };

  return (
    <motion.div
      data-motion-reveal=""
      className={className}
      initial={false}
      whileInView={reduceMotion ? undefined : reveal}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: image ? 1.08 : 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function Photo({
  src,
  alt,
  sizes,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized={/^https?:/.test(src)}
      className={`object-cover ${className}`}
    />
  );
}
