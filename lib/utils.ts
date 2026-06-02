/**
 * Concatène des classes conditionnelles (helper léger type clsx).
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Coordonnées de contact centralisées de JK Company. */
export const CONTACT = {
  companyName: "JK Company",
  tagline: "Votre partenaire multiservices au Maroc et à l'international",
  phone: "+212 6 00 00 00 00",
  phoneHref: "tel:+212600000000",
  whatsapp: "+212 6 00 00 00 00",
  whatsappHref:
    "https://wa.me/212600000000?text=Bonjour%20JK%20Company%2C%20je%20souhaite%20obtenir%20des%20informations.",
  email: "contact@jkcompany.ma",
  emailHref: "mailto:contact@jkcompany.ma",
  address: "123, Avenue Mohammed V, Casablanca, Maroc",
  hours: "Lun – Sam : 9h00 – 19h00",
  mapsQuery: "Avenue+Mohammed+V+Casablanca+Maroc",
  socials: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
} as const;

export const SITE_URL = "https://www.jkcompany.ma";
