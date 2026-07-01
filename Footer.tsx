export default function Footer() {
  return (
    <footer className="border-t border-neon/10 bg-ink py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <span className="font-mono text-sm text-muted">
          XP<span className="text-neon">.</span>BOOK ACADEMY
        </span>
        <p className="text-xs text-muted">
          © {new Date().getFullYear()} XP Book Academy — تمام حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
