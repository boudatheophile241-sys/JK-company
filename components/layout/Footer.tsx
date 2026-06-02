import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, MapPin, Phone, Mail, Clock } from "lucide-react";
import { CONTACT } from "@/lib/utils";
import { services } from "@/lib/data";
import { Logo } from "@/components/ui/Logo";

const quickLinks = [
  { label: "Accueil", href: "/" },
  { label: "À Propos", href: "/a-propos" },
  { label: "Services", href: "/services" },
  { label: "Boutique", href: "/vente-high-tech" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-primary-950 text-primary-300">
      {/* halo doré décoratif */}
      <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-primary-700/30 blur-3xl" />

      <div className="container relative mx-auto py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Entreprise */}
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-primary-400">
              Votre partenaire multiservices au Maroc et à l'international. Voyage, technologie,
              hébergement, transfert d'argent, événementiel et bien plus.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { Icon: Facebook, href: CONTACT.socials.facebook, label: "Facebook" },
                { Icon: Instagram, href: CONTACT.socials.instagram, label: "Instagram" },
                { Icon: Linkedin, href: CONTACT.socials.linkedin, label: "LinkedIn" },
                { Icon: Twitter, href: CONTACT.socials.twitter, label: "Twitter" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-primary-300 transition-all hover:-translate-y-0.5 hover:border-gold/40 hover:bg-gold hover:text-primary-950"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Nos Services
            </h3>
            <ul className="space-y-3 text-sm">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/${s.slug}`}
                    className="text-primary-400 transition-colors hover:text-gold-300"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Liens rapides */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Liens rapides
            </h3>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-primary-400 transition-colors hover:text-gold-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span className="text-primary-400">{CONTACT.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                <a href={CONTACT.phoneHref} className="text-primary-400 hover:text-gold-300">
                  {CONTACT.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                <a href={CONTACT.emailHref} className="text-primary-400 hover:text-gold-300">
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-gold-400" />
                <span className="text-primary-400">{CONTACT.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-primary-500 md:flex-row">
          <p>
            © {year} {CONTACT.companyName}. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-gold-300">
              Mentions légales
            </Link>
            <Link href="/contact" className="hover:text-gold-300">
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
