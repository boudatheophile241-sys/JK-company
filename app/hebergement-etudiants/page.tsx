import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { SplitIntro } from "@/components/sections/SplitIntro";
import { Timeline } from "@/components/sections/Timeline";
import { FeatureCards } from "@/components/sections/FeatureCards";
import { ContactBanner } from "@/components/sections/ContactBanner";

export const metadata: Metadata = {
  title: "Hébergement & Accompagnement Étudiants",
  description:
    "Recherche de logement, accueil aéroport, accompagnement administratif et intégration locale : JK Company accompagne les étudiants à chaque étape de leur installation.",
  alternates: { canonical: "/hebergement-etudiants" },
};

const parcours = [
  {
    label: "Étape 1",
    title: "Recherche de logement",
    description:
      "Nous identifions un logement adapté à votre budget et à votre lieu d'études, vérifié et sécurisé.",
  },
  {
    label: "Étape 2",
    title: "Accueil aéroport",
    description:
      "Un membre de notre équipe vous accueille dès votre arrivée et vous accompagne jusqu'à votre logement.",
  },
  {
    label: "Étape 3",
    title: "Accompagnement administratif",
    description:
      "Ouverture de compte, carte de séjour, inscription : nous vous guidons dans toutes vos démarches.",
  },
  {
    label: "Étape 4",
    title: "Intégration locale",
    description:
      "Conseils pratiques, orientation et mise en relation pour une intégration réussie dans votre nouvelle ville.",
  },
];

export default function HebergementEtudiantsPage() {
  return (
    <>
      <PageHero
        title="Hébergement & Accompagnement Étudiants"
        subtitle="Un accompagnement complet pour réussir votre installation et vos études, l'esprit tranquille."
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Hébergement Étudiants" },
        ]}
        image="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1920&q=80"
      />

      <Section tone="white">
        <SplitIntro
          eyebrow="Présentation"
          title="Votre arrivée, notre priorité"
          paragraphs={[
            "Partir étudier loin de chez soi est une aventure exaltante mais semée de défis logistiques. JK Company prend en charge votre installation de bout en bout.",
            "Du logement à l'intégration locale, nous mettons à votre disposition un accompagnement humain et personnalisé pour que vous puissiez vous concentrer sur l'essentiel : vos études.",
          ]}
          bullets={[
            "Logements vérifiés et sécurisés",
            "Accueil dès l'aéroport",
            "Aide aux démarches administratives",
            "Suivi tout au long de l'année",
          ]}
          image="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80"
          imageAlt="Étudiants sur un campus"
        />
      </Section>

      <Section tone="light">
        <SectionHeading
          eyebrow="Nos prestations"
          title="Un accompagnement à 360°"
          description="Tout ce dont vous avez besoin pour démarrer sereinement."
        />
        <FeatureCards
          cols={4}
          columns={[
            { icon: "home", title: "Recherche logement", description: "Studios, colocations et résidences adaptés à votre budget." },
            { icon: "plane", title: "Accueil aéroport", description: "Prise en charge dès votre atterrissage." },
            { icon: "headset", title: "Accompagnement administratif", description: "Démarches, documents et formalités gérés avec vous." },
            { icon: "users", title: "Intégration locale", description: "Orientation, conseils et mise en relation." },
          ]}
        />
      </Section>

      <Section tone="white">
        <SectionHeading
          eyebrow="Le parcours étudiant"
          title="Étape par étape, à vos côtés"
          description="De votre départ à votre intégration, nous balisons chaque étape."
        />
        <Timeline entries={parcours} />
      </Section>

      <ContactBanner
        title="Vous partez étudier à l'étranger ?"
        subtitle="Confiez-nous votre installation et voyagez l'esprit léger."
      />
    </>
  );
}
