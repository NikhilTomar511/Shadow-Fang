"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface TiltStageProps {
  children: React.ReactNode;
  className?: string;
}

export default function TiltStage({ children, className = "" }: TiltStageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setRotate({
      x: (0.5 - py) * 18,
      y: (px - 0.5) * 18,
    });
    setGlow({
      x: px * 100,
      y: py * 100,
      opacity: 1,
    });
  };

  const handleLeave = () => {
    setRotate({ x: 0, y: 0 });
    setGlow((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`perspective-stage relative ${className}`}
    >
      <motion.div
        animate={{ rotateX: rotate.x, rotateY: rotate.y }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        className="preserve-3d relative w-full h-full flex items-center justify-center"
      >
        <div
          className="pointer-events-none absolute -inset-4 rounded-full transition-opacity duration-300"
          style={{
            opacity: glow.opacity,
            background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, rgba(197, 160, 89, 0.28), transparent 60%)`,
          }}
        />
        {children}
      </motion.div>
    </div>
  );
}