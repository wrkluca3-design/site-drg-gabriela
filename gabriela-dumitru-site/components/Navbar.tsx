"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, BadgeCheck } from "lucide-react";
import { NAV_LINKS, WHATSAPP_LINK } from "@/lib/constants";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // SKILL #48 — CTA appears after user scrolls past ~50% of hero (approx 400px).
  const [showCta, setShowCta] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setShowCta(y > 400);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setShowCta(window.scrollY > 400);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-500 ${
        scrolled ? "bg-white/85 backdrop-blur-xl shadow-[0_1px_0_rgba(26,26,26,0.04)]" : "bg-white"
      }`}
    >
      <div className="container-site flex h-20 items-center justify-between gap-6">
        <Link href="/" className="group flex flex-col leading-none flex-shrink-0">
          <span className="font-display text-xl md:text-2xl text-ink group-hover:text-gold-dark transition-colors">
            Gabriela Dumitru
          </span>
          <span className="eyebrow mt-1 text-[10px] inline-flex items-center gap-1.5">
            Psiholog & Sexolog
            {/* SKILL #22 — credential subtle in hero fold */}
            <span className="text-ink/30">·</span>
            <BadgeCheck size={10} className="text-gold-dark" />
            <span className="normal-case tracking-normal text-ink/40">Licențiat</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`cursor-warm relative font-heading text-sm transition-colors ${
                  active ? "text-ink" : "text-ink/60 hover:text-ink"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute -bottom-2 left-0 right-0 h-[2px] bg-gold" aria-hidden />
                )}
              </Link>
            );
          })}
        </nav>

        {/* SKILL #48 — Smart sticky CTA: fades in after scrolling */}
        <div
          className={`hidden lg:block transition-all duration-500 ${
            showCta ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !px-6 !py-3 text-xs cursor-warm"
          >
            Hai să vorbim
          </a>
        </div>

        <button
          aria-label={open ? "Închide meniul" : "Deschide meniul"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 -mr-2 text-ink"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden bg-white transition-all duration-500 ease-out ${
          open ? "max-h-[520px] border-t border-ink/5" : "max-h-0"
        }`}
      >
        <div className="container-site py-6 flex flex-col gap-1">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`py-3 font-heading text-base border-b border-ink/5 ${
                  active ? "text-ink" : "text-ink/70"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-6"
          >
            Hai să vorbim
          </a>
        </div>
      </div>
    </header>
  );
}
