import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Award,
  BookOpen,
  Laptop,
  BadgeCheck
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import IntentButtons from "@/components/IntentButtons";
import PrivacyBadge from "@/components/PrivacyBadge";
import MotionQuote from "@/components/MotionQuote";
import AnimatedMesh from "@/components/AnimatedMesh";
import { WHATSAPP_LINK } from "@/lib/constants";

// SKILL #10 + #11 — Rhetorical questions + specific scenarios, not generic benefits.
const scenarios = [
  {
    question: "Te trezești și primul gând e anxietatea?",
    scenario:
      "Inima bate repede înainte să-ți dai seama de ce. Minte care aleargă la scenarii. Un nod la stomac când te gândești la seara în care tu și partenerul(a) ați rămas singuri.",
    takeaway: "Înțelegem ce hrănește anxietatea și construim instrumente pe care le poți folosi chiar atunci, în moment."
  },
  {
    question: "Simți că scânteia s-a stins — și nu știi de ce?",
    scenario:
      "Nu te mai recunoști. Corpul nu mai răspunde ca înainte. Eviți atingerea pentru că nu vrei să promiți ceva ce nu simți. Și te întrebi dacă te-ai stricat.",
    takeaway: "Nu te-ai stricat. Căutăm împreună cauza — fiziologică, emoțională, relațională — și un drum clar înapoi către tine."
  },
  {
    question: "Te blochezi exact când ai vrea să fii cel mai deschis(ă)?",
    scenario:
      "Vocea care te judecă se pornește când ar trebui să te relaxezi. Frica de performanță. Frica de a nu fi „suficient(ă)”. Tăcerea care se așterne după.",
    takeaway: "Lucrăm în cabinet ce s-ar bloca în dormitor — fără judecată, cu tehnici validate clinic."
  }
];

const trust = [
  {
    icon: Award,
    label: "Organizator Congres Național de Psihologie Clinică",
    sub: "2024"
  },
  {
    icon: BookOpen,
    label: "Specializare în terapie de cuplu & sexologie",
    sub: "Formare continuă"
  },
  {
    icon: Laptop,
    label: "Consultații în București și online",
    sub: "Flexibilitate completă"
  }
];

export default function HomePage() {
  return (
    <>
      {/* HERO — asymmetric, with noise and warm gradient */}
      <section className="relative overflow-hidden bg-warm-gradient noise-overlay">
        <div className="absolute inset-0 pointer-events-none">
          <div className="breathe absolute -top-32 -left-20 h-[32rem] w-[32rem] rounded-full bg-gold/20 blur-3xl" />
          <div className="breathe absolute -bottom-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-gold-dark/15 blur-3xl" style={{ animationDelay: "2s" }} />
        </div>

        <div className="container-site relative py-28 md:py-36 lg:py-44">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Off-center content — not dead center AI-grid */}
            <div className="lg:col-span-8 lg:col-start-2">
              <FadeIn>
                <div className="flex flex-wrap items-center gap-3 mb-8">
                  <span className="eyebrow">Psiholog Clinician & Sexolog · București</span>
                  <PrivacyBadge />
                </div>
              </FadeIn>

              <FadeIn delay={0.08}>
                {/* SKILL #2 — emotional typography: mix of weights + italic accents */}
                <h1 className="h-display text-ink">
                  Intimitate fără{" "}
                  <span className="emph-strong italic">tabuuri.</span>
                  <br />
                  Minte <span className="emph">liberă.</span>
                  <br />
                  <span className="text-ink/80">Viață autentică.</span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.18}>
                <p className="mt-10 max-w-xl text-lg md:text-xl text-ink/70 leading-[1.75]">
                  Te susțin să-ți regăsești dorința și să vorbești deschis despre ce alții
                  tac. Fără judecată, fără rușine — doar claritate, instrumente care
                  funcționează și cineva care te ascultă complet.
                </p>
              </FadeIn>

              <FadeIn delay={0.28}>
                <div className="mt-12 flex flex-col sm:flex-row items-start gap-4">
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary cursor-warm">
                    Fac primul pas
                    <ArrowRight size={16} />
                  </a>
                  <Link href="/servicii" className="btn-secondary cursor-warm">
                    Vezi cum lucrăm
                  </Link>
                </div>
              </FadeIn>

              <FadeIn delay={0.38}>
                <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink/50">
                  <span className="inline-flex items-center gap-2">
                    <BadgeCheck size={14} className="text-gold-dark" />
                    Psiholog licențiat · Colegiul Psihologilor
                  </span>
                  <span className="hidden sm:inline text-ink/20">·</span>
                  <span>Răspund în 24h pe WhatsApp</span>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* SKILL #10 — Rhetorical-question section, not "about therapy" headline */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="grid lg:grid-cols-12 gap-12 mb-16 md:mb-20">
            <div className="lg:col-span-5">
              <FadeIn>
                <span className="eyebrow">Poate te-ai recunoscut</span>
              </FadeIn>
              <FadeIn delay={0.08}>
                <h2 className="h-section mt-5 text-ink">
                  Dacă te regăsești aici,<br />
                  <span className="emph">nu ești singur(ă).</span>
                </h2>
              </FadeIn>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <FadeIn delay={0.15}>
                <p className="text-lg text-ink/70 leading-[1.75]">
                  Sunt teme cu care oamenii vin la mine în fiecare săptămână. Poate le-ai
                  trăit. Poate încă le trăiești. Oricum ar fi — există un drum înainte și
                  nu trebuie să-l parcurgi singur(ă).
                </p>
              </FadeIn>
            </div>
          </div>

          {/* Asymmetric card grid — middle card offset down */}
          <div className="grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
            {scenarios.map((item, i) => (
              <FadeIn key={item.question} delay={0.1 * i}>
                <div
                  className={`group h-full rounded-3xl bg-mist p-8 md:p-10 hover-lift cursor-warm ${
                    i === 1 ? "md:mt-12" : ""
                  }`}
                >
                  <span className="eyebrow text-ink/40">0{i + 1}</span>
                  <h3 className="mt-4 font-display text-2xl md:text-[1.75rem] text-ink leading-[1.2]">
                    {item.question}
                  </h3>
                  <p className="mt-5 text-ink/70 leading-relaxed italic">
                    {item.scenario}
                  </p>
                  <div className="mt-6 pt-6 border-t border-ink/5">
                    <p className="text-sm text-ink/80 leading-relaxed">
                      <span className="eyebrow text-gold-dark mr-2">Împreună</span>
                      {item.takeaway}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Motivational quote between sections */}
      <MotionQuote>
        Nu e despre a nu mai simți frică. E despre a nu mai fi singur(ă) cu ea.
      </MotionQuote>

      {/* SKILL #85, #88 — Romanian cultural stigma addressed directly.
          SKILL #90, #91, #92 — Inclusivity statement */}
      <section className="bg-mist">
        <div className="container-site py-20 md:py-24">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <FadeIn>
                <span className="eyebrow">Fără stigmă</span>
              </FadeIn>
              <FadeIn delay={0.08}>
                <h2 className="h-section mt-5 text-ink">
                  În România, e greu să vorbești despre sex.<br />
                  <span className="emph">Hai să schimbăm asta împreună.</span>
                </h2>
              </FadeIn>
              <FadeIn delay={0.16}>
                <div className="mt-8 space-y-4 text-ink/70 leading-[1.75]">
                  <p>
                    Nu — nu ești „nebun(ă)" dacă mergi la psiholog. Nu ești „slab(ă)"
                    dacă ai nevoie de ajutor. Nu ești „nepotrivit(ă)" dacă dorința ta e
                    altfel decât a vecinului.
                  </p>
                  <p>
                    Lucrez cu adulți (18+), de orice orientare, gen, formă de relație
                    sau background. 🏳️‍🌈 Cupluri căsătorite, parteneri de mult împreună,
                    poli, queer, oameni singuri care vor să se înțeleagă mai bine pe ei
                    înșiși. Toți binevenit(ă).
                  </p>
                </div>
              </FadeIn>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <FadeIn delay={0.2}>
                <div className="rounded-3xl bg-white p-7 space-y-4">
                  <p className="eyebrow text-gold-dark">Specializări</p>
                  {[
                    "Anxietate sexuală (femei & bărbați)",
                    "Disfuncții sexuale fără cauză medicală",
                    "Redescoperirea libidoului",
                    "Terapie de cuplu post-infidelitate",
                    "Comunicare intimă în cupluri de lungă durată",
                    "Explorarea dorinței & fantasmelor"
                  ].map((s) => (
                    <div key={s} className="flex items-start gap-3 text-sm">
                      <span className="mt-1.5 h-1 w-4 rounded-full bg-gold flex-shrink-0" />
                      <span className="text-ink/80">{s}</span>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="max-w-2xl mb-14">
            <FadeIn>
              <span className="eyebrow">De încredere</span>
            </FadeIn>
            <FadeIn delay={0.08}>
              <h2 className="h-section mt-5 text-ink">
                Experiență, nu promisiuni.
              </h2>
            </FadeIn>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {trust.map((item, i) => (
              <FadeIn key={item.label} delay={0.08 * i}>
                <div className="h-full rounded-3xl border border-ink/5 bg-cream p-8 hover-lift">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-gold-dark mb-6">
                    <item.icon size={20} strokeWidth={1.75} />
                  </div>
                  <p className="font-heading text-base text-ink leading-snug">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm text-ink/50">{item.sub}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA with intent qualifier + animated 3D mesh background */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-ink-warm noise-overlay px-8 py-24 md:px-16 md:py-28 text-center">
            {/* Subtle animated 3D mesh — Framer Motion, GPU-accelerated, respectă reduced-motion */}
            <AnimatedMesh className="opacity-70" />

            <div className="relative mx-auto max-w-3xl">
              <FadeIn>
                <Sparkles className="mx-auto text-gold breathe" size={32} />
              </FadeIn>
              <FadeIn delay={0.08}>
                <h2 className="h-section mt-8 text-white">
                  Primul pas e cel mai greu.<br />
                  <span className="emph text-gold">Îl facem împreună.</span>
                </h2>
              </FadeIn>
              <FadeIn delay={0.16}>
                <p className="mx-auto mt-6 max-w-xl text-lg text-white/70 leading-relaxed">
                  Scrie-mi pe WhatsApp. Fără formulare, fără angajament.
                  Doar o primă conversație în care-mi spui ce te aduce.
                </p>
              </FadeIn>
              <FadeIn delay={0.24}>
                <div className="mt-12 bg-white/95 rounded-3xl p-6 md:p-8">
                  <IntentButtons />
                </div>
              </FadeIn>
              <FadeIn delay={0.32}>
                <div className="mt-8">
                  <PrivacyBadge
                    text="Confidențial · Fără obligație · Răspund în 24h"
                    className="!bg-white/10 !text-white/70"
                  />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
