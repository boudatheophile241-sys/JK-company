import { Reveal } from "@/components/ui/Reveal";

export interface TimelineEntry {
  label: string;
  title: string;
  description: string;
}

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <div className="relative mx-auto max-w-3xl">
      {/* ligne verticale */}
      <div className="absolute bottom-0 left-[1.35rem] top-2 w-px bg-gradient-to-b from-gold via-gold/40 to-transparent md:left-1/2 md:-translate-x-px" />

      <div className="space-y-10">
        {entries.map((entry, i) => {
          const left = i % 2 === 0;
          return (
            <Reveal key={entry.title} direction={left ? "right" : "left"} delay={i * 0.05}>
              <div
                className={`relative flex items-start gap-6 md:gap-0 ${
                  left ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* point */}
                <span className="absolute left-[1.35rem] top-1.5 z-10 flex h-3 w-3 -translate-x-1/2 items-center justify-center md:left-1/2">
                  <span className="h-3 w-3 rounded-full bg-gold ring-4 ring-gold/20" />
                </span>

                <div className={`flex-1 md:px-10 ${left ? "md:text-right" : "md:text-left"}`}>
                  <div className="ml-10 rounded-2xl border border-primary-100 bg-white p-6 shadow-card md:ml-0">
                    <span className="inline-block rounded-full bg-gold/10 px-3 py-1 font-heading text-sm font-bold text-gold-700">
                      {entry.label}
                    </span>
                    <h3 className="mt-3 font-heading text-lg font-semibold text-primary-900">
                      {entry.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{entry.description}</p>
                  </div>
                </div>
                <div className="hidden flex-1 md:block" />
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
