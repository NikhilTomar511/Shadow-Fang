"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BELT_SYLLABUS } from "@/data/dojo";
import PageHeader3D from "@/components/PageHeader3D";

export default function SyllabusPage() {
  const [openRank, setOpenRank] = useState<string | null>("9th Kyu");

  return (
    <main className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <PageHeader3D
        kanji="昇級・昇段審査"
        bgKanji="黒帯"
        title="Belt Syllabus"
        subtitle="Grading progression from 9th Kyu White Belt to 1st Dan Black Belt. Select any rank to inspect examination requirements."
      />

      <div className="divide-y divide-gold/15 border-b border-gold/15 mt-4 bg-sumi/65 backdrop-blur-md">
        {BELT_SYLLABUS.map((item) => {
          const isOpen = openRank === item.rank;
          return (
            <div key={item.rank} className="overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenRank(isOpen ? null : item.rank)}
                className="group w-full text-left py-7 px-4 flex items-center justify-between gap-6 hover:bg-gradient-to-r hover:from-gold/[0.06] hover:to-transparent transition-all cursor-pointer"
              >
                <div className="flex items-center gap-6">
                  <div
                    className="w-14 h-3.5 shrink-0 border border-gold/40 transition-transform group-hover:scale-110"
                    style={{
                      backgroundColor: item.swatch,
                      boxShadow: isOpen ? `0 0 18px ${item.swatch}` : "none",
                    }}
                  />
                  <span className="font-serif-jp text-2xl text-gold w-20 shrink-0 group-hover:text-crimson-bright transition-colors">
                    {item.kanji}
                  </span>
                  <div>
                    <p className="font-serif-display text-xl md:text-2xl text-washi group-hover:translate-x-2 transition-transform">
                      {item.rank}
                    </p>
                    <p className="text-xs uppercase tracking-[0.2em] text-washi-muted mt-0.5">
                      {item.color} Belt
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6 shrink-0">
                  <span className="hidden sm:inline text-xs uppercase tracking-[0.2em] text-gold/80">
                    {item.time}
                  </span>
                  <span className="text-gold text-2xl w-6 text-center">
                    {isOpen ? "−" : "+"}
                  </span>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8 pt-3 px-4 md:pl-48 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-gold/10 bg-gold/[0.02]">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.25em] text-crimson-bright mb-2">
                          Minimum Training
                        </p>
                        <p className="text-sm text-gold">{item.time}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.25em] text-crimson-bright mb-2">
                          Examination Kata
                        </p>
                        <p className="text-sm text-washi">{item.kata}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.25em] text-crimson-bright mb-2">
                          Curriculum Focus
                        </p>
                        <p className="text-sm text-washi-muted leading-relaxed">
                          {item.focus}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </main>
  );
}