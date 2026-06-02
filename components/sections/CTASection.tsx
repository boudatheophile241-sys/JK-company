import { ArrowRight, FileText } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  image?: string;
}

export function CTASection({
  title = "Prêt à concrétiser votre projet ?",
  subtitle = "Notre équipe vous accompagne à chaque étape, avec professionnalisme et réactivité.",
  image = "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1920&q=80",
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-primary-950 py-24 md:py-32">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-950 via-primary-950/95 to-primary-900/70" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />

      <div className="container relative mx-auto text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-balance text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-primary-200">{subtitle}</p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/contact" variant="gold" size="lg">
              Contactez-nous
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button href="/contact" variant="outline" size="lg" className="border-white/30 bg-white/5 text-white hover:border-gold hover:text-gold-300">
              <FileText className="h-5 w-5" />
              Demander un devis
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
