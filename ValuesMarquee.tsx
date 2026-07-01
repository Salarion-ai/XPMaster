"use client";

// یک نوار افقی که مقادیر اصلی برند به‌صورت پیوسته از راست به چپ حرکت می‌کند.
// چون سایت راست‌چین است، جهت حرکت طبیعی برای چشم، از راست به چپ در نظر گرفته شده.

const values = [
  "آموزش پروژه‌محور",
  "یادگیری عملی",
  "کیفیت بالای آموزش",
  "صداقت و شفافیت",
  "یادگیری مستمر",
  "نوآوری",
  "رشد فردی",
  "ساخت مسیر درآمدی",
  "جامعه تخصصی",
  "انتقال تجربه واقعی",
];

export default function ValuesMarquee() {
  const loop = [...values, ...values];

  return (
    <div className="relative overflow-hidden border-y border-neon/10 bg-ink py-5">
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />

      <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-10">
        {loop.map((v, i) => (
          <span
            key={`${v}-${i}`}
            className="flex items-center gap-3 whitespace-nowrap font-mono text-sm text-muted"
          >
            {v}
            <span className="h-1 w-1 rounded-full bg-neon" />
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
