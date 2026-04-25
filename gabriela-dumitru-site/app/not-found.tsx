import Link from "next/link";
import { Home, MessageCircle, ArrowRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { WHATSAPP_LINK } from "@/lib/constants";

// SKILL #38 + #40 — Supportive, warm 404. Not generic corporate.
export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-warm-gradient noise-overlay min-h-[80vh] flex items-center">
      <div className="absolute inset-0 pointer-events-none">
        <div className="breathe absolute top-20 right-0 h-80 w-80 rounded-full bg-gold/20 blur-3xl" />
        <div className="breathe absolute bottom-0 left-0 h-96 w-96 rounded-full bg-gold-dark/15 blur-3xl" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container-site relative py-24">
        <div className="mx-auto max-w-2xl text-center">
          <FadeIn>
            <span className="font-display text-[8rem] md:text-[12rem] leading-none text-gold/40">
              404
            </span>
          </FadeIn>

          <FadeIn delay={0.08}>
            <h1 className="h-display mt-4 text-ink">
              Pagina asta <span className="emph-strong italic">s-a pierdut.</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.16}>
            <p className="mt-8 text-lg md:text-xl text-ink/70 leading-relaxed italic font-quote">
              Parcă și relațiile, uneori, ne pierdem.<br />
              Dar găsim drumul înapoi.
            </p>
          </FadeIn>

          <FadeIn delay={0.24}>
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/" className="btn-primary cursor-warm">
                <Home size={16} />
                Înapoi acasă
              </Link>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary cursor-warm"
              >
                <MessageCircle size={16} />
                Scrie-mi pe WhatsApp
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.32}>
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-xl mx-auto">
              {[
                { href: "/despre", label: "Despre mine" },
                { href: "/servicii", label: "Servicii" },
                { href: "/recenzii", label: "Recenzii" },
                { href: "/contact", label: "Contact" }
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="cursor-warm group flex items-center justify-between rounded-full bg-white/70 px-4 py-3 text-sm font-heading text-ink/70 hover:bg-white hover:text-ink transition-all"
                >
                  {link.label}
                  <ArrowRight size={12} className="text-ink/30 group-hover:text-gold-dark group-hover:translate-x-0.5 transition-all" />
                </Link>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
