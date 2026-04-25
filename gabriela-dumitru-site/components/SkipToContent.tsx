// SKILL #63 — Primul element focusable pentru screen readers & keyboard users.
export default function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only fixed top-4 left-4 z-[200] rounded-full bg-ink px-5 py-3 text-sm font-heading text-white shadow-xl focus:outline-none focus:ring-4 focus:ring-gold/40"
    >
      Sari la conținut
    </a>
  );
}
