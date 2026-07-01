"use client";

import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

const groups = [
  {
    tag: "GROUP A",
    title: "روزهای زوج",
    desc: "کلاس‌های حضوری در روزهای زوج هفته، برای کسانی که برنامه‌ی ثابت هفتگی می‌خواهند.",
  },
  {
    tag: "GROUP B",
    title: "روزهای فرد",
    desc: "کلاس‌های حضوری در روزهای فرد هفته، جایگزین گروه A برای هماهنگی بهتر با برنامه‌ی شما.",
  },
  {
    tag: "GROUP C",
    title: "بوت‌کمپ جمعه‌ها",
    desc: "فشرده و متمرکز؛ مناسب کسانی که فقط آخر هفته زمان آزاد دارند.",
  },
];

export default function ClassGroups() {
  return (
    <section id="classes" className="relative bg-ink py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-14 max-w-2xl">
          <span className="font-mono text-xs tracking-widest text-neon">CLASS GROUPS</span>
          <h2 className="mt-4 text-3xl font-black text-silver sm:text-4xl">
            یک گروه انتخاب کنید، تا پایان دوره همراهش بمانید
          </h2>
          <p className="mt-4 text-muted">
            دوره‌ی XP Creator در سه گروه زمانی برگزار می‌شود. هر هنرجو هنگام
            ثبت‌نام یکی از گروه‌ها را انتخاب می‌کند و تا پایان همان دوره در
            همان گروه باقی می‌ماند.
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {groups.map((g, i) => (
            <Reveal key={g.tag} delay={i * 0.1}>
              <TiltCard className="h-full p-7">
                <span className="font-mono text-xs text-neon/80">{g.tag}</span>
                <h3 className="mt-3 text-xl font-bold text-silver">{g.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{g.desc}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
