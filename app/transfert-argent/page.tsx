import type { Metadata } from "next";
import { ShieldCheck, Zap, BadgePercent, Globe2 } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { AfricaNetwork } from "@/components/sections/AfricaNetwork";
import { ContactBanner } from "@/components/sections/ContactBanner";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { transferCountries } from "@/lib/data";

export const metadata: Metadata = {
  title: "Transfert d'Argent — Maroc & Afrique",
  description:
    "Transferts d'argent rapides, sécurisés et aux meilleurs tarifs entre le Maroc et l'Afrique : Togo, Sénégal, Mali, Côte d'Ivoire, Gabon, Cameroun, Guinée et plus.",
  alternates: { canonical: "/transfert-argent" },
};

const advantages = [
  { Icon: ShieldCheck, title: "Sécurité", desc: "Transactions 100% sécurisées et traçables." },
  { Icon: Zap, title: "Rapidité", desc: "Fonds disponibles en quelques minutes." },
  { Icon: BadgePercent, title: "Frais compétitifs", desc: "Les meilleurs taux du marché, sans surprise." },
  { Icon: Globe2, title: "Réseau étendu", desc: "Une couverture large en Afrique de l'Ouest et centrale." },
];

export default function TransfertArgentPage() {
  return (
    <>
      <PageHero
        title="Transfert d'Argent"
        subtitle="Envoyez et recevez de l'argent en toute confiance entre le Maroc et l'Afrique."
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Transfert d'Argent" },
        ]}
        image="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1920&q=80"
      />

      <Section tone="white">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal direction="right">
            <div>
              <span className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-gold-600">
                <span className="h-px w-6 bg-gold" />
                Présentation
              </span>
              <h2 className="text-balance text-3xl font-bold leading-tight text-primary-900 md:text-4xl">
                Envoyez de l'argent en toute confiance
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted">
                JK Company vous propose un service de transfert d'argent fiable, rapide et économique.
                Que ce soit pour soutenir votre famille, régler un achat ou recevoir des fonds, nous
                garantissons des transactions sécurisées aux meilleurs tarifs.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {advantages.map(({ Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-3 rounded-xl border border-primary-100 bg-surface p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/15 text-gold-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-heading text-sm font-semibold text-primary-900">{title}</p>
                      <p className="mt-0.5 text-xs text-muted">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal direction="left">
            <AfricaNetwork />
          </Reveal>
        </div>
      </Section>

      <Section tone="light">
        <SectionHeading
          eyebrow="Pays desservis"
          title="Un réseau au cœur de l'Afrique"
          description="Nous opérons des transferts vers de nombreux pays du continent."
        />
        <StaggerGroup className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {transferCountries.map((country) => (
            <StaggerItem key={country.name}>
              <div className="flex items-center gap-3 rounded-xl border border-primary-100 bg-white px-4 py-3 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-card">
                <span className="text-2xl">{country.flag}</span>
                <span className="font-heading text-sm font-medium text-primary-800">{country.name}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <ContactBanner
        title="Envoyer ou recevoir de l'argent ?"
        subtitle="Contactez-nous pour connaître nos tarifs et lancer votre transfert."
      />
    </>
  );
}
