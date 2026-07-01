import type { Metadata } from "next";
import { Vazirmatn, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// فونت اصلی فارسی — برای عنوان‌ها و متن‌ها (چون طیف وزنی خیلی زیادی دارد
// از وزن سنگین برای تیترها و وزن معمولی برای متن استفاده می‌کنیم)
const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazir",
  display: "swap",
});

// فونت لاتین برای اعداد، برچسب‌ها و کدهای سطح (LEVEL 01 و ...) که حس فنی می‌دهد
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "XP Book Academy | آکادمی حضوری هوش مصنوعی",
  description:
    "از تولید محتوا تا طراحی اتوماسیون‌های هوشمند؛ مسیر تبدیل شدن به متخصص کاربردی هوش مصنوعی.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className={`${vazir.variable} ${mono.variable}`}>
      <body className="font-vazir antialiased">{children}</body>
    </html>
  );
}
