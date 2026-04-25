import FadeIn from "@/components/FadeIn";

// SKILL #43 — Subtle motivational quote between sections (italic, small, never cheesy).
export default function MotionQuote({
  children,
  author
}: {
  children: React.ReactNode;
  author?: string;
}) {
  return (
    <div className="container-site py-16 md:py-20">
      <FadeIn>
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-quote italic text-xl md:text-2xl text-ink/60 leading-relaxed">
            „{children}"
          </p>
          {author && (
            <p className="mt-4 eyebrow text-ink/40">— {author}</p>
          )}
        </div>
      </FadeIn>
    </div>
  );
}
