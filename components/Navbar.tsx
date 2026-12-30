"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Dojo" },
  { href: "/roster", label: "Roster" },
  { href: "/leaderboard", label: "Rankings" },
  { href: "/matches", label: "Matches" },
  { href: "/kihon", label: "Kihon" },
  { href: "/kata", label: "Kata" },
  { href: "/syllabus", label: "Syllabus" },
  { href: "/gallery", label: "Gallery" },
  { href: "/lineage", label: "Lineage" },
  { href: "/contact", label: "Schedule" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-gold/20 bg-sumi/92 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <Image
              src="/logov.png"
              alt="Shadow Fang Karate Academy"
              width={96}
              height={96}
              quality={100}
              unoptimized
              className="w-11 h-11 rounded-full border border-gold/40 object-contain"
            />
            <div>
              <p className="font-serif-display text-base tracking-[0.14em] text-gold font-semibold leading-none">
                SHADOW FANG
              </p>
              <p className="font-serif-jp text-[10px] tracking-[0.28em] text-washi-muted mt-1">
                影牙空手道場
              </p>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 text-xs uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "text-gold border-b-2 border-crimson bg-gold/5"
                      : "text-washi/75 hover:text-gold"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/admin"
              className="ml-3 px-4 py-2 text-xs uppercase tracking-[0.16em] border border-gold/50 text-gold hover:bg-gold hover:text-sumi transition-colors"
            >
              Portal
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="xl:hidden px-3 py-2 border border-gold/30 text-gold text-xs uppercase tracking-widest"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 xl:hidden">
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <aside className="absolute right-0 top-0 bottom-0 w-72 bg-sumi-light border-l border-gold/25 pt-24 px-6 pb-8 flex flex-col gap-2 overflow-y-auto">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 text-sm uppercase tracking-[0.18em] border-l-2 transition-colors ${
                    active
                      ? "border-crimson text-gold bg-gold/5"
                      : "border-transparent text-washi/80 hover:text-gold"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="mt-4 px-4 py-3 text-center text-sm uppercase tracking-[0.2em] bg-crimson text-washi border border-gold/40"
            >
              Sensei Portal
            </Link>
          </aside>
        </div>
      )}
    </>
  );
}