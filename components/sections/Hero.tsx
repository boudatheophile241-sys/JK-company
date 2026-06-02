"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, ShieldCheck, Clock, Users, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CONTACT } from "@/lib/utils";

const trustItems = [
  { Icon: Clock, title: "Service rapide", desc: "Réponse en moins de 24h" },
  { Icon: Users, title: "Équipe experte", desc: "Professionnels qualifiés" },
  { Icon: ShieldCheck, title: "Sécurité garantie", desc: "Transactions sécurisées" },
  { Icon: Sparkles, title: "Satisfaction client", desc: "Votre priorité, notre fierté" },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-primary-950 pb-16 pt-32 md:pt-36">
      {/* Image de fond premium */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1920&q=80)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-primary-950/92 to-primary-900/80" />
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.08]" />
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-primary-700/40 blur-3xl" />

      <div className="container relative mx-auto">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-sm font-medium text-gold-300 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
              Maroc &amp; International
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-balance text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Votre partenaire{" "}
            <span className="text-gradient-gold">multiservices</span> au Maroc et à l&apos;international
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-200 md:text-xl"
          >
            Des solutions complètes dans le voyage, la technologie, l&apos;accompagnement étudiant,
            le transfert d&apos;argent et les services professionnels.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button href="/services" variant="gold" size="lg">
              Découvrir nos services
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button href={CONTACT.whatsappHref} external variant="white" size="lg">
              <MessageCircle className="h-5 w-5 text-[#25D366]" />
              Contact WhatsApp
            </Button>
          </motion.div>

          {/* Bande de confiance */}
          <motion.div
            variants={item}
            className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/10 pt-8 sm:grid-cols-4"
          >
            {trustItems.map(({ Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/15 text-gold-300">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{title}</p>
                  <p className="text-xs text-primary-300">{desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* fondu bas */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
