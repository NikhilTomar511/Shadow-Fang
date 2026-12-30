"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { INITIAL_STUDENTS, StudentRecord, calculateAge } from "@/data/dojo";
import PageHeader3D from "@/components/PageHeader3D";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function RosterPage() {
  const [query, setQuery] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null);
  const [calendarDate, setCalendarDate] = useState(() => new Date(2026, 11, 1));

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedStudent(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = INITIAL_STUDENTS.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.belt.toLowerCase().includes(query.toLowerCase())
  );

  const year = calendarDate.getFullYear();
  const month = calendarDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const changeMonth = (delta: number) => {
    setCalendarDate(new Date(year, month + delta, 1));
  };

  return (
    <main className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <PageHeader3D
        kanji="門下生名簿"
        bgKanji="名簿"
        title="Active Roster"
        subtitle="Select any practitioner to inspect their monthly attendance record."
        rightSlot={
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name or belt..."
            className="w-full lg:w-72 bg-sumi/60 backdrop-blur-md border-b border-gold/40 focus:border-crimson px-3 py-3 text-sm text-washi placeholder:text-washi-muted/60 focus:outline-none transition-colors"
          />
        }
      />

      <div className="divide-y divide-gold/15 border-b border-gold/20 bg-sumi/65 backdrop-blur-md mt-4">
        {filtered.length === 0 ? (
          <p className="py-16 text-center text-sm text-washi-muted">
            No students match your search.
          </p>
        ) : (
          filtered.map((student, idx) => (
            <motion.button
              key={student.id}
              type="button"
              initial={{ x: -16 }}
              whileInView={{ x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
              onClick={() => {
                setSelectedStudent(student);
                setCalendarDate(new Date(2026, 11, 1));
              }}
              className="group w-full text-left grid grid-cols-12 items-center gap-4 py-6 px-4 hover:bg-gradient-to-r hover:from-crimson/10 hover:via-gold/[0.04] hover:to-transparent transition-all cursor-pointer"
            >
              <span className="col-span-2 sm:col-span-1 text-xs tracking-[0.2em] text-washi-muted">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="col-span-6 sm:col-span-5 font-serif-display text-lg md:text-xl text-washi group-hover:translate-x-2 transition-transform">
                {student.name}
              </span>
              <span className="col-span-4 sm:col-span-3 text-xs uppercase tracking-[0.2em] text-gold">
                {student.belt} Belt
              </span>
              <span className="hidden sm:block sm:col-span-2 text-xs text-washi-muted">
                Age {calculateAge(student.dob)}
              </span>
              <span className="hidden sm:flex sm:col-span-1 justify-end text-gold/60 group-hover:text-gold group-hover:translate-x-1 transition-all">
                →
              </span>
            </motion.button>
          ))
        )}
      </div>

      <AnimatePresence>
        {selectedStudent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedStudent(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 18 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-sumi border border-gold/35 p-6 md:p-8 relative shadow-[0_35px_90px_rgba(0,0,0,0.95)]"
            >
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                className="absolute top-4 right-5 text-washi-muted hover:text-washi text-2xl cursor-pointer"
              >
                ×
              </button>

              <p className="font-serif-jp text-crimson-bright text-xs tracking-[0.4em] mb-1">
                出席記録
              </p>
              <h2 className="font-serif-display text-2xl md:text-3xl text-washi">
                {selectedStudent.name}
              </h2>
              <p className="text-xs uppercase tracking-[0.22em] text-gold mt-1">
                {selectedStudent.belt} Belt · Age {calculateAge(selectedStudent.dob)}
              </p>

              <div className="flex items-center justify-between mt-8 mb-4 pb-3 border-b border-gold/15">
                <button
                  type="button"
                  onClick={() => changeMonth(-1)}
                  className="px-3 py-1 border border-gold/30 text-gold text-xs hover:bg-gold/10 cursor-pointer"
                >
                  ←
                </button>
                <span className="font-serif-display text-sm uppercase tracking-[0.25em] text-washi">
                  {MONTHS[month]} {year}
                </span>
                <button
                  type="button"
                  onClick={() => changeMonth(1)}
                  className="px-3 py-1 border border-gold/30 text-gold text-xs hover:bg-gold/10 cursor-pointer"
                >
                  →
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1.5 text-center mb-2">
                {WEEKDAYS.map((day) => (
                  <span
                    key={day}
                    className="text-[10px] uppercase tracking-widest text-washi-muted py-1"
                  >
                    {day}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1.5 text-center">
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} className="h-9" />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const dayNum = i + 1;
                  const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(
                    dayNum
                  ).padStart(2, "0")}`;
                  const status = selectedStudent.attendance[dateKey];

                  let cellStyle = "border-gold/10 text-washi-muted";
                  if (status === "Present") {
                    cellStyle = "border-emerald-500/60 bg-emerald-500/20 text-emerald-300 font-semibold";
                  } else if (status === "Absent") {
                    cellStyle = "border-crimson/70 bg-crimson/25 text-crimson-bright font-semibold";
                  } else if (status === "Holiday") {
                    cellStyle = "border-gold/60 bg-gold/20 text-gold-bright font-semibold";
                  }

                  return (
                    <div
                      key={dateKey}
                      className={`h-9 flex items-center justify-center text-xs border ${cellStyle}`}
                    >
                      {dayNum}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-5 mt-6 pt-4 border-t border-gold/15 text-[10px] uppercase tracking-[0.2em] text-washi-muted">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-emerald-500/50 border border-emerald-400" />
                  Present
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-crimson/50 border border-crimson-bright" />
                  Absent
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-gold/40 border border-gold" />
                  Holiday
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}