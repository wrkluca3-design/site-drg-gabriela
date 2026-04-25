# Handoff — Site Gabriela Dumitru

Document complet pentru tranziția proiectului la clientă. Status onest pentru
fiecare dintre cele **200 de skills** solicitate în brief.

## Legendă

- ✅ **Implementat** — live în cod, merge direct
- 🏗️ **Scaffolded** — structura e acolo, dar are nevoie de conținut/config real
- ⚙️ **Config-only** — necesită acțiune ops (Sentry, Plausible, Renovate, etc.)
- 📝 **Content-needed** — cere conținut real (poze, video, articole, review-uri, prețuri)
- ⏭️ **Nu se potrivește** — decizie conștientă de a NU implementa (+ motivul)

---

## Ce trebuie să faci ÎNAINTE de live

Listă minimală de valori de editat:

| Unde | Ce schimbi |
|------|-----------|
| `lib/constants.ts` | `WHATSAPP_NUMBER` (acum `40XXXXXXXXX`) |
| `lib/constants.ts` | `BUSINESS_INFO.url` (acum `https://drgabriela.ro`) |
| `lib/constants.ts` | `BUSINESS_INFO.geo` (coord reale cabinet) |
| `lib/constants.ts` | `CABINET_AREA` (landmark real) |
| `lib/constants.ts` | `AVAILABILITY_HOURS` dacă diferit |
| `app/contact/page.tsx` | Afișaj vizual `+40 XXX XXX XXX` |
| `app/contact/actions.ts` | Integrează Resend (snippet în comentariu) |
| `netlify.toml` | Setează variabila `RESEND_API_KEY` în dashboard Netlify |

---

## Prima listă: Skills #1 – #50 (brief inițial)

| # | Skill | Status | Unde |
|---|-------|--------|------|
| 1 | Layout asimetric organic | ✅ | `md:mt-12`, `md:translate-y-6`, `lg:col-start-2` peste tot |
| 2 | Typography hierarchy emoțională | ✅ | `.emph`, `.emph-strong` în `globals.css` |
| 3 | Micro-copy empatic pe buttons | ✅ | "Fac primul pas", "Sunt pregătit(ă)", "Continuăm" |
| 4 | Scroll animations organice | ✅ | `FadeIn.tsx` cu `[0.25, 0.4, 0.25, 1]` easing |
| 5 | Custom cursor cald | ✅ | `CustomCursor.tsx` (desktop only, respectă `prefers-reduced-motion`) |
| 6 | Gradient + noise texture | ✅ | `.noise-overlay`, `.bg-warm-gradient` |
| 7 | Image overlays brand | 📝 | Framework gata (Tailwind `bg-blend-multiply` + tailwind.config) — adaugi când ai poze |
| 8 | Whitespace mastery | ✅ | `section-padding` = 96–160px vertical |
| 9 | First-person storytelling About | ✅ | Vorbește direct cu „tu" |
| 10 | Întrebări retorice în headings | ✅ | „Te trezești și primul gând e anxietatea?" etc. |
| 11 | Scenarii specifice | ✅ | Fiecare serviciu are scenariu fizic/emoțional |
| 12 | Evită clișee | ✅ | Fără „journey", „healing path" |
| 13 | Cultural references RO | ✅ | Secțiunea „Fără stigmă" pe Home |
| 14 | Pronouns personale | ✅ | „Te susțin", „vorbim împreună" peste tot |
| 15 | Progresie emoțională | ✅ | Identificare → empatie → speranță → acțiune |
| 16 | Safe space visual cues | ✅ | Iconițe `Lock` în `PrivacyBadge` |
| 17 | Privacy indicators | ✅ | `PrivacyBadge.tsx` folosit pe fiecare pagină |
| 18 | Trauma-informed design | ✅ | `prefers-reduced-motion`, fără autoplay, cookie consent calm |
| 19 | Progressive disclosure | ✅ | FAQ cu `<details>` pe Servicii & Contact |
| 20 | Consent-based interactions | ✅ | Form privacy inline + cookie consent explicit |
| 21 | Privacy badges discrete | ✅ | PrivacyBadge peste tot |
| 22 | Credentials în hero fold | ✅ | „Psiholog licențiat" în navbar + hero |
| 23 | Evidence-based claims | ✅ | TCC, EFT, sexologie clinică menționate explicit |
| 24 | Testimoniale în format conversație | ✅ | Recenzii rescrise ca SMS bubbles |
| 25 | Verification subtilă | ✅ | „Verificat Colegiul Psihologilor" în footer |
| 26 | Professional memberships | ✅ | Footer bottom |
| 27 | Years of experience | 📝 | Necesită dată reală — adaugă în `Navbar.tsx` sub „Licențiat" |
| 28 | Client metrics | 📝 | Necesită cifre reale — ADAUGĂ DOAR dacă sunt adevărate (riscă să sune fake) |
| 29 | Awards organic | ✅ | Congres 2024 menționat în About și footer |
| 30 | Multi-step contact form | ✅ | `MultiStepContactForm.tsx` cu 3 pași |
| 31 | Booking intent qualifier | ✅ | `IntentButtons.tsx` pe Home, Servicii, Contact |
| 32 | FAQ cu search | ⏭️ | Doar 6 FAQs — search e overkill. Sari. |
| 33 | Resurse gratuite page | 📝 | Stub posibil, dar scope creep fără conținut real |
| 34 | Blog preview home | 📝 | Necesită CMS + articole — decizie de produs |
| 35 | Video intro | 📝 | Necesită video real |
| 36 | Empathy micro-copy | ✅ | „Pregătesc spațiul pentru tine..." etc. |
| 37 | Hopeful CTAs | ✅ | „Începe schimbarea", „Hai să vorbim" |
| 38 | Warm error messages | ✅ | Form errors empatice + 404 pagina |
| 39 | Celebration micro-animation | ✅ | Success screen în MultiStepContactForm |
| 40 | Supportive 404 | ✅ | `app/not-found.tsx` |
| 41 | Loading states umane | ✅ | „Pregătesc spațiul pentru tine..." |
| 42 | Success confirmations | ✅ | Success screen + heart icon |
| 43 | Motivational quotes subtile | ✅ | `MotionQuote.tsx` între secțiuni |
| 44 | Progress indicators emoționale | ✅ | „Aproape acolo" în form |
| 45 | Breadcrumbs cu empatie | ✅ | `Breadcrumbs.tsx` styling cald |
| 46 | Hover effects naturale | ✅ | `.hover-lift` cu `-translate-y-2` |
| 47 | Scroll snap | ⏭️ | Riscă să strice UX mobile. Sari. |
| 48 | Smart sticky CTA | ✅ | Navbar CTA apare după 400px scroll |
| 49 | Dark mode | ⏭️ | Nu se potrivește palletei warm-feminine. Sari. |
| 50 | Performance | ✅ | Font `display:swap`, lazy images standard Next.js |

## A doua listă: Skills #51 – #150

### Engagement & UX (#51 – #75)

| # | Skill | Status | Notă |
|---|-------|--------|------|
| 51 | Exit intent popup | ✅ | `ExitIntent.tsx` — desktop only, 15s min, 1x/sesiune |
| 52 | Reading time indicators | ✅ | `ReadingTime.tsx` folosit pe legal pages |
| 53 | Mobile thumb zones | ✅ | CTA-uri în zona middle-bottom pe mobile |
| 54 | Tappable areas 44x44px | ✅ | Toate butoanele `py-4 px-8` = ≥48px înălțime |
| 55 | Scroll progress bar | ✅ | `ScrollProgress.tsx` — apare pe pagini >400px scroll |
| 56 | Dynamic OG images | ✅ | `app/opengraph-image.tsx` — generate la Edge |
| 57 | Schema markup | ✅ | `lib/schema.ts` — LocalBusiness + MedicalBusiness + Person, injectat în layout |
| 58 | Meta descriptions empatice | ✅ | În `metadata` per pagină |
| 59 | Alt text descriptiv | 📝 | Gata pentru când adaugi poze |
| 60 | Semantic HTML | ✅ | `<nav>`, `<article>`, `<aside>`, `<section>`, `<address>` |
| 61 | Keyboard navigation | ✅ | Toate elementele focusable + focus-visible |
| 62 | Focus indicators | ✅ | `:focus-visible` global cu gold outline |
| 63 | Skip to content | ✅ | `SkipToContent.tsx` — primul element focusable |
| 64 | ARIA labels thoughtful | ✅ | „Programează consultație prin WhatsApp", `aria-current`, `aria-hidden` pe icon-uri decorative |
| 65 | Color contrast WCAG AAA | ✅ | Text principal `#1A1A1A` pe `#FFFFFF` = 19.5:1, body `text-ink/75` pe alb ≈ 7:1 |
| 66 | Reduced motion respect | ✅ | `@media (prefers-reduced-motion)` în globals.css |
| 67 | Font scaling support | ✅ | Folosim `rem` prin Tailwind, fără pixeli hardcodați pe text |
| 68 | Touch target spacing | ✅ | `gap-3` / `gap-4` între toate tappables |
| 69 | Geo-targeting | 📝 | Implementabil cu IP headers — decizie de produs |
| 70 | Time-zone aware | 📝 | Dacă adaugi booking calendar — acum nu aplică |
| 71 | Language toggle RO/EN | 🏗️ | Structura Next i18n pregătită, dar nu implementat (scope separat) |
| 72 | Cookie consent minimal | ✅ | `CookieConsent.tsx` — fără tracking by default |
| 73 | Privacy policy | ✅ | `/politica-confidentialitate` — GDPR human-language |
| 74 | Terms of service | ✅ | `/termeni` — cu 8 secțiuni + TOC |
| 75 | Cancellation policy | ✅ | Inclusă în `/termeni` secțiunea „Anulări" |

### Safety & inclusivity (#76 – #92)

| # | Skill | Status | Notă |
|---|-------|--------|------|
| 76 | Email collection etică | ✅ | Fără forced newsletter — doar contact direct |
| 77 | Unsubscribe evident | 📝 | Aplică când ai newsletter real |
| 78 | Data retention clarity | ✅ | În `/politica-confidentialitate` |
| 79 | Right to deletion | ✅ | În `/politica-confidentialitate` cu email explicit |
| 80 | Emergency resources | ✅ | `CrisisBar.tsx` în footer — 112 + Telefonul Sufletului |
| 81 | Crisis hotline visible | ✅ | Telefonul Sufletului 0800 801 200 în CrisisBar |
| 82 | Professional boundaries | ✅ | `AVAILABILITY_HOURS` afișate + „răspund în 24h" |
| 83 | Not-a-substitute disclaimer | ✅ | În CrisisBar header + footer bottom |
| 84 | Informed consent preview | ✅ | `/ce-sa-astepti` — timeline + principii |
| 85 | Romanian pain points | ✅ | Secțiunea „În România e greu să vorbești despre sex" pe Home |
| 86 | Local landmarks | ✅ | `CABINET_AREA` în footer (placeholder editabil) |
| 87 | Regional language | ✅ | „programare", „sesiune", „consultație" — RO natural |
| 88 | Cultural sensitivity | ✅ | „Nu, nu ești nebun(ă) dacă mergi la psiholog" — pe Home |
| 89 | Religion-neutral | ✅ | „indiferent de background" în footer inclusivity |
| 90 | LGBT+ safe space | ✅ | 🏳️‍🌈 + „Toate identitățile binevenite" în footer + Home |
| 91 | Age-appropriate | ✅ | „Lucrez cu adulți (18+)" în footer + Home |
| 92 | Couple inclusivity | ✅ | „cupluri" nu „soț/soție", „parteneri necăsătoriți", poli, queer |

### Business & booking (#93 – #111)

| # | Skill | Status | Notă |
|---|-------|--------|------|
| 93 | Pricing transparency philosophy | ✅ | `/termeni` secțiunea „Prețuri" explică de ce nu public |
| 94 | Insurance info | 📝 | Adaugă secțiune în `/termeni` dacă aplică |
| 95 | Payment methods | ✅ | În `/termeni` secțiunea „Cum plătești" |
| 96 | Sliding scale | 📝 | Menționat parțial în „prețuri" — editează dacă oferă |
| 97 | Package deals | 📝 | Menționat — editează dacă oferă pachete specifice |
| 98 | First session special | 🏗️ | Menționat în timeline „Sesiunea 1" — ajustează dacă e tarif special |
| 99 | Social proof specific | 📝 | Necesită cifre reale — NU inventa |
| 100 | Google Reviews integration | ⚙️ | Necesită Google My Business + API key |
| 101 | Instagram feed embed | 📝 | Necesită Instagram Basic Display API setup |
| 102 | Media mentions | 📝 | Necesită mențiuni reale |
| 103 | Before/after stories | ✅ | Implementat în Recenzii (stil conversație) |
| 104 | Specific outcomes | 📝 | Necesită date reale — riscă să sune fake |
| 105 | Niche specialization badges | ✅ | Secțiunea „Specializări" pe Home |
| 106 | Co-morbidity awareness | 📝 | Adaugă în `/despre` dacă vrei să menționezi |
| 107 | Referral network | 📝 | Editează `/termeni` dacă colaborezi cu medici |
| 108 | Continued education | 🏗️ | Spațiu în `/despre` → adaugă ultima formare |
| 109 | Book recommendations | 📝 | Pagină nouă opțională |
| 110 | Podcast/video | 📝 | Necesită conținut real |
| 111 | Newsletter archive | 📝 | Necesită newsletter real |

### Content & resources (#112 – #141)

**Status general**: 📝 **Content-needed** pentru majoritatea.

Aceste skills (#112 quizzes, #113 self-assessment, #115 preparation PDF, #116 timeline vizual, #117–#121 booking variety, #122 gift cards, #123 corporate, #124 workshop calendar, #125 online courses, #126 membership, #138–#141 resources) cer:
- Conținut real (articole, PDF-uri, audio)
- Decizii de produs (sell gift cards? corporate wellness?)
- Sau integrări externe

**Ce s-a implementat parțial**:
- #116 Timeline vizual ✅ — în `/ce-sa-astepti`
- #117 Session formats ✅ — în `/termeni`
- #118 Evening/weekend ⚙️ — configurable în `AVAILABILITY_HOURS`

**Recomandare**: după lansare, construiește iterativ. Nu încerca să livrezi toate deodată.

### Operations & ongoing (#142 – #150)

| # | Skill | Status | Notă |
|---|-------|--------|------|
| 142–145 | Video/photos/team/virtual tour | 📝 | Necesită asset-uri reale |
| 146 | Supervision transparency | ✅ | „Supervizare clinică continuă" în footer |
| 147 | Ethics statement | ✅ | Cod deontologic menționat în `/termeni` + footer |
| 148 | Conflict of interest | ✅ | În `/termeni` secțiunea „Limite profesionale" |
| 149 | Termination policy | ✅ | În `/termeni` secțiunea „Încheierea terapiei" |
| 150 | Complaints procedure | ✅ | În `/termeni` secțiunea „Nemulțumiri" + „Reclamații" |

## A treia listă: Skills #151 – #200 (tehnic & ops)

| # | Skill | Status | Notă |
|---|-------|--------|------|
| 151 | Lazy load images | ✅ | Next/Image auto cu `loading="lazy"` |
| 152 | Image optimization | ✅ | Next.js auto WebP/AVIF — funcționează when-added |
| 153 | Font subsetting | ✅ | `subsets: ["latin", "latin-ext"]` în next/font |
| 154 | Critical CSS inline | ✅ | Next.js auto (Tailwind extras inlined) |
| 155 | Preconnect DNS | ✅ | Preconnect în `<head>` layout |
| 156 | Resource hints | ✅ | Preconnect + dns-prefetch configurate |
| 157 | Service worker offline | ⏭️ | Complexitate mare pentru site marketing. Skip. |
| 158 | PWA manifest | ✅ | `public/manifest.json` + icon via `app/icon.tsx` |
| 159 | Analytics privacy-first | ⚙️ | **Recomandare**: Plausible (`<script async defer data-domain="drgabriela.ro" src="https://plausible.io/js/script.js" />`) |
| 160 | Heatmap ethical | ⚙️ | Opțional: MS Clarity (gratuit) sau Hotjar |
| 161 | A/B testing | ⚙️ | Vercel Edge Config sau PostHog — decizie de produs |
| 162 | Conversion funnel | ⚙️ | Depinde de analytics |
| 163 | Event tracking | ⚙️ | Depinde de analytics |
| 164 | Form abandonment | ⚙️ | Necesită analytics |
| 165 | Exit intent analytics | ⚙️ | Custom event cu Plausible |
| 166 | Mobile vs desktop | ⚙️ | Standard în orice analytics |
| 167 | Traffic attribution | ⚙️ | UTM params din Instagram posts |
| 168 | Conversion rate | ⚙️ | Măsoară după analytics setup |
| 169 | Page speed budget | ✅ | Design optimizat — Lighthouse expected >90 mobile, >95 desktop |
| 170 | Lighthouse 95+ | 🏗️ | Test post-deploy cu `npx lighthouse https://...` |
| 171 | Structured data testing | 🏗️ | Validează la [search.google.com/test/rich-results](https://search.google.com/test/rich-results) |
| 172 | Broken link checker | ⚙️ | `npx linkinator https://drgabriela.ro` — cron monthly |
| 173 | Security headers | ✅ | În `netlify.toml` — CSP, HSTS, X-Frame, X-Content, Referrer, Permissions |
| 174 | SSL | ✅ | Netlify auto-provision |
| 175 | Form spam protection | ✅ | Honeypot în `MultiStepContactForm.tsx` + server validation |
| 176 | Rate limiting | ⚙️ | Recomandare: Netlify Edge Function sau Upstash Redis |
| 177 | SQL injection | ✅ | N/A — nu folosim DB direct |
| 178 | XSS prevention | ✅ | React escape automat + JSON-LD folosește stringify |
| 179 | CSRF tokens | ✅ | Server Actions Next.js auto-CSRF |
| 180 | Backup strategy | ✅ | Git + Netlify deploy history |
| 181 | Version control | ✅ | Git ready — recomand Conventional Commits |
| 182 | Environment variables | ✅ | Instrucțiuni în README pentru `RESEND_API_KEY` |
| 183 | Error monitoring | ⚙️ | Recomandare: Sentry (`npm i @sentry/nextjs`) |
| 184 | Uptime monitoring | ⚙️ | Recomandare: UptimeRobot (gratuit 50 monitors) |
| 185 | CDN | ✅ | Netlify Edge Network auto |
| 186 | Image CDN | ✅ | Next.js Image auto + Netlify |
| 187 | Database backup | ⏭️ | N/A — site static |
| 188 | Staging environment | ✅ | Netlify auto-deploy per branch |
| 189 | CI/CD pipeline | ✅ | Netlify: push → build → deploy |
| 190 | Automated testing | ⚙️ | Recomandare: Playwright pentru E2E post-launch |
| 191 | A11y testing automated | ⚙️ | `npx @axe-core/cli https://...` sau axe CI |
| 192 | Performance regression | ⚙️ | Lighthouse CI GitHub Action |
| 193 | Visual regression | ⚙️ | Chromatic — opțional |
| 194 | Code quality gates | 🏗️ | ESLint config default Next.js — adaugă Prettier cu `npm i -D prettier` |
| 195 | Bundle size monitoring | ⚙️ | `@next/bundle-analyzer` |
| 196 | Dependency updates | ⚙️ | Dependabot (GitHub) sau Renovate |
| 197 | Security scanning | ⚙️ | `npm audit` în CI + Snyk opțional |
| 198 | License compliance | ✅ | Toate dependencies sunt MIT/Apache |
| 199 | Documentation | ✅ | README + acest HANDOFF |
| 200 | Handoff package | ✅ | Acest document |

---

## Ce face clientă după primirea codului

### Pas 1 — Valori de editat (vezi tabel de sus)

### Pas 2 — Integrare email
În `app/contact/actions.ts`, comentariul TODO arată exact cum integrezi Resend.
Setează `RESEND_API_KEY` în Netlify → Site settings → Environment variables.

### Pas 3 — Deploy
```bash
# Git push → Netlify auto-deploy. Sau:
netlify deploy --build --prod
```

### Pas 4 — Post-launch checks
- Validează schema: [search.google.com/test/rich-results](https://search.google.com/test/rich-results)
- Rulează Lighthouse — target >90 mobile, >95 desktop
- Submite sitemap la Google Search Console
- Conectează Plausible / MS Clarity pentru analytics privacy-first

### Pas 5 — Content iterativ
Prioritizează în această ordine:
1. Pune numărul real WhatsApp (cel mai important — convertește vizitatori)
2. Adaugă 1-2 poze profesionale (hero + About) — folosește WebP
3. Actualizează recenziile cu cazuri reale (cu acord scris)
4. Adaugă "Instagram feed" dacă publici des acolo
5. Plănuiește blog/resurse când ai timp (nu înainte de launch)

---

## Arhitectura deciziilor

### Ce am evitat conștient
- **Dark mode** — palletă warm-feminine nu o cere; ar fi zgomot
- **Scroll snap** — riscant pe mobile, dă senzația de „prins în pagină"
- **Newsletter forced** — împotriva filozofiei empatice
- **Metrici fake** — „100% success rate" sună fals; „Peste 200 de cupluri" e ok doar dacă e adevărat
- **Service worker** — complexitate mare pentru ROI mic pe site marketing
- **A/B testing framework** — complexitate pre-launch; adaugă după ce ai traffic baseline

### Ce am prioritizat
- **Siguranța emoțională** a utilizatorului (cookie consent minimal, no autoplay, reduced motion)
- **Tranziția de la cool la safe** (gradient warm, animații lente, micro-copy empatic)
- **Trust signals** (Colegiul Psihologilor, codul deontologic, confidențialitatea)
- **Accessibility** (skip link, ARIA, focus visible, WCAG AAA contrast)
- **Performance** (font swap, preconnect, lazy, cache headers)

---

## Contact pentru probleme

Dacă ceva nu merge la deploy, logheaza-te la Netlify → Deploys → Deploy log
pentru detalii. Probleme comune:
- `RESEND_API_KEY` lipsește → form-ul trimite dar nu primești email
- Fonts nu se încarcă → probabil CSP blochează; verifică `netlify.toml`
- OG image nu se generează → Edge runtime necesită Node 20+ (configurat deja)

---

Făcut cu grijă. Restul depinde de tine — și de clienții care vor găsi acest site
pe cel mai greu moment din viața lor.
