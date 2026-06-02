import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { CONTACT } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez JK Company : formulaire, téléphone, email, WhatsApp et adresse à Casablanca. Notre équipe vous répond rapidement.",
  alternates: { canonical: "/contact" },
};

const coordinates = [
  { Icon: Phone, label: "Téléphone", value: CONTACT.phone, href: CONTACT.phoneHref },
  { Icon: Mail, label: "Email", value: CONTACT.email, href: CONTACT.emailHref },
  { Icon: MessageCircle, label: "WhatsApp", value: CONTACT.whatsapp, href: CONTACT.whatsappHref, external: true },
  { Icon: MapPin, label: "Adresse", value: CONTACT.address },
  { Icon: Clock, label: "Horaires", value: CONTACT.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contactez-nous"
        subtitle="Une question, un projet, une demande de devis ? Notre équipe est à votre écoute."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Contact" }]}
        image="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1920&q=80"
      />

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
          {/* Coordonnées */}
          <Reveal direction="right" className="lg:col-span-2">
            <div>
              <span className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-gold-600">
                <span className="h-px w-6 bg-gold" />
                Nos coordonnées
              </span>
              <h2 className="text-balance text-3xl font-bold text-primary-900 md:text-4xl">
                Parlons de votre projet
              </h2>
              <p className="mt-4 text-muted">
                Choisissez le canal qui vous convient. Nous nous engageons à vous répondre dans les
                plus brefs délais.
              </p>

              <ul className="mt-8 space-y-4">
                {coordinates.map(({ Icon, label, value, href, external }) => {
                  const content = (
                    <div className="flex items-start gap-4 rounded-2xl border border-primary-100 bg-surface p-4 transition-all duration-300 hover:border-gold/30 hover:bg-white hover:shadow-soft">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-gradient text-primary-950">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
                        <p className="mt-0.5 font-medium text-primary-900">{value}</p>
                      </div>
                    </div>
                  );
                  return (
                    <li key={label}>
                      {href ? (
                        <a
                          href={href}
                          target={external ? "_blank" : undefined}
                          rel={external ? "noopener noreferrer" : undefined}
                          className="block"
                        >
                          {content}
                        </a>
                      ) : (
                        content
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          {/* Formulaire */}
          <Reveal direction="left" className="lg:col-span-3">
            <div className="rounded-3xl border border-primary-100 bg-white p-8 shadow-card md:p-10">
              <ContactForm title="Envoyez-nous un message" />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Carte Google Maps */}
      <section className="relative h-[420px] w-full">
        <iframe
          title="Localisation de JK Company"
          src={`https://www.google.com/maps?q=${CONTACT.mapsQuery}&output=embed`}
          className="h-full w-full border-0 grayscale-[0.2]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </>
  );
}
