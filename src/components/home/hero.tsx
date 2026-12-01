import Image from "next/image";
import {
  ArrowLeft02Icon,
  Call02Icon,
  Calendar03Icon,
  DentalToothIcon,
  SparklesIcon,
  AlignBoxMiddleCenterIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { clinic, hero } from "@/data/home";

const shortcuts = [
  { icon: DentalToothIcon, ...hero.serviceShortcuts[0] },
  { icon: SparklesIcon, ...hero.serviceShortcuts[1] },
  { icon: AlignBoxMiddleCenterIcon, ...hero.serviceShortcuts[2] },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,color-mix(in_oklch,var(--surface)_65%,white)_0%,var(--background)_55%)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 end-[-10%] size-[28rem] rounded-full bg-primary/6 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 start-[-5%] size-72 rounded-full bg-gold/8 blur-3xl"
      />

      <div className="mx-auto flex min-h-[100svh] max-w-7xl items-center px-4 pb-10 pt-28 sm:px-6 sm:pb-12 sm:pt-32 lg:px-8 lg:pb-8 lg:pt-24">
        <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div
              className="hero-fade-up relative overflow-hidden rounded-[2rem] border border-border/50 bg-card/70 p-6 shadow-sm backdrop-blur-sm sm:p-8 lg:flex-1 lg:p-10"
              style={{ animationDelay: "60ms" }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -start-16 -top-16 size-48 rounded-full bg-secondary/70 blur-2xl"
              />
              <div className="relative">
                <Badge variant="secondary" className="mb-5 px-4 py-1.5 text-xs sm:text-sm">
                  {hero.badge}
                </Badge>

                <h1 className="max-w-[12ch] text-balance text-[2.5rem] font-bold leading-[1.2] tracking-tight text-foreground sm:max-w-[14ch] sm:text-5xl lg:text-[3.5rem] xl:text-6xl">
                  لبخندی که به آن{" "}
                  <span className="relative inline-block text-primary">
                    <span className="relative z-10 whitespace-nowrap">{hero.highlight}</span>
                    <svg
                      viewBox="0 0 220 24"
                      fill="none"
                      className="pointer-events-none absolute -bottom-1 start-0 -z-0 h-[0.45em] w-full text-gold sm:-bottom-2"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 16.5C28 9.5 58 5 92 6.5C126 8 156 13 188 11.5C198 11 207 9.5 217 7"
                        stroke="currentColor"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                      <path
                        d="M8 20C45 14 85 11 122 12.5C159 14 182 17 214 14"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        opacity="0.45"
                      />
                    </svg>
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                  {hero.subtitle}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Button
                    nativeButton={false}
                    render={<a href="#contact" />}
                    size="lg"
                    className="h-12 rounded-full px-7 text-base shadow-md shadow-primary/15"
                  >
                    {hero.primaryCta}
                    <HugeiconsIcon icon={ArrowLeft02Icon} strokeWidth={2} data-icon="inline-end" />
                  </Button>
                  <Button
                    nativeButton={false}
                    render={<a href={`tel:${clinic.emergencyPhone.replace(/[^0-9+]/g, "")}`} />}
                    variant="outline"
                    size="lg"
                    className="h-12 rounded-full px-7 text-base"
                  >
                    <HugeiconsIcon icon={Call02Icon} strokeWidth={2} data-icon="inline-start" />
                    {hero.secondaryCta}
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div
                className="hero-fade-up rounded-[1.5rem] border border-border/50 bg-card/75 p-5 backdrop-blur-sm"
                style={{ animationDelay: "180ms" }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-primary">
                      <HugeiconsIcon icon={Calendar03Icon} strokeWidth={1.8} className="size-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{hero.bookingTile.title}</p>
                      <p className="text-xs text-muted-foreground">{hero.bookingTile.note}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-secondary px-2.5 py-1 text-[11px] text-secondary-foreground">
                    نمونه
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {hero.bookingTile.slots.map((slot) => (
                    <span
                      key={slot}
                      className="rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary"
                    >
                      {slot}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={`tel:${clinic.emergencyPhone.replace(/[^0-9+]/g, "")}`}
                className="hero-fade-up group rounded-[1.5rem] border border-primary/20 bg-primary p-5 text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                style={{ animationDelay: "260ms" }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary-foreground/15">
                      <HugeiconsIcon icon={Call02Icon} strokeWidth={1.8} className="size-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{hero.emergencyTile.title}</p>
                      <p className="text-xs text-primary-foreground/70">{hero.emergencyTile.note}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-primary-foreground/15 px-2.5 py-1 text-[11px]">
                    نمونه
                  </span>
                </div>
                <p className="mt-4 text-lg font-bold tracking-wide" dir="ltr">
                  {clinic.emergencyPhone}
                </p>
              </a>
            </div>

            <div
              className="hero-fade-up flex flex-wrap items-center gap-2 rounded-[1.25rem] border border-border/50 bg-background/60 px-4 py-3"
              style={{ animationDelay: "340ms" }}
            >
              <span className="text-xs font-medium text-muted-foreground">دسترسی سریع:</span>
              {shortcuts.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary hover:text-primary focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  <HugeiconsIcon icon={item.icon} strokeWidth={1.8} className="size-3.5 text-primary" />
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <div
              className="hero-fade-up group relative h-[22rem] overflow-hidden rounded-[2rem] rounded-se-[5rem] border border-border/50 shadow-xl shadow-primary/5 sm:h-[28rem] lg:h-full lg:min-h-[32rem] lg:rounded-se-[6rem]"
              style={{ animationDelay: "140ms" }}
            >
              <Image
                src="https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1200&q=80"
                alt="فضای مدرن و آرام کلینیک دندان‌پزشکی "
                fill
                priority
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-foreground/20 via-transparent to-transparent"
              />
            </div>

            
              
              
            
          </div>
        </div>
      </div>
    </section>
  );
}
