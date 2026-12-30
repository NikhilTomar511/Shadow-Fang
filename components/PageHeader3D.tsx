"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface PageHeader3DProps {
  kanji: string;
  bgKanji: string;
  title: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
}

export default function PageHeader3D({
  kanji,
  bgKanji,
  title,
  subtitle,
  rightSlot,
}: PageHeader3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const kanjiY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const kanjiScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 pt-4 border-b border-gold/20"
    >
      <motion.span
        style={{ y: kanjiY, scale: kanjiScale }}
        className="pointer-events-none select-none absolute -top-6 right-0 font-serif-jp text-[9rem] md:text-[13rem] font-black text-gold/[0.05] leading-none"
      >
        {bgKanji}
      </motion.span>

      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-4">
          <span className="h-[1px] w-10 bg-crimson" />
          <p className="font-serif-jp text-crimson-bright text-xs tracking-[0.45em]">
            {kanji}
          </p>
        </div>
        <h1 className="font-serif-display text-4xl sm:text-5xl md:text-6xl text-washi tracking-wide">
          <span className="gold-shimmer">{title}</span>
        </h1>
        {subtitle && (
          <p className="text-sm md:text-base text-washi-muted mt-4 max-w-xl leading-relaxed font-light">
            {subtitle}
          </p>
        )}
      </div>

      {rightSlot && <div className="relative z-10">{rightSlot}</div>}
    </div>
  );
}