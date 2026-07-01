"use client";

// این کامپوننت یک نمایش تصویری ساده از «سیستم رزرو صندلی سینمایی» است
// (۶ صندلی برای هر گروه) که در سند پروژه توضیح داده شده.
// فقط جنبه‌ی نمایشی و تزئینی دارد؛ رزرو واقعی صندلی نیازمند اتصال به دیتابیس است.

import { useState } from "react";
import { motion } from "framer-motion";

const initialSeats = [
  { id: 1, status: "taken" },
  { id: 2, status: "taken" },
  { id: 3, status: "open" },
  { id: 4, status: "open" },
  { id: 5, status: "open" },
  { id: 6, status: "open" },
];

export default function SeatMap() {
  const [seats, setSeats] = useState(initialSeats);
  const [selected, setSelected] = useState<number | null>(null);

  function pickSeat(id: number, status: string) {
    if (status === "taken") return;
    setSelected(id);
  }

  return (
    <div className="rounded-2xl border border-neon/20 bg-panel/60 p-7 backdrop-blur-sm">
      <div className="mb-6 text-center">
        <div className="mx-auto h-1.5 w-2/3 rounded-full bg-gradient-to-l from-neon/10 via-neon/60 to-neon/10 shadow-neon-sm" />
        <p className="mt-2 font-mono text-[10px] tracking-widest text-muted">
          کلاس / سالن آموزشی
        </p>
      </div>

      <div className="mx-auto grid w-fit grid-cols-3 gap-3">
        {seats.map((seat) => {
          const isSelected = selected === seat.id;
          const isTaken = seat.status === "taken";
          return (
            <motion.button
              key={seat.id}
              onClick={() => pickSeat(seat.id, seat.status)}
              whileTap={{ scale: isTaken ? 1 : 0.9 }}
              className={`flex h-12 w-12 items-center justify-center rounded-lg border font-mono text-xs transition-colors
                ${isTaken ? "cursor-not-allowed border-muted/20 bg-ink/40 text-muted/40" : ""}
                ${!isTaken && !isSelected ? "border-neon/30 bg-ink/40 text-silver hover:border-neon" : ""}
                ${isSelected ? "border-warn bg-warn/20 text-warn shadow-warn" : ""}
              `}
            >
              {seat.id}
            </motion.button>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-center gap-5 font-mono text-[10px] text-muted">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border border-neon/30 bg-ink/40" /> آزاد
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border border-warn bg-warn/20" /> انتخاب شما
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border border-muted/20 bg-ink/40" /> رزرو شده
        </span>
      </div>
    </div>
  );
}
