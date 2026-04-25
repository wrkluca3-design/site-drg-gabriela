import { ArrowRight, Sparkles, CircleDot, Compass, Footprints, Flag } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PrivacyBadge from "@/components/PrivacyBadge";
import ReadingTime from "@/components/ReadingTime";
import { WHATSAPP_LINK } from "@/lib/constants";

// SKILL #84 — Informed consent preview page
// SKILL #116 — What to expect timeline
// SKILL #52 — Reading time
export const metadata = {
  title: "Ce să aștepți",
  description:
    "Cum arată prima sesiune, ce facem în săptămânile următoare, când încheiem. O hartă clară a procesului terapeutic.",
  alternates: { canonical: "/ce-sa-astepti" }
};

// SKILL #116 — Visual timeline
const timeline = [
  {
    icon: CircleDot,
    phase: "Sesiunea 1",
    title: "Ne cunoaștem",
    body: "Îmi spui ce te aduce. Îți spun cum lucrez. Decidem împreună dacă simți că e locul potrivit. Fără temă de casă, fără presiune."
  },
  {
    icon: Compass,
    phase: "Sesiunile 2 – 5",
    title: "Evaluare & orientare",
    body: "Explorăm împreună ce ține blocajul. Identificăm tipare. Începem să testăm instrumente concrete — și vedem ce funcționează pentru tine."
  },
  {
    icon: Footprints,
    phase: "Sesiunile 6 +",
    title: "Lucru activ",
    body: "Aplicăm ce am găsit. Ajustăm. Exersăm între sesiuni. Observăm ce se schimbă în viața reală — nu doar în cabinet."
  },
  {
    icon: Flag,
    phase: "Final",
    title: "Consolidare & încheiere",
    body: "Când tu simți că e timpul — sau când consider că ai deja instrumentele — închidem. Nu te țin în terapie mai mult decât ai nevoie. Rămâi cu un kit al tău."
  }
];

const principles = [
  {
    title: "Tu conduci ritmul",
    body: "Nu te grăbesc și nu te rețin. Mergem în viteza în care poți integra ce lucrăm."
  },
  {
    title: "Pauze sunt normale",
    body: "Poți lua pauze între sesiuni, poți reveni mai târziu. Viața nu e liniară, nici terapia."
  },
  {
    title: "Feedback e bine-venit",
    body: "Dacă ceva nu funcționează, spune-mi. Ajustăm. Nu te judec pentru că ai nevoi diferite."
  }
];

export default function CeSaAsteptiPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-warm-gradient noise-overlay">
        <div className="container-site py-24 md:py-32">
          <div className="mx-auto max-w-3xl">
            <FadeIn>
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow">Ce să aștepți</span>
                <ReadingTime minutes={4} />
              </div>
            </FadeIn>
            <FadeIn delay={0.08}>
              <h1 className="h-display mt-6 text-ink">
                Cum arată<br />
                <span className="emph-strong italic">drumul nostru.</span>
              </h1>
            </FadeIn>
            <FadeIn delay={0.16}>
              <p className="mt-8 text-lg md:text-xl text-ink/70 leading-relaxed">
                Nu cred în surprize când vine vorba de terapie. Ai dreptul să știi exact
                ce facem, cât durează, ce se întâmplă între sesiuni. Pagina asta răspunde
                la întrebările pe care le am eu pentru un psiholog, dacă aș fi tu.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="mx-auto max-w-4xl">
            <FadeIn>
              <div className="mb-14">
                <span className="eyebrow">Timeline</span>
                <h2 className="h-section mt-4 text-ink">
                  Patru <span className="emph">etape,</span> fără grabă.
                </h2>
              </div>
            </FadeIn>

            <ol className="relative">
              {/* vertical line */}
              <div className="absolute left-6 top-6 bottom-6 w-px bg-gold/30" aria-hidden />

              {timeline.map((step, i) => (
                <FadeIn key={step.title} delay={0.08 * i}>
                  <li className="relative pl-20 pb-12 last:pb-0">
                    <span
                      className="absolute left-0 flex h-12 w-12 items-center justify-center rounded-full bg-white border-2 border-gold text-gold-dark"
                      aria-hidden
                    >
                      <step.icon size={18} strokeWidth={1.75} />
                    </span>
                    <span className="eyebrow text-gold-dark">{step.phase}</span>
                    <h3 className="mt-2 font-display text-2xl md:text-3xl text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-ink/70 leading-[1.75]">{step.body}</p>
                  </li>
                </FadeIn>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="section-padding bg-mist">
        <div className="container-site">
          <div className="mx-auto max-w-4xl">
            <FadeIn>
              <h2 className="h-section text-ink mb-12">
                Trei principii pe care<br />
                le <span className="emph">respect mereu.</span>
              </h2>
            </FadeIn>

            <div className="grid gap-6 md:grid-cols-3">
              {principles.map((p, i) => (
                <FadeIn key={p.title} delay={0.08 * i}>
                  <div className={`rounded-3xl bg-white p-7 h-full ${i === 1 ? "md:mt-6" : ""}`}>
                    <span className="font-display text-4xl text-gold/50">0{i + 1}</span>
                    <h3 className="mt-3 font-heading text-lg text-ink">{p.title}</h3>
                    <p className="mt-3 text-ink/70 leading-relaxed">{p.body}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="container-site text-center">
          <FadeIn>
            <Sparkles className="mx-auto text-gold-dark breathe" size={28} />
          </FadeIn>
          <FadeIn delay={0.08}>
            <h2 className="h-section mt-6 text-ink max-w-2xl mx-auto">
              Acum știi ce urmează.<br />
              <span className="emph">Hai să începem.</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.16}>
            <div className="mt-10 flex flex-col items-center gap-4">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary cursor-warm"
                aria-label="Programează consultație prin WhatsApp"
              >
                Programează prima sesiune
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
