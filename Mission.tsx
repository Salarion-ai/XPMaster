"use client";

import Reveal from "./Reveal";

const missionPoints = [
  "کسب‌وکار خود را با AI توسعه دهید",
  "از هوش مصنوعی درآمد ایجاد کنید",
  "فرآیندهای کاری را خودکار کنید",
  "برای شرکت‌ها و استارتاپ‌ها ارزش‌آفرینی کنید",
];

export default function Mission() {
  return (
    <section id="mission" className="relative bg-panel py-28">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <span className="font-mono text-xs tracking-widest text-neon">MISSION</span>
          <h2 className="mt-4 text-3xl font-black leading-[1.4] text-silver sm:text-4xl">
            ساختن نسلی از متخصصان کاربردی هوش مصنوعی
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted">
            هدف ما این است که هنرجو، به‌جای مصرف‌کننده‌ی ابزارها، طراح
            سیستم‌های هوشمند باشد؛ کسی که می‌داند چطور با کمک هوش مصنوعی
            مسئله واقعی حل کند، نه فقط چطور با یک ابزار کار کند.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {missionPoints.map((point) => (
              <div
                key={point}
                className="rounded-xl border border-neon/15 bg-ink/40 p-5 text-sm leading-7 text-silver/90"
              >
                {point}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
