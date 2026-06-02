import { Section, SectionHeading } from "@/components/ui/Section";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { whyChooseUs } from "@/lib/data";

export function WhyChooseUs() {
  return (
    <Section tone="white">
      <SectionHeading
        eyebrow="Pourquoi nous choisir"
        title="L'engagement d'un partenaire de confiance"
        description="Nous mettons notre savoir-faire et notre réseau au service de votre réussite."
      />
      <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {whyChooseUs.map((item) => (
          <StaggerItem key={item.title}>
            <div className="group h-full rounded-2xl border border-primary-100 bg-surface p-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/30 hover:bg-white hover:shadow-card-hover">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-gradient text-primary-950 shadow-gold transition-transform duration-300 group-hover:scale-110">
                <Icon name={item.icon} className="h-8 w-8" strokeWidth={1.6} />
              </span>
              <h3 className="mt-6 font-heading text-xl font-semibold text-primary-900">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
