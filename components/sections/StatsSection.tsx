import { Counter } from "@/components/ui/Counter";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { stats } from "@/lib/data";

export function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-primary-gradient py-20 md:py-24">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.07]" />
      <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

      <div className="container relative mx-auto">
        <StaggerGroup className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem key={stat.label} className="text-center">
              <div className="font-heading text-4xl font-bold text-gradient-gold md:text-5xl lg:text-6xl">
                <Counter to={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-3 text-sm font-medium uppercase tracking-wider text-primary-300 md:text-base">
                {stat.label}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
