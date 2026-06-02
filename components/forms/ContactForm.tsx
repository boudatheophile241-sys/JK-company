"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { services } from "@/lib/data";

const fieldClass =
  "w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-sm text-primary-900 placeholder:text-primary-400 transition-colors focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20";

interface ContactFormProps {
  defaultService?: string;
  title?: string;
}

export function ContactForm({ defaultService = "", title }: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Démonstration : aucune requête réseau réelle (données mockées).
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-gold/30 bg-gold-50 p-10 text-center">
        <CheckCircle2 className="h-14 w-14 text-gold-600" />
        <h3 className="mt-4 font-heading text-xl font-semibold text-primary-900">
          Message envoyé !
        </h3>
        <p className="mt-2 max-w-sm text-sm text-muted">
          Merci de nous avoir contactés. Notre équipe vous répondra dans les plus brefs délais.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {title && (
        <h3 className="font-heading text-xl font-semibold text-primary-900">{title}</h3>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="prenom" className="mb-1.5 block text-sm font-medium text-primary-800">
            Prénom
          </label>
          <input id="prenom" name="prenom" required placeholder="Votre prénom" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="nom" className="mb-1.5 block text-sm font-medium text-primary-800">
            Nom
          </label>
          <input id="nom" name="nom" required placeholder="Votre nom" className={fieldClass} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-primary-800">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="vous@exemple.com"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="telephone" className="mb-1.5 block text-sm font-medium text-primary-800">
            Téléphone
          </label>
          <input
            id="telephone"
            name="telephone"
            type="tel"
            placeholder="+212 6 00 00 00 00"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-primary-800">
          Service concerné
        </label>
        <select id="service" name="service" defaultValue={defaultService} className={fieldClass}>
          <option value="">Sélectionnez un service</option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Autre">Autre demande</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-primary-800">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Décrivez votre besoin…"
          className={fieldClass}
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-3.5 font-heading text-sm font-semibold text-primary-950 shadow-gold transition-all hover:-translate-y-0.5 hover:shadow-card-hover sm:w-auto"
      >
        <Send className="h-4 w-4" />
        Envoyer le message
      </button>
    </form>
  );
}
