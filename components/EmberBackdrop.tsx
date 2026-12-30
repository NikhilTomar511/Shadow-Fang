"use client";

import { motion, useScroll, useSpring } from "framer-motion";

const EMBERS = [
  { left: "6%", size: 3, duration: 18, delay: 0, color: "bg-crimson-bright" },
  { left: "14%", size: 2, duration: 24, delay: 4, color: "bg-gold" },
  { left: "23%", size: 3, duration: 20, delay: 9, color: "bg-gold" },
  { left: "34%", size: 2, duration: 26, delay: 2, color: "bg-crimson-bright" },
  { left: "48%", size: 3, duration: 22, delay: 7, color: "bg-gold" },
  { left: "61%", size: 2, duration: 19, delay: 11, color: "bg-crimson-bright" },
  { left: "72%", size: 3, duration: 25, delay: 3, color: "bg-gold" },
  { left: "84%", size: 2, duration: 21, delay: 8, color: "bg-crimson-bright" },
  { left: "93%", size: 3, duration: 23, delay: 1, color: "bg-gold" },
];

export default function EmberBackdrop() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-crimson via-gold-bright to-crimson origin-left z-[60] pointer-events-none"
      />
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {EMBERS.map((ember, idx) => (
          <span
            key={idx}
            style={{
              left: ember.left,
              width: ember.size,
              height: ember.size,
              animationDuration: `${ember.duration}s`,
              animationDelay: `${ember.delay}s`,
            }}
            className={`ember-dot absolute bottom-0 rounded-full blur-[1px] ${ember.color}`}
          />
        ))}
      </div>
    </>
  );
}