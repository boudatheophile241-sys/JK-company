import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/lib/data";
import { Icon } from "@/components/ui/Icon";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/${service.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-primary-100 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/30 hover:shadow-card-hover"
    >
      {/* halo doré au hover */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gold/0 blur-2xl transition-all duration-500 group-hover:bg-gold/20" />

      <span className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-primary-gradient text-gold shadow-soft ring-1 ring-gold/20 transition-transform duration-300 group-hover:scale-110">
        <Icon name={service.icon} className="h-7 w-7" />
      </span>

      <h3 className="relative mt-5 font-heading text-lg font-semibold text-primary-900">
        {service.title}
      </h3>
      <p className="relative mt-2 flex-1 text-sm leading-relaxed text-muted">{service.short}</p>

      <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600 transition-colors group-hover:text-gold-700">
        En savoir plus
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
