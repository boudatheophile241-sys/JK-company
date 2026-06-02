import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { SplitIntro } from "@/components/sections/SplitIntro";
import { ContactBanner } from "@/components/sections/ContactBanner";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Événementiel — Organisation & Animation",
  description:
    "Mariages, conférences, séminaires, festivals et lancements de produits. JK Company conçoit et organise vos événements de A à Z.",
  alternates: { canonical: "/evenementiel" },
};

const eventTypes = [
  { title: "Mariages", image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80", span: "lg:col-span-2 lg:row-span-2" },
  { title: "Conférences", image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80", span: "" },
  { title: "Séminaires", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80", span: "" },
  { title: "Festivals", image: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=800&q=80", span: "" },
  { title: "Lancements de produits", image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80", span: "" },
];

export default function EvenementielPage() {
  return (
    <>
      <PageHero
        title="Événementiel"
        subtitle="De la conception à la réalisation, nous donnons vie à vos événements les plus mémorables."
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Événementiel" },
        ]}
        image="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1920&q=80"
      />

      <Section tone="white">
        <SplitIntro
          eyebrow="Présentation"
          title="Vos événements, notre expertise"
          paragraphs={[
            "Chaque événement est unique. JK Company vous accompagne dans la conception, l'organisation et l'animation de vos moments les plus importants.",
            "Notre équipe gère la logistique, la coordination des prestataires, la décoration et l'animation pour vous offrir un événement à la hauteur de vos ambitions, sans le moindre stress.",
          ]}
          bullets={[
            "Organisation clé en main",
            "Réseau de prestataires premium",
            "Coordination le jour J",
            "Sur-mesure et créatif",
          ]}
          image="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80"
          imageAlt="Événement organisé par JK Company"
        />
      </Section>

      {/* Galerie d'événements */}
      <Section tone="light">
        <SectionHeading
          eyebrow="Nos prestations"
          title="Tous types d'événements"
          description="Quel que soit votre projet, nous le réalisons avec excellence."
        />
        <StaggerGroup className="grid auto-rows-[220px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {eventTypes.map((ev) => (
            <StaggerItem key={ev.title} className={ev.span}>
              <div className="group relative h-full overflow-hidden rounded-3xl shadow-card transition-all duration-300 hover:shadow-card-hover">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ev.image} alt={ev.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-950/80 via-primary-950/20 to-transparent transition-opacity duration-300 group-hover:from-primary-950/90" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-heading text-xl font-bold text-white">{ev.title}</h3>
                  <span className="mt-2 inline-block h-0.5 w-10 bg-gold transition-all duration-300 group-hover:w-16" />
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <ContactBanner
        title="Un événement à organiser ?"
        subtitle="Parlons de votre projet : nous le rendrons inoubliable."
      />
    </>
  );
}
