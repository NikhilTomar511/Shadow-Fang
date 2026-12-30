"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { INITIAL_MATCHES } from "@/data/dojo";
import PageHeader3D from "@/components/PageHeader3D";

export default function MatchesPage() {
  const [query, setQuery] = useState("");

  const filtered = INITIAL_MATCHES.filter((match) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      match.redFighter.toLowerCase().includes(q) ||
      match.blueFighter.toLowerCase().includes(q) ||
      match.date.toLowerCase().includes(q)
    );
  });

  return (
    <main className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <PageHeader3D
        kanji="組手試合記録"
        bgKanji="試合"
        title="Match Ledger"
        subtitle="Official Aka (Red) vs. Ao (Blue) kumite bout archive."
        rightSlot={
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search fighter or date..."
            className="w-full lg:w-72 bg-sumi/60 backdrop-blur-md border-b border-gold/40 focus:border-crimson px-3 py-3 text-sm text-washi placeholder:text-washi-muted/60 focus:outline-none transition-colors"
          />
        }
      />

      <div className="divide-y divide-gold/15 border-b border-gold/20 bg-sumi/65 backdrop-blur-md mt-4">
        {filtered.length === 0 ? (
          <p className="py-16 text-center text-sm text-washi-muted">
            No matches found.
          </p>
        ) : (
          filtered.map((match, idx) => {
            const redWon = match.redScore > match.blueScore;
            const blueWon = match.blueScore > match.redScore;

            return (
              <motion.div
                key={match.id}
                initial={{ y: 14 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.25) }}
                className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 py-7 px-4 hover:bg-gradient-to-r hover:from-crimson/10 hover:via-transparent hover:to-sky-500/10 transition-all"
              >
                <div className="md:col-span-2 text-xs uppercase tracking-[0.2em] text-washi-muted">
                  {match.date}
                </div>

                <div className="md:col-span-4 flex items-center justify-between md:justify-end gap-4">
                  <span
                    className={`font-serif-display text-lg md:text-xl ${
                      redWon ? "text-washi" : "text-washi-muted"
                    }`}
                  >
                    {match.redFighter}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-crimson-bright px-2 py-0.5 border border-crimson/40">
                    Aka
                  </span>
                </div>

                <div className="md:col-span-2 flex items-center justify-center gap-3 font-serif-display text-2xl">
                  <span className={redWon ? "text-crimson-bright font-bold" : "text-washi-muted"}>
                    {match.redScore}
                  </span>
                  <span className="text-gold/40 text-sm">—</span>
                  <span className={blueWon ? "text-sky-400 font-bold" : "text-washi-muted"}>
                    {match.blueScore}
                  </span>
                </div>

                <div className="md:col-span-4 flex items-center justify-between md:justify-start gap-4">
                  <span className="text-[10px] uppercase tracking-widest text-sky-400 px-2 py-0.5 border border-sky-500/40">
                    Ao
                  </span>
                  <span
                    className={`font-serif-display text-lg md:text-xl ${
                      blueWon ? "text-washi" : "text-washi-muted"
                    }`}
                  >
                    {match.blueFighter}
                  </span>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </main>
  );
}