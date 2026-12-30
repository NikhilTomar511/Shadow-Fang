"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import PageHeader3D from "@/components/PageHeader3D";
import TiltStage from "@/components/TiltStage";

const PRINCIPLES = [
  {
    kanji: "空手に先手なし",
    romaji: "Karate ni sente nashi",
    meaning: "There is no first strike in karate.",
    detail: "Karate is rooted in restraint, awareness, and defense rather than aggression.",
  },
  {
    kanji: "心技体",
    romaji: "Shin · Gi · Tai",
    meaning: "Mind, Technique, and Body.",
    detail: "Lasting mastery emerges only when mental composure, sharp form, and physical conditioning move as one.",
  },
  {
    kanji: "礼に始まり礼に終わる",
    romaji: "Rei ni hajimari, rei ni owaru",
    meaning: "It begins with respect and ends with respect.",
    detail: "Every bow at the mat honors your instructors, training partners, and your own discipline.",
  },
];

export default function LineagePage() {
  return (
    <main className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <PageHeader3D
        kanji="空手道系譜"
        bgKanji="松濤館"
        title="Lineage & Spirit"
        subtitle="From Shuri, Okinawa to the modern mat—the unbroken standard of Shotokan Karate-Do."
      />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16 border-b border-gold/15 items-center">
        <div className="lg:col-span-5">
          <TiltStage className="aspect-[4/5]">
            <div className="w-full h-full bg-sumi-light/85 backdrop-blur-md border border-gold/35 relative flex flex-col items-center justify-center p-8 overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.9)]">
              <span className="font-serif-jp text-[10rem] text-gold/[0.06] font-black select-none absolute">
                松濤館
              </span>
              <p className="font-serif-jp text-5xl text-gold font-bold relative z-10 tracking-[0.2em]">
                船越義珍
              </p>
              <p className="font-serif-display text-lg text-washi mt-4 relative z-10 tracking-widest">
                Gichin Funakoshi
              </p>
              <p className="text-[11px] uppercase tracking-[0.25em] text-washi-muted mt-2 relative z-10">
                1868 — 1957
              </p>
            </div>
          </TiltStage>
        </div>

        <div className="lg:col-span-7 bg-sumi/70 backdrop-blur-sm p-8 md:p-10 border border-gold/15">
          <p className="font-serif-jp text-gold text-xs tracking-[0.4em] mb-4">
            空手道始祖 · Father of Modern Karate
          </p>
          <h2 className="font-serif-display text-3xl md:text-5xl text-washi leading-tight">
            The Heritage of Shotokan
          </h2>
          <p className="mt-6 text-washi-muted text-base leading-relaxed font-light">
            Born in Shuri, Okinawa, Master Gichin Funakoshi synthesized classical Okinawan
            combat arts into a structured, lifelong discipline and introduced Shotokan
            Karate-Do to mainland Japan in 1922.
          </p>
          <blockquote className="mt-8 pl-6 border-l-2 border-crimson font-serif-display text-xl md:text-2xl text-washi leading-relaxed">
            &ldquo;The ultimate aim of Karate lies not in victory or defeat, but in the
            perfection of the character of its participants.&rdquo;
          </blockquote>
          <p className="mt-6 text-sm text-washi-muted leading-relaxed">
            At Shadow Fang Karate Academy, every stance, kata, and kumite exchange carries
            that standard forward—balancing traditional etiquette with sharp, practical
            training for modern students.
          </p>
        </div>
      </section>

      <section className="py-16 border-b border-gold/15">
        <p className="font-serif-jp text-crimson-bright text-xs tracking-[0.45em] mb-10">
          道場訓 · Core Precepts
        </p>
        <div className="divide-y divide-gold/15 border-t border-gold/15">
          {PRINCIPLES.map((item, idx) => (
            <motion.div
              key={item.romaji}
              initial={{ x: -20 }}
              whileInView={{ x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 py-9 px-4 items-center hover:bg-gradient-to-r hover:from-crimson/10 hover:to-transparent transition-colors"
            >
              <div className="md:col-span-4">
                <p className="font-serif-jp text-2xl text-gold">{item.kanji}</p>
                <p className="text-[11px] uppercase tracking-[0.22em] text-washi-muted mt-1">
                  {item.romaji}
                </p>
              </div>
              <div className="md:col-span-4">
                <p className="font-serif-display text-xl text-washi">{item.meaning}</p>
              </div>
              <div className="md:col-span-4">
                <p className="text-sm text-washi-muted leading-relaxed">{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="pt-14 flex flex-wrap gap-6 items-center justify-between">
        <p className="text-sm text-washi-muted">
          Ready to step onto the mat and begin your own lineage?
        </p>
        <Link
          href="/contact"
          className="sheen-btn px-9 py-4 bg-crimson hover:bg-crimson-bright text-washi text-xs uppercase tracking-[0.25em] font-serif-display shadow-[0_0_35px_rgba(166,43,31,0.45)] transition-colors"
        >
          入門 · View Schedule
        </Link>
      </div>
    </main>
  );
}