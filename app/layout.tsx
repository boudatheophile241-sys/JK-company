import type { Metadata, Viewport } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { SITE_URL, CONTACT } from "@/lib/utils";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0F172A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "JK Company — Partenaire multiservices au Maroc et à l'international",
    template: "%s | JK Company",
  },
  description:
    "JK Company : solutions complètes en voyage, technologie, hébergement étudiant, transfert d'argent, vente high-tech et services professionnels au Maroc et à l'international.",
  keywords: [
    "JK Company",
    "multiservices Maroc",
    "assistance voyage",
    "transfert d'argent Afrique",
    "hébergement étudiants Maroc",
    "réparation GSM",
    "billets d'avion",
    "vente high-tech",
  ],
  authors: [{ name: "JK Company" }],
  creator: "JK Company",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: "JK Company",
    title: "JK Company — Partenaire multiservices au Maroc et à l'international",
    description:
      "Voyage, technologie, hébergement, transfert d'argent, événementiel : des solutions complètes et fiables.",
  },
  twitter: {
    card: "summary_large_image",
    title: "JK Company — Partenaire multiservices",
    description:
      "Voyage, technologie, hébergement, transfert d'argent et services professionnels au Maroc et à l'international.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: CONTACT.companyName,
  url: SITE_URL,
  description:
    "Entreprise multiservices basée au Maroc : voyage, technologie, hébergement, transfert d'argent et services professionnels.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123, Avenue Mohammed V",
    addressLocality: "Casablanca",
    addressCountry: "MA",
  },
  email: CONTACT.email,
  telephone: CONTACT.phone,
  sameAs: Object.values(CONTACT.socials),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${poppins.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
