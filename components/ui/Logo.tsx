import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
}

/** Logo textuel JK Company — monogramme "JK" doré + nom de l'entreprise. */
export function Logo({ variant = "dark", className }: LogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-primary-900";
  const subColor = variant === "light" ? "text-primary-300" : "text-muted";

  return (
    <Link
      href="/"
      aria-label="JK Company — Accueil"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-primary-gradient shadow-soft ring-1 ring-gold/30 transition-transform duration-300 group-hover:scale-105">
        <span className="font-heading text-lg font-bold leading-none text-gradient-gold">JK</span>
        <span className="absolute -right-3 -top-3 h-7 w-7 rounded-full bg-gold/20 blur-md" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("font-heading text-lg font-bold tracking-tight", textColor)}>
          JK <span className="text-gradient-gold">Company</span>
        </span>
        <span className={cn("text-[0.62rem] font-medium uppercase tracking-[0.22em]", subColor)}>
          Multiservices
        </span>
      </span>
    </Link>
  );
}
