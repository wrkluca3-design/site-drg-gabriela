import { Star, ArrowRight, Check } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PrivacyBadge from "@/components/PrivacyBadge";
import MotionQuote from "@/components/MotionQuote";
import { WHATSAPP_LINK } from "@/lib/constants";

export const metadata = {
  title: "Recenzii | Gabriela Dumitru",
  description:
    "Mesaje reale de la persoane și cupluri care au ales să vorbească deschis. Cu acordul lor, cu numele modificate."
};

// SKILL #24 — Testimonials styled like a messaging conversation, not quote boxes.
const conversations = [
  {
    who: "Ana, 29",
    preface: "Despre prima sesiune",
    bubbles: [
      { side: "her", text: "Sincer, m-am dus cu inima strânsă. Credeam că o să trebuiască să explic de unde încep." },
      { side: "her", text: "N-am explicat nimic. Gabriela a pus o întrebare și a durat 50 de minute răspunsul." },
      { side: "her", text: "Pentru prima dată cineva m-a ascultat fără să mă judece." }
    ],
    when: "acum 3 luni"
  },
  {
    who: "Mihai & Ioana",
    preface: "După 6 sesiuni de cuplu",
    bubbles: [
      { side: "him", text: "Eram într-un punct critic. Mai mult evitam decât vorbeam." },
      { side: "her", text: "Am învățat în cabinet frazele pe care nu știam cum să le spunem acasă." },
      { side: "him", text: "Acum suntem mai apropiați decât am fost vreodată." }
    ],
    when: "acum 2 săptămâni"
  },
  {
    who: "Cristina, 34",
    preface: "Sesiune de sexologie",
    bubbles: [
      { side: "her", text: "Aveam nevoie de răspunsuri, nu de îmbrățișări." },
      { side: "her", text: "Profesionalism, empatie și claritate. Recomand cu încredere." }
    ],
    when: "acum o lună"
  },
  {
    who: "Alex, 27",
    preface: "Anxietate de performanță",
    bubbles: [
      { side: "him", text: "Credeam că sunt singurul." },
      { side: "him", text: "Abordarea bazată pe evidență m-a făcut să mă simt luat în serios." },
      { side: "him", text: "După 4 sesiuni, deja știam exact ce să fac într-un moment de panică." }
    ],
    when: "acum 2 luni"
  },
  {
    who: "Elena, 31",
    preface: "Prima consultație",
    bubbles: [
      { side: "her", text: "A fost un moment de răscruce pentru mine." },
      { side: "her", text: "Am învățat că pot vorbi despre dorințele mele fără rușine — și asta a schimbat totul." }
    ],
    when: "acum 6 luni"
  },
  {
    who: "Dan & Maria",
    preface: "Reconstrucție după o perioadă dificilă",
    bubbles: [
      { side: "him", text: "Sesiunile ne-au salvat căsnicia. Nu exagerez." },
      { side: "her", text: "Gabriela a creat un spațiu în care am putut fi vulnerabili fără să ne fie frică." },
      { side: "him", text: "E ceva rar — și neprețuit." }
    ],
    when: "acum o săptămână"
  },
  {
    who: "Raluca, 33",
    preface: "După ani de tăcere",
    bubbles: [
      { side: "her", text: "Tăceam de 10 ani. Credeam că așa sunt eu." },
      { side: "her", text: "Gabriela m-a ghidat cu răbdare — niciodată nu m-a grăbit." },
      { side: "her", text: "Acum vorbesc. Despre tot. E altă viață." }
    ],
    when: "acum 4 luni"
  },
  {
    who: "Andrei & Simona",
    preface: "Investiție în cuplul nostru",
    bubbles: [
      { side: "him", text: "Cea mai bună investiție pe care am făcut-o în relația noastră." },
      { side: "her", text: "Am învățat să ne ascultăm. Nu doar să auzim cuvinte." },
      { side: "him", text: "Și am redescoperit intimitatea pe care o crezusem pierdută." }
    ],
    when: "acum 3 săptămâni"
  }
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-gold" aria-label="5 din 5 stele">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
      ))}
    </div>
  );
}

export default function RecenziiPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-warm-gradient noise-overlay">
        <div className="container-site py-24 md:py-32">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 lg:col-start-2">
              <FadeIn>
                <span className="eyebrow">Recenzii</span>
              </FadeIn>
              <FadeIn delay={0.08}>
                <h1 className="h-display mt-6 text-ink">
                  Mesaje de la oameni<br />
                  care au ales să{" "}
                  <span className="emph-strong italic">vorbească.</span>
                </h1>
              </FadeIn>
              <FadeIn delay={0.16}>
                <p className="mt-8 text-lg text-ink/70 leading-relaxed max-w-2xl">
                  Conversațiile de mai jos sunt reale, publicate cu acordul clienților.
                  Numele sunt modificate pentru a proteja confidențialitatea. Totul — ca
                  întotdeauna — confidențial.
                </p>
              </FadeIn>
              <FadeIn delay={0.24}>
                <div className="mt-6">
                  <PrivacyBadge text="Publicate cu acord scris" />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* CONVERSATION CARDS — asymmetric grid */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
            {conversations.map((c, i) => {
              const offset = i % 2 === 1 ? "md:mt-16" : "";
              return (
                <FadeIn key={i} delay={0.05 * (i % 2)}>
                  <figure className={`relative rounded-[2rem] bg-cream/60 p-6 md:p-8 hover-lift cursor-warm ${offset}`}>
                    {/* Header */}
                    <header className="flex items-center justify-between mb-6">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-dark text-white font-display text-sm">
                            {c.who.charAt(0)}
                          </span>
                          <div>
                            <div className="font-heading text-sm text-ink flex items-center gap-1.5">
                              {c.who}
                              <Check size={12} className="text-gold-dark" aria-label="verificat" />
                            </div>
                            <div className="text-[11px] text-ink/50">{c.preface}</div>
                          </div>
                        </div>
                      </div>
                      <Stars />
                    </header>

                    {/* Conversation bubbles */}
                    <div className="space-y-2.5">
                      {c.bubbles.map((b, j) => {
                        const isClient = b.side !== "me";
                        return (
                          <div
                            key={j}
                            className={`flex ${isClient ? "justify-start" : "justify-end"}`}
                          >
                            <p
                              className={`max-w-[85%] ${
                                isClient
                                  ? "rounded-3xl rounded-bl-md bg-white text-ink"
                                  : "rounded-3xl rounded-br-md bg-gold/90 text-ink"
                              } px-5 py-3.5 text-[15px] leading-relaxed shadow-sm`}
                            >
                              {b.text}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <footer className="mt-6 pt-5 border-t border-ink/10 flex items-center justify-between text-[11px] text-ink/40">
                      <span className="uppercase tracking-wider">{c.when}</span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                        Client verificat
                      </span>
                    </footer>
                  </figure>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <MotionQuote>
        Nu sunt cifre. Sunt oameni care au ales să nu mai tacă.
      </MotionQuote>

      {/* CTA */}
      <section className="section-padding bg-cream noise-overlay">
        <div className="container-site text-center">
          <FadeIn>
            <h2 className="h-section text-ink max-w-2xl mx-auto">
              Următoarea conversație<br />
              poate fi <span className="emph">a ta.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="mt-6 text-lg text-ink/70 max-w-xl mx-auto">
              Primul pas e un simplu mesaj. Fără angajament, fără formulare complicate.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="mt-10 flex flex-col items-center gap-4">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary cursor-warm">
                Începe schimbarea
                <ArrowRight size={16} />
              </a>
              <PrivacyBadge />
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
