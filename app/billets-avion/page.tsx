import type { Metadata } from "next";
import { Plane, Tag, ShieldCheck, Headset, Wallet, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ContactBanner } from "@/components/sections/ContactBanner";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Billets d'Avion — Vols au meilleur prix",
  description:
    "Réservez vos billets d'avion nationaux et internationaux aux meilleurs tarifs. Offres promotionnelles et destinations populaires avec JK Company.",
  alternates: { canonical: "/billets-avion" },
};

const destinations = [
  { city: "Paris", country: "France", price: "1 800 DH", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80" },
  { city: "Istanbul", country: "Turquie", price: "2 400 DH", image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80" },
  { city: "Dubaï", country: "Émirats", price: "3 200 DH", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80" },
  { city: "Dakar", country: "Sénégal", price: "2 900 DH", image: "https://images.unsplash.com/photo-1571001043083-b27e15b73aa4?auto=format&fit=crop&w=800&q=80" },
  { city: "Montréal", country: "Canada", price: "5 600 DH", image: "https://images.unsplash.com/photo-1519178614-68673b201f36?auto=format&fit=crop&w=800&q=80" },
  { city: "Barcelone", country: "Espagne", price: "1 500 DH", image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=800&q=80" },
];

const reasons = [
  { Icon: Tag, title: "Tarifs négociés", desc: "Des prix avantageux grâce à notre réseau de partenaires." },
  { Icon: ShieldCheck, title: "Réservation sûre", desc: "Des transactions sécurisées et une billetterie fiable." },
  { Icon: Headset, title: "Assistance 7j/7", desc: "Une équipe disponible avant, pendant et après votre vol." },
  { Icon: Wallet, title: "Facilités de paiement", desc: "Des solutions de paiement adaptées à votre budget." },
];

const fieldClass =
  "w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-sm text-primary-900 placeholder:text-primary-400 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20";

export default function BilletsAvionPage() {
  return (
    <>
      <PageHero
        title="Billets d'Avion"
        subtitle="Réservez vos vols nationaux et internationaux aux meilleurs tarifs, en toute simplicité."
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Billets d'Avion" },
        ]}
        image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1920&q=80"
      >
        {/* Barre de recherche de vols (démo) */}
        <div className="rounded-2xl border border-white/15 bg-white/95 p-5 shadow-card-hover backdrop-blur md:p-6">
          <div className="grid gap-4 md:grid-cols-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">Départ</label>
              <input placeholder="Casablanca" className={fieldClass} />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">Destination</label>
              <input placeholder="Paris" className={fieldClass} />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">Date</label>
              <input type="date" className={fieldClass} />
            </div>
            <div className="flex items-end">
              <a
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-gradient px-5 py-3 font-heading text-sm font-semibold text-primary-950 shadow-gold transition-transform hover:-translate-y-0.5"
              >
                <Plane className="h-4 w-4" />
                Rechercher
              </a>
            </div>
          </div>
        </div>
      </PageHero>

      {/* Destinations populaires */}
      <Section tone="white">
        <SectionHeading
          eyebrow="Destinations populaires"
          title="Où souhaitez-vous voyager ?"
          description="Nos meilleures offres vers les destinations les plus prisées."
        />
        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d) => (
            <StaggerItem key={d.city} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-2xl shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={d.image} alt={d.city} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-950/30 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-white">{d.city}</h3>
                    <p className="text-sm text-primary-200">{d.country}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-primary-300">dès</p>
                    <p className="font-heading text-lg font-bold text-gold-300">{d.price}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* Offre promotionnelle */}
      <Section tone="light">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-primary-gradient p-10 md:p-14">
            <div className="absolute inset-0 bg-grid-pattern opacity-[0.07]" />
            <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-gold/15 blur-3xl" />
            <div className="relative max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-gold/15 px-4 py-1.5 text-sm font-medium text-gold-300">
                <Tag className="h-4 w-4" />
                Offre promotionnelle
              </span>
              <h2 className="mt-5 text-balance text-3xl font-bold text-white md:text-4xl">
                Jusqu'à -30% sur une sélection de vols
              </h2>
              <p className="mt-4 text-primary-200">
                Profitez de nos tarifs exclusifs sur de nombreuses destinations. Offre soumise à
                disponibilité — contactez-nous pour en bénéficier.
              </p>
              <a
                href="/contact"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold-gradient px-7 py-3.5 font-heading text-sm font-semibold text-primary-950 shadow-gold transition-transform hover:-translate-y-0.5"
              >
                J'en profite
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* Pourquoi nous choisir */}
      <Section tone="white">
        <SectionHeading
          eyebrow="Pourquoi nous choisir"
          title="Voyagez l'esprit tranquille"
          description="Les avantages de réserver vos billets avec JK Company."
        />
        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ Icon, title, desc }) => (
            <StaggerItem key={title}>
              <div className="h-full rounded-2xl border border-primary-100 bg-surface p-7 text-center transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-card-hover">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-gradient text-primary-950 shadow-gold">
                  <Icon className="h-7 w-7" strokeWidth={1.6} />
                </span>
                <h3 className="mt-5 font-heading text-base font-semibold text-primary-900">{title}</h3>
                <p className="mt-2 text-sm text-muted">{desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      <ContactBanner
        title="Prêt à réserver votre vol ?"
        subtitle="Dites-nous où vous voulez aller, nous trouvons le meilleur tarif."
      />
    </>
  );
}
