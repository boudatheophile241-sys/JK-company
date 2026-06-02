# JK Company — Site web premium multiservices

Site vitrine haut de gamme pour **JK Company**, entreprise multiservices au Maroc et à l'international (voyage, technologie, hébergement étudiant, transfert d'argent, événementiel, etc.).

## 🧰 Stack technique

- **Next.js 15** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** (design system sur-mesure)
- **Framer Motion** (animations : fade, slide, reveal, compteurs, slider)
- **Lucide React** (icônes)
- SEO optimisé (metadata, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`)
- 100% responsive (mobile / tablette / desktop)

## 🎨 Identité visuelle

| Rôle | Couleur |
|------|---------|
| Primary | `#0F172A` |
| Secondary / Or | `#D4AF37` |
| Background | `#FFFFFF` |
| Light background | `#F8FAFC` |
| Texte | `#1E293B` |
| Texte atténué | `#64748B` |

Polices : **Poppins** (titres) + **Inter** (corps).

## 🚀 Démarrage

```bash
npm install      # installer les dépendances
npm run dev      # serveur de développement → http://localhost:3000
npm run build    # build de production
npm run start    # serveur de production
```

## 🗂️ Structure

```
app/                       # Pages (App Router)
 ├─ page.tsx               # Accueil
 ├─ a-propos/              # À Propos
 ├─ services/              # Services
 ├─ assistance-voyage/
 ├─ hebergement-etudiants/
 ├─ maintenance-informatique/
 ├─ vente-high-tech/       # Boutique
 ├─ transfert-argent/
 ├─ billets-avion/
 ├─ jk-univers/
 ├─ evenementiel/
 ├─ contact/
 ├─ sitemap.ts / robots.ts / not-found.tsx
 ├─ layout.tsx             # Layout racine (SEO, fonts, header/footer)
 └─ globals.css

components/
 ├─ layout/                # Header, Footer, WhatsAppFloat
 ├─ sections/              # Hero, Services, Stats, Testimonials, CTA, Timeline…
 ├─ ui/                    # Button, Section, Reveal, Counter, Logo, PageHero…
 └─ forms/                 # ContactForm

lib/
 ├─ data.ts                # Données mockées (services, témoignages, etc.)
 └─ utils.ts               # Helpers + coordonnées de contact
```

## ✏️ Personnalisation

- **Coordonnées** (téléphone, email, WhatsApp, adresse, réseaux) : `lib/utils.ts` → `CONTACT`.
- **Services, témoignages, équipe, pays, marques** : `lib/data.ts`.
- **Couleurs & thème** : `tailwind.config.ts`.
- **URL du site** (SEO/sitemap) : constante `SITE_URL` dans `lib/utils.ts`.
- Les images proviennent d'Unsplash — remplacez les URLs par vos visuels réels.

## 🌐 Déploiement

Optimisé pour **Vercel** : importez le dépôt, le build se fait automatiquement (`next build`).
