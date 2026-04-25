"use client";

import { useState, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Check, AlertCircle, Heart, Lock } from "lucide-react";
import { submitContact, ContactFormState } from "@/app/contact/actions";

type FormData = {
  name: string;
  need: string;
  topic?: string;
  email: string;
  phone?: string;
  message: string;
  company?: string; // honeypot
};

// SKILL #30 — Multi-step form: "Cum te cheamă?" → "Ce te-ar ajuta?" → "Cum te contactez?"
// SKILL #44 — Emotional progress ("Aproape acolo" not "Step 3/4")
// SKILL #36, #39, #42 — Empathetic loading, celebration, supportive messages
const NEEDS = [
  { id: "individual", label: "O consultație pentru mine" },
  { id: "cuplu", label: "Terapie pentru noi doi" },
  { id: "sexologie", label: "Consiliere sexologică" },
  { id: "workshop", label: "Workshops sau evenimente" },
  { id: "altceva", label: "Altceva — îți povestesc" }
];

const progressLabels = ["Să ne cunoaștem", "Spune-mi mai mult", "Aproape acolo"];

export default function MultiStepContactForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>({
    name: "",
    need: "",
    topic: "",
    email: "",
    phone: "",
    message: "",
    company: ""
  });
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<ContactFormState | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const update = (key: keyof FormData, value: string) => {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validateStep = (): boolean => {
    const e: typeof errors = {};
    if (step === 0 && !data.name.trim()) e.name = "Cum să ți se adreseze?";
    if (step === 1 && !data.need) e.need = "Alege ce ți se potrivește.";
    if (step === 2) {
      if (!data.email.trim()) e.email = "Am nevoie de un email ca să-ți răspund.";
      else if (!/^\S+@\S+\.\S+$/.test(data.email)) e.email = "Emailul nu pare valid.";
      if (!data.message.trim()) e.message = "Scrie câteva cuvinte — doar pentru mine.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validateStep()) return;
    setStep((s) => Math.min(s + 1, 2));
  };

  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const submit = () => {
    if (!validateStep()) return;
    setResult(null);
    const combinedMessage = `[${NEEDS.find((n) => n.id === data.need)?.label ?? data.need}]\n\n${data.message}`;
    startTransition(async () => {
      const res = await submitContact({
        name: data.name,
        email: data.email,
        phone: data.phone,
        message: combinedMessage,
        company: data.company
      });
      setResult(res);
    });
  };

  // Success screen — SKILL #39 celebration micro-animation
  if (result?.ok) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
        className="text-center py-10"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold"
        >
          <Check size={40} className="text-white" strokeWidth={2.5} />
        </motion.div>
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 font-display text-3xl text-ink"
        >
          Mulțumesc, {data.name || "pentru mesaj"}.
        </motion.h3>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-4 text-ink/70 max-w-sm mx-auto leading-relaxed"
        >
          Mesajul a ajuns la mine. Îți răspund în maxim 24h, pe emailul pe care mi l-ai
          dat.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 text-sm text-ink/50 inline-flex items-center gap-2"
        >
          <Heart size={14} className="text-gold-dark" fill="currentColor" />
          Ai făcut primul pas. Restul îl facem împreună.
        </motion.p>
      </motion.div>
    );
  }

  return (
    <div>
      {/* SKILL #175 — honeypot (ascuns, doar boții completează) */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Companie</label>
        <input
          id="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={data.company}
          onChange={(e) => update("company", e.target.value)}
        />
      </div>

      {/* Progress header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="eyebrow text-ink/50">{progressLabels[step]}</span>
          <span className="text-xs font-heading uppercase tracking-wider text-ink/40">
            {step + 1} / 3
          </span>
        </div>
        <div className="h-1 w-full bg-ink/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gold rounded-full"
            initial={false}
            animate={{ width: `${((step + 1) / 3) * 100}%` }}
            transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* STEP 0 — Cum te cheamă? */}
        {step === 0 && (
          <motion.div
            key="step-0"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <label htmlFor="name" className="font-display text-2xl md:text-3xl text-ink block">
              Să ne cunoaștem. Cum te cheamă?
            </label>
            <p className="mt-2 text-ink/60 text-sm">
              Doar prenumele e de ajuns — sau un nume la care vrei să mă adresez.
            </p>
            <input
              id="name"
              type="text"
              autoFocus
              autoComplete="given-name"
              value={data.name}
              onChange={(e) => update("name", e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && next()}
              className="mt-6 w-full rounded-2xl border border-ink/10 bg-white px-5 py-4 font-body text-lg text-ink placeholder:text-ink/30 focus:border-gold focus:outline-none focus:ring-4 focus:ring-gold/10 transition"
              placeholder="Ioana"
            />
            {errors.name && (
              <p className="mt-2 text-sm text-red-700 inline-flex items-center gap-1.5">
                <AlertCircle size={14} />
                {errors.name}
              </p>
            )}
          </motion.div>
        )}

        {/* STEP 1 — Ce te-ar ajuta? */}
        {step === 1 && (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <div className="font-display text-2xl md:text-3xl text-ink">
              Mă bucur că ești aici, {data.name}.<br />
              <span className="text-ink/60 text-xl md:text-2xl italic">
                Ce te-ar ajuta cel mai mult?
              </span>
            </div>

            <div className="mt-6 space-y-2.5">
              {NEEDS.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => update("need", n.id)}
                  className={`w-full text-left rounded-2xl border px-5 py-4 font-body transition-all ${
                    data.need === n.id
                      ? "border-gold bg-cream/60 text-ink"
                      : "border-ink/10 bg-white text-ink/70 hover:border-gold/40 hover:bg-cream/30"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`h-4 w-4 rounded-full border-2 transition-colors ${
                        data.need === n.id ? "border-gold bg-gold" : "border-ink/20"
                      }`}
                    />
                    {n.label}
                  </span>
                </button>
              ))}
            </div>
            {errors.need && (
              <p className="mt-3 text-sm text-red-700 inline-flex items-center gap-1.5">
                <AlertCircle size={14} />
                {errors.need}
              </p>
            )}
          </motion.div>
        )}

        {/* STEP 2 — Cum te contactez */}
        {step === 2 && (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <div className="font-display text-2xl md:text-3xl text-ink">
              Aproape acolo, {data.name}.<br />
              <span className="text-ink/60 text-xl md:text-2xl italic">
                Cum te contactez?
              </span>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <label htmlFor="email" className="eyebrow block mb-2 text-ink/60">
                  Email*
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={data.email}
                  onChange={(e) => update("email", e.target.value)}
                  className="w-full rounded-2xl border border-ink/10 bg-white px-5 py-4 font-body text-ink placeholder:text-ink/30 focus:border-gold focus:outline-none focus:ring-4 focus:ring-gold/10 transition"
                  placeholder="ioana@example.com"
                />
                {errors.email && (
                  <p className="mt-2 text-sm text-red-700 inline-flex items-center gap-1.5">
                    <AlertCircle size={14} />
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="eyebrow block mb-2 text-ink/60">
                  Telefon (opțional)
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  value={data.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className="w-full rounded-2xl border border-ink/10 bg-white px-5 py-4 font-body text-ink placeholder:text-ink/30 focus:border-gold focus:outline-none focus:ring-4 focus:ring-gold/10 transition"
                  placeholder="07xx xxx xxx"
                />
              </div>

              <div>
                <label htmlFor="message" className="eyebrow block mb-2 text-ink/60">
                  Spune-mi în câteva cuvinte*
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={data.message}
                  onChange={(e) => update("message", e.target.value)}
                  className="w-full rounded-2xl border border-ink/10 bg-white px-5 py-4 font-body text-ink placeholder:text-ink/30 focus:border-gold focus:outline-none focus:ring-4 focus:ring-gold/10 transition resize-none"
                  placeholder="Nu trebuie să fie perfect. Doar un punct de plecare..."
                />
                {errors.message && (
                  <p className="mt-2 text-sm text-red-700 inline-flex items-center gap-1.5">
                    <AlertCircle size={14} />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* SKILL #20 — consent-based, discreet privacy reassurance */}
              <div className="flex items-start gap-3 rounded-2xl bg-cream/60 p-4 text-sm text-ink/70">
                <Lock size={16} className="mt-0.5 flex-shrink-0 text-gold-dark" />
                <p className="leading-relaxed">
                  Mesajul tău ajunge direct la mine. Nu-l împart cu nimeni, nu-l folosesc
                  pentru newsletter. Ce spui aici rămâne între noi.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error from server */}
      {result && !result.ok && (
        <div className="mt-6 flex items-start gap-3 rounded-2xl bg-red-50 border border-red-200 p-4 text-red-900">
          <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
          <p className="text-sm leading-relaxed">{result.message}</p>
        </div>
      )}

      {/* Navigation */}
      <div className="mt-10 flex items-center justify-between">
        {step > 0 ? (
          <button
            type="button"
            onClick={prev}
            className="cursor-warm inline-flex items-center gap-2 text-sm font-heading text-ink/60 hover:text-ink transition-colors"
          >
            <ArrowLeft size={14} />
            Înapoi
          </button>
        ) : (
          <span />
        )}

        {step < 2 ? (
          <button type="button" onClick={next} className="btn-primary cursor-warm">
            Continuăm
            <ArrowRight size={16} />
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={pending}
            className="btn-primary cursor-warm disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {pending ? "Pregătesc spațiul pentru tine..." : "Trimite"}
            {!pending && <Heart size={16} fill="currentColor" />}
          </button>
        )}
      </div>
    </div>
  );
}
