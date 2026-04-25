import FadeIn from "@/components/FadeIn";
import ReadingTime from "@/components/ReadingTime";
import { WHATSAPP_LINK } from "@/lib/constants";

// SKILL #74 — Termeni de serviciu
// SKILL #75 — Cancellation policy transparentă
// SKILL #93 — Pricing transparency philosophy
// SKILL #95 — Payment methods clear
// SKILL #117 — Session format variety
// SKILL #148, #149 — Conflict of interest + termination
export const metadata = {
  title: "Termeni & Anulări",
  description: "Termenii în care lucrăm împreună: anulări, plată, limite profesionale, încheierea terapiei.",
  alternates: { canonical: "/termeni" }
};

const sections = [
  {
    id: "sesiuni",
    title: "Tipuri de sesiuni & durată",
    body: [
      "Individual: 50 de minute. Cuplu: 60 de minute. Consiliere sexologică: 50 de minute.",
      "Sesiunile se desfășoară online (Zoom / Google Meet) sau la cabinet în București. Tu alegi formatul; îl poți schimba de la o sesiune la alta."
    ]
  },
  {
    id: "preturi",
    title: "Prețuri",
    body: [
      "Nu public prețuri pe site pentru că fiecare format are tarif diferit și prefer să-ți spun direct ce se potrivește situației tale. Scrie-mi pe WhatsApp tipul de consultație și îți răspund cu tariful clar.",
      "Oferă tarife diferențiate pentru pachete multi-sesiune și, la cerere, pentru studenți. Întreabă fără jenă."
    ]
  },
  {
    id: "plata",
    title: "Cum plătești",
    body: [
      "Plata se face la finalul fiecărei sesiuni sau, pentru sesiunile online, prin transfer bancar cu 24h înainte.",
      "Metode acceptate: card (POS la cabinet), transfer bancar, cash. Emit chitanță sau factură la cerere."
    ]
  },
  {
    id: "anulari",
    title: "Anulări & reprogramări",
    body: [
      "Cu minim 24h înainte de sesiune: anulare gratuită, reprogramare fără cost.",
      "Sub 24h: se reține 50% din tarif, deoarece intervalul rămâne blocat în agendă.",
      "Neprezentare fără anunț: se reține tariful integral.",
      "Dacă eu trebuie să anulez în ultimul moment (excepție), reprogramăm gratuit și îți ofer o reducere la sesiunea următoare."
    ]
  },
  {
    id: "confidentialitate",
    title: "Confidențialitate",
    body: [
      "Ce discutăm rămâne între noi. Respect strict codul deontologic al Colegiului Psihologilor din România.",
      "Excepție (obligație legală): situații în care viața ta sau a altcuiva e în pericol iminent. În astfel de cazuri, îți explic ce urmează să fac înainte să o fac.",
      "Notele de sesiune sunt păstrate în siguranță, cifrate digital, și nu sunt accesibile nimănui altcuiva."
    ]
  },
  {
    id: "limite",
    title: "Limite profesionale",
    body: [
      "Nu lucrez cu: membri ai familiei, prieteni apropiați, colaboratori în alte contexte profesionale. Păstrarea rolului e ce te protejează.",
      "Între sesiuni, răspund mesajelor în zilele lucrătoare (luni–vineri, 10:00–18:00). Dacă e urgent, folosește resursele de criză din footer.",
      "Nu sunt psihiatru. Pentru prescripții medicamentoase te pot orienta către un coleg."
    ]
  },
  {
    id: "incheiere",
    title: "Încheierea terapiei",
    body: [
      "Terapia se încheie când tu simți că ai ce-ți trebuie, sau când eu consider că nu mai pot ajuta în mod util. În ambele cazuri, discutăm încheierea în cel puțin o sesiune finală de consolidare.",
      "Poți întrerupe terapia în orice moment, fără să-mi datorezi o explicație — dar aș aprecia un mesaj scurt ca să știu."
    ]
  },
  {
    id: "plangeri",
    title: "Nemulțumiri",
    body: [
      "Dacă ceva nu funcționează, spune-mi direct — preferabil în sesiune. Lucrăm împreună să ajustăm.",
      "Dacă preferi o cale oficială, poți sesiza Colegiul Psihologilor din România (copsi.ro)."
    ]
  }
];

export default function TermeniPage() {
  return (
    <>
      <section className="bg-warm-gradient noise-overlay">
        <div className="container-site py-24 md:py-32">
          <div className="mx-auto max-w-3xl">
            <FadeIn>
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow">Termeni & Anulări</span>
                <ReadingTime minutes={6} />
              </div>
            </FadeIn>
            <FadeIn delay={0.08}>
              <h1 className="h-display mt-6 text-ink">
                Termenii în care<br />
                <span className="emph-strong italic">lucrăm împreună.</span>
              </h1>
            </FadeIn>
            <FadeIn delay={0.16}>
              <p className="mt-8 text-lg text-ink/70 leading-relaxed">
                Clar, scurt, fără legalese. Dacă ceva nu e limpede după ce citești, scrie-mi
                și îți explic.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            {/* TOC */}
            <FadeIn>
              <nav aria-label="Cuprins" className="mb-14 rounded-2xl bg-cream/60 p-6">
                <p className="eyebrow mb-3 text-ink/50">Cuprins</p>
                <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="cursor-warm text-sm text-ink/70 hover:text-gold-dark transition-colors"
                      >
                        {String(i + 1).padStart(2, "0")}. {s.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </FadeIn>

            <div className="space-y-14">
              {sections.map((s, i) => (
                <FadeIn key={s.id} delay={0.04 * i}>
                  <article id={s.id} className="scroll-mt-28">
                    <div className="flex items-baseline gap-4 mb-4">
                      <span className="font-display text-3xl text-gold/50">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h2 className="font-display text-2xl md:text-3xl text-ink">
                        {s.title}
                      </h2>
                    </div>
                    <div className="pl-10 space-y-4">
                      {s.body.map((p, j) => (
                        <p key={j} className="text-ink/75 leading-[1.75]">
                          {p}
                        </p>
                      ))}
                    </div>
                  </article>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.2}>
              <div className="mt-16 rounded-3xl bg-cream/60 p-8 text-center">
                <p className="font-quote italic text-lg text-ink/70 leading-relaxed">
                  „Termenii există pentru a proteja relația noastră, nu ca să o
                  complice. Dacă simți că ceva e neclar, întreabă."
                </p>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost mt-6 cursor-warm"
                >
                  Întreabă pe WhatsApp
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
