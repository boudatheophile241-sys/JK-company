import { Check } from "lucide-react";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/lib/data";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export interface FeatureColumn {
  icon: IconName;
  title: string;
  description?: string;
  items?: string[];
}

/** Grille de cartes thématiques avec icône, titre, description et liste à puces. */
export function FeatureCards({
  columns,
  cols = 3,
}: {
  columns: FeatureColumn[];
  cols?: 2 | 3 | 4;
}) {
  const grid = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  }[cols];

  return (
    <StaggerGroup className={cn("grid gap-6", grid)}>
      {columns.map((col) => (
        <StaggerItem key={col.title} className="h-full">
          <div className="group h-full rounded-2xl border border-primary-100 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/30 hover:shadow-card-hover">
            <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-gradient text-gold ring-1 ring-gold/20 transition-transform duration-300 group-hover:scale-110">
              <Icon name={col.icon} className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-heading text-lg font-semibold text-primary-900">
              {col.title}
            </h3>
            {col.description && (
              <p className="mt-2 text-sm leading-relaxed text-muted">{col.description}</p>
            )}
            {col.items && (
              <ul className="mt-4 space-y-2.5">
                {col.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-primary-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
