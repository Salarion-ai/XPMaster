"use client";

// این کامپوننت یک "بسته‌بند" ساده است؛ هر محتوایی داخل آن قرار بگیرد،
// وقتی کاربر در صفحه اسکرول کند و به آن برسد، به‌آرامی ظاهر می‌شود.
// به‌جای نوشتن این افکت در هر بخش، همه جا از همین یک کامپوننت استفاده می‌کنیم.

import { motion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export default function Reveal({ children, delay = 0, className = "", y = 24 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
