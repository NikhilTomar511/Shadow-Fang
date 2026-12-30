"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { DISCIPLINES, INSTRUCTORS } from "@/data/dojo";
import DojoIntro from "@/components/DojoIntro";
import TiltStage from "@/components/TiltStage";

const ARCHIVE_LINKS = [
  { href: "/roster", code: "01", kanji: "名簿", label: "Active Roster" },
  { href: "/matches", code: "02", kanji: "試合", label: "Match Ledger" },
  { href: "/syllabus", code: "03", kanji: "審査", label: "Belt Syllabus" },
  { href: "/lineage", code: "04", kanji: "系譜", label: "Lineage" },
  { href: "/contact", code: "05", kanji: "日程", label: "Schedule" },
  { href: "/admin", code: "06", kanji: "管理", label: "Sensei Desk" },
];

export default function Home() {
  const [activeInstructor, setActiveInstructor] = useState(0);
  const sensei = INSTRUCTORS[activeInstructor];

  const theaterRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: theaterRef,
    offset: ["start start", "end end"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 0.28], [1, 1.45]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0]);
  const heroZRotate = useTransform(scrollYProgress, [0, 0.28], [0, -14]);

  const leftKanjiX = useTransform(scrollYProgress, [0, 0.3], ["0%", "-55%"]);
  const rightKanjiX = useTransform(scrollYProgress, [0, 0.3], ["0%", "55%"]);

  const stage1Opacity = useTransform(scrollYProgress, [0.22, 0.34, 0.48, 0.56], [0, 1, 1, 0]);
  const stage1Scale = useTransform(scrollYProgress, [0.22, 0.34, 0.56], [0.78, 1, 1.18]);
  const stage1RotateX = useTransform(scrollYProgress, [0.22, 0.34, 0.56], [28, 0, -24]);

  const stage2Opacity = useTransform(scrollYProgress, [0.5, 0.62, 0.74, 0.82], [0, 1, 1, 0]);
  const stage2Scale = useTransform(scrollYProgress, [0.5, 0.62, 0.82], [0.78, 1, 1.18]);
  const stage2RotateX = useTransform(scrollYProgress, [0.5, 0.62, 0.82], [28, 0, -24]);

  const stage3Opacity = useTransform(scrollYProgress, [0.76, 0.88, 1], [0, 1, 1]);
  const stage3Scale = useTransform(scrollYProgress, [0.76, 0.88, 1], [0.78, 1, 1.05]);
  const stage3RotateX = useTransform(scrollYProgress, [0.76, 0.88, 1], [28, 0, 0]);

  const progressHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const stages = [
    { item: DISCIPLINES[0], opacity: stage1Opacity, scale: stage1Scale, rotateX: stage1RotateX },
    { item: DISCIPLINES[1], opacity: stage2Opacity, scale: stage2Scale, rotateX: stage2RotateX },
    { item: DISCIPLINES[2], opacity: stage3Opacity, scale: stage3Scale, rotateX: stage3RotateX },
  ];

  return (
    <div className="relative min-h-screen text-washi">
      <DojoIntro />

      <main className="relative z-10">
        <section ref={theaterRef} className="relative h-[340vh]">
          <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center perspective-stage">
            <div className="hidden md:flex fixed right-8 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3 pointer-events-none">
              <span className="font-serif-jp text-[10px] text-gold tracking-widest">序</span>
              <div className="w-[2px] h-36 bg-gold/20 relative overflow-hidden">
                <motion.div
                  style={{ height: progressHeight }}
                  className="w-full bg-gradient-to-b from-crimson via-gold-bright to-crimson"
                />
              </div>
              <span className="font-serif-jp text-[10px] text-crimson-bright tracking-widest">極</span>
            </div>

            <motion.span
              style={{ x: leftKanjiX, opacity: heroOpacity }}
              className="pointer-events-none select-none absolute left-4 md:left-16 font-serif-jp text-[14rem] md:text-[24rem] font-black text-gold/[0.06] leading-none"
            >
              影
            </motion.span>
            <motion.span
              style={{ x: rightKanjiX, opacity: heroOpacity }}
              className="pointer-events-none select-none absolute right-4 md:right-16 font-serif-jp text-[14rem] md:text-[24rem] font-black text-crimson/[0.08] leading-none"
            >
              牙
            </motion.span>

            <motion.div
              style={{ scale: heroScale, opacity: heroOpacity }}
              className="relative z-20 max-w-6xl mx-auto px-6 md:px-10 w-full flex flex-col items-center text-center"
            >
              <motion.div style={{ rotateZ: heroZRotate }} className="mb-8">
                <TiltStage className="w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-crimson/15 blur-3xl pointer-events-none" />
                  <div className="slow-ring absolute inset-0 rounded-full border border-dashed border-gold/35 pointer-events-none" />
                  <div className="absolute inset-5 rounded-full border border-crimson/30 pointer-events-none" />
                  <Image
                    src="/logo2.png"
                    alt="Shadow Fang Karate Academy"
                    width={320}
                    height={320}
                    quality={100}
                    unoptimized
                    priority
                    className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 object-contain drop-shadow-[0_30px_65px_rgba(0,0,0,0.95)]"
                  />
                </TiltStage>
              </motion.div>

              <p className="font-serif-jp text-gold text-xs tracking-[0.55em] uppercase mb-4">
                影牙空手道場 · SHOTOKAN KARATE-DO
              </p>

              <h1 className="font-serif-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight leading-[0.92] text-washi">
                SILENCE <span className="gold-shimmer">BEFORE</span> STRIKE.
              </h1>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
                <Link
                  href="/contact"
                  className="sheen-btn inline-flex items-center gap-4 bg-crimson hover:bg-crimson-bright text-washi px-9 py-4 text-xs uppercase tracking-[0.28em] font-serif-display shadow-[0_0_45px_rgba(166,43,31,0.5)] transition-colors"
                >
                  <span>入門</span>
                  <span>Enter The Dojo</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/leaderboard"
                  className="px-7 py-4 border border-gold/40 hover:border-gold text-xs uppercase tracking-[0.25em] text-gold hover:text-washi transition-colors"
                >
                  順位表 · Rankings
                </Link>
              </div>

              <p className="mt-10 text-[10px] uppercase tracking-[0.45em] text-washi-muted animate-pulse">
                Scroll To Enter 3D Chamber ↓
              </p>
            </motion.div>

            {stages.map(({ item, opacity, scale, rotateX }) => (
              <motion.div
                key={item.id}
                style={{ opacity, scale, rotateX }}
                className="preserve-3d absolute inset-0 flex items-center justify-center px-6 pointer-events-none"
              >
                <div className="pointer-events-auto max-w-4xl w-full border border-gold/25 bg-sumi/80 backdrop-blur-md p-10 md:p-16 relative overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.9)]">
                  <span className="font-serif-jp text-[13rem] md:text-[18rem] font-black text-gold/[0.05] absolute -right-6 -bottom-10 select-none leading-none">
                    {item.kanji}
                  </span>

                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-6">
                      <span className="text-xs tracking-[0.35em] text-crimson-bright font-bold">
                        PILLAR {item.number}
                      </span>
                      <span className="h-[1px] w-12 bg-gold/40" />
                      <span className="font-serif-jp text-2xl text-gold">{item.kanji}</span>
                    </div>

                    <h2 className="font-serif-display text-4xl sm:text-6xl md:text-7xl text-washi tracking-wide">
                      {item.title}
                    </h2>
                    <p className="text-xs uppercase tracking-[0.3em] text-gold mt-3">
                      {item.subtitle}
                    </p>
                    <p className="mt-6 text-base md:text-lg text-washi-muted max-w-2xl leading-relaxed font-light">
                      {item.description}
                    </p>

                    <div className="mt-10">
                      <Link
                        href={item.href || "/"}
                        className="sheen-btn inline-flex items-center gap-4 border border-gold/45 hover:border-crimson hover:bg-crimson text-washi px-8 py-3.5 text-xs uppercase tracking-[0.25em] font-serif-display transition-all"
                      >
                        <span>Explore {item.title}</span>
                        <span>→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="relative z-20 border-y border-gold/20 bg-sumi/90 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-8 gap-x-8">
            {ARCHIVE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col gap-1.5 border-l border-gold/25 pl-4 hover:border-crimson transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif-jp text-xl text-gold/80 group-hover:text-crimson-bright transition-colors">
                    {item.kanji}
                  </span>
                  <span className="text-[10px] text-washi-muted tracking-widest">
                    {item.code}
                  </span>
                </div>
                <span className="text-xs uppercase tracking-[0.2em] text-washi/85 group-hover:text-washi transition-colors">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="relative z-20 bg-sumi/90 backdrop-blur-md py-28 md:py-36">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-3 flex lg:flex-col gap-3">
                <p className="font-serif-jp text-crimson-bright text-xs tracking-[0.4em] mb-4 hidden lg:block">
                  指導陣 · LEADERSHIP
                </p>
                {INSTRUCTORS.map((inst, index) => {
                  const isActive = index === activeInstructor;
                  return (
                    <button
                      key={inst.id}
                      type="button"
                      onClick={() => setActiveInstructor(index)}
                      className={`text-left py-4 px-5 border-l-2 transition-all cursor-pointer flex-1 lg:flex-none ${
                        isActive
                          ? "border-crimson bg-gold/[0.06] text-washi"
                          : "border-gold/15 text-washi-muted hover:text-washi hover:border-gold/40"
                      }`}
                    >
                      <span className="text-[10px] tracking-[0.25em] text-gold block">
                        0{index + 1} · {inst.rankKanji}
                      </span>
                      <span className="font-serif-display text-sm md:text-base mt-1 block">
                        {inst.name.replace("Sensei ", "").replace("Senpai ", "")}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
                <TiltStage className="md:col-span-5 aspect-[4/5]">
                  <motion.div
                    key={sensei.id}
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full bg-sumi-light border border-gold/35 flex flex-col items-center justify-center relative overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.9)]"
                  >
                    <span className="font-serif-jp text-[11rem] text-gold/[0.06] font-black select-none absolute">
                      {sensei.rankKanji}
                    </span>
                    <span className="font-serif-jp text-7xl text-gold font-bold relative z-10">
                      {sensei.rankKanji}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.35em] text-washi-muted mt-4 relative z-10">
                      {sensei.rank}
                    </span>
                  </motion.div>
                </TiltStage>

                <motion.div
                  key={`${sensei.id}-bio`}
                  initial={{ y: 14 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="md:col-span-7"
                >
                  <p className="font-serif-jp text-gold text-xs tracking-[0.4em] mb-3">
                    {sensei.roleKanji} · {sensei.role}
                  </p>
                  <h2 className="font-serif-display text-3xl md:text-5xl text-washi leading-tight">
                    {sensei.name}
                  </h2>
                  <p className="mt-6 text-washi-muted text-base leading-relaxed font-light">
                    {sensei.bio}
                  </p>

                  <div className="mt-10 pt-6 border-t border-gold/15 flex flex-wrap gap-8">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.25em] text-gold">
                        Focus
                      </p>
                      <p className="text-sm text-washi mt-1">{sensei.specialty}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.25em] text-gold">
                        Rank
                      </p>
                      <p className="text-sm text-washi mt-1">{sensei.rank}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-20 border-t border-gold/15 bg-sumi py-16 px-6 md:px-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-serif-jp text-xl text-gold tracking-[0.4em]">
              影牙空手道場
            </p>
            <p className="font-serif-display text-xs tracking-[0.25em] text-washi-muted mt-1">
              Shadow Fang Karate Academy
            </p>
          </div>
          <p className="text-xs text-washi-muted tracking-wider">
            123 Dojo Lane · Mon–Sat · +91 98765 43210
          </p>
        </div>
      </footer>
    </div>
  );
}