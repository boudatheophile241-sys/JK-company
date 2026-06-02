"use client";

import { useState, useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { testimonials } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const count = testimonials.length;

  const paginate = useCallback(
    (dir: number) => {
      setDirection(dir);
      setIndex((prev) => (prev + dir + count) % count);
    },
    [count]
  );

  // défilement automatique
  useEffect(() => {
    const id = setInterval(() => paginate(1), 6000);
    return () => clearInterval(id);
  }, [paginate]);

  const active = testimonials[index];

  return (
    <Section tone="light">
      <SectionHeading
        eyebrow="Témoignages"
        title="Ils nous font confiance"
        description="La satisfaction de nos clients est la meilleure preuve de notre engagement."
      />

      <div className="relative mx-auto max-w-3xl">
        <div className="relative min-h-[320px] sm:min-h-[280px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <div className="relative h-full rounded-3xl border border-primary-100 bg-white p-8 shadow-card md:p-12">
                <Quote className="absolute right-8 top-8 h-14 w-14 text-gold/15" />
                <div className="flex gap-1">
                  {Array.from({ length: active.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                  ))}
                </div>
                <p className="relative mt-6 text-lg leading-relaxed text-primary-700 md:text-xl">
                  “{active.content}”
                </p>
                <div className="mt-8 flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={active.avatar}
                    alt={active.name}
                    className="h-14 w-14 rounded-full object-cover ring-2 ring-gold/30"
                  />
                  <div>
                    <p className="font-heading font-semibold text-primary-900">{active.name}</p>
                    <p className="text-sm text-muted">{active.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Contrôles */}
        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            type="button"
            aria-label="Témoignage précédent"
            onClick={() => paginate(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-200 bg-white text-primary-700 transition-all hover:border-gold hover:text-gold-600"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Aller au témoignage ${i + 1}`}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  i === index ? "w-7 bg-gold" : "w-2 bg-primary-300 hover:bg-primary-400"
                )}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Témoignage suivant"
            onClick={() => paginate(1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-200 bg-white text-primary-700 transition-all hover:border-gold hover:text-gold-600"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </Section>
  );
}
