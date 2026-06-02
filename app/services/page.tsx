import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CTASection } from "@/components/sections/CTASection";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Nos Services",
  description:
    "Découvrez l'ensemble des services JK Company : assistance voyage, billets d'avion, hébergement étudiants, maintenance informatique, transfert d'argent, vente high-tech et plus.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Nos Services"
        subtitle="Une gamme complète de prestations conçues pour vous simplifier la vie, au Maroc et à l'international."
        crumbs={[{ label: "Accueil", href: "/" }, { label: "Services" }]}
        image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1920&q=80"
      />

      <Section tone="light">
        <SectionHeading
          eyebrow="Tout JK Company"
          title="Des solutions pour chaque besoin"
          description="Explorez nos domaines d'expertise et trouvez la prestation qui vous correspond."
        />

        <StaggerGroup className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <StaggerItem key={service.slug} className="h-full">
              <Link
                href={`/${service.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/30 hover:shadow-card-hover"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-950/70 via-primary-950/10 to-transparent" />
                  <span className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/90 text-primary-900 shadow-soft backdrop-blur">
                    <Icon name={service.icon} className="h-6 w-6 text-gold-600" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-lg font-semibold text-primary-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600">
                    Découvrir
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <WhyChooseUs />
      <CTASection />
    </>
  );
}
