import { Clock } from "lucide-react";

// SKILL #52 — Reading time indicator. Estimate: 200 words/min.
export default function ReadingTime({ minutes }: { minutes: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-heading uppercase tracking-[0.18em] text-ink/40">
      <Clock size={12} strokeWidth={2} />
      Citire {minutes} min
    </span>
  );
}
