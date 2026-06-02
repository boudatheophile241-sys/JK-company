import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SplitIntroProps {
  eyebrow?: string;
  title: ReactNode;
  paragraphs: string[];
  bullets?: string[];
  image: string;
  imageAlt: string;
  reverse?: boolean;
  children?: ReactNode;
}

/** Bloc présentation deux colonnes : texte + image, alternable. */
export function SplitIntro({
  eyebrow,
  title,
  paragraphs,
  bullets,
  image,
  imageAlt,
  reverse = false,
  children,
}: SplitIntroProps) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal direction={reverse ? "left" : "right"} className={cn(reverse && "lg:order-2")}>
        <div className="relative">
          <div className="absolute -inset-3 rounded-[2rem] bg-gold/10 blur-xl" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={imageAlt}
            className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-card-hover ring-1 ring-primary-100"
          />
        </div>
      </Reveal>

      <Reveal direction={reverse ? "right" : "left"} className={cn(reverse && "lg:order-1")}>
        <div>
          {eyebrow && (
            <span className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-gold-600">
              <span className="h-px w-6 bg-gold" />
              {eyebrow}
            </span>
          )}
          <h2 className="text-balance text-3xl font-bold leading-tight text-primary-900 md:text-4xl">
            {title}
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          {bullets && (
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm font-medium text-primary-800">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15">
                    <Check className="h-3.5 w-3.5 text-gold-600" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </Reveal>
    </div>
  );
}
