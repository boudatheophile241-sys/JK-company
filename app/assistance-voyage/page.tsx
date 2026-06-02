import type { Metadata } from "next";
import { FileCheck, Languages, Stamp, ShieldCheck, FileText } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { SplitIntro } from "@/components/sections/SplitIntro";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactBanner } from "@/components/sections/ContactBanner";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Assistance Voyage & Formalités",
  description:
    "Visa, traduction, légalisation, assurance voyage et formalités administratives. JK Company simplifie toutes vos démarches de voyage à l'international.",
  alternates: { canonical: "/assistance-voyage" },
};

const prestations = [
  { Icon: Stamp, title: "Obtention de visas", desc: "Constitution et suivi de vos dossiers de visa (Schengen, étudiant, touristique…)." },
  { Icon: Languages, title: "Traduction", desc: "Traduction certifiée de vos documents officiels dans les principales langues." },
  { Icon: FileCheck, title: "Légalisation", desc: "Légalisation et authentification de vos documents administratifs." },
  { Icon: ShieldCheck, title: "Assurance voyage", desc: "Souscription d'assurances voyage adaptées à votre destination." },
  { Icon: FileText, title: "Formalités administratives", desc: "Accompagnement complet pour toutes vos démarches administratives." },
];

const steps = [
  { title: "Prise de contact", description: "Vous nous exposez votre projet de voyage et vos besoins." },
  { title: "Étude du dossier", description: "Nous analysons votre situation et listons les documents requis." },
  { title: "Constitution", description: "Nous préparons et vérifions l'ensemble de votre dossier." },
  { title: "Suivi & dépôt", description: "Nous assurons le dépôt et le suivi jusqu'à l'obtention." },
];

export default function AssistanceVoyagePage() {
  return (
    <>
      <PageHero
        title="Assistance Voyage & Formalités"
        subtitle="Nous vous accompagnons dans toutes vos procédures administratives pour voyager sereinement à l'étranger."
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Assistance Voyage" },
        ]}
        image="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1920&q=80"
      />

      <Section tone="white">
        <SplitIntro
          eyebrow="Présentation"
          title="Simplifiez vos démarches de voyage"
          paragraphs={[
            "Préparer un voyage à l'international implique souvent des démarches administratives complexes et chronophages. JK Company vous décharge de ces formalités.",
            "De la demande de visa à l'assurance voyage, nous gérons votre dossier de A à Z avec rigueur, pour un départ en toute tranquillité.",
          ]}
          bullets={[
            "Dossiers 100% conformes",
            "Accompagnement personnalisé",
            "Gain de temps et tranquillité",
            "Assistance continue jusqu'au départ",
          ]}
          image="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80"
          imageAlt="Voyage à l'international"
        />
      </Section>

      <Section tone="light">
        <SectionHeading
          eyebrow="Nos prestations"
          title="Tout pour votre voyage"
          description="Un éventail complet de services pour vos formalités de départ."
        />
        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {prestations.map(({ Icon, title, desc }) => (
            <StaggerItem key={title} className="h-full">
              <div className="group flex h-full items-start gap-4 rounded-2xl border border-primary-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-card-hover">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold-600 transition-colors group-hover:bg-gold group-hover:text-primary-950">
                  <Icon className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="font-heading font-semibold text-primary-900">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{desc}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <Section tone="white">
        <SectionHeading
          eyebrow="Notre processus"
          title="Comment ça marche ?"
          description="Un accompagnement clair en 4 étapes."
        />
        <ProcessSteps steps={steps} />
      </Section>

      {/* Formulaire de demande */}
      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal direction="right">
            <SectionHeading
              align="left"
              eyebrow="Demande"
              title="Préparez votre voyage dès aujourd'hui"
              description="Remplissez le formulaire ci-contre : nous revenons vers vous rapidement avec une proposition adaptée."
              className="mb-0"
            />
          </Reveal>
          <Reveal direction="left">
            <div className="rounded-3xl border border-primary-100 bg-white p-8 shadow-card">
              <ContactForm defaultService="Assistance Voyage" />
            </div>
          </Reveal>
        </div>
      </Section>

      <ContactBanner />
    </>
  );
}
