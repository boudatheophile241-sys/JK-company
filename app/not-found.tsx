import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-primary-gradient px-6 py-32">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.07]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl" />
      <div className="relative text-center">
        <p className="font-heading text-7xl font-bold text-gradient-gold md:text-9xl">404</p>
        <h1 className="mt-4 text-2xl font-bold text-white md:text-3xl">Page introuvable</h1>
        <p className="mx-auto mt-3 max-w-md text-primary-300">
          La page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" variant="gold">
            <Home className="h-4 w-4" />
            Retour à l'accueil
          </Button>
          <Button href="/services" variant="outline" className="border-white/30 bg-white/5 text-white hover:border-gold hover:text-gold-300">
            <ArrowLeft className="h-4 w-4" />
            Voir nos services
          </Button>
        </div>
      </div>
    </section>
  );
}
