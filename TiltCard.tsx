"use client";

// این کامپوننت یک "کارت با افکت سه‌بعدی" است.
// وقتی موس روی کارت حرکت می‌کند، کارت کمی به سمت موس خم می‌شود
// و یک نور بنفش هم دنبال موس حرکت می‌کند تا حس تکنولوژیک‌تر شود.
// از این کامپوننت به‌جای یک <div> ساده در بخش‌های مختلف سایت استفاده می‌شود.

import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

export default function TiltCard({ children, className = "" }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({ rotateX: 0, rotateY: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // میزان چرخش کارت بر اساس فاصله موس تا مرکز کارت محاسبه می‌شود
    const rotateY = ((x / rect.width) - 0.5) * 14;
    const rotateX = ((y / rect.height) - 0.5) * -14;

    setStyle({ rotateX, rotateY });
    setGlow({ x: (x / rect.width) * 100, y: (y / rect.height) * 100, opacity: 1 });
  }

  function handleMouseLeave() {
    setStyle({ rotateX: 0, rotateY: 0 });
    setGlow((g) => ({ ...g, opacity: 0 }));
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX: style.rotateX, rotateY: style.rotateY }}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
      style={{ transformStyle: "preserve-3d", perspective: 800 }}
      className={`relative overflow-hidden rounded-2xl border border-neon/20 bg-panel/60 backdrop-blur-sm ${className}`}
    >
      {/* نور متحرکی که دنبال موس می‌رود */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glow.opacity,
          background: `radial-gradient(240px circle at ${glow.x}% ${glow.y}%, rgba(179,71,255,0.25), transparent 70%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
