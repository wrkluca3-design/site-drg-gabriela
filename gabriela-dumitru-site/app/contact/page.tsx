import { Instagram, Mail, MapPin, MessageCircle, ChevronDown } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import MultiStepContactForm from "@/components/MultiStepContactForm";
import IntentButtons from "@/components/IntentButtons";
import PrivacyBadge from "@/components/PrivacyBadge";
import MotionQuote from "@/components/MotionQuote";
import {
  WHATSAPP_LINK,
  INSTAGRAM_LINK,
  INSTAGRAM_HANDLE,
  EMAIL,
  LOCATION
} from "@/lib/constants";

export const metadata = {
  title: "Contact | Gabriela Dumitru",
  description:
    "Hai să vorbim deschis. WhatsApp, email sau formular. Răspund în maxim 24h. 100% confidențial."
};

const faqs = [
  {
    q: "Cât durează o sesiune?",
    a: "50 de minute pentru individual și sexologie, 60 de minute pentru cuplu. Pentru prima întâlnire recomand să lași timp puțin mai mult — pentru că nu vrei să pleci cu o frază în gât."
  },
  {
    q: "Cât costă o sesiune?",
    a: "Discut prețurile în privat, individual. Scrie-mi pe WhatsApp ce format cauți (individual / cuplu / sexologie) și îți răspund cu detalii clare, fără surprize."
  },
  {
    q: "Online sau în cabinet?",
    a: "Amândouă funcționează — cercetarea confirmă că eficiența e echivalentă pentru majoritatea temelor. Tu alegi formatul în care te deschizi mai ușor. Pentru cuplu, prefer fizic când e posibil."
  },
  {
    q: "E confidențial?",
    a: "Da — 100%. Respect strict codul deontologic al profesiei. Nu discut cu nimeni despre clienți. Datele tale nu se folosesc pentru newsletter sau marketing."
  },
  {
    q: "Cât de repede răspunzi?",
    a: "Pe WhatsApp, de obicei în câteva ore în timpul zilei. Prin email sau formular — maxim 24h. Dacă e urgent, scrie direct pe WhatsApp."
  },
  {
    q: "Ce dacă nu ne potrivim?",
    a: "Sincer: se întâmplă. Prima sesiune e și despre asta — să verificăm dacă simți că e locul potrivit pentru tine. Dacă nu, îți recomand cu încredere un coleg. Nu e ego în joc, e rezultatul tău."
  }
];

export default function ContactPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-warm-gradient noise-overlay">
        <div className="container-site py-24 md:py-32">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 lg:col-start-2">
              <FadeIn>
                <span className="eyebrow">Contact</span>
              </FadeIn>
              <FadeIn delay={0.08}>
                <h1 className="h-display mt-6 text-ink">
                  Hai să vorbim <span className="emph-strong italic">deschis.</span>
                </h1>
              </FadeIn>
              <FadeIn delay={0.16}>
                <p className="mt-8 text-lg md:text-xl text-ink/70 leading-relaxed max-w-2xl">
                  Alege canalul care ți se potrivește cel mai bine. WhatsApp e cel mai rapid,
                  formularul îți dă spațiu să te exprimi pe-ndelete. Oricare ar fi, ajunge la
                  mine — și îți răspund personal.
                </p>
              </FadeIn>
              <FadeIn delay={0.24}>
                <div className="mt-6 flex flex-wrap gap-2">
                  <PrivacyBadge text="100% confidențial" />
                  <PrivacyBadge text="Răspund în 24h" />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK INTENT */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-site">
          <div className="mx-auto max-w-4xl">
            <FadeIn>
              <div className="text-center mb-10">
                <h2 className="font-display text-2xl md:text-3xl text-ink">
                  Știi deja ce cauți? Mergem direct pe <span className="emph">WhatsApp.</span>
                </h2>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <IntentButtons />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CONTACT + FORM */}
      <section className="section-padding bg-mist">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* LEFT - Info */}
            <div className="lg:col-span-5">
              <FadeIn>
                <span className="eyebrow">Sau direct, scurt</span>
              </FadeIn>
              <FadeIn delay={0.08}>
                <h2 className="h-section mt-4 text-ink">
                  Canalele<br />
                  <span className="emph">mele.</span>
                </h2>
              </FadeIn>

              <div className="mt-10 space-y-4">
                <FadeIn delay={0.12}>
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-warm group flex items-start gap-4 rounded-2xl bg-white p-6 hover-lift"
                  >
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-cream text-[#25D366]">
                      <MessageCircle size={22} strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="eyebrow">WhatsApp</div>
                      <div className="mt-1 font-heading text-lg text-ink group-hover:text-gold-dark transition-colors">
                        +40 XXX XXX XXX
                      </div>
                      <div className="mt-1 text-sm text-ink/60">
                        Cel mai rapid. Răspund pe zi.
                      </div>
                    </div>
                  </a>
                </FadeIn>

                <FadeIn delay={0.18}>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="cursor-warm group flex items-start gap-4 rounded-2xl bg-white p-6 hover-lift"
                  >
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-cream text-gold-dark">
                      <Mail size={22} strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="eyebrow">Email</div>
                      <div className="mt-1 font-heading text-lg text-ink group-hover:text-gold-dark transition-colors">
                        {EMAIL}
                      </div>
                      <div className="mt-1 text-sm text-ink/60">Răspund în 24h.</div>
                    </div>
                  </a>
                </FadeIn>

                <FadeIn delay={0.24}>
                  <a
                    href={INSTAGRAM_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-warm group flex items-start gap-4 rounded-2xl bg-white p-6 hover-lift"
                  >
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-cream text-gold-dark">
                      <Instagram size={22} strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="eyebrow">Instagram</div>
                      <div className="mt-1 font-heading text-lg text-ink group-hover:text-gold-dark transition-colors">
                        {INSTAGRAM_HANDLE}
                      </div>
                      <div className="mt-1 text-sm text-ink/60">Conținut și evenimente.</div>
                    </div>
                  </a>
                </FadeIn>

                <FadeIn delay={0.3}>
                  <div className="flex items-start gap-4 rounded-2xl bg-white p-6">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-cream text-gold-dark">
                      <MapPin size={22} strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="eyebrow">Locație</div>
                      <div className="mt-1 font-heading text-lg text-ink">{LOCATION}</div>
                      <div className="mt-1 text-sm text-ink/60">
                        Cabinet fizic & sesiuni online.
                      </div>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>

            {/* RIGHT - Multi-step Form */}
            <div className="lg:col-span-7">
              <FadeIn>
                <div className="rounded-[2rem] bg-white p-6 md:p-10 shadow-[0_32px_80px_-40px_rgba(26,26,26,0.12)]">
                  <MultiStepContactForm />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <MotionQuote>
        Nu trebuie să ai cuvintele potrivite. Cuvintele le găsim împreună.
      </MotionQuote>

      {/* FAQ */}
      <section className="section-padding bg-cream noise-overlay">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <div className="text-center mb-14">
              <FadeIn>
                <span className="eyebrow">Întrebări frecvente</span>
              </FadeIn>
              <FadeIn delay={0.08}>
                <h2 className="h-section mt-5 text-ink">
                  Răspunsuri la ce<br />
                  se întreabă <span className="emph">cel mai des.</span>
                </h2>
              </FadeIn>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <FadeIn key={faq.q} delay={0.04 * i}>
                  <details className="group rounded-2xl bg-white p-6 md:p-7">
                    <summary className="flex items-center justify-between gap-4 list-none font-heading text-base md:text-lg text-ink cursor-warm">
                      <span>{faq.q}</span>
                      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-cream text-gold-dark transition-transform duration-500 group-open:rotate-180">
                        <ChevronDown size={16} strokeWidth={2} />
                      </span>
                    </summary>
                    <p className="mt-5 text-ink/70 leading-[1.75]">{faq.a}</p>
                  </details>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.3}>
              <div className="mt-12 text-center">
                <PrivacyBadge text="Verificat · Colegiul Psihologilor din România" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
