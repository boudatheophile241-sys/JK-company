import type { Metadata } from "next";
import { Wrench, ShieldCheck, Clock, BadgeCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { FeatureCards } from "@/components/sections/FeatureCards";
import { ContactBanner } from "@/components/sections/ContactBanner";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Maintenance Informatique & GSM",
  description:
    "Diagnostic, réparation, nettoyage et récupération de données. Réparation GSM (écran, batterie, désoxydation) et micro-soudure électronique par JK Company.",
  alternates: { canonical: "/maintenance-informatique" },
};

const domains = [
  {
    icon: "laptop" as const,
    title: "Informatique",
    items: [
      "Diagnostic & réparation",
      "Nettoyage & optimisation",
      "Suppression de virus",
      "Récupération de données",
      "Installation logicielle",
    ],
  },
  {
    icon: "smartphone" as const,
    title: "GSM & Tablettes",
    items: [
      "Changement d'écran",
      "Remplacement batterie",
      "Désoxydation",
      "Réparation connecteurs",
      "Mise à jour logiciel",
    ],
  },
  {
    icon: "cpu" as const,
    title: "Électronique",
    items: [
      "Micro-soudure",
      "Réparation de cartes",
      "Remplacement de puces",
      "Diagnostic avancé",
      "Tests et mesures",
    ],
  },
];

const guarantees = [
  { Icon: Wrench, title: "Techniciens qualifiés", desc: "Une expertise reconnue sur toutes les marques." },
  { Icon: Clock, title: "Réparation rapide", desc: "La plupart des interventions en moins de 48h." },
  { Icon: ShieldCheck, title: "Garantie sur nos services", desc: "Interventions garanties et pièces de qualité." },
  { Icon: BadgeCheck, title: "Prix compétitifs", desc: "Un devis transparent avant toute intervention." },
];

export default function MaintenancePage() {
  return (
    <>
      <PageHero
        title="Maintenance Informatique & Électronique"
        subtitle="Diagnostic, réparation et assistance technique pour vos ordinateurs, smartphones et appareils électroniques."
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Maintenance" },
        ]}
        image="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1920&q=80"
      />

      <Section tone="white">
        <SectionHeading
          eyebrow="Nos domaines d'expertise"
          title="Une solution pour chaque panne"
          description="De l'ordinateur à la micro-soudure, nous réparons tout ce qui peut l'être."
        />
        <FeatureCards cols={3} columns={domains} />
      </Section>

      <Section tone="light">
        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {guarantees.map(({ Icon, title, desc }) => (
            <StaggerItem key={title}>
              <div className="h-full rounded-2xl border border-primary-100 bg-white p-7 text-center shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-gradient text-gold ring-1 ring-gold/20">
                  <Icon className="h-7 w-7" strokeWidth={1.6} />
                </span>
                <h3 className="mt-5 font-heading text-base font-semibold text-primary-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <ContactBanner
        title="Un appareil en panne ?"
        subtitle="Apportez-le nous : diagnostic gratuit et devis transparent."
      />
    </>
  );
}
