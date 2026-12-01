import {
  Call02Icon,
  Clock01Icon,
  InstagramIcon,
  Location01Icon,
  TelegramIcon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { clinic, navItems } from "@/data/home";

const socialIcons = {
  instagram: InstagramIcon,
  whatsapp: WhatsappIcon,
  telegram: TelegramIcon,
} as const;

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border/60 bg-[color-mix(in_oklch,var(--surface)_55%,white)]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-6" aria-hidden="true">
                  <path d="M7 3c-1.5 0-3 1.2-3 3.5 0 2 .6 3.2 1.3 4.7.7 1.6 1.5 3.5 1.7 6.3.1 1.4.8 2.5 2 2.5 1 0 1.5-.8 1.8-2.2.3-1.4.6-2.8 1.2-2.8s.9 1.4 1.2 2.8c.3 1.4.8 2.2 1.8 2.2 1.2 0 1.9-1.1 2-2.5.2-2.8 1-4.7 1.7-6.3.7-1.5 1.3-2.7 1.3-4.7C20 4.2 18.5 3 17 3c-1.2 0-2.3.5-3.2 1.3-.5.4-1.1.7-1.8.7s-1.3-.3-1.8-.7C9.3 3.5 8.2 3 7 3Z" />
                </svg>
              </span>
              <div>
                <p className="text-lg font-bold text-foreground">{clinic.name}</p>
                <p className="text-sm text-muted-foreground">{clinic.tagline}</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">
              {clinic.description}
            </p>
            <div className="mt-6 flex gap-3">
              {clinic.socials.map((social) => {
                const Icon = socialIcons[social.id as keyof typeof socialIcons];
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    aria-label={social.label}
                    className="flex size-11 items-center justify-center rounded-xl border border-border/70 bg-background text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  >
                    <HugeiconsIcon icon={Icon} strokeWidth={1.8} className="size-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">دسترسی سریع</h3>
            <ul className="mt-4 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">ساعات کاری</h3>
            <ul className="mt-4 space-y-3">
              {clinic.hours.map((item) => (
                <li key={item.days} className="text-sm text-muted-foreground">
                  <div className="flex items-start gap-2">
                    <HugeiconsIcon icon={Clock01Icon} strokeWidth={1.8} className="mt-0.5 size-4 shrink-0 text-primary" />
                    <div>
                      <p className="font-medium text-foreground">{item.days}</p>
                      <p>{item.time}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-3 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <HugeiconsIcon icon={Call02Icon} strokeWidth={1.8} className="size-4 text-primary" />
                <a href={`tel:${clinic.phone.replace(/[^0-9+]/g, "")}`} className="hover:text-primary">{clinic.phone}</a>
              </p>
              <p className="flex items-center gap-2">
                <HugeiconsIcon icon={Call02Icon} strokeWidth={1.8} className="size-4 text-primary" />
                <a href={`tel:${clinic.emergencyPhone.replace(/[^0-9+]/g, "")}`} className="hover:text-primary">اضطراری: {clinic.emergencyPhone}</a>
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">موقعیت و تماس</h3>
            <p className="mt-4 flex items-start gap-2 text-sm leading-7 text-muted-foreground">
              <HugeiconsIcon icon={Location01Icon} strokeWidth={1.8} className="mt-1 size-4 shrink-0 text-primary" />
              {clinic.address}
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-border/60 bg-card">
              <div className="flex aspect-[16/10] items-center justify-center bg-[linear-gradient(135deg,color-mix(in_oklch,var(--secondary)_75%,white),color-mix(in_oklch,var(--surface)_85%,white))] p-6 text-center">
                <div>
                  <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-background/90 text-primary shadow-sm">
                    <HugeiconsIcon icon={Location01Icon} strokeWidth={1.8} className="size-7" />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-foreground">محل نمایش نقشه</p>
                  <p className="mt-2 text-xs leading-6 text-muted-foreground">
                    جایگاه اتصال نقشه نشان یا Google Map در نسخه نهایی
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border/60 pt-6 text-xs leading-6 text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{clinic.license}</p>
          <p>{clinic.demoNotice}</p>
        </div>
      </div>
    </footer>
  );
}
