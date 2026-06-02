import type { Metadata } from "next";
import { ShoppingCart, Smartphone, Laptop, Headphones, RefreshCw } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ContactBanner } from "@/components/sections/ContactBanner";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { techBrands } from "@/lib/data";

export const metadata: Metadata = {
  title: "Vente High-Tech — Smartphones, PC & Accessoires",
  description:
    "Smartphones, ordinateurs, accessoires et produits reconditionnés des plus grandes marques : Apple, Samsung, Huawei, Dell, HP, Lenovo, Asus, Xiaomi.",
  alternates: { canonical: "/vente-high-tech" },
};

const categories = [
  {
    Icon: Smartphone,
    title: "Smartphones",
    desc: "Les derniers modèles et best-sellers, neufs et garantis.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
  },
  {
    Icon: Laptop,
    title: "Ordinateurs",
    desc: "PC portables et fixes pour le travail, les études et le gaming.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
  },
  {
    Icon: Headphones,
    title: "Accessoires",
    desc: "Casques, écouteurs, chargeurs, coques et bien plus.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
  },
  {
    Icon: RefreshCw,
    title: "Produits reconditionnés",
    desc: "Du matériel testé et garanti, à prix réduit et éco-responsable.",
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=800&q=80",
  },
];

const products = [
  { name: "Smartphone Pro 5G", category: "Smartphone", price: "À partir de 4 999 DH", image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=600&q=80" },
  { name: "Ultrabook 14\"", category: "Ordinateur", price: "À partir de 7 499 DH", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80" },
  { name: "Casque sans fil", category: "Accessoire", price: "À partir de 699 DH", image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=600&q=80" },
  { name: "Tablette 11\"", category: "Tablette", price: "À partir de 3 299 DH", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80" },
  { name: "Montre connectée", category: "Accessoire", price: "À partir de 1 299 DH", image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80" },
  { name: "PC Gamer", category: "Ordinateur", price: "À partir de 11 999 DH", image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=600&q=80" },
];

export default function VenteHighTechPage() {
  return (
    <>
      <PageHero
        title="Vente High-Tech"
        subtitle="Les meilleures marques au meilleur prix : smartphones, ordinateurs, accessoires et produits reconditionnés."
        crumbs={[
          { label: "Accueil", href: "/" },
          { label: "Boutique" },
          { label: "Vente High-Tech" },
        ]}
        image="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1920&q=80"
      />

      {/* Catégories */}
      <Section tone="white">
        <SectionHeading
          eyebrow="Nos catégories"
          title="Explorez notre univers high-tech"
          description="Une sélection rigoureuse des meilleurs produits du marché."
        />
        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map(({ Icon, title, desc, image }) => (
            <StaggerItem key={title} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-2xl border border-primary-100 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
                <div className="relative aspect-[4/5] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image} alt={title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-950/40 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-gradient text-primary-950">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-sm text-primary-200">{desc}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* Catalogue */}
      <Section tone="light">
        <SectionHeading
          eyebrow="Notre catalogue"
          title="Sélection du moment"
          description="Un aperçu de nos produits les plus demandés."
        />
        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <StaggerItem key={p.name} className="h-full">
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
                <div className="relative aspect-[4/3] overflow-hidden bg-primary-50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-primary-700 backdrop-blur">
                    {p.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-heading font-semibold text-primary-900">{p.name}</h3>
                  <p className="mt-1 flex-1 text-sm font-medium text-gold-600">{p.price}</p>
                  <a
                    href="/contact"
                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-primary-200 px-4 py-2.5 text-sm font-medium text-primary-900 transition-colors hover:border-gold hover:bg-gold hover:text-primary-950"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Commander
                  </a>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* Marques */}
      <Section tone="white">
        <SectionHeading
          eyebrow="Nos marques"
          title="Les plus grandes marques"
          description="Nous travaillons avec les leaders mondiaux de la technologie."
        />
        <Reveal>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {techBrands.map((brand) => (
              <span
                key={brand}
                className="rounded-xl border border-primary-100 bg-surface px-6 py-3 font-heading text-lg font-bold text-primary-700 transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:text-primary-900 hover:shadow-soft"
              >
                {brand}
              </span>
            ))}
          </div>
        </Reveal>
      </Section>

      <ContactBanner
        title="Un produit en tête ?"
        subtitle="Contactez-nous pour vérifier la disponibilité et obtenir un prix."
      />
    </>
  );
}
