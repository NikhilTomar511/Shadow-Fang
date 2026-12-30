"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { KIHON_CATEGORIES, KIHON_TECHNIQUES } from "@/data/curriculum";
import PageHeader3D from "@/components/PageHeader3D";

export default function KihonPage() {
  const [activeCategory, setActiveCategory] = useState<string>("dachi");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const filtered = KIHON_TECHNIQUES.filter((item) => {
    if (item.category !== activeCategory) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.meaning.toLowerCase().includes(q) ||
      item.kanji.includes(q)
    );
  });

  return (
    <main className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <PageHeader3D
        kanji="基本体系"
        bgKanji="基本"
        title="Kihon Fundamentals"
        subtitle="Select a pillar to inspect weight distribution, biomechanics, and tactical focus across all 59 techniques."
        rightSlot={
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search technique or kanji..."
            className="w-full lg:w-72 bg-sumi/60 backdrop-blur-md border-b border-gold/40 focus:border-crimson px-3 py-3 text-sm text-washi placeholder:text-washi-muted/60 focus:outline-none transition-colors"
          />
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-gold/20 bg-sumi/70 backdrop-blur-md">
        {KIHON_CATEGORIES.map((cat) => {
          const isActive = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCategory(cat.id);
                setOpenId(null);
              }}
              className={`py-7 px-5 text-left border-b-2 transition-all cursor-pointer ${
                isActive
                  ? "border-crimson bg-gradient-to-t from-crimson/15 to-transparent"
                  : "border-transparent hover:bg-gold/[0.03]"
              }`}
            >
              <span className="font-serif-jp text-2xl text-gold block">{cat.kanji}</span>
              <span className="font-serif-display text-base text-washi mt-1 block">
                {cat.title}
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-washi-muted block mt-0.5">
                {cat.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-gold/15 border-b border-gold/20 bg-sumi/65 backdrop-blur-md">
        {filtered.length === 0 ? (
          <p className="py-16 text-center text-sm text-washi-muted">
            No techniques match your search.
          </p>
        ) : (
          filtered.map((tech) => {
            const isOpen = openId === tech.id;
            return (
              <div key={tech.id} className="overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : tech.id)}
                  className="group w-full text-left py-7 px-4 flex items-center justify-between gap-6 hover:bg-gradient-to-r hover:from-gold/[0.06] hover:to-transparent transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-6">
                    <span className="font-serif-jp text-2xl md:text-3xl text-gold w-24 shrink-0 group-hover:text-crimson-bright transition-colors">
                      {tech.kanji}
                    </span>
                    <div>
                      <p className="font-serif-display text-xl md:text-2xl text-washi group-hover:translate-x-2 transition-transform">
                        {tech.name}
                      </p>
                      <p className="text-xs uppercase tracking-[0.2em] text-washi-muted mt-1">
                        {tech.meaning}
                      </p>
                    </div>
                  </div>
                  <span className="text-gold text-2xl shrink-0 w-6 text-center">
                    {isOpen ? "−" : "+"}
                  </span>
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
                      <div className="pb-8 pt-3 px-4 md:pl-36 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-gold/10 bg-gold/[0.02]">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.25em] text-crimson-bright mb-2">
                            Distribution / Level
                          </p>
                          <p className="text-sm text-gold">{tech.distribution}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.25em] text-crimson-bright mb-2">
                            Mechanics
                          </p>
                          <p className="text-sm text-washi-muted leading-relaxed">
                            {tech.mechanics}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.25em] text-crimson-bright mb-2">
                            Tactical Focus
                          </p>
                          <p className="text-sm text-washi-muted leading-relaxed">
                            {tech.focus}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </div>
    </main>
  );
}