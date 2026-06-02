import { Section, SectionHeading } from "@/components/ui/Section";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { ServiceCard } from "./ServiceCard";
import { services } from "@/lib/data";

export function ServicesSection() {
  return (
    <Section id="services" tone="light">
      <SectionHeading
        eyebrow="Nos Services"
        title="Une gamme complète de services"
        description="Pour répondre à tous vos besoins, au Maroc comme à l'international, avec exigence et professionnalisme."
      />
      <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {services.map((service) => (
          <StaggerItem key={service.slug}>
            <ServiceCard service={service} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
