"use server";

export type ContactFormState = {
  ok: boolean;
  message: string;
};

export type ContactPayload = {
  name: string;
  email: string;
  phone?: string;
  message: string;
  // SKILL #175 — honeypot: câmp ascuns pentru boți
  company?: string;
};

export async function submitContact(
  payload: ContactPayload
): Promise<ContactFormState> {
  // Honeypot — dacă e completat, e spam
  if (payload.company && payload.company.trim().length > 0) {
    // Răspundem „ok" pentru a nu da hint că am detectat botul
    return { ok: true, message: "Mulțumesc!" };
  }

  const name = payload.name?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const message = payload.message?.trim() ?? "";

  if (!name || !email || !message) {
    return { ok: false, message: "Te rog completează câmpurile obligatorii." };
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return { ok: false, message: "Adresa de email nu pare validă." };
  }

  if (message.length > 5000) {
    return { ok: false, message: "Mesajul e prea lung. Scurtează-l, te rog." };
  }

  // TODO (client final): înlocuiește cu integrare email real (Resend, Sendgrid, Nodemailer).
  // Exemplu cu Resend:
  //   import { Resend } from "resend";
  //   const resend = new Resend(process.env.RESEND_API_KEY);
  //   await resend.emails.send({
  //     from: "Site <no-reply@drgabriela.ro>",
  //     to: "contact@drgabriela.ro",
  //     replyTo: email,
  //     subject: `Mesaj nou de la ${name}`,
  //     text: `${message}\n\nTelefon: ${payload.phone ?? "—"}`
  //   });
  console.log("[contact] mesaj primit:", {
    name,
    email,
    phone: payload.phone,
    messagePreview: message.slice(0, 120)
  });

  return {
    ok: true,
    message: "Mulțumesc! Mesajul a fost trimis. Revin în maxim 24h."
  };
}
