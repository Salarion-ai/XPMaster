"use client";

import Reveal from "./Reveal";

const audience = [
  "صاحبان کسب‌وکار و مدیران",
  "کارآفرینان و فریلنسرها",
  "تولیدکنندگان محتوا",
  "دانشجویان",
  "علاقه‌مندان به هوش مصنوعی",
  "افرادی که قصد تغییر مسیر شغلی دارند",
];

export default function Audience() {
  return (
    <section id="audience" className="relative bg-ink py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-14 text-center">
          <span className="font-mono text-xs tracking-widest text-neon">WHO IS THIS FOR</span>
          <h2 className="mt-4 text-3xl font-black text-silver sm:text-4xl">این مسیر برای چه کسانی است؟</h2>
        </Reveal>

        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3">
          {audience.map((item, i) => (
            <Reveal key={item} delay={i * 0.06}>
              <div className="rounded-xl border border-neon/15 bg-panel/50 px-4 py-6 text-center text-sm leading-6 text-silver/90 transition-colors hover:border-neon/40">
                {item}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
