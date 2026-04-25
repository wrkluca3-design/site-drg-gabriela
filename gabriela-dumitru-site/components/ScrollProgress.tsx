"use client";

import { useEffect, useState } from "react";

// SKILL #55 — Linie subtilă aurie sus, arată progresul pe pagini lungi.
// Se ascunde când pagina e prea scurtă (scroll < 400px total).
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const totalScrollable = doc.scrollHeight - window.innerHeight;
      if (totalScrollable < 400) {
        setVisible(false);
        return;
      }
      setVisible(true);
      const scrolled = window.scrollY;
      setProgress(Math.min(1, Math.max(0, scrolled / totalScrollable)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-gold-dark via-gold to-gold-dark transition-transform duration-150 ease-out origin-left"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
