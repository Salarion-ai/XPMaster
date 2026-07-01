"use client";

// نوار بالای سایت — شامل لوگو و لینک‌های اسکرول به بخش‌های مختلف صفحه.
// چون سایت فعلاً یک صفحه (Landing Page) است، لینک‌ها با کلیک،
// به‌صورت نرم به همان بخش در همین صفحه اسکرول می‌کنند.

const links = [
  { href: "#mission", label: "ماموریت" },
  { href: "#path", label: "مسیر آموزشی" },
  { href: "#classes", label: "برگزاری کلاس‌ها" },
  { href: "#audience", label: "مخاطبان" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="rounded-full border border-neon/20 bg-ink/70 px-5 py-2 backdrop-blur-md">
          <span className="font-mono text-sm tracking-wider text-silver">
            XP<span className="text-neon">.</span>BOOK
          </span>
        </div>

        <nav className="hidden items-center gap-1 rounded-full border border-neon/20 bg-ink/70 px-2 py-2 backdrop-blur-md md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-1.5 text-sm text-muted transition-colors hover:bg-neon/10 hover:text-silver"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#cta"
          className="rounded-full bg-neon px-5 py-2 text-sm font-bold text-ink shadow-neon-sm transition-transform hover:scale-105"
        >
          ثبت‌نام
        </a>
      </div>
    </header>
  );
}
