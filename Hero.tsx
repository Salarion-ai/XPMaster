"use client";

// بخش هیرو (اولین چیزی که کاربر می‌بیند).
// شامل: پس‌زمینه شبکه‌ی مداری متحرک، یک نور بنفش که پشت سر عنوان می‌درخشد،
// عنوان اصلی با افکت گرادیان نئون، و باکس‌های شناور کوچک که نماد چهار سطح آموزشی هستند.

import { motion } from "framer-motion";

const floatingBadges = [
  { label: "XP Creator", top: "18%", right: "8%", delay: 0 },
  { label: "XP Business", top: "62%", right: "4%", delay: 0.6 },
  { label: "XP Automation", top: "28%", left: "4%", delay: 1.1 },
  { label: "XP Elite", top: "70%", left: "10%", delay: 1.6 },
];

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-ink pt-24">
      {/* شبکه مداری پس‌زمینه که به‌آرامی حرکت می‌کند */}
      <div className="absolute inset-0 bg-circuit animate-drift opacity-40" />

      {/* نور بنفش بزرگ پشت عنوان */}
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial-glow blur-3xl" />

      {/* گرادیان تیره پایین برای اتصال نرم به بخش بعدی */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      {/* بج‌های شناور نماد سطح‌ها — فقط در صفحه‌های بزرگ نمایش داده می‌شوند */}
      {floatingBadges.map((b) => (
        <motion.div
          key={b.label}
          animate={{ y: [0, -16, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: b.delay, ease: "easeInOut" }}
          className="absolute hidden rounded-full border border-neon/30 bg-panel/70 px-4 py-2 font-mono text-xs text-muted backdrop-blur-sm lg:block"
          style={{ top: b.top, right: b.right, left: b.left }}
        >
          {b.label}
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-neon/30 bg-panel/60 px-4 py-1.5 font-mono text-xs text-neon"
        >
          آکادمی حضوری هوش مصنوعی
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl font-black leading-[1.3] text-silver sm:text-5xl md:text-6xl"
        >
          هوش مصنوعی را نه به‌عنوان ابزار،
          <br />
          بلکه به‌عنوان{" "}
          <span className="text-gradient-neon">همکار هوشمند</span> خود بشناسید
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted"
        >
          در XP Book Academy، به‌جای معرفی ابزارها، تفکر سیستمی، حل مسئله و
          ساخت مسیر درآمدی با کمک هوش مصنوعی را قدم‌به‌قدم و به‌صورت حضوری
          یاد می‌گیرید.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#cta"
            className="w-full rounded-xl bg-neon px-8 py-4 text-center font-bold text-ink shadow-neon transition-transform hover:scale-105 sm:w-auto"
          >
            رزرو صندلی در کلاس
          </a>
          <a
            href="#path"
            className="w-full rounded-xl border border-neon/30 bg-panel/40 px-8 py-4 text-center font-bold text-silver backdrop-blur-sm transition-colors hover:border-neon/60 sm:w-auto"
          >
            مشاهده مسیر آموزشی
          </a>
        </motion.div>
      </div>
    </section>
  );
}
