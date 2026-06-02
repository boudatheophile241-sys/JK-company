import { Breadcrumb, type Crumb } from "./Breadcrumb";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface PageHeroProps {
  title: ReactNode;
  subtitle?: ReactNode;
  crumbs: Crumb[];
  image?: string;
  align?: "center" | "left";
  children?: ReactNode;
}

/** En-tête de page intérieure : image de fond + overlay bleu foncé + fil d'Ariane. */
export function PageHero({
  title,
  subtitle,
  crumbs,
  image = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80",
  align = "left",
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-primary-950 pb-16 pt-32 md:pb-20 md:pt-40">
      {/* image de fond */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary-950/85 via-primary-950/90 to-primary-950" />
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.07]" />
      <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

      <div className="container relative mx-auto">
        <div
          className={cn(
            "max-w-3xl",
            align === "center" && "mx-auto text-center"
          )}
        >
          <Reveal>
            <h1 className="text-balance text-4xl font-bold leading-tight text-white md:text-5xl lg:text-[3.4rem]">
              {title}
            </h1>
          </Reveal>
          {subtitle && (
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-primary-200">
                {subtitle}
              </p>
            </Reveal>
          )}
          {children && (
            <Reveal delay={0.2}>
              <div className="mt-8">{children}</div>
            </Reveal>
          )}
          <Reveal delay={0.25}>
            <div className={cn("mt-8", align === "center" && "flex justify-center")}>
              <Breadcrumb items={crumbs} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
