"use client";

import Reveal from "./Reveal";
import SeatMap from "./SeatMap";

const steps = [
  "گروه موردنظر (A، B یا C) را انتخاب می‌کنید",
  "ظرفیت باقی‌مانده‌ی همان گروه را می‌بینید",
  "صندلی خودتان را از بین ۶ صندلی رزرو می‌کنید",
  "پیش‌پرداخت را انجام می‌دهید",
  "مبلغ باقی‌مانده را در موعد مقرر تکمیل می‌کنید",
  "وضعیت ثبت‌نام را از داشبورد خودتان دنبال می‌کنید",
];

export default function PaymentFlow() {
  return (
    <section className="relative bg-panel py-28">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <span className="font-mono text-xs tracking-widest text-neon">
            REGISTRATION FLOW
          </span>
          <h2 className="mt-4 text-3xl font-black text-silver sm:text-4xl">
            ثبت‌نام، دقیقاً مثل رزرو صندلی سینما
          </h2>
          <p className="mt-4 max-w-md text-muted">
            هر گروه فقط ۶ صندلی دارد. شما صندلی خودتان را انتخاب می‌کنید،
            پیش‌پرداخت می‌دهید و بقیه‌ی مبلغ را در موعد مقرر تسویه می‌کنید.
          </p>

          <ol className="mt-8 space-y-4">
            {steps.map((step, i) => (
              <li key={step} className="flex items-start gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-neon/40 font-mono text-[11px] text-neon">
                  {i + 1}
                </span>
                <span className="pt-0.5 text-sm leading-6 text-silver/90">{step}</span>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.15}>
          <SeatMap />
        </Reveal>
      </div>
    </section>
  );
}
