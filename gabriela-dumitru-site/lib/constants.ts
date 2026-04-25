// ==============================
// CONFIGURARE — totul e aici
// Editează valorile când primești detaliile reale de la clientă.
// ==============================

// WhatsApp — format internațional fără + și fără spații
// Exemplu pentru România: 40712345678
export const WHATSAPP_NUMBER = "40XXXXXXXXX";

export const WHATSAPP_MESSAGE = encodeURIComponent(
  "Bună! Aș dori să programez o consultație."
);

export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export const INSTAGRAM_LINK = "https://instagram.com/drg.gabriela";
export const INSTAGRAM_HANDLE = "@drg.gabriela";

export const EMAIL = "contact@drgabriela.ro";
export const LOCATION = "București, România";

// SKILL #86 — landmark reference pentru localitate (placeholder, editabil)
export const CABINET_AREA = "Zona Universității / Piața Romană";

// SKILL #82 — Profesional boundaries
export const AVAILABILITY_HOURS = "Luni – Vineri, 10:00 – 18:00";

// SKILL #57 — Date pentru Schema.org
export const BUSINESS_INFO = {
  name: "Gabriela Dumitru — Psiholog & Sexolog",
  legalName: "Gabriela Dumitru PFA",
  url: "https://drgabriela.ro",
  image: "https://drgabriela.ro/og-image.png",
  description:
    "Psiholog clinician și sexolog în București. Intimitate fără tabuuri, terapie individuală, de cuplu și consiliere sexologică.",
  priceRange: "€€",
  address: {
    country: "RO",
    region: "București",
    locality: "București",
    area: "Sector 1" // editabil
  },
  geo: { lat: 44.4395, lng: 26.0962 }, // București center, update cu locația reală
  openingHours: "Mo-Fr 10:00-18:00",
  specialties: [
    "Terapie individuală",
    "Terapie de cuplu",
    "Consiliere sexologică",
    "Anxietate sexuală",
    "Disfuncții sexuale"
  ]
};

export const NAV_LINKS = [
  { href: "/", label: "Acasă" },
  { href: "/despre", label: "Despre" },
  { href: "/servicii", label: "Servicii" },
  { href: "/recenzii", label: "Recenzii" },
  { href: "/contact", label: "Contact" }
];

// Legal pages (linked din footer, discrete)
export const LEGAL_LINKS = [
  { href: "/ce-sa-astepti", label: "Ce să aștepți" },
  { href: "/termeni", label: "Termeni & Anulări" },
  { href: "/politica-confidentialitate", label: "Confidențialitate" }
];

// Crisis/emergency resources — păstrat ca export pentru compatibilitate cu orice
// versiune care încă importă constanta. Nefolosit în UI-ul curent.
export const CRISIS_RESOURCES = [
  {
    label: "Urgență medicală",
    phone: "112",
    description: "Pentru orice urgență imediată"
  },
  {
    label: "Telefonul Sufletului",
    phone: "0800 801 200",
    description: "Asistență psihologică 24/7 — gratuit"
  },
  {
    label: "DEPRES — Ajutor în depresie",
    phone: "0374 456 420",
    description: "Consiliere telefonică Luni–Vineri 19:00–23:00"
  }
];

