"use client";

import { useEffect, useState } from "react";
import { Menu01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { clinic, navItems } from "@/data/home";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-3 sm:px-4">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border border-border/60 bg-background/72 shadow-lg shadow-primary/[0.04] backdrop-blur-xl transition-all duration-300",
          scrolled ? "h-14 px-4 sm:px-5" : "h-[4.5rem] px-4 sm:px-6",
        )}
      >
        <a href="#" className="flex shrink-0 items-center gap-2.5" aria-label={clinic.name}>
          <span
            className={cn(
              "flex items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm transition-all duration-300",
              scrolled ? "size-9" : "size-10",
            )}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={cn("transition-all duration-300", scrolled ? "size-5" : "size-6")}
              aria-hidden="true"
            >
              <path d="M7 3c-1.5 0-3 1.2-3 3.5 0 2 .6 3.2 1.3 4.7.7 1.6 1.5 3.5 1.7 6.3.1 1.4.8 2.5 2 2.5 1 0 1.5-.8 1.8-2.2.3-1.4.6-2.8 1.2-2.8s.9 1.4 1.2 2.8c.3 1.4.8 2.2 1.8 2.2 1.2 0 1.9-1.1 2-2.5.2-2.8 1-4.7 1.7-6.3.7-1.5 1.3-2.7 1.3-4.7C20 4.2 18.5 3 17 3c-1.2 0-2.3.5-3.2 1.3-.5.4-1.1.7-1.8.7s-1.3-.3-1.8-.7C9.3 3.5 8.2 3 7 3Z" />
            </svg>
          </span>
          <div className="leading-tight">
            <p className={cn("font-bold text-foreground transition-all duration-300", scrolled ? "text-sm sm:text-base" : "text-base")}>
              {clinic.shortName}
            </p>
            <p className={cn("text-muted-foreground transition-all duration-300", scrolled ? "text-[10px]" : "text-xs")}>
              کلینیک دندان‌پزشکی
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="ناوبری اصلی">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center lg:flex">
          <Button
            nativeButton={false}
            render={<a href="#contact" />}
            size={scrolled ? "sm" : "default"}
            className="rounded-full px-5 transition-all duration-300"
          >
            رزرو آنلاین نوبت
          </Button>
        </div>

        <div className="lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="باز کردن منو"
                  className="rounded-full"
                />
              }
            >
              <HugeiconsIcon icon={Menu01Icon} strokeWidth={2} />
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm">
              <SheetHeader className="border-b border-border/60 pb-5">
                <SheetTitle className="text-start text-lg">{clinic.name}</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-2 p-6" aria-label="ناوبری موبایل">
                {navItems.map((item) => (
                  <SheetClose
                    key={item.href}
                    nativeButton={false}
                    render={
                      <a
                        href={item.href}
                        className="rounded-xl px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                      />
                    }
                  >
                    {item.label}
                  </SheetClose>
                ))}
                <SheetClose
                  nativeButton={false}
                  render={
                    <Button
                      nativeButton={false}
                      render={<a href="#contact" />}
                      className="mt-4 w-full rounded-full"
                    />
                  }
                >
                  رزرو آنلاین نوبت
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
