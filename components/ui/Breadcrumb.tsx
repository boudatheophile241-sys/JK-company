import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumb({ items, light = true }: { items: Crumb[]; light?: boolean }) {
  return (
    <nav aria-label="Fil d'Ariane">
      <ol className="flex flex-wrap items-center gap-1 text-sm">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1">
              {item.href && !last ? (
                <Link
                  href={item.href}
                  className={
                    light
                      ? "text-primary-200 transition-colors hover:text-gold-300"
                      : "text-muted transition-colors hover:text-gold-600"
                  }
                >
                  {item.label}
                </Link>
              ) : (
                <span className={last ? (light ? "text-gold-300" : "text-gold-600") : ""}>
                  {item.label}
                </span>
              )}
              {!last && (
                <ChevronRight
                  className={light ? "h-4 w-4 text-primary-400" : "h-4 w-4 text-primary-300"}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
