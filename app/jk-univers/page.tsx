import type { Metadata } from "next";
import { Sparkles, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ContactBanner } from "@/components/sections/ContactBanner";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "JK Univers — Beauté & Bien-être",
  description:
    "JK Univers : soins visage, maquillage, soins corps et cheveux, accessoires beauté. Une sélection premium pour révéler votre éclat.",
  alternates: { canonical: "/jk-univers" },
};

const collections = [
  { title: "Soins visage", desc: "Nettoyants, sérums et crèmes pour une peau éclatante.", image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80" },
  { title: "Maquillage", desc: "Teint, yeux et lèvres : sublimez votre beauté.", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80" },
  { title: "Soins corps", desc: "Gommages, laits et huiles nourrissantes.", image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80" },
  { title: "Soins cheveux", desc: "Shampoings, masques et soins réparateurs.", image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=800&q=80" },
  { title: "Accessoires", desc: "Pinceaux, éponges et indispensables beauté.", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80" },
];

export default function JkUniversPage() {
  return (
    <>
      <PageHero
        title={
          <>
            JK <span className="text-gradient-gold">Univers</span>
          </>
        }
        subtitle="L'univers beauté & bien-être de JK Company. Des produits soigneusement sélectionnés pour révéler votre éclat naturel."
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Services", href: "/services" },
          { label: "JK Univers" },
        ]}
        image="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1920&q=80"
      />

      {/* Présentation élégante */}
      <Section tone="white">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-gradient text-primary-950 shadow-gold">
              <Sparkles className="h-8 w-8" />
            </span>
            <h2 className="mt-6 text-balance text-3xl font-bold text-primary-900 md:text-4xl">
              La beauté, sublimée
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              JK Univers réunit le meilleur de la cosmétique et du bien-être. Des soins du visage au
              maquillage, en passant par les soins du corps et des cheveux, découvrez une sélection
              raffinée pensée pour prendre soin de vous, chaque jour.
            </p>
          </div>
        </Reveal>
      </Section>

      {/* Collections */}
      <Section tone="light">
        <SectionHeading
          eyebrow="Nos univers"
          title="Explorez nos collections"
          description="Une gamme complète pour une routine beauté complète."
        />
        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((c, i) => (
            <StaggerItem key={c.title} className={i === 0 ? "lg:row-span-2" : ""}>
              <div className="group relative h-full overflow-hidden rounded-3xl shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
                <div className={`relative overflow-hidden ${i === 0 ? "aspect-[3/4] lg:h-full" : "aspect-[4/3]"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.image} alt={c.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-950/85 via-primary-950/20 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <h3 className="font-heading text-xl font-bold text-white">{c.title}</h3>
                  <p className="mt-1.5 text-sm text-primary-200">{c.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300">
                    Découvrir
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <ContactBanner
        title="Envie de découvrir nos produits ?"
        subtitle="Contactez JK Univers pour connaître nos nouveautés et disponibilités."
      />
    </>
  );
}
