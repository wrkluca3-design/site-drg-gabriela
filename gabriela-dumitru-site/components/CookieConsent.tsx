"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const STORAGE_KEY = "cookie-consent";

// SKILL #72 — Minimal GDPR banner. Doar cookies funcționale (no analytics tracking by default).
// Apare după 1s, ascuns după accept. Nu blochează scroll-ul.
export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem(STORAGE_KEY)) return;
    const t = setTimeout(() => setShow(true), 1200);
    return () => clearTimeout(t);
  }, []);

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, "accepted");
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="dialog"
          aria-label="Consimțământ cookies"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
          className="fixed inset-x-4 bottom-4 md:left-6 md:right-auto md:max-w-md z-[80] rounded-2xl bg-white shadow-[0_24px_60px_-20px_rgba(26,26,26,0.2)] border border-ink/5 p-5"
        >
          <p className="text-sm text-ink/80 leading-relaxed">
            Folosesc doar cookies strict necesare pentru funcționarea site-ului —
            fără tracking, fără marketing.
          </p>
          <div className="mt-4 flex items-center gap-4">
            <button
              onClick={accept}
              className="cursor-warm rounded-full bg-ink px-5 py-2 text-sm font-heading text-white hover:bg-gold-dark hover:text-ink transition-colors"
            >
              Am înțeles
            </button>
            <Link
              href="/politica-confidentialitate"
              className="cursor-warm text-sm text-ink/60 hover:text-ink underline underline-offset-4 decoration-ink/20"
            >
              Detalii
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
