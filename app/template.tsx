"use client";

import { motion } from "framer-motion";
import KatanaCursor from "@/components/KatanaCursor";
import DojoCanvas3D from "@/components/DojoCanvas3D";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DojoCanvas3D />
      <div className="fixed inset-0 pointer-events-none z-[1] cinema-vignette" />
      <KatanaCursor />
      <motion.div
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-[80] bg-[#070708] border-r-2 border-crimson origin-right pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0.4, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative z-10"
      >
        {children}
      </motion.div>
    </>
  );
}