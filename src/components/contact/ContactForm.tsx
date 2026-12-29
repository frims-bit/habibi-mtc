"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { z } from "zod";
import { AlertCircle, CheckCircle2, Info, Send } from "lucide-react";
import { storeConfig } from "@/config/store";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Veuillez renseigner votre nom (minimum 2 caractères)."),
  contact: z
    .string()
    .trim()
    .min(6, "Veuillez renseigner un numéro de téléphone ou une adresse e-mail valide."),
  subject: z
    .string()
    .trim()
    .min(3, "Veuillez indiquer l'objet de votre demande."),
  message: z
    .string()
    .trim()
    .min(10, "Votre message doit contenir au moins 10 caractères."),
});

type FieldErrors = Partial<Record<"name" | "contact" | "subject" | "message", string>>;

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialSubject = searchParams.get("sujet") ?? "";

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "not_configured" | "error"
  >("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const endpoint = storeConfig.contactFormEndpoint;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const parsed = contactSchema.safeParse({
      name,
      contact,
      subject,
      message,
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      parsed.error.issues.forEach((issue) => {
        const key = issue.path[0] as keyof FieldErrors;
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      });
      setErrors(nextErrors);
      setStatus("idle");
      return;
    }

    setErrors({});

    // Respect strict de la règle : ne jamais simuler un envoi réussi sans backend réel
    if (!endpoint) {
      setStatus("not_configured");
      return;
    }

    try {
      setStatus("submitting");
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(parsed.data),
      });

      if (!response.ok) {
        throw new Error(`Erreur serveur (${response.status})`);
      }

      setStatus("sent");
      setName("");
      setContact("");
      setSubject("");
      setMessage("");
    } catch (error) {
      setStatus("error");
      setServerError(
        error instanceof Error
          ? error.message
          : "Impossible de transmettre votre message pour le moment."
      );
    }
  };

  return (
    <form
      id="formulaire"
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#E5E7F0] bg-[#FDFCFC] p-6 shadow-sm sm:p-8"
    >
      <h2 className="font-display text-2xl font-extrabold text-[#050404]">
        Envoyer un message
      </h2>
      <p className="mt-1.5 text-sm text-[#050404]/65">
        Remplissez le formulaire ci-dessous pour toute demande d&apos;information ou
        de devis.
      </p>

      {!endpoint && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#FAA027]/45 bg-[#FAA027]/10 p-3.5 text-xs leading-relaxed text-[#050404]/80">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9a5c00]" />
          <span>
            <strong>Service d&apos;envoi à configurer :</strong> renseignez{" "}
            <code className="rounded bg-[#FDFCFC] px-1 py-0.5">
              NEXT_PUBLIC_CONTACT_FORM_ENDPOINT
            </code>{" "}
            pour activer la transmission réelle du formulaire. Aucun envoi fictif
            n&apos;est simulé.
          </span>
        </div>
      )}

      <div className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-[#050404]"
          >
            Nom complet *
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Votre nom"
            className="mt-1.5 w-full rounded-xl border border-[#E5E7F0] bg-[#F5F5FA]/60 px-4 py-2.5 text-sm text-[#050404] focus:border-[#1E1F89] focus:bg-[#FDFCFC] focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1 text-xs font-medium text-[#DB2932]">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-coord"
            className="block text-sm font-semibold text-[#050404]"
          >
            Téléphone ou e-mail *
          </label>
          <input
            id="contact-coord"
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="Ex : +228 ... ou votre@email.com"
            className="mt-1.5 w-full rounded-xl border border-[#E5E7F0] bg-[#F5F5FA]/60 px-4 py-2.5 text-sm text-[#050404] focus:border-[#1E1F89] focus:bg-[#FDFCFC] focus:outline-none"
          />
          {errors.contact && (
            <p className="mt-1 text-xs font-medium text-[#DB2932]">
              {errors.contact}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-sm font-semibold text-[#050404]"
          >
            Sujet *
          </label>
          <input
            id="contact-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Demande d'information, disponibilité, devis..."
            className="mt-1.5 w-full rounded-xl border border-[#E5E7F0] bg-[#F5F5FA]/60 px-4 py-2.5 text-sm text-[#050404] focus:border-[#1E1F89] focus:bg-[#FDFCFC] focus:outline-none"
          />
          {errors.subject && (
            <p className="mt-1 text-xs font-medium text-[#DB2932]">
              {errors.subject}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-[#050404]"
          >
            Message *
          </label>
          <textarea
            id="contact-message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Précisez le produit ou le besoin recherché..."
            className="mt-1.5 w-full rounded-xl border border-[#E5E7F0] bg-[#F5F5FA]/60 px-4 py-2.5 text-sm text-[#050404] focus:border-[#1E1F89] focus:bg-[#FDFCFC] focus:outline-none"
          />
          {errors.message && (
            <p className="mt-1 text-xs font-medium text-[#DB2932]">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      {/* Retours d'état */}
      {status === "sent" && (
        <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 p-3.5 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          Votre message a bien été transmis à HABIBI MTC.
        </div>
      )}
      {status === "not_configured" && (
        <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#DB2932]/25 bg-[#DB2932]/6 p-3.5 text-xs font-medium text-[#DB2932]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            Votre formulaire est valide, mais aucun service de réception backend
            n&apos;est encore configuré. Configurez{" "}
            <code className="rounded bg-[#FDFCFC] px-1">
              NEXT_PUBLIC_CONTACT_FORM_ENDPOINT
            </code>{" "}
            pour activer l&apos;envoi réel.
          </span>
        </div>
      )}
      {status === "error" && (
        <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#DB2932]/10 p-3.5 text-sm font-medium text-[#DB2932]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverError ?? "Une erreur est survenue lors de l'envoi."}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E1F89] px-6 py-3.5 text-sm font-semibold text-[#FDFCFC] shadow-md transition hover:bg-[#141566] disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {status === "submitting" ? "Envoi en cours..." : "Envoyer la demande"}
      </button>
    </form>
  );
}
