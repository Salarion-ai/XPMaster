"use client";

// این بخش، «امضای طراحی» کل سایت است.
// چون اسم آکادمی «XP» (مخفف Experience Point، مفهومی از بازی‌ها) است،
// مسیر آموزشی را مثل یک «مسیر لول‌آپ» در بازی طراحی کرده‌ایم:
// چهار ایستگاه (Level) که با یک خط نئونی به هم وصل هستند و به‌ترتیب باز می‌شوند.

import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

const levels = [
  {
    code: "LV.01",
    title: "XP Creator",
    subtitle: "ورود به دنیای هوش مصنوعی از طریق تولید محتوا",
    skills: [
      "تولید متن، تصویر، ویدئو و صدا",
      "طراحی سناریوی محتوا",
      "مبانی مهندسی پرامپت",
      "کسب درآمد از تولید محتوا",
    ],
    note: "مناسب افراد بدون هیچ پیش‌زمینه‌ای",
  },
  {
    code: "LV.02",
    title: "XP Business",
    subtitle: "استفاده حرفه‌ای از هوش مصنوعی در کسب‌وکار",
    skills: [
      "مهندسی پرامپت پیشرفته و ساخت کتابخانه پرامپت",
      "طراحی سیستم تولید محتوا و تحلیل رقبا",
      "طراحی و مدیریت کمپین در شبکه‌های اجتماعی",
      "ساخت دانش اختصاصی برای مدل‌های هوش مصنوعی",
    ],
    note: "افزایش بهره‌وری و استاندارد‌سازی فرآیندها",
  },
  {
    code: "LV.03",
    title: "XP Automation",
    subtitle: "طراحی سیستم‌های هوشمند و اتوماسیون",
    skills: [
      "آشنایی با API و طراحی Workflow",
      "ساخت Agentهای ساده",
      "اتصال ابزارهای هوش مصنوعی به هم",
      "خودکارسازی تولید محتوا و پاسخ‌گویی",
    ],
    note: "حذف فرآیندهای تکراری از کسب‌وکار",
  },
  {
    code: "LV.04",
    title: "XP Elite",
    subtitle: "جامعه تخصصی، نه صرفاً یک دوره آموزشی",
    skills: [
      "دسترسی به جلسات و منابع اختصاصی",
      "منتورینگ مستقیم",
      "معرفی به پروژه‌های واقعی (در صورت وجود پروژه مناسب)",
      "شبکه‌سازی با اعضای حرفه‌ای اکوسیستم",
    ],
    note: "ورود پس از گذراندن مراحل قبل و آمادگی برای اجرا",
  },
];

export default function XPPath() {
  return (
    <section id="path" className="relative bg-ink py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-16 text-center">
          <span className="font-mono text-xs tracking-widest text-neon">
            THE XP PATH
          </span>
          <h2 className="mt-4 text-3xl font-black text-silver sm:text-4xl">
            مسیر آموزشی، مثل یک مسیر رشد واقعی
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            هر سطح، دروازه‌ی ورود به سطح بعدی است. هنرجو قدم‌به‌قدم از تولید
            محتوا تا عضویت در جامعه تخصصی Elite پیش می‌رود.
          </p>
        </Reveal>

        {/* خط اتصال‌دهنده بین سطح‌ها — فقط در دسکتاپ دیده می‌شود */}
        <div className="relative hidden lg:block">
          <div className="absolute right-0 top-[42px] h-[2px] w-full bg-gradient-to-l from-neon via-neon2 to-warn opacity-30" />
          <div className="absolute right-0 top-[42px] h-[2px] w-full animate-pulseLine bg-gradient-to-l from-neon via-neon2 to-warn" />
        </div>

        <div className="grid gap-8 lg:grid-cols-4">
          {levels.map((level, i) => (
            <Reveal key={level.code} delay={i * 0.12} className="relative">
              {/* دایره‌ی شماره‌ی سطح، روی خط اتصال قرار می‌گیرد */}
              <div className="mb-6 hidden items-center justify-center lg:flex">
                <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-neon bg-ink font-mono text-xs text-neon shadow-neon-sm">
                  {i + 1}
                </div>
              </div>

              <TiltCard className="h-full p-6">
                <span className="font-mono text-xs text-neon/80">{level.code}</span>
                <h3 className="mt-2 text-xl font-bold text-silver">{level.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{level.subtitle}</p>

                <ul className="mt-5 space-y-2.5">
                  {level.skills.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-sm text-silver/90">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neon" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-lg border border-warn/20 bg-warn/5 px-3 py-2 text-xs text-warn">
                  {level.note}
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
