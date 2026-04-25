import { GraduationCap, Mic, Users, BookOpen, ArrowRight, Sparkles } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import PrivacyBadge from "@/components/PrivacyBadge";
import MotionQuote from "@/components/MotionQuote";
import { WHATSAPP_LINK } from "@/lib/constants";

export const metadata = {
  title: "Despre mine | Gabriela Dumitru",
  description:
    "Psiholog clinician și sexolog. Am ales această profesie pentru că fiecare om merită să fie înțeles, nu judecat."
};

const credentials = [
  {
    icon: GraduationCap,
    title: "Formare",
    body: "Psihologie clinică, specializare în sexologie clinică și terapie de cuplu. Formare continuă în psihoterapie cognitiv-comportamentală."
  },
  {
    icon: BookOpen,
    title: "Metode bazate pe evidență",
    body: "Lucrez cu TCC, abordare centrată pe emoții și sexologie clinică — metode validate științific, nu rețete virale."
  },
  {
    icon: Users,
    title: "Practică",
    body: "Consiliere individuală, terapie de cuplu și sesiuni dedicate pentru femei și bărbați, în cabinet și online."
  },
  {
    icon: Mic,
    title: "Recunoaștere profesională",
    body: "Organizator al Congresului Național de Psihologie Clinică, ediția 2024. Membru al comunității profesionale."
  }
];

const philosophy = [
  {
    title: "Bazată pe evidență",
    body: "Fără rețete „virale”. Folosesc abordări validate clinic — TCC, sexologie clinică, terapie centrată pe emoții."
  },
  {
    title: "Zero judecată",
    body: "Aduci ce ai pe suflet. Nimic nu e prea ciudat, prea rușinos sau „prea mult”. Ce spui rămâne între noi."
  },
  {
    title: "Cu rezultate",
    body: "Pleci de la fiecare sesiune cu ceva de aplicat — o tehnică, o frază, un exercițiu. Nu doar reflecție."
  }
];

export default function AboutPage() {
  return (
    <>
      {/* HERO — two-column with image placeholder */}
      <section className="relative overflow-hidden bg-warm-gradient noise-overlay">
        <div className="container-site py-24 md:py-32">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* LEFT — text */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              <FadeIn>
                <span className="eyebrow">Despre mine</span>
              </FadeIn>
              <FadeIn delay={0.08}>
                <h1 className="h-display mt-6 text-ink">
                  De la tăcere<br />
                  la <span className="emph-strong italic">conversații sincere.</span>
                </h1>
              </FadeIn>
              <FadeIn delay={0.16}>
                <p className="mt-8 text-lg md:text-xl text-ink/70 leading-relaxed max-w-xl">
                  Sunt Gabriela. Psiholog clinician și sexolog. Și cred — adânc — că
                  fiecare om merită să fie înțeles, nu judecat.
                </p>
              </FadeIn>
            </div>

            {/* RIGHT — image placeholder */}
            <div className="lg:col-span-5 order-1 lg:order-2">
              <FadeIn delay={0.12}>
                {/* TODO: Adaugă imaginea aici — drag & drop în public/images/about-hero.jpg */}
                <div
                  role="img"
                  aria-label="Fotografie Gabriela Dumitru (placeholder)"
                  className="relative mx-auto w-full max-w-[500px] aspect-[5/6] rounded-[2rem] bg-gradient-to-br from-ink/10 via-ink/5 to-ink/10 border border-ink/10 overflow-hidden shadow-[0_24px_60px_-20px_rgba(26,26,26,0.15)]"
                >
                  {/* Înlocuiește <div> de mai sus cu:
                      <Image
                        src="/images/about-hero.jpg"
                        alt="Gabriela Dumitru — psiholog & sexolog"
                        width={500}
                        height={600}
                        className="w-full h-full object-cover rounded-[2rem]"
                        priority
                      />
                  */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-ink/30">
                    <svg
                      className="w-16 h-16 mb-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      aria-hidden
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                    <span className="text-xs font-heading uppercase tracking-[0.2em]">
                      Fotografie
                    </span>
                    <span className="text-[10px] font-heading text-ink/25 mt-1">
                      public/images/about-hero.jpg
                    </span>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* POVESTE — SKILL #9: first person, direct to reader ("ție") */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="grid lg:grid-cols-12 gap-10">
            <aside className="lg:col-span-4 lg:sticky lg:top-28 self-start">
              <FadeIn>
                <span className="eyebrow">Povestea mea</span>
              </FadeIn>
              <FadeIn delay={0.08}>
                <h2 className="h-section mt-5 text-ink">
                  De ce<br />am ales<br />
                  <span className="emph">asta.</span>
                </h2>
              </FadeIn>
            </aside>

            <div className="lg:col-span-7 lg:col-start-6 prose-warm">
              <FadeIn>
                <p>
                  Am ales psihologia pentru că am crezut mereu că fiecare om merită să fie
                  înțeles — nu judecat, nu categorizat, nu grăbit spre o concluzie. În
                  România, încă rușinăm femei pentru că simt prea mult și bărbați pentru că
                  nu simt îndeajuns. Despre intimitate, vorbim în glumă sau în șoaptă. Rar
                  serios. Aproape niciodată cu tine.
                </p>
              </FadeIn>

              <FadeIn delay={0.1}>
                <p>
                  Am decis să schimb asta — măcar în cabinetul meu. Să creez un loc în care
                  poți vorbi liber despre dorință, frică, corp, relație. Un loc în care ce
                  aduci nu e niciodată „prea mult", ci întotdeauna un punct de plecare. Un
                  loc în care dacă tac, e pentru că te ascult, nu pentru că nu știu ce să
                  spun.
                </p>
              </FadeIn>

              <FadeIn delay={0.2}>
                <p>
                  În 2024 am fost onorată să fiu organizator al{" "}
                  <strong className="text-ink font-medium">
                    Congresului Național de Psihologie Clinică
                  </strong>{" "}
                  — un moment în care am văzut, dincolo de cabinet, cât de mult avem nevoie,
                  ca profesie, să vorbim mai clar, mai public, mai fără frică. Aceeași idee
                  o aduc și în sesiunile noastre: claritate, curaj, zero jargon.
                </p>
              </FadeIn>

              <FadeIn delay={0.3}>
                <p>
                  Lucrez cu oameni care vor mai mult decât supraviețuire în relație. Care
                  vor să înțeleagă de ce corpul lor reacționează așa. De ce tac când ar
                  vrea să vorbească. De ce fug când ar vrea să rămână. Dacă te regăsești
                  aici, e pentru că suntem deja la jumătatea drumului.
                </p>
              </FadeIn>

              <FadeIn delay={0.4}>
                <blockquote className="mt-12 border-l-2 border-gold pl-6 md:pl-8">
                  <p className="font-quote italic text-2xl md:text-3xl text-ink leading-snug">
                    „Nu sunt aici să te repar.<br />
                    Ești întreg(ă). Sunt aici să te însoțesc<br />
                    până redescoperi asta."
                  </p>
                </blockquote>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <MotionQuote>
        Ce nu spui cu voce tare, spune corpul pentru tine. Terapia e locul în care le
        aducem înapoi la aceeași masă.
      </MotionQuote>

      {/* CREDENȚIALE */}
      <section className="section-padding bg-mist">
        <div className="container-site">
          <div className="grid lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-5">
              <FadeIn>
                <span className="eyebrow">Pregătire</span>
              </FadeIn>
              <FadeIn delay={0.08}>
                <h2 className="h-section mt-5 text-ink">
                  Ce aduc cu mine<br />
                  <span className="emph">în cabinet.</span>
                </h2>
              </FadeIn>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {credentials.map((item, i) => (
              <FadeIn key={item.title} delay={0.05 * i}>
                <div className={`flex gap-5 rounded-3xl bg-white p-7 md:p-9 h-full hover-lift ${i === 1 ? "md:translate-y-6" : ""} ${i === 2 ? "md:-translate-y-4" : ""}`}>
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-cream text-gold-dark">
                    <item.icon size={20} strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-medium text-ink">{item.title}</h3>
                    <p className="mt-2 text-ink/70 leading-relaxed">{item.body}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.3}>
            <div className="mt-10 text-center">
              <span className="text-xs font-heading uppercase tracking-[0.2em] text-ink/40">
                Verificat · Colegiul Psihologilor din România
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FILOSOFIA */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="max-w-2xl mb-16">
            <FadeIn>
              <span className="eyebrow">Principii</span>
            </FadeIn>
            <FadeIn delay={0.08}>
              <h2 className="h-section mt-5 text-ink">
                Trei lucruri pe care<br />
                ți le <span className="emph">promit.</span>
              </h2>
            </FadeIn>
          </div>

          <div className="grid gap-8 md:grid-cols-3 md:gap-10">
            {philosophy.map((item, i) => (
              <FadeIn key={item.title} delay={0.1 * i}>
                <div className={`${i === 1 ? "md:mt-10" : ""}`}>
                  <span className="font-display text-6xl text-gold/40 leading-none">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-2xl md:text-3xl text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-ink/70 leading-[1.75]">{item.body}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cream noise-overlay">
        <div className="container-site py-24 md:py-28 text-center">
          <FadeIn>
            <Sparkles className="mx-auto text-gold-dark breathe" size={28} />
          </FadeIn>
          <FadeIn delay={0.08}>
            <h2 className="h-section mt-6 text-ink max-w-2xl mx-auto">
              Hai să ne cunoaștem.
            </h2>
          </FadeIn>
          <FadeIn delay={0.16}>
            <p className="mt-5 text-lg text-ink/70 max-w-xl mx-auto">
              Scrie-mi pe WhatsApp și stabilim o primă întâlnire — fizic în București sau
              online. Fără angajament, fără formulare.
            </p>
          </FadeIn>
          <FadeIn delay={0.24}>
            <div className="mt-10 flex flex-col items-center gap-4">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary cursor-warm">
                Sunt pregătit(ă)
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
