# Gabriela Dumitru — Site Oficial

Site profesional pentru **Gabriela Dumitru — Psiholog & Sexolog** (București).
Construit cu Next.js 14, Tailwind CSS și Framer Motion. Gata pentru deploy pe Netlify.

> **Demo**: acest site este o versiune demo. Copy-ul, imaginile și prețurile pot fi
> modificate ușor după confirmarea clientei.

---

## Stack

- **Framework**: [Next.js 14+](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animații**: [Framer Motion](https://www.framer.com/motion/) — cu easing organic, breathing motion
- **Iconițe**: [Lucide React](https://lucide.dev/)
- **Formulare**: Multi-step native cu Server Actions (fără dependențe extra)
- **Deploy**: [Netlify](https://www.netlify.com/) (netlify.toml inclus)

## Structură

```
app/
  layout.tsx         # Root layout (fonturi, Navbar, Footer, WhatsApp floating)
  page.tsx           # Home
  despre/            # About
  servicii/          # Servicii
  recenzii/          # Recenzii
  contact/           # Contact + server action
components/
  Navbar.tsx                    # Sticky nav + smart CTA reveal după 50% scroll
  Footer.tsx                    # Quote motivational + membership badges
  WhatsAppButton.tsx            # Floating, bottom-right, pulse ring
  FadeIn.tsx                    # Wrapper organic breathing entry
  CustomCursor.tsx              # Warm cursor pe desktop (hover:hover devices)
  PrivacyBadge.tsx              # Confidențialitate indicator reutilizabil
  Breadcrumbs.tsx               # Breadcrumb cald, non-corporate
  MotionQuote.tsx               # Citate italice subtile între secțiuni
  IntentButtons.tsx             # Booking intent qualifier (Individual/Cuplu/Sexo)
  MultiStepContactForm.tsx      # 3 pași cu micro-copy empatic + celebration
lib/
  constants.ts                  # Linkuri (WhatsApp, Instagram, email)
app/
  not-found.tsx                 # 404 empatic, non-generic
```

## Instalare

```bash
npm install
npm run dev
```

Se deschide pe [http://localhost:3000](http://localhost:3000).

## ⚙️ Configurare — ce trebuie schimbat înainte de live

Toate valorile editabile sunt centralizate în **`lib/constants.ts`**:

```ts
// Număr WhatsApp — format internațional fără + și fără spații
// Exemplu: 40712345678 pentru +40 712 345 678
export const WHATSAPP_NUMBER = "40XXXXXXXXX";

export const INSTAGRAM_LINK = "https://instagram.com/drg.gabriela";
export const EMAIL = "contact@drgabriela.ro";
export const LOCATION = "București, România";
```

De asemenea, în **`app/contact/page.tsx`** afișajul vizual al numărului
(`+40 XXX XXX XXX`) trebuie actualizat manual.

### Contact form — conectarea la un serviciu de email

Server action-ul se află în `app/contact/actions.ts`. Acum doar logează
mesajul în consolă. Pentru producție, integrează un serviciu (Resend recomandat):

```bash
npm install resend
```

Apoi în `app/contact/actions.ts`:

```ts
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: "Site <no-reply@drgabriela.ro>",
  to: "contact@drgabriela.ro",
  replyTo: email,
  subject: `Mesaj nou de la ${name}`,
  text: `${message}\n\nTelefon: ${phone ?? "—"}`
});
```

Setează `RESEND_API_KEY` ca variabilă de mediu pe Netlify.

## Paletă de culori

| Nume | Hex | Folosire |
|------|-----|----------|
| `cream` | `#F5EDE4` | Fundal secțiuni accentuate |
| `gold` | `#E8B86D` | CTA, accente |
| `gold-dark` | `#D4A574` | Hover, eyebrows |
| `ink` | `#1A1A1A` | Text principal |
| `mist` | `#F9F6F3` | Card background |
| `white` | `#FFFFFF` | Fundal principal |

Extinse în `tailwind.config.ts`.

## Fonturi (Google Fonts, self-hosted via `next/font`)

- **Cormorant Garamond** — headings (`font-display`)
- **Montserrat** — eyebrows, butoane (`font-heading`)
- **Inter** — body (`font-body`)
- **Playfair Display** — citate italic (`font-quote`)

## 🚀 Deploy pe Netlify

### Opțiunea A — prin UI
1. Push codul pe GitHub/GitLab.
2. Pe Netlify: **Add new site → Import from Git**.
3. Netlify detectează `netlify.toml` automat. Click **Deploy**.

### Opțiunea B — CLI
```bash
npm i -g netlify-cli
netlify deploy --build
netlify deploy --build --prod
```

**Nu uita** de variabile de mediu (ex: `RESEND_API_KEY`) în dashboard-ul Netlify.

## Build local

```bash
npm run build
npm run start
```

## Funcționalități

- ✅ 5 pagini complete (Acasă, Despre, Servicii, Recenzii, Contact)
- ✅ Navigare sticky + meniu mobil
- ✅ Buton WhatsApp floating cu efect pulse
- ✅ Animații fade-in pe scroll (Framer Motion)
- ✅ Formular contact cu validare + Server Actions
- ✅ SEO metadata per pagină
- ✅ Responsive mobile-first
- ✅ Paletă caldă, feminină, profesională
- ✅ Typography cu 4 fonturi elegante

## Note de design

- Emoții vizate: **încredere, siguranță, deschidere, non-judecată**
- Ton: empatic dar profesional, direct, fără clișee
- Paletă aleasă pentru a transmite profesionalism + căldură
- Gold folosit strategic pentru CTA și accente — niciodată overwhelming

---

© Gabriela Dumitru. Site realizat în 2025.
