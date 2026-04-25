"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { NAV_LINKS, LEGAL_LINKS } from "@/lib/constants";

// SKILL #45 — Breadcrumbs, warm not corporate.
export default function Breadcrumbs() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  const allLinks = [...NAV_LINKS, ...LEGAL_LINKS];
  const match = allLinks.find((l) => l.href === pathname);
  const current = match?.label ?? "Pagina curentă";

  return (
    <nav aria-label="Breadcrumbs" className="container-site pt-6">
      <ol className="flex flex-wrap items-center gap-2 text-xs font-heading uppercase tracking-[0.18em] text-ink/40">
        <li>
          <Link href="/" className="cursor-warm hover:text-gold-dark transition-colors">
            Acasă
          </Link>
        </li>
        <li aria-hidden>
          <ChevronRight size={12} strokeWidth={2} className="text-ink/30" />
        </li>
        <li className="text-ink/70" aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
