"use client";

import { ArrowUpRight, User, Users, MessageCircleHeart } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/constants";

// SKILL #31 — Booking intent qualifier. User picks type → lands on WhatsApp with pre-filled context.
const intents = [
  {
    key: "individual",
    label: "Pentru mine",
    icon: User,
    message: "Bună! Aș dori o consultație individuală."
  },
  {
    key: "cuplu",
    label: "Pentru noi doi",
    icon: Users,
    message: "Bună! Suntem un cuplu și am dori o consultație împreună."
  },
  {
    key: "sexologie",
    label: "Consiliere sexologică",
    icon: MessageCircleHeart,
    message: "Bună! Aș vrea o consiliere sexologică."
  }
];

export default function IntentButtons({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex flex-col items-center">
      <p className="eyebrow mb-5 text-ink/50">Alege ce ți se potrivește</p>
      <div className={`grid gap-3 w-full ${compact ? "sm:grid-cols-3 max-w-2xl" : "sm:grid-cols-3 max-w-3xl"}`}>
        {intents.map((intent) => {
          const Icon = intent.icon;
          const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(intent.message)}`;
          return (
            <a
              key={intent.key}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-warm group flex items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-white px-5 py-4 text-left transition-all duration-500 hover:border-gold hover:bg-cream/60 hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cream text-gold-dark group-hover:bg-gold group-hover:text-white transition-colors">
                  <Icon size={16} strokeWidth={1.75} />
                </span>
                <span className="font-heading text-sm text-ink">{intent.label}</span>
              </span>
              <ArrowUpRight
                size={16}
                className="text-ink/30 group-hover:text-gold-dark group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              />
            </a>
          );
        })}
      </div>
    </div>
  );
}
