import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

export interface Step {
  title: string;
  description: string;
}

export function ProcessSteps({ steps }: { steps: Step[] }) {
  return (
    <StaggerGroup className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {/* ligne de liaison */}
      <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent lg:block" />
      {steps.map((step, i) => (
        <StaggerItem key={step.title} className="relative">
          <div className="flex flex-col items-start">
            <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-gradient font-heading text-xl font-bold text-primary-950 shadow-gold">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-5 font-heading text-lg font-semibold text-primary-900">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
          </div>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
