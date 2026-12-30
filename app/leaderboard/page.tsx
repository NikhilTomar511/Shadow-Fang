"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { INITIAL_STUDENTS, calculateAge } from "@/data/dojo";
import PageHeader3D from "@/components/PageHeader3D";
import TiltStage from "@/components/TiltStage";

export default function LeaderboardPage() {
  const [query, setQuery] = useState("");

  const ranked = [...INITIAL_STUDENTS].sort((a, b) => {
    if (b.wins !== a.wins) return b.wins - a.wins;
    const rateA = a.matches > 0 ? a.wins / a.matches : 0;
    const rateB = b.matches > 0 ? b.wins / b.matches : 0;
    return rateB - rateA;
  });

  const topThree = [ranked[1], ranked[0], ranked[2]].filter(Boolean);
  const podiumMeta = [
    { place: "02", kanji: "弐", label: "Second", border: "border-washi/35", accent: "text-washi", lift: "md:mt-10" },
    { place: "01", kanji: "壱", label: "Champion", border: "border-gold/70", accent: "text-gold-bright", lift: "md:-mt-4" },
    { place: "03", kanji: "参", label: "Third", border: "border-crimson/60", accent: "text-crimson-bright", lift: "md:mt-14" },
  ];

  const filtered = ranked.filter((s) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      s.name.toLowerCase().includes(q) ||
      s.belt.toLowerCase().includes(q)
    );
  });

  return (
    <main className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <PageHeader3D
        kanji="組手順位表"
        bgKanji="覇者"
        title="Kumite Rankings"
        subtitle="Official dojo standings ranked by kumite victories and win ratio."
        rightSlot={
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search fighter or belt..."
            className="w-full lg:w-72 bg-sumi/60 backdrop-blur-md border-b border-gold/40 focus:border-crimson px-3 py-3 text-sm text-washi placeholder:text-washi-muted/60 focus:outline-none transition-colors"
          />
        }
      />

      {!query.trim() && topThree.length === 3 && (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 py-16 items-start">
          {topThree.map((fighter, idx) => {
            const meta = podiumMeta[idx];
            const winRate =
              fighter.matches > 0
                ? Math.round((fighter.wins / fighter.matches) * 100)
                : 0;
            return (
              <motion.div
                key={fighter.id}
                initial={{ y: 28 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className={meta.lift}
              >
                <TiltStage>
                  <div
                    className={`bg-sumi/80 backdrop-blur-md border ${meta.border} p-8 relative overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.85)]`}
                  >
                    <span className="font-serif-jp text-[9rem] font-black text-gold/[0.05] absolute -right-4 -bottom-6 select-none leading-none">
                      {meta.kanji}
                    </span>

                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-6">
                        <span className={`font-serif-display text-3xl font-bold ${meta.accent}`}>
                          #{meta.place}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.3em] text-washi-muted">
                          {meta.label}
                        </span>
                      </div>

                      <h2 className="font-serif-display text-2xl md:text-3xl text-washi">
                        {fighter.name}
                      </h2>
                      <p className="text-xs uppercase tracking-[0.22em] text-gold mt-1">
                        {fighter.belt} Belt · Age {calculateAge(fighter.dob)}
                      </p>

                      <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-gold/15">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-washi-muted">
                            Wins
                          </p>
                          <p className={`font-serif-display text-2xl mt-1 ${meta.accent}`}>
                            {fighter.wins}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-washi-muted">
                            Bouts
                          </p>
                          <p className="font-serif-display text-2xl text-washi mt-1">
                            {fighter.matches}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-washi-muted">
                            Rate
                          </p>
                          <p className="font-serif-display text-2xl text-gold mt-1">
                            {winRate}%
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </TiltStage>
              </motion.div>
            );
          })}
        </section>
      )}

      <section className="bg-sumi/70 backdrop-blur-md border-t border-b border-gold/20 divide-y divide-gold/15 mt-6">
        {filtered.length === 0 ? (
          <p className="py-16 text-center text-sm text-washi-muted">
            No fighters match your search.
          </p>
        ) : (
          filtered.map((fighter) => {
            const rankNum = ranked.findIndex((r) => r.id === fighter.id) + 1;
            const winRate =
              fighter.matches > 0
                ? Math.round((fighter.wins / fighter.matches) * 100)
                : 0;
            return (
              <div
                key={fighter.id}
                className="group grid grid-cols-12 items-center gap-4 py-6 px-4 hover:bg-gradient-to-r hover:from-crimson/10 hover:to-transparent transition-all"
              >
                <span
                  className={`col-span-2 sm:col-span-1 font-serif-display text-lg ${
                    rankNum === 1
                      ? "text-gold-bright font-bold"
                      : rankNum <= 3
                      ? "text-crimson-bright"
                      : "text-washi-muted"
                  }`}
                >
                  {String(rankNum).padStart(2, "0")}
                </span>
                <div className="col-span-6 sm:col-span-5">
                  <p className="font-serif-display text-lg md:text-xl text-washi group-hover:translate-x-2 transition-transform">
                    {fighter.name}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold/80 mt-0.5">
                    {fighter.belt} Belt · Age {calculateAge(fighter.dob)}
                  </p>
                </div>
                <div className="col-span-2 text-right">
                  <p className="font-serif-display text-lg text-gold">{fighter.wins}W</p>
                  <p className="text-[10px] uppercase tracking-widest text-washi-muted">
                    {fighter.matches} Bouts
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-4 flex items-center justify-end gap-4">
                  <div className="hidden sm:block w-32 h-1.5 bg-gold/15 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-crimson to-gold-bright"
                      style={{ width: `${winRate}%` }}
                    />
                  </div>
                  <span className="text-xs uppercase tracking-widest text-washi w-10 text-right">
                    {winRate}%
                  </span>
                </div>
              </div>
            );
          })
        )}
      </section>
    </main>
  );
}