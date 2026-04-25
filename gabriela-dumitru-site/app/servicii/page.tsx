import {
  User,
  Users,
  MessageCircleHeart,
  Flower2,
  ShieldCheck,
  Calendar,
  Clock,
  MapPin,
  ArrowRight,
  ChevronDown
} from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PrivacyBadge from "@/components/PrivacyBadge";
import MotionQuote from "@/components/MotionQuote";
import { WHATSAPP_LINK } from "@/lib/constants";

export const metadata = {
  title: "Servicii | Gabriela Dumitru",
  description:
    "Terapie individuală, de cuplu, consiliere sexologică, sesiuni dedicate pentru femei și bărbați, workshops. Metode bazate pe evidență clinică."
};

// SKILL #10 + #11 — Each service opens with a rhetorical question + scenarios
const services = [
  {
    icon: User,
    title: "Terapie individuală",
    question: "Nu te mai recunoști și nu știi de ce?",
    lead: "Pentru tine, dacă simți că te-ai pierdut undeva pe drum și vrei să te regăsești.",
    bullets: [
      "Anxietate care apare fără motiv clar",
      "Libido scăzut care te îngrijorează",
      "Dificultăți sexuale fără cauză medicală",
      "Relația complicată cu propriul corp"
    ],
    method: "TCC · Sexologie clinică",
    duration: "50 min",
    format: "Online sau București"
  },
  {
    icon: Users,
    title: "Terapie de cuplu",
    question: "E liniște prea lungă între voi?",
    lead: "Pentru voi doi, când conversațiile au devenit rare — sau pline de fric­țiune.",
    bullets: [
      "Comunicare care s-a blocat undeva",
      "Trecerea peste o infidelitate",
      "Dorințe sexuale care nu se mai întâlnesc",
      "Redescoperirea intimității pierdute"
    ],
    method: "EFT · Abordare centrată pe emoții",
    duration: "60 min",
    format: "Online sau București"
  },
  {
    icon: MessageCircleHeart,
    title: "Consiliere sexologică",
    question: "Ai întrebări pe care nu le-ai putut spune cu voce tare?",
    lead: "Pentru momentele în care ai nevoie de răspunsuri — clare, fără jenă, fără clișee.",
    bullets: [
      "Educație sexuală pentru adulți",
      "Explorarea dorințelor și fantasmelor",
      "Dezbateri despre preferințe în cuplu",
      "Sănătate sexuală în sens larg"
    ],
    method: "Sexologie clinică · Psihoeducație",
    duration: "50 min",
    format: "Online sau București"
  },
  {
    icon: Flower2,
    title: "Sesiuni pentru femei",
    question: "Simți că ceva din tine așteaptă să fie ascultat?",
    lead: "Pentru femei care vor să-și redescopere vocea — în cabinet, în dormitor, în viață.",
    bullets: [
      "Libido care s-a pierdut undeva",
      "Orgasm, plăcere, conectare cu corpul",
      "Anxietate în contexte intime",
      "Relația cu imaginea corpului"
    ],
    method: "TCC · Mindfulness-based sex therapy",
    duration: "50 min",
    format: "Online sau București"
  },
  {
    icon: ShieldCheck,
    title: "Sesiuni pentru bărbați",
    question: "Porți anxietate în loc de încredere?",
    lead: "Pentru bărbați care și-au pierdut certitudinea — și vor să o recâștige fără rușine.",
    bullets: [
      "Anxietate de performanță",
      "Ejaculare prematură",
      "Disfuncție erectilă (cauză psihologică)",
      "Încredere sexuală și relațională"
    ],
    method: "TCC · Terapie sexuală comportamentală",
    duration: "50 min",
    format: "Online sau București"
  },
  {
    icon: Calendar,
    title: "Workshops & Evenimente",
    question: "Vrei să înveți fără să fii singur(ă)?",
    lead: "Sesiuni de grup, evenimente educaționale și întâlniri care normalizează conversația.",
    bullets: [
      "Workshops tematice (intimitate, comunicare)",
      "Întâlniri open despre dorință și plăcere",
      "Grupuri de suport moderate",
      "Următorul eveniment — pe Instagram"
    ],
    method: "Psihoeducație · Facilitare grup",
    duration: "Variabil",
    format: "Fizic & online"
  }
];

export default function ServiciiPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-warm-gradient noise-overlay">
        <div className="container-site py-24 md:py-32">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 lg:col-start-2">
              <FadeIn>
                <span className="eyebrow">Servicii</span>
              </FadeIn>
              <FadeIn delay={0.08}>
                <h1 className="h-display mt-6 text-ink">
                  Șase drumuri —<br />
                  <span className="emph">un singur scop.</span>
                </h1>
              </FadeIn>
              <FadeIn delay={0.16}>
                <p className="mt-8 text-lg md:text-xl text-ink/70 leading-relaxed max-w-2xl">
                  Fiecare sesiune e construită în jurul tău, nu pe un plan rigid. Alegi
                  formatul, ritmul și tema. Eu aduc instrumentele — și siguranța că poți
                  spune orice.
                </p>
              </FadeIn>
              <FadeIn delay={0.24}>
                <div className="mt-8">
                  <PrivacyBadge text="Ce spui aici rămâne între noi" />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* GRID SERVICES — asymmetric */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
            {services.map((service, i) => {
              const offset = i % 2 === 1 ? "md:mt-16" : "";
              return (
                <FadeIn key={service.title} delay={0.05 * (i % 2)}>
                  <article className={`group h-full rounded-3xl border border-ink/5 bg-white p-8 md:p-10 hover-lift cursor-warm ${offset}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cream text-gold-dark transition-colors group-hover:bg-gold group-hover:text-white">
                        <service.icon size={24} strokeWidth={1.5} />
                      </div>
                      <span className="eyebrow text-ink/30">0{i + 1}</span>
                    </div>

                    <h3 className="mt-8 font-display text-3xl md:text-[2rem] text-ink leading-[1.15]">
                      {service.question}
                    </h3>

                    <p className="mt-4 text-ink/60 italic">{service.lead}</p>

                    <div className="mt-6 eyebrow text-ink/50">{service.title}</div>

                    <ul className="mt-4 space-y-3">
                      {service.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3 text-ink/75">
                          <span className="mt-2.5 h-1 w-6 flex-shrink-0 rounded-full bg-gold" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 pt-6 border-t border-ink/5 flex flex-wrap gap-4 text-xs text-ink/60">
                      <span className="inline-flex items-center gap-1.5 font-heading uppercase tracking-wider">
                        <Clock size={13} className="text-gold-dark" />
                        {service.duration}
                      </span>
                      <span className="text-ink/20">·</span>
                      <span className="inline-flex items-center gap-1.5 font-heading uppercase tracking-wider">
                        <MapPin size={13} className="text-gold-dark" />
                        {service.format}
                      </span>
                    </div>

                    <div className="mt-3 eyebrow text-gold-dark">
                      Metodă · {service.method}
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <MotionQuote>
        Nu există „prea târziu". Există doar „nu încă".
      </MotionQuote>

      {/* PROGRESSIVE DISCLOSURE — SKILL #19: costs & session details revealed on click */}
      <section className="section-padding bg-mist">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <FadeIn>
              <h2 className="h-section text-ink text-center">
                Întrebările care<br />
                <span className="emph">se pun de obicei.</span>
              </h2>
            </FadeIn>

            <div className="mt-14 space-y-3">
              {[
                {
                  q: "Cum arată prima noastră întâlnire?",
                  a: "Prima sesiune e despre tine. Îmi spui ce te aduce, ce ai încercat până acum, ce îți dorești să se schimbe. Fără temă de casă, fără presiune. La final, îți spun sincer cum cred că te pot ajuta și decidem împreună dacă continuăm."
                },
                {
                  q: "Cât costă o sesiune?",
                  a: "Discut prețurile în privat, individual, pentru că fiecare situație e diferită și merită un răspuns personalizat. Scrie-mi pe WhatsApp ce format cauți (individual, cuplu, sexologie) și îți spun."
                },
                {
                  q: "Online sau în cabinet?",
                  a: "Amândouă funcționează. Pentru cuplu, fizic e adesea mai valoros. Pentru individual, online e la fel de eficient — cercetarea confirmă asta. Tu alegi ce te ajută să te deschizi mai ușor."
                },
                {
                  q: "Ce spun aici rămâne între noi?",
                  a: "Da. Respect strict codul deontologic al profesiei. Nu discut cu nimeni despre clienți — nici la întâlniri cu prieteni, nici pe rețelele sociale, niciodată. Confidențialitatea e fundamentul oricărei terapii reale."
                },
                {
                  q: "Cât durează, cât de des?",
                  a: "Depinde de ce aduci. Unele teme se clarifică în 4–6 sesiuni. Altele cer mai mult. De obicei începem săptămânal, apoi rărim. Nu te țin în terapie mai mult decât ai nevoie."
                }
              ].map((faq, i) => (
                <FadeIn key={faq.q} delay={0.04 * i}>
                  <details className="group rounded-2xl bg-white p-6 md:p-7">
                    <summary className="flex items-center justify-between gap-4 list-none font-heading text-base md:text-lg text-ink cursor-warm">
                      <span>{faq.q}</span>
                      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-cream text-gold-dark transition-transform group-open:rotate-180">
                        <ChevronDown size={16} strokeWidth={2} />
                      </span>
                    </summary>
                    <p className="mt-5 text-ink/70 leading-[1.75]">{faq.a}</p>
                  </details>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
