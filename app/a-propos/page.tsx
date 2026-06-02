import type { Metadata } from "next";
import { Target, Eye, HeartHandshake } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { SplitIntro } from "@/components/sections/SplitIntro";
import { Timeline } from "@/components/sections/Timeline";
import { FeatureCards } from "@/components/sections/FeatureCards";
import { StatsSection } from "@/components/sections/StatsSection";
import { CTASection } from "@/components/sections/CTASection";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { values, historyTimeline, team } from "@/lib/data";

export const metadata: Metadata = {
  title: "À Propos",
  description:
    "Découvrez l'histoire, la mission, la vision et les valeurs de JK Company, votre partenaire multiservices au Maroc et à l'international.",
  alternates: { canonical: "/a-propos" },
};

const missionVision = [
  {
    Icon: Target,
    title: "Notre Mission",
    text: "Apporter des solutions fiables, accessibles et efficaces dans des secteurs essentiels afin de simplifier le quotidien de nos clients, particuliers comme professionnels.",
  },
  {
    Icon: Eye,
    title: "Notre Vision",
    text: "Devenir la référence multiservices en Afrique en offrant des prestations innovantes, sécurisées et centrées sur la satisfaction client.",
  },
  {
    Icon: HeartHandshake,
    title: "Notre Engagement",
    text: "Un accompagnement personnalisé et un suivi rigoureux de chaque dossier, dans la transparence et le respect de nos engagements.",
  },
];

export default function AProposPage() {
  return (
    <>
      <PageHero
        title="À Propos de JK Company"
        subtitle="Une entreprise multiservices animée par l'excellence, la proximité et l'innovation."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "À Propos" }]}
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80"
      />

      {/* Notre histoire */}
      <Section tone="white">
        <SplitIntro
          eyebrow="Qui sommes-nous ?"
          title="Une expertise multiservices au service de tous"
          paragraphs={[
            "JK Company est une entreprise multiservices marocaine qui met son expertise au service des particuliers, des étudiants, des voyageurs, des professionnels et des entreprises.",
            "Née d'une ambition simple — simplifier l'accès à des services essentiels et de qualité — JK Company a su diversifier ses activités pour devenir un partenaire de confiance, du voyage à la technologie en passant par l'accompagnement étudiant.",
          ]}
          bullets={[
            "Plus de 1000 clients satisfaits",
            "Présence au Maroc et à l'international",
            "Une équipe pluridisciplinaire",
            "Des services sécurisés et transparents",
          ]}
          image="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80"
          imageAlt="L'équipe de JK Company en réunion"
        />
      </Section>

      {/* Mission / Vision / Engagement */}
      <Section tone="light">
        <SectionHeading
          eyebrow="Nos fondations"
          title="Mission, vision &amp; engagement"
          description="Les piliers qui guident chacune de nos actions au quotidien."
        />
        <StaggerGroup className="grid gap-6 md:grid-cols-3">
          {missionVision.map(({ Icon, title, text }) => (
            <StaggerItem key={title} className="h-full">
              <div className="h-full rounded-2xl border border-primary-100 bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/30 hover:shadow-card-hover">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-gradient text-primary-950 shadow-gold">
                  <Icon className="h-7 w-7" strokeWidth={1.6} />
                </span>
                <h3 className="mt-6 font-heading text-xl font-semibold text-primary-900">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* Nos valeurs */}
      <Section tone="white">
        <SectionHeading
          eyebrow="Nos valeurs"
          title="Ce qui nous définit"
          description="Quatre valeurs cardinales au cœur de notre culture d'entreprise."
        />
        <FeatureCards
          cols={4}
          columns={values.map((v) => ({
            icon: v.icon,
            title: v.title,
            description: v.description,
          }))}
        />
      </Section>

      {/* Timeline histoire */}
      <Section tone="light">
        <SectionHeading
          eyebrow="Notre parcours"
          title="Une croissance continue"
          description="Les grandes étapes qui ont forgé JK Company."
        />
        <Timeline
          entries={historyTimeline.map((h) => ({
            label: h.year,
            title: h.title,
            description: h.description,
          }))}
        />
      </Section>

      {/* Statistiques */}
      <StatsSection />

      {/* Équipe */}
      <Section tone="white">
        <SectionHeading
          eyebrow="Notre équipe"
          title="Les femmes &amp; les hommes de JK Company"
          description="Des professionnels passionnés et engagés à votre service."
        />
        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <StaggerItem key={member.name}>
              <div className="group overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
                <div className="relative aspect-square overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-950/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
                <div className="p-5 text-center">
                  <h3 className="font-heading font-semibold text-primary-900">{member.name}</h3>
                  <p className="mt-1 text-sm text-gold-600">{member.role}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <CTASection />
    </>
  );
}
