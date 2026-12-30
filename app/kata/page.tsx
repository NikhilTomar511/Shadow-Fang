"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { KATA_LIST } from "@/data/curriculum";
import PageHeader3D from "@/components/PageHeader3D";

const FILTERS = [
  { id: "all", label: "All (27)" },
  { id: "kihon", label: "Kihon" },
  { id: "heian", label: "Heian (5)" },
  { id: "tekki", label: "Tekki (3)" },
  { id: "sentei", label: "Sentei (4)" },
  { id: "advanced", label: "Advanced (14)" },
];

export default function KataPage() {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const filtered = KATA_LIST.filter((kata) => {
    if (filter !== "all" && kata.category !== filter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      kata.name.toLowerCase().includes(q) ||
      kata.meaning.toLowerCase().includes(q) ||
      kata.kanji.includes(q)
    );
  });

  return (
    <main className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <PageHeader3D
        kanji="松濤館型目録"
        bgKanji="型"
        title="Kata Compendium"
        subtitle="The complete library of 27 classical Shotokan forms. Select any kata to expand its breakdown."
        rightSlot={
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search kata or meaning..."
            className="w-full lg:w-72 bg-sumi/60 backdrop-blur-md border-b border-gold/40 focus:border-crimson px-3 py-3 text-sm text-washi placeholder:text-washi-muted/60 focus:outline-none transition-colors"
          />
        }
      />

      <div className="flex flex-wrap gap-6 py-6 px-4 border-b border-gold/20 bg-sumi/70 backdrop-blur-md">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setFilter(item.id);
              setOpenId(null);
            }}
            className={`pb-1.5 text-xs uppercase tracking-[0.2em] border-b-2 transition-colors cursor-pointer ${
              filter === item.id
                ? "border-crimson text-gold"
                : "border-transparent text-washi-muted hover:text-washi"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="divide-y divide-gold/15 border-b border-gold/20 bg-sumi/65 backdrop-blur-md">
        {filtered.length === 0 ? (
          <p className="py-16 text-center text-sm text-washi-muted">
            No kata match your search.
          </p>
        ) : (
          filtered.map((kata) => {
            const isOpen = openId === kata.id;
            return (
              <div key={kata.id} className="overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : kata.id)}
                  className="group w-full text-left py-7 px-4 flex items-center justify-between gap-6 hover:bg-gradient-to-r hover:from-gold/[0.06] hover:to-transparent transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-6 min-w-0">
                    <span className="font-serif-jp text-2xl text-gold w-28 shrink-0 group-hover:text-crimson-bright transition-colors">
                      {kata.kanji}
                    </span>
                    <div className="min-w-0">
                      <p className="font-serif-display text-xl md:text-2xl text-washi truncate group-hover:translate-x-2 transition-transform">
                        {kata.name}
                      </p>
                      <p className="text-xs uppercase tracking-[0.18em] text-washi-muted mt-1">
                        {kata.meaning}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 shrink-0">
                    <span className="hidden sm:inline px-3 py-1 border border-gold/25 text-[11px] uppercase tracking-[0.2em] text-gold/90">
                      {kata.moves} Moves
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
                      <div className="pb-8 pt-3 px-4 md:pl-40 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-gold/10 bg-gold/[0.02]">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.25em] text-crimson-bright mb-2">
                            Total Movements
                          </p>
                          <p className="text-sm text-gold">{kata.moves} Steps</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.25em] text-crimson-bright mb-2">
                            Kiai Timing
                          </p>
                          <p className="text-sm text-washi">{kata.kiai}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.25em] text-crimson-bright mb-2">
                            Technical Focus
                          </p>
                          <p className="text-sm text-washi-muted leading-relaxed">
                            {kata.focus}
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