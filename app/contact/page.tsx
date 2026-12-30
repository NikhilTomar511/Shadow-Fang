"use client";

import { motion } from "framer-motion";
import PageHeader3D from "@/components/PageHeader3D";
import TiltStage from "@/components/TiltStage";

const SCHEDULE_ROWS = [
  { group: "Kids (Little Fangs)", kanji: "少年部", days: "Mon · Wed · Fri", time: "5:00 PM – 6:00 PM" },
  { group: "Teens (Shadow Warriors)", kanji: "青年部", days: "Mon · Wed · Fri", time: "6:15 PM – 7:30 PM" },
  { group: "Adults Traditional", kanji: "一般部", days: "Tue · Thu · Sat", time: "7:00 PM – 8:30 PM" },
  { group: "Black Belt & Sparring", kanji: "黒帯会", days: "Saturday", time: "9:00 AM – 11:00 AM" },
  { group: "Rest & Recovery", kanji: "休館日", days: "Sunday", time: "Closed" },
];

export default function ContactPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <PageHeader3D
        kanji="道場案内・稽古日程"
        bgKanji="道場"
        title="Schedule & Contact"
        subtitle="Visit during regular training hours or reach out directly to arrange your first session."
      />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16">
        <div className="lg:col-span-5 space-y-8">
          <TiltStage>
            <div className="bg-sumi/80 backdrop-blur-md border border-gold/30 p-8 relative overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.85)]">
              <span className="font-serif-jp text-[8rem] font-black text-gold/[0.05] absolute -right-4 -bottom-6 select-none leading-none">
                入門
              </span>
              <p className="text-[11px] uppercase tracking-[0.25em] text-gold mb-3 relative z-10">
                Dojo Location
              </p>
              <p className="font-serif-display text-2xl text-washi leading-relaxed relative z-10">
                123 Dojo Lane, Sample District
                <br />
                City Center — 201013
              </p>
            </div>
          </TiltStage>

          <div className="flex flex-col gap-4">
            <a
              href="tel:+919876543210"
              className="sheen-btn group flex items-center justify-between py-5 px-6 bg-sumi/75 backdrop-blur-md border border-gold/30 hover:border-crimson transition-colors"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-washi-muted">
                  Call Sensei
                </p>
                <p className="font-serif-display text-lg text-washi mt-1">
                  +91 98765 43210
                </p>
              </div>
              <span className="text-gold group-hover:translate-x-1.5 transition-transform">
                →
              </span>
            </a>

            <a
              href="mailto:dojo@shadowfangkarate.com?subject=Dojo%20Inquiry"
              className="sheen-btn group flex items-center justify-between py-5 px-6 bg-sumi/75 backdrop-blur-md border border-gold/30 hover:border-crimson transition-colors"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-washi-muted">
                  Email Dojo
                </p>
                <p className="font-serif-display text-lg text-washi mt-1">
                  dojo@shadowfangkarate.com
                </p>
              </div>
              <span className="text-gold group-hover:translate-x-1.5 transition-transform">
                →
              </span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 bg-sumi/70 backdrop-blur-md border border-gold/20 p-6 md:p-8">
          <p className="text-[11px] uppercase tracking-[0.25em] text-gold mb-6">
            Weekly Training Timetable
          </p>
          <div className="divide-y divide-gold/15 border-t border-b border-gold/15">
            {SCHEDULE_ROWS.map((row, idx) => {
              const isClosed = row.time === "Closed";
              return (
                <motion.div
                  key={row.group}
                  initial={{ x: -16 }}
                  whileInView={{ x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 py-5 px-2 items-center hover:bg-gold/[0.03] transition-colors"
                >
                  <div className="sm:col-span-5 flex items-center gap-4">
                    <span className="font-serif-jp text-lg text-gold w-16 shrink-0">
                      {row.kanji}
                    </span>
                    <span
                      className={`font-serif-display text-base ${
                        isClosed ? "text-crimson-bright" : "text-washi"
                      }`}
                    >
                      {row.group}
                    </span>
                  </div>
                  <span className="sm:col-span-4 text-xs uppercase tracking-[0.18em] text-washi-muted">
                    {row.days}
                  </span>
                  <span
                    className={`sm:col-span-3 sm:text-right text-sm ${
                      isClosed ? "text-crimson-bright" : "text-gold"
                    }`}
                  >
                    {row.time}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}