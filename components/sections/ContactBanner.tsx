import { MessageCircle, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CONTACT } from "@/lib/utils";

export function ContactBanner({
  title = "Une question ou un projet ?",
  subtitle = "Contactez-nous dès maintenant, notre équipe vous répond rapidement.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-primary-gradient py-14">
      <div className="container mx-auto">
        <Reveal>
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="text-center md:text-left">
              <h2 className="font-heading text-2xl font-bold text-white md:text-3xl">{title}</h2>
              <p className="mt-2 text-primary-300">{subtitle}</p>
            </div>
            <div className="flex flex-shrink-0 flex-col gap-3 sm:flex-row">
              <Button href="/contact" variant="gold">
                Nous contacter
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href={CONTACT.whatsappHref}
                external
                variant="outline"
                className="border-white/30 bg-white/5 text-white hover:border-gold hover:text-gold-300"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                WhatsApp
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
