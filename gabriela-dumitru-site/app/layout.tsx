import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Breadcrumbs from "@/components/Breadcrumbs";
import SkipToContent from "@/components/SkipToContent";
import ScrollProgress from "@/components/ScrollProgress";
import ExitIntent from "@/components/ExitIntent";
import CookieConsent from "@/components/CookieConsent";
import { getBusinessSchema } from "@/lib/schema";
import { BUSINESS_INFO } from "@/lib/constants";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap"
});

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap"
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap"
});

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  style: ["italic", "normal"],
  variable: "--font-playfair",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_INFO.url),
  title: {
    default: "Gabriela Dumitru | Psiholog & Sexolog București",
    template: "%s | Gabriela Dumitru"
  },
  description:
    "Vorbim deschis despre intimitate, fără tabuuri. Terapie individuală, de cuplu și consiliere sexologică — online sau în București. 100% confidențial.",
  keywords: [
    "psiholog bucurești",
    "sexolog bucurești",
    "terapie de cuplu bucurești",
    "terapie sexuală",
    "anxietate sexuală",
    "consiliere sexologică",
    "psihoterapie TCC",
    "Gabriela Dumitru"
  ],
  authors: [{ name: "Gabriela Dumitru" }],
  creator: "Gabriela Dumitru",
  openGraph: {
    title: "Gabriela Dumitru | Psiholog & Sexolog",
    description: "Vorbim deschis despre ce alții tac. Intimitate fără tabuuri.",
    type: "website",
    locale: "ro_RO",
    siteName: "Gabriela Dumitru",
    url: BUSINESS_INFO.url
  },
  twitter: {
    card: "summary_large_image",
    title: "Gabriela Dumitru | Psiholog & Sexolog",
    description: "Vorbim deschis despre ce alții tac."
  },
  robots: { index: true, follow: true },
  manifest: "/manifest.json",
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/" }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5EDE4",
  colorScheme: "light"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ro"
      className={`${cormorant.variable} ${montserrat.variable} ${inter.variable} ${playfair.variable}`}
    >
      <head>
        {/* SKILL #155 — Preconnect DNS pentru fonturi & WhatsApp */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://wa.me" />

        {/* SKILL #57 — Structured data JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getBusinessSchema()) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        {/* SKILL #63 — Skip to content */}
        <SkipToContent />
        {/* SKILL #55 — Scroll progress bar */}
        <ScrollProgress />

        <Navbar />
        <Breadcrumbs />
        <main id="main-content" className="flex-1" tabIndex={-1}>
          {children}
        </main>
        <Footer />

        {/* Floating elements */}
        <WhatsAppButton />
        <ExitIntent />
        <CookieConsent />
      </body>
    </html>
  );
}
