"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle, Instagram, Mail } from "lucide-react";
import { WHATSAPP_LINK, INSTAGRAM_LINK, EMAIL } from "@/lib/constants";

const STORAGE_KEY = "exit-intent-shown";

// SKILL #51 — Exit-intent empatic. Apare DOAR:
// • pe desktop (mouse leave from top)
// • o singură dată per sesiune
// • după minim 15 secunde pe pagină
// • NU afișăm pe mobile (nu există mouse leave)
// Respectă trauma-informed design: nu e popup intruziv, nu blochează scroll-ul.
export default function ExitIntent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    // Only desktop with real mouse
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;

    let triggered = false;
    let ready = false;
    const readyTimer = setTimeout(() => (ready = true), 15000);

    const onLeave = (e: MouseEvent) => {
      if (!ready || triggered) return;
      // Doar când cursorul iese prin partea de sus (intenție reală de a închide tab)
      if (e.clientY <= 0) {
        triggered = true;
        setOpen(true);
        sessionStorage.setItem(STORAGE_KEY, "1");
      }
    };

    document.addEventListener("mouseleave", onLeave);
    return () => {
      clearTimeout(readyTimer);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const close = () => setOpen(false);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[90] bg-ink/30 backdrop-blur-[2px]"
            onClick={close}
            aria-hidden
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="exit-intent-title"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
            className="fixed inset-x-4 bottom-4 md:inset-x-auto md:right-6 md:bottom-6 md:max-w-sm z-[91] rounded-3xl bg-white shadow-[0_40px_80px_-20px_rgba(26,26,26,0.25)] p-6 md:p-7"
          >
            <button
              onClick={close}
              aria-label="Închide"
              className="cursor-warm absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full text-ink/40 hover:bg-cream hover:text-ink transition-colors"
            >
              <X size={16} />
            </button>

            <p className="eyebrow text-gold-dark">Înainte să pleci</p>
            <h3 id="exit-intent-title" className="mt-3 font-display text-2xl md:text-[1.75rem] leading-tight text-ink">
              Înțeleg că poate nu e <em className="emph">momentul potrivit.</em>
            </h3>
            <p className="mt-4 text-sm text-ink/70 leading-relaxed">
              Nicio grabă. Când ești pregătit(ă), mă găsești aici.
              Salvează unul din canale pentru mai târziu:
            </p>

            <div className="mt-5 space-y-2">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-warm flex items-center gap-3 rounded-xl border border-ink/10 bg-cream/40 px-4 py-3 text-sm text-ink hover:border-gold/40 hover:bg-cream transition-all"
              >
                <MessageCircle size={16} className="text-[#25D366]" />
                <span className="font-heading">Scrie-mi pe WhatsApp</span>
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="cursor-warm flex items-center gap-3 rounded-xl border border-ink/10 bg-cream/40 px-4 py-3 text-sm text-ink hover:border-gold/40 hover:bg-cream transition-all"
              >
                <Mail size={16} className="text-gold-dark" />
                <span className="font-heading">{EMAIL}</span>
              </a>
              <a
                href={INSTAGRAM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-warm flex items-center gap-3 rounded-xl border border-ink/10 bg-cream/40 px-4 py-3 text-sm text-ink hover:border-gold/40 hover:bg-cream transition-all"
              >
                <Instagram size={16} className="text-gold-dark" />
                <span className="font-heading">@drg.gabriela</span>
              </a>
            </div>

            <p className="mt-5 text-xs text-ink/40 text-center">
              Fără newsletter, fără marketing. Doar canalele mele.
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
