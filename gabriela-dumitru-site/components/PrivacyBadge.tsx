import { Lock } from "lucide-react";

// SKILL #17 + #21 — Confidentiality indicator. Discreet but ever-present.
export default function PrivacyBadge({
  text = "100% confidențial",
  className = ""
}: {
  text?: string;
  className?: string;
}) {
  return (
    <span className={`privacy-badge ${className}`}>
      <Lock size={11} strokeWidth={2} className="text-gold-dark" />
      {text}
    </span>
  );
}
