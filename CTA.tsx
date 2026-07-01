"use client";

import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section id="cta" className="relative overflow-hidden bg-panel py-28">
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial-glow blur-3xl" />

      <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
        <Reveal>
          <h2 className="text-3xl font-black leading-[1.4] text-silver sm:text-4xl">
            آماده‌اید مسیر <span className="text-gradient-neon">XP</span> خودتان را شروع کنید؟
          </h2>
          <p className="mt-5 text-muted">
            صندلی خود را در یکی از گروه‌های XP Creator رزرو کنید و مسیر
            تبدیل‌شدن به یک متخصص کاربردی هوش مصنوعی را همین امروز آغاز کنید.
          </p>
          <a
            href="#"
            className="mt-9 inline-block rounded-xl bg-neon px-10 py-4 font-bold text-ink shadow-neon transition-transform hover:scale-105"
          >
            رزرو صندلی
          </a>
        </Reveal>
      </div>
    </section>
  );
}
