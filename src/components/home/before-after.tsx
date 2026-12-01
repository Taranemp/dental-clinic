"use client";

import { useState } from "react";
import Image from "next/image";
import { beforeAfter } from "@/data/home";

export function BeforeAfter() {
  const [value, setValue] = useState(50);

  return (
    <section id="before-after" className="bg-surface/50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
          <div className="max-w-xl">
            <p className="text-sm font-semibold tracking-wide text-primary">قبل و بعد</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {beforeAfter.title}
            </h2>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              {beforeAfter.description}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border/60 bg-card p-5">
                <p className="text-sm font-semibold text-foreground">کنترل کامل</p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  با ماوس، لمس یا صفحه‌کلید، تصویر را به‌آرامی مقایسه کنید.
                </p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-card p-5">
                <p className="text-sm font-semibold text-foreground">شفاف و واقعی</p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  هدف ما نمایش شفاف مسیر درمان و نتیجه‌ای طبیعی و متناسب است.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-border/60 bg-card p-3 shadow-lg shadow-primary/5 sm:p-4">
            <div
              className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] select-none"
              aria-label="مقایسه تصویر قبل و بعد درمان"
            >
              <Image
                src={beforeAfter.afterImage}
                alt="تصویر بعد از درمان دندان‌پزشکی نمونه"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
              <div
                className="absolute inset-y-0 start-0 overflow-hidden"
                style={{ width: `${value}%` }}
              >
                <Image
                  src={beforeAfter.beforeImage}
                  alt="تصویر قبل از درمان دندان‌پزشکی نمونه"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                />
              </div>

              <div
                className="pointer-events-none absolute inset-y-0 z-10"
                style={{ insetInlineStart: `${value}%` }}
              >
                <div className="absolute inset-y-0 start-0 w-px -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.08)] rtl:translate-x-1/2" />
                <div className="absolute top-1/2 start-0 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-background/90 text-primary shadow-lg backdrop-blur-sm rtl:translate-x-1/2">
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 6l-4 6 4 6" />
                    <path d="M15 6l4 6-4 6" />
                  </svg>
                </div>
              </div>

              <div className="pointer-events-none absolute inset-x-4 top-4 flex justify-between text-xs font-medium sm:text-sm">
                <span className="rounded-full bg-background/85 px-3 py-1.5 text-foreground shadow-sm backdrop-blur-sm">
                  {beforeAfter.beforeLabel}
                </span>
                <span className="rounded-full bg-background/85 px-3 py-1.5 text-foreground shadow-sm backdrop-blur-sm">
                  {beforeAfter.afterLabel}
                </span>
              </div>

              <label className="absolute inset-0 z-20 cursor-ew-resize">
                <span className="sr-only">مقایسه تصویر قبل و بعد درمان</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={value}
                  onChange={(e) => setValue(Number(e.target.value))}
                  className="absolute inset-0 size-full cursor-ew-resize opacity-0"
                  aria-valuetext={`${value} درصد`}
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
