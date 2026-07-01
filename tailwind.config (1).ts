import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // پالت رنگی برند XP Book — استخراج‌شده از لوگو
        ink: "#07050C",        // سیاه عمیق (پس‌زمینه اصلی)
        panel: "#140B26",      // بنفش تیره (پس‌زمینه کارت‌ها و بخش‌ها)
        panel2: "#1D1038",     // بنفش تیره روشن‌تر (لایه دوم)
        neon: "#B347FF",       // بنفش نئون (رنگ اصلی برند)
        neon2: "#7C3AED",      // بنفش نئون تیره‌تر (برای گرادیان)
        silver: "#F3F0FA",     // سفید نقره‌ای (متن اصلی)
        muted: "#B6ACC9",      // بنفش خاکستری (متن کم‌رنگ)
        warn: "#FFC629",       // زرد هشدار (دکمه‌ها و نقاط تاکید)
      },
      fontFamily: {
        vazir: ["var(--font-vazir)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-circuit":
          "linear-gradient(rgba(179,71,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(179,71,255,0.08) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(circle at center, rgba(179,71,255,0.35) 0%, rgba(179,71,255,0) 70%)",
      },
      boxShadow: {
        neon: "0 0 20px rgba(179,71,255,0.45), 0 0 60px rgba(179,71,255,0.15)",
        "neon-sm": "0 0 12px rgba(179,71,255,0.35)",
        warn: "0 0 20px rgba(255,198,41,0.4)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        pulseLine: {
          "0%,100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        drift: {
          "0%": { backgroundPosition: "0px 0px" },
          "100%": { backgroundPosition: "48px 48px" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseLine: "pulseLine 2.4s ease-in-out infinite",
        drift: "drift 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
