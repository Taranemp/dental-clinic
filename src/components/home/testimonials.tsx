"use client";

import { useCallback, useSyncExternalStore } from "react";
import { QuoteUpIcon, StarIcon, PlayIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
} from "@/components/ui/carousel";
import { testimonials } from "@/data/home";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1" aria-label={`${count} از ۵ ستاره`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <HugeiconsIcon
          key={i}
          icon={StarIcon}
          strokeWidth={1.8}
          className={`size-4 ${i < count ? "fill-gold text-gold" : "text-border"}`}
        />
      ))}
    </div>
  );
}

function CarouselDots() {
  const { api, scrollPrev, scrollNext } = useCarousel();
  const subscribe = useCallback(
    (cb: () => void) => {
      if (!api) return () => {};
      api.on("select", cb);
      api.on("reInit", cb);
      return () => {
        api.off("select", cb);
        api.off("reInit", cb);
      };
    },
    [api],
  );
  const current = useSyncExternalStore(subscribe, () => api?.selectedScrollSnap() ?? 0, () => 0);
  const count = useSyncExternalStore(subscribe, () => api?.scrollSnapList().length ?? 0, () => 0);

  return (
    <>
      <div className="hidden gap-2 sm:flex">
        <Button
          variant="outline"
          size="icon"
          onClick={scrollPrev}
          aria-label="نظر قبلی"
          className="rounded-full"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={scrollNext}
          aria-label="نظر بعدی"
          className="rounded-full"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>
        </Button>
      </div>
      <div className="mt-6 flex justify-center gap-2 sm:hidden" aria-label="وضعیت اسلاید نظرات">
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => api?.scrollTo(i)}
            className={`h-2.5 rounded-full transition-all ${i === current ? "w-7 bg-primary" : "w-2.5 bg-primary/25 hover:bg-primary/40"}`}
            aria-label={`رفتن به نظر ${i + 1}`}
            aria-current={i === current}
          />
        ))}
      </div>
    </>
  );
}

function Dots() {
  const { api } = useCarousel();
  const subscribe = useCallback(
    (cb: () => void) => {
      if (!api) return () => {};
      api.on("select", cb);
      api.on("reInit", cb);
      return () => {
        api.off("select", cb);
        api.off("reInit", cb);
      };
    },
    [api],
  );
  const current = useSyncExternalStore(subscribe, () => api?.selectedScrollSnap() ?? 0, () => 0);
  const count = useSyncExternalStore(subscribe, () => api?.scrollSnapList().length ?? 0, () => 0);

  return (
    <div className="mt-6 hidden justify-center gap-2 sm:flex" aria-label="وضعیت اسلاید نظرات">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => api?.scrollTo(i)}
          className={`h-2.5 rounded-full transition-all ${i === current ? "w-7 bg-primary" : "w-2.5 bg-primary/25 hover:bg-primary/40"}`}
          aria-label={`رفتن به نظر ${i + 1}`}
          aria-current={i === current}
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-surface/50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Carousel opts={{ align: "start", direction: "rtl", loop: true }}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-primary">نظرات مراجعه‌کنندگان</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                تجربه‌هایی که اعتماد می‌سازند
              </h2>
              <p className="mt-4 text-base leading-8 text-muted-foreground">
                بازخوردها نمونه‌های نمایشی هستند تا ساختار نمایش نظرات در نسخه نهایی مشخص باشد.
              </p>
            </div>
            <CarouselDots />
          </div>

          <CarouselContent className="mt-10">
            {testimonials.map((item) => (
              <CarouselItem key={item.id} className="md:basis-1/2 xl:basis-1/3">
                <Card className="h-full border-border/60 bg-card">
                  <CardContent className="flex h-full flex-col p-7">
                    <div className="flex items-center justify-between gap-4">
                      <Stars count={item.rating} />
                      <HugeiconsIcon icon={QuoteUpIcon} strokeWidth={1.8} className="size-6 text-primary/30" />
                    </div>

                    {item.type === "video" ? (
                      <div className="mt-6 flex flex-1 flex-col">
                        <div className="relative flex aspect-video items-center justify-center rounded-2xl bg-[linear-gradient(135deg,color-mix(in_oklch,var(--primary)_18%,white),color-mix(in_oklch,var(--secondary)_85%,white))]">
                          <div className="flex size-16 items-center justify-center rounded-full bg-background/90 text-primary shadow-md">
                            <HugeiconsIcon icon={PlayIcon} strokeWidth={1.8} className="size-7" />
                          </div>
                          <span className="absolute bottom-3 start-3 rounded-full bg-background/85 px-3 py-1 text-xs text-foreground">
                            ویدئوی نمایشی
                          </span>
                        </div>
                        <p className="mt-4 text-sm leading-7 text-muted-foreground">{item.quote}</p>
                      </div>
                    ) : (
                      <p className="mt-6 flex-1 text-sm leading-8 text-muted-foreground">
                        «{item.quote}»
                      </p>
                    )}

                    <div className="mt-6 border-t border-border/60 pt-5">
                      <p className="font-semibold text-foreground">{item.name}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{item.treatment}</p>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <Dots />
        </Carousel>
      </div>
    </section>
  );
}
