"use client";

import { useEffect, useRef } from "react";

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

export default function KatanaCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animId = 0;

    const trail: TrailPoint[] = [];
    const waves: Shockwave[] = [];
    let pointer = { x: -100, y: -100 };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMove = (e: MouseEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
      trail.push({ x: e.clientX, y: e.clientY, life: 1 });
      if (trail.length > 26) trail.shift();
    };

    const onClick = (e: MouseEvent) => {
      waves.push({ x: e.clientX, y: e.clientY, radius: 6, alpha: 0.9 });
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onClick);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 1; i < trail.length; i++) {
        const p0 = trail[i - 1];
        const p1 = trail[i];
        p1.life -= 0.045;
        if (p1.life <= 0) continue;

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.strokeStyle = `rgba(217, 56, 41, ${p1.life * 0.75})`;
        ctx.lineWidth = p1.life * 3.5;
        ctx.lineCap = "round";
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.strokeStyle = `rgba(246, 230, 180, ${p1.life * 0.6})`;
        ctx.lineWidth = p1.life * 1.1;
        ctx.lineCap = "round";
        ctx.stroke();
      }

      while (trail.length > 0 && trail[0].life <= 0) {
        trail.shift();
      }

      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        w.radius += 5.5;
        w.alpha -= 0.035;
        if (w.alpha <= 0) {
          waves.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(217, 56, 41, ${w.alpha})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius * 0.68, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(197, 160, 89, ${w.alpha * 0.7})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      if (pointer.x > 0 && pointer.y > 0) {
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(246, 230, 180, 0.9)";
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[90] pointer-events-none hidden md:block"
    />
  );
}