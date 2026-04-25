import FadeIn from "@/components/FadeIn";
import ReadingTime from "@/components/ReadingTime";
import { EMAIL } from "@/lib/constants";

// SKILL #73 — Privacy policy în limbaj uman (GDPR-compliant dar lizibil)
// SKILL #78 — Data retention clarity
// SKILL #79 — Right to deletion
export const metadata = {
  title: "Politica de confidențialitate",
  description: "Ce date colectez, de ce, cât timp le păstrez și cum le poți șterge. GDPR-compliant, dar scris în limbaj uman.",
  alternates: { canonical: "/politica-confidentialitate" }
};

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-warm-gradient noise-overlay">
        <div className="container-site py-24 md:py-32">
          <div className="mx-auto max-w-3xl">
            <FadeIn>
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow">Confidențialitate</span>
                <ReadingTime minutes={5} />
              </div>
            </FadeIn>
            <FadeIn delay={0.08}>
              <h1 className="h-display mt-6 text-ink">
                Datele tale,<br />
                <span className="emph-strong italic">pe scurt.</span>
              </h1>
            </FadeIn>
            <FadeIn delay={0.16}>
              <p className="mt-8 text-lg text-ink/70 leading-relaxed">
                Politica de confidențialitate explică ce date colectez, de ce, cât timp
                le păstrez și cum le poți șterge. Fără legalese. Dacă ceva e neclar,
                scrie-mi.
              </p>
            </FadeIn>
            <FadeIn delay={0.24}>
              <p className="mt-4 text-sm text-ink/50">
                Ultima actualizare: {new Date().toLocaleDateString("ro-RO", { year: "numeric", month: "long" })}
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="mx-auto max-w-3xl space-y-12 prose-warm">
            <FadeIn>
              <div>
                <h2 className="font-display text-2xl md:text-3xl text-ink mb-4">
                  Cine colectează datele
                </h2>
                <p>
                  Datele sunt colectate și procesate de Gabriela Dumitru PFA, cu sediul în
                  București, România. Eu sunt singura persoană care le accesează.
                </p>
              </div>
            </FadeIn>

            <FadeIn>
              <div>
                <h2 className="font-display text-2xl md:text-3xl text-ink mb-4">
                  Ce date colectez
                </h2>
                <ul className="space-y-3 list-none pl-0">
                  <li className="flex gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold mt-3 flex-shrink-0" />
                    <span><strong className="text-ink">Date de contact</strong> (nume, email, telefon) — doar ce îmi dai prin formularul de contact sau WhatsApp.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold mt-3 flex-shrink-0" />
                    <span><strong className="text-ink">Conținutul conversației noastre</strong> — ce îmi spui în sesiune sau prin mesaje.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold mt-3 flex-shrink-0" />
                    <span><strong className="text-ink">Cookies strict necesare</strong> — pentru funcționarea site-ului. Fără tracking analitic, fără marketing.</span>
                  </li>
                </ul>
              </div>
            </FadeIn>

            <FadeIn>
              <div>
                <h2 className="font-display text-2xl md:text-3xl text-ink mb-4">
                  De ce colectez aceste date
                </h2>
                <p>
                  Exclusiv pentru a-ți putea răspunde, pentru a organiza sesiunile și
                  pentru a ține evidența clinică obligatorie prin codul deontologic al
                  Colegiului Psihologilor.
                </p>
                <p>
                  <strong className="text-ink">Nu folosesc datele tale pentru marketing. Niciodată.</strong>{" "}
                  Nu-ți trimit newsletter dacă nu te abonezi explicit. Nu vând datele către
                  nimeni.
                </p>
              </div>
            </FadeIn>

            <FadeIn>
              <div>
                <h2 className="font-display text-2xl md:text-3xl text-ink mb-4">
                  Cât timp le păstrez
                </h2>
                <p>
                  Datele de contact și notele de sesiune: cât timp ești client activ, plus
                  2 ani după încheierea colaborării — obligație legală pentru profesia
                  mea. După acest termen, le șterg.
                </p>
                <p>
                  Mesajele primite prin formular sau email de la persoane care nu devin
                  clienți: maxim 6 luni, apoi le șterg.
                </p>
              </div>
            </FadeIn>

            <FadeIn>
              <div>
                <h2 className="font-display text-2xl md:text-3xl text-ink mb-4">
                  Drepturile tale (GDPR)
                </h2>
                <ul className="space-y-3 list-none pl-0">
                  <li className="flex gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold mt-3 flex-shrink-0" />
                    <span><strong className="text-ink">Acces:</strong> îți pot trimite copia datelor pe care le am despre tine.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold mt-3 flex-shrink-0" />
                    <span><strong className="text-ink">Rectificare:</strong> dacă ceva nu e corect, îl corectez.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold mt-3 flex-shrink-0" />
                    <span><strong className="text-ink">Ștergere:</strong> poți cere ștergerea datelor (cu excepția celor obligatorii legal pe perioada de retenție).</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold mt-3 flex-shrink-0" />
                    <span><strong className="text-ink">Portabilitate:</strong> îți pot exporta datele într-un format readable.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold mt-3 flex-shrink-0" />
                    <span><strong className="text-ink">Opoziție:</strong> poți refuza prelucrarea (încheiem colaborarea).</span>
                  </li>
                </ul>
                <p className="mt-6">
                  Pentru oricare dintre aceste drepturi, scrie-mi la{" "}
                  <a href={`mailto:${EMAIL}`} className="cursor-warm text-gold-dark underline underline-offset-4">
                    {EMAIL}
                  </a>
                  . Răspund în maxim 30 de zile (de obicei mult mai rapid).
                </p>
              </div>
            </FadeIn>

            <FadeIn>
              <div>
                <h2 className="font-display text-2xl md:text-3xl text-ink mb-4">
                  Terți la care ajung datele
                </h2>
                <p>
                  Folosesc unelte standard pentru funcționarea cabinetului:
                  platforma de videoconferință (Zoom / Google Meet), email (pentru
                  corespondență), WhatsApp Business. Aceste platforme au propriile lor
                  politici de confidențialitate.
                </p>
                <p>
                  Nu partajez niciodată, cu nimeni, conținutul sesiunilor noastre.
                </p>
              </div>
            </FadeIn>

            <FadeIn>
              <div>
                <h2 className="font-display text-2xl md:text-3xl text-ink mb-4">
                  Reclamații
                </h2>
                <p>
                  Dacă simți că nu îți respect drepturile, poți sesiza{" "}
                  <strong className="text-ink">
                    Autoritatea Națională de Supraveghere a Prelucrării Datelor cu
                    Caracter Personal (ANSPDCP)
                  </strong>{" "}
                  la dataprotection.ro — dar sper să-mi dai întâi ocazia să rezolv direct.
                </p>
              </div>
            </FadeIn>

            <FadeIn>
              <div className="rounded-3xl bg-cream/60 p-8 text-center">
                <p className="font-quote italic text-lg text-ink/70 leading-relaxed">
                  „Confidențialitatea nu e un disclaimer —<br />e ce face terapia posibilă."
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
