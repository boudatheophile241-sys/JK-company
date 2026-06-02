/**
 * Données mockées centralisées de JK Company.
 * Les icônes sont référencées par clé (voir components/ui/Icon.tsx).
 */

export type IconName =
  | "plane"
  | "ticket"
  | "home"
  | "laptop"
  | "smartphone"
  | "wallet"
  | "monitor"
  | "sparkles"
  | "partyPopper"
  | "shield"
  | "zap"
  | "users"
  | "headset"
  | "globe"
  | "award"
  | "heart"
  | "lightbulb"
  | "target"
  | "checkCircle"
  | "cpu";

export interface Service {
  slug: string;
  title: string;
  icon: IconName;
  short: string;
  description: string;
  features: string[];
  image: string;
}

export const services: Service[] = [
  {
    slug: "assistance-voyage",
    title: "Assistance Voyage",
    icon: "plane",
    short: "Visa, formalités, traduction, assurance voyage et bien plus.",
    description:
      "Nous vous accompagnons dans toutes vos démarches administratives pour voyager sereinement, au Maroc comme à l'international.",
    features: [
      "Obtention de visas",
      "Traduction & légalisation",
      "Assurance voyage",
      "Formalités administratives",
    ],
    image:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "billets-avion",
    title: "Billets d'Avion",
    icon: "ticket",
    short: "Vols nationaux et internationaux aux meilleurs tarifs.",
    description:
      "Réservez vos vols au meilleur prix grâce à notre réseau de partenaires et nos offres promotionnelles exclusives.",
    features: [
      "Tarifs négociés",
      "Offres promotionnelles",
      "Destinations populaires",
      "Assistance 7j/7",
    ],
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "hebergement-etudiants",
    title: "Hébergement Étudiants",
    icon: "home",
    short: "Logement, accueil et accompagnement pour étudiants.",
    description:
      "Une prise en charge complète des étudiants : recherche de logement, accueil aéroport et intégration locale.",
    features: [
      "Recherche de logement",
      "Accueil aéroport",
      "Accompagnement administratif",
      "Intégration locale",
    ],
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "maintenance-informatique",
    title: "Maintenance Informatique & GSM",
    icon: "laptop",
    short: "Réparation, diagnostic et assistance technique.",
    description:
      "Diagnostic, réparation et maintenance de vos équipements informatiques, smartphones et appareils électroniques.",
    features: [
      "Diagnostic & réparation",
      "Récupération de données",
      "Réparation GSM",
      "Micro-soudure électronique",
    ],
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "transfert-argent",
    title: "Transfert d'Argent",
    icon: "wallet",
    short: "Envois et réceptions rapides : Maroc – Afrique.",
    description:
      "Transferts rapides, sécurisés et aux meilleurs tarifs entre le Maroc et plusieurs pays d'Afrique.",
    features: [
      "Sécurité maximale",
      "Rapidité d'exécution",
      "Frais compétitifs",
      "Réseau étendu en Afrique",
    ],
    image:
      "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "vente-high-tech",
    title: "Vente High-Tech",
    icon: "monitor",
    short: "Smartphones, ordinateurs et accessoires.",
    description:
      "Une large gamme de produits high-tech neufs et reconditionnés des plus grandes marques, garantis.",
    features: [
      "Smartphones & tablettes",
      "Ordinateurs & PC",
      "Accessoires",
      "Produits reconditionnés",
    ],
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "jk-univers",
    title: "JK Univers",
    icon: "sparkles",
    short: "Produits cosmétiques et bien-être.",
    description:
      "L'univers beauté & bien-être de JK Company : soins visage, maquillage, soins corps et cheveux.",
    features: ["Soins visage", "Maquillage", "Soins corps & cheveux", "Accessoires beauté"],
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "evenementiel",
    title: "Événementiel",
    icon: "partyPopper",
    short: "Organisation et animation de tous vos événements.",
    description:
      "De la conception à la réalisation, nous donnons vie à vos mariages, séminaires, conférences et lancements.",
    features: ["Mariages", "Conférences & séminaires", "Festivals", "Lancements de produits"],
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
  },
];

/** Service supplémentaire mis en avant côté "réparation GSM" (déclinaison maintenance). */
export const featuredService = services;

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const navItems: NavItem[] = [
  { label: "Accueil", href: "/" },
  { label: "À Propos", href: "/a-propos" },
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({ label: s.title, href: `/${s.slug}` })),
  },
  { label: "Boutique", href: "/vente-high-tech" },
  { label: "Contact", href: "/contact" },
];

export interface WhyChoose {
  icon: IconName;
  title: string;
  description: string;
}

export const whyChooseUs: WhyChoose[] = [
  {
    icon: "award",
    title: "Expertise",
    description: "Une équipe qualifiée et expérimentée, à votre écoute pour chaque projet.",
  },
  {
    icon: "zap",
    title: "Rapidité",
    description: "Une prise en charge rapide et efficace de chacune de vos demandes.",
  },
  {
    icon: "shield",
    title: "Fiabilité",
    description: "Des services sécurisés, transparents et conformes à vos attentes.",
  },
  {
    icon: "headset",
    title: "Accompagnement",
    description: "Un suivi personnalisé du début à la fin, jusqu'à votre satisfaction.",
  },
];

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 1000, suffix: "+", label: "Clients satisfaits" },
  { value: 500, suffix: "+", label: "Réparations réalisées" },
  { value: 300, suffix: "+", label: "Dossiers de voyage traités" },
  { value: 50, suffix: "+", label: "Destinations couvertes" },
];

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Yassine M.",
    role: "Entrepreneur",
    content:
      "Excellent service ! L'équipe est professionnelle et à l'écoute. Je recommande vivement JK Company pour leur sérieux et leur réactivité.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Awa D.",
    role: "Étudiante",
    content:
      "Transfert d'argent rapide et meilleur taux du marché. J'ai aussi été accompagnée pour mon logement à mon arrivée. Un vrai gain de temps !",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Karim T.",
    role: "Client particulier",
    content:
      "Réparation de mon téléphone en moins de 20 minutes. Très satisfait du professionnalisme et des prix compétitifs. Merci à toute l'équipe.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Fatima Z.",
    role: "Voyageuse",
    content:
      "Toutes mes démarches de visa gérées de A à Z, sans stress. Une équipe disponible et compétente qui m'a fait gagner un temps précieux.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
  },
];

export interface Value {
  icon: IconName;
  title: string;
  description: string;
}

export const values: Value[] = [
  {
    icon: "award",
    title: "Excellence",
    description: "Nous visons la qualité dans chaque prestation que nous délivrons.",
  },
  {
    icon: "shield",
    title: "Intégrité",
    description: "Transparence et honnêteté dans toutes nos relations clients.",
  },
  {
    icon: "lightbulb",
    title: "Innovation",
    description: "Toujours à la recherche de nouvelles solutions plus performantes.",
  },
  {
    icon: "heart",
    title: "Proximité",
    description: "À l'écoute de nos clients, partout et à tout moment.",
  },
];

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export const historyTimeline: TimelineItem[] = [
  {
    year: "2018",
    title: "Création de JK Company",
    description:
      "Naissance du projet avec une ambition claire : devenir la référence multiservices au Maroc.",
  },
  {
    year: "2020",
    title: "Expansion des services",
    description:
      "Lancement des pôles voyage, transfert d'argent et maintenance informatique pour répondre à une demande croissante.",
  },
  {
    year: "2022",
    title: "Ouverture à l'international",
    description:
      "Développement de notre réseau de partenaires en Afrique de l'Ouest et en Europe.",
  },
  {
    year: "2024",
    title: "Plus de 1000 clients",
    description:
      "JK Company franchit le cap des 1000 clients satisfaits et consolide sa position de leader régional.",
  },
];

export interface TeamMember {
  name: string;
  role: string;
  avatar: string;
}

export const team: TeamMember[] = [
  {
    name: "Jamal K.",
    role: "Fondateur & Directeur Général",
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Salma B.",
    role: "Responsable Assistance Voyage",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Omar L.",
    role: "Responsable Technique & Maintenance",
    avatar:
      "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Nadia R.",
    role: "Responsable Relation Client",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
  },
];

/** Pays desservis par le service de transfert d'argent (drapeaux en emoji). */
export interface Country {
  name: string;
  flag: string;
}

export const transferCountries: Country[] = [
  { name: "Maroc", flag: "🇲🇦" },
  { name: "Togo", flag: "🇹🇬" },
  { name: "Sénégal", flag: "🇸🇳" },
  { name: "Mali", flag: "🇲🇱" },
  { name: "Côte d'Ivoire", flag: "🇨🇮" },
  { name: "Gabon", flag: "🇬🇦" },
  { name: "Cameroun", flag: "🇨🇲" },
  { name: "Guinée", flag: "🇬🇳" },
  { name: "Burkina Faso", flag: "🇧🇫" },
  { name: "Bénin", flag: "🇧🇯" },
];

export const techBrands: string[] = [
  "Apple",
  "Samsung",
  "Huawei",
  "Dell",
  "HP",
  "Lenovo",
  "Asus",
  "Xiaomi",
];
