import {
  AlignBoxMiddleCenterIcon,
  Baby01Icon,
  DentalToothIcon,
  ShieldEnergyIcon,
  SparklesIcon,
  Stethoscope02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Card, CardContent } from "@/components/ui/card";
import { services } from "@/data/home";

const icons = {
  implant: DentalToothIcon,
  smile: SparklesIcon,
  align: AlignBoxMiddleCenterIcon,
  shield: Stethoscope02Icon,
  child: Baby01Icon,
  root: ShieldEnergyIcon,
} as const;

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-primary">خدمات کلینیک</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            مراقبت کامل برای سلامت و زیبایی لبخند
          </h2>
          <p className="mt-4 text-base leading-8 text-muted-foreground">
            مجموعه‌ای از خدمات تخصصی دندان‌پزشکی، متناسب با نیاز هر مراجعه‌کننده و با استانداردهای به‌روز درمان.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const icon = icons[service.icon as keyof typeof icons];
            return (
              <Card
                key={service.id}
                className="group border-border/60 bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5"
              >
                <CardContent className="p-7">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <HugeiconsIcon icon={icon} strokeWidth={1.8} className="size-7" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
