"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function DojoIntro() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("sf-intro-seen");
    if (!seen) {
      setVisible(true);
      sessionStorage.setItem("sf-intro-seen", "1");
      const timer = setTimeout(() => setVisible(false), 1850);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <div className="fixed inset-0 z-[100] pointer-events-none flex">
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="w-1/2 h-full bg-[#060607] border-r border-gold/25 flex items-center justify-end pr-6 md:pr-12"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="font-serif-jp text-7xl md:text-9xl text-gold font-black select-none"
            >
              影
            </motion.span>
          </motion.div>

          <motion.div
            initial={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="w-1/2 h-full bg-[#060607] border-l border-gold/25 flex items-center justify-start pl-6 md:pl-12"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="font-serif-jp text-7xl md:text-9xl text-crimson-bright font-black select-none"
            >
              牙
            </motion.span>
          </motion.div>

          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="fixed left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-gold-bright to-transparent"
          />
        </div>
      )}
    </AnimatePresence>
  );
}