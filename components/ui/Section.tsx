import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  /** Variante de fond. */
  tone?: "white" | "light" | "dark";
  containerClassName?: string;
}

const tones: Record<NonNullable<SectionProps["tone"]>, string> = {
  white: "bg-white",
  light: "bg-surface",
  dark: "bg-primary-gradient text-white",
};

export function Section({
  children,
  className,
  id,
  tone = "white",
  containerClassName,
}: SectionProps) {
  return (
    <section id={id} className={cn("relative py-20 md:py-28", tones[tone], className)}>
      <div className={cn("container mx-auto", containerClassName)}>{children}</div>
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "mb-12 max-w-3xl md:mb-16",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em]",
            light ? "text-gold-300" : "text-gold-600"
          )}
        >
          <span className="h-px w-6 bg-gold" />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "text-balance text-3xl font-bold leading-tight md:text-4xl lg:text-[2.7rem]",
          light ? "text-white" : "text-primary-900"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed md:text-lg",
            light ? "text-primary-200" : "text-muted"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
