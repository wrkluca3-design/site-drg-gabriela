import Link from "next/link";
import { Instagram, Mail, MapPin, ShieldCheck, Heart, Clock } from "lucide-react";
import {
  NAV_LINKS,
  LEGAL_LINKS,
  INSTAGRAM_LINK,
  INSTAGRAM_HANDLE,
  EMAIL,
  LOCATION,
  AVAILABILITY_HOURS,
  CABINET_AREA
} from "@/lib/constants";
import PrivacyBadge from "@/components/PrivacyBadge";

export default function Footer() {
  return (
    <footer className="bg-cream noise-overlay mt-auto">
      <div className="container-site py-20 md:py-24">
        {/* Motivational line — SKILL #43 */}
        <div className="mb-16 pb-16 border-b border-ink/10 text-center">
          <p className="font-quote italic text-2xl md:text-3xl text-ink/70 max-w-2xl mx-auto leading-snug">
            „Curajul nu e absența fricii.<br />
            E să vorbim despre ea."
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-3xl text-ink">Gabriela Dumitru</h3>
            <p className="eyebrow mt-2">Psiholog Clinician & Sexolog</p>
            <p className="mt-6 max-w-sm text-ink/70 leading-relaxed">
              Un spațiu unde vorbim deschis despre ce alții tac. Intimitate fără tabuuri.
              Minte liberă. Viață autentică.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <PrivacyBadge />
              <PrivacyBadge text="Psiholog licențiat" />
            </div>

            {/* SKILL #90, #91, #92 — Inclusivity statement */}
            <p className="mt-6 text-sm text-ink/60 leading-relaxed max-w-sm">
              Toate identitățile, orientările și formele de relație sunt binevenite.
              Lucrez cu adulți (18+), indiferent de background. 🏳️‍🌈
            </p>
          </div>

          <nav aria-label="Navigare principală" className="lg:col-span-3">
            <h4 className="eyebrow mb-5">Navigare</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="cursor-warm text-ink/70 hover:text-gold-dark transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Legal */}
            <h4 className="eyebrow mt-8 mb-5">Informații</h4>
            <ul className="space-y-3">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="cursor-warm text-sm text-ink/60 hover:text-ink transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <address className="lg:col-span-4 not-italic">
            <h4 className="eyebrow mb-5">Contact</h4>
            <ul className="space-y-4 text-ink/70">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 text-gold-dark flex-shrink-0" aria-hidden />
                <span>
                  {LOCATION}
                  <span className="block text-sm text-ink/50 mt-0.5">{CABINET_AREA}</span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={18} className="mt-0.5 text-gold-dark flex-shrink-0" aria-hidden />
                <span>
                  {AVAILABILITY_HOURS}
                  <span className="block text-sm text-ink/50 mt-0.5">
                    Răspund mesajelor în 24h
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 text-gold-dark flex-shrink-0" aria-hidden />
                <a
                  href={`mailto:${EMAIL}`}
                  className="cursor-warm hover:text-ink transition-colors"
                  aria-label={`Trimite email la ${EMAIL}`}
                >
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Instagram size={18} className="mt-0.5 text-gold-dark flex-shrink-0" aria-hidden />
                <a
                  href={INSTAGRAM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-warm hover:text-ink transition-colors"
                  aria-label={`Instagram ${INSTAGRAM_HANDLE} (link se deschide în tab nou)`}
                >
                  {INSTAGRAM_HANDLE}
                </a>
              </li>
            </ul>
          </address>
        </div>

        {/* Professional memberships — SKILL #25, #26, #146 */}
        <div className="mt-16 pt-10 border-t border-ink/10">
          <p className="eyebrow text-ink/40 text-center mb-6">
            Verificări & apartenențe profesionale
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-ink/50">
            <span className="inline-flex items-center gap-2 text-xs font-heading uppercase tracking-[0.2em]">
              <ShieldCheck size={14} className="text-gold-dark" aria-hidden />
              Colegiul Psihologilor · RO
            </span>
            <span className="inline-flex items-center gap-2 text-xs font-heading uppercase tracking-[0.2em]">
              <Heart size={14} className="text-gold-dark" aria-hidden />
              Congres Psihologie Clinică 2024
            </span>
            <span className="inline-flex items-center gap-2 text-xs font-heading uppercase tracking-[0.2em]">
              Supervizare clinică continuă
            </span>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-ink/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-sm text-ink/50">
            © {new Date().getFullYear()} Gabriela Dumitru. Toate drepturile rezervate.
          </p>
          <p className="text-xs text-ink/40 max-w-md md:text-right">
            Terapia nu înlocuiește asistența medicală de urgență sau tratamentul
            psihiatric prescris.
          </p>
        </div>
      </div>
    </footer>
  );
}
